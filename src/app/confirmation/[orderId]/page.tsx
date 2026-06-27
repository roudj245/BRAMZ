"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

interface OrderItem { id: string; productName: string; size: string; quantity: number; unitPrice: number; totalPrice: number; }
interface Order {
  id: string; status: string; firstName: string; lastName: string;
  wilaya: string; total: number; subtotal: number; discountAmount: number;
  offerApplied: string | null; items: OrderItem[];
}

export default function ConfirmationPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/commandes/${orderId}`)
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { setOrder(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [orderId]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black flex items-center justify-center px-4 py-20">
        {loading ? (
          <div className="w-8 h-8 border-2 border-white border-t-transparent animate-spin" />
        ) : !order ? (
          <div className="text-[#555] font-display uppercase tracking-widest text-sm">Commande introuvable</div>
        ) : (
          <div className="w-full max-w-lg text-center space-y-8">
            {/* Animated checkmark */}
            <div className="flex justify-center">
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                <circle cx="36" cy="36" r="34" stroke="#333" strokeWidth="2" />
                <path
                  d="M20 36l12 12 20-22"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  strokeDasharray="60"
                  strokeDashoffset="60"
                  style={{ animation: "drawCheck 0.6s ease forwards 0.2s" }}
                />
                <style>{`@keyframes drawCheck { to { stroke-dashoffset: 0; } }`}</style>
              </svg>
            </div>

            <div className="space-y-2">
              <h1 className="font-display font-bold text-white uppercase tracking-widest text-2xl">
                Commande confirmée
              </h1>
              <code className="block bg-[#111] border border-[#222] text-white font-mono text-sm px-4 py-3 tracking-widest">
                #{order.id}
              </code>
            </div>

            {/* Items recap */}
            <div className="text-left border border-[#222] divide-y divide-[#111]">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-white text-sm font-semibold">{item.productName}</p>
                    <p className="text-[#555] text-xs mt-0.5">Taille {item.size} · Qté {item.quantity}</p>
                  </div>
                  <span className="text-white text-sm font-display font-semibold">{formatPrice(item.totalPrice)}</span>
                </div>
              ))}
              {order.offerApplied && (
                <div className="flex justify-between px-4 py-3 text-sm text-[#33CC66]">
                  <span>{order.offerApplied}</span>
                  <span>−{formatPrice(order.discountAmount ?? 0)}</span>
                </div>
              )}
              <div className="flex justify-between px-4 py-3 font-display font-bold text-white">
                <span>Total</span><span>{formatPrice(order.total)}</span>
              </div>
            </div>

            <p className="text-[#AAA] text-sm">
              Vous serez contacté(e) dans les 24h pour la confirmation de livraison.<br />
              <span className="text-[#555] text-xs">Wilaya : {order.wilaya}</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center h-14 px-8 text-sm font-semibold uppercase tracking-widest border border-white text-white hover:bg-white hover:text-black transition-all duration-200"
              >
                Retour à l&apos;accueil
              </Link>
              <Link
                href="/boutique"
                className="flex-1 inline-flex items-center justify-center h-14 px-8 text-sm font-semibold uppercase tracking-widest bg-white text-black border border-white hover:bg-black hover:text-white transition-all duration-200"
              >
                Voir la collection
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
