import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { AuthContext } from '../context/AuthContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const { addToCart } = useContext(CartContext);
    const { addToWishlist } = useContext(WishlistContext);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
            } catch (err) {
                console.error("Error fetching product details", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!user) return navigate('/login');
        addToCart(product.id, 1);
    };

    const handleAddToWishlist = () => {
        if (!user) return navigate('/login');
        addToWishlist(product.id);
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-gold" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!product) {
        return <div className="container py-5 text-center"><h2>Product not found</h2></div>;
    }

    return (
        <div className="container py-5">
            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="bg-white p-5 text-center h-100 d-flex align-items-center justify-content-center">
                        <img 
                            src={product.images && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/600'} 
                            alt={product.name} 
                            className="img-fluid"
                            style={{ maxHeight: '500px', objectFit: 'contain' }}
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <p className="text-gold text-uppercase fw-bold letter-spacing-1 mb-1">{product.brand}</p>
                    <h2 className="text-white mb-3">{product.name}</h2>
                    <h3 className="text-white fw-light mb-4">${product.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h3>
                    
                    <p className="text-muted mb-4 lh-lg">{product.description}</p>
                    
                    <div className="d-flex gap-3 mb-5">
                        <button onClick={handleAddToCart} className="btn btn-gold btn-lg rounded-0 px-5 flex-grow-1">ADD TO CART</button>
                        <button onClick={handleAddToWishlist} className="btn btn-outline-light btn-lg rounded-0 px-4">WISHLIST</button>
                    </div>
                    
                    <hr className="border-secondary" />
                    
                    <div className="row mt-4">
                        <div className="col-6 mb-3">
                            <span className="text-muted d-block small text-uppercase">Gender</span>
                            <span className="text-white">{product.gender}</span>
                        </div>
                        <div className="col-6 mb-3">
                            <span className="text-muted d-block small text-uppercase">Warranty</span>
                            <span className="text-white">{product.warranty || 'N/A'}</span>
                        </div>
                        <div className="col-6 mb-3">
                            <span className="text-muted d-block small text-uppercase">Strap Material</span>
                            <span className="text-white">{product.strapMaterial || 'N/A'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
