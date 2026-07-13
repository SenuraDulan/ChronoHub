import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            fetchOrders();
        } catch (err) {
            console.error(err);
            alert("Failed to update status");
        }
    };

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-gold"></div></div>;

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
        <div>
            <h4 className="text-white mb-4 border-bottom border-secondary pb-2">Manage Orders</h4>
            
            {orders.length === 0 ? (
                <p className="text-muted">No orders found.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle">
                        <thead>
                            <tr className="text-muted">
                                <th>Order ID</th>
                                <th>Date</th>
                                <th>Customer</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(o => (
                                <tr key={o.id}>
                                    <td>#{o.id}</td>
                                    <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                                    <td>{o.customerName} <br/><small className="text-muted">{o.city}</small></td>
                                    <td className="text-gold fw-bold">${o.totalPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(o.status)}`}>{o.status}</span>
                                    </td>
                                    <td>
                                        <select 
                                            className="form-select form-select-sm rounded-0 bg-dark-gray text-white border-secondary"
                                            value={o.status}
                                            onChange={(e) => updateStatus(o.id, e.target.value)}
                                            style={{ width: '130px' }}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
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

export default AdminOrders;
