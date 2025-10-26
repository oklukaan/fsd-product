'use client';

import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedList() {
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [visibleCount, setVisibleCount] = useState(3); // başta 3 ürün
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchFeaturedProducts();
    }, []);

    const fetchFeaturedProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('/api/product/');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            const products = await response.json();
            setFeaturedProducts(products);
        } catch (error) {
            setError('Failed to load products: ' + (error instanceof Error ? error.message : 'Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    const handleViewMore = () => {
        setVisibleCount(featuredProducts.length); // tüm ürünleri göster
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center">
                <h2 className="uppercase text-black text-5xl font-bold text-center px-2 py-12">New Arrivals</h2>
                <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
                    <p className="mt-2">Loading products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-white">
                <h2 className="uppercase text-black text-5xl font-bold text-center px-2 py-12">New Arrivals</h2>
                <div className="max-w-2xl mx-auto p-6 text-center">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <h3 className="text-red-800 font-semibold text-lg mb-2">Error Loading Products</h3>
                        <p className="text-red-600 mb-4">{error}</p>
                        <button
                            onClick={fetchFeaturedProducts}
                            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white py-12">
            <h2 className="uppercase text-black text-5xl font-bold text-center px-2 py-12">New Arrivals</h2>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProducts.slice(0, visibleCount).map((product) => (
                        <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="relative h-80 bg-gray-100">
                                {product.imageUrl ? (
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        loading="lazy"
                                    />
                                ) : (
                                    <span className="text-gray-400 text-4xl flex items-center justify-center w-full h-full">📦</span>
                                )}

                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.stock > 10
                                            ? 'bg-green-100 text-green-800'
                                            : product.stock > 0
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                        }`}>
                                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-3 text-sm">{product.description}</p>
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                                </div>
                                <Link href={`products/${product.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {visibleCount < featuredProducts.length && (
                    <div className="text-center mt-8">
                        <button
                            onClick={handleViewMore}
                            className="cursor-pointer bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            View More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
