import React, { useState } from 'react';
import api from '../../api';

const AdminOrders = ({ orders, setOrders }) => {
    const [filter, setFilter] = useState('All');

    const updateOrderStatus = (id, status) => {
        api.patch(`/orders/${id}/status?status=${status}`)
            .then(res => {
                setOrders(orders.map(o => o.id === id ? res.data : o));
            })
            .catch(err => alert("Failed to update status"));
    };

    const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return '#10b981';
            case 'Processing': return '#3b82f6';
            case 'Cancelled': return '#ef4444';
            default: return '#f59e0b';
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>Orders Management</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['All', 'Pending', 'Processing', 'Delivered', 'Cancelled'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'rgba(0,0,0,0.02)', borderBottom: '1px solid var(--border-color)' }}>
                            <tr>
                                <th style={{ padding: '1rem' }}>Order ID</th>
                                <th style={{ padding: '1rem' }}>Date</th>
                                <th style={{ padding: '1rem' }}>Customer</th>
                                <th style={{ padding: '1rem' }}>Total</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.length > 0 ? filteredOrders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>#{order.id}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{new Date(order.created_at).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {/* Parse address json safely if needed, or just show ID/User */}
                                        User #{order.user_id || 'Guest'}
                                    </td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>${order.total_amount.toFixed(2)}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600',
                                            background: `${getStatusColor(order.status)}20`, color: getStatusColor(order.status)
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                style={{ padding: '0.3rem', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid var(--border-color)', marginBottom: 0 }}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Processing">Processing</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                            <button onClick={() => window.open(`/order/success/${order.id}`, '_blank')} className="btn btn-outline" style={{ fontSize: '0.7rem', padding: '0.3rem 0.8rem' }}>View</button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No orders found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;
