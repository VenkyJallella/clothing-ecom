import React, { createContext, useState, useEffect } from 'react';
import api from '../api';
import { jwtDecode } from "jwt-decode"; // Correct named import

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // We could also fetch full user details from /auth/me
                api.get('/auth/me').then(res => {
                    setUser(res.data);
                }).catch(() => {
                    logout();
                }).finally(() => setLoading(false));
            } catch (e) {
                logout();
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        const formData = new FormData();
        formData.append('username', email);
        formData.append('password', password);

        const res = await api.post('/auth/token', formData);
        const { access_token } = res.data;

        localStorage.setItem('token', access_token);
        // Fetch user details
        const userRes = await api.get('/auth/me');
        setUser(userRes.data);
    };

    const register = async (email, password, fullName) => {
        const res = await api.post('/auth/register', {
            email,
            password,
            full_name: fullName
        });
        // Auto login after register
        await login(email, password);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
