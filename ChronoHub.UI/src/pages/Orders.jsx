import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Orders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyOrders = async () => {
            try {
                const response = await api.get('/orders/myorders');
                setOrders(response.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load your orders.');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchMyOrders();
        } else {
            setLoading(false);
        }
    }, [user]);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-gold"></div></div>;

    if (!user) return <div className="container py-5 text-center"><h2 className="text-danger">Please login to view orders</h2></div>;

    const getStatusBadge = (status) => {
        switch(status) {
            case 'Pending': return 'bg-warning text-dark';
            case 'Shipped': return 'bg-info text-dark';
            case 'Delivered': return 'bg-success';
            case 'Cancelled': return 'bg-danger';
            default: return 'bg-secondary';
        }
    };

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-4 fw-bold" style={{ letterSpacing: '1px' }}>MY ORDERS</h2>
            
            {error && <div className="alert alert-danger rounded-0 border-0">{error}</div>}

            {orders.length === 0 ? (
                <div className="card luxury-card p-5 text-center">
                    <h4 className="text-muted">You haven't placed any orders yet.</h4>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle">
                        <thead>
                            <tr className="text-muted">
                                <th>Order ID</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Total Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(o => (
                                <tr key={o.id}>
                                    <td>#{o.id}</td>
                                    <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                                    <td>{o.itemCount} items</td>
                                    <td className="text-gold fw-bold">${o.totalPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(o.status)}`}>{o.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Orders;
