"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "../panasonicComponents/ProductCard";
import { iProduct } from "@/app/lib/models/Product";
// Import the type we defined in Home
import { DisplaySectionsState } from "../page";

interface TelevisionsProps {
  displaySections: DisplaySectionsState;
  setDisplaySections: React.Dispatch<
    React.SetStateAction<DisplaySectionsState>
  >;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const Televisions: React.FC<TelevisionsProps> = ({
  displaySections,
  setDisplaySections,
  setLoading,
  loading,
}) => {
  const router = useRouter();
  const [products, setProducts] = useState<iProduct[]>([]);

  useEffect(() => {
    // Only fetch if loading is true (triggered by the filter/initial load)
    if (!loading) return;

    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams();
        params.append("category", "TV");

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Failed to fetch TVs:", error);
      } finally {
        // Always turn off loading, even on error
        setLoading(false);
      }
    };

    fetchProducts();
  }, [loading, setLoading]);

  // Determine visibility: Show if TV is active OR if no categories are active
  const isFiltering = Object.values(displaySections).some(Boolean);
  const isVisible = displaySections.TV || !isFiltering;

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
            <h2 className="text-2xl font-bold text-black">Televisions</h2>
            <span className="text-sm text-gray-500">
              {products.length} Products
            </span>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
              {products.map((tv) => (
                <ProductCard key={String(tv._id)} product={tv} />
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-gray-400">
              No televisions found in this price range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Televisions;
