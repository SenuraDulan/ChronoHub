import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';

const Wishlist = () => {
    const { wishlist, loading, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = async (productId, itemId) => {
        await addToCart(productId, 1);
        await removeFromWishlist(itemId);
    };

    if (loading) {
        return <div className="container py-5 text-center"><div className="spinner-border text-gold"></div></div>;
    }

    if (!wishlist || !wishlist.items || wishlist.items.length === 0) {
        return (
            <div className="container py-5 text-center">
                <h2 className="text-gold mb-4">YOUR WISHLIST</h2>
                <p className="text-muted mb-4">Your wishlist is currently empty.</p>
                <Link to="/search" className="btn btn-outline-gold px-4 py-2 rounded-0">DISCOVER WATCHES</Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-5 fw-bold" style={{ letterSpacing: '1px' }}>YOUR WISHLIST</h2>

            <div className="row g-4">
                {wishlist.items.map(item => (
                    <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
                        <div className="card luxury-card bg-transparent h-100 rounded-0 border-0 text-center p-3">
                            <button onClick={() => removeFromWishlist(item.id)} className="btn-close position-absolute top-0 end-0 m-3 z-3" aria-label="Remove"></button>
                            <Link to={`/product/${item.productId}`} className="text-decoration-none">
                                <div className="position-relative bg-white p-4 mb-3" style={{ height: '250px' }}>
                                    <img
                                        src={item.productImage || 'https://via.placeholder.com/600'}
                                        className="img-fluid"
                                        alt={item.productName}
                                        style={{ maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                </div>
                                <h5 className="text-white mb-1 text-truncate">{item.productName}</h5>
                                <h6 className="text-gold fw-bold">${item.productPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h6>
                            </Link>
                            <button
                                onClick={() => handleAddToCart(item.productId, item.id)}
                                className="btn btn-outline-light btn-sm w-100 rounded-0 mt-3 hover-gold-bg"
                            >
                                Move to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Wishlist;
