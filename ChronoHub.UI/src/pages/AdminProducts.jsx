import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BsPencil, BsTrash, BsPlus } from 'react-icons/bs';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        name: '', brand: '', gender: 'Men', description: '', price: 0, 
        discount: 0, stock: 0, categoryId: 1, images: [],
        warranty: '1 Year', strapMaterial: 'Leather'
    });

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await api.delete(`/products/${id}`);
                fetchProducts();
            } catch (err) {
                console.error(err);
                alert("Failed to delete product");
            }
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            brand: product.brand,
            gender: product.gender,
            description: product.description,
            price: product.price,
            discount: product.discount,
            stock: product.stock,
            categoryId: product.categoryId || 1,
            images: product.images,
            warranty: product.warranty || '1 Year',
            strapMaterial: product.strapMaterial || 'Leather'
        });
        setShowForm(true);
    };

    const handleAddNew = () => {
        setEditingProduct(null);
        setFormData({
            name: '', brand: '', gender: 'Men', description: '', price: 0, 
            discount: 0, stock: 0, categoryId: 1, images: [],
            warranty: '1 Year', strapMaterial: 'Leather'
        });
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Ensure images is an array of strings
            let processedData = { ...formData };
            if (typeof processedData.images === 'string') {
                if (processedData.images.trim() === '') {
                    processedData.images = [];
                } else {
                    processedData.images = processedData.images.split(',').map(s => s.trim()).filter(s => s !== '');
                }
            }

            if (editingProduct) {
                await api.put(`/products/${editingProduct.id}`, processedData);
            } else {
                await api.post('/products', processedData);
            }
            setShowForm(false);
            fetchProducts();
        } catch (err) {
            console.error(err.response?.data);
            alert("Failed to save product: " + JSON.stringify(err.response?.data?.errors || err.response?.data || err.message));
        }
    };

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-gold"></div></div>;

    if (showForm) {
        return (
            <div className="card luxury-card p-4">
                <div className="d-flex justify-content-between mb-4">
                    <h4 className="text-white">{editingProduct ? 'Edit Product' : 'Add New Product'}</h4>
                    <button className="btn btn-outline-light btn-sm rounded-0" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="text-muted small">Name</label>
                            <input type="text" className="form-control rounded-0" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="text-muted small">Brand</label>
                            <input type="text" className="form-control rounded-0" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} required />
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Price ($)</label>
                            <input type="number" step="0.01" className="form-control rounded-0" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} required />
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Stock</label>
                            <input type="number" className="form-control rounded-0" value={formData.stock} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} required />
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Gender</label>
                            <select className="form-control rounded-0" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                                <option>Men</option>
                                <option>Women</option>
                                <option>Unisex</option>
                            </select>
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Category</label>
                            <select className="form-control rounded-0" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: parseInt(e.target.value)})}>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.name} ({c.gender})</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Warranty</label>
                            <select className="form-control rounded-0" value={formData.warranty} onChange={e => setFormData({...formData, warranty: e.target.value})}>
                                <option>1 Year</option>
                                <option>2 Years</option>
                                <option>5 Years</option>
                                <option>Lifetime</option>
                            </select>
                        </div>
                        <div className="col-md-3 mb-3">
                            <label className="text-muted small">Strap Material</label>
                            <select className="form-control rounded-0" value={formData.strapMaterial} onChange={e => setFormData({...formData, strapMaterial: e.target.value})}>
                                <option>Leather</option>
                                <option>Oystersteel</option>
                                <option>Rose Gold</option>
                                <option>Rubber</option>
                                <option>Titanium</option>
                            </select>
                        </div>
                        <div className="col-12 mb-3">
                            <label className="text-muted small">Description</label>
                            <textarea className="form-control rounded-0" rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
                        </div>
                        <div className="col-12 mb-4">
                            <label className="text-muted small">Image URLs (comma separated)</label>
                            <input type="text" className="form-control rounded-0" value={Array.isArray(formData.images) ? formData.images.join(', ') : formData.images} onChange={e => setFormData({...formData, images: e.target.value})} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-gold rounded-0 px-4">SAVE PRODUCT</button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between mb-4">
                <h4 className="text-white border-bottom border-secondary pb-2">Manage Products</h4>
                <button onClick={handleAddNew} className="btn btn-gold rounded-0 btn-sm"><BsPlus /> Add New</button>
            </div>
            
            <div className="table-responsive">
                <table className="table table-dark table-hover align-middle">
                    <thead>
                        <tr className="text-muted">
                            <th>ID</th>
                            <th>Product</th>
                            <th>Brand</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id}>
                                <td>#{p.id}</td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <img src={p.images && p.images[0] ? p.images[0] : 'https://via.placeholder.com/40'} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} className="me-3 bg-white p-1" />
                                        <span>{p.name}</span>
                                    </div>
                                </td>
                                <td>{p.brand}</td>
                                <td>${p.price.toLocaleString()}</td>
                                <td>
                                    <span className={`badge ${p.stock > 0 ? 'bg-success' : 'bg-danger'}`}>{p.stock} in stock</span>
                                </td>
                                <td>
                                    <button onClick={() => handleEdit(p)} className="btn btn-sm btn-outline-light rounded-0 me-2"><BsPencil /></button>
                                    <button onClick={() => handleDelete(p.id)} className="btn btn-sm btn-outline-danger rounded-0"><BsTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
