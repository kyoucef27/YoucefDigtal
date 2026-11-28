import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL, normalizeProduct } from '../lib/api';
const CartContext = createContext();
const CartProvider = ({ children }) => {
    const [checkout, setCheckout] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [cartItemsNumber, setCartItemsNumber] = useState(0);
    const [ProductNumber, setProductNumber] = useState(0);
    const [currentFilter, setCurrentFilter] = useState('all');
    const [activeLink, setActiveLink] = useState('');
    const [favorites, setFavorites] = useState([]);
    const [selectedSize, setSelectedSize] = useState('M');

    const [data, setData] = useState([]);


    const [notification, setNotification] = useState({
        isVisible: false,
        message: '',
        product: null,
        type: 'success'
    });

    
    // data
    useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const json = await res.json();

        if (json.success) {
          setData((json.products || []).map(normalizeProduct));
        } else {
          console.error('Fetch error:', json.message || json.error);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      }
    };

    fetchProducts();
  }, []);



    useEffect(() => {
        const savedCart = localStorage.getItem('cartItems');
        const savedFavorites = localStorage.getItem('favorites');

        console.log('Loading from localStorage...');
        console.log('Saved cart:', savedCart);

        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                console.log('Parsed cart:', parsedCart);
                setCartItems(parsedCart);
                // Calculate total quantity from all items
                const totalQuantity = parsedCart.reduce((sum, item) => sum + (item.quantity || 1), 0);
                setCartItemsNumber(totalQuantity);
                setProductNumber(totalQuantity);
            } catch (error) {
                console.error('Error parsing cart from localStorage:', error);
                localStorage.removeItem('cartItems');
            }
        }

        if (savedFavorites) {
            try {
                setFavorites(JSON.parse(savedFavorites));
            } catch (error) {
                console.error('Error parsing favorites from localStorage:', error);
                localStorage.removeItem('favorites');
            }
        }
    }, []);

    useEffect(() => {
        if (cartItems.length > 0) {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            console.log('Cart saved to localStorage:', cartItems);
        } else {
            localStorage.removeItem('cartItems');
            console.log('Cart cleared from localStorage');
        }
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const showNotification = (message, product, type = 'success') => {
        setNotification({
            isVisible: true,
            message,
            product,
            type
        });

        setTimeout(() => {
            setNotification(prev => ({ ...prev, isVisible: false }));
        }, 3000);
    };

    const handleClickLink = (e, category, name) => {
        e.preventDefault();
        handleFilter(category);
        setActiveLink(name);
    };

    const clearCartItem = (id) => {
        const updatedCartItems = cartItems.filter(item => item.specid !== id);
        setCartItems(updatedCartItems);
        const removedCount = cartItems.length - updatedCartItems.length;
        setCartItemsNumber(cartItemsNumber - removedCount);
        setProductNumber(ProductNumber - removedCount);
    }

    const ClearCart = () => {
        setCartItems([]);
        setCartItemsNumber(0);
    }

    const handleAddToCart = (product) => {
        const existingItemIndex = cartItems.findIndex(
            item => item.specid === product.specid && item.selectedSize === (product.selectedSize || selectedSize)
        );

        if (existingItemIndex >= 0) {
            const updatedCartItems = [...cartItems];
            if (!updatedCartItems[existingItemIndex].quantity) {
                updatedCartItems[existingItemIndex].quantity = 1;
            }
            updatedCartItems[existingItemIndex].quantity += 1;
            setCartItems(updatedCartItems);

            showNotification('Added one more to your cart!', product, 'cart');
        } else {
            setCartItems([...cartItems, {
                ...product,
                quantity: 1,
                selectedSize: product.selectedSize || selectedSize
            }]);

            showNotification('Added to your cart!', product, 'cart');
        }

        setCartItemsNumber(cartItemsNumber + 1);
        setProductNumber(ProductNumber + 1);
    };

    const handleSizeSelect = (size) => {
        setSelectedSize(size);
    };

    const decreaseQuantity = (productId) => {
        const existingItemIndex = cartItems.findIndex(item => item.specid === productId);

        if (existingItemIndex >= 0) {
            const updatedCartItems = [...cartItems];
            if (updatedCartItems[existingItemIndex].quantity > 1) {
                updatedCartItems[existingItemIndex].quantity -= 1;
                setCartItems(updatedCartItems);
                setCartItemsNumber(cartItemsNumber - 1);
                setProductNumber(ProductNumber - 1);
            } else {
                clearCartItem(productId);
            }
        }
    };

    const toggleFavorite = (product) => {
        const isFavorite = favorites.some(item => item.specid === product.specid);

        if (isFavorite) {
            setFavorites(favorites.filter(item => item.specid !== product.specid));
            showNotification('Removed from favorites', product, 'success');
        } else {
            setFavorites([...favorites, product]);
            showNotification('Added to favorites', product, 'success');
        }
    };

    const isProductFavorite = (productId) => {
        return favorites.some(item => item.specid === productId);
    };

    const handleFilter = (filter) => {
        setCurrentFilter(filter);
    }

    const handleCheckout = (checkout) => {
        setCheckout(!checkout);
    }

    const getCurrentProductId = () => {
        const path = window.location.pathname;
        const match = path.match(/\/Product\/(\d+)/);
        return match ? parseInt(match[1], 10) : null;
    }

    const value = {
        data,
        checkout,
        cartItems,
        cartItemsNumber,
        ProductNumber,
        currentFilter,
        handleAddToCart,
        decreaseQuantity,
        handleFilter,
        handleCheckout,
        getCurrentProductId,
        ClearCart,
        clearCartItem,
        handleClickLink,
        activeLink,
        favorites,
        toggleFavorite,
        isProductFavorite,
        selectedSize,
        handleSizeSelect,
        notification,
        showNotification
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);

export default CartProvider;