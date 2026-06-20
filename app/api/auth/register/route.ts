import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import User from "@/app/lib/models/User";
import dbConnect from "@/app/lib/dbConnect";
import nodemailer from "nodemailer";
import { getOrCreateUserId } from "@/lib/utils/auth/getOrCreateUserId";
// TODO: Verify and update these import paths to match your project structure

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullname, email, password } = body;

    // 1. Basic validation
    if (!fullname || !email || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    await dbConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.error(
        `${email} tried to create an account when it already exists`,
      );
      return NextResponse.json(
        { message: "Sorry something went wrong" },
        { status: 409 },
      );
    }

    // 2. Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await getOrCreateUserId(email, false);

    // Generate a 6-digit verification code
    const verificationToken = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();
    const verificationTokenExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

    // 3. Save the user to your database here
    await User.create({
      fullname,
      email,
      password: hashedPassword,
      verificationToken,
      verificationTokenExpires,
      isVerified: false,
      accountRole: "user",
      userId,
    });

    // 4. Send Email
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001";
    const verificationLink = `${baseUrl}/api/auth/verifyEmail?email=${encodeURIComponent(email)}&code=${verificationToken}`;

    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.zoho.com",
        port: 465,
        secure: true,
        auth: {
          user: process.env.ZOHO_USER,
          pass: process.env.ZOHO_APP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.ZOHO_USER,
        to: email,
        subject: "Verify Your Callhub Account",
        html: `
          <h2>Welcome to Callhub, ${fullname}!</h2>
          <p>Thank you for registering. Please verify your email address to continue.</p>
          <p><strong>Your Verification Code:</strong> <span style="font-size: 20px; letter-spacing: 2px;">${verificationToken}</span></p>
          <p>Or click the link below to verify automatically:</p>
          <a href="${verificationLink}">${verificationLink}</a>
          <p style="color: #666; font-size: 12px; mt-4">This code will expire in 15 minutes.</p>
        `,
      });
    } catch (mailError) {
      console.error("EMAIL_SEND_ERROR:", mailError);
    }

    return NextResponse.json(
      { message: "Account created successfully!" },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "An error occurred while creating the account." },
      { status: 500 },
    );
  }
}
