import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminUsers from './AdminUsers';

const AdminDashboard = () => {
    const { user, loading } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('products');

    if (loading) {
        return <div className="container py-5 text-center"><div className="spinner-border text-gold"></div></div>;
    }

    if (!user || user.role !== 'Admin') {
        return <div className="container py-5 text-center"><h2 className="text-danger">Access Denied</h2></div>;
    }

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-4 fw-bold" style={{ letterSpacing: '1px' }}>ADMIN DASHBOARD</h2>
            
            <div className="row">
                <div className="col-md-3 mb-4">
                    <div className="card luxury-card p-3 h-100">
                        <div className="nav flex-column nav-pills" role="tablist" aria-orientation="vertical">
                            <button 
                                className={`nav-link text-start rounded-0 ${activeTab === 'products' ? 'active bg-gold text-dark fw-bold' : 'text-white'}`} 
                                onClick={() => setActiveTab('products')}
                            >
                                Manage Products
                            </button>
                            <button 
                                className={`nav-link text-start rounded-0 mt-2 ${activeTab === 'orders' ? 'active bg-gold text-dark fw-bold' : 'text-white'}`} 
                                onClick={() => setActiveTab('orders')}
                            >
                                Manage Orders
                            </button>
                            <button 
                                className={`nav-link text-start rounded-0 mt-2 ${activeTab === 'users' ? 'active bg-gold text-dark fw-bold' : 'text-white'}`} 
                                onClick={() => setActiveTab('users')}
                            >
                                Manage Users
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="col-md-9">
                    <div className="card luxury-card p-4">
                        {activeTab === 'products' && <AdminProducts />}
                        {activeTab === 'orders' && <AdminOrders />}
                        {activeTab === 'users' && <AdminUsers />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
