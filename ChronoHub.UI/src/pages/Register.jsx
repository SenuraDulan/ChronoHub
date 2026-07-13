import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        setLoading(true);

        try {
            await api.post('/auth/register', { fullName, email, password });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register. Please try again.');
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
                            <h2 className="text-center text-gold mb-4 fw-bold" style={{ letterSpacing: '1px' }}>REGISTER</h2>
                            
                            {error && <div className="alert alert-danger border-0 bg-danger text-white">{error}</div>}
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-muted">Full Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={fullName} 
                                        onChange={(e) => setFullName(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label text-muted">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={email} 
                                        onChange={(e) => setEmail(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label text-muted">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={password} 
                                        onChange={(e) => setPassword(e.target.value)} 
                                        required 
                                        minLength="8"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted">Confirm Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control form-control-lg rounded-0" 
                                        value={confirmPassword} 
                                        onChange={(e) => setConfirmPassword(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="btn btn-gold btn-lg w-100 rounded-0 mb-3" 
                                    disabled={loading}
                                >
                                    {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                                </button>
                                
                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">Already have an account? <Link to="/login" className="text-gold text-decoration-none">Login here</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
