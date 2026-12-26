"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CodeStep from "@/components/auth/CodeStep";
import PhoneStep from "@/components/auth/PhoneStep";
import type { OtpSession } from "@/services/auth.service";

// موبایل: تمام‌صفحه — دسکتاپ (lg به بالا): پنجره‌ی وسط صفحه با پس‌زمینه‌ی تیره.
// با unmount شدن، همه‌ی state ها (شماره، کد) خودکار پاک می‌شود.
export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [session, setSession] = useState<OtpSession | null>(null);
  const router = useRouter();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-center bg-white lg:items-center lg:bg-black/50 lg:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="relative flex w-full flex-col items-center overflow-y-auto bg-white px-6 pb-8 pt-24 lg:max-h-[90vh] lg:max-w-md lg:rounded-lg lg:px-8 lg:pb-8 lg:pt-8 lg:shadow-xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 rounded p-1 text-gray-8 hover:text-primary"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {step === "code" && (
          <button
            type="button"
            aria-label="Back"
            onClick={() => setStep("phone")}
            className="absolute left-4 top-4 rounded p-1 text-gray-8 hover:text-primary"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
        )}

        <Image src="/Olive and Hearth Restaurant Emblem.png" alt="Olive & Hearth" width={112} height={112} className="size-28 shrink-0" />

        {step === "phone" || !session ? (
          <PhoneStep
            session={session}
            onClose={onClose}
            onSent={(s) => {
              setSession(s);
              setStep("code");
            }}
          />
        ) : (
          <CodeStep
            session={session}
            onEdit={() => setStep("phone")}
            onResent={setSession}
            onSuccess={() => {
              onClose();
              // تا سرور کوکی جدید را بخواند و هدر به حالت واردشده برود.
              router.refresh();
            }}
          />
        )}
      </div>
    </div>
  );
}
