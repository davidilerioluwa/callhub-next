// app/actions/sync-images.js
"use server";

import fs from "fs";
import path from "path";
import cloudinary from "@/app/lib/cloudinary";
import dbConnect from "./lib/dbConnect";
import Product from "./lib/models/Product";

export async function syncLocalImagesToCloudinary() {
  await dbConnect();

  // Next.js can access the filesystem in Server Actions
  const directoryPath = path.join(process.cwd(), "pictures");
  const files = fs.readdirSync(directoryPath);

  const results = [];

  for (const file of files) {
    const serialNum = parseInt(path.parse(file).name);
    if (isNaN(serialNum)) continue;

    try {
      //   Upload to Cloudinary
      const upload = await cloudinary.uploader.upload(
        path.join(directoryPath, file),
        {
          folder: "products",
          public_id: `sn_${serialNum}`,
        },
      );

      // Update MongoDB using the serialNumber
      await Product.findOneAndUpdate(
        { serialNumber: serialNum },
        { $set: { productLink: upload.secure_url } },
      );
      console.log({ serialNumber: serialNum, productLink: upload.secure_url });

      results.push(`Success: ${file}`);
    } catch (err) {
      results.push(`Failed: ${file} - ${err}`);
    }
  }

  return results;
}
