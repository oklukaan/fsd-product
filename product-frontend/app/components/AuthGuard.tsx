'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';

export default function AuthGuard({
    children,
    requireAuth = true,
    redirectTo = '/'
}: any) {
    const { isAuthenticated, user, token } = useAuth();
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (user !== undefined && token !== undefined) {
            setIsChecking(false);

            if (requireAuth && !isAuthenticated) {
                router.push('/login');
                return;
            }

            if (!requireAuth && isAuthenticated) {
                router.push(redirectTo);
                return;
            }
        }
    }, [isAuthenticated, requireAuth, router, redirectTo, user, token]);

    if (isChecking) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    if ((requireAuth && !isAuthenticated) || (!requireAuth && isAuthenticated)) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Redirecting...</div>
            </div>
        );
    }

    return <>{children}</>;
}