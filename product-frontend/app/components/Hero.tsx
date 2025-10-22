import Link from 'next/link';

export default function Hero() {
    return (
        <>
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-gray-800 mb-6">
                    Ürün Yönetim Sistemi
                </h1>
                <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                    Modern ve kullanışlı ürün yönetim sistemi ile ürünlerinizi kolayca yönetin,
                    listeleyin ve takip edin.
                </p>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <span className="text-2xl">📦</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">Ürün Listeleme</h3>
                        <p className="text-gray-600 mb-6">
                            Tüm ürünlerinizi düzenli bir şekilde listeleyin ve kolayca yönetin.
                        </p>
                        <Link
                            href="/list-products"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Ürünleri Gör
                        </Link>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <span className="text-2xl">➕</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">Ürün Ekleme</h3>
                        <p className="text-gray-600 mb-6">
                            Yeni ürünleri hızlıca ekleyin ve stok bilgilerini güncel tutun.
                        </p>
                        <Link
                            href="/add-product"
                            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Ürün Ekle
                        </Link>
                    </div>


                </div>

            </section>
        </>
    )
}