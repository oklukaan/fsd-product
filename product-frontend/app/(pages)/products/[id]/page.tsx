// app/products/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Product } from '../../../types/product';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ProductDetailPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const params = useParams();
  const productId = params.id;

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product/${productId}`);
      
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      } else if (response.status === 404) {
        setError('Ürün bulunamadı');
      } else {
        setError('Ürün yüklenirken hata oluştu');
      }
    } catch (error) {
      setError('API bağlantı hatası');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Ürün yükleniyor...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Ürün bulunamadı</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link 
              href="/list-products"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              ← Tüm Ürünlere Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            href="/list-products"
            className="text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
          >
            ← Tüm Ürünler
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">{product.name}</span>
        </div>

        {/* Product Detail Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                  <p className="text-gray-600 text-lg">{product.description}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  product.stock > 10 ? 'bg-green-100 text-green-800' : 
                  product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.stock > 0 ? `${product.stock} adet stokta` : 'Stokta yok'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Ürün Bilgileri</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Fiyat</span>
                      <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Stok Durumu</span>
                      <span className="font-semibold">{product.stock} adet</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Ürün ID</span>
                      <span className="font-mono text-gray-500">#{product.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Detaylı Açıklama</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || 'Bu ürün için detaylı açıklama bulunmuyor.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}