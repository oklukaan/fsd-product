'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../lib/slices/authSlice';
import { AppDispatch, RootState } from '../../lib/store';
import { useRouter } from 'next/navigation';
import { useCart } from '../hooks/useCart';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function Header() {
    const dispatch = useDispatch<AppDispatch>();
    const { user, token } = useSelector((state: RootState) => state.auth);
    const { totalQuantity } = useCart();
    const router = useRouter();
    const t = useTranslations('Header');

    const isAuthenticated = !!user && !!token;

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    };

    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-6">
                <div className="flex justify-between items-center">
                    {/* Logo ve Başlık */}
                    <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors flex flex-row gap-2 items-center">
                        <Image
                            src={'/logo3.png'}
                            width={50}
                            height={30}
                            alt='logo'
                            loading='lazy'
                        />
                        <h1 className="text-2xl font-bold text-gray-800">
                            {t('title')}
                        </h1>
                    </Link>

                    {/* Navigasyon */}
                    <nav className="flex gap-6 items-center">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                            {t('home')}
                        </Link>
                        <Link href="/collection-list" className="text-gray-600 hover:text-blue-600 transition-colors">
                            {t('products')}
                        </Link>

                        {isAuthenticated && (
                            <Link href="/add-product" className="text-gray-600 hover:text-blue-600 transition-colors">
                                {t('addProduct')}
                            </Link>
                        )}
                        <Link href="/admin" className="text-gray-600 hover:text-blue-600 transition-colors">
                            {t('admin')}
                        </Link>
                        {/* Sepet İkonu */}
                        <Link href="/cart" className="relative text-gray-600 hover:text-blue-600 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
                            </svg>
                            {totalQuantity > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {totalQuantity}
                                </span>
                            )}
                        </Link>

                        {/* Auth Section */}
                        <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                            {isAuthenticated ? (
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-gray-700">
                                        {t('welcome', { name: user?.firstName || 'User' })}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                                    >
                                        {t('logout')}
                                    </button>
                                </div>
                            ) : (
                                <div className="flex gap-3 items-center">
                                    <Link
                                        href="/login"
                                        className="text-gray-600 hover:text-[#585858] transition-colors text-sm"
                                    >
                                        {t('login')}
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="bg-black hover:bg-[#585858] text-white px-3 py-1 rounded text-sm transition-colors"
                                    >
                                        {t('register')}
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