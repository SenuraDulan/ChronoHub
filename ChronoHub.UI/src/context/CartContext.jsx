import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user } = useContext(AuthContext);

    const fetchCart = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const response = await api.get('/cart');
            setCart(response.data);
        } catch (error) {
            console.error("Failed to load cart", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            toast.error("Please login to add to cart");
            return;
        }
        try {
            await api.post('/cart/items', { productId, quantity });
            await fetchCart(); // Refresh cart
            toast.success("Added to Cart!", { icon: "🛍️" });
        } catch (error) {
            console.error("Failed to add to cart", error);
            toast.error("Failed to add to cart");
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            await api.delete(`/cart/items/${itemId}`);
            await fetchCart();
            toast.info("Item removed from cart");
        } catch (error) {
            console.error("Failed to remove from cart", error);
            toast.error("Failed to remove item");
        }
    };

    const updateQuantity = async (itemId, quantity) => {
        if (quantity < 1) return;
        try {
            await api.put(`/cart/items/${itemId}`, { quantity });
            await fetchCart();
        } catch (error) {
            console.error("Failed to update cart", error);
        }
    };

    return (
        <CartContext.Provider value={{ cart, loading, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    );
};
