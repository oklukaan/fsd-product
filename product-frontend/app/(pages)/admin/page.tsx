import AuthGuard from "@/app/components/AuthGuard";
import Hero from "@/app/components/Hero";

export default function AdminPage() {
    return (
        <AuthGuard requireAuth={true} redirectTo="/login">
            <Hero />
        </AuthGuard>

    )
}