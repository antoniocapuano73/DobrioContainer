"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth";
import { storage } from "@/lib/storage";

export function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // Pre-fill the API URL as requested "always" by default
    const [apiUrl, setApiUrl] = useState("http://185.229.119.124:7004");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // Load saved API URL on mount (optional override if user changed it previously)
    useEffect(() => {
        const savedUrl = storage.getApiBaseUrl();
        if (savedUrl) {
            setApiUrl(savedUrl);
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (!apiUrl) throw new Error("API Base URL is required");

            // Save API URL first so it persists
            storage.setApiBaseUrl(apiUrl);

            const response = await auth.login(apiUrl, {
                userNameOrEmail: email,
                password: password
            });

            storage.setToken(response.access_token);
            router.push("/");
        } catch (err: any) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-6">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-forest">Login</h1>
                <p className="text-slate-500 text-sm mt-2">Sign in to access your dashboard</p>
            </div>

            {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">API Base URL</label>
                    <input
                        type="url"
                        value={apiUrl}
                        onChange={(e) => setApiUrl(e.target.value)}
                        placeholder="http://185.229.119.124:7004"
                        required
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email / Username</label>
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest hover:bg-forest-dark text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? "Signing in..." : "Sign In"}
            </button>
        </form>
    );
}
