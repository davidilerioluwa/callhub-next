"use server";

import User from "@/app/lib/models/User";
import crypto from "crypto";

/**
 * Generates a cryptographically strong 10-character alphanumeric string
 */
const generateShortId = (): string => {
  return crypto
    .randomBytes(8) // Generate random bytes
    .toString("hex") // Convert to hex
    .slice(0, 10) // Take the first 10 characters
    .toUpperCase(); // Optional: Make it uppercase for readability
};

export const getOrCreateUserId = async (email: string) => {
  if (!email) throw new Error("Email is required");
  console.log("email:", email);

  try {
    // 1. Find the user by email
    let user = await User.findOne({ email });
    console.log("user:", user);

    if (!user) {
      // Create the user if they don't exist (e.g., first-time Google sign in)
      const newId = generateShortId();
      await User.create({
        email,
        userId: newId,
        accountRole: "user", // Satisfies your Mongoose schema requirements
      });
      return newId;
    }

    // 2. If user exists but doesn't have a userId, generate and save it
    if (!user.userId) {
      const newId = generateShortId();
      console.log("newId:", newId);

      // Update the document in the DB
      user.userId = newId;
      user.accountRole = "user";
      await user.save();

      return newId;
    }

    // 3. Return existing userId
    return user.userId;
  } catch (error) {
    console.error("Error in getOrCreateUserId:", error);
    throw new Error("Failed to process user ID");
  }
};
