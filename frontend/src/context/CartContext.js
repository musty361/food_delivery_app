import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [currentStore, setCurrentStore] = useState(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('talabatCart');
    const savedStore = localStorage.getItem('talabatCurrentStore');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedStore) {
      setCurrentStore(JSON.parse(savedStore));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('talabatCart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (currentStore) {
      localStorage.setItem('talabatCurrentStore', JSON.stringify(currentStore));
    }
  }, [currentStore]);

  const addToCart = (item, store) => {
    // If cart has items from different store, clear it
    if (currentStore && currentStore.id !== store.id) {
      setCartItems([{ ...item, quantity: 1 }]);
      setCurrentStore(store);
      return;
    }

    setCurrentStore(store);
    
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
    if (cartItems.length === 1) {
      setCurrentStore(null);
    }
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity === 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(cartItems.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
    setCurrentStore(null);
    localStorage.removeItem('talabatCart');
    localStorage.removeItem('talabatCurrentStore');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      currentStore,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
