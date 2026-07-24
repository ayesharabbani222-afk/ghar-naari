import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const currentId = product._id || product.id;
            const existing = prevCart.find(item => (item._id || item.id) === currentId);

            if (existing) {
                return prevCart.map(item =>
                    (item._id || item.id) === currentId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => (item._id || item.id) !== productId));
    };

    const clearCart = () => setCart([]);

    // Force the price and quantity to be converted to Numbers so it adds up mathematically
    const getCartTotal = () => cart.reduce((total, item) => total + (Number(item.price) * Number(item.quantity)), 0);
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal }}>
            {children}
        </CartContext.Provider>
    );
};