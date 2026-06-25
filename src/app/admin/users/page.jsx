"use client";

import { useEffect, useState } from "react";
import api from "../../../api/axios";
import ProtectedRoute from "../../../components/ProtectedRoute";

function AdminUsersContent() {
    const [users, setUsers] = useState([]);
    const [allRoles, setAllRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingUser, setEditingUser] = useState(null);
    const [editForm, setEditForm] = useState({ username: "", email: "", roles: [] });

    const load = () => {
        setLoading(true);
        Promise.all([
            api.get("/users").then((r) => setUsers(r.data)),
            api.get("/roles").then((r) => setAllRoles(r.data)).catch(() => setAllRoles(["ADMIN", "USER"])),
        ]).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const remove = async (id) => {
        if (!window.confirm("Obrisati korisnika?")) return;
        await api.delete(`/users/${id}`);
        load();
    };

    const startEdit = (u) => {
        setEditingUser(u.id);
        setEditForm({ username: u.username, email: u.email, roles: u.roles || [] });
    };

    const cancelEdit = () => {
        setEditingUser(null);
        setEditForm({ username: "", email: "", roles: [] });
    };

    const saveEdit = async (id) => {
        await api.put(`/users/${id}`, editForm);
        setEditingUser(null);
        load();
    };

    const toggleRole = (role) => {
        setEditForm((prev) => ({
            ...prev,
            roles: prev.roles.includes(role)
                ? prev.roles.filter((r) => r !== role)
                : [...prev.roles, role],
        }));
    };

    const roleBadgeColors = {
        ADMIN: "bg-purple-100 text-purple-700 border-purple-200",
        USER: "bg-slate-100 text-slate-700 border-slate-200",
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-10">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-900">Upravljanje korisnicima</h2>
                <span className="text-sm text-slate-500">
                    {users.length} {users.length === 1 ? "korisnik" : "korisnika"}
                </span>
            </div>

            {loading && (
                <div className="flex items-center justify-center py-16">
                    <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
            )}

            {!loading && users.length === 0 && (
                <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <p className="text-lg font-medium text-slate-600">Nema korisnika</p>
                </div>
            )}

            {!loading && (
                <div className="space-y-4">
                    {users.map((u) => (
                        <div
                            key={u.id}
                            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
                        >
                            {editingUser === u.id ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-600 mb-1">Korisničko ime</label>
                                            <input
                                                value={editForm.username}
                                                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
                                            <input
                                                value={editForm.email}
                                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-600 mb-2">Role</label>
                                        <div className="flex flex-wrap gap-2">
                                            {allRoles.map((role) => (
                                                <button
                                                    key={role}
                                                    onClick={() => toggleRole(role)}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                                                        editForm.roles.includes(role)
                                                            ? "bg-indigo-600 text-white border-indigo-600"
                                                            : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                                                    }`}
                                                >
                                                    {role}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-2 pt-2">
                                        <button
                                            onClick={() => saveEdit(u.id)}
                                            className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            Sačuvaj
                                        </button>
                                        <button
                                            onClick={cancelEdit}
                                            className="px-4 py-2 text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                                        >
                                            Otkaži
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                                            {u.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h4 className="text-lg font-semibold text-slate-900">{u.username}</h4>
                                                {u.roles?.map((role) => (
                                                    <span
                                                        key={role}
                                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${roleBadgeColors[role] || "bg-slate-100 text-slate-700 border-slate-200"}`}
                                                    >
                                                        {role}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-sm text-slate-500 mt-0.5">{u.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <button
                                            onClick={() => startEdit(u)}
                                            className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
                                        >
                                            Izmeni
                                        </button>
                                        <button
                                            onClick={() => remove(u.id)}
                                            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 hover:text-red-700 transition-colors"
                                        >
                                            Obriši
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function AdminUsers() {
    return <ProtectedRoute adminOnly><AdminUsersContent /></ProtectedRoute>;
}
