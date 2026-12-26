"use client";

import { useEffect, useRef, useState } from "react";
import { ApiError } from "@/services/http";
import { OTP_LIFETIME_MS, requestOtp, verifyOtp, type OtpSession } from "@/services/auth.service";
import { formatMobile, toLatinDigits } from "@/lib/digits";

const CODE_LENGTH = 5;
const emptyCode = () => Array<string>(CODE_LENGTH).fill("");

type Props = {
  session: OtpSession;
  onEdit: () => void;
  onResent: (session: OtpSession) => void;
  onSuccess: () => void;
};

function errorMessage(err: unknown) {
  return err instanceof ApiError ? "Something went wrong. Please try again." : "Could not reach the server.";
}

export default function CodeStep({ session, onEdit, onResent, onSuccess }: Props) {
  const [code, setCode] = useState<string[]>(emptyCode);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  // جلوگیری از دو درخواست هم‌زمان (ارسال خودکار + کلیک دکمه).
  const inFlight = useRef(false);

  const remaining = Math.max(0, Math.ceil((session.expiresAt - now) / 1000));
  const timeText = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
  const complete = code.every(Boolean);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  function fillFrom(start: number, raw: string) {
    const chars = toLatinDigits(raw).replace(/\D/g, "").split("").slice(0, CODE_LENGTH - start);
    if (chars.length === 0) return;
    const next = [...code];
    chars.forEach((ch, k) => (next[start + k] = ch));
    setCode(next);
    setError("");
    refs.current[Math.min(start + chars.length, CODE_LENGTH - 1)]?.focus();
    // با پر شدن هر پنج رقم، کد خودکار بررسی می‌شود.
    if (next.every(Boolean)) void verify(next.join(""));
  }

  function handleChange(i: number, raw: string) {
    if (raw === "") {
      const next = [...code];
      next[i] = "";
      setCode(next);
      setError("");
      return;
    }
    fillFrom(i, raw);
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus();
  }

  async function verify(value: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setError("");
    try {
      await verifyOtp(session.mobile, value);
      onSuccess();
    } catch (err) {
      const expired = err instanceof ApiError && err.message.includes("\u0645\u0646\u0642\u0636\u06cc");
      const invalid = err instanceof ApiError && err.status === 401 && !expired;
      setError(expired ? "This code has expired." : invalid ? "Invalid verification code." : errorMessage(err));
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (complete) void verify(code.join(""));
  }

  async function handleResend() {
    setError("");
    try {
      const res = await requestOtp(session.mobile);
      onResent({ mobile: session.mobile, expiresAt: Date.now() + OTP_LIFETIME_MS, devCode: res.code });
      setNow(Date.now());
      setCode(emptyCode());
      refs.current[0]?.focus();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <>
      <h2 id="login-title" className="mt-10 text-h5 lg:mt-5 lg:text-h6">
        Verification Code
      </h2>
      <p className="mt-3 text-center text-body-md text-gray-7 lg:text-caption-md">
        We sent a 5-digit code to <bdi dir="ltr">{formatMobile(session.mobile)}</bdi>.
      </p>
      {/* TODO: بعد از وصل شدن پیامک این بخش حذف شود. فقط در محیط توسعه دیده می‌شود. */}
      {process.env.NODE_ENV !== "production" && session.devCode && (
        <p className="mt-2 text-caption-md text-warning">Code (development only): {session.devCode}</p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 w-full lg:mt-6">
        <div dir="ltr" className="grid grid-cols-5 gap-2">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              readOnly={loading}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={(e) => {
                e.preventDefault();
                fillFrom(i, e.clipboardData.getData("text"));
              }}
              onFocus={(e) => e.target.select()}
              aria-label={`Code digit ${i + 1}`}
              aria-invalid={!!error}
              className={`h-12 w-full rounded border bg-white text-center text-body-lg outline-none lg:h-10 ${
                error ? "border-error text-error" : "border-gray-4 focus:border-primary"
              }`}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-caption-md">
          {remaining > 0 ? (
            <span className="flex items-center gap-1 text-gray-7">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>Resend code in <bdi dir="ltr">{timeText}</bdi></span>
            </span>
          ) : (
            <button type="button" onClick={handleResend} className="text-primary hover:underline">
              Resend code
            </button>
          )}
          <button type="button" onClick={onEdit} className="text-primary hover:underline">
            Edit number
          </button>
        </div>

        <button
          type="submit"
          disabled={!complete || loading}
          className={`mt-4 h-12 w-full rounded text-button-lg transition-colors lg:h-10 lg:text-button-sm ${
            complete && !loading ? "bg-primary text-white hover:bg-shade-1" : "cursor-not-allowed bg-gray-2 text-gray-5"
          }`}
        >
          <span>Verify</span>
        </button>

        {error && (
          <p role="alert" className="mt-4 flex items-center justify-center gap-2 rounded bg-error-extralight px-4 py-3 text-body-sm text-error shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M9 9l6 6M15 9l-6 6" />
            </svg>
            {error}
          </p>
        )}
      </form>
    </>
  );
}
