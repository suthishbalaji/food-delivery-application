import React, { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import axios from 'axios';

const Login = ({ isOpen, onClose, onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
            const response = await axios.post(`${API_URL}${endpoint}`, formData);
            localStorage.setItem('token', response.data.token);
            onLoginSuccess(response.data.user);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div className="modal-content" style={{ height: 'auto', borderRadius: '30px', width: '450px' }} onClick={(e) => e.stopPropagation()}>
                <div className="auth-header">
                    <X className="close-btn" size={24} style={{ float: 'right' }} onClick={onClose} />
                    <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{isLogin ? 'Login to continue ordering' : 'Sign up to get started'}</p>
                </div>

                {error && <div style={{ background: '#fff0f0', color: '#ff4757', padding: '12px', borderRadius: '12px', marginBottom: '20px', textAlign: 'center', fontWeight: '600' }}>{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="input-group">
                            <User size={20} color="var(--text-muted)" />
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    )}
                    <div className="input-group">
                        <Mail size={20} color="var(--text-muted)" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="input-group">
                        <Lock size={20} color="var(--text-muted)" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button className="checkout-btn" type="submit">
                        {isLogin ? 'Login' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-footer">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span className="auth-link" onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Create One' : 'Login'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Login;
