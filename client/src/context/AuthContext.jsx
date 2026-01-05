import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCurrentUser, loginUser, logoutUser, registerUser, checkAuth } from '../utils/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadedUser = getCurrentUser();
        setUser(loadedUser);
        setLoading(false);
    }, []);

    const login = (identifier, password) => {
        const result = loginUser(identifier, password);
        if (result.success) {
            setUser(result.user);
        }
        return result;
    };

    const register = (userData) => {
        return registerUser(userData);
    };

    const logout = () => {
        logoutUser();
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
