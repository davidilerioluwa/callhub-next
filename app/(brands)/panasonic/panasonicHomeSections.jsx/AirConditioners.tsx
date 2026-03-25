"use client";
import React, { useEffect, useState } from "react";
import { airConditioners } from "../store/ac";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import ProductCard from "../panasonicComponents/ProductCard";

const AirConditioners = ({
  displaySections,
  setDisplaySections,
  loading,
  setLoading,
}: {
  displaySections: {
    AC: boolean;
    TV: boolean;
    BLENDER: boolean;
  };
  setDisplaySections: React.Dispatch<
    React.SetStateAction<{
      AC: boolean;
      TV: boolean;
      BLENDER: boolean;
    }>
  >;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const router = useRouter();
  const [products, setProducts] = useState<iProduct[]>([]);
  useEffect(() => {
    const fetchProducts = async () => {
      const params = new URLSearchParams();
      params.append("category", String("AC"));
      const response = await fetch(`/api/products?${params.toString()}`);
      try {
        const data = await response.json();
        if (response.status === 200) {
          setProducts(data.products);
          setLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, [loading]);
  return (
    <div
      className={`
        ${loading && "hidden"}
  ${
    displaySections.AC ||
    Object.values(displaySections).every((value) => value === false)
      ? "flex"
      : "hidden"
  } 
  flex-col justify-center items-center w-full bg-gray-50
`}
    >
      <div className=" flex flex-col justify-center items-center w-full">
        <div className="mx-auto w-fit">
          <h2 className="text-2xl font-bold mb-6">Air Conditioners</h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
            {products.map((ac) => (
              <ProductCard key={String(ac._id)} product={ac} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirConditioners;
