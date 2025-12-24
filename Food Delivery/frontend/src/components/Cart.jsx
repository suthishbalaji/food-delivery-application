import React, { useState } from 'react';
import { X, ShoppingCart, MapPin, Phone, CreditCard, ChevronRight, ChevronLeft } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onCheckout }) => {
    const [step, setStep] = useState(1); // 1: Review, 2: Address, 3: Payment
    const [formData, setFormData] = useState({
        address: '',
        phone: '',
        paymentMethod: 'Credit Card'
    });

    if (!isOpen) return null;

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else onCheckout(formData);
    };

    const handleBack = () => setStep(step - 1);

    const isNextDisabled = () => {
        if (step === 2 && (!formData.address || !formData.phone)) return true;
        return false;
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {step > 1 && <ChevronLeft className="close-btn" onClick={handleBack} />}
                        <h2>{step === 1 ? 'Your Cart' : step === 2 ? 'Delivery Details' : 'Payment Method'}</h2>
                    </div>
                    <X className="close-btn" size={24} onClick={onClose} />
                </div>

                <div className="cart-items" style={{ flex: 1, overflowY: 'auto' }}>
                    {step === 1 && (
                        cartItems.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '40px 0', opacity: 0.5 }}>
                                <ShoppingCart size={64} style={{ marginBottom: '20px' }} />
                                <p>Your cart is empty.</p>
                            </div>
                        ) : (
                            cartItems.map((item, index) => (
                                <div key={index} className="cart-item animate-fade-in">
                                    <img src={item.image} alt={item.name} />
                                    <div className="cart-item-info">
                                        <div className="cart-item-name">{item.name}</div>
                                        <div className="cart-item-price">${item.price.toFixed(2)}</div>
                                    </div>
                                </div>
                            ))
                        )
                    )}

                    {step === 2 && (
                        <div className="auth-form animate-fade-in">
                            <div className="input-group">
                                <MapPin size={20} color="var(--primary)" />
                                <input
                                    type="text"
                                    placeholder="Delivery Address"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>
                            <div className="input-group">
                                <Phone size={20} color="var(--primary)" />
                                <input
                                    type="text"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {['Credit Card', 'Cash on Delivery', 'PayPal'].map(method => (
                                <div
                                    key={method}
                                    onClick={() => setFormData({ ...formData, paymentMethod: method })}
                                    style={{
                                        padding: '15px',
                                        borderRadius: '12px',
                                        border: `2px solid ${formData.paymentMethod === method ? 'var(--primary)' : '#eee'}`,
                                        background: formData.paymentMethod === method ? '#fff5f5' : 'white',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        transition: 'var(--transition)'
                                    }}
                                >
                                    <CreditCard size={20} color={formData.paymentMethod === method ? 'var(--primary)' : '#747d8c'} />
                                    <span style={{ fontWeight: '600' }}>{method}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="cart-total">
                    <div className="total-row">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button
                        className="checkout-btn"
                        disabled={cartItems.length === 0 || isNextDisabled()}
                        onClick={handleNext}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                        {step === 3 ? 'Place Order' : 'Continue'}
                        <ChevronRight size={18} />
                    </button>
                    {step === 1 && cartItems.length > 0 && (
                        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', marginTop: '10px' }}>
                            Next: Delivery Details
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Cart;
