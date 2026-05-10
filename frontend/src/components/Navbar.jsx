import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { ShoppingCart, User, LogOut, Heart, Package, LayoutDashboard, Menu, X, Store, Search, ShoppingBag } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const { wishlist } = useContext(WishlistContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setMenuOpen(false);
    };

    const totalCartItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <nav className="navbar">
            <div className="page-container" style={{ padding: '0 1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '62px' }}>
                    {/* Brand */}
                    <Link to="/" className="navbar-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'var(--grad-premium)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px var(--primary-glow)' }}>
                            <Store size={20} color="white" />
                        </div>
                        <span style={{ fontWeight: '800', fontSize: '1.4rem', color: 'var(--secondary)', letterSpacing: '-0.03em' }}>AdiZon</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="hidden md:flex">
                        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Collections</Link>

                        <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 0.5rem' }} />

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {/* Search Trigger (Mock) */}
                            <button className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.6rem' }}><Search size={20} /></button>

                            {/* Cart */}
                            <Link to="/cart" className="nav-link" style={{ position: 'relative', padding: '0.6rem', color: totalCartItems > 0 ? 'var(--primary)' : 'var(--text-muted)' }}>
                                <ShoppingBag size={20} />
                                {totalCartItems > 0 && (
                                    <span style={{ position: 'absolute', top: '4px', right: '4px', background: 'var(--accent)', color: 'white', fontSize: '0.65rem', fontWeight: '800', minWidth: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(244, 63, 94, 0.4)' }}>
                                        {totalCartItems}
                                    </span>
                                )}
                            </Link>

                            {user ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '0.5rem' }}>
                                    <Link to="/wishlist" className="nav-link" style={{ position: 'relative', padding: '0.6rem' }}>
                                        <Heart size={20} />
                                        {wishlist.length > 0 && <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%' }} />}
                                    </Link>

                                    <Link to="/profile" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.3rem 0.75rem', borderRadius: '14px', background: 'var(--bg-main)', border: '1px solid var(--border)', transition: 'all 0.3s ease' }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--grad-premium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '0.75rem' }}>
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--secondary)' }}>{user.name.split(' ')[0]}</span>
                                    </Link>
                                    <button onClick={handleLogout} className="btn-premium" style={{ padding: '0.5rem', borderRadius: '10px', background: 'none', color: 'var(--text-muted)', boxShadow: 'none' }} onMouseOver={e => e.currentTarget.style.color = '#ef4444'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                                        <LogOut size={18} />
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '0.5rem' }}>
                                    <Link to="/login" style={{ textDecoration: 'none', fontSize: '0.9rem', fontWeight: '600', color: 'var(--secondary)', padding: '0.5rem 1rem' }}>Login</Link>
                                    <Link to="/register" className="btn-premium" style={{ textDecoration: 'none', fontSize: '0.85rem', padding: '0.6rem 1.2rem' }}>Get Started</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu toggle */}
                    <button className="md:hidden" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary)' }} onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div style={{
                        padding: '1.5rem 0',
                        display: 'flex', flexDirection: 'column', gap: '0.5rem',
                        animation: 'slideInUp 0.3s ease'
                    }}>
                        <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
                        <Link to="/cart" className="nav-link" onClick={() => setMenuOpen(false)}>My Cart ({totalCartItems})</Link>
                        {user ? (
                            <>
                                <Link to="/wishlist" className="nav-link" onClick={() => setMenuOpen(false)}>Wishlist</Link>
                                <Link to="/profile" className="nav-link" onClick={() => setMenuOpen(false)}>My Account</Link>
                                <button onClick={handleLogout} className="nav-link" style={{ textAlign: 'left', background: 'none', cursor: 'pointer', border: 'none', width: '100%', color: 'var(--accent)' }}>Sign Out</button>
                            </>
                        ) : (
                            <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Sign In</Link>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
