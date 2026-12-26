"use client";

// Cart kept in the browser: { dishId: quantity }
import { useSyncExternalStore } from "react";

export type CartItems = Record<string, number>;

const KEY = "cart";
const listeners = new Set<() => void>();
let items: CartItems | null = null;

function read(): CartItems {
  if (!items) {
    try {
      items = JSON.parse(localStorage.getItem(KEY) ?? "{}") as CartItems;
    } catch {
      items = {};
    }
  }
  return items;
}

function write(next: CartItems) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage may be blocked; the cart still works until reload
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep other open tabs in sync
  const onStorage = () => {
    items = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setQuantity(id: string, quantity: number) {
  const next = { ...read() };
  if (quantity > 0) next[id] = quantity;
  else delete next[id];
  write(next);
}

export const addToCart = (id: string) => setQuantity(id, (read()[id] ?? 0) + 1);
export const clearCart = () => write({});
export const getCart = read;
export const replaceCart = write;

/** null while rendering on the server */
export function useCart(): CartItems | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
