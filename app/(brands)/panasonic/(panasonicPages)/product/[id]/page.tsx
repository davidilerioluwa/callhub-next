"use client";
import React, { use, useEffect, useState } from "react"; // Import 'use' for unwrapping params
import Navbar from "../../../panasonicComponents/Navbar";
import { CgArrowTopRight } from "react-icons/cg";
import { iProduct } from "@/app/lib/models/Product";
import Link from "next/link";
import { toast } from "sonner";
import { getOrCreateGuestId } from "@/app/lib/getOrCreateGuestId";
import { state } from "@/app/store";
import { Loader2 } from "lucide-react";

const PanasonicProductPage = ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const [product, setProduct] = useState<iProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  useEffect(() => {
    const fetchProduct = async () => {
      const params = new URLSearchParams();
      if (id) params.append("id", id);
      const response = await fetch(`/api/products?${params.toString()}`);
      try {
        const data = await response.json();

        if (response.status === 200) {
          setProduct(data.products[0]);
          setLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [id]);

  const addItemToCart = async () => {
    const guestId = await getOrCreateGuestId();
    const userId = localStorage.getItem("userId");
    if (!guestId && !userId) return; // Safety check for SSR
    try {
      toast.loading("adding Item to cart");
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...(userId && { userId: userId }),
          ...(guestId && { guestId: guestId }),
          productId: product?._id,
          title: product?.title,
          price: product?.dealerPrice,
          quantity: 1,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.dismiss();
        toast.success(`Successfully added to cart for Guest`);
        state.cartCount = result.items.length;
      } else {
        toast.dismiss();
        console.error("Failed to add to cart:", result.error);
      }
    } catch (error) {
      toast.dismiss();
      console.error("Network error adding to cart:", error);
    }
  };

  if (loading)
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  if (!product) {
    return <div className="pt-28 text-center">Product not found</div>;
  }

  return (
    <div className="w-full lg:h-screen bg-gray-50/20 text-black">
      <Navbar />
      <div className="grid md:grid-cols-2 gap-6 md:gap-20 pt-28 px-6 md:px-20 pb-20 h-full w-full ">
        <div className="lg:h-full max-h-[80vh] bg-white  drop-shadow-md  flex items-center justify-center border border-black/30 rounded-lg">
          {/* Tip: use product.image if available in your store */}
          <img
            src={product.image || "panasonic.jpg"}
            alt={product.title}
            className="rounded-lg max-h-[70vh] h-full object-contain"
          />
        </div>

        <div className="flex flex-col items-start gap-6 max-h-[80vh]">
          <div>
            <h2 className="text-xl font-semibold">{product.title}</h2>
            <span className="text-sm font-bold text-gray-600">
              ₦{product.dealerPrice.toLocaleString()}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-medium">Description</h2>
            <div className="flex flex-col gap-2">
              <span>{product.description}</span>
              <span className="font-medium">
                Model Code: {product.productCode}
              </span>
              {product.country && (
                <span className="font-medium">
                  Country Of Origin: {product.country}
                </span>
              )}
              {product.productLink && (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={product.productLink}
                  className="text-blue-700 underline cursor-pointer flex items-center gap-1"
                >
                  <span>View full product specifications</span>
                  <CgArrowTopRight />
                </Link>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-end h-full w-full mt-4">
            {/* <button className="bg-black text-white px-4 py-4 rounded-lg w-full">
              Buy Now
            </button> */}
            <button
              className="bg-black text-white px-4 py-4 rounded-lg w-full mt-4"
              onClick={() => addItemToCart()}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanasonicProductPage;
