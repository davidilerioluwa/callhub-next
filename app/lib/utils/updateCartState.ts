"use client";

import { state } from "@/app/store";
import { toast } from "sonner";

export const updateCartState = async () => {
  const guestId = localStorage.getItem("guestId");
  const userId = localStorage.getItem("userId");
  const params = new URLSearchParams();
  if (guestId || userId) {
    params.append("guestId", String(guestId));
    params.append("userId", String(userId));
    const response = await fetch(`/api/cart?${params.toString()}`);
    try {
      const data = await response.json();
      if (data.error) {
        toast.error("sorry something went wrong");
      } else {
        if (data.items) {
          state.cartCount = data.items.length;
        }
      }
    } catch (error) {}
  }
};
