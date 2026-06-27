import {
  pgTable, text, integer, real, boolean, timestamp, serial
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id:          text("id").primaryKey(),
  name:        text("name").notNull(),
  slug:        text("slug").notNull().unique(),
  description: text("description").notNull(),
  price:       real("price").notNull(),
  images:      text("images").notNull().default("[]"),
  category:    text("category").notNull(),
  color:       text("color").notNull(),
  isActive:    boolean("is_active").default(true),
  createdAt:   timestamp("created_at").notNull().defaultNow(),
  updatedAt:   timestamp("updated_at").notNull().defaultNow(),
});

export const productSizes = pgTable("product_sizes", {
  id:        text("id").primaryKey(),
  productId: text("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  size:      text("size").notNull(),
  stock:     integer("stock").notNull().default(0),
  isActive:  boolean("is_active").default(true),
});

export const offers = pgTable("offers", {
  id:           text("id").primaryKey(),
  label:        text("label").notNull(),
  type:         text("type").notNull(),
  minQuantity:  integer("min_quantity").notNull(),
  discountRate: real("discount_rate").notNull(),
  isActive:     boolean("is_active").default(true),
  expiresAt:    timestamp("expires_at"),
  productId:    text("product_id").references(() => products.id, { onDelete: "set null" }),
});

export const orders = pgTable("orders", {
  id:             text("id").primaryKey(),
  status:         text("status").notNull().default("pending"),
  firstName:      text("first_name").notNull(),
  lastName:       text("last_name").notNull(),
  phone:          text("phone").notNull(),
  phone2:         text("phone2"),
  wilaya:         text("wilaya").notNull(),
  commune:        text("commune").notNull(),
  address:        text("address").notNull(),
  subtotal:       real("subtotal").notNull(),
  discountAmount: real("discount_amount").default(0),
  total:          real("total").notNull(),
  offerApplied:   text("offer_applied"),
  notes:          text("notes"),
  createdAt:      timestamp("created_at").notNull().defaultNow(),
  updatedAt:      timestamp("updated_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id:          text("id").primaryKey(),
  orderId:     text("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  productId:   text("product_id").notNull(),
  productName: text("product_name").notNull(),
  size:        text("size").notNull(),
  quantity:    integer("quantity").notNull(),
  unitPrice:   real("unit_price").notNull(),
  totalPrice:  real("total_price").notNull(),
  imageUrl:    text("image_url"),
});

export const feedbacks = pgTable("feedbacks", {
  id:        text("id").primaryKey(),
  name:      text("name").notNull(),
  rating:    integer("rating").notNull(),
  message:   text("message").notNull(),
  isVisible: boolean("is_visible").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id:           text("id").primaryKey(),
  email:        text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
});

export type Product    = typeof products.$inferSelect;
export type ProductSize = typeof productSizes.$inferSelect;
export type Order      = typeof orders.$inferSelect;
export type OrderItem  = typeof orderItems.$inferSelect;
export type Feedback   = typeof feedbacks.$inferSelect;
export type Offer      = typeof offers.$inferSelect;
