import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Eye, EyeOff, Mail, Lock, Store, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login, user } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => { if (user) navigate('/'); }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/users/login', { email, password });
            login(data);
            showToast(`Welcome back, ${data.name}! 👋`, 'success');
            navigate('/');
        } catch (error) {
            showToast(error.response?.data?.message || 'Login failed. Check your credentials.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="auth-grid">
            {/* Left panel */}
            <div className="gradient-bg" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', width: '350px', height: '350px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%', top: '-80px', right: '-80px' }} />
                <div style={{ position: 'absolute', width: '250px', height: '250px', background: 'rgba(255,255,255,0.04)', borderRadius: '50%', bottom: '-50px', left: '-50px' }} />
                <div style={{ position: 'relative', textAlign: 'center', color: 'white' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <Store size={48} color="rgba(255,255,255,0.9)" className="animate-float" style={{ margin: '0 auto' }} />
                    </div>
                    <h2 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2rem', marginBottom: '1rem' }}>Welcome Back!</h2>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', maxWidth: '300px', lineHeight: '1.7' }}>
                        Sign in to access your orders, wishlist, and personalized recommendations.
                    </p>
                    <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Free shipping on $50+', 'Track your orders', 'Exclusive member deals'].map(f => (
                            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '10px', padding: '0.6rem 1rem', border: '1px solid rgba(255,255,255,0.15)' }}>
                                <span style={{ color: '#86efac', fontSize: '1rem' }}>✓</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{f}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right panel */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem', background: '#f8fafc' }}>
                <div style={{ width: '100%', maxWidth: '420px' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '1.9rem', color: '#0f172a', marginBottom: '0.4rem' }}>Sign In</h1>
                        <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="input-group">
                            <label className="input-label">Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input type="email" required className="input-field" style={{ paddingLeft: '2.5rem' }}
                                    placeholder="you@example.com" onChange={e => setEmail(e.target.value)} />
                            </div>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input type={showPass ? 'text' : 'password'} required className="input-field" style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                                    placeholder="••••••••" onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="btn btn-primary btn-lg btn-full" style={{ marginTop: '0.5rem' }}>
                            {loading ? <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.4)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> : <><ArrowRight size={18} /> Sign In</>}
                        </button>
                    </form>

                    <div className="divider" style={{ margin: '1.75rem 0' }} />
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
                        New here?{' '}
                        <Link to="/register" style={{ color: '#6366f1', fontWeight: '700', textDecoration: 'none' }}>Create an account →</Link>
                    </p>
                </div>
            </div>

            <style>{`@media(max-width:768px){.auth-grid{grid-template-columns:1fr!important}.auth-grid>div:first-child{display:none!important}}`}</style>
        </div>
    );
};

export default Login;
