import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Package, Clock, CheckCircle, Truck, ShoppingBag } from 'lucide-react';

const statusColors = {
    Processing: { bg: '#fef9c3', text: '#854d0e', icon: Clock },
    Shipped: { bg: '#dbeafe', text: '#1e40af', icon: Truck },
    Delivered: { bg: '#dcfce7', text: '#166534', icon: CheckCircle },
};

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/orders/myorders', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setOrders(data);
                setLoading(false);
            } catch {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [user]);

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <div className="spinner" />
        </div>
    );

    return (
        <div className="page-container">
            <h1 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: '800', fontSize: '2rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Package color="#6366f1" size={30} /> My Orders
                <span className="badge badge-primary" style={{ fontSize: '0.85rem', marginLeft: '0.5rem' }}>{orders.length}</span>
            </h1>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <ShoppingBag size={56} color="#c7d2fe" style={{ marginBottom: '1.25rem' }} />
                    <h3 style={{ marginBottom: '0.5rem' }}>No orders yet</h3>
                    <p style={{ color: '#94a3b8' }}>When you place an order, it will appear here.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {orders.map((order) => {
                        const { bg, text, icon: StatusIcon } = statusColors[order.orderStatus] || statusColors.Processing;
                        return (
                            <div key={order._id} className="card animate-fade-in" style={{ padding: '1.75rem', borderRadius: '20px' }}>
                                {/* Header */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid #f1f5f9' }}>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: '0.3rem' }}>Order ID</p>
                                        <p style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: '#374151', fontWeight: '600' }}>#{order._id.slice(-10).toUpperCase()}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: '0.3rem' }}>Date</p>
                                        <p style={{ fontWeight: '600', color: '#374151', fontSize: '0.9rem' }}>{new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: '0.3rem' }}>Status</p>
                                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: bg, color: text, padding: '0.3rem 0.9rem', borderRadius: '99px', fontWeight: '700', fontSize: '0.82rem' }}>
                                            <StatusIcon size={13} /> {order.orderStatus}
                                        </div>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: '0.3rem' }}>Total</p>
                                        <p style={{ fontWeight: '900', fontSize: '1.2rem', color: '#6366f1', fontFamily: 'Poppins,sans-serif' }}>${order.totalPrice.toFixed(2)}</p>
                                    </div>
                                </div>

                                {/* Items */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                                    {order.orderItems.map((item, idx) => (
                                        <div key={idx} style={{ position: 'relative' }}>
                                            <img src={item.image} alt={item.title} title={item.title}
                                                style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '10px', border: '2px solid #f1f5f9' }} />
                                            <div style={{ position: 'absolute', top: '-6px', right: '-6px', width: '20px', height: '20px', background: '#6366f1', color: 'white', borderRadius: '50%', fontSize: '0.65rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {item.qty}
                                            </div>
                                        </div>
                                    ))}
                                    <span style={{ color: '#94a3b8', fontSize: '0.87rem', fontWeight: '600', marginLeft: '0.25rem' }}>
                                        {order.orderItems.reduce((a, b) => a + b.qty, 0)} item{order.orderItems.reduce((a, b) => a + b.qty, 0) !== 1 ? 's' : ''}
                                    </span>
                                </div>

                                {/* Shipping address */}
                                {order.shippingAddress && (
                                    <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: '#f8fafc', borderRadius: '10px', fontSize: '0.85rem', color: '#64748b' }}>
                                        📦 Ships to: {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.country}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyOrders;
