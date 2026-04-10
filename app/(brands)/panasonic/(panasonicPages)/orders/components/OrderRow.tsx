"use client";

import { iOrder } from "@/app/lib/models/Orders";
import { useState } from "react";
import { updateDeliveryStatus } from "../actions/updateDeliveryStatus";
// import { updateDeliveryStatus } from "@/app/actions/orderActions";
// import { iOrder } from "@/models/Order";

export default function OrderRow({ order }: { order: iOrder }) {
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    await updateDeliveryStatus(order.orderId, newStatus);
    setLoading(false);
  };

  const statusColors: Record<string, string> = {
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <tr className="hover:bg-gray-50 transition-colors text-sm">
      <td className="px-6 py-4">
        <div className="font-medium text-gray-900">#{order.orderId}</div>
        <div className="text-gray-500 text-xs">{order.items.length} items</div>
      </td>
      <td className="px-6 py-4">
        <div className="text-gray-900">{order.fullname}</div>
        <div className="text-gray-500 text-xs">{order.email}</div>
      </td>
      <td className="px-6 py-4 font-semibold text-gray-900">
        ₦{order.subTotal.toLocaleString()}
      </td>
      <td className="px-6 py-4">
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
            order.paymentStatus === "paid"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {order.paymentStatus}
        </span>
      </td>
      <td className="px-6 py-4">
        <select
          value={order.deliveryStatus}
          disabled={loading}
          onChange={(e) => handleStatusChange(e.target.value)}
          className={`text-xs font-medium px-3 py-1.5 rounded-md border-none ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 outline-none ${statusColors[order.deliveryStatus]}`}
        >
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </td>
      <td className="px-6 py-4 text-right text-gray-500 text-xs">
        {new Date(order.createdAt).toLocaleDateString()}
      </td>
    </tr>
  );
}
