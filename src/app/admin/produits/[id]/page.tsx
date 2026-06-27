import { db } from "@/lib/db";
import { products, productSizes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ToastProvider } from "@/components/ui/Toast";
import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  if (!product) notFound();

  const sizes = await db.select().from(productSizes).where(eq(productSizes.productId, id));

  const initial = {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    category: product.category,
    color: product.color,
    images: JSON.parse(product.images) as string[],
    isActive: product.isActive ?? true,
    sizes: sizes.map((s) => ({ size: s.size, stock: s.stock, isActive: s.isActive ?? true })),
  };

  return (
    <ToastProvider>
      <div className="p-6 space-y-4">
        <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">
          Modifier — {product.name}
        </h1>
        <ProductForm initial={initial} />
      </div>
    </ToastProvider>
  );
}
