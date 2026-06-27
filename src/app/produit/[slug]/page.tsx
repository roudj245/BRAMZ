"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { formatPrice, isNewProduct } from "@/lib/utils";
import { Minus, Plus, ZoomIn, ArrowLeft } from "lucide-react";

interface Size { id: string; size: string; stock: number; isActive: boolean | null; }
interface Product { id: string; name: string; slug: string; description: string; price: number; images: string[]; category: string; color: string; createdAt: string; sizes: Size[]; }

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();

  const [product,    setProduct]    = useState<Product | null>(null);
  const [loading,    setLoading]    = useState(true);
  const [activeImg,  setActiveImg]  = useState(0);
  const [size,       setSize]       = useState<string>("");
  const [qty,        setQty]        = useState(1);
  const [zoomed,     setZoomed]     = useState(false);

  useEffect(() => {
    fetch(`/api/produits/slug/${slug}`)
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent animate-spin" />
      </div>
      <Footer />
    </>
  );

  if (!product) return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black flex items-center justify-center text-[#555] font-display uppercase tracking-widest">
        Produit introuvable
      </div>
      <Footer />
    </>
  );

  const totalStock = product.sizes.reduce((s, z) => s + z.stock, 0);
  const selectedSize = product.sizes.find((s) => s.size === size);
  const maxQty = selectedSize?.stock ?? 99;
  const isNew  = isNewProduct(product.createdAt);

  function handleOrder() {
    if (!size) return;
    router.push(`/commande?productId=${product!.id}&size=${size}&qty=${qty}`);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#555] hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <ArrowLeft size={14} /> Retour
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            {/* Image gallery */}
            <div className="space-y-4">
              <div
                className="relative aspect-[3/4] bg-black cursor-zoom-in border border-[#111] group"
                onClick={() => setZoomed(true)}
              >
                <Image
                  src={product.images[activeImg] || "/placeholder.png"}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                />
                <div className="absolute top-3 right-3 text-[#333] group-hover:text-white transition-colors">
                  <ZoomIn size={18} />
                </div>
                {isNew && <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-2 py-0.5">Nouveau</span>}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`relative w-16 h-20 border transition-colors ${activeImg === i ? "border-white" : "border-[#222] hover:border-[#555]"}`}
                      aria-label={`Image ${i + 1}`}
                    >
                      <Image src={img} alt="" fill className="object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product info */}
            <div className="flex flex-col gap-6 lg:pt-4">
              <Badge>{product.category}</Badge>
              <div>
                <h1 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-tight">
                  {product.name}
                </h1>
              </div>

              <div className="border-t border-[#111] pt-4">
                <span className="font-display font-bold text-white text-2xl">{formatPrice(product.price)}</span>
              </div>

              <div className="border-t border-[#111] pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#AAA]">
                  Couleur : <span className="text-white capitalize">{product.color}</span>
                </span>
              </div>

              {/* Size selector */}
              <div className="border-t border-[#111] pt-4 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#AAA]">
                  Taille {!size && <span className="text-[#FF4444]">*</span>}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => {
                    const outOfStock = s.stock === 0;
                    return (
                      <button
                        key={s.id}
                        disabled={outOfStock}
                        onClick={() => { setSize(s.size); setQty(1); }}
                        aria-label={`Taille ${s.size}${outOfStock ? " — épuisée" : ""}`}
                        className={`w-12 h-12 text-sm font-semibold uppercase transition-all duration-150 border ${
                          size === s.size
                            ? "bg-white text-black border-white"
                            : outOfStock
                            ? "text-[#333] border-[#222] line-through cursor-not-allowed"
                            : "text-white border-[#333] hover:border-white"
                        }`}
                      >
                        {s.size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div className="border-t border-[#111] pt-4 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#AAA]">Quantité</span>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Diminuer la quantité"
                    className="w-10 h-10 border border-[#333] text-white hover:border-white transition-colors flex items-center justify-center"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-display font-semibold text-white w-6 text-center">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                    aria-label="Augmenter la quantité"
                    disabled={qty >= maxQty}
                    className="w-10 h-10 border border-[#333] text-white hover:border-white transition-colors flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* CTA */}
              <div className="border-t border-[#111] pt-6">
                {totalStock === 0 ? (
                  <div className="h-14 border border-[#222] flex items-center justify-center text-[#555] text-xs uppercase tracking-widest">
                    Rupture de stock
                  </div>
                ) : (
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={!size}
                    onClick={handleOrder}
                  >
                    {size ? "Commander maintenant" : "Choisissez une taille"}
                  </Button>
                )}
              </div>

              {/* Description */}
              <div className="border-t border-[#111] pt-6">
                <p className="text-[#AAA] text-sm leading-relaxed">{product.description}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Zoom modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setZoomed(false)}
        >
          <div className="relative w-full max-w-2xl aspect-[3/4]">
            <Image
              src={product.images[activeImg] || "/placeholder.png"}
              alt={product.name}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
