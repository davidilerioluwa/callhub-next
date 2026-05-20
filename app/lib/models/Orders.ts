import mongoose, { Schema, Document } from "mongoose";

export interface iOrder extends Document {
  orderId: string;
  items: {
    productId: mongoose.Types.ObjectId;
    title: string;
    quantity: number;
    price: number;
    image?: string;
  }[];
  userId?: string; // Optional for registered users
  guestId?: string; // Optional for guest checkouts
  fullname: string;
  email: string;
  phoneNumber: string;
  address: string;
  region: string;
  deliveryPrice: number; // Optional, can be calculated based on region
  subTotal: number;
  paymentStatus: "pending" | "paid" | "failed";
  paymentReference?: string;
  deliveryStatus:
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "awaiting pickup"
    | "picked up";
  deliveryMethod: "homeDelivery" | "pickup";
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema: Schema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "product",
          required: true,
        },
        title: { type: String, required: false },
        quantity: { type: Number, required: true },
        price: { type: Number, required: false },
        image: { type: String },
      },
    ],
    userId: {
      type: String,
      required: false, // Made optional
    },
    guestId: {
      type: String,
      required: false, // Made optional
    },
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: false,
    },
    deliveryPrice: {
      type: Number,
      required: true,
    },
    deliveryMethod: {
      type: String,
      enum: ["homeDelivery", "pickup"],
      required: true,
    },
    region: {
      type: String,
      required: false,
    },
    subTotal: {
      type: Number,
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paymentReference: {
      type: String,
      required: false,
    },
    deliveryStatus: {
      type: String,
      enum: [
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "awaiting pickup",
        "picked up",
      ],
      default: "processing",
    },
  },
  { timestamps: true },
);

const Order =
  mongoose.models.order || mongoose.model<iOrder>("order", orderSchema);

export default Order;
