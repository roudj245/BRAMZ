import { db } from "@/lib/db";
import { feedbacks } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";
import { feedbackSchema } from "@/lib/validations";

export async function GET() {
  const rows = await db
    .select()
    .from(feedbacks)
    .where(eq(feedbacks.isVisible, true))
    .orderBy(desc(feedbacks.createdAt));
  return Response.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await db.insert(feedbacks).values({
    id: randomUUID(),
    ...parsed.data,
    isVisible: true,
    createdAt: new Date(),
  });

  return Response.json({ success: true }, { status: 201 });
}
