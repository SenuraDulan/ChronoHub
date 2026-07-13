import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                // Just fetch all and take first 4 for now as "New Arrivals"
                const response = await api.get('/products');
                setFeaturedProducts(response.data.slice(0, 4));
            } catch (err) {
                console.error("Failed to load products", err);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="position-relative d-flex align-items-center" style={{ minHeight: '80vh', backgroundColor: '#050505', backgroundImage: 'url("/images/watches/watch%202.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay' }}>
                <div className="position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
                <div className="container position-relative z-1">
                    <div className="row">
                        <div className="col-lg-8 col-md-10">
                            <h1 className="display-3 fw-bold text-white mb-4" style={{ letterSpacing: '2px' }}>
                                TIME IS THE ULTIMATE <span className="text-gold">LUXURY</span>
                            </h1>
                            <p className="lead text-light mb-5 fs-4" style={{ maxWidth: '600px' }}>
                                Discover our curated collection of premium timepieces crafted for those who appreciate excellence.
                            </p>
                            <div className="d-flex gap-3">
                                <Link to="/men" className="btn btn-gold btn-lg px-5 py-3 rounded-0 fw-bold">Shop Men</Link>
                                <Link to="/women" className="btn btn-outline-gold btn-lg px-5 py-3 rounded-0 fw-bold">Shop Women</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="py-5">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h2 className="text-gold fw-bold mb-3" style={{ letterSpacing: '1px' }}>NEW ARRIVALS</h2>
                        <div className="mx-auto bg-gold" style={{ width: '60px', height: '2px' }}></div>
                    </div>
                    
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-gold" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {featuredProducts.map((product) => (
                                <div key={product.id} className="col-md-3">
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
                                        <button className="btn btn-outline-light btn-sm w-100 rounded-0 mt-3 hover-gold-bg">View Details</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    <div className="text-center mt-5">
                        <Link to="/search" className="btn btn-outline-gold rounded-0 px-4 py-2">View All Collection</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
