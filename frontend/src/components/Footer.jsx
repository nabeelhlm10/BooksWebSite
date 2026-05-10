import { Link } from 'react-router-dom';
import { Store, Mail, Phone, Github, Twitter, Instagram, Heart } from 'lucide-react';

const Footer = () => (
    <footer style={{
        background: 'var(--primary-dark)',
        color: 'var(--secondary)',
        padding: '5rem 1.5rem 2.5rem',
        marginTop: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden'
    }}>
        {/* Decorative background element */}
        <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--primary-light)', filter: 'blur(100px)', opacity: 0.1 }} />

        <div className="page-container" style={{ padding: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
                {/* Brand */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Store size={24} color="var(--primary-light)" />
                        </div>
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '800', fontSize: '1.6rem', color: 'white', letterSpacing: '-0.02em' }}>AdiZon</span>
                    </div>
                    <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>
                        The premier global marketplace for curated lifestyle essentials. Quality, security, and elegance in every transaction.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {[Twitter, Github, Instagram].map((Icon, i) => (
                            <button key={i} style={{
                                width: '40px', height: '40px', borderRadius: '12px',
                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', color: 'rgba(255,255,255,0.7)'
                            }}
                                onMouseOver={e => { e.currentTarget.style.background = 'var(--primary-light)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                                onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            ><Icon size={18} /></button>
                        ))}
                    </div>
                </div>

                {/* Navigation Groups */}
                <div>
                    <h4 style={{ color: 'white', fontWeight: '800', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.05em' }}>Experience</h4>
                    {[['/', 'All Collections'], ['/orders', 'Track Order'], ['/cart', 'View Cart'], ['/wishlist', 'Wishlist']].map(([to, label]) => (
                        <Link key={to} to={to} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '0.8rem', transition: 'all 0.2s', fontWeight: '500' }}
                            onMouseOver={e => { e.target.style.color = 'var(--primary-light)'; e.target.style.transform = 'translateX(5px)'; }}
                            onMouseOut={e => { e.target.style.color = 'rgba(255,255,255,0.5)'; e.target.style.transform = 'translateX(0)'; }}
                        >{label}</Link>
                    ))}
                </div>

                <div>
                    <h4 style={{ color: 'white', fontWeight: '800', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.05em' }}>Solutions</h4>
                    {[['/profile', 'My Account'], ['/register', 'Register'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Use']].map(([to, label]) => (
                        <Link key={label} to={to} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '0.8rem', transition: 'all 0.2s', fontWeight: '500' }}
                            onMouseOver={e => { e.target.style.color = 'var(--primary-light)'; e.target.style.transform = 'translateX(5px)'; }}
                            onMouseOut={e => { e.target.style.color = 'rgba(255,255,255,0.5)'; e.target.style.transform = 'translateX(0)'; }}
                        >{label}</Link>
                    ))}
                </div>

                {/* Support Card */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 style={{ color: 'white', fontWeight: '800', marginBottom: '1.25rem', fontSize: '1rem' }}>Global Support</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[[Mail, 'hello@adizon.com'], [Phone, '+1 (800) 555-ADIZON']].map(([Icon, text]) => (
                            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                                <div style={{ minWidth: '32px', height: '32px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Icon size={14} color="var(--primary-light)" />
                                </div>
                                {text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.35)', fontWeight: '500' }}>
                    © {new Date().getFullYear()} AdiZon Global. All rights reserved.
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: '600' }}>
                    Engineered with <Heart size={14} color="var(--error)" fill="var(--error)" /> by AdiZon Team
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
