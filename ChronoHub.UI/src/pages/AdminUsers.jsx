import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BsTrash } from 'react-icons/bs';
import { toast } from 'react-toastify';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (userId) => {
        if (window.confirm("Are you sure you want to permanently delete this user? All their data will be lost.")) {
            try {
                await api.delete(`/users/${userId}`);
                toast.success("User deleted successfully");
                fetchUsers();
            } catch (err) {
                console.error(err);
                toast.error("Failed to delete user. They might have related records (orders, reviews) preventing deletion.");
            }
        }
    };

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-gold"></div></div>;

    return (
        <div>
            <h4 className="text-white border-bottom border-secondary pb-2 mb-4">Manage Users</h4>
            
            <div className="table-responsive">
                <table className="table table-dark table-hover align-middle">
                    <thead>
                        <tr className="text-muted">
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td><span className="text-truncate d-inline-block" style={{ maxWidth: '100px' }} title={u.id}>{u.id}</span></td>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>
                                    <button 
                                        onClick={() => handleDelete(u.id)} 
                                        className="btn btn-sm btn-outline-danger rounded-0"
                                        title="Delete User"
                                    >
                                        <BsTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-muted">No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsers;
