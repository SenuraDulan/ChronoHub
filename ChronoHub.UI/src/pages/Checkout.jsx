import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import api from '../services/api';

const Checkout = () => {
    const { cart, fetchCart } = useContext(CartContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        address: '',
        city: '',
        postalCode: '',
        paymentMethod: 'Cash on Delivery'
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/orders/checkout', formData);
            // Re-fetch cart so it clears globally
            if (fetchCart) await fetchCart();
            alert("Order placed successfully!");
            navigate('/profile'); // Or an order success page
        } catch (err) {
            setError(err.response?.data?.message || 'Checkout failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!cart || !cart.items || cart.items.length === 0) {
        return <div className="container py-5 text-center"><h2>Your cart is empty.</h2></div>;
    }

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-4 fw-bold" style={{ letterSpacing: '1px' }}>CHECKOUT</h2>
            
            <div className="row">
                <div className="col-lg-7 mb-4">
                    <div className="card luxury-card p-4">
                        <h4 className="text-white mb-4 border-bottom border-secondary pb-3">SHIPPING DETAILS</h4>
                        
                        {error && <div className="alert alert-danger rounded-0 border-0">{error}</div>}
                        
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-muted">Full Name</label>
                                <input type="text" name="fullName" className="form-control rounded-0" onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Phone Number</label>
                                <input type="text" name="phoneNumber" className="form-control rounded-0" onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Street Address</label>
                                <input type="text" name="address" className="form-control rounded-0" onChange={handleChange} required />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">City</label>
                                    <input type="text" name="city" className="form-control rounded-0" onChange={handleChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Postal Code</label>
                                    <input type="text" name="postalCode" className="form-control rounded-0" onChange={handleChange} required />
                                </div>
                            </div>
                            
                            <h4 className="text-white mt-4 mb-3 border-bottom border-secondary pb-3">PAYMENT METHOD</h4>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="radio" name="paymentMethod" value="Cash on Delivery" checked={formData.paymentMethod === 'Cash on Delivery'} onChange={handleChange} />
                                <label className="form-check-label text-white">Cash on Delivery</label>
                            </div>
                            <div className="form-check mb-4">
                                <input className="form-check-input" type="radio" name="paymentMethod" value="Credit Card" checked={formData.paymentMethod === 'Credit Card'} onChange={handleChange} />
                                <label className="form-check-label text-white">Credit Card (Simulation)</label>
                            </div>
                            
                            <button type="submit" className="btn btn-gold btn-lg w-100 rounded-0" disabled={loading}>
                                {loading ? 'PROCESSING...' : 'PLACE ORDER'}
                            </button>
                        </form>
                    </div>
                </div>
                
                <div className="col-lg-5">
                    <div className="card luxury-card p-4 bg-dark-gray">
                        <h4 className="text-white mb-4 border-bottom border-secondary pb-3">ORDER SUMMARY</h4>
                        {cart.items.map(item => (
                            <div key={item.id} className="d-flex justify-content-between mb-3 align-items-center">
                                <div className="d-flex align-items-center">
                                    <img src={item.productImage || 'https://via.placeholder.com/50'} alt={item.productName} style={{ width: '40px' }} className="me-3 bg-white p-1" />
                                    <div>
                                        <span className="text-white d-block">{item.productName}</span>
                                        <span className="text-muted small">Qty: {item.quantity}</span>
                                    </div>
                                </div>
                                <span className="text-white">${(item.productPrice * item.quantity).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                            </div>
                        ))}
                        <hr className="border-secondary my-4" />
                        <div className="d-flex justify-content-between">
                            <span className="text-white fw-bold fs-5">Total</span>
                            <span className="text-gold fw-bold fs-5">${cart.totalPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
