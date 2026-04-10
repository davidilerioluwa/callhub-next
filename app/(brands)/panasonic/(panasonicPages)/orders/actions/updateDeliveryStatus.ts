"use server";

import dbConnect from "@/app/lib/dbConnect";
import Order from "@/app/lib/models/Orders";
// import dbConnect from "@/lib/dbConnect";
// import Order from "@/models/Order";
import { revalidatePath } from "next/cache";

export async function updateDeliveryStatus(orderId: string, newStatus: string) {
  await dbConnect();
  try {
    await Order.findOneAndUpdate(
      { orderId },
      { deliveryStatus: newStatus },
      { new: true },
    );
    revalidatePath("/admin/orders"); // Refresh the page data
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update status" };
  }
}
