import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Clock, Calendar, CheckCircle, XCircle } from 'lucide-react';

const MyOrders = () => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/api/orders/myorders`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching orders:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleCancelOrder = async (orderId) => {
        if (!window.confirm('Are you sure you want to cancel this order?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.patch(`${API_URL}/api/orders/${orderId}/cancel`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Order cancelled successfully');
            fetchOrders();
        } catch (error) {
            alert(error.response?.data?.message || 'Error cancelling order');
        }
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '60px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px' }}>
                <Package size={40} color="var(--primary)" />
                <h1 className="menu-title" style={{ marginBottom: 0 }}>Order History</h1>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '100px 0' }}>
                    <div className="loader" style={{ margin: '0 auto 20px' }}></div>
                    <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Retrieving your feast history...</p>
                </div>
            ) : orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '100px 0', background: 'white', borderRadius: '30px', boxShadow: 'var(--shadow)' }}>
                    <Package size={80} style={{ opacity: 0.1, marginBottom: '20px' }} />
                    <h3>No orders yet!</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Your delicious journey starts here.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '25px' }}>
                    {orders.map((order) => (
                        <div key={order._id} className="order-card">
                            <div className="order-header">
                                <div className="order-id">
                                    <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}>Order</span> #{order._id.slice(-8).toUpperCase()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    {(order.status === 'Pending' || order.status === 'Processing') && (
                                        <button
                                            onClick={() => handleCancelOrder(order._id)}
                                            style={{
                                                background: 'none',
                                                border: '1px solid #ff4757',
                                                color: '#ff4757',
                                                padding: '4px 12px',
                                                borderRadius: '50px',
                                                fontSize: '12px',
                                                cursor: 'pointer',
                                                fontWeight: '600'
                                            }}
                                        >
                                            Cancel Order
                                        </button>
                                    )}
                                    <div className={`order-status ${order.status?.toLowerCase()}`}>
                                        {order.status || 'Processing'}
                                    </div>
                                </div>
                            </div>

                            <div className="order-items-preview">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="order-item-mini">
                                        <img src={item.image} alt={item.name} />
                                        <p>{item.name} x{item.quantity || 1}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="order-footer">
                                <div>
                                    <div className="order-date" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Calendar size={14} />
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                                        Delivering to: <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>{order.address}</span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '4px' }}>Total Amount</div>
                                    <div className="order-total-price">${order.totalAmount.toFixed(2)}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;
