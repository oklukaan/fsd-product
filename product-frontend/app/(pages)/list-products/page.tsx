import ProductList from "@/app/components/ProductList";

export default function ListProductPage() {
    return (
        <div className="min-h-screen bg-gray-100 pt-16">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <ProductList refreshTrigger={2} />
                </div>
            </div>
        </div>
    );
}