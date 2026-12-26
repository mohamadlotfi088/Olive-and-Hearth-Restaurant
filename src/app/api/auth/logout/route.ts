// Logout: clears the token cookies (the browser cannot access httpOnly cookies).
import { clearAuthCookies } from "@/lib/auth-cookies";

export async function POST() {
  await clearAuthCookies();
  return Response.json({ statusCode: 200, data: { message: "You have been logged out." } });
}
