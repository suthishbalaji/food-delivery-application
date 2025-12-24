import React from 'react';

const Offers = () => {
    const offers = [
        { title: '50% OFF', desc: 'On your first order above $20', code: 'FIRST50', color: '#FF4D4D' },
        { title: 'Free Delivery', desc: 'On all orders from select restaurants', code: 'FREEDEL', color: '#4CAF50' },
        { title: 'Buy 1 Get 1', desc: 'On all pizzas every Tuesday', code: 'TUESBOGO', color: '#FFC048' },
    ];

    return (
        <div className="container" style={{ paddingTop: '40px' }}>
            <h2 className="menu-title">Exclusive Offers</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                {offers.map((offer, idx) => (
                    <div key={idx} className="glass" style={{ padding: '40px', textAlign: 'center', borderTop: `8px solid ${offer.color}` }}>
                        <h3 style={{ fontSize: '32px', color: offer.color, marginBottom: '10px' }}>{offer.title}</h3>
                        <p style={{ color: '#666', marginBottom: '20px' }}>{offer.desc}</p>
                        <div style={{ background: '#f0f0f0', padding: '10px', borderRadius: '8px', border: '2px dashed #ccc', fontWeight: 'bold', fontSize: '18px' }}>
                            CODE: {offer.code}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Offers;
