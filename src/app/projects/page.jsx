
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import ProtectedRoute from "../../components/ProtectedRoute";

function ProjectsContent() {
    const { isAdmin } = useAuth();
    const router = useRouter();
    const [projects, setProjects] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        api.get("/projects")
            .then((r) => setProjects(r.data))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const create = async (e) => {
        e.preventDefault();
        await api.post("/projects", { name, description });
        setName("");
        setDescription("");
        load();
    };

    const remove = async (id) => {
        if (!window.confirm("Obrisati projekat?")) return;
        await api.delete(`/projects/${id}`);
        load();
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-900">Projekti</h2>
                <span className="text-sm text-slate-500">
                    {projects.length} {projects.length === 1 ? "projekat" : "projekata"}
                </span>
            </div>

            {isAdmin && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold">
                            +
                        </span>
                        Novi projekat
                    </h3>
                    <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-4">
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Naziv projekta
                            </label>
                            <input
                                placeholder="Unesite naziv"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>
                        <div className="md:col-span-6">
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Opis
                            </label>
                            <input
                                placeholder="Unesite opis projekta"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>
                        <div className="md:col-span-2 flex items-end">
                            <button
                                type="submit"
                                className="w-full px-4 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Dodaj
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {loading && (
                <div className="flex items-center justify-center py-16">
                    <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
            )}

            {!loading && projects.length === 0 && (
                <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                    </div>
                    <p className="text-lg font-medium text-slate-600">Nema projekata</p>
                    <p className="text-sm text-slate-400 mt-1">
                        {isAdmin ? "Kreirajte prvi projekat iznad" : "Trenutno nema dostupnih projekata"}
                    </p>
                </div>
            )}

            {!loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((p) => (
                        <div
                            key={p.id}
                            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                                    {p.name.charAt(0).toUpperCase()}
                                </div>
                                {isAdmin && (
                                    <button
                                        onClick={() => remove(p.id)}
                                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                        title="Obriši projekat"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                )}
                            </div>

                            <h4 className="text-lg font-semibold text-slate-900 mb-1 line-clamp-1">
                                {p.name}
                            </h4>

                            {p.description ? (
                                <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                                    {p.description}
                                </p>
                            ) : (
                                <p className="text-sm text-slate-400 italic mb-4">Bez opisa</p>
                            )}

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <Link
                                    href={`/projects/${p.id}`}
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                    Detalji
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Projects() {
    return (
        <ProtectedRoute>
            <ProjectsContent />
        </ProtectedRoute>
    );
}