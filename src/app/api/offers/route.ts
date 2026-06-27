import { db } from "@/lib/db";
import { offers } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

// Public: active offers only (used by home page)
export async function GET() {
  const rows = await db.select().from(offers).where(eq(offers.isActive, true));
  return Response.json(rows);
}

// Admin: create offer
export async function POST(req: Request) {
  const body = await req.json();
  const { label, minQuantity, discountRate, expiresAt, productId } = body;

  if (!label || !minQuantity || !discountRate) {
    return Response.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  const [offer] = await db
    .insert(offers)
    .values({
      id:           randomUUID(),
      label,
      type:         productId ? "product" : "quantity",
      minQuantity:  Number(minQuantity),
      discountRate: Number(discountRate) / 100,
      isActive:     true,
      expiresAt:    expiresAt ? new Date(expiresAt) : null,
      productId:    productId || null,
    })
    .returning();

  return Response.json(offer, { status: 201 });
}
