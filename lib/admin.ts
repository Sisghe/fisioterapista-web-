export function getAdminAllowlist() {
  return (process.env.ADMIN_ALLOWLIST ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isEmailAllowed(email?: string | null) {
  if (!email) {
    return false;
  }
  const allowlist = getAdminAllowlist();
  if (allowlist.length === 0) {
    return false;
  }
  return allowlist.includes(email.toLowerCase());
}
