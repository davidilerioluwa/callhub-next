"use server";
import User from "../models/User";
import dbConnect from "../dbConnect"; // Ensure you have a DB helper

export const syncGuestToDb = async (guestId: string) => {
  await dbConnect();

  const existingUser = await User.findOne({ guestId });
  if (!existingUser) {
    const newUser = new User({ guestId, accountRole: "user" });
    await newUser.save();
    return { success: true, message: "Guest created" };
  }

  return { success: true, message: "Guest exists" };
};
