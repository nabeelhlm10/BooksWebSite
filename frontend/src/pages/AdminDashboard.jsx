import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LayoutDashboard, PlusCircle, Trash, RefreshCw, Package, BarChart3, ShoppingBag, Users } from 'lucide-react';

const TABS = ['Overview', 'Products', 'Orders'];

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Overview');
    const { user } = useContext(AuthContext);
    const { showToast } = useToast();

    const [newProduct, setNewProduct] = useState({ title: '', price: 0, image: '', category: '', stock: 0, description: '' });

    useEffect(() => { fetchData(); }, [user]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const [prodRes, ordRes] = await Promise.all([
                axios.get('http://localhost:5000/api/products'),
                axios.get('http://localhost:5000/api/orders', config),
            ]);
            setProducts(prodRes.data);
            setOrders(ordRes.data);
        } catch { showToast('Failed to load data', 'error'); }
        finally { setLoading(false); }
    };

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/products', newProduct, config);
            showToast('Product created successfully!', 'success');
            fetchData();
            setNewProduct({ title: '', price: 0, image: '', category: '', stock: 0, description: '' });
        } catch { showToast('Failed to create product', 'error'); }
    };

    const handleDeleteProduct = async (id) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/products/${id}`, config);
            showToast('Product deleted', 'info');
            fetchData();
        } catch { showToast('Failed to delete', 'error'); }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
            showToast(`Order status updated to ${status}`, 'success');
            fetchData();
        } catch { showToast('Update failed', 'error'); }
    };

    const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);
    const delivered = orders.filter(o => o.orderStatus === 'Delivered').length;

    const stats = [
        { label: 'Revenue', value: `$${totalRevenue.toFixed(0)}`, icon: BarChart3, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
        { label: 'Orders', value: orders.length, icon: ShoppingBag, color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
        { label: 'Products', value: products.length, icon: Package, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
        { label: 'Delivered', value: delivered, icon: Users, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    ];

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <div className="spinner" />
        </div>
    );

    return (
        <div className="page-container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <LayoutDashboard color="#6366f1" size={30} /> Admin Dashboard
                </h1>
                <button onClick={fetchData} className="btn btn-secondary btn-sm"><RefreshCw size={15} /> Refresh</button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '0.25rem', background: '#f1f5f9', borderRadius: '12px', padding: '0.3rem', marginBottom: '2rem', width: 'fit-content' }}>
                {TABS.map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{
                        padding: '0.5rem 1.25rem', border: 'none', borderRadius: '9px', cursor: 'pointer', fontWeight: '700', fontSize: '0.9rem', transition: 'all 0.2s',
                        background: activeTab === tab ? 'white' : 'transparent',
                        color: activeTab === tab ? '#6366f1' : '#64748b',
                        boxShadow: activeTab === tab ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    }}>{tab}</button>
                ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'Overview' && (
                <div className="animate-fade-in">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
                        {stats.map(({ label, value, icon: Icon, color, bg }) => (
                            <div key={label} className="stat-card hover-lift">
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.83rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Icon size={19} color={color} />
                                    </div>
                                </div>
                                <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '900', fontSize: '2rem', color: '#0f172a' }}>{value}</div>
                            </div>
                        ))}
                    </div>

                    {/* Recent orders */}
                    <div className="card" style={{ padding: '1.75rem', borderRadius: '20px' }}>
                        <h3 style={{ fontWeight: '800', marginBottom: '1.25rem', color: '#0f172a' }}>Recent Orders</h3>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th><th>Total</th><th>Status</th><th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.slice(0, 5).map(o => (
                                        <tr key={o._id}>
                                            <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748b' }}>#{o._id.slice(-8).toUpperCase()}</td>
                                            <td style={{ fontWeight: '700', color: '#6366f1' }}>${o.totalPrice.toFixed(2)}</td>
                                            <td>
                                                <span className={`badge ${o.orderStatus === 'Delivered' ? 'badge-success' : o.orderStatus === 'Shipped' ? 'badge-info' : 'badge-warning'}`}>
                                                    {o.orderStatus}
                                                </span>
                                            </td>
                                            <td style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Products Tab */}
            {activeTab === 'Products' && (
                <div className="animate-fade-in admin-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                    {/* Add product form */}
                    <div className="card" style={{ padding: '1.75rem', borderRadius: '20px' }}>
                        <h3 style={{ fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0f172a' }}>
                            <PlusCircle size={20} color="#6366f1" /> Add New Product
                        </h3>
                        <form onSubmit={handleCreateProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                ['text', 'Title', 'Product name', 'title'],
                                ['number', 'Price ($)', '0.00', 'price'],
                                ['text', 'Category', 'Electronics, Clothing...', 'category'],
                                ['number', 'Stock', '0', 'stock'],
                                ['text', 'Image URL', 'https://...', 'image'],
                            ].map(([type, label, placeholder, key]) => (
                                <div key={key} className="input-group">
                                    <label className="input-label">{label}</label>
                                    <input type={type} required className="input-field" placeholder={placeholder}
                                        value={newProduct[key] || ''}
                                        onChange={e => setNewProduct({ ...newProduct, [key]: type === 'number' ? Number(e.target.value) : e.target.value })} />
                                </div>
                            ))}
                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea rows={3} required className="input-field" placeholder="Product description..."
                                    style={{ resize: 'vertical' }}
                                    value={newProduct.description}
                                    onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} />
                            </div>
                            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
                                <PlusCircle size={16} /> Add Product
                            </button>
                        </form>
                    </div>

                    {/* Products list */}
                    <div className="card" style={{ padding: '1.75rem', borderRadius: '20px' }}>
                        <h3 style={{ fontWeight: '800', marginBottom: '1.25rem', color: '#0f172a' }}>All Products ({products.length})</h3>
                        <div style={{ maxHeight: '600px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {products.map(p => (
                                <div key={p._id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                                    <img src={p.image} alt={p.title} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</p>
                                        <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{p.category} · ${p.price}</p>
                                    </div>
                                    <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-danger btn-sm">
                                        <Trash size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                    <style>{`@media(max-width:900px){.admin-grid{grid-template-columns:1fr!important}}`}</style>
                </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'Orders' && (
                <div className="animate-fade-in">
                    <div className="card" style={{ padding: '1.75rem', borderRadius: '20px' }}>
                        <h3 style={{ fontWeight: '800', marginBottom: '1.25rem', color: '#0f172a' }}>All Orders ({orders.length})</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '600px', overflowY: 'auto' }}>
                            {orders.map(o => (
                                <div key={o._id} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '14px', border: '1px solid #f1f5f9', justifyContent: 'space-between' }}>
                                    <div>
                                        <p style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.2rem' }}>#{o._id.slice(-10).toUpperCase()}</p>
                                        <p style={{ fontWeight: '800', color: '#6366f1', fontFamily: 'Poppins,sans-serif' }}>${o.totalPrice.toFixed(2)}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                        <span className={`badge ${o.orderStatus === 'Delivered' ? 'badge-success' : o.orderStatus === 'Shipped' ? 'badge-info' : 'badge-warning'}`}>
                                            {o.orderStatus}
                                        </span>
                                        <select
                                            value={o.orderStatus}
                                            onChange={(e) => handleUpdateStatus(o._id, e.target.value)}
                                            className="select-field"
                                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                                        >
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
