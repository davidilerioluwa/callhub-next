export const getOrCreateGuestId = (): string => {
  // Check if we are in the browser (Next.js SSR safety)
  if (typeof window === "undefined") return "";

  const existingId = localStorage.getItem("guestId");
  if (existingId) return existingId;

  // Generate 12 random alphanumeric characters
  // We combine two random segments to ensure we get a full 12-char length
  const part1 = Math.random().toString(36).substring(2, 8);
  const part2 = Math.random().toString(36).substring(2, 8);
  const newId = (part1 + part2).toUpperCase();

  localStorage.setItem("guestId", newId);
  return newId;
};
