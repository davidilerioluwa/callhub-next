import { syncGuestToDb } from "./actions/syncGuestToDb";

export const getOrCreateGuestId = async () => {
  // Check if we are in the browser (Next.js SSR safety)
  const userId = localStorage.getItem("userId");
  if (userId) return null;
  if (typeof window === "undefined") return "";
  const existingId = localStorage.getItem("guestId");
  if (existingId) return existingId;

  // Generate 12 random alphanumeric characters
  // We combine two random segments to ensure we get a full 12-char length
  const part1 = Math.random().toString(36).substring(2, 8);
  const part2 = Math.random().toString(36).substring(2, 8);
  const newId = (part1 + part2).toUpperCase();
  await syncGuestToDb(newId);
  localStorage.setItem("guestId", newId);
  return newId;
};
