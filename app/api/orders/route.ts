import { NextResponse } from "next/server";
import crypto from "crypto";
import dbConnect from "@/app/lib/dbConnect";
import Order from "@/app/lib/models/Orders";
import { OrderSchema } from "./validations";
import Cart from "@/app/lib/models/Cart";
import Product from "@/app/lib/models/Product";
import User from "@/app/lib/models/User";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    // 1. Zod Validation
    console.log(body);

    const validation = OrderSchema.safeParse(body);
    if (!validation.success) {
      console.error("POST_ORDER_VALIDATION_ERROR:", validation.error.format());
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: validation.error.format(),
        },
        { status: 400 },
      );
    }

    const data = validation.data;
    console.log(data);

    const userId = body.userId;
    const guestId = body.guestId;
    type CartQuery = { userId?: string } | { guestId?: string };
    const query: { $or: CartQuery[] } = { $or: [] };

    if (userId) query.$or.push({ userId });
    if (guestId) query.$or.push({ guestId });

    // Fallback: If both are missing,  return nothing
    if (query.$or.length === 0) {
      return NextResponse.json([]);
    }

    const cartItems = await Cart.find(query);

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    // 2. Extract all unique Product IDs from the cart
    const productIds = cartItems.map((item) => item.productId);
    // 3. Fetch all corresponding products from the database in ONE query
    const productsFromDb = await Product.find({ _id: { $in: productIds } });
    // 4. Calculate the subTotal using the real prices from the Database
    const calculatedSubTotal = cartItems.reduce((acc, cartItem) => {
      // Find the product in the DB results that matches the cart item's productId
      const product = productsFromDb.find(
        (p) => p._id.toString() === cartItem.productId.toString(),
      );

      if (!product) {
        throw new Error(`Product with ID ${cartItem.productId} not found.`);
      }

      return acc + product.dealerPrice * cartItem.quantity;
    }, 0);
    if (Math.abs(calculatedSubTotal - data.subTotal) > 0.01) {
      return NextResponse.json(
        { message: "Price tampering detected. Calculated total mismatch." },
        { status: 400 },
      );
    }

    const totalExpectedAmount = calculatedSubTotal + (data.deliveryPrice || 0);

    // 5. Paystack Verification
    if (data.paymentReference) {
      try {
        const paystackRes = await fetch(
          `https://api.paystack.co/transaction/verify/${data.paymentReference}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            },
          },
        );
        const paystackData = await paystackRes.json();
        console.log(paystackData);
        if (!paystackData.status || paystackData.data.status !== "success") {
          return NextResponse.json(
            { message: "Payment verification failed on Paystack." },
            { status: 400 },
          );
        }

        // Paystack returns amount in kobo, so multiply your expected NGN total by 100
        if (
          paystackData.data.amount !== Math.round(totalExpectedAmount * 100)
        ) {
          return NextResponse.json(
            { message: "Price tampering detected. Paystack amount mismatch." },
            { status: 400 },
          );
        }
      } catch (err) {
        console.error("Paystack Verification Error:", err);
        return NextResponse.json(
          { message: "Error verifying payment on Paystack." },
          { status: 500 },
        );
      }
    }

    // 3. Generate Order ID
    const timestamp = Date.now();
    const randomSuffix = crypto.randomBytes(2).toString("hex").toUpperCase();
    const generatedOrderId = `ORD-${timestamp}-${randomSuffix}`;
    await Cart.deleteMany(query);
    const newOrder = await Order.create({
      ...data,
      orderId: generatedOrderId,
      subTotal: calculatedSubTotal,
    });

    // 6. Send Emails asynchronously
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

      await Promise.all([
        transporter.sendMail({
          from: process.env.ZOHO_USER,
          to: data.email,
          subject: `Order Confirmation - ${generatedOrderId}`,
          html: `
            <h2>Thank you for your order, ${data.fullname}!</h2>
            <p>We have successfully received your order <strong>${generatedOrderId}</strong>.</p>
            <p><strong>Total Amount:</strong> ₦${totalExpectedAmount.toLocaleString()}</p>
            <p>We will notify you once your order is processed.</p>
          `,
        }),
        transporter.sendMail({
          from: process.env.ZOHO_USER,
          to: "sales@callhub.com.ng",
          subject: `New Order Received from Callhub Ecommerce store - ${generatedOrderId}`,
          html: `
            <h2>New Order Placed: ${generatedOrderId}</h2>
            <p><strong>Customer:</strong> ${data.fullname} (${data.email})</p>
            <p><strong>Phone:</strong> ${data.phoneNumber}</p>
            <p><strong>Total Amount:</strong> ₦${totalExpectedAmount.toLocaleString()}</p>
            <p><strong>Delivery Method:</strong> ${data.deliveryMethod}</p>
            <p>Check the admin dashboard for more details.</p>
          `,
        }),
      ]);
    } catch (mailError) {
      console.error("EMAIL_SEND_ERROR:", mailError);
      // We don't throw the error because the order itself was successfully created
    }

    return NextResponse.json(
      {
        message: "Order placed successfully",
        orderId: generatedOrderId,
        order: newOrder,
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("POST_ORDER_ERROR:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Duplicate payment reference detected." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);

    const userId = searchParams.get("userId");
    const guestId = searchParams.get("guestId");
    const orderId = searchParams.get("orderId"); // New param

    // Filter & Sort Params
    const paymentStatus = searchParams.get("paymentStatus");
    const deliveryStatus = searchParams.get("deliveryStatus");
    const deliveryMethod = searchParams.get("deliveryMethod");
    const region = searchParams.get("region");
    const filterUserId = searchParams.get("filterUserId");
    const dateStart = searchParams.get("dateStart");
    const dateEnd = searchParams.get("dateEnd");
    const search = searchParams.get("search");

    const sortField = searchParams.get("sortField") || "createdAt";
    const sortDir = searchParams.get("sortDir") === "asc" ? 1 : -1;

    if (!userId && !guestId) {
      return NextResponse.json(
        { error: "User identification required" },
        { status: 400 },
      );
    }

    // 1. Identify the user and their role
    const userQuery = userId ? { userId } : { guestId };
    const user = await User.findOne(userQuery).lean();

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 2. Determine the Order Query based on Role
    // If SuperAdmin, we don't force the userId filter.
    // If regular user, we MUST include their ID in the filter for security.
    const isAdmin = user.accountRole === "superAdmin" || user.accountRole === "admin";

    // Security filter: regular users can only see their own stuff
    const securityFilter = isAdmin ? {} : userQuery;

    // 3. Logic: Single Order vs. List
    if (orderId) {
      // Find one specific order, but ensure it belongs to the user if they aren't admin
      const singleOrder = await Order.findOne({
        orderId: orderId,
        ...securityFilter,
      }).lean();

      if (!singleOrder) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }

      return NextResponse.json(singleOrder, { status: 200 });
    }

    // 4. Default: Return all applicable orders with filters
    const additionalFilters: any = {};
    if (paymentStatus && paymentStatus !== "all") additionalFilters.paymentStatus = paymentStatus;
    if (deliveryStatus && deliveryStatus !== "all") additionalFilters.deliveryStatus = deliveryStatus;
    if (deliveryMethod && deliveryMethod !== "all") additionalFilters.deliveryMethod = deliveryMethod;
    if (region && region !== "all") additionalFilters.region = region;
    if (isAdmin && filterUserId) additionalFilters.userId = filterUserId;

    if (dateStart || dateEnd) {
      additionalFilters.createdAt = {};
      if (dateStart) additionalFilters.createdAt.$gte = new Date(dateStart);
      if (dateEnd) {
        const end = new Date(dateEnd);
        end.setHours(23, 59, 59, 999);
        additionalFilters.createdAt.$lte = end;
      }
    }

    if (search) {
      const searchRegex = new RegExp(search, "i");
      additionalFilters.$or = [
        { fullname: searchRegex },
        { email: searchRegex },
        { phoneNumber: searchRegex },
        { orderId: searchRegex },
      ];
    }

    // Merge filters (securityFilter will overwrite user ID if not admin)
    const finalQuery = { ...additionalFilters, ...securityFilter };

    const orders = await Order.find(finalQuery)
      .sort({ [sortField]: sortDir as 1 | -1 })
      .lean();

    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("GET_ORDERS_ERROR:", error);
    return NextResponse.json(
      { message: "Error fetching orders" },
      { status: 500 },
    );
  }
}
