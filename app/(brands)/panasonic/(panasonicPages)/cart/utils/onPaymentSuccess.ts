import { iCart } from "@/app/lib/models/Cart";
import { IUser } from "@/app/lib/models/User";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Use a plain interface for User details to avoid Mongoose dependencies
interface UserDetails {
  contactInformation: {
    email?: string;
    phoneNumber?: string;
    fullname?: string;
  };

  address?: string;
  state?: string;
  region?: string;
  guestId?: string;
  userId?: string;
  subTotal?: number;
}

export const onPaymentSuccess = async ({
  reference,
  status,
  fetchUserDetails,
  items,
  subTotal,
  deliveryPrice,
  deliveryMethod,
}: {
  reference: string;
  status: string;
  fetchUserDetails: () => Promise<UserDetails>;
  items: iCart[];
  subTotal?: number;
  deliveryPrice?: number;
  deliveryMethod: string;
}) => {
  try {
    // 1. Fetch user info (from your localStorage-based function)
    const userDetails = await fetchUserDetails();
    console.log("userDetails:", userDetails);

    // 2. Build the payload
    const orderPayload = {
      paymentReference: reference,
      paymentStatus: status === "success" ? "paid" : "failed",
      fullname: userDetails.contactInformation.fullname,
      email: userDetails.contactInformation.email,
      phoneNumber: userDetails.contactInformation.phoneNumber,
      address: userDetails.address,
      region: userDetails.region,
      deliveryStatus:
        deliveryMethod === "homeDelivery" ? "processing" : "awaiting pickup",
      deliveryMethod: deliveryMethod,
      createdAt: new Date(),
      updatedAt: new Date(),
      items: await hydrateCartItems(items), // Convert cart items to order items with details
      ...(userDetails.userId && { userId: userDetails.userId }),
      ...(userDetails.guestId && { guestId: userDetails.guestId }),
      subTotal: subTotal,
      deliveryPrice: deliveryPrice,
    };
    console.log(orderPayload);

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Failed to save order");

    toast.success("Your order has been placed successfully!");

    return { orderId: data.orderId, successful: true };
  } catch (error: any) {
    console.error("PAYMENT_SUCCESS_HANDLER_ERROR:", error);
    toast.error("We couldn't save your order details.", {
      description: "Please contact support with reference: " + reference,
    });
  }
};

export const hydrateCartItems = async (cartItems: iCart[]) => {
  try {
    // 1. Get all unique product IDs from the cart
    const productIds = cartItems.map((item) => item.productId);
    const productDetailsPromises = productIds.map(async (id) => {
      try {
        const response = await fetch(`/api/products?id=${id}`);

        if (!response.ok) toast.error(`Failed to fetch product details `);

        const product = await response.json();
        return product.products[0];
      } catch (error) {
        // console.error(`Error fetching ID ${id}:`, error);
        return null;
      }
    });

    const products = await Promise.all(productDetailsPromises);

    const hydratedItems = cartItems.map((cartItem) => {
      // Find the specific product details from the fetched results
      const productDetail = products.find((p) => p._id === cartItem.productId);

      return {
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        // Pull details from the fetched product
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
