import { db } from "@/lib/db";
import { orders, products } from "@/lib/db/schema";
import { eq, gte, and, sql } from "drizzle-orm";

export async function GET() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart  = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 7);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [todayOrders] = await db
    .select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(gte(orders.createdAt, todayStart));

  const [weekOrders] = await db
    .select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(gte(orders.createdAt, weekStart));

  const [monthRevenue] = await db
    .select({ total: sql<number>`coalesce(sum(total), 0)` })
    .from(orders)
    .where(and(gte(orders.createdAt, monthStart), eq(orders.status, "delivered")));

  const [pendingOrders] = await db
    .select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(eq(orders.status, "pending"));

  const [activeProducts] = await db
    .select({ count: sql<number>`count(*)` })
    .from(products)
    .where(eq(products.isActive, true));

  return Response.json({
    todayOrders:    Number(todayOrders.count),
    weekOrders:     Number(weekOrders.count),
    monthRevenue:   Number(monthRevenue.total),
    pendingOrders:  Number(pendingOrders.count),
    activeProducts: Number(activeProducts.count),
  });
}
