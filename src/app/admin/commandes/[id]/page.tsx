"use client";

import { useEffect, useState, use } from "react";
import { formatPrice, formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { ArrowLeft, Phone } from "lucide-react";
import Link from "next/link";

interface OrderItem { id: string; productName: string; size: string; quantity: number; unitPrice: number; totalPrice: number; imageUrl: string | null; }
interface Order {
  id: string; status: string; firstName: string; lastName: string;
  phone: string; phone2: string | null; wilaya: string; commune: string;
  address: string; notes: string | null; subtotal: number;
  discountAmount: number | null; total: number; offerApplied: string | null;
  createdAt: string; updatedAt: string; items: OrderItem[];
}

const STATUS_FLOW = [
  { key: "pending",   label: "En attente" },
  { key: "confirmed", label: "Confirmée" },
  { key: "shipped",   label: "Expédiée" },
  { key: "delivered", label: "Livrée" },
];

const STATUS_COLORS: Record<string, string> = {
  pending:   "text-[#FFAA00] border-[#FFAA00]",
  confirmed: "text-[#AAA] border-[#555]",
  shipped:   "text-white border-white",
  delivered: "text-[#33CC66] border-[#33CC66]",
  cancelled: "text-[#FF4444] border-[#FF4444]",
};

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order,   setOrder]   = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);

  async function load() {
    const res = await fetch(`/api/commandes/${id}`);
    const data = await res.json();
    setOrder(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, [id]);

  async function changeStatus(status: string) {
    setSaving(true);
    await fetch(`/api/commandes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
    setSaving(false);
  }

  if (loading) return <div className="p-8 flex justify-center"><div className="w-8 h-8 border-2 border-white border-t-transparent animate-spin" /></div>;
  if (!order)  return <div className="p-8 text-[#555] text-sm">Commande introuvable</div>;

  return (
    <div className="p-6 space-y-5 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/commandes" className="text-[#555] hover:text-white transition-colors"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-xl">{order.id}</h1>
          <p className="text-[#555] text-xs mt-0.5">{formatDate(order.createdAt)}</p>
        </div>
        <span className={`ml-auto text-xs font-semibold uppercase border px-3 py-1.5 ${STATUS_COLORS[order.status] || "text-[#555] border-[#333]"}`}>
          {order.status}
        </span>
      </div>

      {/* Status change */}
      {order.status !== "cancelled" && (
        <section className="border border-[#222] p-5 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555]">Changer le statut</h2>
          <div className="flex flex-wrap gap-2">
            {STATUS_FLOW.map((s) => (
              <button
                key={s.key}
                disabled={order.status === s.key || saving}
                onClick={() => changeStatus(s.key)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                  order.status === s.key ? "bg-white text-black border-white" : "border-[#333] text-[#555] hover:border-white hover:text-white"
                }`}
              >
                {s.label}
              </button>
            ))}
            <button
              disabled={order.status === "cancelled" || saving}
              onClick={() => changeStatus("cancelled")}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-[#FF4444]/40 text-[#FF4444] hover:bg-[#FF4444] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Annuler
            </button>
          </div>
        </section>
      )}

      {/* Customer */}
      <section className="border border-[#222] p-5 space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555]">Client</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div><span className="text-[#555]">Nom : </span><span className="text-white">{order.firstName} {order.lastName}</span></div>
          <div>
            <span className="text-[#555]">Tél : </span>
            <a href={`tel:${order.phone}`} className="text-white hover:text-[#AAA] inline-flex items-center gap-1">
              <Phone size={12} />{order.phone}
            </a>
            {order.phone2 && <span className="text-[#555] ml-2">/ {order.phone2}</span>}
          </div>
          <div className="sm:col-span-2">
            <span className="text-[#555]">Adresse : </span>
            <span className="text-white">{order.address}, {order.commune}, {order.wilaya}</span>
          </div>
          {order.notes && (
            <div className="sm:col-span-2">
              <span className="text-[#555]">Notes : </span><span className="text-[#AAA]">{order.notes}</span>
            </div>
          )}
        </div>
      </section>

      {/* Items */}
      <section className="border border-[#222] divide-y divide-[#111]">
        <div className="px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#555]">Articles</div>
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm">{item.productName}</p>
              <p className="text-[#555] text-xs">Taille {item.size} · Qté {item.quantity} · {formatPrice(item.unitPrice)} / unité</p>
            </div>
            <span className="text-white font-display font-semibold text-sm">{formatPrice(item.totalPrice)}</span>
          </div>
        ))}
        <div className="px-4 py-3 space-y-1.5">
          <div className="flex justify-between text-sm text-[#AAA]"><span>Sous-total</span><span>{formatPrice(order.subtotal)}</span></div>
          {order.offerApplied && (
            <div className="flex justify-between text-sm text-[#33CC66]">
              <span>{order.offerApplied}</span><span>−{formatPrice(order.discountAmount ?? 0)}</span>
            </div>
          )}
          <div className="flex justify-between font-display font-bold text-white pt-2 border-t border-[#111]">
            <span>Total</span><span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
