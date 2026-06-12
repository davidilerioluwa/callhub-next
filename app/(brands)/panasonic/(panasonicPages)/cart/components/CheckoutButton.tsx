"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { onPaymentSuccess } from "../utils/onPaymentSuccess";
import { IUser } from "@/app/lib/models/User";
import { iCart } from "@/app/lib/models/Cart";
import { useRouter } from "next/navigation";

// Dynamically import Paystack to prevent SSR issues
const PaystackButton = dynamic(
  () => import("react-paystack").then((mod) => mod.PaystackButton),
  { ssr: false },
);

interface CheckoutButtonProps {
  subTotal: number;
  email: string;
  isMissingShippingDetails: boolean;
  isMissingContactDetails: boolean;
  updatingQuantity: boolean;
  updatingCheckout: boolean;
  onShowShipping: () => void;
  onClose: () => void;
  items: iCart[];
  fetchUserDetails: () => Promise<IUser>;
  deliveryPrice: number;
  deliveryMethod: string;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  subTotal,
  email,
  isMissingShippingDetails,
  updatingQuantity,
  updatingCheckout,
  onShowShipping,
  onClose,
  items,
  fetchUserDetails,
  deliveryPrice,
  deliveryMethod,
  isMissingContactDetails,
  setLoading,
}) => {
  const totalAmount = subTotal + deliveryPrice;
  const router = useRouter();
  // 1. Loading State (When quantity is being recalculated or checkout is processing)
  const isLoading =
    updatingQuantity || (updatingCheckout && !isMissingShippingDetails);

  if (isLoading) {
    return (
      <button
        disabled
        className="w-full mt-6 h-12 text-lg font-semibold bg-black text-white rounded-md flex items-center justify-center cursor-not-allowed"
      >
        <Loader2 className="animate-spin" size={20} />
      </button>
    );
  }

  // 2. Missing Details State (User needs to fill shipping info first)
  if (
    (deliveryMethod === "homeDelivery" && isMissingShippingDetails) ||
    (deliveryMethod === "pickup" && isMissingContactDetails)
  ) {
    return (
      <button
        onClick={onShowShipping}
        className="w-full mt-6 h-12 text-lg font-semibold bg-black hover:bg-zinc-800 transition-all text-white rounded-md flex items-center justify-center"
      >
        Update Shipping Details
      </button>
    );
  }

  // 3. Ready to Pay State (Everything is valid)
  return (
    <PaystackButton
      amount={totalAmount * 100} // Paystack expects amount in Kobo
      publicKey={(process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY as string) || ""}
      email={email}
      text="Pay Now"
      onSuccess={({ reference, status }) => {
        onPaymentSuccess({
          reference,
          status,
          fetchUserDetails,
          items,
          subTotal,
          deliveryPrice,
          deliveryMethod,
          setLoading,
        }).then((res) => {
          res?.successful && router.push(`/panasonic/orders/${res.orderId}`);
        });
      }}
      onClose={onClose}
      className="w-full mt-6 h-12 text-lg font-semibold bg-black hover:bg-zinc-800 transition-all text-white rounded-md active:scale-[0.98]"
    />
  );
};

export default CheckoutButton;
