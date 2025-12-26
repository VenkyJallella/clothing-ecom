import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Package, Clock } from 'lucide-react';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            api.get('/orders/')
                .then(res => setOrders(res.data))
                .catch(err => console.error("Failed to fetch orders"))
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (!user) return <div className="container" style={{ padding: '4rem' }}>Please login to view profile.</div>;

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>My Profile</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Associate Member since {new Date(user.created_at || Date.now()).getFullYear()}</p>
                </div>
                <button onClick={logout} className="btn btn-outline" style={{ borderColor: 'var(--error-color)', color: 'var(--error-color)' }}>
                    LOGOUT
                </button>
            </div>

            <div className="grid grid-cols-3" style={{ gridTemplateColumns: '1fr 2fr', gap: '4rem' }}>
                {/* User Details Card */}
                <div>
                    <div className="card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Account Details</h3>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>FULL NAME</label>
                            <p style={{ fontSize: '1.2rem' }}>{user.full_name}</p>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>EMAIL ADDRESS</label>
                            <p style={{ fontSize: '1.2rem' }}>{user.email}</p>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ROLE</label>
                            <p style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>{user.role}</p>
                        </div>
                    </div>
                </div>

                {/* Order History */}
                <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>Order History</h3>
                    {loading ? (
                        <p>Loading orders...</p>
                    ) : orders.length === 0 ? (
                        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                            <p style={{ marginBottom: '1rem' }}>No orders placed yet.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {orders.slice().reverse().map(order => (
                                <div key={order.id} className="card" style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Package size={20} color="var(--primary-color)" />
                                            <span style={{ fontWeight: 'bold' }}>Order #{order.id}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            <Clock size={16} />
                                            <span>{new Date(order.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Status</p>
                                            <p style={{
                                                color: order.status === 'Delivered' ? 'var(--success-color)' : 'var(--primary-color)',
                                                fontWeight: 'bold'
                                            }}>
                                                {order.status}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Total Amount</p>
                                            <p style={{ fontWeight: 'bold' }}>${order.total_amount.toFixed(2)}</p>
                                        </div>
                                        <a href={`/order/success/${order.id}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                                            View Receipt
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
