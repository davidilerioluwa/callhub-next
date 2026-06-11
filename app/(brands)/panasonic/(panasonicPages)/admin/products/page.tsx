"use client";
import React, { useEffect, useState } from "react";
import { getUserSession } from "@/lib/utils/auth/session";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSnapshot } from "valtio";
import { state } from "@/app/store";
import Section from "./components/Section";
import { Plus } from "lucide-react";
import EditProductForm from "./components/EditProduct";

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
  const [isPanelOpen, setIsPanelOpen] = useState(false);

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
        <div className="flex justify-end px-6 mb-6 md:px-20">
          <button
            onClick={() => setIsPanelOpen(true)}
            className="flex items-center gap-2 px-4 py-3  font-medium text-white transition-colors bg-black rounded-lg shadow-sm hover:bg-zinc-800"
          >
            <Plus className="w-4 h-4" />
            Create New Product
          </button>
        </div>

        {PANASONIC_CATEGORIES.map((category) => (
          <Section
            key={category.id}
            category={category.id}
            label={category.label}
          />
        ))}
      </div>

      <button
        onClick={() => setIsPanelOpen(true)}
        className="fixed bottom-20 right-12 z-50 flex items-center justify-center p-4 text-white transition-colors bg-black rounded-full shadow-lg hover:bg-zinc-800"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Uncomment and adjust the component below to render your panel */}
      {isPanelOpen && (
        <EditProductForm
          setShowEditProduct={setIsPanelOpen}
          currentProduct={{} as any}
          setCurrentProduct={() => {}}
        />
      )}
    </div>
  );
};

export default page;
