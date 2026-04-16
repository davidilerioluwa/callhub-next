"use client";
import { notFound } from "next/navigation";
import {
  Package,
  User,
  MapPin,
  CreditCard,
  Calendar,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { iOrder } from "@/app/lib/models/Orders";
import { fetchUserDetails } from "@/app/lib/utils/fetchUserDetails";

type Props = {
  params: Promise<{ id: string }>;
};

export default function OrderDetailsPage({ params }: Props) {
  const [order, setOrder] = useState<iOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  console.log(order);

  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");
    fetchUserDetails({ userId, guestId }).then((user) => {
      if (user?.role === "admin") {
        setIsAdmin(true);
      }
    });
    const fetchOrders = async () => {
      const { id } = await params;

      const identifier = userId
        ? `userId=${userId}`
        : guestId
          ? `guestId=${guestId}`
          : "";

      if (!identifier) return;

      try {
        // Use & to separate the existing identifier from the new orderId
        const res = await fetch(`/api/orders?${identifier}&orderId=${id}`);
        if (res.ok) {
          const data = await res.json();
          if (data) {
            console.log(data);

            setOrder(data);
          }
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error("Something went wrong", err);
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
  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-24 pb-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Navigation */}
        <Link
          href="/panasonic/orders"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">
              Order #{order.orderId}
            </h1>
            <p className="text-gray-500 flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" />
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-NG", {
                dateStyle: "long",
              })}
            </p>
          </div>

          <div className="flex gap-3">
            <span
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ring-1 ring-inset ${
                order.paymentStatus === "paid"
                  ? "bg-green-600 text-white ring-green-600/20"
                  : "bg-yellow-7000 text-yellow-50 ring-yellow-600/20"
              }`}
            >
              Payment: {order.paymentStatus}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Items List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-blue-600" />
                  Order Items ({order.items.length})
                </h2>
              </div>
              <div className="divide-y divide-gray-50">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden relative">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                          📦
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 truncate">
                        {item.title || "Unknown Product"}
                      </h4>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        ₦{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-400">
                        ₦{item.price.toLocaleString()} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-gray-50/30 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="text-xl font-black text-gray-900">
                    ₦{order.subTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer & Shipping Details */}
          <div className="space-y-6">
            {/* Customer Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-600" />
                {isAdmin ? "Customer Details" : "Your Details"}
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
                    Full Name
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {order.fullname}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {order.email}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {order.phoneNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                Shipping Address
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {order.address}
                <br />
                <span className="font-bold text-gray-900">{order.region}</span>
              </p>
            </div>

            {/* Payment Details */}
            <div
              className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6  ${isAdmin ? "" : "hidden"}`}
            >
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-blue-600" />
                Payment Reference
              </h3>
              <code className="text-[10px] bg-gray-100 p-2 block rounded break-all font-mono text-gray-600">
                {order.paymentReference}
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
