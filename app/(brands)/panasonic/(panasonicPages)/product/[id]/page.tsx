"use client";
import React, { use, useEffect, useState } from "react"; // Import 'use' for unwrapping params
import Navbar from "../../../panasonicComponents/Navbar";
import { CgArrowTopRight } from "react-icons/cg";
import { iProduct } from "@/app/lib/models/Product";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { getOrCreateGuestId } from "@/app/lib/getOrCreateGuestId";
import { state } from "@/app/store";
import { Loader2, Trash2 } from "lucide-react";
import { iCart } from "@/app/lib/models/Cart";

const PanasonicProductPage = ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const [product, setProduct] = useState<iProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingQuantity, setUpdatingQuantity] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cartDetails, setCartItem] = useState<iCart>();
  const [quantity, setQuantity] = useState<number>(
    Number(cartDetails?.quantity),
  );
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const guestId = localStorage.getItem("guestId");

    const fetchProduct = async () => {
      const params = new URLSearchParams();
      if (id) params.append("id", id);

      const response = await fetch(`/api/products?${params.toString()}`);
      const data = await response.json();

      if (response.status === 200) {
        const foundProduct = data.products[0];
        setProduct(foundProduct);
        // Return the product so the next function can use it immediately
        return foundProduct;
      }
      return null;
    };

    const checkIfProductIsInCart = async (currentProduct: iProduct) => {
      // Guard clause: if fetchProduct failed or returned nothing, stop here
      if (!currentProduct?._id) return;

      try {
        const params = new URLSearchParams();
        if (userId) {
          params.append("userId", userId);
        } else if (guestId) {
          params.append("guestId", guestId);
        } else {
          return;
        }
        params.append("productId", String(currentProduct._id));
        const response = await fetch(`/api/cart?${params.toString()}`);
        const data = await response.json();

        if (data.error) {
          toast.error("Failed to load cart");
        } else {
          setCartItem(data.items[0]);
          setQuantity(Number(data.items[0]?.quantity));
          console.log("Cart details:", data);
        }
      } catch (error) {
        console.error("Cart check error:", error);
      } finally {
        setLoading(false);
      }
    };

    // The "Master" Orchestrator
    const init = async () => {
      setLoading(true);
      const productData = await fetchProduct(); // Wait for this to finish
      if (productData) {
        await checkIfProductIsInCart(productData); // Pass the fresh data here
      } else {
        setLoading(false);
      }
    };

    init();
  }, [id]);

  useEffect(() => {
    if (quantity === Number(cartDetails?.quantity)) return;
    const updateCartQty = async () => {
      setUpdatingQuantity(true);

      try {
        const response = await fetch("/api/cart", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartItemId: cartDetails?._id,
            quantity: quantity,
            guestId: cartDetails?.guestId,
            userId: cartDetails?.userId,
          }),
        });
        const data = await response.json();
        if (response.status === 200) {
          const newCartItem = data.updatedItem;
          setCartItem(newCartItem);
          setQuantity(newCartItem.quantity);
        }
      } catch (error) {
        console.error("Failed to update quantity", error);
      } finally {
        setUpdatingQuantity(false);
        setIsDeleting(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      updateCartQty();
    }, 500); // 500ms debounce to prevent spamming the API

    return () => clearTimeout(delayDebounceFn);
  }, [quantity, cartDetails]);
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const params = new URLSearchParams();
      params.append("cartId", String(cartDetails?._id));
      if (cartDetails?.guestId)
        params.append("guestId", String(cartDetails?.guestId));
      if (cartDetails?.userId)
        params.append("userId", String(cartDetails?.userId));

      const response = await fetch(`/api/cart?${params.toString()}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setUpdatingQuantity(false);
        state.cartCount = state.cartCount - 1;
        toast.success("Item removed from cart");
        setCartItem(undefined);
      } else {
        setUpdatingQuantity(false);
        console.error("Failed to delete item");
      }
    } catch (error) {
      setIsDeleting(false);
      console.error("Error deleting item:", error);
    } finally {
    }
  };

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
        setCartItem(result.newItem);
        setQuantity(1);
      } else {
        toast.dismiss();
        toast.error("Failed to add to cart");
        console.error("Failed to add to cart:", result.error);
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to add to cart");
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
        <div className="lg:h-full max-h-[80vh] min-h-[50vh] w-full relative bg-white drop-shadow-md flex items-center justify-center border border-black/30 rounded-lg overflow-hidden">
          {/* Tip: use product.image if available in your store */}
          <Image
            src={product.image || "/panasonic.jpg"}
            alt={product.title || "Product Image"}
            fill
            unoptimized
            className="rounded-lg max-h-[70vh] object-contain p-4"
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
            {!cartDetails ? (
              <button
                onClick={addItemToCart}
                className="bg-black text-white px-4 py-4 rounded-lg w-full mt-4"
              >
                Add to Cart
              </button>
            ) : (
              <div className="flex gap-4 items-center">
                <button
                  onClick={() => {
                    setQuantity(Math.max(1, quantity - 1));
                  }}
                  className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
                  disabled={updatingQuantity}
                >
                  -
                </button>
                <div>
                  {updatingQuantity ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <span>{quantity}</span>
                  )}
                </div>

                <button
                  onClick={() => {
                    setQuantity(quantity + 1);
                  }}
                  className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
                  disabled={updatingQuantity}
                >
                  +
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting || updatingQuantity}
                  className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 mt-1 transition-colors disabled:opacity-50"
                  title="Remove item"
                >
                  {isDeleting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  <span className="hidden md:inline">Remove</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanasonicProductPage;
