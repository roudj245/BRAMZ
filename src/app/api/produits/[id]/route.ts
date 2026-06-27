import { db } from "@/lib/db";
import { products, productSizes } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";
import { productSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  if (!product) return Response.json({ error: "Not found" }, { status: 404 });

  const sizes = await db.select().from(productSizes).where(eq(productSizes.productId, id));
  return Response.json({ ...product, images: JSON.parse(product.images), sizes });
}

export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { sizes, ...data } = parsed.data;

  await db.update(products).set({
    ...data,
    images: JSON.stringify(data.images),
    updatedAt: new Date(),
  }).where(eq(products.id, id));

  await db.delete(productSizes).where(eq(productSizes.productId, id));

  for (const s of sizes) {
    await db.insert(productSizes).values({
      id: randomUUID(),
      productId: id,
      size: s.size,
      stock: s.stock,
      isActive: s.isActive,
    });
  }

  return Response.json({ success: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  await db.delete(products).where(eq(products.id, id));
  return Response.json({ success: true });
}
