"use client";

import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem("user");
        const token = localStorage.getItem("accessToken");
        if (saved && token) {
            setUser(JSON.parse(saved));
            api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        }
    }, []);


    const login = async (username, password) => {
        const { data } = await api.post("/auth/login", { username, password });
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        api.defaults.headers.common["Authorization"] = `Bearer ${data.accessToken}`;

        const u = { username: data.username, roles: data.roles };
        localStorage.setItem("user", JSON.stringify(u));
        setUser(u);
    };

    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    const isAdmin = user?.roles?.includes("ADMIN");
    return (
        <AuthContext.Provider value={{ user, isAdmin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );

}

export const useAuth = () => useContext(AuthContext)
