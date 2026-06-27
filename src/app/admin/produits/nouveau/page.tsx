import { ToastProvider } from "@/components/ui/Toast";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <ToastProvider>
      <div className="p-6 space-y-4">
        <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">
          Nouveau produit
        </h1>
        <ProductForm />
      </div>
    </ToastProvider>
  );
}
