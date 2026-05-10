import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, TrendingUp, ShoppingBag, Shield, Truck, ChevronDown } from 'lucide-react';

const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% protected' },
    { icon: TrendingUp, title: 'Best Deals', desc: 'Updated daily' },
];

const SORT_OPTIONS = [
    { label: 'Newest First', value: 'newest' },
    { label: 'Price: Low → High', value: 'price_asc' },
    { label: 'Price: High → Low', value: 'price_desc' },
];

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [sort, setSort] = useState('newest');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                setProducts(data);
                setLoading(false);
            } catch (err) {
                setError('Could not connect to the backend. Please ensure the server is running.');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = [...new Set(products.map(p => p.category))];

    const filteredProducts = products
        .filter(p =>
            p.title.toLowerCase().includes(search.toLowerCase()) &&
            (category === '' || p.category === category)
        )
        .sort((a, b) => {
            if (sort === 'price_asc') return a.price - b.price;
            if (sort === 'price_desc') return b.price - a.price;
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

    return (
        <div className="animate-entrance">
            {/* Hero Section */}
            <div className="hero">
                <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ maxWidth: '700px' }} className="animate-entrance stagger-1">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', borderRadius: '12px', padding: '0.5rem 1rem', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <TrendingUp size={16} color="var(--primary)" />
                            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Premium Tech & Lifestyle</span>
                        </div>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'white', marginBottom: '1.5rem', lineHeight: 1.1, fontWeight: '800' }}>
                            Elevate Your <span className="text-gradient">Experience</span>
                        </h1>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem', marginBottom: '2.5rem', lineHeight: '1.6', maxWidth: '550px' }}>
                            Discover a curated collection of world-class technology and lifestyle essentials designed for the modern connoisseur.
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                            <a href="#products" className="btn-premium btn-lg">
                                Explore Collection <ShoppingBag size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="page-container" id="products">
                {/* Search & Filter Bar */}
                <div style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-xl)',
                    boxShadow: 'var(--shadow-premium)',
                    marginTop: '-4rem',
                    position: 'relative',
                    zIndex: 10,
                    marginBottom: '3rem',
                    border: '1px solid var(--border)'
                }} className="animate-entrance stagger-2">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative', flex: '1', minWidth: '280px' }}>
                            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                placeholder="What are you looking for?"
                                className="input-field"
                                style={{ paddingLeft: '3rem', height: '52px', background: 'var(--bg-main)' }}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                        <select className="select-field" style={{ height: '52px', minWidth: '180px' }} onChange={e => setSort(e.target.value)} value={sort}>
                            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                        <button className={`category-pill ${category === '' ? 'active' : ''}`} onClick={() => setCategory('')}>All Collections</button>
                        {categories.map(c => (
                            <button key={c} className={`category-pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
                        ))}
                    </div>
                </div>

                {/* Grid Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }} className="animate-entrance stagger-3">
                    <div>
                        <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                            {category || 'Featured Collection'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)' }}>Showing {filteredProducts.length} premium products</p>
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
                        <div className="spinner" />
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="empty-state animate-entrance">
                        <ShoppingBag size={64} color="var(--border)" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>No matches found</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }} className="animate-entrance stagger-3">
                        {filteredProducts.map(product => <ProductCard key={product._id} product={product} />)}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
