"use client";
import React, { useEffect, useState } from "react";
import {
  X,
  MapPin,
  User,
  ChevronRight,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { IUser } from "@/app/lib/models/User";

export const regions = [
  { id: "agege", label: "Agege", price: 25000 },
  { id: "ajeromi-ifelodun", label: "Ajeromi-Ifelodun", price: 25000 },
  { id: "alimosho", label: "Alimosho", price: 25000 },
  { id: "amuwo-odofin", label: "Amuwo-Odofin", price: 40000 },
  { id: "apapa", label: "Apapa", price: 40000 },
  { id: "badagry", label: "Badagry", price: 40000 },
  { id: "epe", label: "Epe", price: 25000 },
  { id: "eti-osa", label: "Eti-Osa", price: 20000 },
  { id: "ibeju-lekki", label: "Ibeju-Lekki", price: 20000 },
  { id: "ifako-ijaiye", label: "Ifako-Ijaiye", price: 25000 },
  { id: "ikeja", label: "Ikeja", price: 25000 },
  { id: "ikorodu", label: "Ikorodu", price: 40000 },
  { id: "kosofe", label: "Kosofe", price: 25000 },
  { id: "lagos-island", label: "Lagos Island", price: 20000 },
  { id: "lagos-mainland", label: "Lagos Mainland", price: 25000 },
  { id: "mushin", label: "Mushin", price: 25000 },
  { id: "ojo", label: "Ojo", price: 25000 },
  { id: "oshodi-isolo", label: "Oshodi-Isolo", price: 25000 },
  { id: "shomolu", label: "Shomolu", price: 25000 },
  { id: "surulere", label: "Surulere", price: 25000 },
  { id: "abuja", label: "Abuja", price: 12000 },
  { id: "port-harcourt", label: "Port Harcourt", price: 15000 },
  { id: "kano", label: "Kano", price: 18000 },
];

interface ShippingProps {
  setShowShippingDetails: React.Dispatch<React.SetStateAction<boolean>>;
  fetchUserDetailsInPageTsx?: () => Promise<IUser>;
  deliveryMethod?: string;
}

const ShippingDetails = ({
  setShowShippingDetails,
  fetchUserDetailsInPageTsx,
  deliveryMethod,
}: ShippingProps) => {
  // Individual States
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  // Status States
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // 1. GET: Fetch details on mount
  const guestId = localStorage.getItem("guestId");
  const userId = localStorage.getItem("userId");
  const isMissingShippingDetails = !(
    fullname &&
    phone &&
    address &&
    email &&
    selectedRegion
  );
  const isMissingContactDetails = !(fullname && phone && email);
  useEffect(() => {
    if (!guestId && !userId) return;

    const fetchUserDetails = async () => {
      setFetching(true);
      try {
        const identifier = userId
          ? `userId=${userId}`
          : guestId
            ? `guestId=${guestId}`
            : "";
        const res = await fetch(`/api/profile?${identifier}`);
        if (res.ok) {
          const user: IUser = await res.json();
          if (user) {
            setFullname(user.contactInformation?.fullname || "");
            setPhone(user.contactInformation?.phoneNumber || "");
            setEmail(user.contactInformation?.email || "");
            setAddress(user.address || "");
            setSelectedRegion(user.region || "");
          }
        }
      } catch (err) {
        console.error("Failed to load user info", err);
      } finally {
        setFetching(false);
      }
    };
    fetchUserDetails();
  }, [guestId, userId]);

  // 2. POST: Handle Submission
  const handleSubmit = async () => {
    setLoading(true);

    // Bundle individual states into the expected API format
    const payload = {
      fullname,
      phoneNumber: phone,
      email,
      address,
      region: selectedRegion,
      state: "Lagos",
      ...(userId && { userId: userId }),
      ...(guestId && { guestId: guestId }),
      deliveryMethod,
    };

    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log(response);

      if (response.ok) {
        const regionData = regions.find((r) => r.id === selectedRegion);
        setShowShippingDetails(false);
        toast.success("Your Shipping Details has been sucessfully Updated");
      } else {
        alert("Something went wrong saving your details.");
      }
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Delivery Details
            </h2>
            <p className="text-sm text-gray-500">
              Update your shipping information below
            </p>
          </div>
          <button
            onClick={() => setShowShippingDetails(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-900 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {fetching ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Loader2 className="animate-spin mb-2" />
              <p className="text-sm">Retrieving your profile...</p>
            </div>
          ) : (
            <>
              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <User size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Contact Info
                  </span>
                </div>
                <div className="flex flex-col md::grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-3 border col-span-1 border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                  />
                  <div className="col-span-2">
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="Email Address"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div
                className={`space-y-4    ${deliveryMethod === "pickup" && "hidden"}  `}
              >
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Delivery Address
                  </span>
                </div>
                <div className="space-y-4">
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black appearance-none cursor-pointer"
                  >
                    <option value="">Select Region</option>
                    {regions.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.label} — ₦{loc.price.toLocaleString()}
                      </option>
                    ))}
                  </select>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street Address, House No, Landmarks..."
                    rows={3}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50/50 border-t border-gray-100 mt-2">
          <button
            onClick={handleSubmit}
            disabled={
              loading ||
              (deliveryMethod === "pickup" && isMissingContactDetails) ||
              (deliveryMethod === "homeDelivery" && isMissingShippingDetails)
            }
            className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              "Confirm Details"
            )}
            {!loading && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingDetails;
