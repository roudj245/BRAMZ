import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { randomUUID } from "crypto";
import * as bcrypt from "bcryptjs";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function seed() {
  console.log("Seeding database...");

  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || "admin@bramz.dz";
  const adminPassword = process.env.ADMIN_PASSWORD || "bramz2025admin";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await db.insert(schema.adminUsers).values({
    id: randomUUID(),
    email: adminEmail,
    passwordHash,
  }).onConflictDoNothing();

  // Products
  const p1Id = randomUUID();
  const p2Id = randomUUID();

  await db.insert(schema.products).values([
    {
      id: p1Id,
      name: "T-Shirt +213",
      slug: "tshirt-plus-213",
      description: "Le code pays comme signature. +213, c'est l'Algérie. Sérigraphie minimaliste poitrine gauche sur coton blanc premium 220g. Coupe regular fit.",
      price: 2500,
      category: "minimaliste",
      color: "blanc",
      images: JSON.stringify(["/uploads/placeholder.webp"]),
      isActive: true,
    },
    {
      id: p2Id,
      name: "T-Shirt Tahya Djazair",
      slug: "tshirt-tahya-djazair",
      description: "Tahya Djazair — Vive l'Algérie. Print dos complet avec illustration vintage : Maqam Echahid, pont de Sidi M'Cid, paysages algériens. Coton blanc 220g, coupe regular fit.",
      price: 3200,
      category: "graphique",
      color: "blanc",
      images: JSON.stringify(["/uploads/placeholder.webp"]),
      isActive: true,
    },
  ]).onConflictDoNothing();

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const stocks = [5, 10, 15, 12, 8, 3];

  for (const pId of [p1Id, p2Id]) {
    for (let i = 0; i < sizes.length; i++) {
      await db.insert(schema.productSizes).values({
        id: randomUUID(),
        productId: pId,
        size: sizes[i],
        stock: stocks[i],
        isActive: stocks[i] > 0,
      }).onConflictDoNothing();
    }
  }

  // Offers
  await db.insert(schema.offers).values([
    {
      id: randomUUID(),
      label: "2 T-shirts achetés = -10%",
      type: "quantity_discount",
      minQuantity: 2,
      discountRate: 0.10,
      isActive: true,
    },
    {
      id: randomUUID(),
      label: "3 T-shirts achetés = -15%",
      type: "quantity_discount",
      minQuantity: 3,
      discountRate: 0.15,
      isActive: true,
    },
  ]).onConflictDoNothing();

  console.log("✅ Seed complete!");
}

seed().catch(console.error);
