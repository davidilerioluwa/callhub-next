import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { FaAngleRight } from "react-icons/fa";
import CheckoutButton from "./CheckoutButton"; // Adjust path
import { onPaymentSuccess } from "../utils/onPaymentSuccess";
import { iCart } from "@/app/lib/models/Cart";
import { IUser } from "@/app/lib/models/User";
import ShippingDetails, { regions } from "./ShippingDetails";
import { handlePickupOrders } from "../utils/handlePickupOrders";

interface OrderSummaryProps {
  subTotal: number;
  email: string;
  items: iCart[];
  //   fullname: string;
  //   phoneNumber: string;
  isMissingShippingDetails: boolean;
  isMissingContactDetails: boolean;
  updatingQuantity: boolean;
  updatingCheckout: boolean;
  showShippingDetails: boolean;
  fetchUserDetails: () => Promise<IUser>;
  setShowShippingDetails: (show: boolean) => void;
  onClose: () => void;
  region: string;
  deliveryMethod: string;
  setDeliveryMethod: (method: string) => void;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  subTotal,
  email,
  fetchUserDetails,
  isMissingShippingDetails,
  isMissingContactDetails,
  updatingQuantity,
  updatingCheckout,
  showShippingDetails,
  setShowShippingDetails,
  onClose,
  items,
  region,
  deliveryMethod,
  setDeliveryMethod,
  setLoading,
}) => {
  useEffect(() => {
    if (showShippingDetails == false) {
      fetchUserDetails();
    }
  }, [showShippingDetails]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 w-full">
      <div className="border-2 rounded-xl p-1.5 flex gap-2 items-center mb-4 w-fit justify-self-center">
        <button
          onClick={() => setDeliveryMethod("homeDelivery")}
          className={`text-sm font-bold cursor-pointer px-3 py-2${deliveryMethod === "homeDelivery" && "  bg-black text-white rounded-lg"} `}
        >
          Home Delivery
        </button>
        <button
          onClick={() => setDeliveryMethod("pickup")}
          className={`text-sm font-bold cursor-pointer px-3 py-2 ${deliveryMethod === "pickup" && " bg-black text-white rounded-lg"} `}
        >
          Pick-up in Store
        </button>
      </div>
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>
      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>
            {updatingQuantity ? (
              <Loader2 className="animate-spin size-4" />
            ) : (
              `₦${subTotal.toLocaleString()}`
            )}
          </span>
        </div>

        {/* Shipping/Pickup Details */}

        {deliveryMethod === "homeDelivery" ? (
          <>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              {region ? (
                <span>₦{regions.find((r) => r.id === region)?.price}</span>
              ) : (
                "Incomplete Shipping Details"
              )}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="flex items-center font-medium"
                onClick={() => setShowShippingDetails(!showShippingDetails)}
              >
                {isMissingShippingDetails ? (
                  <>
                    <span className="text-red-500">Add Details</span>
                    <FaAngleRight className="text-red-500" />
                  </>
                ) : (
                  <>
                    <span className="text-blue-600">View Shipping Details</span>
                    <FaAngleRight className="text-blue-600" />
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="w-full flex flex-col">
            <div className="flex flex-col gap-2">
              <span className="font-semibold">Pick-Up Location:</span>
              <div className="bg-black text-white p-4 w-full rounded-lg">
                4 Mosunmola Adepegba street, Abule-Egba, Lagos.
              </div>
            </div>
            <button
              type="button"
              className="flex items-center justify-end font-medium  cursor-pointer mt-4 mb-1"
              onClick={() => setShowShippingDetails(!showShippingDetails)}
            >
              {isMissingContactDetails ? (
                <>
                  <span className="text-red-500">Add Contact Details</span>
                  <FaAngleRight className="text-red-500" />
                </>
              ) : (
                <>
                  <span className="text-blue-600">
                    View Your Contact Details
                  </span>
                  <FaAngleRight className="text-blue-600" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between items-center pt-4 border-t mt-2">
          <span className="text-lg font-bold">Total</span>
          <span className="text-xl font-black">
            {/* the delivery price is zero when the delivery method is pickup  */}
            ₦
            {(
              subTotal +
              (deliveryMethod === "pickup"
                ? 0
                : Number(regions.find((r) => r.id === region)?.price || 0))
            ).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Checkout Action */}
      <CheckoutButton
        subTotal={subTotal}
        deliveryPrice={
          deliveryMethod === "pickup"
            ? 0
            : Number(regions.find((r) => r.id === region)?.price || 0)
        }
        deliveryMethod={deliveryMethod}
        fetchUserDetails={fetchUserDetails}
        email={email}
        items={items}
        isMissingShippingDetails={isMissingShippingDetails}
        isMissingContactDetails={isMissingContactDetails}
        updatingQuantity={updatingQuantity}
        updatingCheckout={updatingCheckout}
        onShowShipping={() => setShowShippingDetails(true)}
        onClose={onClose}
        setLoading={setLoading}
      />

      {deliveryMethod === "pickup" && (
        <div className="text-center py-2 font-semibold">OR</div>
      )}
      {deliveryMethod === "pickup" && (
        <button
          onClick={() => {
            setLoading(true);
            handlePickupOrders({
              deliveryMethod,
              items,
              subTotal,
              fetchUserDetails,
            });
          }}
          className="w-full h-12 text-lg font-semibold bg-white text-black border-2 cursor-pointer rounded-md flex items-center justify-center"
        >
          Pay On Pickup
        </button>
      )}
    </div>
  );
};

export default OrderSummary;
