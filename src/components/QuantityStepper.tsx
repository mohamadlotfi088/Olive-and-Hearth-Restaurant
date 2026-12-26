"use client";

import { addToCart, setQuantity } from "@/lib/cart";

type Props = { id: string; name: string; quantity: number; className?: string };

const button = "flex size-8 items-center justify-center text-primary";

/** + / − control; at quantity 1 the minus button becomes a trash can */
export default function QuantityStepper({ id, name, quantity, className = "" }: Props) {
  const last = quantity === 1;

  return (
    <div className={`flex items-center justify-between gap-2 rounded bg-tint-1 text-body-sm ${className}`}>
      <button type="button" aria-label={`Add one ${name}`} onClick={() => addToCart(id)} className={button}>
        +
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        aria-label={last ? `Remove ${name}` : `Remove one ${name}`}
        onClick={() => setQuantity(id, quantity - 1)}
        className={button}
      >
        {last ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-4" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" />
          </svg>
        ) : (
          "−"
        )}
      </button>
    </div>
  );
}
