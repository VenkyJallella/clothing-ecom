import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { CheckCircle } from 'lucide-react';

const Receipt = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/orders/${id}`)
            .then(res => setOrder(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="container">Loading receipt...</div>;
    if (!order) return <div className="container">Order not found</div>;

    const address = JSON.parse(order.address_json);

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
            <div className="card" style={{ padding: '3rem', background: '#fff', color: '#000' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <CheckCircle size={64} color="green" style={{ marginBottom: '1rem' }} />
                    <h1 style={{ marginBottom: '0.5rem' }}>Order Confirmed!</h1>
                    <p style={{ color: '#666' }}>Order ID: #{order.id}</p>
                    <p style={{ color: '#666' }}>Date: {new Date(order.created_at).toLocaleDateString()}</p>
                </div>

                <div className="grid grid-cols-2" style={{ gap: '2rem', marginBottom: '3rem' }}>
                    <div>
                        <h4 style={{ marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem', color: '#888' }}>Billed To</h4>
                        <p><strong>{address.fullName}</strong></p>
                        <p>{address.street}</p>
                        <p>{address.city}, {address.zipCode}</p>
                        <p>{address.phone}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <h4 style={{ marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem', color: '#888' }}>Payment Method</h4>
                        <p style={{ fontWeight: 'bold' }}>{order.payment_method}</p>
                        <p style={{ color: order.status === 'Delivered' ? 'green' : 'orange' }}>Status: {order.status}</p>
                    </div>
                </div>

                {/* Items Table - Assuming items are returned, if not we show total only */}
                {order.items && order.items.length > 0 ? (
                    <table style={{ width: '100%', marginBottom: '2rem', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #eee' }}>
                                <th style={{ textAlign: 'left', padding: '1rem 0' }}>Item</th>
                                <th style={{ textAlign: 'right', padding: '1rem 0' }}>Qty</th>
                                <th style={{ textAlign: 'right', padding: '1rem 0' }}>Price</th>
                                <th style={{ textAlign: 'right', padding: '1rem 0' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items.map(item => (
                                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '1rem 0' }}>Product ID {item.product_id} ({item.size})</td>
                                    <td style={{ textAlign: 'right', padding: '1rem 0' }}>{item.quantity}</td>
                                    <td style={{ textAlign: 'right', padding: '1rem 0' }}>${item.price_at_purchase}</td>
                                    <td style={{ textAlign: 'right', padding: '1rem 0' }}>${(item.price_at_purchase * item.quantity).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>Order details details hidden.</p>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', borderTop: '2px solid #000', paddingTop: '1rem' }}>
                    <span>Total</span>
                    <span>${order.total_amount.toFixed(2)}</span>
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center', display: 'print-none' }}>
                    <button onClick={() => window.print()} className="btn btn-outline" style={{ borderColor: '#000', color: '#000', marginRight: '1rem' }}>Print Receipt</button>
                    <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

export default Receipt;
