import mongoose, { Schema, Document } from "mongoose";
export interface iProduct extends Document {
  serialNumber: number;
  title: string;
  country?: string;
  category: string;
  segment: string;
  description: string;
  dealerPrice: number;
  promoPrice?: number;
  productLink?: string;
  image?: string;
  productCode: string;
}

const productSchema: Schema = new mongoose.Schema({
  serialNumber: {
    type: Number,
    required: true,
  },
  productCode: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: false,
  },
  category: {
    type: String,
    required: true,
  },
  segment: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  dealerPrice: {
    type: Number,
    required: true,
  },
  promoPrice: {
    type: Number,
    required: false,
  },
  productLink: {
    type: String,
    required: false,
  },
  image: {
    type: String,
    required: false,
  },
});

const Product =
  mongoose.models.product || mongoose.model<iProduct>("product", productSchema);

export default Product;
