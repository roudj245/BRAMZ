"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, ToggleLeft, ToggleRight, Globe, Package } from "lucide-react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

interface Offer {
  id: string;
  label: string;
  minQuantity: number;
  discountRate: number;
  isActive: boolean | null;
  expiresAt: string | null;
  productId: string | null;
}
interface Product { id: string; name: string; }

const EMPTY = { label: "", minQuantity: "2", discountRate: "10", expiresAt: "", productId: "" };

export default function OffresAdminPage() {
  const [offers,   setOffers]   = useState<Offer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [form,     setForm]     = useState(EMPTY);
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const [offersRes, productsRes] = await Promise.all([
      fetch("/api/offers/all"),
      fetch("/api/produits/all"),
    ]);
    setOffers(await offersRes.json());
    const prods = await productsRes.json();
    setProducts(prods);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.label || !form.minQuantity || !form.discountRate) {
      setError("Label, quantité et réduction sont requis");
      return;
    }
    setSaving(true);
    const res = await fetch("/api/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, productId: form.productId || null }),
    });
    setSaving(false);
    if (res.ok) { setForm(EMPTY); await load(); }
    else setError("Erreur lors de la création");
  }

  async function toggleActive(offer: Offer) {
    await fetch(`/api/offers/${offer.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !offer.isActive }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/offers/${id}`, { method: "DELETE" });
    setDeleteId(null);
    await load();
  }

  function productName(id: string | null) {
    if (!id) return null;
    return products.find((p) => p.id === id)?.name ?? id;
  }

  return (
    <>
    <ConfirmDialog
      open={!!deleteId}
      message="Cette offre sera supprimée définitivement."
      onConfirm={() => deleteId && handleDelete(deleteId)}
      onCancel={() => setDeleteId(null)}
    />
    <div className="p-6 space-y-6 max-w-3xl">
      <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">
        Offres promotionnelles
      </h1>

      {/* Create form */}
      <section className="border border-[#222] p-5 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555] flex items-center gap-1.5">
          <Plus size={12} /> Nouvelle offre
        </h2>

        <form onSubmit={handleCreate} className="space-y-3">
          {/* Scope selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
              Portée de l'offre
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, productId: "" }))}
                className={`flex-1 flex items-center justify-center gap-2 h-10 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  !form.productId
                    ? "bg-white text-black border-white"
                    : "border-[#222] text-[#555] hover:border-white hover:text-white"
                }`}
              >
                <Globe size={13} /> Tous les produits
              </button>
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, productId: products[0]?.id || "" }))}
                className={`flex-1 flex items-center justify-center gap-2 h-10 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  form.productId
                    ? "bg-white text-black border-white"
                    : "border-[#222] text-[#555] hover:border-white hover:text-white"
                }`}
              >
                <Package size={13} /> Produit spécifique
              </button>
            </div>
          </div>

          {/* Product selector (only if scope = specific) */}
          {form.productId !== "" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
                Produit *
              </label>
              <select
                value={form.productId}
                onChange={(e) => setForm((f) => ({ ...f, productId: e.target.value }))}
                className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-10 px-3 focus:outline-none transition-colors"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
                Label *
              </label>
              <input
                type="text"
                value={form.label}
                onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                placeholder={form.productId ? "Ex : 2 T-shirts +213 achetés" : "Ex : Achetez 2 articles ou plus"}
                className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-10 px-3 focus:outline-none transition-colors placeholder:text-[#444]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
                Quantité minimum *
              </label>
              <input
                type="number" min={1} value={form.minQuantity}
                onChange={(e) => setForm((f) => ({ ...f, minQuantity: e.target.value }))}
                className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-10 px-3 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
                Réduction (%) *
              </label>
              <input
                type="number" min={1} max={100} step={0.5} value={form.discountRate}
                onChange={(e) => setForm((f) => ({ ...f, discountRate: e.target.value }))}
                className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-10 px-3 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">
                Expire le (optionnel)
              </label>
              <input
                type="date" value={form.expiresAt}
                onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
                className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-10 px-3 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {error && <p className="text-[#FF4444] text-xs">{error}</p>}

          <button
            type="submit" disabled={saving}
            className="h-10 px-6 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#DDD] transition-colors disabled:opacity-50"
          >
            {saving ? "Création…" : "Créer l'offre"}
          </button>
        </form>
      </section>

      {/* List */}
      <section className="border border-[#222] divide-y divide-[#111]">
        <div className="px-4 py-2.5 grid grid-cols-[1fr_70px_80px_90px_36px] gap-3 text-[10px] font-semibold uppercase tracking-widest text-[#555]">
          <span>Label</span><span>Qté min</span><span>Réduction</span><span>Statut</span><span />
        </div>

        {loading && (
          <div className="px-4 py-8 text-center text-[#555] text-sm">Chargement…</div>
        )}
        {!loading && offers.length === 0 && (
          <div className="px-4 py-8 text-center text-[#555] text-sm">Aucune offre créée.</div>
        )}

        {offers.map((offer) => (
          <div key={offer.id} className="px-4 py-3 grid grid-cols-[1fr_70px_80px_90px_36px] gap-3 items-center">
            <div className="min-w-0">
              <p className="text-white text-sm truncate">{offer.label}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                {offer.productId ? (
                  <span className="flex items-center gap-1 text-[10px] text-[#AAA]">
                    <Package size={10} /> {productName(offer.productId)}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] text-[#555]">
                    <Globe size={10} /> Tous produits
                  </span>
                )}
                {offer.expiresAt && (
                  <span className="text-[10px] text-[#555]">
                    · exp. {new Date(offer.expiresAt).toLocaleDateString("fr-DZ")}
                  </span>
                )}
              </div>
            </div>
            <span className="text-[#AAA] text-sm">{offer.minQuantity} art.</span>
            <span className="text-white font-display font-semibold text-sm">
              -{Math.round(offer.discountRate * 100)}%
            </span>
            <button
              onClick={() => toggleActive(offer)}
              className={`flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                offer.isActive ? "text-[#33CC66]" : "text-[#555] hover:text-white"
              }`}
            >
              {offer.isActive ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
              {offer.isActive ? "Active" : "Inactive"}
            </button>
            <button
              onClick={() => setDeleteId(offer.id)}
              className="text-[#555] hover:text-[#FF4444] transition-colors flex justify-center"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </section>
    </div>
    </>
  );
}
