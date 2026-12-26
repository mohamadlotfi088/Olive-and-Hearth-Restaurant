// Server only (route handlers): tokens live in httpOnly cookies, hidden from browser JavaScript.
import { cookies } from "next/headers";

const DAY = 24 * 60 * 60;

const options = {
  httpOnly: true,
  sameSite: "lax",
  // Development runs on HTTP; production sends the cookie over HTTPS only
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

export async function clearAuthCookies() {
  const store = await cookies();
  store.delete("accessToken");
  store.delete("refreshToken");
}

export async function setAuthCookies(accessToken: string, refreshToken: string) {
  const store = await cookies();
  // Lifetimes match the token expiresIn values in the backend
  store.set("accessToken", accessToken, { ...options, maxAge: DAY });
  store.set("refreshToken", refreshToken, { ...options, maxAge: 365 * DAY });
}
