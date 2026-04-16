export const fetchUserDetails = async ({
  userId,
  guestId,
}: {
  userId?: string | null;
  guestId?: string | null;
}) => {
  const identifier = userId
    ? `userId=${userId}`
    : guestId
      ? `guestId=${guestId}`
      : "";

  if (!identifier) return;

  try {
    const res = await fetch(`/api/profile?${identifier}`);
    if (res.ok) {
      const data = await res.json();
      if (data) return data;
    }
  } catch (err) {
    console.error("Failed to load user info", err);
  }
};
