"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "../panasonicComponents/ProductCard";
import { iProduct } from "@/app/lib/models/Product";
import { useSnapshot } from "valtio";
import { state, DisplaySectionsState } from "@/app/store";

interface TelevisionsProps {
  displaySections: DisplaySectionsState;
  loading: boolean;
  setLoading: (val: boolean) => void;
}

const Televisions: React.FC<TelevisionsProps> = ({
  displaySections,
  setLoading,
  loading,
}) => {
  const router = useRouter();
  const snap = useSnapshot(state); // Access global priceRange
  const [products, setProducts] = useState<iProduct[]>([]);
  const [individualLoading, setIndividualLoading] = useState(true);

  useEffect(() => {
    // Only fetch if loading is true (triggered by filter or initial mount)
    if (!loading) return;

    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams();
        params.append("category", "TV");

        // Append global price range from Valtio store
        params.append("minPrice", String(snap.priceRange[0]));
        params.append("maxPrice", String(snap.priceRange[1]));

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Failed to fetch TVs:", error);
      } finally {
        // Always turn off global loading state
        setLoading(false);
        setIndividualLoading(false);
      }
    };

    fetchProducts();
  }, [loading, setLoading, snap.priceRange]);

  // Determine visibility: Show if TV is active OR if no specific category is active
  const isFiltering = Object.values(displaySections).some(Boolean);
  const isVisible = displaySections.TV || !isFiltering;

  return (
    <div
      className={`
        w-full bg-gray-50 flex-col justify-center items-center
        ${!isVisible || loading || individualLoading ? "hidden" : "flex"}
      `}
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div className="mx-auto w-full">
          <div className="flex items-center justify-between mb-6 border-b pb-2">
            <h2 className="text-2xl font-bold text-black">Televisions</h2>
            <div className="flex flex-col items-end">
              <span className="text-sm text-gray-500">
                {products.length} Products
              </span>
              <span className="text-[10px] text-blue-600 font-medium">
                ₦{snap.priceRange[0].toLocaleString()} - ₦
                {snap.priceRange[1].toLocaleString()}
              </span>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
              {products.map((tv) => (
                <ProductCard key={String(tv._id)} product={tv} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
              No televisions found in this price range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Televisions;
