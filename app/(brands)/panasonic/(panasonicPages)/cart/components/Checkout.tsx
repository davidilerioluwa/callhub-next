import React from "react";
import { Loader2 } from "lucide-react";
import { FaAngleRight } from "react-icons/fa";
import CheckoutButton from "./CheckoutButton"; // Adjust path
import { onPaymentSuccess } from "../utils/onPaymentSuccess";
import { iCart } from "@/app/lib/models/Cart";
import { IUser } from "@/app/lib/models/User";
import { regions } from "../../../panasonicComponents/ShippingDetails";

interface OrderSummaryProps {
  subTotal: number;
  email: string;
  items: iCart[];
  //   fullname: string;
  //   phoneNumber: string;
  isMissingShippingDetails: boolean;
  updatingQuantity: boolean;
  updatingCheckout: boolean;
  showShippingDetails: boolean;
  fetchUserDetails: () => Promise<IUser>;
  setShowShippingDetails: (show: boolean) => void;
  onClose: () => void;
  region: string;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  subTotal,
  email,
  fetchUserDetails,
  isMissingShippingDetails,
  updatingQuantity,
  updatingCheckout,
  showShippingDetails,
  setShowShippingDetails,
  onClose,
  items,
  region,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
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

        {/* Shipping Toggle */}

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>₦{regions.find((r) => r.id === region)?.price}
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

        {/* Total */}
        <div className="flex justify-between items-center pt-4 border-t mt-2">
          <span className="text-lg font-bold">Total</span>
          <span className="text-xl font-black">
            ₦
            {(
              subTotal +
              Number(regions.find((r) => r.id === region)?.price || 0)
            ).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Checkout Action */}
      <CheckoutButton
        subTotal={subTotal}
        deliveryPrice={Number(regions.find((r) => r.id === region)?.price || 0)}
        fetchUserDetails={fetchUserDetails}
        email={email}
        items={items}
        isMissingShippingDetails={isMissingShippingDetails}
        updatingQuantity={updatingQuantity}
        updatingCheckout={updatingCheckout}
        onShowShipping={() => setShowShippingDetails(true)}
        onClose={onClose}
      />
    </div>
  );
};

export default OrderSummary;
