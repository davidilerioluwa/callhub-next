"use client";
import dbConnect from "@/app/lib/dbConnect";
import Order, { iOrder } from "@/app/lib/models/Orders";
import OrderRow from "./OrderRow";
import { useEffect, useState } from "react";
import { fetchUserDetails } from "@/app/lib/utils/fetchUserDetails";
import { Loader2, Router } from "lucide-react";
import { getUserSession } from "@/lib/utils/auth/session";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<iOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    const fetchOrders = async () => {
      const user = await getUserSession();
      if (user.accountRole === "admin") {
      } else if (user.accountRole === "user") {
        toast.error("You are not authorized to view this page");
        router.push("/panasonic");
      } else {
        toast.error("Sorry, you have to sign in first");
        router.push("/api/auth/signin");
      }

      const guestId = localStorage.getItem("guestId");
      const userId = localStorage.getItem("userId");

      const identifier = userId
        ? `userId=${userId}`
        : guestId
          ? `guestId=${guestId}`
          : "";

      if (!identifier) return;

      try {
        console.log(identifier);

        const res = await fetch(`/api/orders?${identifier}`);
        if (res.ok) {
          setLoading(false);
          const data = await res.json();
          if (data) setOrders(data);
        }
      } catch (err) {
        console.error("Failed to load user info", err);
      }
    };
    fetchOrders();
  }, []);
  if (loading)
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen pt-28">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 px-2 md:px-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Order Management
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">
              Monitor customer deliveries and update fulfillment status.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-black border border-gray-100 px-4 py-2 rounded-xl shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-bold text-gray-200">
              {orders.length} Total Orders
            </span>
          </div>
        </header>

        {/* Main Table Container */}
        <div className="w-full md:bg-black md:rounded-2xl md:border md:border-gray-100 md:shadow-sm md:overflow-hidden">
          {/* Unified Desktop Header: Uses col-span to match OrderRow exactly */}
          <div className="hidden md:grid md:grid-cols-12  border-b border-gray-100 px-6 py-4">
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Order Details
            </span>
            <span className="col-span-3 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Customer
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Total
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Payment
            </span>
            <span className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200">
              Delivery Status
            </span>
            <span className="col-span-1 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-200 text-right">
              Date
            </span>
          </div>

          {/* List Section */}
          <div className="flex flex-col">
            {orders.length > 0 ? (
              orders.map((order) => (
                <OrderRow
                  key={order.orderId}
                  // Ensure data is plain object for Client Component
                  order={JSON.parse(JSON.stringify(order))}
                />
              ))
            ) : (
              <div className="py-20 text-center bg-white rounded-2xl md:rounded-none">
                <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">📦</span>
                </div>
                <p className="text-gray-500 font-medium">
                  No orders found yet.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile-only Footer Stats */}
        <div className="mt-6 md:hidden px-2">
          <p className="text-[10px] text-center font-bold uppercase tracking-widest text-gray-200">
            End of List • {orders.length} Orders
          </p>
        </div>
      </div>
    </div>
  );
}
