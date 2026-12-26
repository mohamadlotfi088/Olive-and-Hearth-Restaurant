"use client";

import { useState } from "react";
import { clearCart } from "@/lib/cart";
import { logout } from "@/services/auth.service";

export function useLogout() {
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    try {
      await logout();
      // The cart is saved in the account, so only the browser copy is cleared
      clearCart();
      try {
        localStorage.removeItem("orderNotes");
      } catch {}
      // A full load of the home page also drops any cached private pages
      window.location.replace("/");
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  return { logout: handleLogout, error };
}
