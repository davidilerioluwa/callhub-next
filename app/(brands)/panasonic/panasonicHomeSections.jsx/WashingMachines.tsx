"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import ProductCard from "../panasonicComponents/ProductCard";
// Import the shared type from your Home component
import { DisplaySectionsState } from "../page";

interface WashingMachinesProps {
  displaySections: DisplaySectionsState;
  setDisplaySections: React.Dispatch<
    React.SetStateAction<DisplaySectionsState>
  >;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const WashingMachines: React.FC<WashingMachinesProps> = ({
  displaySections,
  setDisplaySections,
  loading,
  setLoading,
}) => {
  const router = useRouter();
  const [products, setProducts] = useState<iProduct[]>([]);

  useEffect(() => {
    // Only trigger fetch when loading is explicitly true
    if (!loading) return;

    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams();
        // Matching the category name expected by your API
        params.append("category", "Washing Machine");

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Error fetching Washing Machine products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [loading, setLoading]);

  // Visibility logic
  const isFiltering = Object.values(displaySections).some(Boolean);
  const isVisible = displaySections.WashingMachines || !isFiltering;

  return (
    <div
      className={`
        w-full bg-gray-50 flex-col justify-center items-center
        ${!isVisible || loading ? "hidden" : "flex"}
      `}
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div className="mx-auto w-full">
          <div className="flex items-center justify-between mb-6 border-b pb-2">
            <h2 className="text-2xl font-bold text-black">Washing Machines</h2>
            <span className="text-sm text-gray-500">
              {products.length} Products
            </span>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
              {products.map((item) => (
                <ProductCard key={String(item._id)} product={item} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
              No Washing Machines found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WashingMachines;
