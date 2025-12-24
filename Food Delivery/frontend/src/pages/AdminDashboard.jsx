import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Plus, Trash2, CheckCircle, Package, Clock, User, Phone, MapPin } from 'lucide-react';

const AdminDashboard = () => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const [view, setView] = useState('orders'); // 'orders' or 'foods'
    const [orders, setOrders] = useState([]);
    const [foods, setFoods] = useState([]);
    const [newFood, setNewFood] = useState({ name: '', price: '', image: '', category: 'All', description: '' });

    const categories = ['Burgers', 'Pizza', 'Salads', 'Sushi', 'Pasta', 'Indian', 'Breakfast', 'Main Course', 'Desserts', 'Beverages'];

    useEffect(() => {
        fetchOrders();
        fetchFoods();
    }, []);

    const fetchOrders = async () => {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_URL}/api/admin/orders`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
    };

    const fetchFoods = async () => {
        const res = await axios.get(`${API_URL}/api/foods`);
        setFoods(res.data);
    };

    const handleUpdateStatus = async (orderId, status) => {
        const token = localStorage.getItem('token');
        await axios.patch(`${API_URL}/api/admin/orders/${orderId}/status`, { status }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchOrders();
    };

    const handleAddFood = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        await axios.post(`${API_URL}/api/foods`, newFood, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setNewFood({ name: '', price: '', image: '', category: 'All', description: '' });
        fetchFoods();
    };

    const handleDeleteFood = async (id) => {
        const token = localStorage.getItem('token');
        await axios.delete(`${API_URL}/api/foods/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchFoods();
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '60px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <LayoutDashboard size={40} color="var(--primary)" />
                    <h1 className="menu-title" style={{ marginBottom: 0 }}>Admin Panel</h1>
                </div>
                <div className="category-container" style={{ margin: 0 }}>
                    <button className={`category-chip ${view === 'orders' ? 'active' : ''}`} onClick={() => setView('orders')}>Orders</button>
                    <button className={`category-chip ${view === 'foods' ? 'active' : ''}`} onClick={() => setView('foods')}>Manage Menu</button>
                </div>
            </div>

            {view === 'orders' ? (
                <div style={{ display: 'grid', gap: '25px' }}>
                    {orders.map(order => (
                        <div key={order._id} className="order-card">
                            <div className="order-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Package size={20} color="var(--primary)" />
                                    <span style={{ fontWeight: 700 }}>#{order._id.slice(-6).toUpperCase()}</span>
                                    <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {['Processing', 'Delivered'].map(status => (
                                        status !== order.status && (
                                            <button
                                                key={status}
                                                className="add-btn"
                                                style={{ fontSize: '12px', padding: '6px 12px' }}
                                                onClick={() => handleUpdateStatus(order._id, status)}
                                            >
                                                Mark as {status}
                                            </button>
                                        )
                                    ))}
                                </div>
                            </div>

                            <div style={{ padding: '20px 0', borderBottom: '1px solid #eee', marginBottom: '20px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <User size={18} color="var(--text-muted)" />
                                        <div>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Customer</div>
                                            <div style={{ fontWeight: 600 }}>{order.user?.name} ({order.user?.email})</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Phone size={18} color="var(--text-muted)" />
                                        <div>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Phone</div>
                                            <div style={{ fontWeight: 600 }}>{order.phone}</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <MapPin size={18} color="var(--text-muted)" />
                                        <div>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Address</div>
                                            <div style={{ fontWeight: 600 }}>{order.address}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-items-preview">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="order-item-mini">
                                        <img src={item.image} alt={item.name} />
                                        <p>{item.name} x{item.quantity}</p>
                                    </div>
                                ))}
                                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Total Amount</div>
                                    <div className="order-total-price">${order.totalAmount.toFixed(2)}</div>
                                    <div style={{ fontSize: '10px', color: 'var(--accent)' }}>Paid via {order.paymentMethod}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '40px' }}>
                    <div className="order-card" style={{ height: 'fit-content', position: 'sticky', top: '100px' }}>
                        <h3 style={{ marginBottom: '20px' }}>Add New Food Item</h3>
                        <form onSubmit={handleAddFood} className="auth-form">
                            <input className="input-group" style={{ padding: '12px' }} type="text" placeholder="Food Name" required value={newFood.name} onChange={e => setNewFood({ ...newFood, name: e.target.value })} />
                            <input className="input-group" style={{ padding: '12px' }} type="number" placeholder="Price" required value={newFood.price} onChange={e => setNewFood({ ...newFood, price: e.target.value })} />
                            <input className="input-group" style={{ padding: '12px' }} type="text" placeholder="Image URL" required value={newFood.image} onChange={e => setNewFood({ ...newFood, image: e.target.value })} />
                            <select className="input-group" style={{ padding: '12px', width: '100%', border: 'none' }} value={newFood.category} onChange={e => setNewFood({ ...newFood, category: e.target.value })}>
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <textarea className="input-group" style={{ padding: '12px', width: '100%', border: 'none', minHeight: '100px' }} placeholder="Description" value={newFood.description} onChange={e => setNewFood({ ...newFood, description: e.target.value })} />
                            <button type="submit" className="btn btn-primary">Add to Menu</button>
                        </form>
                    </div>

                    <div style={{ display: 'grid', gap: '20px' }}>
                        {foods.map(food => (
                            <div key={food._id} className="order-card" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <img src={food.image} alt={food.name} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: '18px' }}>{food.name}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{food.category} • ${food.price}</div>
                                </div>
                                <button className="add-btn" style={{ background: '#ff4444' }} onClick={() => handleDeleteFood(food._id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
