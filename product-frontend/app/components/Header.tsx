'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../lib/slices/authSlice';
import { AppDispatch, RootState } from '../../lib/store';
import { useRouter } from 'next/navigation';

export default function Header() {
    const dispatch = useDispatch<AppDispatch>();
    const { user, token } = useSelector((state: RootState) => state.auth);
    const router = useRouter();
    const isAuthenticated = !!user && !!token;

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    };

    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">Ürün Yönet</h1>
                    
                    <nav className="flex gap-6 items-center">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                            Anasayfa
                        </Link>
                        <Link href="/list-products" className="text-gray-600 hover:text-blue-600 transition-colors">
                            Ürünler
                        </Link>
                        
                        {/* Sadece giriş yapmış kullanıcılar Ürün Ekle'yi görebilir */}
                        {isAuthenticated && (
                            <Link href="/add-product" className="text-gray-600 hover:text-blue-600 transition-colors">
                                Ürün Ekle
                            </Link>
                        )}

                        {/* Auth Section */}
                        <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                            {isAuthenticated ? (
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-gray-700">
                                        Hoş geldin, {user?.firstName}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                    >
                                        Çıkış Yap
                                    </button>
                                </div>
                            ) : (
                                <div className="flex gap-3">
                                    <Link 
                                        href="/login" 
                                        className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                                    >
                                        Giriş Yap
                                    </Link>
                                    <Link 
                                        href="/register" 
                                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                    >
                                        Kayıt Ol
                                    </Link>
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}