import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check expiry
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    const extractRole = (d) => d['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || d.role || d.Role;
                    const extractName = (d) => d['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || d.name || d.unique_name || d.FullName;
                    
                    setUser({
                        id: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || decoded.sub || decoded.nameid,
                        email: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"] || decoded.email,
                        name: extractName(decoded),
                        role: extractRole(decoded)
                    });
                }
            } catch (err) {
                logout();
            }
        }
        setLoading(false);
    }, [token]);

    const login = (token) => {
        localStorage.setItem('token', token);
        const decoded = jwtDecode(token);
        
        console.log("Decoded JWT Token on Login:", decoded);
        
        // ASP.NET Core uses long schema URIs for standard claims
        const roleClaim = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || decoded.Role;
        const nameClaim = decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || decoded.name || decoded.unique_name;
        
        setUser({
            name: nameClaim,
            email: decoded.email,
            role: roleClaim
        });
        setToken(token);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
