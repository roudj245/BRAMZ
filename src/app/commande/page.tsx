"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import { WILAYAS } from "@/lib/wilayas";
import { calculateBestOffer } from "@/lib/offers";
import { formatPrice } from "@/lib/utils";

interface Product { id: string; name: string; price: number; images: string[]; sizes: { size: string; stock: number; isActive: boolean | null }[]; }
interface Offer   { id: string; label: string; type: string; minQuantity: number; discountRate: number; isActive: boolean | null; expiresAt: Date | null; }

function OrderForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { addToast } = useToast();

  const productId = params.get("productId") || "";
  const size      = params.get("size") || "";
  const qty       = parseInt(params.get("qty") || "1", 10);

  const [product, setProduct] = useState<Product | null>(null);
  const [offers,  setOffers]  = useState<Offer[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "", phone2: "",
    wilaya: "", commune: "", address: "", notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!productId) return;
    fetch(`/api/produits/${productId}`).then((r) => r.json()).then(setProduct);
    fetch("/api/offers").then((r) => r.json()).then(setOffers);
  }, [productId]);

  const unitPrice  = product?.price ?? 0;
  const subtotal   = unitPrice * qty;
  const offerResult = product
    ? calculateBestOffer([{ productId, quantity: qty, unitPrice }], offers)
    : null;
  const discount   = offerResult?.savings ?? 0;
  const total      = subtotal - discount;

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Prénom requis";
    if (!form.lastName.trim())  e.lastName  = "Nom requis";
    if (!/^(05|06|07)\d{8}$/.test(form.phone)) e.phone = "Numéro invalide (ex: 0551234567)";
    if (!form.wilaya)  e.wilaya  = "Wilaya requise";
    if (!form.commune.trim()) e.commune = "Commune requise";
    if (!form.address.trim() || form.address.length < 5) e.address = "Adresse requise";
    setErrors(e);
    return !Object.keys(e).length;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !product) return;
    setLoading(true);
    try {
      const res = await fetch("/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: [{ productId, size, quantity: qty }],
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.orderId) {
        router.push(`/confirmation/${data.orderId}`);
        return;
      }
      // Map server-side field errors back onto the form
      if (data?.error?.fieldErrors) {
        const fe = data.error.fieldErrors as Record<string, string[]>;
        setErrors((prev) => ({
          ...prev,
          ...Object.fromEntries(
            Object.entries(fe).map(([k, v]) => [k, v[0] ?? ""])
          ),
        }));
        addToast("Veuillez corriger les erreurs dans le formulaire.", "error");
      } else {
        const msg = typeof data?.error === "string"
          ? data.error
          : "Erreur lors de la commande. Réessayez.";
        addToast(msg, "error");
      }
    } catch {
      addToast("Erreur réseau. Vérifiez votre connexion.", "error");
    } finally {
      setLoading(false);
    }
  }

  if (!productId) return (
    <div className="min-h-[60vh] flex items-center justify-center text-[#555] font-display uppercase tracking-widest text-sm">
      Aucun produit sélectionné
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#555] hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest mb-6"
      >
        <ArrowLeft size={14} /> Retour
      </button>
      <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl mb-6">
        Commander
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Order recap */}
        <section className="border border-[#222] p-4 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555]">Récapitulatif</h2>
          {product && (
            <div className="flex items-center gap-4 pb-4 border-b border-[#111]">
              <div className="relative w-16 h-20 bg-[#0A0A0A] flex-shrink-0 border border-[#111]">
                <Image src={product.images[0] || "/placeholder.png"} alt={product.name} fill className="object-contain p-2" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm">{product.name}</p>
                <p className="text-[#555] text-xs mt-0.5">Taille {size} · Qté {qty}</p>
              </div>
              <span className="font-display font-bold text-white whitespace-nowrap">{formatPrice(unitPrice * qty)}</span>
            </div>
          )}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#AAA]">
              <span>Sous-total</span><span>{formatPrice(subtotal)}</span>
            </div>
            {offerResult && (
              <div className="flex justify-between text-[#33CC66]">
                <span>{offerResult.label}</span><span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-white font-display font-bold text-base pt-2 border-t border-[#111]">
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
          </div>
        </section>

        {/* Customer info */}
        <section className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555] border-b border-[#111] pb-3">
            Informations de livraison
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Prénom *" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
            <Input label="Nom *"    value={form.lastName}  onChange={(e) => set("lastName",  e.target.value)} error={errors.lastName} />
            <Input label="Téléphone principal *"    type="tel" value={form.phone}  onChange={(e) => set("phone",  e.target.value)} error={errors.phone} placeholder="0551234567" />
            <Input label="Téléphone secondaire" type="tel" value={form.phone2} onChange={(e) => set("phone2", e.target.value)} placeholder="Optionnel" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-[#AAA]">Wilaya *</label>
              <div className="relative">
                <select
                  value={form.wilaya}
                  onChange={(e) => set("wilaya", e.target.value)}
                  className="bg-[#111] border border-[#222] focus:border-white text-white text-base px-4 h-12 w-full appearance-none focus:outline-none transition-colors pr-8"
                >
                  <option value="" className="bg-black text-[#555]">Choisir…</option>
                  {WILAYAS.map((w) => <option key={w} value={w} className="bg-black">{w}</option>)}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#AAA]">▾</span>
              </div>
              {errors.wilaya && <span className="text-xs text-[#FF4444]">{errors.wilaya}</span>}
            </div>
            <Input label="Commune *" value={form.commune} onChange={(e) => set("commune", e.target.value)} error={errors.commune} />
          </div>
          <Input label="Adresse complète *" value={form.address} onChange={(e) => set("address", e.target.value)} error={errors.address} placeholder="Rue, numéro, résidence…" />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#AAA]">Notes / instructions</label>
            <textarea
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              rows={3}
              placeholder="Optionnel"
              className="bg-[#111] border border-[#222] focus:border-white text-white text-base px-4 py-3 w-full resize-none focus:outline-none transition-colors placeholder:text-[#555]"
            />
          </div>
        </section>

        {/* Submit */}
        <section className="space-y-3">
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            Confirmer ma commande
          </Button>
          <p className="text-center text-[#555] text-xs">Paiement à la livraison (Cash on Delivery)</p>
          <p className="text-center text-[#555] text-xs">Livraison sous 3–7 jours selon votre wilaya</p>
        </section>
      </form>
    </div>
  );
}

export default function CommandePage() {
  return (
    <ToastProvider>
      <Navbar />
      <main className="min-h-screen bg-black">
        <Suspense fallback={
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-white border-t-transparent animate-spin" />
          </div>
        }>
          <OrderForm />
        </Suspense>
      </main>
      <Footer />
    </ToastProvider>
  );
}
