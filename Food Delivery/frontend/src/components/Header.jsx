import { ShoppingBag, UtensilsCrossed, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ cartCount, onCartClick, user, onLoginClick, onLogout, onSearchChange }) => {
    const location = useLocation();

    return (
        <header>
            <div className="container header-content">
                <Link to="/" className="logo-container">
                    <UtensilsCrossed size={32} />
                    <span>FoodDash</span>
                </Link>

                <div className="search-bar">
                    <Search size={20} color="#747D8C" />
                    <input
                        type="text"
                        placeholder="Search for delicious food..."
                        onChange={(e) => onSearchChange(e.target.value)}
                        style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '10px', width: '100%', fontSize: '15px' }}
                    />
                </div>

                <nav>
                    <ul className="nav-links">
                        <li><Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Menu</Link></li>
                        <li><Link to="/offers" className={`nav-link ${location.pathname === '/offers' ? 'active' : ''}`}>Offers</Link></li>
                        <li><Link to="/myorders" className={`nav-link ${location.pathname === '/myorders' ? 'active' : ''}`}>My Orders</Link></li>
                        {user?.role === 'admin' && <li><Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>Admin Panel</Link></li>}
                    </ul>
                </nav>

                <div className="header-right">
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{ fontWeight: '600', color: 'var(--secondary)' }}>{user.name}</span>
                            <button className="btn btn-primary" onClick={onLogout} style={{ padding: '8px 16px', fontSize: '14px' }}>Logout</button>
                        </div>
                    ) : (
                        <button className="btn btn-primary" onClick={onLoginClick}>Login</button>
                    )}
                    <div className="cart-icon" onClick={onCartClick}>
                        <ShoppingBag size={28} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
