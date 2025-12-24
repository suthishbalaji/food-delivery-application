import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import FoodCard from './components/FoodCard';
import Cart from './components/Cart';
import Login from './components/Login';
import MyOrders from './pages/MyOrders';
import Offers from './pages/Offers';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Burgers', 'Pizza', 'Salads', 'Sushi', 'Pasta', 'Indian', 'Breakfast', 'Main Course', 'Desserts', 'Beverages'];

  useEffect(() => {
    fetchFoods(searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const fetchFoods = async (search = '', category = 'All') => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/foods?search=${search}&category=${category}`);
      setFoods(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching foods:', error);
      setLoading(false);
    }
  };

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const handleCheckout = async (checkoutData) => {
    if (!user) {
      setIsLoginOpen(true);
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
      await axios.post(`${API_URL}/api/orders`, {
        items: cart.map(item => ({
          foodId: item._id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        })),
        totalAmount,
        address: checkoutData.address,
        phone: checkoutData.phone,
        paymentMethod: checkoutData.paymentMethod
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Order placed successfully!');
      setCart([]);
      setIsCartOpen(false);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order.');
    }
  };

  const HomePage = () => (
    <>
      <section className="hero animate-fade-in" style={{ padding: '40px 0' }}>
        <h1>Delicious Food Delivered to Your Door</h1>
        <p>Order from the best restaurants in your city with just a few clicks. Fast, fresh, and reliable.</p>
      </section>

      <div className="category-container">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="menu-section">
        <h2 className="menu-title">Explore Our Menu</h2>
        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading deliciousness...</p>
        ) : (
          <div className="food-grid">
            {foods.map(food => (
              <FoodCard
                key={food._id}
                food={food}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );

  return (
    <Router>
      <div className="app">
        <div className="container">
          <Header
            cartCount={cart.length}
            onCartClick={() => setIsCartOpen(true)}
            user={user}
            onLoginClick={() => setIsLoginOpen(true)}
            onLogout={handleLogout}
            onSearchChange={setSearchQuery}
          />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/myorders" element={<MyOrders />} />
            <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <HomePage />} />
          </Routes>
        </div>

        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cart}
          onCheckout={handleCheckout}
        />

        <Login
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    </Router>
  );
};

export default App;
