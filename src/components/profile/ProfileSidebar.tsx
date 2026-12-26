"use client";

import { useLogout } from "@/components/auth/useLogout";
import MenuIcon from "@/components/MenuIcon";
import { formatMobile } from "@/lib/digits";

// TODO: these sections have no page yet.
const comingSoon = [
  { icon: "orders", label: "Track Orders" },
  { icon: "favorites", label: "Favorites" },
  { icon: "addresses", label: "My Addresses" },
] as const;

const itemClass = "flex w-full items-center gap-2 border-l-4 px-3 py-2 text-body-sm";

export default function ProfileSidebar({ name, mobile }: { name: string; mobile: string }) {
  const { logout, error } = useLogout();

  return (
    <aside className="h-fit rounded-lg border-gray-4 lg:border lg:p-4">
      <div className="flex items-center gap-3 border-b border-gray-5 pb-4">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-gray-4 bg-gray-1 text-gray-4">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4.5" />
            <path d="M3 22c0-5 4.500-7.500 9-7.500s9 2.500 9 7.500z" />
          </svg>
        </span>
        <div>
          <p className="text-body-md text-gray-8">{name}</p>
          {mobile && (
            <p className="text-caption-md text-gray-7">
              <bdi dir="ltr">{formatMobile(mobile)}</bdi>
            </p>
          )}
        </div>
      </div>

      <ul className="mt-3 flex flex-col gap-1">
        <li>
          <span aria-current="page" className={`${itemClass} border-primary text-primary`}>
            <MenuIcon name="profile" />
            Profile
          </span>
        </li>
        {comingSoon.map((item) => (
          <li key={item.label}>
            <span title="Coming soon" className={`${itemClass} border-transparent text-gray-8`}>
              <MenuIcon name={item.icon} />
              {item.label}
            </span>
          </li>
        ))}
        <li>
          <button type="button" onClick={logout} className={`${itemClass} border-transparent text-error hover:bg-error-extralight`}>
            <MenuIcon name="logout" />
            Log Out
          </button>
        </li>
      </ul>
      {error && (
        <p role="alert" className="mt-2 text-caption-md text-error">
          {error}
        </p>
      )}
    </aside>
  );
}
