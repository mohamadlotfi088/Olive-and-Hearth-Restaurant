"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ApiError } from "@/services/http";
import { OTP_LIFETIME_MS, requestOtp, type OtpSession } from "@/services/auth.service";
import { toLatinDigits } from "@/lib/digits";

type Props = {
  /** نشست قبلی (اگر کاربر از مرحله‌ی کد برگشته تا شماره را ویرایش کند) */
  session: OtpSession | null;
  onSent: (session: OtpSession) => void;
  onClose: () => void;
};

export default function PhoneStep({ session, onSent, onClose }: Props) {
  const [phone, setPhone] = useState(session?.mobile ?? "");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const digits = toLatinDigits(phone);
  const isEmpty = digits.length === 0;
  const isValid = /^09\d{9}$/.test(digits);
  const clientError = touched && !isValid ? (isEmpty ? "This field is required." : "Enter a valid mobile number.") : "";
  const error = clientError || serverError;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid || loading) return;

    // کد قبلیِ همین شماره هنوز معتبر است؛ بک‌اند کد جدید نمی‌دهد، پس همان را ادامه می‌دهیم.
    if (session && session.mobile === digits && session.expiresAt > Date.now()) {
      onSent(session);
      return;
    }

    setLoading(true);
    setServerError("");
    try {
      const res = await requestOtp(digits);
      onSent({ mobile: digits, expiresAt: Date.now() + OTP_LIFETIME_MS, devCode: res.code });
    } catch (err) {
      setServerError(err instanceof ApiError ? "Could not send the code. Please try again in a moment." : "Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h2 id="login-title" className="mt-10 text-h5 lg:mt-5 lg:text-h6">
        Log In / Sign Up
      </h2>
      <p className="mt-3 text-center text-body-md text-gray-7 lg:text-caption-md">
        Enter your mobile number and we will send you a verification code.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 w-full lg:mt-6">
        <div className="relative">
          <label
            htmlFor="login-phone"
            className={`absolute -top-2.5 left-3 bg-white px-1 text-caption-md ${error ? "text-error" : "text-gray-7"}`}
          >
            Mobile number
          </label>
          <input
            ref={inputRef}
            id="login-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={11}
            dir="ltr"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/[^0-9۰-۹٠-٩]/g, ""));
              setServerError("");
            }}
            onBlur={() => setTouched(true)}
            aria-invalid={!!error}
            aria-describedby={error ? "login-phone-error" : undefined}
            className={`h-14 w-full rounded border bg-white px-3 text-left text-body-md outline-none lg:h-11 lg:text-body-sm ${
              error ? "border-error" : "border-gray-4 focus:border-primary"
            }`}
          />
        </div>

        {error && (
          <p id="login-phone-error" role="alert" className="mt-1 flex items-center gap-1 text-caption-md text-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5.5M12 16.5h.01" />
            </svg>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!isValid || loading}
          className={`mt-4 h-12 w-full rounded text-button-lg transition-colors lg:h-10 lg:text-button-sm ${
            isValid && !loading ? "bg-primary text-white hover:bg-shade-1" : "cursor-not-allowed bg-gray-2 text-gray-5"
          }`}
        >
          <span>Continue</span>
        </button>
      </form>

      <p className="mt-4 text-center text-caption-md text-gray-8">
        By continuing, you agree to the Olive &amp; Hearth{" "}
        <Link href="/rules" onClick={onClose} className="text-primary">
          Terms of Service
        </Link>
        .
      </p>
    </>
  );
}
