import { createContext, useContext, useEffect, useState } from 'react';
import { API_URL, normalizeProduct, readApiResponse } from '../lib/api';

const CartContext = createContext(null);

function readStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(value) ? value : [];
    } catch (error) {
        console.error(`Could not read ${key} from local storage:`, error);
        localStorage.removeItem(key);
        return [];
    }
}

function productKey(product) {
    return String(product?.id ?? product?._id ?? product?.specid ?? '');
}

function requestHeaders(token = localStorage.getItem('authToken')) {
    return token ? { Authorization: `Bearer ${token}` } : {};
}

const CartProvider = ({ children }) => {
    const signedInAtStartup = Boolean(localStorage.getItem('authToken'));
    const [checkout, setCheckout] = useState(false);
    const [cartItems, setCartItems] = useState(() => signedInAtStartup ? [] : readStoredArray('guestCartItems'));
    const [currentFilter, setCurrentFilter] = useState('all');
    const [activeLink, setActiveLink] = useState('');
    const [favorites, setFavorites] = useState(() => signedInAtStartup ? [] : readStoredArray('guestFavorites'));
    const [selectedSize, setSelectedSize] = useState('M');
    const [data, setData] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [productsError, setProductsError] = useState('');
    const [accountSyncReady, setAccountSyncReady] = useState(false);
    const [syncedAccountToken, setSyncedAccountToken] = useState(null);
    const [notification, setNotification] = useState({
        isVisible: false,
        message: '',
        product: null,
        type: 'success',
    });

    useEffect(() => {
        localStorage.removeItem('cartItems');
        localStorage.removeItem('favorites');
    }, []);

    useEffect(() => {
        let mounted = true;
        const fetchProducts = async () => {
            setProductsLoading(true);
            setProductsError('');
            try {
                const response = await fetch(`${API_URL}/api/products`);
                const json = await readApiResponse(response, 'product catalog');
                if (!response.ok || !json.success) {
                    throw new Error(json.message || 'Could not load products.');
                }
                if (mounted) setData((json.products || []).map(normalizeProduct));
            } catch (error) {
                if (mounted) {
                    console.error('Failed to fetch products:', error);
                    setProductsError(error instanceof Error ? error.message : 'Could not load products.');
                    setData([]);
                }
            } finally {
                if (mounted) setProductsLoading(false);
            }
        };
        void fetchProducts();
        return () => { mounted = false; };
    }, []);

    useEffect(() => {
        let mounted = true;

        const loadAccountState = async () => {
            const token = localStorage.getItem('authToken');
            setAccountSyncReady(false);
            setSyncedAccountToken(null);
            if (!token) {
                setCartItems(readStoredArray('guestCartItems'));
                setFavorites(readStoredArray('guestFavorites'));
                return;
            }

            try {
                const headers = requestHeaders(token);
                const [cartResponse, favoriteResponse] = await Promise.all([
                    fetch(`${API_URL}/api/account/cart`, { headers }),
                    fetch(`${API_URL}/api/account/favorites`, { headers }),
                ]);
                const [cartPayload, favoritePayload] = await Promise.all([
                    cartResponse.json(),
                    favoriteResponse.json(),
                ]);
                if (!cartResponse.ok) throw new Error(cartPayload.message || 'Could not load your saved cart.');
                if (!favoriteResponse.ok) throw new Error(favoritePayload.message || 'Could not load your favorites.');
                if (!mounted || localStorage.getItem('authToken') !== token) return;

                const remoteCart = (cartPayload.items || []).map(normalizeProduct);
                const guestCart = readStoredArray('guestCartItems').map(normalizeProduct);
                const cartById = new Map(remoteCart.map((item) => [productKey(item), item]));
                guestCart.forEach((item) => {
                    const id = productKey(item);
                    if (!id) return;
                    const existing = cartById.get(id);
                    cartById.set(id, {
                        ...(existing || item),
                        quantity: (Number(existing?.quantity) || 0) + (Number(item.quantity) || 1),
                    });
                });

                let cartAdjustedForStock = false;
                const availableCart = [...cartById.values()].flatMap((item) => {
                    const stock = Number(item.stock);
                    if (item.inStock === false || (Number.isFinite(stock) && stock <= 0)) {
                        cartAdjustedForStock = true;
                        return [];
                    }
                    if (Number.isFinite(stock) && item.quantity > stock) {
                        cartAdjustedForStock = true;
                        return [{ ...item, quantity: stock }];
                    }
                    return [item];
                });

                const remoteFavorites = (favoritePayload.products || []).map(normalizeProduct);
                const guestFavorites = readStoredArray('guestFavorites').map(normalizeProduct);
                const favoritesById = new Map(remoteFavorites.map((item) => [productKey(item), item]));
                guestFavorites.forEach((item) => {
                    if (productKey(item)) favoritesById.set(productKey(item), item);
                });

                setCartItems(availableCart);
                setFavorites([...favoritesById.values()]);
                if (cartAdjustedForStock) {
                    setNotification({
                        isVisible: true,
                        message: 'Your cart was updated because some items are no longer available in the requested quantity.',
                        product: null,
                        type: 'error',
                    });
                }
                setSyncedAccountToken(token);
                setAccountSyncReady(true);
            } catch (error) {
                if (!mounted || localStorage.getItem('authToken') !== token) return;
                console.error('Account shopping data could not be synchronized:', error);
                setNotification({
                    isVisible: true,
                    message: error instanceof Error ? error.message : 'Account shopping data could not be synchronized.',
                    product: null,
                    type: 'error',
                });
                setCartItems(readStoredArray('guestCartItems'));
                setFavorites(readStoredArray('guestFavorites'));
            }
        };

        const handleAuthChange = (event) => {
            setAccountSyncReady(false);
            setSyncedAccountToken(null);
            setCartItems([]);
            setFavorites([]);
            if (event.detail?.reason === 'logout') {
                localStorage.removeItem('guestCartItems');
                localStorage.removeItem('guestFavorites');
                localStorage.removeItem('cartItems');
                localStorage.removeItem('favorites');
            }
            void loadAccountState();
        };
        window.addEventListener('velorian-auth-change', handleAuthChange);
        void loadAccountState();
        return () => {
            mounted = false;
            window.removeEventListener('velorian-auth-change', handleAuthChange);
        };
    }, []);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            localStorage.setItem('guestCartItems', JSON.stringify(cartItems));
            return undefined;
        }
        if (!accountSyncReady || syncedAccountToken !== token) return undefined;

        const timer = window.setTimeout(async () => {
            if (localStorage.getItem('authToken') !== token) return;
            try {
                const response = await fetch(`${API_URL}/api/account/cart`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', ...requestHeaders(token) },
                    body: JSON.stringify({
                        items: cartItems.map((item) => ({
                            productId: productKey(item),
                            quantity: item.quantity || 1,
                        })),
                    }),
                });
                const payload = await response.json();
                if (!response.ok) throw new Error(payload.message || 'Could not save your cart.');
                if (localStorage.getItem('authToken') === token) {
                    localStorage.removeItem('guestCartItems');
                }
            } catch (error) {
                console.error('Cart synchronization failed:', error);
                setNotification({
                    isVisible: true,
                    message: error instanceof Error ? error.message : 'Cart synchronization failed.',
                    product: null,
                    type: 'error',
                });
            }
        }, 250);
        return () => window.clearTimeout(timer);
    }, [cartItems, accountSyncReady, syncedAccountToken]);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            localStorage.setItem('guestFavorites', JSON.stringify(favorites));
            return undefined;
        }
        if (!accountSyncReady || syncedAccountToken !== token) return undefined;

        const timer = window.setTimeout(async () => {
            if (localStorage.getItem('authToken') !== token) return;
            try {
                const response = await fetch(`${API_URL}/api/account/favorites`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', ...requestHeaders(token) },
                    body: JSON.stringify({ productIds: favorites.map(productKey) }),
                });
                const payload = await response.json();
                if (!response.ok) throw new Error(payload.message || 'Could not save favorites.');
                if (localStorage.getItem('authToken') === token) {
                    localStorage.removeItem('guestFavorites');
                }
            } catch (error) {
                console.error('Favorite synchronization failed:', error);
                setNotification({
                    isVisible: true,
                    message: error instanceof Error ? error.message : 'Favorite synchronization failed.',
                    product: null,
                    type: 'error',
                });
            }
        }, 250);
        return () => window.clearTimeout(timer);
    }, [favorites, accountSyncReady, syncedAccountToken]);

    const cartItemsNumber = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

    const showNotification = (message, product, type = 'success') => {
        setNotification({ isVisible: true, message, product, type });
        window.setTimeout(() => {
            setNotification((previous) => ({ ...previous, isVisible: false }));
        }, 3000);
    };

    const handleClickLink = (event, category, name) => {
        event?.preventDefault();
        setCurrentFilter(category);
        setActiveLink(name);
    };

    const clearCartItem = (id) => {
        setCartItems((items) => items.filter((item) => productKey(item) !== String(id)));
    };

    const ClearCart = () => setCartItems([]);

    const handleAddToCart = (product, quantity = 1) => {
        const selectedQuantity = Number(quantity);
        const productId = productKey(product);
        if (!productId || !Number.isSafeInteger(selectedQuantity) || selectedQuantity < 1) {
            showNotification('Choose a valid quantity before adding this product.', product, 'error');
            return false;
        }

        const availableStock = Number(product.stock);
        const existing = cartItems.find((item) => productKey(item) === productId);
        const nextQuantity = (Number(existing?.quantity) || 0) + selectedQuantity;
        if (Number.isFinite(availableStock) && (!product.inStock || nextQuantity > availableStock)) {
            showNotification(`Only ${Math.max(availableStock, 0)} unit(s) are currently available.`, product, 'error');
            return false;
        }

        setCartItems((items) => {
            const current = items.find((item) => productKey(item) === productId);
            if (current) {
                return items.map((item) => productKey(item) === productId
                    ? { ...item, quantity: (Number(item.quantity) || 0) + selectedQuantity }
                    : item);
            }
            return [...items, { ...product, quantity: selectedQuantity }];
        });
        showNotification(`${selectedQuantity} added to your cart.`, product, 'cart');
        return true;
    };

    const handleSizeSelect = (size) => setSelectedSize(size);

    const decreaseQuantity = (productId) => {
        setCartItems((items) => items
            .map((item) => productKey(item) === String(productId)
                ? { ...item, quantity: Math.max(0, (Number(item.quantity) || 1) - 1) }
                : item)
            .filter((item) => item.quantity > 0));
    };

    const toggleFavorite = (product) => {
        const id = productKey(product);
        if (!id) return;
        const exists = favorites.some((item) => productKey(item) === id);
        setFavorites((items) => exists
            ? items.filter((item) => productKey(item) !== id)
            : [...items, product]);
        showNotification(exists ? 'Removed from favorites.' : 'Added to favorites.', product);
    };

    const isProductFavorite = (id) => favorites.some((item) => productKey(item) === String(id));
    const handleCheckout = (value) => setCheckout(Boolean(value));
    const getCurrentProductId = () => {
        const match = window.location.pathname.match(/\/Product\/(\d+)/);
        return match ? Number(match[1]) : null;
    };
    const getCartTotal = () => cartItems.reduce(
        (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 1),
        0,
    );

    const value = {
        data,
        productsLoading,
        productsError,
        checkout,
        cartItems,
        cartItemsNumber,
        ProductNumber: cartItemsNumber,
        currentFilter,
        handleAddToCart,
        decreaseQuantity,
        handleFilter: setCurrentFilter,
        handleCheckout,
        getCurrentProductId,
        getCartTotal,
        ClearCart,
        clearCart: ClearCart,
        clearCartItem,
        handleClickLink,
        activeLink,
        favorites,
        toggleFavorite,
        isProductFavorite,
        selectedSize,
        handleSizeSelect,
        notification,
        showNotification,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);

export default CartProvider;
