import { db } from "@/lib/db";
import { offers } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

// Admin: all offers regardless of status
export async function GET() {
  const rows = await db.select().from(offers).orderBy(desc(offers.minQuantity));
  return Response.json(rows);
}
