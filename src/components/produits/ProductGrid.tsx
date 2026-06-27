import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string[];
  category: string;
  color: string;
  createdAt: string | Date;
  sizes?: { size: string; stock: number; isActive: boolean | null }[];
}

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export default function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="col-span-full py-20 text-center text-[#555] font-display uppercase tracking-widest text-sm">
        {emptyMessage || "Collection complète en cours de mise à jour"}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111]">
      {products.map((p) => (
        <div key={p.id} className="bg-black">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
