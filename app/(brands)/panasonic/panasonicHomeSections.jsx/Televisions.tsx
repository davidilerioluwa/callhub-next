import React, { useEffect, useState } from "react";
import { panasonicTVs } from "../store/tv";
import { useRouter } from "next/navigation";
import ProductCard from "../panasonicComponents/ProductCard";
import { iProduct } from "@/app/lib/models/Product";

const Televisions = ({
  displaySections,
  setDisplaySections,
  setLoading,
  loading,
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
      params.append("category", String("TV"));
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
    displaySections.TV ||
    Object.values(displaySections).every((value) => value === false)
      ? "flex"
      : "hidden"
  } 
  flex-col justify-center items-center w-full bg-gray-50
`}
    >
      <div className=" flex flex-col justify-center items-center w-full">
        <div className="mx-auto w-fit">
          <h2 className="text-2xl font-bold mb-6">Televisions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
            {products.map((tv) => (
              <ProductCard key={String(tv._id)} product={tv} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Televisions;
