import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ChevronLeft, ShoppingCart, Heart, Star, CheckCircle, AlertCircle, Package, Shield, Truck } from 'lucide-react';

const StarRating = ({ rating = 0, numReviews = 0 }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="stars" style={{ display: 'flex', gap: '3px' }}>
            {[1, 2, 3, 4, 5].map(n => (
                <Star key={n} size={20} fill={n <= Math.round(rating) ? '#f59e0b' : 'none'} color={n <= Math.round(rating) ? '#f59e0b' : '#e2e8f0'} />
            ))}
        </div>
        <span style={{ fontWeight: '800', color: 'var(--secondary)', fontSize: '1.1rem' }}>{rating.toFixed(1)}</span>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>({numReviews} verified reviews)</span>
    </div>
);

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const { toggleWishlist, isWishlisted } = useWishlist();
    const { showToast } = useToast();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <div className="spinner" />
        </div>
    );
    if (!product) return (
        <div className="page-container">
            <div className="empty-state"><AlertCircle size={48} color="#c7d2fe" style={{ marginBottom: '1rem' }} /><h3>Product Not Found</h3></div>
        </div>
    );

    const rating = product.rating || parseFloat((3.5 + Math.random() * 1.5).toFixed(1));
    const wishlisted = isWishlisted(product._id);

    const handleAddToCart = () => {
        addToCart(product, qty);
        showToast(`${qty}x "${product.title}" added to cart!`, 'success');
        navigate('/cart');
    };

    const handleWishlist = () => {
        toggleWishlist(product);
        showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!', wishlisted ? 'info' : 'success');
    };

    return (
        <div className="page-container animate-entrance">
            <button onClick={() => navigate(-1)} className="btn-secondary" style={{ marginBottom: '2rem', padding: '0.6rem 1.2rem', borderRadius: '12px' }}>
                <ChevronLeft size={18} /> Back to Gallery
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'start' }} className="product-detail-grid">
                {/* Image Gallery */}
                <div style={{ position: 'sticky', top: '100px' }} className="animate-entrance stagger-1">
                    <div style={{ borderRadius: '24px', overflow: 'hidden', background: '#f8fafc', aspectRatio: '1', border: '1px solid var(--border)', boxShadow: 'var(--shadow-premium)' }}>
                        <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </div>

                {/* Product Info */}
                <div className="animate-entrance stagger-2">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                        <span className="category-pill">{product.category}</span>
                        {product.stock > 0 ? (
                            <span className="badge-success" style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>In Stock</span>
                        ) : (
                            <span className="badge-danger" style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>Out of Stock</span>
                        )}
                    </div>

                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', color: 'var(--secondary)', marginBottom: '1rem', lineHeight: '1.1' }}>{product.title}</h1>

                    <div style={{ marginBottom: '2rem' }}>
                        <StarRating rating={product.avgRating} numReviews={product.numReviews} />
                    </div>

                    <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--secondary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                        <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>$</span>{product.price}
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem' }}>{product.description}</p>

                    <div className="divider" style={{ margin: '2rem 0' }} />

                    {/* Actions */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-main)', border: '1px solid var(--border)', borderRadius: '14px', padding: '0.3rem' }}>
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="btn-icon" style={{ background: 'white', border: '1px solid var(--border)' }}>-</button>
                                <span style={{ width: '50px', textAlign: 'center', fontWeight: '700', fontSize: '1.1rem' }}>{qty}</span>
                                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="btn-icon" style={{ background: 'white', border: '1px solid var(--border)' }}>+</button>
                            </div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Only {product.stock} units left!</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-premium btn-lg" style={{ flex: 1, height: '64px', fontSize: '1.2rem' }}>
                                <ShoppingCart size={22} /> Add to Cart
                            </button>
                            <button onClick={handleWishlist} className="btn-secondary" style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-lg)' }}>
                                <Heart size={24} fill={wishlisted ? 'var(--accent)' : 'none'} color={wishlisted ? 'var(--accent)' : 'currentColor'} />
                            </button>
                        </div>
                    </div>

                    {/* Perks Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '3rem' }}>
                        {[
                            { icon: Truck, label: 'Free Shipping' },
                            { icon: Shield, label: 'Secure Payment' },
                            { icon: Package, label: '30-Day Returns' }
                        ].map(({ icon: Icon, label }) => (
                            <div key={label} style={{ textAlign: 'center', padding: '1.25rem', background: 'var(--bg-main)', borderRadius: '18px', border: '1px solid var(--border)' }}>
                                <Icon size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
                                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary)' }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div style={{ marginTop: '6rem' }}>
                <div className="section-header">
                    <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Verified Reviews</h2>
                    <div style={{ background: 'var(--bg-main)', padding: '0.5rem 1.25rem', borderRadius: '99px', border: '1px solid var(--border)', fontWeight: '700', color: 'var(--primary)' }}>
                        {product.reviews.length} total reviews
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '5rem' }} className="reviews-grid">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {product.reviews.length === 0 ? (
                            <div className="empty-state" style={{ padding: '4rem' }}>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No reviews yet. Be the first to share your experience!</p>
                            </div>
                        ) : (
                            product.reviews.map(rev => (
                                <div key={rev._id} style={{ padding: '2rem', background: 'white', borderRadius: '24px', border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--grad-premium)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>
                                                {rev.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{rev.name}</div>
                                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(rev.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4, 5].map(n => (
                                                <Star key={n} size={16} fill={n <= rev.rating ? '#f59e0b' : 'none'} color={n <= rev.rating ? '#f59e0b' : '#e2e8f0'} />
                                            ))}
                                        </div>
                                    </div>
                                    <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--secondary)' }}>"{rev.comment}"</p>
                                </div>
                            ))
                        )}
                    </div>
                    <div>
                        <ReviewForm productId={id} onReviewAdded={() => window.location.reload()} />
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .product-detail-grid, .reviews-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
                }
            `}</style>
        </div>
    );
};

const ReviewForm = ({ productId, onReviewAdded }) => {
    const { user } = useContext(AuthContext);
    const { showToast } = useToast();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return showToast('Please login to write a review', 'error');

        setSubmitting(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`http://localhost:5000/api/products/${productId}/reviews`, { rating, comment }, config);
            showToast('Review submitted successfully!', 'success');
            onReviewAdded();
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to submit review', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    if (!user) return (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', borderRadius: '20px' }}>
            <h4 style={{ fontWeight: '800', marginBottom: '1rem', color: 'var(--primary-dark)' }}>Love this product?</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--secondary)', marginBottom: '1.5rem' }}>Sign in to share your thoughts with other shoppers.</p>
            <Link to="/login" className="btn btn-secondary btn-full">Login to Review</Link>
        </div>
    );

    return (
        <div className="card" style={{ padding: '2rem', borderRadius: '24px', position: 'sticky', top: '100px' }}>
            <h4 style={{ fontWeight: '800', marginBottom: '1.25rem', color: 'var(--primary-dark)' }}>Write a Review</h4>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="input-group">
                    <label className="input-label">Rating</label>
                    <div style={{ display: 'flex', gap: '8px', cursor: 'pointer', padding: '0.4rem 0' }}>
                        {[1, 2, 3, 4, 5].map(n => (
                            <Star
                                key={n}
                                size={24}
                                onClick={() => setRating(n)}
                                fill={n <= rating ? '#f59e0b' : 'none'}
                                stroke={n <= rating ? '#f59e0b' : '#d1d5db'}
                                style={{ transition: 'transform 0.1s' }}
                                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.2)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                            />
                        ))}
                    </div>
                </div>
                <div className="input-group">
                    <label className="input-label">Your Comment</label>
                    <textarea
                        className="input-field"
                        rows="4"
                        placeholder="What did you think of this product?"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        required
                        style={{ resize: 'none' }}
                    />
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Post Review'}
                </button>
            </form>
        </div>
    );
};

export default ProductDetails;
