"use client";
import React, { useEffect, useCallback } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CartItem from "./CartItem";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { FaAngleRight } from "react-icons/fa";
import Link from "next/link";
import CheckoutButton from "./components/CheckoutButton";
import DiscountCard from "./components/DiscountCard";
import { useCartForm } from "./hooks/CartHook";
import OrderSummary from "./components/Checkout";
import ShippingDetails from "./components/ShippingDetails";

const Page = () => {
  const {
    email,
    selectedRegion,
    cartItems,
    setCartItems,
    subTotal,
    setSubTotal,
    totals,
    setTotals,
    loading,
    setLoading,
    updatingQuantity,
    setUpdatingQuantity,
    updatingCheckout,
    setUpdatingCheckout,
    showShippingDetails,
    setShowShippingDetails,
    isMissingShippingDetails,
    isMissingContactDetails,
    fetchUserDetails,
    updateTotals,
    deliveryMethod,
    setDeliveryMethod,
  } = useCartForm();

  // Sync subtotal with items in cart
  useEffect(() => {
    const total = totals.reduce(
      (acc, curr) => acc + (Number(curr.total) || 0),
      0,
    );
    setSubTotal(total);
  }, [totals, setSubTotal]);

  // Clean data initialization to prevent infinite loops
  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");
    if (!guestId && !userId) {
      setLoading(false);
      return;
    }

    const init = async () => {
      try {
        // fetchUserDetails is stable due to useCallback in hook
        await fetchUserDetails();
        const identifier = userId
          ? `userId=${userId}`
          : guestId
            ? `guestId=${guestId}`
            : "";
        const response = await fetch(`/api/cart?${identifier}`);
        const data = await response.json();

        if (data.error) {
          toast.error("Failed to load cart");
          setCartItems([]);
        } else {
          setCartItems(data.items || []);
        }
      } catch (error) {
        console.error("Init error:", error);
      } finally {
        setLoading(false);
      }
    };

    init();
    // Only depends on fetchUserDetails to ensure it runs once on mount
  }, [fetchUserDetails]);

  if (loading)
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  if (!loading && cartItems.length === 0)
    return (
      <div className="w-full h-dvh flex flex-col gap-4 justify-center items-center">
        <span className="text-gray-600">No Items in Cart</span>
        <Link
          href="/panasonic"
          className="py-2 px-10 bg-black text-white rounded-md"
        >
          Browse Products
        </Link>
      </div>
    );

  return (
    <div className="bg-gray-100 w-full min-h-screen pt-24 p-4 md:px-10 flex flex-col lg:grid grid-cols-1 lg:grid-cols-6 md:gap-8 items-start">
      <div className="col-span-1 md:col-span-4 w-full">
        <h2 className="text-lg lg:text-2xl font-bold mb-6 text-gray-900">
          Shopping Cart
        </h2>
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl px-4 md:px-8 md:py-6">
          <Table className="border-separate border-spacing-y-4 w-full">
            <TableHeader className="hidden lg:table-header-group">
              <TableRow className="border-none hover:bg-transparent text-lg">
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cartItems.map((item, i) => (
                <CartItem
                  key={i}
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

      <div className="col-span-1 lg:col-span-2 w-full flex flex-col gap-6 mb-10 pt-4">
        {showShippingDetails && (
          <ShippingDetails
            deliveryMethod={deliveryMethod}
            fetchUserDetailsInPageTsx={fetchUserDetails}
            setShowShippingDetails={setShowShippingDetails}
          />
        )}
        <OrderSummary
          deliveryMethod={deliveryMethod}
          setDeliveryMethod={setDeliveryMethod}
          subTotal={subTotal}
          fetchUserDetails={fetchUserDetails}
          isMissingContactDetails={isMissingContactDetails}
          email={email}
          items={cartItems}
          region={selectedRegion}
          isMissingShippingDetails={isMissingShippingDetails}
          updatingQuantity={updatingQuantity}
          updatingCheckout={updatingCheckout}
          setLoading={setLoading}
          showShippingDetails={showShippingDetails}
          setShowShippingDetails={setShowShippingDetails}
          onClose={() => toast("Payment Cancelled")}
        />
        <DiscountCard />
      </div>
    </div>
  );
};

export default Page;
