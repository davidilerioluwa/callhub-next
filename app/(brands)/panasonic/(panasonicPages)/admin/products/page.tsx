"use client";
import React, { useEffect, useState } from "react";
import { getUserSession } from "@/lib/utils/auth/session";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSnapshot } from "valtio";
import { state } from "@/app/store";
import Section from "./components/Section";
const PANASONIC_CATEGORIES = [
  {
    id: "AC",
    label: "Air Conditioners",
    img: "panasonic/panasonicAc.png",
  },
  {
    id: "TV",
    label: "Televisions",
    img: "panasonic/panasonicTv.png",
  },
  {
    id: "Washing Machine",
    label: "Washing Machines",
    img: "panasonic/panasonicHomeAppliances.png",
  },
  {
    id: "HomeAppliances",
    label: "Home Appliances",
    component: null,
    img: "panasonic/panasonicAc.png",
  },
];

const page = () => {
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const snap = useSnapshot(state);
  const getProducts = async () => {
    const user = await getUserSession();
    if (user.accountRole === "admin") {
    } else if (user.accountRole === "user") {
      toast.error("You are not authorized to view this page");
      router.push("/panasonic");
    } else {
      router.push("/auth/login");
    }
  };
  useEffect(() => {
    getProducts();
  }, []);
  return (
    <div>
      <div className="flex flex-col pt-28">
        {PANASONIC_CATEGORIES.map((category) => (
          <Section
            key={category.id}
            category={category.id}
            label={category.label}
          />
        ))}
      </div>
    </div>
  );
};

export default page;
