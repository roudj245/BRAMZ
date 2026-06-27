import Link from "next/link";
import ProductCard from "@/components/produits/ProductCard";

interface Product {
  id: string; name: string; slug: string; price: number;
  images: string[]; category: string; color: string; createdAt: string | Date;
  sizes?: { size: string; stock: number; isActive: boolean | null }[];
}

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="bg-black py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-xl sm:text-2xl md:text-3xl">
              Collection
            </h2>
            <p className="text-[#555] text-xs mt-0.5">{products.length} pièces</p>
          </div>
          <Link href="/boutique" className="text-[11px] font-semibold uppercase tracking-widest text-[#AAA] hover:text-white transition-colors whitespace-nowrap">
            Voir tout →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111]">
          {products.map((p) => (
            <div key={p.id} className="bg-black">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
