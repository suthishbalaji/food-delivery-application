const axios = require('axios');

const createTestOrder = async () => {
    try {
        // 1. Login to get token
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'test@test.com',
            password: 'password123'
        });
        const token = loginRes.data.token;

        // 2. Create Order
        const orderData = {
            items: [{ name: 'Test Food', price: 10, quantity: 1 }],
            totalAmount: 10,
            address: '456 Verified Blvd',
            phone: '555-9999',
            paymentMethod: 'Cash on Delivery'
        };

        const orderRes = await axios.post('http://localhost:5000/api/orders', orderData, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('Order created:', orderRes.data);
    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
};

createTestOrder();
