import {SignJWT, jwtVerify} from "jose";
import {cookies, headers} from "next/headers";
import {env} from "@/lib/env";

export const ADMIN_COOKIE = "cinewave_admin";
const secret = () => new TextEncoder().encode(env.AUTH_SECRET ?? "development-only-secret-change-me-now");

export async function createAdminToken(payload: {sub: string; email: string; role: string}) {
  return new SignJWT({email: payload.email, role: payload.role})
    .setProtectedHeader({alg: "HS256"}).setSubject(payload.sub).setIssuedAt().setExpirationTime("8h").sign(secret());
}

export async function readAdminSession() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  try { return (await jwtVerify(token, secret())).payload; } catch { return null; }
}

export async function requireAdmin() {
  const session = await readAdminSession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}

export async function assertSameOrigin() {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("host");
  if (origin && host && new URL(origin).host !== host) throw new Error("INVALID_ORIGIN");
}

const buckets = new Map<string, {count: number; reset: number}>();
export function rateLimit(key: string, limit = 20, windowMs = 60_000) {
  const now = Date.now();
  const entry = buckets.get(key);
  if (!entry || entry.reset < now) { buckets.set(key, {count: 1, reset: now + windowMs}); return true; }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
