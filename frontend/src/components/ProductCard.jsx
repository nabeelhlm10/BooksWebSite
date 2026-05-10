import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ArrowRight } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const StarRating = ({ rating = 0 }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <Star size={12} fill="#f59e0b" color="#f59e0b" />
        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary-dark)' }}>{rating?.toFixed(1) || '0.0'}</span>
    </div>
);

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const { toggleWishlist, isWishlisted } = useWishlist();
    const { showToast } = useToast();

    const wishlisted = isWishlisted(product._id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
        showToast(`"${product.title}" added to cart`, 'success');
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
        showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', wishlisted ? 'info' : 'success');
    };

    return (
        <Link to={`/product/${product._id}`} className="product-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            {/* Image Container */}
            <div className="product-card-img-container" style={{ position: 'relative' }}>
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-card-img"
                />

                {/* Wishlist Button Overlay */}
                <button
                    onClick={handleWishlist}
                    style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '38px',
                        height: '38px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.9)',
                        backdropFilter: 'blur(8px)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        zIndex: 2,
                        color: wishlisted ? 'var(--accent)' : '#94a3b8',
                        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)'
                    }}>
                    <Heart size={18} fill={wishlisted ? 'var(--accent)' : 'none'} />
                </button>

                {/* Badge Overlay */}
                <div style={{ position: 'absolute', bottom: '12px', left: '12px', zIndex: 2 }}>
                    <span style={{
                        background: 'rgba(15, 23, 42, 0.8)',
                        backdropFilter: 'blur(8px)',
                        color: 'white',
                        padding: '0.3rem 0.75rem',
                        borderRadius: '8px',
                        fontSize: '0.65rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        {product.category}
                    </span>
                </div>
            </div>

            {/* Content Container */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--secondary)', margin: 0, lineHeight: '1.4' }}>
                        {product.title}
                    </h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fffbeb', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid #fef3c7' }}>
                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#92400e' }}>{product.avgRating?.toFixed(1) || '0.0'}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({product.numReviews || 0} reviews)</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <div style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--secondary)', display: 'flex', alignItems: 'baseline', gap: '1px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>$</span>{product.price}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="btn-premium"
                        style={{ padding: '0.6rem', borderRadius: '12px', minWidth: '42px', height: '42px' }}
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
