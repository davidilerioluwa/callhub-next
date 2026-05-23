import dbConnect from "@/app/lib/dbConnect";
import Product from "@/app/lib/models/Product";
import { NextRequest, NextResponse } from "next/server";
import { products } from "@/app/(brands)/panasonic/store/products";
import mongoose, { QueryFilter } from "mongoose";

export async function POST(req: NextRequest) {
  await dbConnect();
  try {
    await Product.deleteMany({});
    console.log("all previous products deleted");

    await Product.insertMany(products);
    console.log("all the new products have been added");

    return Response.json("sucessfully added to cart");
  } catch (err: unknown) {
    return NextResponse.json({ error: err });
  }
}
export async function PUT(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const body = await request.json();

    // Sanitize and convert numbers
    const updatedData = {
      ...body,
      dealerPrice: Number(body.dealerPrice),
      promoPrice: body.promoPrice ? Number(body.promoPrice) : undefined,
    };
    console.log(updatedData);
    const product = await Product.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error: any) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export interface iProduct {
  _id?: string;
  serialNumber?: number;
  title?: string;
  country?: string;
  category?: string;
  segment?: string;
  description?: string;
  dealerPrice?: number;
  promoPrice?: number;
  productCode?: string;
  productLink?: string;
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    // 1. Change .get() to .getAll() to catch an array of multiple categories
    // Example: ["AC", "Appliances"]
    const categories = searchParams.getAll("category");

    const segment = searchParams.get("segment");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const search = searchParams.get("search");

    // 2. Use FilterQuery type to allow MongoDB operators ($regex, $gte, etc.)
    let query: QueryFilter<iProduct> = {};

    // ID / Serial Number Logic
    if (id) {
      if (id.length === 24) {
        query._id = id;
      } else {
        query.serialNumber = Number(id);
      }
    }

    // 3. Updated Category Filter Logic
    // If the array has items, use MongoDB's $in operator to find products matching ANY listed category
    if (categories.length > 0) {
      query.category = { $in: categories };
    }

    // Subcategory (Segment) Filter
    if (segment) {
      query.segment = { $regex: new RegExp(segment, "i") };
    }

    // Price Range Filter
    if (minPrice || maxPrice) {
      query.dealerPrice = {};
      if (minPrice) query.dealerPrice.$gte = Number(minPrice);
      if (maxPrice) query.dealerPrice.$lte = Number(maxPrice);
    }

    // Global Search Logic
    if (search) {
      const searchRegex = { $regex: new RegExp(search, "i") };
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { productCode: searchRegex },
      ];
    }

    // 4. Execute query with sorting by Serial Number
    const products = await Product.find(query).sort({ serialNumber: 1 });

    return NextResponse.json(
      {
        count: products.length,
        products: products,
      },
      { status: 200 },
    );
  } catch (err: any) {
    console.error("GET Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch products", details: err.message },
      { status: 500 },
    );
  }
}
