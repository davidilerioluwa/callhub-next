"use client";

import React, { useEffect, useState } from "react";
import { generateInvoicePdf } from "../actions";
import { notFound, useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { iOrder } from "@/app/lib/models/Orders";
import Link from "next/link";

export default function TailwindInvoicePage() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [order, setOrder] = useState<iOrder>();
  const [loading, setLoading] = useState(true);
  const params = useParams();
  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");

    const fetchOrders = async () => {
      const { orderId } = params;

      const identifier = userId
        ? `userId=${userId}`
        : guestId
          ? `guestId=${guestId}`
          : "";

      if (!identifier) return;

      try {
        // Use & to separate the existing identifier from the new orderId
        const res = await fetch(`/api/orders?${identifier}&orderId=${orderId}`);
        if (res.status === 404) {
          notFound();
        }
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
        notFound();
      }
    };
    fetchOrders();
  }, []);

  const handleDownload = async () => {
    setIsDownloading(true);

    // Direct compilation trigger execution call
    await generateInvoicePdf(order);

    setIsDownloading(false);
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
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8 pt-24 flex flex-col items-center justify-center font-sans antialiased text-slate-800">
      {/* Interactive Interface Frame Card */}
      <div className="w-full max-w-xl p-6 sm:p-10 rounded-2xl shadow-xl border border-slate-200 text-center">
        <h2 className="text-green-700 font-bold">
          Order completed successfully
        </h2>
        <p className="text-sm mb-8 max-w-sm mx-auto">
          A copy of this invoice has been sent to your email. You can also click
          the button below to download it. click{" "}
          <Link
            className="text-blue-700 font-bold"
            href={`/panasonic/orders/${order.orderId}`}
          >
            here
          </Link>{" "}
          to view the order details.
        </p>

        {/* Highlight Data Points Panel Mapping */}
        <div className="bg-white border border-slate-100 drop-shadow-md rounded-xl p-4 mb-8 text-left space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-800">Invoice Order Number:</span>{" "}
            <span className=" font-semibold text-slate-800">
              #{order.orderId}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-800">Customer Name:</span>{" "}
            <span className="font-semibold text-slate-800">
              {order.fullname}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-800">Calculated Sum Total:</span>{" "}
            <span className="font-bold text-black">
              N{(order.subTotal + order.deliveryPrice).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Simple Action Trigger Button Element */}
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full bg-slate-900 hover:bg-black text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDownloading
            ? "Assembling Document Vectors..."
            : "Download Invoice"}
        </button>
      </div>
    </div>
  );
}
