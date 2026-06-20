import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/lib/models/User";
import { NextResponse } from "next/server";
// Adjust these import paths based on your project structure

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json(
        { message: "Email and verification code are required." },
        { status: 400 },
      );
    }

    await dbConnect();

    const user = await User.findOne({ email });
    console.log("user:", user);
    console.log("code:", code);

    if (!user || user.verificationToken !== code) {
      return NextResponse.json(
        { message: "Invalid or expired code." },
        { status: 400 },
      );
    }

    user.emailVerified = new Date(); // Set to `true` if your schema expects a boolean instead
    user.verificationToken = undefined;
    user.isVerified = true;
    await user.save();

    return NextResponse.json(
      { message: "Email verified successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Email verification error:", error);
    return NextResponse.json(
      { message: "An internal server error occurred." },
      { status: 500 },
    );
  }
}
