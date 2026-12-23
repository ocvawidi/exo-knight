export function isOwnerAllowed(userId: string | null | undefined, configured = process.env.CLERK_OWNER_USER_IDS ?? ""): boolean {
  if (!userId) return false;
  return configured.split(",").map(value => value.trim()).filter(Boolean).includes(userId);
}
