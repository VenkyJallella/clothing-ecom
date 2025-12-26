import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [address, setAddress] = useState({
        fullName: user ? user.full_name : '',
        street: '',
        city: '',
        zipCode: '',
        phone: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            alert("Please login to place an order");
            navigate('/login');
            return;
        }

        try {
            const orderData = {
                items: cartItems.map(item => ({
                    product_id: item.product.id,
                    size: item.size,
                    quantity: item.quantity
                })),
                address: address,
                payment_method: 'COD'
            };

            const res = await api.post('/orders/', orderData);
            clearCart();
            navigate(`/order/success/${res.data.id}`);
        } catch (err) {
            alert("Order failed: " + (err.response?.data?.detail || err.message));
        }
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">Checkout</h2>
            <div className="grid grid-cols-2" style={{ gap: '4rem' }}>
                <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>Shipping Address</h3>
                    <form id="checkout-form" onSubmit={handleSubmit}>
                        <input
                            type="text" placeholder="Full Name" required
                            value={address.fullName} onChange={e => setAddress({ ...address, fullName: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Street Address" required
                            value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })}
                        />
                        <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                            <input
                                type="text" placeholder="City" required
                                value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })}
                            />
                            <input
                                type="text" placeholder="ZIP Code" required
                                value={address.zipCode} onChange={e => setAddress({ ...address, zipCode: e.target.value })}
                            />
                        </div>
                        <input
                            type="tel" placeholder="Phone Number" required
                            value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })}
                        />
                    </form>
                </div>

                <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Your Order</h3>
                    {cartItems.map((item) => (
                        <div key={`${item.product.id}-${item.size}`} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>{item.product.name} (x{item.quantity})</span>
                            <span>${((item.product.offer_price || item.product.price) * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div style={{ margin: '1rem 0', padding: '1rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                            <span>Total Amount</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label>Payment Method</label>
                        <div style={{ padding: '1rem', background: '#333', borderRadius: '4px', border: '1px solid var(--primary-color)' }}>
                            Cash on Delivery (COD)
                        </div>
                    </div>

                    <button type="submit" form="checkout-form" className="btn btn-primary" style={{ width: '100%' }}>
                        PLACE ORDER
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
