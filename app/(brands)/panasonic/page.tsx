"use client";
import React, { useEffect, useState, Suspense } from "react";
import Image from "next/image";

import Televisions from "./panasonicHomeSections.jsx/Televisions";
import WashingMachines from "./panasonicHomeSections.jsx/WashingMachines";
import PanasonicFilter from "./panasonicComponents/PanasonicFilter";
import Loading from "./panasonicComponents/Loading";
import TopSideBar from "./panasonicComponents/TopSideBar";
import { FiFilter } from "react-icons/fi";
import { useSnapshot } from "valtio";
import { state, BrandCategory } from "@/app/store";
import { useRouter, useSearchParams } from "next/navigation";
import { groupProductsByCategory } from "./utils";
import { iProduct } from "@/app/lib/models/Product";
import { brandCategories } from "@/app/brandCategories";
import ProductsSection from "./panasonicHomeSections.jsx/Sections";

const PanasonicPage: React.FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Home />
    </Suspense>
  );
};

export default PanasonicPage;

const Home: React.FC = () => {
  const [showFilterMobile, setShowFilterMobile] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<
    { category: string; label: string; items: iProduct[] }[]
  >([]);
  const router = useRouter();
  const snap = useSnapshot(state);

  // Initialize store with brand categories on mount
  useEffect(() => {
    state.loading = true;
    const userId = localStorage.getItem("userId");
    console.log(userId);
  }, []);

  useEffect(() => {
    // 1. Create an async function inside the effect
    const fetchProducts = async () => {
      state.loading = true;
      try {
        // 2. Pull the values dynamically from the URL, providing fallbacks if they don't exist
        const categories = searchParams.getAll("category");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        const activeCategories = categories.length > 0 ? categories : [];

        const params = new URLSearchParams();
        activeCategories.forEach((cat) => {
          params.append("category", cat);
        });
        {
          minPrice && params.append("minPrice", minPrice);
        }
        {
          maxPrice && params.append("maxPrice", maxPrice);
        }

        if (params.toString())
          window.scrollTo({ top: window.innerHeight - 30, behavior: "smooth" });

        const response = await fetch(`/api/products?${params.toString()}`);
        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        state.loading = false;
        const groupedData = groupProductsByCategory(data);
        setLoading(false);
        setProducts(groupedData);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    // 5. Fire off the request
    fetchProducts();

    // Dependency array tracks searchParams so it re-runs whenever the URL changes
  }, [searchParams]);

  // Determine if any filter is active.
  // If false, all sections with a component will render.
  const isFiltering = Object.values(snap.displaySections).some(Boolean);

  return (
    <div className="text-black">
      {/* Sidebar Overlay */}
      {/* {snap.showSideBar && <TopSideBar />} */}

      {/* Hero Section */}
      <div className="h-screen flex items-center justify-center relative py-20 w-full">
        <div className="absolute w-full h-full inset-0">
          <Image
            src="/panasonic/panasonicBackgroundMobile.jpeg"
            alt="Panasonic Mobile"
            fill
            priority
            className="object-cover md:hidden"
          />
          <Image
            src="/backgroundPanasonic.jpeg"
            alt="Panasonic Desktop"
            fill
            priority
            className="object-cover hidden md:block"
          />
        </div>

        <div className="h-full md:pt-20 pb-10 px-6 md:px-10 lg:px-20 flex flex-col items-start justify-center gap-8 relative z-10 w-full">
          <div>
            <span className="text-sm text-blue-700 font-medium">
              *Callhub's official partner store for Panasonic
            </span>
            <div className="text-3xl md:text-4xl lg:text-6xl text-left font-semibold text-black w-4/5 lg:w-1/2 leading-tight">
              Perfecting Your Atmosphere. Mastered Comfort.
            </div>
          </div>

          <div className="grid grid-cols-2 lg:flex flex-wrap gap-4">
            {brandCategories.panasonic.map((cat) => (
              <div
                key={cat.category}
                onClick={() => {
                  setShowFilterMobile(false);
                  router.push(`/panasonic/?category=${cat.category}`);
                }}
                className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg cursor-pointer hover:bg-white/70 transition-all border border-transparent hover:border-blue-500"
              >
                <span className="sm:text-lg font-medium text-center px-2">
                  {cat.label}
                </span>
                <Image
                  src={cat.img}
                  alt={cat.label}
                  width={80}
                  height={80}
                  className="h-20 object-contain w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <div
        className="sticky top-0 py-4 px-4 flex justify-between items-center border-y border-gray-300 bg-white/80 backdrop-blur-lg md:hidden z-30 cursor-pointer"
        onClick={() => {
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
          setShowFilterMobile(!showFilterMobile);
        }}
      >
        <h2 className="text-lg font-semibold">Filter</h2>
        <span className="text-2xl">
          <FiFilter />
        </span>
      </div>

      {snap.loading && <Loading />}

      <div className="w-full min-h-screen flex flex-col md:flex-row gap-8 px-4 md:px-10 lg:px-12 bg-gray-50 pb-20 pt-10 md:pt-20">
        <PanasonicFilter
          displaySections={snap.displaySections}
          showFilterMobile={showFilterMobile}
          setShowFilterMobile={setShowFilterMobile}
          loading={snap.loading}
        />

        <div className="flex flex-col gap-10 flex-1">
          {products.map((category) => (
            <ProductsSection
              loading={snap.loading}
              category={category}
              key={category.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
