import { useRouter } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";
import Link from "next/link";
import EditProductForm from "./EditProduct";
import { useEffect, useState } from "react";
import Image from "next/image";
const ProductCard = ({ product }: { product: iProduct }) => {
  const router = useRouter();
  const [showEditProduct, setShowEditProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(product);
  useEffect(() => {
    if (showEditProduct) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    // Cleanup to ensure scroll is restored if component unmounts
    return () => document.body.classList.remove("no-scroll");
  }, [showEditProduct]);

  return (
    <div className="flex flex-col justify-between gap-2 bg-white p-4 md:p-4 w-full rounded-lg shadow-lg border border-black/10">
      {showEditProduct && (
        <EditProductForm
          setShowEditProduct={setShowEditProduct}
          setCurrentProduct={setCurrentProduct}
          currentProduct={currentProduct}
        />
      )}
      <div>
        <div className="w-full h-40 md:h-52 bg-gray-100 flex items-center border justify-center rounded-lg mb-2 relative">
          <Image
            src={currentProduct.image || "/panasonic.jpg"}
            alt={currentProduct.title || "Product"}
            fill
            unoptimized
            className="object-cover rounded-lg"
          />
        </div>
        <span className="md:text-lg font-medium text-black">
          {currentProduct.title}
        </span>
      </div>
      <div className="flex flex-col w-full">
        <span className="text-gray-600">
          {" "}
          ₦{currentProduct.dealerPrice.toLocaleString()}
        </span>
        <button
          className="mt-4 bg-black text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-zinc-800 transition-colors text-center"
          onClick={() => setShowEditProduct(true)}
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
