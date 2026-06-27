import { db } from "@/lib/db";
import { feedbacks } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const { isVisible } = await req.json();
  await db.update(feedbacks).set({ isVisible }).where(eq(feedbacks.id, id));
  return Response.json({ success: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  await db.delete(feedbacks).where(eq(feedbacks.id, id));
  return Response.json({ success: true });
}
