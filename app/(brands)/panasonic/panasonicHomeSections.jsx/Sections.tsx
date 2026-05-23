"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import ProductCard from "../panasonicComponents/ProductCard";
import { useSnapshot } from "valtio";
import { state, DisplaySectionsState } from "@/app/store";

interface AirConditionersProps {
  loading: boolean;
  category: { category: string; label: string; items: iProduct[] };
}

const ProductsSection: React.FC<AirConditionersProps> = ({
  loading,
  category,
}) => {
  const snap = useSnapshot(state);

  useEffect(() => {
    // Only trigger fetch when loading is explicitly true (initial load or filter change)
    if (!loading) return;

    const fetchProducts = async () => {};

    fetchProducts();
  }, [loading, snap.priceRange]);

  return (
    <div
      className={`
        w-full bg-gray-50 flex-col justify-center items-center
        ${loading ? "hidden" : "flex"}
      `}
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div className="mx-auto w-full">
          <div className="flex items-center justify-between mb-6 border-b pb-2">
            <h2 className="text-2xl font-bold text-black">{category.label}</h2>
            <div className="flex flex-col items-end">
              <span className="text-sm text-gray-500">
                {category.items.length} Products
              </span>
              <span className="text-[10px] text-blue-600 font-medium">
                ₦{snap.priceRange[0].toLocaleString()} - ₦
                {snap.priceRange[1].toLocaleString()}
              </span>
            </div>
          </div>

          {category.items.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
              {category.items.map((ac) => (
                <ProductCard key={String(ac._id)} product={ac} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
              No Air Conditioners found within this price range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsSection;
