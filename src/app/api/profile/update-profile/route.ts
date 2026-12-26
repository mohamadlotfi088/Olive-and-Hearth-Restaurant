// The backend reads the token from the Authorization header and the browser cannot access
// the httpOnly cookie, so this route adds the header and forwards the request.
import { cookies } from "next/headers";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:2222";

export async function PATCH(request: Request) {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) {
    return Response.json({ errors: { message: "Please log in first." } }, { status: 401 });
  }

  try {
    const res = await fetch(`${API_URL}/profile/update-profile`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: await request.text(),
      cache: "no-store",
    });
    return Response.json(await res.json(), { status: res.status });
  } catch {
    return Response.json({ errors: { message: "Could not reach the server." } }, { status: 502 });
  }
}
