import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import axios from 'axios';
import { User, Mail, Lock, Shield, Save, RefreshCw } from 'lucide-react';

const Profile = () => {
    const { user, setUser } = useContext(AuthContext);
    const { showToast } = useToast();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
            setFetching(false);
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return showToast('Passwords do not match', 'error');
        }

        setLoading(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.put(
                'http://localhost:5000/api/users/profile',
                { name, email, password },
                config
            );

            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            showToast('Profile updated successfully!', 'success');
            setPassword('');
            setConfirmPassword('');
        } catch (error) {
            showToast(error.response?.data?.message || 'Update failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <div className="spinner" />
        </div>
    );

    return (
        <div className="page-container">
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2.5rem', color: '#0f172a', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Shield color="#6366f1" size={36} /> User Profile
                </h1>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }} className="profile-grid">
                    {/* Sidebar / Stats */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card" style={{ padding: '2rem', textAlign: 'center', borderRadius: '24px' }}>
                            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: '800', margin: '0 auto 1.5rem' }}>
                                {name?.charAt(0).toUpperCase()}
                            </div>
                            <h3 style={{ fontWeight: '800', color: '#0f172a', marginBottom: '0.25rem' }}>{name}</h3>
                            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{email}</p>
                            <div className="badge badge-primary" style={{ fontSize: '0.75rem' }}>{user.role?.toUpperCase() || 'CUSTOMER'}</div>
                        </div>

                        <div className="card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
                            <h4 style={{ fontWeight: '700', marginBottom: '1rem', fontSize: '0.95rem', color: '#374151' }}>Security Tips</h4>
                            <ul style={{ paddingLeft: '1.2rem', color: '#64748b', fontSize: '0.85rem', lineHeight: '1.6' }}>
                                <li>Use a unique password</li>
                                <li>Don't share your account</li>
                                <li>Update your profile regularly</li>
                            </ul>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="card" style={{ padding: '2.5rem', borderRadius: '24px' }}>
                        <h3 style={{ fontWeight: '800', marginBottom: '1.5rem', color: '#0f172a' }}>Update Information</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div className="input-group">
                                <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <User size={16} /> Name
                                </label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Mail size={16} /> Email Address
                                </label>
                                <input
                                    type="email"
                                    className="input-field"
                                    placeholder="email@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="divider" style={{ margin: '0.5rem 0' }} />

                            <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                                <p style={{ fontSize: '0.85rem', fontWeight: '700', color: '#64748b', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Change Password (Optional)</p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="password-grid">
                                    <div className="input-group">
                                        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Lock size={16} /> New Password
                                        </label>
                                        <input
                                            type="password"
                                            className="input-field"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Lock size={16} /> Confirm
                                        </label>
                                        <input
                                            type="password"
                                            className="input-field"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading} style={{ marginTop: '0.5rem' }}>
                                {loading ? <RefreshCw className="animate-spin" size={20} /> : <><Save size={20} /> Update Profile</>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <style>{`
                @media(max-width: 768px) {
                    .profile-grid { grid-template-columns: 1fr !important; }
                    .password-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default Profile;
