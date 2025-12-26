import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [trending, setTrending] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch products and filter for trending on client side if API doesn't support filter params yet
        // Or update API to support sorting/filtering. For now, fetch all and slice.
        api.get('/products')
            .then(res => {
                const products = res.data;
                // In a real app we'd filter on backend. Here we filter locally or rely on "is_trending"
                const trendingProducts = products.filter(p => p.is_trending).slice(0, 4);
                setTrending(trendingProducts);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <div style={{
                position: 'relative',
                height: '80vh',
                backgroundImage: 'url(/hero.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#fff'
            }}>
                {/* Overlay */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)'
                }}></div>

                <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', padding: '1rem' }}>
                    <h1 style={{
                        fontSize: '4rem',
                        fontWeight: '900',
                        marginBottom: '1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2rem',
                        color: '#fff',
                        textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                    }}>
                        Redefine <br />Your Style
                    </h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Discover the latest collection of premium men's clothing. Uncompromising quality, timeless design.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                            SHOP NOW
                        </Link>
                    </div>
                </div>
            </div>

            {/* Benefits Scroller */}
            <div style={{ background: 'var(--surface-color)', padding: '2rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', textAlign: 'center' }}>
                    <div>
                        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>PREMIUM QUALITY</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>Finest fabrics & cuts</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>EXPRESS DELIVERY</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>Free on orders over $150</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>SECURE PAYMENT</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>100% Secure Checkout</p>
                    </div>
                </div>
            </div>

            {/* Trending Section */}
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <h2 className="section-title">Trending Now</h2>
                {loading ? (
                    <p style={{ textAlign: 'center' }}>Loading Collections...</p>
                ) : trending.length > 0 ? (
                    <div className="grid grid-cols-4">
                        {trending.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem', border: '1px dashed var(--border-color)' }}>
                        <p>No trending items yet.</p>
                        <Link to="/shop" style={{ color: 'var(--primary-color)' }}>View full catalog</Link>
                    </div>
                )}
            </div>

            {/* Offer Banner */}
            <div style={{
                background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
                padding: '5rem 1rem',
                textAlign: 'center',
                marginTop: '4rem',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>SUMMER SALE</h2>
                    <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '2.5rem' }}>Up to 50% off on selected luxury items.</p>
                    <Link to="/shop" className="btn" style={{ background: '#fff', color: '#0f172a', padding: '1rem 3rem' }}>EXPLORE OFFERS</Link>
                </div>
            </div>

        </div>
    );
};

export default Home;
