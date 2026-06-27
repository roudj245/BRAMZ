import { db } from "@/lib/db";
import { products, productSizes } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";
import { productSchema } from "@/lib/validations";

export async function GET() {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt));

  const withSizes = await Promise.all(
    rows.map(async (p) => {
      const sizes = await db
        .select()
        .from(productSizes)
        .where(eq(productSizes.productId, p.id));
      return { ...p, images: JSON.parse(p.images), sizes };
    })
  );

  return Response.json(withSizes);
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { sizes, ...data } = parsed.data;
  const id = randomUUID();
  const now = new Date();

  await db.insert(products).values({
    id,
    ...data,
    images: JSON.stringify(data.images),
    createdAt: now,
    updatedAt: now,
  });

  for (const s of sizes) {
    await db.insert(productSizes).values({
      id: randomUUID(),
      productId: id,
      size: s.size,
      stock: s.stock,
      isActive: s.isActive,
    });
  }

  return Response.json({ id }, { status: 201 });
}
