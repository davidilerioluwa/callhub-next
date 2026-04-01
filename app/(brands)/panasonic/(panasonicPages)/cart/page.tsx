"use client";

import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { iCart } from "@/app/lib/models/Cart";
import CartItem from "./CartItem";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { FaAngleRight } from "react-icons/fa";
import ShippingDetails from "../../panasonicComponents/ShippingDetails";

const Page = () => {
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState<iCart[]>([]);
  const [subTotal, setSubTotal] = useState(0);
  const [totals, setTotals] = useState<
    {
      total: number;
      productId: string; // Use string[] instead of any[] for better safety
    }[]
  >([]);
  const [updatingQuantity, setUpdatingQuantity] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updatingCheckout, setUpdatingCheckout] = useState(false);
  const [showShippingDetails, setShowShippingDetails] = useState(false);
  const updateTotals = (amount: number, productId: string) => {
    setTotals((prevTotals) => {
      // 1. Check if the productId already exists in our array
      const exists = prevTotals.find((item) => item.productId === productId);

      if (exists) {
        // 2. If it exists, map through and update only that specific total
        return prevTotals.map((item) =>
          item.productId === productId ? { ...item, total: amount } : item,
        );
      } else {
        // 3. If it doesn't exist, append a new object to the array
        return [...prevTotals, { productId, total: amount }];
      }
    });
  };
  useEffect(() => {
    const subTotal = totals.reduce((acc, curr) => {
      // Use Number() to force the value to a number, and default to 0 if it's invalid
      const itemTotal = Number(curr.total) || 0;
      return acc + itemTotal;
    }, 0);
    setSubTotal(subTotal);
  }, [totals]);

  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    if (guestId) {
      const fetchCart = async () => {
        const params = new URLSearchParams();
        params.append("guestId", guestId);
        const response = await fetch(`/api/cart?${params.toString()}`);
        try {
          const data = await response.json();
          if (data.error) {
            toast.error("sorry something went wrong");
          } else {
            setCartItems(data.items);
            setLoading(false);
          }
        } catch (error) {}
      };
      fetchCart();
    }
  }, []);

  if (loading)
    return (
      <div className="w-full h-dvh flex justify-center items-center ">
        <span className="animate-spin">
          <Loader2 />
        </span>
      </div>
    );

  return (
    <div className="bg-gray-100 w-full min-h-screen pt-24 p-4 md:px-10 grid grid-cols-1 md:grid-cols-6 md:gap-8 items-start">
      {/* 1. SHOPPING CART SECTION */}
      <div className="col-span-1 md:col-span-4">
        <h2 className="text-lg lg:text-2xl font-bold mb-6 text-gray-900">
          Shopping Cart
        </h2>
        <div className="overflow-x-auto bg-white border border-gray-200 drop-shadow-sm rounded-xl px-4 md:px-8 md:py-6 ">
          <Table className="border-separate border-spacing-y-4 w-full">
            <TableHeader className="hidden md:table-header-group">
              <TableRow className="border-none hover:bg-transparent text-lg">
                <TableHead className="font-medium">Product</TableHead>
                <TableHead className="font-medium">Quantity</TableHead>
                <TableHead className="font-medium text-right">Price</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {cartItems.map((item, i) => (
                <CartItem
                  key={String(i)}
                  item={item}
                  itemIndex={i}
                  updateTotals={updateTotals}
                  updatingQuantity={updatingQuantity}
                  setUpdatingQuantity={setUpdatingQuantity}
                  setUpdatingCheckout={setUpdatingCheckout}
                  setCartItems={setCartItems}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* 2. CHECKOUT SUMMARY SECTION */}
      <div className="col-span-1 md:col-span-2 flex flex-col gap-6 mb-10 pt-4">
        {showShippingDetails && (
          <ShippingDetails setShowShippingDetails={setShowShippingDetails} />
        )}
        <div className="bg-white border border-gray-200 drop-shadow-sm rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900">
            Order Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              {updatingQuantity ? (
                <span className=" ">
                  <Loader2 className="animate-spin" />
                </span>
              ) : (
                "#" + subTotal.toLocaleString()
              )}
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span
                className="text-green-600 font-extralight text-red-500 flex items-center cursor-pointer"
                onClick={() => setShowShippingDetails(!showShippingDetails)}
              >
                <span className="font-medium">Add Shipping Details</span>
                <FaAngleRight size={20} />
              </span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-2">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl text-black font-black">
                {updatingQuantity ? (
                  <span className=" ">
                    <Loader2 className="animate-spin" />
                  </span>
                ) : (
                  "#" + subTotal.toLocaleString()
                )}
              </span>
            </div>
          </div>
          <button
            disabled={updatingQuantity}
            className="w-full mt-6 h-12 text-lg font-semibold bg-black hover:bg-zinc-800 transition-all text-white rounded-md"
          >
            {updatingQuantity || updatingCheckout ? (
              <span className="text-[10px] w-full flex justify-center animate-spin">
                <Loader2 />
              </span>
            ) : (
              "Proceed to Checkout"
            )}
          </button>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 text-white mb-20 md:mb-0">
          <p className="text-sm font-light opacity-80">Got a discount code?</p>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              placeholder="Enter code"
              className="bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm flex-1 outline-none min-w-0"
            />
            <button className="bg-white text-black px-4 py-2 rounded-md text-sm font-bold active:scale-95 transition-transform">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
