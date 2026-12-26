// Browser requests go to /api and next.config forwards them to the backend.
// Success: { statusCode, data } / error: { statusCode, success: false, errors: { message } }
// (some messages arrive in data.message). All shapes are normalized here.

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ApiBody = {
  data?: unknown;
  errors?: { message?: string };
  message?: string;
};

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (typeof init.body === "string") headers.set("Content-Type", "application/json");

  const res = await fetch(`/api${path}`, { ...init, headers });
  const body = (await res.json().catch(() => null)) as ApiBody | null;

  if (!res.ok) {
    const data = body?.data as { message?: string } | undefined;
    const message = body?.errors?.message ?? data?.message ?? body?.message ?? "Something went wrong. Please try again.";
    throw new ApiError(message, res.status);
  }
  return (body?.data ?? body) as T;
}
