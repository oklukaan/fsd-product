'use client';

import { useCart } from '../../hooks/useCart';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { items, totalAmount, totalQuantity, updateItemQuantity, removeItemFromCart, clearCartItems, isEmpty } = useCart();

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-gray-100 pt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-lg shadow-md p-12">
              <div className="text-6xl mb-4">🛒</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">Sepetiniz Boş</h1>
              <p className="text-gray-600 mb-8">Sepetinize henüz ürün eklemediniz.</p>
              <Link
                href="/list-products"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Alışverişe Başla
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Alışveriş Sepeti</h1>
            <button
              onClick={clearCartItems}
              className="text-red-600 hover:text-red-800 font-semibold"
            >
              Sepeti Temizle
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sepet Ürünleri */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-4 p-6 border-b last:border-b-0">
                    {/* Ürün Görseli */}
                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover rounded-lg"
                          loading='lazy'
                        />
                      ) : (
                        <span className="text-gray-400 text-2xl">📦</span>
                      )}
                    </div>

                    {/* Ürün Bilgileri */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-green-600 font-bold text-lg">${item.price}</p>
                      <p className="text-sm text-gray-500">Stok: {item.stock}</p>
                    </div>

                    {/* Miktar Kontrolleri */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateItemQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateItemQuantity(item.productId, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        +
                      </button>
                    </div>

                    {/* Toplam Fiyat ve Sil Butonu */}
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-800 mb-2">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItemFromCart(item.productId)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Kaldır
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sipariş Özeti */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Sipariş Özeti</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Toplam Ürün:</span>
                    <span className="font-semibold">{totalQuantity} adet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ara Toplam:</span>
                    <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kargo:</span>
                    <span className="font-semibold">Ücretsiz</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Toplam:</span>
                      <span className="text-green-600">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold mb-4">
                  Ödemeye Geç
                </button>

                <Link
                  href="/list-products"
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold text-center block"
                >
                  Alışverişe Devam Et
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}