// components/ProductList.tsx
'use client';

import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import Link from 'next/link';

interface ProductListProps {
    refreshTrigger: number;
}

export default function ProductList({ refreshTrigger }: ProductListProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product`);
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            } else {
                console.error('API hatası:', response.status);
            }
        } catch (error) {
            console.error('Ürünler yüklenirken hata:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-8">Yükleniyor...</div>;

    return (
        <div>
            <div className='flex flex-row justify-between'>
                <h2 className="text-3xl font-bold mb-4">Ürün Listesi</h2>

                <Link
                    href="/add-product"
                    className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                    ← Ürün Eklemeye Dön
                </Link>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">


                {products.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Henüz ürün bulunmuyor</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <Link href={`/products/${product.id}`}>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                                        {product.name}
                                    </h3>
                                </Link>
                                <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-green-600 font-bold text-lg">${product.price}</span>
                                    <span className={`px-3 py-1 rounded-full text-sm ${product.stock > 10 ? 'bg-green-100 text-green-800' :
                                            product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                        Stok: {product.stock}
                                    </span>
                                </div>
                                <div className="mt-4 pt-4 border-t">
                                    <Link
                                        href={`/products/${product.id}`}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                    >
                                        Detayları Gör →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>

    );
}