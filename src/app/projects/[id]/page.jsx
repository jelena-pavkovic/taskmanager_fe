"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../api/axios";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "../../../components/ProtectedRoute";
import Select from "react-select";

const statusColors = {
    TODO: "bg-slate-100 text-slate-700 border-slate-200",
    IN_PROGRESS: "bg-amber-100 text-amber-700 border-amber-200",
    DONE: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const statusLabels = {
    TODO: "Na čekanju",
    IN_PROGRESS: "U toku",
    DONE: "Završeno",
};

function ProjectDetailContent() {
    const { id } = useParams();
    const { user, isAdmin } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [form, setForm] = useState({
        title: "",
        description: "",
        assigneeId: "",
        dueDate: "",
        categoryIds: [],
    });
    const [editingTask, setEditingTask] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [users, setUsers] = useState([]);
    const [categories, setCategories] = useState([]);

    const load = () =>
        api.get(`/tasks?projectId=${id}`).then((r) => setTasks(r.data));

    useEffect(() => {
        load();
        api.get("/users").then((r) => setUsers(r.data));
        api.get("/categories").then((r) => setCategories(r.data));
    }, [id]);

    const create = async (e) => {
        e.preventDefault();

        if (!form.assigneeId) {
            alert("Morate izabrati radnika.");
            return;
        }

        await api.post("/tasks", {
            ...form,
            projectId: Number(id),
            assigneeId: Number(form.assigneeId),
            status: "TODO",
            categoryIds: form.categoryIds.length > 0 ? form.categoryIds : undefined,
        });
        setForm({ title: "", description: "", assigneeId: "", dueDate: "", categoryIds: [] });
        load();
    };

    const remove = async (taskId) => {
        if (!window.confirm("Obrisati zadatak?")) return;
        await api.delete(`/tasks/${taskId}`);
        load();
    };

    const canEdit = (t) => isAdmin || t.assigneeUsername === user?.username;

    const startEdit = (t) => {
        setEditingTask(t.id);
        setEditForm({
            title: t.title,
            description: t.description || "",
            status: t.status,
            assigneeId: t.assigneeId || "",
            dueDate: t.dueDate || "",
            categoryIds: t.categories?.map(c => c.id) || [],
        });
    };

    const saveEdit = async (e, taskId) => {
        e.preventDefault();

        let payload;

        if (isAdmin) {
            if (!editForm.assigneeId) {
                alert("Morate izabrati radnika.");
                return;
            }
            payload = {
                ...editForm,
                assigneeId: Number(editForm.assigneeId),
                categoryIds: editForm.categoryIds.length > 0 ? editForm.categoryIds : undefined,
            };
        } else {
            payload = {
                status: editForm.status,
            };
        }

        await api.put(`/tasks/${taskId}`, payload);
        setEditingTask(null);
        load();
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Zadaci projekta</h2>

            {isAdmin && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Novi zadatak</h3>
                    <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Naslov
                            </label>
                            <input
                                placeholder="Unesite naslov zadatka"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                required
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Opis
                            </label>
                            <input
                                placeholder="Unesite opis zadatka"
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Dodeli radniku
                            </label>
                            <select
                                value={form.assigneeId}
                                onChange={(e) => setForm({ ...form, assigneeId: e.target.value })}
                                required
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white"
                            >
                                <option value="">-- Izaberi radnika --</option>
                                {users.map((u) => (
                                    <option key={u.id} value={u.id}>{u.username}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Rok (due date)
                            </label>
                            <input
                                type="date"
                                value={form.dueDate}
                                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                Kategorije <span className="text-slate-400 font-normal">(opciono)</span>
                            </label>
                            <Select
                                isMulti
                                options={categories.map(c => ({ value: c.id, label: c.name, color: c.color }))}
                                value={categories
                                    .filter(c => form.categoryIds.includes(c.id))
                                    .map(c => ({ value: c.id, label: c.name, color: c.color }))}
                                onChange={(selected) => setForm({
                                    ...form,
                                    categoryIds: selected.map(s => s.value)
                                })}
                                placeholder="Izaberi kategorije..."
                                className="react-select-container"
                                classNamePrefix="react-select"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full md:w-auto px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Dodaj zadatak
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="space-y-4">
                {tasks.length === 0 && (
                    <div className="text-center py-12 text-slate-400">
                        <p className="text-lg">Nema zadataka za ovaj projekat</p>
                    </div>
                )}

                {tasks.map((t) => (
                    <div key={t.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">

                        {editingTask === t.id ? (
                            <form onSubmit={(e) => saveEdit(e, t.id)} className="grid grid-cols-1 gap-3">

                                {isAdmin ? (
                                    <>
                                        <input
                                            value={editForm.title}
                                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                            required
                                            className="w-full px-4 py-2 rounded-lg border border-slate-300"
                                            placeholder="Naslov"
                                        />
                                        <input
                                            value={editForm.description}
                                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-slate-300"
                                            placeholder="Opis"
                                        />
                                        <select
                                            value={editForm.assigneeId}
                                            onChange={(e) => setEditForm({ ...editForm, assigneeId: e.target.value })}
                                            required
                                            className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-white"
                                        >
                                            <option value="">-- Izaberi radnika --</option>
                                            {users.map((u) => (
                                                <option key={u.id} value={u.id}>{u.username}</option>
                                            ))}
                                        </select>
                                        <input
                                            type="date"
                                            value={editForm.dueDate}
                                            onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-slate-300"
                                        />
                                        <select
                                            value={editForm.status}
                                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-white"
                                        >
                                            <option value="TODO">Na čekanju</option>
                                            <option value="IN_PROGRESS">U toku</option>
                                            <option value="DONE">Završeno</option>
                                        </select>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-600 mb-1">
                                                Kategorije <span className="text-slate-400 font-normal">(opciono)</span>
                                            </label>
                                            <Select
                                                isMulti
                                                options={categories.map(c => ({ value: c.id, label: c.name, color: c.color }))}
                                                value={categories
                                                    .filter(c => editForm.categoryIds?.includes(c.id) || false)
                                                    .map(c => ({ value: c.id, label: c.name, color: c.color }))}
                                                onChange={(selected) => setEditForm({
                                                    ...editForm,
                                                    categoryIds: selected ? selected.map(s => s.value) : []
                                                })}
                                                placeholder="Izaberi kategorije..."
                                                className="react-select-container"
                                                classNamePrefix="react-select"
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-slate-600">Status:</span>
                                        <select
                                            value={editForm.status}
                                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                            className="px-4 py-2 rounded-lg border border-slate-300 bg-white"
                                        >
                                            <option value="TODO">Na čekanju</option>
                                            <option value="IN_PROGRESS">U toku</option>
                                            <option value="DONE">Završeno</option>
                                        </select>
                                    </div>
                                )}

                                <div className="flex gap-2">
                                    <button type="submit"
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                        Sačuvaj
                                    </button>
                                    <button type="button" onClick={() => setEditingTask(null)}
                                            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">
                                        Otkaži
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <h4 className="text-lg font-semibold text-slate-900 truncate">{t.title}</h4>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[t.status] || statusColors.TODO}`}>
                                            {statusLabels[t.status] || t.status}
                                        </span>
                                    </div>
                                    {t.description && (
                                        <p className="text-sm text-slate-500 mt-1">{t.description}</p>
                                    )}
                                    <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                                        <span className="font-medium text-slate-600">Dodeljen:</span>
                                        <span>{t.assigneeUsername ?? "Niko"}</span>
                                    </div>
                                    {t.dueDate && (
                                        <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                                            <span className="font-medium text-slate-600">Rok:</span>
                                            <span>{t.dueDate}</span>
                                        </div>
                                    )}
                                    {t.categories?.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                            {t.categories.map((c) => (
                                                <span key={c.id}
                                                      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                                                      style={{ backgroundColor: c.color + "20", color: c.color, border: `1px solid ${c.color}40` }}>
                                                    {c.name}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    {canEdit(t) && (
                                        <button
                                            onClick={() => startEdit(t)}
                                            className="px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">
                                            Izmeni
                                        </button>
                                    )}
                                    {isAdmin && (
                                        <button
                                            onClick={() => remove(t.id)}
                                            className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 hover:text-red-700 transition-colors">
                                            Obriši
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ProjectDetail() {
    return (
        <ProtectedRoute>
            <ProjectDetailContent />
        </ProtectedRoute>
    );
}


