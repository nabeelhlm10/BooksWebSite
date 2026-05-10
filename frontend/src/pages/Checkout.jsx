import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { CreditCard, MapPin, Package, CheckCircle, ArrowRight, Shield } from 'lucide-react';

const STEPS = ['Shipping', 'Review', 'Place Order'];

const Checkout = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);

    const [shipping, setShipping] = useState({ address: '', city: '', postalCode: '', country: '' });

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shippingFee = subtotal >= 50 ? 0 : 4.99;
    const total = (subtotal + shippingFee).toFixed(2);

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/orders', {
                orderItems: cartItems.map(item => ({ ...item, product: item._id })),
                shippingAddress: shipping,
                paymentMethod: 'Card',
                totalPrice: parseFloat(total),
            }, { headers: { Authorization: `Bearer ${user.token}` } });
            clearCart();
            navigate('/order-success');
        } catch {
            showToast('Order placement failed. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container" style={{ maxWidth: '1200px' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.6rem', background: 'var(--bg-main)', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex' }}>
                        <CreditCard color="var(--primary)" size={30} />
                    </div>
                    Secure Checkout
                </h1>
                <p style={{ color: 'var(--secondary)', fontSize: '1.1rem' }}>Complete your purchase with AdiZon's encrypted checkout.</p>
            </div>

            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3.5rem', gap: 0, padding: '0 1rem' }}>
                {STEPS.map((s, i) => (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{
                                width: '42px', height: '42px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: '800', fontSize: '1rem', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                background: i < step ? 'var(--success)' : i === step ? 'var(--grad-primary)' : 'var(--bg-main)',
                                color: i <= step ? 'white' : 'var(--secondary)',
                                border: i <= step ? 'none' : '1px solid var(--border)',
                                boxShadow: i === step ? '0 10px 25px -5px rgba(99,102,241,0.4)' : 'none',
                                transform: i === step ? 'scale(1.1)' : 'scale(1)'
                            }}>
                                {i < step ? <CheckCircle size={20} /> : i + 1}
                            </div>
                            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: i <= step ? 'var(--primary)' : 'var(--secondary)', whiteSpace: 'nowrap', letterSpacing: '0.02em' }}>{s}</span>
                        </div>
                        {i < STEPS.length - 1 && (
                            <div style={{ flex: 1, height: '3px', background: i < step ? 'var(--success)' : 'var(--bg-main)', margin: '0 1rem', marginBottom: '1.6rem', transition: 'background 0.5s', borderRadius: '4px' }} />
                        )}
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', alignItems: 'start' }} className="checkout-grid">
                {/* Left: form */}
                <div>
                    {step === 0 && (
                        <div className="card" style={{ padding: '2.5rem', borderRadius: '24px' }}>
                            <h2 style={{ fontWeight: '800', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.4rem' }}>
                                <MapPin size={22} color="var(--primary)" /> Shipping Destination
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="input-group" style={{ gridColumn: 'span 2' }}>
                                    <label className="input-label">Street Address</label>
                                    <input type="text" required className="input-field" placeholder="e.g. 123 Luxury Ave"
                                        value={shipping.address}
                                        onChange={e => setShipping({ ...shipping, address: e.target.value })}
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">City / Town</label>
                                    <input type="text" required className="input-field" placeholder="e.g. London"
                                        value={shipping.city}
                                        onChange={e => setShipping({ ...shipping, city: e.target.value })}
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Postal Code</label>
                                    <input type="text" required className="input-field" placeholder="e.g. W1A 1AA"
                                        value={shipping.postalCode}
                                        onChange={e => setShipping({ ...shipping, postalCode: e.target.value })}
                                    />
                                </div>
                                <div className="input-group" style={{ gridColumn: 'span 2' }}>
                                    <label className="input-label">Country / Region</label>
                                    <input type="text" required className="input-field" placeholder="e.g. United Kingdom"
                                        value={shipping.country}
                                        onChange={e => setShipping({ ...shipping, country: e.target.value })}
                                    />
                                </div>
                            </div>
                            <button
                                className="btn btn-primary btn-lg btn-full"
                                style={{ marginTop: '2.5rem', padding: '1rem' }}
                                disabled={!shipping.address || !shipping.city || !shipping.postalCode || !shipping.country}
                                onClick={() => setStep(1)}
                            >Proceed to Review <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} /></button>
                        </div>
                    )}
                    {step === 1 && (
                        <div className="card" style={{ padding: '2.5rem', borderRadius: '24px' }}>
                            <h2 style={{ fontWeight: '800', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.4rem' }}>
                                <Package size={22} color="var(--primary)" /> Review Your Order
                            </h2>
                            <div style={{ borderRadius: '18px', background: 'var(--bg-main)', padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                    <p style={{ fontWeight: '800', color: 'var(--primary-dark)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Delivery Address</p>
                                    <button onClick={() => setStep(0)} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}>Change</button>
                                </div>
                                <p style={{ color: 'var(--secondary)', lineHeight: '1.6' }}>
                                    {shipping.address}<br />
                                    {shipping.city}, {shipping.postalCode}<br />
                                    {shipping.country}
                                </p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                                {cartItems.map(item => (
                                    <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                                        <div style={{ width: '60px', height: '60px', borderRadius: '10px', overflow: 'hidden', background: 'var(--bg-main)' }}>
                                            <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={item.title} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--primary-dark)', marginBottom: '0.2rem' }}>{item.title}</div>
                                            <div style={{ color: 'var(--secondary)', fontSize: '0.85rem' }}>Quantity: {item.qty}</div>
                                        </div>
                                        <div style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>${(item.qty * item.price).toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '1.25rem', marginTop: '2.5rem' }}>
                                <button onClick={() => setStep(0)} className="btn btn-secondary btn-lg" style={{ flex: 1 }}>Modify Details</button>
                                <button onClick={() => setStep(2)} className="btn btn-primary btn-lg" style={{ flex: 2 }}>Next: Payment Method</button>
                            </div>
                        </div>
                    )}
                    {step === 2 && (
                        <div className="card" style={{ padding: '2.5rem', borderRadius: '24px', textAlign: 'center' }}>
                            <h2 style={{ fontWeight: '800', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1.4rem' }}>
                                <CreditCard size={22} color="var(--primary)" /> Secure Payment
                            </h2>
                            <p style={{ color: 'var(--secondary)', marginBottom: '2.5rem', fontWeight: '500' }}>Choose your preferred payment method</p>

                            {/* Premium Credit Card UI */}
                            <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto 2.5rem', perspective: '1000px' }}>
                                <div style={{ background: 'var(--grad-primary)', borderRadius: '24px', padding: '2rem', color: 'white', textAlign: 'left', boxShadow: '0 20px 40px -10px rgba(99,102,241,0.5)', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(40px)' }} />
                                    <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '150px', height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', filter: 'blur(30px)' }} />

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', position: 'relative' }}>
                                        <div style={{ width: '50px', height: '35px', background: 'rgba(255,255,255,0.2)', borderRadius: '6px', position: 'relative' }}>
                                            <div style={{ position: 'absolute', top: '50%', left: '10%', right: '10%', height: '1px', background: 'rgba(255,255,255,0.3)' }} />
                                            <div style={{ position: 'absolute', left: '50%', top: '10%', bottom: '10%', width: '1px', background: 'rgba(255,255,255,0.3)' }} />
                                        </div>
                                        <div style={{ fontWeight: '900', fontSize: '1.2rem', italic: 'true', opacity: 0.9 }}>AdiZon Pay</div>
                                    </div>
                                    <div style={{ fontSize: '1.4rem', letterSpacing: '0.25em', fontWeight: '700', marginBottom: '2rem', position: 'relative', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                        ••••  ••••  ••••  8824
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative' }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>Card Holder</div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700' }}>{user.name}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>Expires</div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700' }}>12/28</div>
                                        </div>
                                        <div style={{ width: '45px', height: '30px', position: 'relative' }}>
                                            <div style={{ width: '30px', height: '30px', background: 'rgba(245,158,11,0.8)', borderRadius: '50%', position: 'absolute', left: 0 }} />
                                            <div style={{ width: '30px', height: '30px', background: 'rgba(239,68,68,0.8)', borderRadius: '50%', position: 'absolute', right: 0 }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.25rem' }}>
                                <button onClick={() => setStep(1)} className="btn btn-secondary btn-lg" style={{ flex: 1 }}>Back</button>
                                <button onClick={handlePlaceOrder} disabled={loading} className="btn btn-primary btn-lg" style={{ flex: 2, fontSize: '1.1rem', padding: '1.1rem' }}>
                                    {loading
                                        ? <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                                            <span>Processing...</span>
                                        </div>
                                        : `Authorize Payment · $${total}`}
                                </button>
                            </div>
                            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--secondary)', fontSize: '0.85rem' }}>
                                <Shield size={14} /> 256-bit AES Encrypted Connection
                            </div>
                        </div>
                    )}
                </div>

                {/* Order summary */}
                <div className="card" style={{ borderRadius: '24px', padding: '2rem', background: 'var(--bg-card)', position: 'sticky', top: '100px' }}>
                    <h3 style={{ fontWeight: '800', color: 'var(--primary-dark)', marginBottom: '1.75rem', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        Summary
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                            <span>Items ({cartItems.reduce((a, b) => a + b.qty, 0)})</span>
                            <span style={{ fontWeight: '700', color: 'var(--primary-dark)' }}>${subtotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                            <span>Shipping</span>
                            <span style={{ fontWeight: '800', color: shippingFee === 0 ? 'var(--success)' : 'var(--primary-dark)' }}>{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</span>
                        </div>
                    </div>
                    <div className="divider" style={{ margin: '1.5rem 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                        <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary-dark)' }}>Total</span>
                        <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '900', fontSize: '1.8rem', color: 'var(--primary)' }}>${total}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--secondary)', textAlign: 'right' }}>Tax included</p>
                </div>
            </div>
            <style>{`@media(max-width:900px){.checkout-grid{grid-template-columns:1fr!important}.checkout-grid > div:last-child{order:-1}}`}</style>
        </div>
    );
};

export default Checkout;
