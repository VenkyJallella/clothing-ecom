import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();
    const baseURL = "http://localhost:8000";

    const totalStock = product.sizes ? product.sizes.reduce((acc, s) => acc + s.quantity, 0) : 0;
    const stockStatus = product.stock_status || (totalStock > 0 ? "In Stock" : "Out of Stock");
    const isLowStock = totalStock > 0 && totalStock < 10;

    const handleAddToCart = (e, redirect = false) => {
        e.preventDefault();
        e.stopPropagation();

        if (totalStock === 0 || stockStatus === 'Out of Stock') {
            alert("Out of Stock");
            return;
        }

        // Auto-select first available size
        const availableSize = product.sizes.find(s => s.quantity > 0);
        if (availableSize) {
            addToCart(product, availableSize.size);
            if (redirect) {
                navigate('/checkout');
            } else {
                alert(`Added ${product.name} (${availableSize.size}) to cart`);
            }
        }
    };

    return (
        <div className="card product-card" style={{
            overflow: 'hidden',
            position: 'relative',
            border: 'none',
            borderRadius: '16px',
            background: '#fff',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
            <Link to={`/product/${product.id}`} style={{ display: 'block', position: 'relative', overflow: 'hidden' }}>
                {/* Badges Container */}
                <div style={{ position: 'absolute', top: '15px', left: '15px', display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 10 }}>
                    {product.is_trending && (
                        <span style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            color: 'var(--primary-color)',
                            padding: '6px 14px', fontSize: '0.7rem', fontWeight: '800',
                            borderRadius: '30px', letterSpacing: '0.05em',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                            textTransform: 'uppercase'
                        }}>
                            TRENDING
                        </span>
                    )}
                    {product.offer_price && (
                        <span style={{
                            background: '#ef4444',
                            color: '#fff',
                            padding: '6px 14px', fontSize: '0.7rem', fontWeight: '700',
                            borderRadius: '30px',
                            boxShadow: '0 4px 6px rgba(239, 68, 68, 0.2)',
                        }}>
                            SALE
                        </span>
                    )}
                </div>

                {/* Stock Status Badge */}
                <div style={{ position: 'absolute', top: '15px', right: '15px', zIndex: 10 }}>
                    <span style={{
                        background: stockStatus === 'Out of Stock' ? '#fee2e2' :
                            stockStatus === 'Low Stock' || isLowStock ? '#fef3c7' : '#d1fae5',
                        color: stockStatus === 'Out of Stock' ? '#ef4444' :
                            stockStatus === 'Low Stock' || isLowStock ? '#d97706' : '#059669',
                        padding: '6px 12px', fontSize: '0.7rem', fontWeight: '700',
                        borderRadius: '20px',
                        border: `1px solid ${stockStatus === 'Out of Stock' ? '#fecaca' : stockStatus === 'Low Stock' || isLowStock ? '#fde68a' : '#a7f3d0'}`
                    }}>
                        {stockStatus}
                    </span>
                </div>

                {/* Image Container with Zoom Effect */}
                <div className="img-container" style={{ aspectRatio: '3/4', position: 'relative', overflow: 'hidden', background: '#f8fafc' }}>
                    <img
                        src={product.image_url ? `${baseURL}${product.image_url}` : 'https://via.placeholder.com/300x400?text=No+Image'}
                        alt={product.name}
                        className="product-img"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                    />

                    {/* Hover Actions Overlay */}
                    <div className="hover-actions" style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0,
                        padding: '1.5rem',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                        opacity: 0, transition: 'all 0.3s ease',
                        transform: 'translateY(20px)',
                        height: '100%'
                    }}>
                        <button
                            className="btn btn-primary"
                            style={{
                                width: '100%', borderRadius: '30px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                                background: '#fff', color: '#000', border: 'none', fontWeight: '700'
                            }}
                        >
                            View Details
                        </button>
                    </div>
                </div>
            </Link>

            <div style={{ padding: '1.5rem' }}>
                <div style={{ marginBottom: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
                            {product.category ? product.category.name : 'Collection'}
                        </p>
                        {/* Quantity Indicator if relevant */}
                        {stockStatus !== 'Out of Stock' && (
                            <span style={{ fontSize: '0.75rem', color: isLowStock ? '#ef4444' : 'var(--text-secondary)' }}>
                                {totalStock} items
                            </span>
                        )}
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem', lineHeight: '1.4', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {product.name}
                    </h3>

                    {/* Simple Size Chips */}
                    {product.sizes && product.sizes.some(s => s.quantity > 0) && (
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', flexWrap: 'wrap' }}>
                            {product.sizes.filter(s => s.quantity > 0).slice(0, 4).map(s => (
                                <span key={s.id} style={{
                                    fontSize: '0.65rem', border: '1px solid var(--border-color)',
                                    padding: '2px 6px', borderRadius: '4px', color: 'var(--text-secondary)'
                                }}>
                                    {s.size}
                                </span>
                            ))}
                            {product.sizes.filter(s => s.quantity > 0).length > 4 && (
                                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', alignSelf: 'center' }}>+more</span>
                            )}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {product.offer_price ? (
                            <>
                                <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                                    ${product.offer_price}
                                </span>
                                <span style={{ textDecoration: 'line-through', color: '#94a3b8', fontSize: '0.85rem' }}>
                                    ${product.price}
                                </span>
                            </>
                        ) : (
                            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                                ${product.price}
                            </span>
                        )}
                    </div>

                    <button
                        onClick={(e) => handleAddToCart(e, false)}
                        disabled={totalStock === 0 || stockStatus === 'Out of Stock'}
                        style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: totalStock === 0 ? '#f3f4f6' : 'var(--primary-color)',
                            color: totalStock === 0 ? '#d1d5db' : '#fff',
                            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: totalStock === 0 ? 'not-allowed' : 'pointer',
                            transition: 'transform 0.2s',
                            boxShadow: totalStock > 0 ? '0 4px 10px rgba(0,0,0,0.2)' : 'none'
                        }}
                        onMouseEnter={e => totalStock > 0 && (e.currentTarget.style.transform = 'scale(1.1)')}
                        onMouseLeave={e => totalStock > 0 && (e.currentTarget.style.transform = 'scale(1)')}
                    >
                        <ShoppingBag size={18} />
                    </button>
                </div>
            </div>

            {/* Global Styles for this component injected directly for demo */}
            <style>{`
                .product-card:hover { transform: translateY(-8px) scale(1.02) !important; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important; }
                .product-card:hover .product-img { transform: scale(1.1) !important; }
                .product-card:hover .hover-actions { opacity: 1 !important; transform: translateY(0) !important; }
            `}</style>
        </div>
    );
};

export default ProductCard;
