'use client';

import { useState, useEffect, MouseEventHandler } from 'react';
import { Product } from '../types/product';
import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedList() {
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [visibleCount, setVisibleCount] = useState(4);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchFeaturedProducts(1, 5);
    }, []);

    const fetchFeaturedProducts = async (from: number = 1, to: number = 4) => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(`/api/product?from=${from}&to=${to}`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            const products = await response.json();
            setFeaturedProducts(products);
        } catch (error) {
            setError('Failed to load products: ' + (error instanceof Error ? error.message : 'Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    const handleViewMore: MouseEventHandler<HTMLButtonElement> = () => {
        const loadMoreProducts = async () => {
            await fetchFeaturedProducts(1, 10);
            setVisibleCount(10);
        };
        
        void loadMoreProducts();
    };

    const handleTryAgain: MouseEventHandler<HTMLButtonElement> = () => {
        void fetchFeaturedProducts(1, 4);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
                <h2 className="text-5xl font-bold uppercase text-black mb-8 text-center">New Arrivals</h2>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-t-black rounded-full animate-spin"></div>
                    <p className="text-gray-700 text-lg">Loading products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
                <h2 className="text-5xl font-bold uppercase text-black mb-8 text-center">New Arrivals</h2>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
                    <h3 className="text-red-800 font-semibold text-xl mb-2">Error Loading Products</h3>
                    <p className="text-red-600 mb-4">{error}</p>
                    <button
                        onClick={handleTryAgain}
                        className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white py-12 px-4">
            <h2 className="text-5xl font-bold uppercase text-black text-center mb-12">New Arrivals</h2>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  xl:grid-cols-4 gap-8">
                {featuredProducts.slice(0, visibleCount).map((product) => (
                    <div
                        key={product.id}
                        className="bg-white rounded-xl shadow-md overflow-hidden transform transition hover:scale-105 hover:shadow-xl duration-300"
                    >
                        <div className="relative h-72 bg-gray-100">
                            {product.imageUrl ? (
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    loading="lazy"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-300 text-5xl">📦</div>
                            )}
                            <div className="absolute top-4 right-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        product.stock > 10
                                            ? 'bg-green-100 text-green-800'
                                            : product.stock > 0
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                    }`}
                                >
                                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 flex flex-col gap-3">
                            <h3 className="text-xl font-bold text-gray-800 line-clamp-2">{product.name}</h3>
                            <p className="text-gray-600 text-sm line-clamp-3">{product.description}</p>
                            <div className="flex justify-between items-center mt-4">
                                <span className="text-2xl font-bold text-green-600">${product.price}</span>
                                <Link
                                    href={`products/${product.id}`}
                                    className="text-sm font-medium text-white bg-black px-4 py-2 rounded-lg hover:bg-gray-900 transition"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {visibleCount < featuredProducts.length && (
                <div className="flex justify-center mt-12">
                    <button
                        onClick={handleViewMore}
                        className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-900 shadow-lg transition"
                    >
                        View More
                    </button>
                </div>
            )}
        </div>
    );
}
