
"use client";

import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import ProtectedRoute from "../../components/ProtectedRoute";

function CategoriesContent() {
    const { isAdmin } = useAuth();
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [color, setColor] = useState("#3498db");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const load = () => api.get("/categories").then((r) => setCategories(r.data));

    useEffect(() => { load(); }, []);

    const create = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        setIsSubmitting(true);
        try {
            await api.post("/categories", { name, color });
            setName("");
            setColor("#3498db");
            load();
        } catch (error) {
            console.error("Greška pri kreiranju:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const remove = async (id) => {
        if (!window.confirm("Obrisati kategoriju?")) return;
        try {
            await api.delete(`/categories/${id}`);
            load();
        } catch (error) {
            console.error("Greška pri brisanju:", error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Kategorije</h1>
                <p className="text-gray-600">Upravljajte kategorijama za organizaciju sadržaja</p>
            </div>

            {isAdmin && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Nova kategorija
                    </h2>

                    <form onSubmit={create} className="flex flex-col sm:flex-row gap-4 items-end">
                        <div className="flex-1 w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Naziv kategorije
                            </label>
                            <input
                                type="text"
                                placeholder="Unesite naziv..."
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
                            />
                        </div>

                        <div className="sm:w-auto w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Boja
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={color}
                                    onChange={(e) => setColor(e.target.value)}
                                    className="w-12 h-10 rounded-lg cursor-pointer border border-gray-300 p-1"
                                />
                                <span className="text-sm text-gray-500 font-mono">{color}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 min-w-[120px]"
                        >
                            {isSubmitting ? (
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                    Dodaj
                                </>
                            )}
                        </button>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        Lista kategorija ({categories.length})
                    </h2>
                </div>

                {categories.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                        </div>
                        <p className="text-gray-500 font-medium">Nema kategorija</p>
                        <p className="text-sm text-gray-400 mt-1">Dodajte prvu kategoriju koristeći formu iznad</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {categories.map((c) => (
                            <div
                                key={c.id}
                                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/80 transition-colors group"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-8 h-8 rounded-lg shadow-sm ring-2 ring-white flex-shrink-0"
                                        style={{ backgroundColor: c.color }}
                                    />
                                    <div>
                                        <span className="font-medium text-gray-900 text-lg">{c.name}</span>
                                        <p className="text-xs text-gray-500 font-mono mt-0.5">{c.color}</p>
                                    </div>
                                </div>

                                {isAdmin && (
                                    <button
                                        onClick={() => remove(c.id)}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
                                        title="Obriši kategoriju"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Categories() {
    return <ProtectedRoute><CategoriesContent /></ProtectedRoute>;
}
