import mongoose, { Schema, Document, trusted } from "mongoose";
export interface iCart extends Document {
  userId?: String;
  guestId?: String;
  productId: String;
  quantity: Number;
}
const cartSchema: Schema = new mongoose.Schema({
  userId: {
    type: String,
    required: false,
  },
  guestId: {
    type: String,
    required: false,
  },
  productId: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const Cart = mongoose.models.cart || mongoose.model<iCart>("cart", cartSchema);

export default Cart;
