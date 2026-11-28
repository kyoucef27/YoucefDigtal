import { useState, useEffect } from 'react';

export const useCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCartFromStorage();
  }, []);

  const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Failed to load cart from storage:', error);
    }
  };

  const saveCartToStorage = (items) => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save cart to storage:', error);
    }
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const productId = product.id || product.specid;
      const existingItem = prev.find(item => (item.id || item.specid) === productId);
      
      let updatedCart;
      if (existingItem) {
        updatedCart = prev.map(item =>
          (item.id || item.specid) === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedCart = [...prev, { ...product, id: productId, quantity }];
      }
      
      saveCartToStorage(updatedCart);
      return updatedCart;
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const updatedCart = prev.filter(item => (item.id || item.specid) !== productId);
      saveCartToStorage(updatedCart);
      return updatedCart;
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev => {
      const updatedCart = prev.map(item =>
        (item.id || item.specid) === productId
          ? { ...item, quantity }
          : item
      );
      saveCartToStorage(updatedCart);
      return updatedCart;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const isInCart = (productId) => {
    return cartItems.some(item => (item.id || item.specid) === productId);
  };

  const getItemQuantity = (productId) => {
    const item = cartItems.find(item => (item.id || item.specid) === productId);
    return item ? item.quantity : 0;
  };

  return {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    isInCart,
    getItemQuantity,
    isEmpty: cartItems.length === 0
  };
};