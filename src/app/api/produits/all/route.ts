import { db } from "@/lib/db";
import { products, productSizes } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { eq } from "drizzle-orm";

// Admin route — returns all products regardless of isActive
export async function GET() {
  const rows = await db.select().from(products).orderBy(desc(products.createdAt));

  const withSizes = await Promise.all(
    rows.map(async (p) => {
      const sizes = await db.select().from(productSizes).where(eq(productSizes.productId, p.id));
      return { ...p, images: JSON.parse(p.images), sizes };
    })
  );

  return Response.json(withSizes);
}
