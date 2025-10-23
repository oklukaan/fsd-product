'use client';

import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';

interface ProductListProps {
    refreshTrigger: number;
}

export default function ProductList({ refreshTrigger }: ProductListProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const { token } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const headers: HeadersInit = {
                'Content-Type': 'application/json',
            };

            // Token varsa Authorization header'ını ekle
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
                headers: headers,
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setError('Ürünleri görüntülemek için giriş yapmalısınız');
                } else {
                    setError('Ürünler yüklenirken bir hata oluştu');
                }
                return;
            }

            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Ürünler yüklenirken hata:', error);
            setError('Bağlantı hatası oluştu');
        } finally {
            setLoading(false);
        }
    };


    if (loading) return <div className="text-center py-8">Yükleniyor...</div>;

    if (error) {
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
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                    <button 
                        onClick={fetchProducts}
                        className="ml-4 bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                        Tekrar Dene
                    </button>
                </div>
            </div>
        );
    }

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

                {!token && (
                    <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
                        🔒 Sadece görüntüleme modundasınız. Düzenleme yapmak için giriş yapın.
                    </div>
                )}

                {products.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Henüz ürün bulunmuyor</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border relative border-gray-100">
                              
                                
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