import React from "react";
import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
// import { syncLocalImagesToCloudinary } from "@/app/uploadImages";
// import { repairProductData } from "@/app/lib/repairDb";

// Define the interface for the props based on your data structure
interface ACCardProps {
  ac: {
    id: string | number;
    productName: string;
    dealerPrice: string | number;
  };
}

const ProductCard = ({ product }: { product: iProduct }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col justify-between gap-2 bg-white p-4 md:p-4 w-fit rounded-lg shadow-lg border border-black/10">
      <div>
        <div className="w-full h-40 md:h-52 bg-gray-100 flex items-center justify-center rounded-lg">
          <img
            src={product.image || "panasonic.jpg"}
            alt={product.title}
            className="object-cover h-full w-full"
          />
        </div>
        <span className="md:text-lg font-medium text-black">
          {product.title}
        </span>
      </div>
      <div className="flex flex-col w-full">
        <span className="text-gray-600">
          {" "}
          ₦{product.dealerPrice.toLocaleString()}
        </span>
        <button
          className="mt-4 bg-black text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-zinc-800 transition-colors"
          onClick={
            () => router.push(`/panasonic/product/${product.serialNumber}`)
            // syncLocalImagesToCloudinary()
            // () => repairProductData()
          }
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
