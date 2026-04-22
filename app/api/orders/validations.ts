import { z } from "zod";

export const OrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1, "Product ID is required"),
        title: z.string().min(1, "Title is required"),
        quantity: z.number().positive("Quantity must be at least 1"),
        price: z.number().nonnegative("Price cannot be negative"),
        image: z.string().optional(),
      }),
    )
    .min(1, "At least one item is required"),

  fullname: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(5, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  region: z.string().min(1, "Region is required"),
  subTotal: z.number().nonnegative(),
  deliveryPrice: z.number().nonnegative().optional(),
  deliveryMethod: z.enum(["homeDelivery", "pickup"]),

  paymentReference: z.string().min(1, "Payment reference is required"),
  paymentStatus: z.enum(["pending", "paid", "failed"]).default("pending"),

  userId: z.string().optional(),
  guestId: z.string().optional(),
});

export type OrderInput = z.infer<typeof OrderSchema>;
