import { iCart } from "@/app/lib/models/Cart";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { updateCartState } from "@/app/lib/utils/updateCartState";

export const handlePickupOrders = async ({
  deliveryMethod,
  items,
  subTotal,
  fetchUserDetails,
}: {
  deliveryMethod: string;
  items: iCart[];
  subTotal?: number;
  fetchUserDetails: () => Promise<any>;
}) => {
  const userDetails = await fetchUserDetails();
  const orderPayload = {
    paymentStatus: "pending",
    fullname: userDetails.contactInformation.fullname,
    email: userDetails.contactInformation.email,
    phoneNumber: userDetails.contactInformation.phoneNumber,
    deliveryStatus: "awaiting pickup",
    deliveryMethod: deliveryMethod,
    createdAt: new Date(),
    updatedAt: new Date(),
    items: await hydrateCartItems(items), // Convert cart items to order items with details
    ...(userDetails.userId && { userId: userDetails.userId }),
    ...(userDetails.guestId && { guestId: userDetails.guestId }),
    subTotal: subTotal,
    deliveryPrice: 0,
  };

  // 1. Create a variable to hold the order ID outside the try/catch scope
  let targetOrderId: string | null = null;

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Failed to save order");
    updateCartState();
    console.log("response", response);
    console.log("data", data);

    toast.success("Your order has been placed successfully! handle pickup");

    // 2. Assign the ID instead of calling redirect() here
    targetOrderId = data.orderId;
  } catch (error: any) {
    console.error("PAYMENT_SUCCESS_HANDLER_ERROR:", error);
    toast.error("We couldn't save your order details. handle pickup", {
      description: "Please contact support",
    });
  }

  // 3. Perform the redirect OUTSIDE the try/catch block
  if (targetOrderId) {
    redirect(`/panasonic/orders/invoice/${targetOrderId}`);
  }
};

export const hydrateCartItems = async (cartItems: iCart[]) => {
  try {
    const productIds = cartItems.map((item) => item.productId);

    const productDetailsPromises = productIds.map(async (id) => {
      try {
        const response = await fetch(`/api/products?id=${id}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch product details for ID ${id}`);
        }

        // Fixed: Added missing 'await' here
        const product = await response.json();
        return product?.products?.[0] || null;
      } catch (error) {
        console.error(error);
        return null;
      }
    });

    const products = await Promise.all(productDetailsPromises);

    const hydratedItems = cartItems.map((cartItem) => {
      const productDetail = products.find(
        (p) => p && p._id === cartItem.productId,
      );

      return {
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        title: productDetail?.title || "Unknown Product",
        price: productDetail?.dealerPrice || 0,
        image: productDetail?.image || "",
        guestId: cartItem.guestId,
      };
    });

    return hydratedItems;
  } catch (error) {
    console.error("Failed to hydrate items:", error);
    return [];
  }
};
