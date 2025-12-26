import React from 'react';
import { DollarSign, ShoppingBag, Box, TrendingUp } from 'lucide-react';

const AdminStats = ({ orders, products }) => {
    const totalRevenue = orders.reduce((acc, order) => acc + order.total_amount, 0);
    const totalOrders = orders.length;
    const totalProducts = products.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;

    const stats = [
        { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: <DollarSign size={24} />, color: '#10b981' },
        { label: 'Total Orders', value: totalOrders, icon: <ShoppingBag size={24} />, color: '#3b82f6' },
        { label: 'Products', value: totalProducts, icon: <Box size={24} />, color: '#f59e0b' },
        { label: 'Pending Orders', value: pendingOrders, icon: <TrendingUp size={24} />, color: '#ef4444' },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {stats.map((stat, index) => (
                <div key={index} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                        width: '50px', height: '50px', borderRadius: '12px',
                        background: `${stat.color}20`, color: stat.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        {stat.icon}
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{stat.label}</p>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</h3>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminStats;
