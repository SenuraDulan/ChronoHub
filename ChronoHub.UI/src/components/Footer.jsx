import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="text-white py-5 mt-auto">
            <div className="container">
                <div className="row gy-4">
                    <div className="col-lg-4 col-md-6">
                        <h4 className="text-gold fw-bold mb-4" style={{ letterSpacing: '2px' }}>CHRONOHUB</h4>
                        <p className="text-muted pe-4">The ultimate destination for luxury watches. We offer the finest collection of premium timepieces from around the world.</p>
                    </div>
                    <div className="col-lg-2 col-md-6">
                        <h5 className="mb-4">Shop</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/men" className="text-muted text-decoration-none hover-gold">Men's Watches</Link></li>
                            <li className="mb-2"><Link to="/women" className="text-muted text-decoration-none hover-gold">Women's Watches</Link></li>
                            <li className="mb-2"><Link to="/new-arrivals" className="text-muted text-decoration-none hover-gold">New Arrivals</Link></li>
                            <li className="mb-2"><Link to="/bestsellers" className="text-muted text-decoration-none hover-gold">Best Sellers</Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h5 className="mb-4">Customer Service</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/contact" className="text-muted text-decoration-none">Contact Us</Link></li>
                            <li className="mb-2"><Link to="/faq" className="text-muted text-decoration-none">FAQ</Link></li>
                            <li className="mb-2"><Link to="/shipping" className="text-muted text-decoration-none">Shipping & Returns</Link></li>
                            <li className="mb-2"><Link to="/warranty" className="text-muted text-decoration-none">Warranty</Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h5 className="mb-4">Newsletter</h5>
                        <p className="text-muted">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                        <div className="input-group mb-3">
                            <input type="email" className="form-control bg-dark border-secondary text-white" placeholder="Enter your email" />
                            <button className="btn btn-gold" type="button">Subscribe</button>
                        </div>
                    </div>
                </div>
                <div className="row mt-5 pt-4 border-top border-secondary">
                    <div className="col-md-6 text-center text-md-start">
                        <p className="text-muted mb-0">&copy; {new Date().getFullYear()} ChronoHub. All rights reserved.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <Link to="/privacy" className="text-muted text-decoration-none me-3">Privacy Policy</Link>
                        <Link to="/terms" className="text-muted text-decoration-none">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
