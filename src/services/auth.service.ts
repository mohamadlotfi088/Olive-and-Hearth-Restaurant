import { apiFetch } from "@/services/http";

// Must match OTP_LIFETIME_MS in the backend auth.controller.js
export const OTP_LIFETIME_MS = 2 * 60 * 1000;

export type OtpSession = {
  mobile: string;
  /** Code expiry time (ms) */
  expiresAt: number;
  /** Until SMS is connected, the backend returns the code itself */
  devCode?: number;
};

type OtpResponse = { message: string; code?: number; mobile: string };
// No tokens here: the Next route stores them in httpOnly cookies
type LoginResponse = { message: string };

export function requestOtp(mobile: string) {
  return apiFetch<OtpResponse>("/auth/get-otp", {
    method: "POST",
    body: JSON.stringify({ mobile }),
  });
}

export function logout() {
  return apiFetch<{ message: string }>("/auth/logout", { method: "POST" });
}

export function verifyOtp(mobile: string, code: string) {
  return apiFetch<LoginResponse>("/auth/check-otp", {
    method: "POST",
    body: JSON.stringify({ mobile, code }),
  });
}
