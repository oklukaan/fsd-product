'use client';

import { useState, useEffect } from 'react';
import { Product } from '../../../types/product';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Head from 'next/head';
import Image from 'next/image';
import { useCart } from '../../../hooks/useCart';
import Toast from '../../../components/Toast';

export default function ProductDetailPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  const params = useParams();
  const productId = params.id;
  const { addItemToCart } = useCart();

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleAddToCart = () => {
    if (!product) return;

    try {
      addItemToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        stock: product.stock,
        image: product.imageUrl
      });

      showToast(`${product.name} sepete eklendi! 🛒`, 'success');
    } catch (error) {
      showToast('Ürün sepete eklenirken hata oluştu', 'error');
    }
  };

  const handleAddToFavorites = () => {
    showToast('Ürün favorilere eklendi! ❤️', 'success');
  };

  const metaTitle = product ? `${product.name} - Ürün Detayı` : 'Ürün Yükleniyor';
  const metaDescription = product ? product.description : 'Ürün detay sayfası';
  const productImage = product?.imageUrl || `https://picsum.photos/800/600?random=${product?.id}`;

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`);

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
      <>
        <Head>
          <title>Ürün Yükleniyor - Ürün Yönetim</title>
          <meta name="description" content="Ürün detayları yükleniyor" />
        </Head>
        <div className="min-h-screen bg-gray-100">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Ürün yükleniyor...</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Head>
          <title>Ürün Bulunamadı - Ürün Yönetim</title>
          <meta name="description" content="İstenilen ürün bulunamadı" />
        </Head>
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
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={productImage} />
        <meta property="og:type" content="product" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={productImage} />
      </Head>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
        duration={3000}
      />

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
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                {/* Product Image */}
                <div className="relative">
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-200">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                        loading='lazy'
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <Image
                        src={`https://picsum.photos/800/600?random=${product.id}`}
                        alt={product.name}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover"
                        placeholder="blur"
                        loading='lazy'
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
                      />
                    )}
                  </div>

                  {/* Thumbnail Gallery */}
                  <div className="flex gap-2 mt-4">
                    {[1, 2, 3].map((thumb) => (
                      <div key={thumb} className="w-20 h-20 rounded border-2 border-gray-300 overflow-hidden">
                        <Image
                          src={product.imageUrl || `https://picsum.photos/200/200?random=${product.id}${thumb}`}
                          alt={`${product.name} - Görsel ${thumb}`}
                          width={80}
                          height={80}
                          loading='lazy'
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                        <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${product.stock > 10 ? 'bg-green-100 text-green-800' :
                        product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {product.stock > 0 ? `${product.stock} adet stokta` : 'Stokta yok'}
                      </span>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between items-center py-3 border-b">
                        <span className="text-gray-600 text-lg">Fiyat</span>
                        <span className="text-3xl font-bold text-green-600">${product.price}</span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Stok Durumu</span>
                        <span className="font-semibold">{product.stock} adet</span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Ürün ID</span>
                        <span className="font-mono text-gray-500">#{product.id}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6 border-t">
                    <button
                      onClick={handleAddToCart}
                      disabled={product.stock === 0}
                      className="cursor-pointer flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {product.stock === 0 ? 'Stokta Yok' : 'Sepete Ekle'}

                    </button>
                    <button
                      onClick={handleAddToFavorites}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-6 rounded-lg font-semibold transition-colors"
                    >
                      Favorilere Ekle
                    </button>
                  </div>
                </div>
              </div>

              {/* Additional Info Section */}
              <div className="border-t">
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Ürün Detayları</h3>
                  <div className="prose max-w-none">
                    <p className="text-gray-600 leading-relaxed">
                      {product.description || 'Bu ürün için detaylı açıklama bulunmuyor.'}
                    </p>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">📦</span>
                        <div>
                          <p className="font-semibold">Ücretsiz Kargo</p>
                          <p className="text-sm text-gray-600">3-5 iş günü içinde teslim</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg">↩️</span>
                        <div>
                          <p className="font-semibold">Kolay İade</p>
                          <p className="text-sm text-gray-600">30 gün içinde iade imkanı</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}