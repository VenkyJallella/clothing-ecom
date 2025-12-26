import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext);
    const navigate = useNavigate();
    const baseURL = "http://localhost:8000";

    if (cartItems.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '2rem' }}>Your Cart is Empty</h2>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">Shopping Cart</h2>

            <div className="grid grid-cols-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cartItems.map((item, idx) => {
                        const price = item.product.offer_price || item.product.price;
                        return (
                            <div key={`${item.product.id}-${item.size}`} className="card" style={{ display: 'flex', padding: '1rem', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '80px', height: '100px', background: '#333' }}>
                                    <img
                                        src={item.product.image_url ? `${baseURL}${item.product.image_url}` : 'https://via.placeholder.com/80?text=IMG'}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>

                                <div style={{ flex: 1 }}>
                                    <h4>{item.product.name}</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>Size: {item.size}</p>
                                    <p style={{ color: 'var(--primary-color)' }}>${price}</p>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <button className="btn btn-outline" style={{ padding: '0.25rem' }} onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}>
                                        <Minus size={16} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button className="btn btn-outline" style={{ padding: '0.25rem' }} onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}>
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <button onClick={() => removeFromCart(item.product.id, item.size)} style={{ color: 'var(--error-color)', background: 'none' }}>
                                    <Trash2 />
                                </button>
                            </div>
                        );
                    })}
                </div>

                <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order Summary</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Subtotal</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Shipping</span>
                        <span style={{ color: 'var(--success-color)' }}>Free</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>

                    <button onClick={() => navigate('/checkout')} className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
                        PROCEED TO CHECKOUT
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
