import React, { useEffect, useState } from 'react';
import api from '../api';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductListAdmin = ({ onEdit, onDelete }) => {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8; // Adjust as needed

    useEffect(() => {
        api.get('/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(products.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div >
            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'rgba(0,0,0,0.02)', borderBottom: '1px solid var(--border-color)' }}>
                            <tr>
                                <th style={{ padding: '1rem' }}>Name</th>
                                <th style={{ padding: '1rem' }}>Category</th>
                                <th style={{ padding: '1rem' }}>Price</th>
                                <th style={{ padding: '1rem' }}>Stock Levels</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.length > 0 ? currentItems.map(p => (
                                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>
                                        {p.name}
                                        {p.is_trending && (
                                            <span style={{
                                                fontSize: '0.7rem', color: '#f59e0b', background: '#fef3c7',
                                                padding: '2px 6px', borderRadius: '4px', marginLeft: '0.5rem', fontWeight: 'bold'
                                            }}>
                                                TRENDING
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{p.category ? p.category.name : '-'}</td>
                                    <td style={{ padding: '1rem' }}>${p.price}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {p.sizes && p.sizes.map(s => (
                                            <span key={s.id} style={{
                                                marginRight: '0.5rem',
                                                color: s.quantity === 0 ? '#ef4444' : '#10b981',
                                                background: s.quantity === 0 ? '#fee2e2' : '#d1fae5',
                                                padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600'
                                            }}>
                                                {s.size}: {s.quantity}
                                            </span>
                                        ))}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => onEdit && onEdit(p)}
                                                className="btn btn-outline"
                                                style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => onDelete && onDelete(p.id)}
                                                className="btn"
                                                style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', background: '#fee2e2', color: '#ef4444' }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4" style={{ padding: '2rem', textAlign: 'center' }}>No products found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                    <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="btn btn-outline"
                        style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <ChevronLeft size={16} />
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => paginate(i + 1)}
                            className={`btn ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline'}`}
                            style={{
                                padding: '0', width: '36px', height: '36px', borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: currentPage === i + 1 ? 'var(--primary-color)' : 'transparent',
                                color: currentPage === i + 1 ? '#fff' : 'var(--text-secondary)'
                            }}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="btn btn-outline"
                        style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProductListAdmin;
