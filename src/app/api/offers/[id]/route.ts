import { db } from "@/lib/db";
import { offers } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  const updates: Partial<typeof offers.$inferInsert> = {};

  if (body.label        !== undefined) updates.label        = body.label;
  if (body.minQuantity  !== undefined) updates.minQuantity  = Number(body.minQuantity);
  if (body.discountRate !== undefined) updates.discountRate = Number(body.discountRate) / 100;
  if (body.isActive     !== undefined) updates.isActive     = body.isActive;
  if (body.expiresAt    !== undefined) updates.expiresAt    = body.expiresAt ? new Date(body.expiresAt) : null;
  if (body.productId    !== undefined) updates.productId    = body.productId || null;

  const [updated] = await db.update(offers).set(updates).where(eq(offers.id, id)).returning();
  return Response.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await db.delete(offers).where(eq(offers.id, id));
  return Response.json({ ok: true });
}
