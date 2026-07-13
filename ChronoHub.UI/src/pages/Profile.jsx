import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
    const { user } = useContext(AuthContext);

    if (!user) return <div className="container py-5 text-center"><h2>Please login</h2></div>;

    return (
        <div className="container py-5">
            <h2 className="text-gold mb-5 fw-bold" style={{ letterSpacing: '1px' }}>MY PROFILE</h2>
            
            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card luxury-card p-4 h-100">
                        <div className="text-center mb-4">
                            <div className="bg-dark-gray rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 border border-secondary" style={{ width: '100px', height: '100px' }}>
                                <h1 className="text-gold m-0">{user.name.charAt(0).toUpperCase()}</h1>
                            </div>
                            <h4 className="text-white mb-1">{user.name}</h4>
                            <p className="text-muted mb-0">{user.email}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-8">
                    <div className="card luxury-card p-4 h-100">
                        <h4 className="text-white mb-4 border-bottom border-secondary pb-3">ACCOUNT DETAILS</h4>
                        <form>
                            <div className="mb-3">
                                <label className="form-label text-muted">Full Name</label>
                                <input type="text" className="form-control" defaultValue={user.name} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Email Address</label>
                                <input type="email" className="form-control" defaultValue={user.email} readOnly />
                            </div>
                            <button className="btn btn-gold px-4 mt-3 rounded-0">SAVE CHANGES</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
