import React from 'react';

const About = () => {
    return (
        <div className="container py-5">
            <div className="row align-items-center mb-5">
                <div className="col-lg-6 mb-4 mb-lg-0">
                    <img 
                        src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800&auto=format&fit=crop" 
                        alt="Watch Maker" 
                        className="img-fluid rounded" 
                        style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} 
                    />
                </div>
                <div className="col-lg-6 ps-lg-5">
                    <h1 className="text-gold mb-4 fw-bold" style={{ letterSpacing: '2px' }}>OUR STORY</h1>
                    <h4 className="text-white mb-4">Crafting Time Since 1995</h4>
                    <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                        ChronoHub was founded on a simple principle: time is the most valuable luxury we have, and the instrument used to measure it should be equally precious. What started as a small boutique collection has grown into the premier destination for horology enthusiasts worldwide.
                    </p>
                    <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                        We curate only the finest timepieces, focusing on exceptional craftsmanship, timeless design, and mechanical brilliance. Every watch in our collection tells a story of heritage, precision, and passion.
                    </p>
                </div>
            </div>

            <div className="row g-4 text-center mt-5">
                <div className="col-md-4">
                    <div className="card luxury-card p-4 h-100 border-0 bg-dark-gray">
                        <h2 className="text-gold mb-3"><i className="bi bi-shield-check"></i></h2>
                        <h5 className="text-white mb-3">Authenticity Guaranteed</h5>
                        <p className="text-muted small">Every timepiece goes through a rigorous multi-point inspection by our master watchmakers to ensure 100% authenticity.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card luxury-card p-4 h-100 border-0 bg-dark-gray">
                        <h2 className="text-gold mb-3"><i className="bi bi-globe"></i></h2>
                        <h5 className="text-white mb-3">Global Shipping</h5>
                        <p className="text-muted small">We deliver luxury to your doorstep, anywhere in the world, with fully insured and trackable premium shipping.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card luxury-card p-4 h-100 border-0 bg-dark-gray">
                        <h2 className="text-gold mb-3"><i className="bi bi-award"></i></h2>
                        <h5 className="text-white mb-3">Expert Support</h5>
                        <p className="text-muted small">Our dedicated concierge team is available 24/7 to help you find the perfect watch or assist with your current collection.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
