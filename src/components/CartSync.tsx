"use client";

// Keeps the browser cart and the logged-in user's saved cart in step
import { useEffect, useRef, useState } from "react";
import { getCart, replaceCart, useCart, type CartItems } from "@/lib/cart";

// Set once the guest cart has been merged into the account
const FLAG = "cartSynced";
const URL = "/api/profile/cart";

const toList = (items: CartItems) => Object.entries(items).map(([id, count]) => ({ id, count }));
const signature = (items: CartItems) => JSON.stringify(toList(items).sort((a, b) => a.id.localeCompare(b.id)));

export default function CartSync({ isLoggedIn }: { isLoggedIn: boolean }) {
  const cart = useCart();
  const [ready, setReady] = useState(false);
  const saved = useRef("");
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    if (!isLoggedIn) {
      setReady(false);
      localStorage.removeItem(FLAG);
      return;
    }
    let cancelled = false;

    fetch(URL)
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const list: { id: string; count: number }[] = (await res.json()).data.cart;
        if (cancelled) return;
        const server: CartItems = Object.fromEntries(list.map((item) => [item.id, item.count]));
        const next = { ...server };
        if (!localStorage.getItem(FLAG)) {
          for (const [id, count] of Object.entries(getCart())) next[id] = Math.max(count, next[id] ?? 0);
          localStorage.setItem(FLAG, "1");
        }
        saved.current = signature(server);
        replaceCart(next);
        setReady(true);
      })
      // On failure the local cart keeps working and nothing is overwritten
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  useEffect(() => {
    if (!ready || !cart || signature(cart) === saved.current) return;
    saved.current = signature(cart);
    const body = JSON.stringify({ cart: toList(cart) });
    // Requests run one after another so an older cart never wins
    queue.current = queue.current
      .then(() => fetch(URL, { method: "PUT", headers: { "Content-Type": "application/json" }, body, keepalive: true }))
      .catch(() => {});
  }, [cart, ready]);

  return null;
}
