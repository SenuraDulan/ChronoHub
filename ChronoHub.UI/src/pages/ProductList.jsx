import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';

const ProductList = ({ initialGender }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    // Parse search queries
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get('search') || '';
    const categoryQuery = searchParams.get('category') || '';
    
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let url = '/products?';
                if (initialGender) url += `gender=${initialGender}&`;
                if (searchQuery) url += `search=${searchQuery}&`;
                if (categoryQuery) url += `category=${categoryQuery}&`;

                const response = await api.get(url);
                setProducts(response.data);
            } catch (err) {
                console.error("Error fetching products", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [initialGender, searchQuery, categoryQuery, location.search]);

    return (
        <div className="container py-5">
            <h2 className="text-gold fw-bold mb-4" style={{ letterSpacing: '1px' }}>
                {initialGender ? `${initialGender}'s Collection` : 'All Watches'} 
                {searchQuery && ` - Search: "${searchQuery}"`}
            </h2>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-gold" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">No products found matching your criteria.</h4>
                </div>
            ) : (
                <div className="row g-4">
                    {products.map((product) => (
                        <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                            <div className="card luxury-card bg-transparent h-100 rounded-0 border-0 text-center p-3">
                                <Link to={`/product/${product.id}`} className="text-decoration-none">
                                    <div className="position-relative bg-white p-4 mb-3" style={{ height: '250px' }}>
                                        <img 
                                            src={product.images && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/600'} 
                                            className="img-fluid" 
                                            alt={product.name} 
                                            style={{ maxHeight: '100%', objectFit: 'contain' }} 
                                        />
                                    </div>
                                    <h5 className="text-white mb-1 text-truncate">{product.name}</h5>
                                    <p className="text-muted small mb-2">{product.brand}</p>
                                    <h6 className="text-gold fw-bold">${product.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h6>
                                </Link>
                                <button className="btn btn-outline-light btn-sm w-100 rounded-0 mt-3 hover-gold-bg">Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;
