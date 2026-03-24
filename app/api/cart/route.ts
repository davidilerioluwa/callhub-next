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
  console.log(response);

  await dbConnect();
  try {
    const newCart = new Cart({
      productId: productId,
      quantity: quantity,
      //   userId: userId,
      guestId: guestId,
      title: title,
    });
    await newCart.save();
    console.log(newCart);

    return NextResponse.json(
      {
        message: "sucessfully added item to cart",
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
    const userId = searchParams.get("userId");
    const guestId = searchParams.get("guestId");
    console.log(guestId);

    await dbConnect();

    // Use $or to find items belonging to either the specific user OR the guest ID
    const cartItems = await Cart.find({
      $or: [{ userId: userId }, { guestId: guestId }],
    }).sort({ createdAt: -1 });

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
