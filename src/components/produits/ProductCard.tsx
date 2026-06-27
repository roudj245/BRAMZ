"use client";

import Image from "next/image";
import Link from "next/link";
import { isNewProduct } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

interface Size { size: string; stock: number; isActive: boolean | null; }
interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string[];
  category: string;
  color: string;
  createdAt: string | Date;
  sizes?: Size[];
}

export default function ProductCard({ product }: { product: Product }) {
  const totalStock = product.sizes?.reduce((s, z) => s + z.stock, 0) ?? 0;
  const isNew      = isNewProduct(product.createdAt);
  const isOut      = totalStock === 0;
  const availSizes = product.sizes?.filter((s) => s.stock > 0).map((s) => s.size) ?? [];
  const mainImage  = product.images[0] || "/placeholder.png";

  return (
    <Link href={`/produit/${product.slug}`} className="group block">
      <article className="bg-black border border-[#222] group-hover:border-[#444] transition-colors duration-300">
        {/* Image */}
        <div className="relative aspect-[3/4] p-6 bg-black overflow-hidden"
          style={{ boxShadow: "0 0 60px rgba(255,255,255,0.04) inset" }}>
          <Image
            src={mainImage}
            alt={product.name}
            fill
            className="object-contain transition-transform duration-400 group-hover:scale-[1.03]"
            style={{ filter: "drop-shadow(0 8px 40px rgba(255,255,255,0.05))" }}
          />
          {isNew && !isOut && (
            <span className="absolute top-3 right-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-2 py-0.5">
              Nouveau
            </span>
          )}
          {isOut && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#555]">Rupture de stock</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 border-t border-[#222] space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-white text-sm leading-tight tracking-tight">
                {product.name}
              </h3>
              <p className="text-[#555] text-xs uppercase tracking-wider mt-0.5">{product.category}</p>
            </div>
            <span className="font-display font-bold text-white text-sm whitespace-nowrap">
              {formatPrice(product.price)}
            </span>
          </div>

          {availSizes.length > 0 && (
            <p className="text-xs text-[#555]">
              Tailles : {availSizes.join(" · ")}
            </p>
          )}

          <div className="pt-1">
            <span className="block w-full border border-white text-white text-center text-xs font-semibold uppercase tracking-widest py-3 group-hover:bg-white group-hover:text-black transition-all duration-200">
              Voir le produit
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
