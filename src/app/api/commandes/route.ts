import { db } from "@/lib/db";
import { orders, orderItems, products, productSizes, offers } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { randomUUID } from "crypto";
import { orderSchema } from "@/lib/validations";
import { calculateBestOffer } from "@/lib/offers";
import { generateOrderId } from "@/lib/utils";

export async function GET() {
  const rows = await db.select().from(orders).orderBy(desc(orders.createdAt));
  return Response.json(rows);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Corps de la requête invalide" }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { items: cartItems, ...customerData } = parsed.data;

  try {
    // Resolve products and compute prices
    const resolvedItems = await Promise.all(
      cartItems.map(async (item) => {
        const [product] = await db
          .select()
          .from(products)
          .where(eq(products.id, item.productId))
          .limit(1);
        if (!product) throw new Error(`Produit introuvable : ${item.productId}`);

        return {
          productId:   product.id,
          productName: product.name,
          size:        item.size,
          quantity:    item.quantity,
          unitPrice:   product.price,
          totalPrice:  product.price * item.quantity,
          imageUrl:    JSON.parse(product.images)[0] || null,
        };
      })
    );

    const subtotal = resolvedItems.reduce((s, i) => s + i.totalPrice, 0);

    // Apply best offer
    const activeOffers = await db.select().from(offers).where(eq(offers.isActive, true));
    const offerResult = calculateBestOffer(
      resolvedItems.map((i) => ({ productId: i.productId, quantity: i.quantity, unitPrice: i.unitPrice })),
      activeOffers
    );

    const discountAmount = offerResult?.savings ?? 0;
    const total = subtotal - discountAmount;

    // Get last order number
    const [lastOrder] = await db
      .select({ id: orders.id })
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(1);

    const lastNum = lastOrder
      ? parseInt(lastOrder.id.split("-")[2] || "0", 10)
      : 0;
    const orderId = generateOrderId(lastNum);

    const now = new Date();

    await db.insert(orders).values({
      id: orderId,
      status: "pending",
      firstName:      customerData.firstName,
      lastName:       customerData.lastName,
      phone:          customerData.phone,
      phone2:         customerData.phone2 || null,
      wilaya:         customerData.wilaya,
      commune:        customerData.commune,
      address:        customerData.address,
      notes:          customerData.notes || null,
      subtotal,
      discountAmount,
      total,
      offerApplied:   offerResult?.label || null,
      createdAt:      now,
      updatedAt:      now,
    });

    for (const item of resolvedItems) {
      await db.insert(orderItems).values({
        id: randomUUID(),
        orderId,
        ...item,
      });

      await db
        .update(productSizes)
        .set({ stock: sql`stock - ${item.quantity}` })
        .where(eq(productSizes.productId, item.productId));
    }

    return Response.json({ orderId }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return Response.json({ error: message }, { status: 500 });
  }
}
