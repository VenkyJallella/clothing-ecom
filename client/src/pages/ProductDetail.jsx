import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);
    const baseURL = "http://localhost:8000";

    useEffect(() => {
        api.get(`/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="container">Loading...</div>;
    if (!product) return <div className="container">Product not found</div>;

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className="grid grid-cols-2" style={{ gap: '4rem' }}>
                <div style={{ backgroundColor: '#222', borderRadius: '8px', overflow: 'hidden' }}>
                    <img
                        src={product.image_url ? `${baseURL}${product.image_url}` : 'https://via.placeholder.com/500x600?text=No+Image'}
                        alt={product.name}
                        style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                    />
                </div>

                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                        {product.offer_price ? (
                            <>
                                <span style={{ textDecoration: 'line-through', marginRight: '1rem', fontSize: '1.2rem' }}>${product.price}</span>
                                <span style={{ color: 'var(--success-color)' }}>${product.offer_price}</span>
                            </>
                        ) : (
                            <>${product.price}</>
                        )}
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ marginBottom: '1rem' }}>SELECT SIZE</h4>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {product.sizes && product.sizes.map(ps => (
                                <button
                                    key={ps.id}
                                    onClick={() => setSelectedSize(ps.size)}
                                    className={`btn ${selectedSize === ps.size ? 'btn-primary' : 'btn-outline'}`}
                                    style={{
                                        minWidth: '60px',
                                        opacity: ps.quantity > 0 ? 1 : 0.5,
                                        cursor: ps.quantity > 0 ? 'pointer' : 'not-allowed',
                                        // Override for active state if needed to ensure contrast
                                        color: selectedSize === ps.size ? '#fff' : 'var(--text-primary)',
                                        borderColor: 'var(--primary-color)'
                                    }}
                                    disabled={ps.quantity <= 0}
                                >
                                    {ps.size}
                                </button>
                            ))}
                        </div>
                        {selectedSize && (
                            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {product.sizes.find(s => s.size === selectedSize).quantity} in stock
                            </p>
                        )}
                    </div>

                    <p style={{ marginBottom: '2rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                        {product.description}
                    </p>

                    <button
                        onClick={() => {
                            if (selectedSize) {
                                addToCart(product, selectedSize);
                                alert("Added to cart!");
                            } else {
                                alert("Please select a size");
                            }
                        }}
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.2rem' }}
                        disabled={!selectedSize}
                    >
                        ADD TO CART
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
