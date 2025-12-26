import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, size) => {
        console.log("Adding to cart:", product, size);
        setCartItems(prev => {
            // Check if same product + size exists
            const existing = prev.find(item => item.product.id === product.id && item.size === size);
            if (existing) {
                console.log("Item exists, updating quantity");
                return prev.map(item =>
                    item === existing ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            console.log("Adding new item");
            return [...prev, { product, size, quantity: 1 }];
        });
    };

    const removeFromCart = (productId, size) => {
        setCartItems(prev => prev.filter(item => !(item.product.id === productId && item.size === size)));
    };

    const updateQuantity = (productId, size, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId, size);
            return;
        }
        setCartItems(prev => prev.map(item =>
            (item.product.id === productId && item.size === size) ? { ...item, quantity } : item
        ));
    }

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = item.product.offer_price || item.product.price;
            return total + (price * item.quantity);
        }, 0);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal }}>
            {children}
        </CartContext.Provider>
    );
};
