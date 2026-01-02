import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-forest-dark to-sky-deep">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
            <div className="relative z-10 w-full flex justify-center">
                <LoginForm />
            </div>
        </main>
    );
}
