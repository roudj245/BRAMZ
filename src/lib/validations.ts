import { z } from "zod";

export const orderSchema = z.object({
  firstName: z.string().min(2, "Prénom requis"),
  lastName:  z.string().min(2, "Nom requis"),
  phone:     z.string().regex(/^(05|06|07)\d{8}$/, "Numéro invalide (ex: 0551234567)"),
  phone2:    z.string().regex(/^(05|06|07)\d{8}$/, "Numéro invalide").optional().or(z.literal("")),
  wilaya:    z.string().min(1, "Wilaya requise"),
  commune:   z.string().min(2, "Commune requise"),
  address:   z.string().min(5, "Adresse requise"),
  notes:     z.string().optional(),
  items:     z.array(z.object({
    productId: z.string(),
    size:      z.string(),
    quantity:  z.number().min(1),
  })).min(1, "Panier vide"),
});

export const feedbackSchema = z.object({
  name:    z.string().min(2, "Nom requis"),
  rating:  z.number().min(1).max(5),
  message: z.string().min(10, "Message trop court (min 10 caractères)"),
});

export const productSchema = z.object({
  name:        z.string().min(2),
  slug:        z.string().min(2),
  description: z.string().min(10),
  price:       z.number().min(1),
  category:    z.enum(["slim-fit", "regular-fit", "relaxed-fit", "oversize"]),
  color:       z.string().min(1),
  images:      z.array(z.string()).min(1).max(5),
  isActive:    z.boolean(),
  sizes:       z.array(z.object({
    size:     z.string(),
    stock:    z.number().min(0),
    isActive: z.boolean(),
  })),
});

export type OrderInput    = z.infer<typeof orderSchema>;
export type FeedbackInput = z.infer<typeof feedbackSchema>;
export type ProductInput  = z.infer<typeof productSchema>;
