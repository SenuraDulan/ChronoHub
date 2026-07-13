import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user } = useContext(AuthContext);

    const fetchWishlist = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const response = await api.get('/wishlist');
            setWishlist(response.data);
        } catch (error) {
            console.error("Failed to load wishlist", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, [user]);

    const addToWishlist = async (productId) => {
        if (!user) {
            toast.error("Please login to add to wishlist");
            return;
        }
        try {
            await api.post('/wishlist/items', { productId });
            await fetchWishlist(); 
            toast.success("Added to Wishlist!", { icon: "❤️" });
        } catch (error) {
            console.error("Failed to add to wishlist", error);
            toast.error("Failed to add to wishlist");
        }
    };

    const removeFromWishlist = async (itemId) => {
        try {
            await api.delete(`/wishlist/items/${itemId}`);
            await fetchWishlist();
            toast.info("Removed from wishlist");
        } catch (error) {
            console.error("Failed to remove from wishlist", error);
            toast.error("Failed to remove item");
        }
    };

    return (
        <WishlistContext.Provider value={{ wishlist, loading, addToWishlist, removeFromWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};
