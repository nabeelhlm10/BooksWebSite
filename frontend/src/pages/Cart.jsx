import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Trash2, ShoppingBag, ArrowRight, Plus, Minus, ShoppingCart } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQty, clearCart } = useContext(CartContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shipping = subtotal >= 50 ? 0 : 4.99;
    const total = (subtotal + shipping).toFixed(2);

    const handleRemove = (item) => {
        removeFromCart(item._id);
        showToast(`"${item.title}" removed from cart`, 'info');
    };

    return (
        <div className="page-container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2.2rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.6rem', background: 'var(--bg-main)', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex' }}>
                        <ShoppingBag color="var(--primary)" size={28} />
                    </div>
                    Shopping Cart
                </h1>
                {cartItems.length > 0 && (
                    <button onClick={() => { clearCart(); showToast('Cart cleared', 'info'); }} className="btn btn-secondary btn-sm" style={{ padding: '0.6rem 1.2rem' }}>Clear All Items</button>
                )}
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-state" style={{ padding: '5rem 2rem', background: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--border)' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                        <ShoppingCart size={40} color="var(--secondary)" />
                    </div>
                    <h3 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)', fontWeight: '800' }}>Your cart is empty</h3>
                    <p style={{ color: 'var(--secondary)', marginBottom: '2.5rem', maxWidth: '300px', margin: '0 auto 2.5rem' }}>Explore our featured collection and find something special for yourself.</p>
                    <Link to="/" className="btn btn-primary btn-lg" style={{ padding: '0.9rem 2rem' }}>Start Shopping</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(300px, 380px)', gap: '2.5rem', alignItems: 'start' }} className="cart-grid">
                    {/* Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {cartItems.map(item => (
                            <div key={item._id} className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderRadius: '20px', transition: 'transform 0.2s' }}
                                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                                <Link to={`/product/${item._id}`} style={{ flexShrink: 0 }}>
                                    <div style={{ width: '90px', height: '90px', borderRadius: '14px', overflow: 'hidden', background: 'var(--bg-main)', border: '1px solid var(--border)' }}>
                                        <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                </Link>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <Link to={`/product/${item._id}`} style={{ textDecoration: 'none' }}>
                                        <h4 style={{ fontWeight: '700', color: 'var(--primary-dark)', marginBottom: '0.35rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '1.05rem' }}>{item.title}</h4>
                                    </Link>
                                    <p style={{ color: 'var(--primary)', fontWeight: '800', fontSize: '1.1rem' }}>${item.price}</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border)', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: 'var(--bg-main)' }}>
                                    <button onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))} style={{ width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-dark)', fontWeight: '800' }}>
                                        <Minus size={14} />
                                    </button>
                                    <span style={{ width: '40px', textAlign: 'center', fontWeight: '800', fontSize: '1rem', color: 'var(--primary-dark)' }}>{item.qty}</span>
                                    <button onClick={() => updateQty(item._id, Math.min(item.stock || 99, item.qty + 1))} style={{ width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-dark)', fontWeight: '800' }}>
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0, minWidth: '90px' }}>
                                    <div style={{ fontWeight: '800', color: 'var(--primary-dark)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>${(item.qty * item.price).toFixed(2)}</div>
                                    <button onClick={() => handleRemove(item)} style={{ background: 'none', border: 'none', color: 'var(--secondary)', cursor: 'pointer', transition: 'all 0.2s', padding: '0.4rem' }}
                                        onMouseOver={e => { e.currentTarget.style.color = 'var(--error)'; e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderRadius = '8px'; }}
                                        onMouseOut={e => { e.currentTarget.style.color = 'var(--secondary)'; e.currentTarget.style.background = 'none'; }}
                                    ><Trash2 size={18} /></button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="card" style={{ borderRadius: '24px', padding: '2rem', background: 'var(--bg-card)', position: 'sticky', top: '100px' }}>
                        <h2 style={{ fontWeight: '800', color: 'var(--primary-dark)', marginBottom: '1.75rem', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            Order Summary
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                                <span>Subtotal ({cartItems.reduce((a, b) => a + b.qty, 0)} items)</span>
                                <span style={{ fontWeight: '700', color: 'var(--primary-dark)' }}>${subtotal.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                                <span>Shipping Estimate</span>
                                <span style={{ fontWeight: '800', color: shipping === 0 ? 'var(--success)' : 'var(--primary-dark)' }}>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                            </div>
                            {shipping > 0 && <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', background: 'var(--bg-main)', padding: '0.6rem', borderRadius: '8px' }}>Add ${(50 - subtotal).toFixed(2)} more for free shipping</p>}
                        </div>
                        <div className="divider" style={{ margin: '1.5rem 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                            <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary-dark)' }}>Total</span>
                            <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '900', fontSize: '1.8rem', color: 'var(--primary)' }}>${total}</span>
                        </div>
                        <button onClick={() => navigate('/checkout')} className="btn btn-primary btn-lg btn-full" style={{ padding: '1rem', fontSize: '1.1rem' }}>
                            Secure Checkout  <ArrowRight size={18} style={{ marginLeft: '0.6rem' }} />
                        </button>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem', color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '600', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.color = 'var(--secondary)'}>
                            ← Return to Shop
                        </Link>
                    </div>
                </div>
            )
            }
            <style>{`@media(max-width:900px){.cart-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
    );
};

export default Cart;
