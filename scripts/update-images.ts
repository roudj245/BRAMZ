import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { products } from "../src/lib/db/schema";
import { eq } from "drizzle-orm";

async function main() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema: { products } });

  await db.update(products)
    .set({ images: JSON.stringify(["/uploads/tshirt-213.webp", "/uploads/tshirt-213-2.webp"]) })
    .where(eq(products.slug, "tshirt-plus-213"));

  await db.update(products)
    .set({ images: JSON.stringify(["/uploads/tahya-djazair.webp"]) })
    .where(eq(products.slug, "tshirt-tahya-djazair"));

  console.log("✅ Product images updated in DB");
}

main().catch(console.error);
