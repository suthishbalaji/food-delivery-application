const http = require('http');

const postRequest = (path, data, token = null) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(JSON.stringify(data)),
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    resolve(body);
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(JSON.stringify(data));
        req.end();
    });
};

const run = async () => {
    try {
        console.log('Logging in...');
        const loginRes = await postRequest('/api/auth/login', {
            email: 'admin@fooddash.com',
            password: 'admin123'
        });
        console.log('Login response:', JSON.stringify(loginRes, null, 2));

        // If login fails, try registering a temp user
        let token = loginRes.token;
        if (!token) {
            console.log('Login failed, registering temp user...');
            const regRes = await postRequest('/api/auth/register', {
                name: 'Temp API User',
                email: 'temp' + Date.now() + '@api.com',
                password: 'password123'
            });
            console.log('Register response:', JSON.stringify(regRes, null, 2));
            token = regRes.token;
        }

        if (!token) {
            console.error('Failed to get token');
            return;
        }
        console.log('Token acquired.');

        console.log('Creating order...');
        const orderData = {
            items: [{ name: 'Native Test Food', price: 15, quantity: 2 }],
            totalAmount: 30,
            address: '789 Native Node St',
            phone: '555-0000',
            paymentMethod: 'Native HTTP'
        };

        const orderRes = await postRequest('/api/orders', orderData, token);
        console.log('Order Response:', orderRes);

    } catch (e) {
        console.error('Error:', e);
    }
};

run();
