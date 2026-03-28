"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import ProductCard from "../panasonicComponents/ProductCard";
import { useSnapshot } from "valtio";
import { state, DisplaySectionsState } from "@/app/store";

interface WashingMachinesProps {
  displaySections: DisplaySectionsState;
  loading: boolean;
  setLoading: (val: boolean) => void;
}

const WashingMachines: React.FC<WashingMachinesProps> = ({
  displaySections,
  loading,
  setLoading,
}) => {
  const router = useRouter();
  const snap = useSnapshot(state); // Access global priceRange
  const [products, setProducts] = useState<iProduct[]>([]);
  const [individualLoading, setIndividualLoading] = useState(true);

  useEffect(() => {
    // Only trigger fetch when loading is explicitly true
    if (!loading) return;

    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams();
        // Ensure this matches your specific database category name
        params.append("category", "Washing Machine");

        // Add global price filters to the request
        params.append("minPrice", String(snap.priceRange[0]));
        params.append("maxPrice", String(snap.priceRange[1]));

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Error fetching Washing Machine products:", error);
      } finally {
        // Turn off global loading
        setLoading(false);
        setIndividualLoading(false);
      }
    };

    fetchProducts();
  }, [loading, setLoading, snap.priceRange]);

  // Determine visibility: Show if 'WashingMachines' filter is on OR if no filters are selected
  const isFiltering = Object.values(displaySections).some(Boolean);
  const isVisible = displaySections.WashingMachines || !isFiltering;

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
            <h2 className="text-2xl font-bold text-black">Washing Machines</h2>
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
              {products.map((item) => (
                <ProductCard key={String(item._id)} product={item} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
              No Washing Machines found within this price range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WashingMachines;
