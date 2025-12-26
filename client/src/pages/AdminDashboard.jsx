import React, { useEffect, useState } from 'react';
import api from '../api';
import AdminStats from '../components/admin/AdminStats';
import AdminOrders from '../components/admin/AdminOrders';
import ProductListAdmin from '../components/ProductListAdmin';
import { LayoutDashboard, ShoppingBag, Package, PlusCircle, LogOut } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);

    // Form State
    const [productForm, setProductForm] = useState({
        name: '', description: '', price: '', category_name: '', sizes: 'S:10, M:10, L:10',
        is_trending: false, offer_price: '', stock_status: 'In Stock'
    });
    const [imageFile, setImageFile] = useState(null);

    const resetForm = () => {
        setProductForm({ name: '', description: '', price: '', category_name: '', sizes: 'S:10, M:10, L:10', is_trending: false, offer_price: '', stock_status: 'In Stock' });
        setImageFile(null);
    };

    const handleTabChange = (tab) => {
        if (tab === 'add-product') {
            resetForm();
        }
        setActiveTab(tab);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [ordersRes, productsRes] = await Promise.all([
                api.get('/orders/'),
                api.get('/products')
            ]);
            setOrders(ordersRes.data);
            setProducts(productsRes.data);
        } catch (err) {
            console.error("Failed to fetch admin data", err);
        } finally {
            setLoading(false);
        }
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(productForm).forEach(key => {
            if (key === 'id') return;
            if (key === 'offer_price' && (productForm[key] === '' || productForm[key] === null)) return;
            formData.append(key, productForm[key]);
        });
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            if (productForm.id) {
                // Update
                await api.put(`/products/${productForm.id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert("Product Updated Successfully!");
            } else {
                // Create
                await api.post('/products/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert("Product Added Successfully!");
            }

            // Reset form
            setProductForm({ name: '', description: '', price: '', category_name: '', sizes: 'S:10, M:10, L:10', is_trending: false, offer_price: '' });
            setImageFile(null);
            setActiveTab('products'); // Go back to list
            fetchData(); // Refresh data
        } catch (err) {
            alert("Failed to save product: " + (err.response?.data?.detail || err.message));
        }
    };

    const SidebarItem = ({ id, icon, label }) => (
        <button
            onClick={() => handleTabChange(id)}
            style={{
                display: 'flex', alignItems: 'center', gap: '0.8rem',
                width: '100%', padding: '1rem',
                background: activeTab === id ? 'var(--primary-color)' : 'transparent',
                color: activeTab === id ? '#fff' : 'var(--text-secondary)',
                borderRadius: '12px', marginBottom: '0.5rem',
                textAlign: 'left', fontWeight: '600',
                transition: 'all 0.2s'
            }}
        >
            {icon}
            {label}
        </button>
    );

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1400px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', minHeight: '80vh' }}>
                {/* Sidebar */}
                <div className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
                    <div style={{ marginBottom: '2rem', paddingLeft: '0.5rem' }}>
                        <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Menu</h4>
                    </div>
                    <SidebarItem id="dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
                    <SidebarItem id="orders" icon={<ShoppingBag size={20} />} label="Orders" />
                    <SidebarItem id="products" icon={<Package size={20} />} label="Products" />
                    <SidebarItem id="add-product" icon={<PlusCircle size={20} />} label="Add Product" />

                    <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                        <button className="btn" style={{ width: '100%', justifyContent: 'flex-start', color: '#ef4444' }}>
                            <LogOut size={20} /> Logout
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div>
                    {/* Header */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                            {activeTab === 'dashboard' && 'Overview'}
                            {activeTab === 'orders' && 'Orders'}
                            {activeTab === 'products' && 'Inventory'}
                            {activeTab === 'add-product' && (productForm.id ? 'Edit Product' : 'Add New Product')}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Admin</p>
                    </div>

                    {loading ? (
                        <div>Loading data...</div>
                    ) : (
                        <>
                            {activeTab === 'dashboard' && (
                                <>
                                    <AdminStats orders={orders} products={products} />
                                    <h3 style={{ marginBottom: '1rem' }}>Recent Activity</h3>
                                    <AdminOrders orders={orders.slice(0, 5)} setOrders={setOrders} />
                                </>
                            )}

                            {activeTab === 'orders' && (
                                <AdminOrders orders={orders} setOrders={setOrders} />
                            )}

                            {activeTab === 'products' && (
                                <div>
                                    <ProductListAdmin onEdit={(product) => {
                                        setProductForm({
                                            id: product.id,
                                            name: product.name,
                                            description: product.description,
                                            price: product.price,
                                            category_name: product.category ? product.category.name : '',
                                            sizes: product.sizes.map(s => `${s.size}:${s.quantity}`).join(', '),
                                            is_trending: product.is_trending,
                                            offer_price: product.offer_price || '',
                                            stock_status: product.stock_status || 'In Stock'
                                        });
                                        // Optional: set existing image URL if we want to show preview? (not implemented in form yet)
                                        // setImageFile(null); // Keep null unless changed
                                        setActiveTab('add-product');
                                    }} onDelete={async (id) => {
                                        if (window.confirm("Are you sure you want to delete this product?")) {
                                            try {
                                                await api.delete(`/products/${id}`);
                                                alert("Product Deleted");
                                                fetchData();
                                            } catch (err) {
                                                alert("Failed to delete product");
                                            }
                                        }
                                    }} />
                                </div>
                            )}

                            {activeTab === 'add-product' && (
                                <div className="card" style={{ padding: '2rem', maxWidth: '700px' }}>
                                    <form onSubmit={handleProductSubmit}>
                                        <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label>Product Name</label>
                                                <input value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} required />
                                            </div>

                                            <div>
                                                <label>Price ($)</label>
                                                <input type="number" step="0.01" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} required />
                                            </div>

                                            <div>
                                                <label>Category</label>
                                                <input value={productForm.category_name} onChange={e => setProductForm({ ...productForm, category_name: e.target.value })} required placeholder="e.g. Suits" />
                                            </div>

                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label>Description</label>
                                                <textarea value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} required rows={4} />
                                            </div>

                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label>Sizes (Format: Size:Qty, ...)</label>
                                                <input value={productForm.sizes} onChange={e => setProductForm({ ...productForm, sizes: e.target.value })} required placeholder="e.g. S:10, M:5" />
                                            </div>

                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Product Image {productForm.id && <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>(Leave empty to keep current)</span>}</label>
                                                <div style={{ border: '2px dashed var(--border-color)', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
                                                    <input type="file" onChange={e => setImageFile(e.target.files[0])} required={!productForm.id} accept="image/*" style={{ width: 'auto' }} />
                                                </div>
                                            </div>

                                            <div>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', height: '100%' }}>
                                                    <input type="checkbox" checked={productForm.is_trending} onChange={e => setProductForm({ ...productForm, is_trending: e.target.checked })} style={{ width: '20px', margin: 0 }} />
                                                    Mark as Trending
                                                </label>
                                            </div>

                                            <div>
                                                <label>Offer Price (Optional)</label>
                                                <input type="number" step="0.01" value={productForm.offer_price} onChange={e => setProductForm({ ...productForm, offer_price: e.target.value })} />
                                            </div>

                                            <div>
                                                <label>Stock Status</label>
                                                <select value={productForm.stock_status} onChange={e => setProductForm({ ...productForm, stock_status: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                                    <option value="In Stock">In Stock</option>
                                                    <option value="Low Stock">Low Stock</option>
                                                    <option value="Out of Stock">Out of Stock</option>
                                                    <option value="Pre-Order">Pre-Order</option>
                                                </select>
                                            </div>

                                            <div style={{ gridColumn: 'span 2', background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>Total Stock Calculated:</div>
                                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                                    {productForm.sizes.split(',').reduce((acc, curr) => {
                                                        const parts = curr.split(':');
                                                        return acc + (parts.length === 2 ? parseInt(parts[1].trim()) || 0 : 0);
                                                    }, 0)} units
                                                </div>
                                                <div style={{ fontSize: '0.8rem', color: '#666' }}>(Derived from Sizes field found above)</div>
                                            </div>
                                        </div>

                                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>Publish Product</button>
                                    </form>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
