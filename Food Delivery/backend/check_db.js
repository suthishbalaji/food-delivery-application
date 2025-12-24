const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');

require('dotenv').config();

const checkOrders = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food-delivery'); // Fallback to local if env missing
        console.log('Connected to MongoDB');

        const orders = await Order.find().sort({ createdAt: -1 }).limit(5);

        console.log('--- Recent Orders ---');
        orders.forEach(order => {
            console.log(`ID: ${order._id}`);
            console.log(`Status: ${order.status}`);
            console.log(`Address: "${order.address}"`); // Quote it to see empty strings
            console.log(`Payment: ${order.paymentMethod}`);
            console.log('-------------------');
        });

        const admin = await User.findOne({ email: 'admin@fooddash.com' });
        console.log('--- Admin User ---');
        if (admin) {
            console.log(`Email: ${admin.email}`);
            console.log(`Role: ${admin.role}`);
        } else {
            console.log('Admin user not found');
        }

        mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkOrders();
