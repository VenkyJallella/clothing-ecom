import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, User, LogOut, Menu } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    return (
        <nav style={{
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderBottom: '1px solid #f1f5f9',
            backdropFilter: 'blur(10px)',
            padding: '1.25rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px', color: 'var(--primary-color)' }}>
                    GENTLEMAN'S ATTIRE
                </Link>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={{ color: 'var(--text-primary)' }}>HOME</Link>
                    <Link to="/shop" style={{ color: 'var(--text-primary)' }}>SHOP</Link>
                    <Link to="/about" style={{ color: 'var(--text-primary)' }}>ABOUT</Link>
                    <Link to="/contact" style={{ color: 'var(--text-primary)' }}>CONTACT</Link>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {user ? (
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>ADMIN</Link>
                            )}
                            <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <User size={18} />
                                <span>{user.full_name || 'My Profile'}</span>
                            </Link>
                            <button onClick={logout} title="Logout" style={{ background: 'none', color: 'var(--text-primary)' }}>
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" style={{ color: 'var(--text-primary)' }}>LOGIN</Link>
                    )}

                    <Link to="/cart" style={{ position: 'relative', color: 'var(--primary-color)' }}>
                        <ShoppingBag size={24} />
                        {cartItems.length > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--error-color)',
                                color: 'white',
                                fontSize: '0.7rem',
                                borderRadius: '50%',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {cartItems.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
