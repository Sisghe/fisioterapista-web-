import crypto from "node:crypto";
import { headers } from "next/headers";

export function getClientIp(headerStore: Headers) {
  const forwarded = headerStore.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "0.0.0.0";
  }
  return headerStore.get("x-real-ip") ?? "0.0.0.0";
}

export function hashIp(ip: string) {
  const salt = process.env.IP_HASH_SALT ?? "";
  return crypto.createHash("sha256").update(`${ip}${salt}`).digest("hex");
}

export function assertSameOrigin() {
  const headerStore = headers();
  const origin = headerStore.get("origin");
  const host = headerStore.get("host");
  if (!origin || !host) {
    return;
  }
  try {
    const originHost = new URL(origin).host;
    if (originHost !== host) {
      throw new Error("Invalid origin");
    }
  } catch (error) {
    throw new Error("Invalid origin");
  }
}
