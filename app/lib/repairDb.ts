//  Adjust this path to your product.ts
"use server";
import Product from "@/app/lib/models/Product";
import { products } from "../(brands)/panasonic/store/products";
import dbConnect from "./dbConnect";

export async function repairProductData() {
  try {
    await dbConnect();
    console.log("Connected to MongoDB. Starting repair...");

    // Loop through your products array from the .ts file
    for (let i = 0; i < products.length; i++) {
      const originalData = products[i];
      const sn = originalData.serialNumber;
      const correctProductLink = originalData.productLink;
      const productCode = originalData.productCode;
      // 1. Find the document currently in the DB
      const dbProduct = await Product.findOne({ serialNumber: sn });

      if (dbProduct) {
        // 2. Check if productLink currently contains the Cloudinary URL
        // We only move it if it's a URL (to avoid double-moving if you run this twice)
        if (
          dbProduct.productLink &&
          dbProduct.productLink.includes("cloudinary")
        ) {
          dbProduct.image = dbProduct.productLink;
        }

        // 3. Restore the original productLink from your .ts file
        dbProduct.productLink = correctProductLink;
        dbProduct.productCode = productCode;

        await dbProduct.save();
        console.log(`✅ Fixed Serial Number: ${sn}`);
      } else {
        console.warn(`⚠️ Product with SN ${sn} not found in database.`);
      }
    }

    console.log("--- Repair Complete ---");
  } catch (error) {
    console.error("Repair failed:", error);
  }
}
