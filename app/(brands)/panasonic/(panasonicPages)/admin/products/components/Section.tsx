import { iProduct } from "@/app/lib/models/Product";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const Section = ({ category, label }: { category: string; label: string }) => {
  const [products, setProducts] = useState<iProduct[]>([]);
  useEffect(
    () => {
      // Only fetch if loading is true (triggered by filter or initial mount)
      // if (!loading) return;

      const fetchProducts = async () => {
        try {
          const params = new URLSearchParams();
          params.append("category", category);

          // Append global price range from Valtio store
          // params.append("minPrice", String(snap.priceRange[0]));
          // params.append("maxPrice", String(snap.priceRange[1]));

          const response = await fetch(`/api/products?${params.toString()}`);
          const data = await response.json();
          if (category === "WashingMachines") {
            console.log(data);
          }
          if (response.ok) {
            setProducts(data.products || []);
          }
        } catch (error) {
          console.error("Failed to fetch TVs:", error);
        } finally {
          // Always turn off global loading state
          // setLoading(false);
          // setIndividualLoading(false);
        }
      };

      fetchProducts();
    },
    [
      // loading, setLoading, snap.priceRange
    ],
  );
  return (
    <div className="flex flex-col justify-center items-center w-full px-4 md:px-20 pb-12">
      <div className="flex items-center justify-between mb-6 border-b pb-6 w-full">
        <h2 className="text-2xl font-bold text-black">{label}</h2>
        <div className="flex flex-col items-end">
          <span className="text-sm text-gray-500">
            {products.length} Products
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
        {products.map((product) => (
          <ProductCard product={product} key={String(product._id)} />
        ))}
      </div>
    </div>
  );
};

export default Section;
