'use client';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function Hero() {
    const t = useTranslations('HomePage');

    return (
        <>
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-gray-800 mb-6">
                    {t('title')}
                </h1>
                <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                    {t('description')}
                </p>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <span className="text-2xl">📦</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                            {t('productListing.title')}
                        </h3>
                        <p className="text-gray-600 mb-6">
                            {t('productListing.description')}
                        </p>
                        <Link
                            href="/list-products"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            {t('productListing.button')}
                        </Link>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <span className="text-2xl">➕</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                            {t('productAdding.title')}
                        </h3>
                        <p className="text-gray-600 mb-6">
                            {t('productAdding.description')}
                        </p>
                        <Link
                            href="/add-product"
                            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            {t('productAdding.button')}
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}