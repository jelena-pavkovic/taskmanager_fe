"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
    const { user, isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.replace("/login");
        } else if (adminOnly && !isAdmin) {
            router.replace("/");
        }
    }, [user, isAdmin, adminOnly, router]);

    if (!user) return null;

    if (adminOnly && !isAdmin) return null;

    return children;

}
