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
  Pencil,
} from "lucide-react";
import { toast } from "sonner";
import { IUser } from "@/app/lib/models/User";
import ShippingDetails from "../cart/components/ShippingDetails";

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

const Profile = () => {
  // Individual States
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [showShippingDetails, setShowShippingDetails] = useState(false);

  // 1. GET: Fetch details on mount

  const isMissingShippingDetails = !(
    fullname &&
    phone &&
    address &&
    email &&
    selectedRegion
  );
  const isMissingContactDetails = !(fullname && phone && email);
  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");
    console.log("userId:", userId);
    console.log("guestId:", guestId);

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
        setLoading(false);
        if (res.ok) {
          const data: IUser = await res.json();
          if (data) {
            console.log(data);
            setFullname(data.contactInformation?.fullname || "");
            setPhone(data.contactInformation?.phoneNumber || "");
            setEmail(data.contactInformation?.email || "");
            setAddress(data.address || "");
            setSelectedRegion(data.region || "");
          }
        }
      } catch (err) {
        console.error("Failed to load user info", err);
      } finally {
        setFetching(false);
      }
    };
    fetchUserDetails();
  }, [showShippingDetails]);

  // 2. POST: Handle Submission
  if (loading)
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  return (
    <div className="w-full flex flex-col md:flex-row gap-4 mt-28 px-6 md:px-12">
      {showShippingDetails && (
        <ShippingDetails setShowShippingDetails={setShowShippingDetails} />
      )}
      <div className="bg-black text-white flex flex-col gap-2 md:gap-4 w-full md:w-fit  p-8 rounded-xl relative">
        <span
          className="absolute top-8 right-8"
          onClick={() => setShowShippingDetails(true)}
        >
          <Pencil />
        </span>

        <div>
          <p className="text-sm md:text-md  uppercase  tracking-tighter text-gray-200">
            Full Name
          </p>
          <p className=" font-semibold text-lg md:text-xl">{fullname}</p>
        </div>
        <div>
          <p className="text-sm md:text-md uppercase  tracking-tighter">
            Email
          </p>
          <p className="font-semibold text-lg md:text-xl">{email}</p>
        </div>
        <div>
          <p className="text-sm md:text-md uppercase tracking-tighter">
            Phone Number
          </p>
          <p className=" font-semibold text-lg md:text-xl">{phone}</p>
        </div>
      </div>
      <div className="bg-black w-full text-white flex flex-col gap-2 md:gap-4  p-8 rounded-xl relative">
        <span
          className="absolute top-8 right-8"
          onClick={() => setShowShippingDetails(true)}
        >
          <Pencil />
        </span>
        <h3 className="text-sm md:text-md uppercase tracking-tighter">
          Shipping Address
        </h3>
        <p className="text-lg leading-relaxed">
          {address}
          <br />
          <span className="font-bold capitalize">{selectedRegion}</span>
        </p>
      </div>
    </div>
  );
};

export default Profile;
