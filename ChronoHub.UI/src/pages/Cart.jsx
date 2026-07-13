import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { BsTrash } from 'react-icons/bs';

const Cart = () => {
    const { cart, loading, removeFromCart, updateQuantity } = useContext(CartContext);

    if (loading) {
        return <div className="container py-5 text-center"><div className="spinner-border text-gold"></div></div>;
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="container py-5 text-center">
                <h2 className="text-gold mb-4">YOUR SHOPPING CART</h2>
                <p className="text-muted mb-4">Your cart is currently empty.</p>
                <Link to="/search" className="btn btn-outline-gold px-4 py-2 rounded-0">CONTINUE SHOPPING</Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-5 fw-bold" style={{ letterSpacing: '1px' }}>SHOPPING CART</h2>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card luxury-card bg-transparent border-secondary rounded-0 mb-4">
                        <div className="card-header bg-dark-gray border-secondary py-3">
                            <div className="row text-muted small text-uppercase fw-bold">
                                <div className="col-6">Product</div>
                                <div className="col-2 text-center">Price</div>
                                <div className="col-2 text-center">Quantity</div>
                                <div className="col-2 text-end">Total</div>
                            </div>
                        </div>
                        <div className="card-body p-0">
                            {cart.items.map(item => (
                                <div key={item.id} className="row align-items-center border-bottom border-secondary m-0 p-3">
                                    <div className="col-6 d-flex align-items-center">
                                        <img src={item.productImage || 'https://via.placeholder.com/100'} alt={item.productName} style={{ width: '80px', objectFit: 'contain' }} className="me-3 bg-white p-2" />
                                        <div>
                                            <Link to={`/product/${item.productId}`} className="text-white text-decoration-none d-block mb-1 fw-bold">{item.productName}</Link>
                                            <button onClick={() => removeFromCart(item.id)} className="btn btn-link text-muted p-0 small text-decoration-none hover-gold"><BsTrash /> Remove</button>
                                        </div>
                                    </div>
                                    <div className="col-2 text-center text-white">
                                        ${item.productPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </div>
                                    <div className="col-2 text-center">
                                        <div className="input-group input-group-sm w-75 mx-auto">
                                            <button className="btn btn-outline-secondary rounded-0 text-white" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                            <input type="text" className="form-control text-center bg-transparent text-white border-secondary rounded-0" value={item.quantity} readOnly />
                                            <button className="btn btn-outline-secondary rounded-0 text-white" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                    </div>
                                    <div className="col-2 text-end text-gold fw-bold">
                                        ${(item.productPrice * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card luxury-card bg-dark-gray border-secondary rounded-0 p-4">
                        <h4 className="text-white mb-4 border-bottom border-secondary pb-3">ORDER SUMMARY</h4>

                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span>Subtotal</span>
                            <span className="text-white">${cart.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span>Shipping</span>
                            <span className="text-white">Calculated at checkout</span>
                        </div>

                        <hr className="border-secondary my-4" />

                        <div className="d-flex justify-content-between mb-4">
                            <span className="text-white fw-bold fs-5">Estimated Total</span>
                            <span className="text-gold fw-bold fs-5">${cart.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>

                        <Link to="/checkout" className="btn btn-gold btn-lg w-100 rounded-0 fw-bold">PROCEED TO CHECKOUT</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
