import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { CartContext } from '../context/CartContext';
import { Heart, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';

const Wishlist = () => {
    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);
    const { showToast } = useToast();

    const handleMoveToCart = (product) => {
        addToCart(product, 1);
        removeFromWishlist(product._id);
        showToast(`"${product.title}" moved to cart!`, 'success');
    };

    const handleRemove = (product) => {
        removeFromWishlist(product._id);
        showToast(`"${product.title}" removed from wishlist`, 'info');
    };

    return (
        <div className="page-container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Heart size={30} color="#ef4444" fill="#ef4444" /> My Wishlist
                    <span className="badge badge-danger" style={{ fontSize: '0.85rem' }}>{wishlist.length}</span>
                </h1>
                <Link to="/" className="btn btn-secondary btn-sm"><ArrowLeft size={15} /> Back to Shop</Link>
            </div>

            {wishlist.length === 0 ? (
                <div className="empty-state">
                    <Heart size={56} color="#fca5a5" style={{ marginBottom: '1.25rem' }} />
                    <h3 style={{ marginBottom: '0.5rem', color: '#0f172a' }}>Your wishlist is empty</h3>
                    <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Click the ♡ button on products to save them here.</p>
                    <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>Explore Products</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    {wishlist.map(product => (
                        <div key={product._id} className="card animate-fade-in" style={{ borderRadius: '18px', overflow: 'hidden' }}>
                            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                                <Link to={`/product/${product._id}`}>
                                    <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', cursor: 'pointer' }}
                                        onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                                        onMouseOut={e => e.target.style.transform = 'scale(1)'}
                                    />
                                </Link>
                                <button onClick={() => handleRemove(product)} style={{
                                    position: 'absolute', top: '10px', right: '10px',
                                    width: '34px', height: '34px', borderRadius: '50%',
                                    background: 'white', border: '1px solid #fca5a5', color: '#ef4444',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)', transition: 'all 0.2s'
                                }}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                            <div style={{ padding: '1.1rem' }}>
                                <span style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6366f1' }}>{product.category}</span>
                                <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
                                    <h3 style={{ fontWeight: '700', color: '#0f172a', margin: '0.3rem 0 0.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.title}</h3>
                                </Link>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '1.2rem', color: '#0f172a' }}>${product.price}</span>
                                    <button onClick={() => handleMoveToCart(product)} className="btn btn-primary btn-sm" style={{ fontSize: '0.82rem' }}>
                                        <ShoppingCart size={14} /> Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
