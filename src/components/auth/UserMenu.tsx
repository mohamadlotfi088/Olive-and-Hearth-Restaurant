"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import MenuIcon, { type MenuIconName } from "@/components/MenuIcon";
import { useLogout } from "@/components/auth/useLogout";

// TODO: these three have no page yet; add href once built
const items: { icon: MenuIconName; label: string; href?: string }[] = [
  { icon: "profile", label: "Profile", href: "/profile" },
  { icon: "orders", label: "Track Order" },
  { icon: "favorites", label: "Favorites" },
  { icon: "addresses", label: "My Addresses" },
];

const itemClass =
  "flex w-full items-center gap-2 border-b border-gray-3 px-3 py-2 text-left text-body-sm text-gray-8";

// Account button for a logged-in user, with its menu
export default function UserMenu({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const { logout, error } = useLogout();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-label="Account"
        aria-expanded={open}
        onClick={() => {
          if (!open) onOpen();
          setOpen(!open);
        }}
        className="flex h-8 items-center gap-1 rounded bg-primary px-2 text-white transition-colors hover:bg-shade-1 lg:h-9"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </svg>
        <Icon name="arrow-down" size={14} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded border border-gray-3 bg-white shadow-lg shadow-black/10">
          <ul>
            {items.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} onClick={() => setOpen(false)} className={`${itemClass} hover:bg-gray-1 hover:text-primary`}>
                    <MenuIcon name={item.icon} size={16} />
                    {item.label}
                  </Link>
                ) : (
                  <span title="Coming soon" className={`${itemClass} cursor-default`}>
                    <MenuIcon name={item.icon} size={16} />
                    {item.label}
                  </span>
                )}
              </li>
            ))}
            <li>
              <button type="button" onClick={logout} className={`${itemClass} border-b-0 hover:bg-gray-1 hover:text-primary`}>
                <MenuIcon name="logout" size={16} />
                Log Out
              </button>
            </li>
          </ul>
          {error && (
            <p role="alert" className="px-3 py-1 text-caption-md text-error">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
