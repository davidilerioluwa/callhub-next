"use client";

import { iOrder } from "@/app/lib/models/Orders";
import { useState } from "react";
// import { updateDeliveryStatus } from "../actions/updateDeliveryStatus";
import { Loader2, User, CreditCard } from "lucide-react";
import Link from "next/link";
import { updateDeliveryStatus } from "../../orders/actions/updateDeliveryStatus";

export default function OrderRow({ order }: { order: iOrder }) {
  const [loading, setLoading] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(
    order.deliveryStatus as string,
  );

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    try {
      await updateDeliveryStatus(order.orderId, newStatus);
      setCurrentStatus(newStatus);
    } catch (error) {
      console.error("Update failed", error);
    } finally {
      setLoading(false);
    }
  };

  const statusColors: Record<string, string> = {
    processing: "bg-blue-700 text-blue-50 ring-blue-600/20",
    shipped: "bg-purple-700 text-purple-50 ring-purple-600/20",
    delivered: "bg-green-700 text-green-50 ring-green-600/20",
    cancelled: "bg-red-700 text-red-50 ring-red-600/20",
  };

  return (
    <div className="flex flex-col md:grid md:grid-cols-12 md:items-center bg-zinc-950 text-gray-400 mb-4 md:mb-0 p-4 md:px-6 md:py-5 rounded-2xl md:rounded-none shadow-sm md:shadow-none border border-gray-100 md:border-b md:border-x-0 md:border-t-0  transition-colors">
      {/* Column 1 & 2: Order ID & Item Count */}
      <div className="md:col-span-2 flex justify-between items-start md:flex-col md:gap-1">
        <div className="flex flex-col gap-1">
          <span className="font-bold text-gray-200 md:text-sm">
            #{order.orderId}
          </span>
          <button className="flex items-center gap-2 px-3 py-1.5 border w-fit hover:bg-blue-100 text-gray-200 rounded-lg transition-colors group">
            {/* Item Count */}
            <Link
              href={`/panasonic/orders/${order.orderId}`}
              className="text-xs font-bold"
            >
              View Details {"(" + order.items.length}{" "}
              {order.items.length === 1 ? "Item)" : "Items)"}
            </Link>
          </button>
        </div>
        {/* Mobile Date Only */}
        <div className="text-right md:hidden">
          <span className="text-xs font-semibold text-gray-200 block">
            {new Date(order.createdAt).toLocaleDateString("en-NG", {
              day: "2-digit",
              month: "short",
            })}
          </span>
        </div>
      </div>

      {/* Column 3, 4, 5: Customer Info */}
      <div className="mt-4 md:mt-0 md:col-span-3">
        <div className="flex items-center gap-2 md:block">
          <User className="w-3 h-3 text-gray-200 md:hidden" />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-200 text-sm truncate max-w-[180px]">
              {order.fullname}
            </span>
            <span className="text-xs text-gray-200 lowercase truncate max-w-[180px]">
              {order.email}
            </span>
          </div>
        </div>
      </div>

      {/* Column 6 & 7: Price */}
      <div className="mt-4 md:mt-0 md:col-span-2">
        <div className="flex items-center justify-between md:block">
          <div className="flex items-center gap-2">
            <CreditCard className="w-3 h-3 text-gray-400 md:hidden" />
            <span className="font-bold text-gray-200 text-base md:text-sm">
              ₦{order.subTotal.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Column 8 & 9: Payment Status */}
      <div className="mt-2 md:mt-0 md:col-span-2">
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
            order.paymentStatus === "paid"
              ? "bg-green-700 text-green-750 ring-green-600/20"
              : "bg-yellow-700 text-yellow-50 ring-yellow-600/20"
          }`}
        >
          {order.paymentStatus}
        </span>
      </div>

      {/* Column 10 & 11: Delivery Selector */}
      <div className="mt-4 md:mt-0 md:col-span-2">
        <div className="flex items-center justify-between gap-2 md:justify-start">
          <span className="text-[10px] uppercase font-bold text-gray-200 md:hidden">
            Delivery Status:
          </span>
          <div className="relative flex items-center gap-2">
            <select
              value={currentStatus}
              disabled={loading}
              onChange={(e) => handleStatusChange(e.target.value)}
              className={`text-[11px] font-bold uppercase tracking-wider px-3 py-2 rounded-lg border-none ring-1 ring-inset outline-none cursor-pointer transition-all ${statusColors[currentStatus]}`}
            >
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            {loading && (
              <Loader2 className="w-3 h-3 animate-spin text-gray-500" />
            )}
          </div>
        </div>
      </div>

      {/* Column 12: Desktop Date */}
      <div className="hidden md:flex md:col-span-1 flex-col items-end">
        <span className="text-xs font-semibold text-gray-600">
          {new Date(order.createdAt).toLocaleDateString("en-NG", {
            day: "2-digit",
            month: "short",
          })}
        </span>
        <span className="text-[10px] text-gray-400">
          {new Date(order.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}
