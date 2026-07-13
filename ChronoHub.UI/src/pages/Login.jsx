import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            login(response.data.token);
            
            // Redirect based on role
            if (response.data.role === 'Admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card luxury-card p-4">
                        <div className="card-body">
                            <h2 className="text-center text-gold mb-4 fw-bold" style={{ letterSpacing: '1px' }}>LOGIN</h2>
                            
                            {error && <div className="alert alert-danger border-0 bg-danger text-white">{error}</div>}
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="form-label text-muted">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={email} 
                                        onChange={(e) => setEmail(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={password} 
                                        onChange={(e) => setPassword(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="btn btn-gold btn-lg w-100 rounded-0 mb-3" 
                                    disabled={loading}
                                >
                                    {loading ? 'SIGNING IN...' : 'SIGN IN'}
                                </button>
                                
                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">Don't have an account? <Link to="/register" className="text-gold text-decoration-none">Register here</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
