"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

export type NavItem = { href: string; label: string };

type Props = {
  href: string;
  label: string;
  active: boolean;
  items: NavItem[];
};

// لینک هدر با منوی بازشونده: با ماوس یا فوکوس کیبورد باز می‌شود، با Esc یا کلیک بیرون بسته می‌شود.
export default function NavDropdown({ href, label, active, items }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1 whitespace-nowrap border-b-2 pb-1 text-body-sm font-medium ${
          active ? "border-primary text-primary" : "border-transparent text-gray-8 hover:text-primary"
        }`}
      >
        {label}
        <Icon name="arrow-down" size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>

      {/* pt-2 فاصله‌ی بین لینک و منو را پر می‌کند تا با حرکت ماوس منو نبندد */}
      <div
        className={`absolute left-0 top-full z-50 pt-2 transition-opacity duration-150 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="w-44 overflow-hidden rounded border border-gray-3 bg-white shadow-lg shadow-black/10">
          {items.map((item) => (
            <li key={item.href} className="last:*:border-b-0">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-gray-3 px-3 py-2 text-left text-body-sm text-gray-8 transition-colors hover:bg-gray-1 hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
