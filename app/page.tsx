"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth";
import { Header } from "@/components/Header";
import { AppGrid } from "@/components/AppGrid";
import { INITIAL_APPS } from "@/lib/apps";

export default function Home() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        // Determine the authentication state
        const authorized = auth.isAuthenticated();
        if (!authorized) {
            router.push("/login");
        } else {
            setIsAuthorized(true);
        }
    }, [router]);

    // Prevent flashing of protected content
    if (!isAuthorized) {
        return null; // or a loading spinner
    }

    return (
        <main className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-900">
            <Header />
            <div className="flex-1 flex flex-col items-center py-12 px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-light text-slate-800 dark:text-slate-100">
                        Welcome to <b className="text-forest font-bold">Dobrio.Container</b>
                    </h2>
                    <p className="text-slate-500 mt-2">Select an application to launch</p>
                </div>
                <AppGrid apps={INITIAL_APPS} />
            </div>
        </main>
    );
}
