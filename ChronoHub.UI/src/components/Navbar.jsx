import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { BsSearch, BsHeart, BsBag } from 'react-icons/bs';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const { wishlist } = useContext(WishlistContext);
    const navigate = useNavigate();

    const cartCount = cart ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
    const wishlistCount = wishlist && wishlist.items ? wishlist.items.length : 0;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-luxury sticky-top">
            <div className="container">
                <Link className="navbar-brand text-gold fs-3 fw-bold" style={{ letterSpacing: '2px' }} to="/">CHRONOHUB</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <Link className="nav-link mx-2" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link mx-2" to="/men">Men</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link mx-2" to="/women">Women</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link mx-2" to="/about">About</Link>
                        </li>
                    </ul>
                    <div className="d-flex align-items-center">
                        <Link to="/search" className="text-white me-3 fs-5"><BsSearch /></Link>
                        <Link to="/wishlist" className="text-white me-3 fs-5 position-relative">
                            <BsHeart />
                            {wishlistCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="text-white me-4 fs-5 position-relative">
                            <BsBag />
                            {cartCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="dropdown">
                                <button className="btn btn-outline-gold dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                    {user.name}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end bg-dark-gray border-secondary">
                                    {user.role === 'Admin' && (
                                        <li><Link className="dropdown-item text-white" to="/admin">Dashboard</Link></li>
                                    )}
                                    <li><Link className="dropdown-item text-white" to="/profile">Profile</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/orders">Orders</Link></li>
                                    <li><hr className="dropdown-divider border-secondary" /></li>
                                    <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-outline-gold px-4">Login</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
