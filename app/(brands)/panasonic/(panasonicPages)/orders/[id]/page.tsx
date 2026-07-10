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
import Image from "next/image";
import { iOrder } from "@/app/lib/models/Orders";
import { fetchUserDetails } from "@/app/lib/utils/fetchUserDetails";
import { updateDeliveryStatus } from "../actions/updateDeliveryStatus";
import { generateInvoicePdf } from "../invoice/actions";

type Props = {
  params: Promise<{ id: string }>;
};

export default function OrderDetailsPage({ params }: Props) {
  const [order, setOrder] = useState<iOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(
    order?.deliveryStatus as string,
  );
  const statusColors: Record<string, string> = {
    processing: "bg-blue-700 text-blue-50 ring-blue-600/20",
    shipped: "bg-purple-700 text-purple-50 ring-purple-600/20",
    delivered: "bg-green-700 text-green-50 ring-green-600/20",
    cancelled: "bg-red-700 text-red-50 ring-red-600/20",
  };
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
        if (res.status === 404) {
          notFound();
        }
        if (res.ok) {
          const data = await res.json();

          if (data) {
            console.log(data);

            setOrder(data);
            setCurrentStatus(data.deliveryStatus);
          }
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error("Something went wrong", err);
        notFound();
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    try {
      await updateDeliveryStatus(order?.orderId as string, newStatus);
      setCurrentStatus(newStatus);
    } catch (error) {
      console.error("Update failed", error);
    } finally {
      setLoading(false);
    }
  };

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
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-widest ring-1 ring-inset ${
                order.paymentStatus === "paid"
                  ? "bg-green-600 text-white ring-green-600/20"
                  : "bg-yellow-700 text-white"
              }`}
            >
              Payment: {order.paymentStatus}
            </span>
            {isAdmin ? (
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
                  <option value="awaiting pickup">Awaiting Pickup</option>
                  <option value="picked up">Picked Up</option>
                </select>
                {loading && (
                  <Loader2 className="w-3 h-3 animate-spin text-gray-500" />
                )}
              </div>
            ) : (
              <div
                className={`text-[11px] font-bold uppercase tracking-wider px-3 py-2 rounded-lg border-none ring-1 ring-inset outline-none cursor-pointer transition-all ${statusColors[order.deliveryStatus]}`}
              >
                {order.deliveryStatus}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Items List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50 flex justify-between">
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Order Items ({order.items.length})
                </h2>
                <button onClick={() => generateInvoicePdf(order)}>
                  Download Invoice
                </button>
              </div>
              <div className="divide-y divide-gray-50">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden relative">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title || "Item"}
                          fill
                          unoptimized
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
              <div className="px-6 pb-4 pt-4 bg-gray-50/30 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className=" font-semibold">
                    ₦{order.subTotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Delivery</span>
                  <span className="font-semibold text-gray-900">
                    ₦{order.deliveryPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 mt-4">
                  <span className="text-black font-bold ">Total</span>
                  <span className="text-xl font-black text-gray-900">
                    ₦{(order.subTotal + order.deliveryPrice).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer & Shipping Details */}
          <div className="space-y-6">
            {/* Customer Card */}
            <div className="bg-black text-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold  mb-4 flex items-center gap-2">
                <User className="w-4 h-4 " />
                {isAdmin ? "Customer Details" : "Your Details"}
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs  uppercase font-bold tracking-tighter text-gray-200">
                    Full Name
                  </p>
                  <p className=" font-semibold ">{order.fullname}</p>
                </div>
                <div>
                  <p className="text-xs  uppercase font-bold tracking-tighter">
                    Email
                  </p>
                  <p className="font-semibold ">{order.email}</p>
                </div>
                <div>
                  <p className="text-xs  uppercase font-bold tracking-tighter">
                    Phone
                  </p>
                  <p className=" font-semibold ">{order.phoneNumber}</p>
                </div>
              </div>
            </div>

            {/* Shipping Card */}
            <div className="text-white bg-black rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 " />
                {order.deliveryMethod === "homeDelivery"
                  ? " Shipping Address"
                  : "Pickup Location"}
              </h3>
              <p className="text-sm leading-relaxed">
                {order.deliveryMethod === "homeDelivery"
                  ? order.address
                  : " Panasarv Showroom 247B Muri Okunola Street Off Ajose Adeogun Street Victoria Island +234 810 837 188 Ask of Tarun - To redeem your promo price"}
                <br />
                <span className="font-bold capitalize">{order.region}</span>
              </p>
            </div>

            {/* Payment Details */}
            <div
              className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6  ${isAdmin ? "" : "hidden"}`}
            >
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 font-bold" />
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
