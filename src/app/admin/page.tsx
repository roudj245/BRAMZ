import { db } from "@/lib/db";
import { orders, products } from "@/lib/db/schema";
import { eq, gte, and, sql } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag, Package, Clock, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
  const now        = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart  = new Date(todayStart); weekStart.setDate(weekStart.getDate() - 7);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [[todayRow], [weekRow], [monthRow], [pendingRow], [activeRow]] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(orders).where(gte(orders.createdAt, todayStart)),
    db.select({ count: sql<number>`count(*)` }).from(orders).where(gte(orders.createdAt, weekStart)),
    db.select({ total: sql<number>`coalesce(sum(total),0)` }).from(orders).where(and(gte(orders.createdAt, monthStart), eq(orders.status, "delivered"))),
    db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, "pending")),
    db.select({ count: sql<number>`count(*)` }).from(products).where(eq(products.isActive, true)),
  ]);

  const stats = [
    { label: "Commandes aujourd'hui", value: String(todayRow.count),             icon: ShoppingBag, alert: false },
    { label: "Commandes cette semaine", value: String(weekRow.count),             icon: TrendingUp,  alert: false },
    { label: "CA ce mois (livré)",     value: formatPrice(Number(monthRow.total)), icon: TrendingUp,  alert: false },
    { label: "En attente",             value: String(pendingRow.count),            icon: Clock,       alert: Number(pendingRow.count) > 0 },
    { label: "Produits actifs",        value: String(activeRow.count),             icon: Package,     alert: false },
  ];

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">Dashboard</h1>
        <p className="text-[#555] text-sm mt-1">{now.toLocaleDateString("fr-DZ", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, alert }) => (
          <div key={label} className={`bg-[#0A0A0A] border p-6 space-y-3 ${alert ? "border-[#FF4444]" : "border-[#222]"}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#555]">{label}</span>
              <Icon size={16} className={alert ? "text-[#FF4444]" : "text-[#333]"} />
            </div>
            <p className={`font-display font-bold text-2xl ${alert ? "text-[#FF4444]" : "text-white"}`}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
