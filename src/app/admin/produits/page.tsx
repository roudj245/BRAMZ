"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

interface Size { size: string; stock: number; }
interface Product { id: string; name: string; slug: string; price: number; images: string[]; category: string; color: string; isActive: boolean | null; sizes: Size[]; }

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState<"all" | "active" | "inactive">("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/produits/all");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function toggleActive(id: string, current: boolean | null) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    const { sizes, ...rest } = product;
    await fetch(`/api/produits/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...rest,
        isActive: !current,
        sizes: sizes.map((s) => ({ ...s, isActive: s.stock > 0 })),
      }),
    });
    load();
  }

  async function deleteProduct(id: string) {
    await fetch(`/api/produits/${id}`, { method: "DELETE" });
    setDeleteId(null);
    load();
  }

  const filtered = products.filter((p) => {
    if (filter === "active")   return p.isActive;
    if (filter === "inactive") return !p.isActive;
    return true;
  });

  return (
    <>
    <ConfirmDialog
      open={!!deleteId}
      message="Ce produit sera supprimé définitivement."
      onConfirm={() => deleteId && deleteProduct(deleteId)}
      onCancel={() => setDeleteId(null)}
    />
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">Produits</h1>
        <Link href="/admin/produits/nouveau">
          <Button size="sm"><Plus size={14} className="mr-1.5" />Nouveau produit</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-1">
        {(["all", "active", "inactive"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${filter === f ? "bg-white text-black" : "text-[#555] hover:text-white"}`}
          >
            {f === "all" ? "Tous" : f === "active" ? "Actifs" : "Inactifs"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 bg-[#0A0A0A] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="border border-[#222] divide-y divide-[#111]">
          {filtered.map((p) => {
            const totalStock = p.sizes.reduce((s, z) => s + z.stock, 0);
            return (
              <div key={p.id} className="flex items-center gap-4 px-4 py-3 hover:bg-[#0A0A0A] transition-colors">
                <div className="relative w-12 h-14 bg-[#111] flex-shrink-0 border border-[#222]">
                  <Image src={p.images[0] || "/placeholder.png"} alt={p.name} fill className="object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{p.name}</p>
                  <p className="text-[#555] text-xs">{p.category} · {formatPrice(p.price)}</p>
                </div>
                <span className="text-[#555] text-xs hidden sm:block">{totalStock} en stock</span>
                <span className={`text-xs font-semibold uppercase hidden sm:block ${p.isActive ? "text-[#33CC66]" : "text-[#555]"}`}>
                  {p.isActive ? "Actif" : "Inactif"}
                </span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleActive(p.id, p.isActive)}
                    aria-label={p.isActive ? "Désactiver" : "Activer"}
                    className="text-[#555] hover:text-white transition-colors p-1"
                  >
                    {p.isActive ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                  <Link href={`/admin/produits/${p.id}`} aria-label="Modifier" className="text-[#555] hover:text-white transition-colors p-1">
                    <Pencil size={15} />
                  </Link>
                  <button
                    onClick={() => setDeleteId(p.id)}
                    aria-label="Supprimer"
                    className="text-[#555] hover:text-[#FF4444] transition-colors p-1"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
          {!filtered.length && (
            <div className="py-12 text-center text-[#555] text-sm uppercase tracking-widest">Aucun produit</div>
          )}
        </div>
      )}
    </div>
    </>
  );
}
