"use client";

import { LogOut, User } from "lucide-react";
import { auth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export function Header() {
    const router = useRouter();

    const handleLogout = async () => {
        await auth.logout();
        router.push("/login");
    };

    return (
        <header className="w-full bg-white text-slate-800 shadow-sm border-b border-slate-100">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-white font-bold text-xl">
                        D
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        DOBRIO<span className="text-forest">.CONTAINER</span>
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-forest bg-forest/10 px-4 py-2 rounded-full text-sm font-medium">
                        <User size={16} />
                        <span>Admin</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-slate-50 rounded-full transition-colors duration-200"
                        aria-label="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
}
