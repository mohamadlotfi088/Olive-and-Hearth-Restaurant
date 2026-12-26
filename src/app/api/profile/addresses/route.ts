// Forwards address requests to the backend with the token from the httpOnly cookie
import { cookies } from "next/headers";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:2222";

async function forward(method: "GET" | "PUT", body?: string) {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) return Response.json({ errors: { message: "Please log in first." } }, { status: 401 });

  try {
    const res = await fetch(`${API_URL}/profile/addresses`, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body,
      cache: "no-store",
    });
    return Response.json(await res.json(), { status: res.status });
  } catch {
    return Response.json({ errors: { message: "Could not reach the server." } }, { status: 502 });
  }
}

export const GET = () => forward("GET");
export const PUT = async (request: Request) => forward("PUT", await request.text());
