"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/produits/ProductCard";

type Category = "tous" | "slim-fit" | "regular-fit" | "relaxed-fit" | "oversize";
type Sort     = "nouveautes" | "prix-asc" | "prix-desc";

interface Size { size: string; stock: number; isActive: boolean | null; }
interface Product { id: string; name: string; slug: string; price: number; images: string[]; category: string; color: string; createdAt: string; sizes: Size[]; }

const FILTERS: { label: string; value: Category }[] = [
  { label: "Tous",         value: "tous" },
  { label: "Slim Fit",     value: "slim-fit" },
  { label: "Regular Fit",  value: "regular-fit" },
  { label: "Relaxed Fit",  value: "relaxed-fit" },
  { label: "Oversize",     value: "oversize" },
];

const SORTS: { label: string; value: Sort }[] = [
  { label: "Nouveautés", value: "nouveautes" },
  { label: "Prix ↑",     value: "prix-asc" },
  { label: "Prix ↓",     value: "prix-desc" },
];

export default function BoutiquePage() {
  const [products,  setProducts]  = useState<Product[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [category,  setCategory]  = useState<Category>("tous");
  const [sort,      setSort]      = useState<Sort>("nouveautes");

  useEffect(() => {
    fetch("/api/produits")
      .then((r) => r.json())
      .then((data) => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = products
    .filter((p) => category === "tous" || p.category === category)
    .sort((a, b) => {
      if (sort === "prix-asc")  return a.price - b.price;
      if (sort === "prix-desc") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black">
        {/* Header */}
        <div className="border-b border-[#111] px-4 py-6 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-3xl sm:text-4xl">
              Collection BRAMZ
            </h1>
            <p className="text-[#555] text-sm mt-1">
              {loading ? "…" : `${filtered.length} pièce${filtered.length !== 1 ? "s" : ""}`}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="sticky top-16 z-30 bg-black/95 backdrop-blur-sm border-b border-[#111] px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between py-3 gap-4 overflow-x-auto">
            <div className="flex items-center gap-1 flex-shrink-0">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setCategory(f.value)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                    category === f.value
                      ? "bg-white text-black"
                      : "text-[#555] hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent text-[#555] text-xs uppercase tracking-wider border border-[#222] px-3 py-2 focus:outline-none focus:border-white flex-shrink-0"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value} className="bg-black">{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111]">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-black">
                  <div className="aspect-[3/4] bg-[#0A0A0A] animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-[#111] animate-pulse w-3/4" />
                    <div className="h-3 bg-[#111] animate-pulse w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-[#555] font-display uppercase tracking-widest text-sm">
              Collection complète en cours de mise à jour
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111]">
              {filtered.map((p) => (
                <div key={p.id} className="bg-black">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
