"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { logout } from "@/services/auth.service";

export function useLogout() {
  const router = useRouter();
  const pathname = usePathname();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    try {
      await logout();
      // The account page makes no sense when logged out
      if (pathname.startsWith("/profile")) router.replace("/");
      // The server re-reads the cookies and the header returns to the logged-out state
      router.refresh();
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  return { logout: handleLogout, error };
}
