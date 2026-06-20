import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/lib/models/User";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required." },
        { status: 400 },
      );
    }

    await dbConnect();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    if (user.emailVerified) {
      return NextResponse.json(
        { message: "Email is already verified." },
        { status: 400 },
      );
    }

    // Generate a new 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.verificationToken = code;
    await user.save();

    // TODO: Adjust this nodemailer configuration to match your `register` route's setup
    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.ZOHO_USER,
        pass: process.env.ZOHO_APP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.ZOHO_USER,
      to: email,
      subject: "Your New Verification Code",
      html: `<p>Your new verification code is: <strong>${code}</strong></p>`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Verification code resent successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Resend verification error:", error);
    return NextResponse.json(
      { message: "An internal server error occurred." },
      { status: 500 },
    );
  }
}
