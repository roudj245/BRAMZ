"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice, formatDate } from "@/lib/utils";

type Status = "all" | "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
interface Order { id: string; firstName: string; lastName: string; wilaya: string; phone: string; total: number; status: string; createdAt: string; }

const STATUS_LABELS: Record<string, string> = {
  pending:   "En attente",
  confirmed: "Confirmée",
  shipped:   "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};

const STATUS_COLORS: Record<string, string> = {
  pending:   "text-[#FFAA00]",
  confirmed: "text-[#AAA]",
  shipped:   "text-white",
  delivered: "text-[#33CC66]",
  cancelled: "text-[#FF4444]",
};

export default function AdminOrdersPage() {
  const [orders,  setOrders]  = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState<Status>("all");
  const [search,  setSearch]  = useState("");

  useEffect(() => {
    fetch("/api/commandes")
      .then((r) => r.json())
      .then((data) => { setOrders(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = orders
    .filter((o) => filter === "all" || o.status === filter)
    .filter((o) => {
      const q = search.toLowerCase();
      return !q || o.id.toLowerCase().includes(q) || `${o.firstName} ${o.lastName}`.toLowerCase().includes(q);
    });

  return (
    <div className="p-6 space-y-4">
      <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">Commandes</h1>

      {/* Filters + search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher # ou nom client…"
          className="bg-[#111] border border-[#222] focus:border-white text-white text-sm px-4 h-10 focus:outline-none w-full sm:w-72 placeholder:text-[#555]"
        />
        <div className="flex items-center gap-1 overflow-x-auto">
          {(["all","pending","confirmed","shipped","delivered","cancelled"] as Status[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${filter === f ? "bg-white text-black" : "text-[#555] hover:text-white"}`}
            >
              {f === "all" ? "Toutes" : STATUS_LABELS[f]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 bg-[#0A0A0A] animate-pulse" />)}</div>
      ) : (
        <div className="border border-[#222] divide-y divide-[#111]">
          <div className="grid grid-cols-6 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#555]">
            <span>Commande</span><span>Client</span><span className="hidden sm:block">Wilaya</span><span className="hidden md:block">Date</span><span>Total</span><span>Statut</span>
          </div>
          {filtered.map((o) => (
            <Link key={o.id} href={`/admin/commandes/${o.id}`} className="grid grid-cols-6 items-center px-4 py-3 hover:bg-[#0A0A0A] transition-colors gap-2">
              <span className="text-white text-xs font-mono truncate">{o.id}</span>
              <span className="text-[#AAA] text-xs truncate">{o.firstName} {o.lastName}</span>
              <span className="text-[#555] text-xs hidden sm:block truncate">{o.wilaya.split(" - ")[1] || o.wilaya}</span>
              <span className="text-[#555] text-xs hidden md:block">{formatDate(o.createdAt)}</span>
              <span className="text-white text-xs font-semibold">{formatPrice(o.total)}</span>
              <span className={`text-xs font-semibold uppercase ${STATUS_COLORS[o.status] || "text-[#555]"}`}>
                {STATUS_LABELS[o.status] || o.status}
              </span>
            </Link>
          ))}
          {!filtered.length && (
            <div className="py-12 text-center text-[#555] text-sm uppercase tracking-widest">Aucune commande</div>
          )}
        </div>
      )}
    </div>
  );
}
