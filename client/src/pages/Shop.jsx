import React, { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

const Shop = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [categories, setCategories] = useState(['All']);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        api.get('/products')
            .then(res => {
                const data = res.data;
                setAllProducts(data);
                setFilteredProducts(data);

                const uniqueCats = ['All', ...new Set(data.map(p => p.category ? p.category.name : 'Uncategorized').filter(Boolean))];
                setCategories(uniqueCats);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        let result = allProducts;

        if (selectedCategory !== 'All') {
            result = result.filter(p => (p.category ? p.category.name : 'Uncategorized') === selectedCategory);
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        setFilteredProducts(result);
        setCurrentPage(1); // Reset to page 1 on filter change
    }, [searchQuery, selectedCategory, allProducts]);

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h2 className="section-title">Shop Collections</h2>

            {/* Controls */}
            <div style={{ marginBottom: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>

                {/* Search Bar */}
                <div style={{ position: 'relative', maxWidth: '600px', width: '100%' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search for suits, shirts, blazers..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{ paddingLeft: '3.5rem', borderRadius: '50px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
                    />
                </div>

                {/* Category Pills */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                padding: '0.5rem 1.2rem',
                                borderRadius: '30px',
                                border: 'none',
                                background: selectedCategory === cat ? 'var(--primary-color)' : 'rgba(255,255,255,0.6)',
                                color: selectedCategory === cat ? '#fff' : 'var(--text-primary)',
                                boxShadow: selectedCategory === cat ? '0 4px 12px rgba(15, 23, 42, 0.2)' : 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem' }}>Loading products...</div>
            ) : filteredProducts.length > 0 ? (
                <>
                    <div className="grid grid-cols-4">
                        {currentItems.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="pagination">
                            <button
                                onClick={() => paginate(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="page-btn"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => paginate(i + 1)}
                                    className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => paginate(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="page-btn"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
                    <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No products found.</p>
                    <p>Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default Shop;
