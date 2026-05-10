import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Eye, EyeOff, Mail, Lock, User, Store, ArrowRight } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPass, setConfirmPass] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login, user } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => { if (user) navigate('/'); }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPass) {
            showToast('Passwords do not match!', 'error');
            return;
        }
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/users/register', { name, email, password });
            login(data);
            showToast(`Welcome to E-SHOP, ${data.name}! 🎉`, 'success');
            navigate('/');
        } catch (error) {
            showToast(error.response?.data?.message || 'Registration failed.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="auth-grid">
            {/* Left panel */}
            <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '3rem', overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'rgba(99,102,241,0.15)', borderRadius: '50%', top: '20%', left: '10%', filter: 'blur(60px)' }} />
                <div style={{ position: 'absolute', width: '250px', height: '250px', background: 'rgba(236,72,153,0.1)', borderRadius: '50%', bottom: '15%', right: '10%', filter: 'blur(60px)' }} />
                <div style={{ position: 'relative', textAlign: 'center' }}>
                    <Store size={48} color="#818cf8" style={{ margin: '0 auto 1.5rem' }} className="animate-float" />
                    <h2 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>
                        Join E-SHOP Today
                    </h2>
                    <p style={{ color: '#94a3b8', fontSize: '1rem', maxWidth: '300px', lineHeight: '1.7' }}>
                        Create your account and start exploring thousands of products.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2.5rem' }}>
                        {['10,000+ happy customers', 'Secure checkout', 'Easy returns & refunds'].map(f => (
                            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', borderRadius: '10px', padding: '0.6rem 1rem', border: '1px solid rgba(255,255,255,0.08)' }}>
                                <span style={{ color: '#818cf8', fontWeight: '800' }}>✦</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#cbd5e1' }}>{f}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right panel */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem', background: '#f8fafc' }}>
                <div style={{ width: '100%', maxWidth: '420px' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '1.9rem', color: '#0f172a', marginBottom: '0.4rem' }}>Create Account</h1>
                        <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Fill in the details below to get started</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                        <div className="input-group">
                            <label className="input-label">Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input type="text" required className="input-field" style={{ paddingLeft: '2.5rem' }}
                                    placeholder="John Doe" onChange={e => setName(e.target.value)} />
                            </div>
                        </div>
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
                                <input type={showPass ? 'text' : 'password'} required minLength={6} className="input-field" style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                                    placeholder="Min. 6 characters" onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Confirm Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input type="password" required className="input-field" style={{ paddingLeft: '2.5rem' }}
                                    placeholder="Re-enter password" onChange={e => setConfirmPass(e.target.value)} />
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="btn btn-primary btn-lg btn-full" style={{ marginTop: '0.5rem' }}>
                            {loading ? <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.4)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> : <><ArrowRight size={18} /> Create Account</>}
                        </button>
                    </form>

                    <div className="divider" style={{ margin: '1.5rem 0' }} />
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: '#6366f1', fontWeight: '700', textDecoration: 'none' }}>Sign In →</Link>
                    </p>
                </div>
            </div>

            <style>{`@media(max-width:768px){.auth-grid{grid-template-columns:1fr!important}.auth-grid>div:first-child{display:none!important}}`}</style>
        </div>
    );
};

export default Register;
