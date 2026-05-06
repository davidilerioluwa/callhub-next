"use server";

import Cart from "@/app/lib/models/Cart";
import { getUserSession } from "./session";
import Order from "@/app/lib/models/Orders";
import User from "@/app/lib/models/User";

export const mergeAccount = async (guestId: string) => {
  const session = await getUserSession();
  const userId = session?.userId;

  // Safety check: ensure we have both IDs to perform a valid merge
  if (!userId || !guestId) {
    return { success: false, error: "Authentication or Guest ID missing." };
  }

  try {
    // 1. MERGE CARTS (Deduplication Logic)
    const guestCartItems = await Cart.find({ guestId });

    const cartOps = guestCartItems.map(async (guestItem) => {
      // Check if the user already has this product in their permanent cart
      const existingUserItem = await Cart.findOne({
        userId,
        productId: guestItem.productId,
      });

      if (existingUserItem) {
        // Update existing quantity and remove the guest entry
        existingUserItem.quantity += guestItem.quantity;
        await existingUserItem.save();
        await guestItem.deleteOne();
      } else {
        // Transition guest entry to the user
        guestItem.userId = userId;
        guestItem.guestId = undefined;
        await guestItem.save();
      }
    });

    // 2. MERGE ORDERS (Bulk Update)
    // Orders don't need deduplication, just ownership reassignment
    const orderUpdate = Order.updateMany(
      { guestId: guestId },
      {
        $set: { userId: userId },
        $unset: { guestId: "" },
      },
    );
    const deletePreviousUser = User.deleteOne({ guestId: guestId });

    // Execute everything
    await Promise.all([...cartOps, orderUpdate, deletePreviousUser]);

    return {
      success: true,
      message: "Account merged successfully.",
      data: { userId: userId },
    };
  } catch (error) {
    console.error("Account merge error:", error);
    return { success: false, error: "Failed to sync guest data." };
  }
};
