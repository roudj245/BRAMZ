import { db } from "@/lib/db";
import { feedbacks } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  const rows = await db.select().from(feedbacks).orderBy(desc(feedbacks.createdAt));
  return Response.json(rows);
}
