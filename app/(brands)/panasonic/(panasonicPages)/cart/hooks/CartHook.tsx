import { useState, useCallback, Dispatch, SetStateAction } from "react";
import { iCart } from "@/app/lib/models/Cart";
import { IUser } from "@/app/lib/models/User";

interface UseCartFormReturn {
  fullname: string;
  setFullname: Dispatch<SetStateAction<string>>;
  phone: string;
  setPhone: Dispatch<SetStateAction<string>>;
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  address: string;
  setAddress: Dispatch<SetStateAction<string>>;
  selectedRegion: string;
  setSelectedRegion: Dispatch<SetStateAction<string>>;
  cartItems: iCart[];
  setCartItems: Dispatch<SetStateAction<iCart[]>>;
  subTotal: number;
  setSubTotal: Dispatch<SetStateAction<number>>;
  totals: { total: number; productId: string }[];
  setTotals: Dispatch<SetStateAction<{ total: number; productId: string }[]>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  updatingQuantity: boolean;
  setUpdatingQuantity: Dispatch<SetStateAction<boolean>>;
  updatingCheckout: boolean;
  setUpdatingCheckout: Dispatch<SetStateAction<boolean>>;
  showShippingDetails: boolean;
  setShowShippingDetails: Dispatch<SetStateAction<boolean>>;
  isMissingShippingDetails: boolean;
  isMissingContactDetails: boolean;
  fetchUserDetails: () => Promise<IUser>;
  updateTotals: (amount: number, productId: string) => void;
  deliveryMethod: string;
  setDeliveryMethod: Dispatch<SetStateAction<string>>;
}

export const useCartForm = (): UseCartFormReturn => {
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [cartItems, setCartItems] = useState<iCart[]>([]);
  const [subTotal, setSubTotal] = useState(0);
  const [totals, setTotals] = useState<{ total: number; productId: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [updatingQuantity, setUpdatingQuantity] = useState(false);
  const [updatingCheckout, setUpdatingCheckout] = useState(false);
  const [showShippingDetails, setShowShippingDetails] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState("homeDelivery");
  const isMissingShippingDetails = !(
    fullname &&
    phone &&
    address &&
    email &&
    selectedRegion
  );
  const isMissingContactDetails = !(fullname && phone && email);
  console.log(isMissingContactDetails);

  const updateTotals = useCallback((amount: number, productId: string) => {
    setTotals((prevTotals) => {
      const exists = prevTotals.find((item) => item.productId === productId);
      if (exists) {
        return prevTotals.map((item) =>
          item.productId === productId ? { ...item, total: amount } : item,
        );
      }
      return [...prevTotals, { productId, total: amount }];
    });
  }, []);

  const fetchUserDetails = useCallback(async () => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");
    try {
      const identifier = userId
        ? `userId=${userId}`
        : guestId
          ? `guestId=${guestId}`
          : "";

      if (!identifier) return;

      const res = await fetch(`/api/profile?${identifier}`);
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setFullname(data.contactInformation?.fullname || "");
          setPhone(data.contactInformation?.phoneNumber || "");
          setEmail(data.contactInformation?.email || "");
          setAddress(data.address || "");
          setSelectedRegion(data.region || "");
        }
        return data;
      }
    } catch (err) {
      console.error("Failed to load user info", err);
    }
  }, []); // No dependencies ensure this function identity remains stable

  return {
    fullname,
    setFullname,
    phone,
    setPhone,
    email,
    setEmail,
    address,
    setAddress,
    selectedRegion,
    setSelectedRegion,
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
    fetchUserDetails,
    updateTotals,
    isMissingContactDetails,
    deliveryMethod,
    setDeliveryMethod,
  };
};
