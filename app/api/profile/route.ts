import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import User, { IUser } from "@/app/lib/models/User";
import { error } from "console";
import { log } from "util";

export async function POST(req: Request) {
  try {
    console.log("try");

    await dbConnect();
    const body = await req.json();

    const {
      email,
      phoneNumber,
      fullname,
      address,
      state,
      region,
      guestId,
      deliveryMethod,
    } = body;
    console.log(email, phoneNumber, fullname, address, state, region, guestId);

    // 1. Basic Validation: Check for required fields before proceeding
    if (
      deliveryMethod === "homeDelivery"
        ? !fullname || !phoneNumber || !address || !state || !email
        : !fullname || !phoneNumber || !email
    ) {
      return NextResponse.json(
        {
          message: "Missing required shipping fields",
          error: "Missing required shipping fields",
        },
        { status: 400 },
      );
    }
    const updatedUser = await User.findOneAndUpdate(
      { guestId: guestId },
      {
        phoneNumber,
        fullname,
        address,
        state,
        region,
        email,
      },
      {
        new: true, // Return the updated document
        upsert: true, // Create if it doesn't exist
        runValidators: true,
      },
    );

    return NextResponse.json(
      {
        message: "Shipping details saved",
        //  user: updatedUser
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("USER_UPDATE_ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 },
    );
  }
}

// Optional: GET route to fetch existing details for the user
export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const guestId = searchParams.get("guestId");

    if (!guestId) {
      return NextResponse.json({ message: "Email required" }, { status: 400 });
    }

    const user = await User.findOne({ guestId });

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching user" },
      { status: 500 },
    );
  }
}
