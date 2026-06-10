import dbConnect from "@/app/lib/dbConnect";
import Product from "@/app/lib/models/Product";
import { NextRequest, NextResponse } from "next/server";
import { QueryFilter } from "mongoose";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper to strictly round numbers to 2 decimal places using math rather than string conversion
const formatPrice = (val: any) => {
  if (val === undefined || val === null || val === "") return undefined;
  const num = Number(val);
  if (isNaN(num)) return undefined;
  // Number.EPSILON ensures perfect rounding for JS floating point edge cases
  return Math.round((num + Number.EPSILON) * 100) / 100;
};

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();

    // Basic validation
    if (!body.title || !body.dealerPrice || !body.category) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: title, dealerPrice, and category are required.",
        },
        { status: 400 },
      );
    }

    let imageUrl = body.image;

    // If image is a base64 string, upload to Cloudinary
    if (imageUrl && imageUrl.startsWith("data:image")) {
      try {
        const uploadRes = await cloudinary.uploader.upload(imageUrl, {
          folder: "panasonic_products",
        });
        imageUrl = uploadRes.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError);
        return NextResponse.json(
          { error: "Failed to upload image" },
          { status: 500 },
        );
      }
    }

    // Auto-increment serial number if it's not provided or is "Auto-generated"
    let serialNumber = Number(body.serialNumber);
    if (isNaN(serialNumber) || !serialNumber) {
      const maxResult = await Product.aggregate([
        { $group: { _id: null, maxSerial: { $max: "$serialNumber" } } },
      ]);
      serialNumber =
        maxResult.length > 0 && maxResult[0].maxSerial != null
          ? maxResult[0].maxSerial + 1
          : 1;
    }

    const newProductData = {
      ...body,
      dealerPrice: formatPrice(body.dealerPrice),
      promoPrice: formatPrice(body.promoPrice),
      serialNumber,
      image: imageUrl,
    };

    const product = await Product.create(newProductData);

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/products Error:", err);
    if (err.name === "ValidationError") {
      return NextResponse.json(
        { error: "Validation failed", details: err.errors },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Failed to create product", details: err.message },
      { status: 500 },
    );
  }
}
export async function PUT(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const body = await request.json();

    let imageUrl = body.image;

    // If image is a base64 string, upload to Cloudinary
    if (imageUrl && imageUrl.startsWith("data:image")) {
      try {
        const uploadRes = await cloudinary.uploader.upload(imageUrl, {
          folder: "panasonic_products",
        });
        imageUrl = uploadRes.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError);
        return NextResponse.json(
          { error: "Failed to upload image" },
          { status: 500 },
        );
      }
    }

    // Sanitize and convert numbers
    const updatedData = {
      ...body,
      dealerPrice: formatPrice(body.dealerPrice),
      promoPrice: formatPrice(body.promoPrice),
      image: imageUrl,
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
  image?: string;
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
