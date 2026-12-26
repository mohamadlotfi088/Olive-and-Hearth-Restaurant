// Replaces the rewrite for /api/auth/check-otp: takes the tokens from the backend,
// stores them in httpOnly cookies and never returns them to the browser.
import { setAuthCookies } from "@/lib/auth-cookies";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:2222";

export async function POST(request: Request) {
  let res: Response;
  let body;
  try {
    res = await fetch(`${API_URL}/auth/check-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
      cache: "no-store",
    });
    body = await res.json();
  } catch {
    return Response.json({ errors: { message: "Could not reach the server." } }, { status: 502 });
  }

  const { accessToken, refreshToken } = body?.data ?? {};

  // Backend errors reach the browser unchanged
  if (!res.ok) return Response.json(body, { status: res.status });

  if (!accessToken || !refreshToken) {
    return Response.json({ errors: { message: "Invalid server response." } }, { status: 502 });
  }

  await setAuthCookies(accessToken, refreshToken);

  return Response.json({ statusCode: 200, data: { message: body.data.message } });
}
