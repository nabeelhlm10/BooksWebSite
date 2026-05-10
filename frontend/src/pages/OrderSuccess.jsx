import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag, Package, Mail } from 'lucide-react';

const OrderSuccess = () => {
    const [show, setShow] = useState(false);
    useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

    return (
        <div style={{ minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'var(--bg-main)', position: 'relative', overflow: 'hidden' }}>
            {/* Background Decorations */}
            <div style={{ position: 'absolute', top: '10%', right: '5%', width: '300px', height: '300px', background: 'var(--primary-light)', filter: 'blur(120px)', opacity: 0.1, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '250px', height: '250px', background: 'var(--accent)', filter: 'blur(100px)', opacity: 0.08, pointerEvents: 'none' }} />

            <div className="card" style={{ textAlign: 'center', maxWidth: '520px', width: '100%', borderRadius: '32px', padding: '3.5rem 2.5rem', border: '1px solid var(--border)', background: 'var(--bg-card)', boxShadow: 'var(--shadow-xl)', position: 'relative', zIndex: 1 }}>
                {/* Animated success icon */}
                <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
                    <div style={{ width: '110px', height: '110px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                        <div style={{ width: '84px', height: '84px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px -5px rgba(16,185,129,0.4)' }}>
                            <CheckCircle size={42} color="white" strokeWidth={2.5} />
                        </div>
                    </div>
                </div>

                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '900', fontSize: '2.4rem', color: 'var(--primary-dark)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                    Success! 🎉
                </h1>
                <p style={{ color: 'var(--secondary)', lineHeight: '1.7', marginBottom: '1.5rem', fontSize: '1.05rem', fontWeight: '500' }}>
                    Your AdiZon order has been successfully placed. We're preparing your items for a premium delivery experience.
                </p>

                <div style={{ background: 'var(--bg-main)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1rem 1.5rem', marginBottom: '2.5rem', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
                    <Mail size={16} /> Order confirmation sent to your email
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                    {[['🚚', 'Processing', 'Verified'], ['📦', 'Packing', 'Underway'], ['🏠', 'Shipping', 'Global']].map(([emoji, label, sub]) => (
                        <div key={label} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{emoji}</div>
                            <div style={{ fontWeight: '800', fontSize: '0.9rem', color: 'var(--primary-dark)', marginBottom: '0.2rem' }}>{label}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{sub}</div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <Link to="/orders" className="btn btn-primary btn-lg btn-full" style={{ textDecoration: 'none', padding: '1.1rem', fontSize: '1.1rem' }}>
                        <Package size={20} /> Track My Orders
                    </Link>
                    <Link to="/" style={{ color: 'var(--secondary)', fontWeight: '700', textDecoration: 'none', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.6rem', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.color = 'var(--secondary)'}>
                        <ShoppingBag size={18} /> Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
