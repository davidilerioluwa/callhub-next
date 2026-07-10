"use client";
import { iCart } from "@/app/lib/models/Cart";
import { iProduct } from "@/app/lib/models/Product";
import { updateCartState } from "@/app/lib/utils/updateCartState";
import { TableCell, TableRow } from "@/components/ui/table";
import { Loader2, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const CartItem = ({
  item,
  updateTotals,
  updatingQuantity,
  setUpdatingQuantity,
  setUpdatingCheckout,
  itemIndex,
  setCartItems,
}: {
  item: iCart;
  updateTotals: (amount: number, productId: string) => void;
  updatingQuantity: boolean;
  setUpdatingQuantity: React.Dispatch<React.SetStateAction<boolean>>;
  setUpdatingCheckout: React.Dispatch<React.SetStateAction<boolean>>;
  itemIndex: number;
  setCartItems: React.Dispatch<React.SetStateAction<iCart[]>>;
}) => {
  const [product, setProduct] = useState<iProduct | null>(null);
  const [quantity, setQuantity] = useState(Number(item?.quantity));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const params = new URLSearchParams();
      if (item.productId) params.append("id", String(item.productId));
      const response = await fetch(`/api/products?${params.toString()}`);
      try {
        const data = await response.json();
        if (response.status === 200) {
          setProduct(data.products[0]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [item]);

  // Update DB when quantity changes
  useEffect(() => {
    // Prevent API call on initial mount if quantity hasn't changed

    if (quantity === Number(item.quantity)) return;
    setUpdatingCheckout(true);
    const updateCartQty = async () => {
      setUpdatingQuantity(true);
      try {
        const response = await fetch("/api/cart", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartItemId: item._id,
            quantity: quantity,
            guestId: item.guestId,
            userId: item.userId,
          }),
        });
        const data = await response.json();
        if (response.status === 200) {
          const newCartItem = data.updatedItem;
          setCartItems((prevItems) =>
            prevItems.map((item, i) => (i === itemIndex ? newCartItem : item)),
          );
        }
      } catch (error) {
        console.error("Failed to update quantity", error);
      } finally {
        setUpdatingQuantity(false);
        setUpdatingCheckout(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      updateCartQty();
    }, 500); // 500ms debounce to prevent spamming the API

    return () => clearTimeout(delayDebounceFn);
  }, [quantity]);

  useEffect(() => {
    updateTotals(
      quantity * Number(product?.dealerPrice),
      String(item.productId),
    );
  }, [quantity, product]);

  const handleDelete = async () => {
    setIsDeleting(true);
    setUpdatingCheckout(true);
    try {
      const params = new URLSearchParams();
      params.append("cartId", String(item._id));
      if (item.guestId) params.append("guestId", String(item.guestId));
      if (item.userId) params.append("userId", String(item.userId));

      const response = await fetch(`/api/cart?${params.toString()}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Remove from local state
        setCartItems((prev) => prev.filter((_, i) => i !== itemIndex));
        updateCartState();

        // Clear its total contribution
        updateTotals(0, String(item.productId));
      } else {
        console.error("Failed to delete item");
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setIsDeleting(false);
      setUpdatingCheckout(false);
    }
  };

  return (
    <TableRow className="bg-white border border-gray-100 rounded-lg group">
      <TableCell className="py-6 md:py-4">
        <div className="flex items-center gap-4 md:gap-6">
          <Image
            width={96}
            height={96}
            unoptimized
            className="w-20 h-20 md:w-24 md:h-24 object-cover bg-gray-50 border border-gray-100 rounded-xl flex-shrink-0"
            src={product?.image || "/panasonic.jpg"}
            alt={product?.title || "Product"}
          />

          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <span className="font-semibold md:text-lg text-gray-900 leading-tight max-w-40 text-wrap">
                {product?.title}
              </span>
            </div>

            <div className="flex items-center w-fit gap-1 rounded-lg lg:hidden scale-90 origin-left">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
                disabled={updatingQuantity}
              >
                -
              </button>
              {updatingQuantity ? (
                <span className="text-[10px] px-2 animate-spin">
                  <Loader2 />
                </span>
              ) : (
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                  className="w-10 text-center bg-transparent font-semibold focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              )}
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
                disabled={updatingQuantity}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell className="hidden lg:table-cell">
        <div className="flex items-center w-fit gap-1 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 lg:h-10 flex items-center justify-center bg-black text-white rounded-md hover:bg-zinc-900 transition-colors"
            disabled={updatingQuantity}
          >
            -
          </button>

          {updatingQuantity ? (
            <span className="text-[10px] px-2 animate-spin">
              <Loader2 />
            </span>
          ) : (
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
              className="w-10 text-center bg-transparent font-semibold focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          )}
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-md hover:bg-zinc-900 transition-colors"
            disabled={updatingQuantity}
          >
            +
          </button>
        </div>
      </TableCell>

      <TableCell className="text-right">
        <div className="flex flex-col items-end gap-2">
          <span className="text-[10px] font-bold uppercase text-gray-400 md:hidden">
            Subtotal
          </span>
          <span className="font-bold sm:text-xl md:text-lg">
            ₦
            {(Number(product?.dealerPrice) * Number(quantity)).toLocaleString()}
          </span>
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
      </TableCell>
    </TableRow>
  );
};

export default CartItem;
