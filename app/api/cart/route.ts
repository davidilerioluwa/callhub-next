import dbConnect from "@/app/lib/dbConnect";
import Cart from "@/app/lib/models/Cart";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const response = await new Response(req.body).json();
  const productId = response.productId;
  const quantity = response.quantity;
  const title = response.title;
  // const userSession= await getUserSession()
  const guestId = response.guestId;
  const userId = response.userId;
  console.log(response);

  await dbConnect();
  try {
    const existingItem = await Cart.findOne({
      productId: productId,
      ...(userId && { userId: userId }),
      ...(guestId && { guestId: guestId }),
    });

    if (existingItem) {
      return NextResponse.json(
        {
          error: "Item already exists in the cart",
        },
        {
          status: 400,
        },
      );
    }
    const newCart = new Cart({
      productId: productId,
      quantity: quantity,
      ...(userId && { userId: userId }),
      ...(guestId && { guestId: guestId }),
      title: title,
    });
    await newCart.save();
    type CartQuery = { userId?: string } | { guestId?: string };
    const query: { $or: CartQuery[] } = { $or: [] };

    // if (userId) query.$or.push({ userId });
    if (guestId) query.$or.push({ guestId });
    if (userId) query.$or.push({ userId });

    // Fallback: If both are missing,  return nothing
    if (query.$or.length === 0) {
      return NextResponse.json([]);
    }

    const cartItems = await Cart.find(query).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        message: "sucessfully added item to cart",
        items: cartItems,
        newItem: newCart,
      },
      {
        status: 201,
      },
    );
  } catch (err: unknown) {
    return NextResponse.json({ error: err });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    let userId = searchParams.get("userId");
    let guestId = searchParams.get("guestId");
    const productId = searchParams.get("productId");

    await dbConnect();
    if (userId && guestId) {
      guestId = null;
    }
    const query = {
      ...(userId && { userId }),
      ...(guestId && { guestId }),
      ...(productId && { productId }),
    };
    const cartItems = await Cart.find(query).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        count: cartItems.length,
        items: cartItems,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { cartItemId, quantity, guestId, userId } = body;

    // 1. Validation
    if (!cartItemId || quantity === undefined) {
      return NextResponse.json(
        { error: "Cart Item ID and Quantity are required" },
        { status: 400 },
      );
    }

    if (quantity < 1) {
      return NextResponse.json(
        { error: "Quantity must be at least 1" },
        { status: 400 },
      );
    }

    // 2. Security Check: Ensure the user/guest owns the cart item they are updating
    const ownerQuery: any = { _id: cartItemId };
    if (userId) ownerQuery.userId = userId;
    else if (guestId) ownerQuery.guestId = guestId;
    else {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 3. Update the document
    const updatedCartItem = await Cart.findOneAndUpdate(
      ownerQuery,
      { $set: { quantity: quantity } },
      { new: true }, // returns the updated document
    );

    if (!updatedCartItem) {
      return NextResponse.json(
        { error: "Cart item not found or unauthorized" },
        { status: 404 },
      );
    }

    // 4. Fetch the full updated list to keep UI in sync
    const listQuery = userId ? { userId } : { guestId };
    const cartItems = await Cart.find(listQuery).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        message: "Quantity updated successfully",
        updatedItem: updatedCartItem,
        items: cartItems,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);

    const userId = searchParams.get("userId");
    const guestId = searchParams.get("guestId");
    const _id = searchParams.get("cartId"); // Target document ID

    if (!userId && !guestId) {
      return NextResponse.json(
        { error: "User identification required" },
        { status: 400 },
      );
    }

    if (!_id) {
      return NextResponse.json(
        { error: "Document _id is required" },
        { status: 400 },
      );
    }

    // 1. Identify the user and their role
    const userQuery = userId ? { userId } : { guestId };
    const user = await Cart.findOne(userQuery).lean();

    if (!user) {
      console.error({ error: "User not found" });
      return NextResponse.json(
        { error: "something went wrong" },
        { status: 404 },
      );
    }

    // 2. Determine the query based on Role
    const isAdmin = user.accountRole === "superAdmin";

    // Security filter: regular users can only delete their own data
    const securityFilter = isAdmin ? {} : userQuery;

    const deletedItem = await Cart.findOneAndDelete({
      _id,
      ...securityFilter,
    });

    if (!deletedItem) {
      console.error({ error: "Item not found or unauthorized to delete" });
      return NextResponse.json(
        { error: "Item not found or unauthorized" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Item deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE_CART_ITEM_ERROR:", error);
    return NextResponse.json(
      { message: "Error deleting item" },
      { status: 500 },
    );
  }
}
