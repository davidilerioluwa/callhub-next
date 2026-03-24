"use client";
import React, { useEffect, useState } from "react";
import { airConditioners } from "../store/ac";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import ProductCard from "../panasonicComponents/ProductCard";

const AirConditioners = () => {
  const router = useRouter();
  const [products, setProducts] = useState<iProduct[]>([]);
  console.log(products);

  useEffect(() => {
    const fetchProducts = async () => {
      const params = new URLSearchParams();
      params.append("category", String("AC"));
      const response = await fetch(`/api/products?${params.toString()}`);
      try {
        const data = await response.json();
        if (response.status === 200) {
          setProducts(data.products);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div className="flex flex-col justify-center items-center w-full bg-gray-50">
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
