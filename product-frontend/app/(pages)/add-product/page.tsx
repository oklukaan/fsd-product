// app/add-product/page.tsx

import AddProductForm from '../../components/AddProductForm';
import AuthGuard from '../../components/AuthGuard';

export default function AddProductPage() {
  return (
    <AuthGuard requireAuth={true} redirectTo="/login">
      <div className="min-h-screen bg-gray-100 pt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <AddProductForm />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}