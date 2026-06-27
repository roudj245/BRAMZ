import { db } from "@/lib/db";
import { products, productSizes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!product) return Response.json({ error: "Not found" }, { status: 404 });

  const sizes = await db
    .select()
    .from(productSizes)
    .where(eq(productSizes.productId, product.id));

  return Response.json({ ...product, images: JSON.parse(product.images), sizes });
}
