import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">Ürün Yönet</h1>
                    <nav className="flex gap-6">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                            Anasayfa
                        </Link>
                        <Link href="/list-products" className="text-gray-600 hover:text-blue-600 transition-colors">
                            Ürünler
                        </Link>
                        <Link href="/add-product" className="text-gray-600 hover:text-blue-600 transition-colors">
                            Ürün Ekle
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}