import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin_session";

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function createAdminSessionToken() {
  const password = getAdminPassword();
  if (!password) return "";
  return createHmac("sha256", password).update("admin-session").digest("hex");
}

export function isValidAdminPassword(candidate: string) {
  const password = getAdminPassword();
  if (!password || !candidate) return false;

  const a = Buffer.from(candidate);
  const b = Buffer.from(password);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function isValidAdminSession(token: string | undefined) {
  const expected = createAdminSessionToken();
  if (!token || !expected) return false;

  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_COOKIE)?.value);
}
