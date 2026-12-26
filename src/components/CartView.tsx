"use client";

import Image from "next/image";
import Link from "next/link";
import { clearCart, useCart } from "@/lib/cart";
import QuantityStepper from "@/components/QuantityStepper";
import { menus, type Dish } from "@/data/menu";

const dishes = new Map<string, Dish>(
  Object.values(menus).flatMap((sections) => sections.flatMap((s) => s.dishes)).map((d) => [d.id, d]),
);
const money = (value: number) => `$${value.toFixed(2)}`;
const fullPrice = (d: Dish) => (d.discount ? Math.round((d.price / (1 - d.discount / 100)) * 2) / 2 : d.price);

export default function CartView({ isLoggedIn }: { isLoggedIn: boolean }) {
  const cart = useCart();
  if (!cart) return <p className="py-24 text-center text-gray-6">Loading your cart…</p>;

  const lines = Object.entries(cart).flatMap(([id, quantity]) => {
    const dish = dishes.get(id);
    return dish ? [{ dish, quantity }] : [];
  });
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const total = lines.reduce((sum, l) => sum + l.dish.price * l.quantity, 0);
  const saved = lines.reduce((sum, l) => sum + (fullPrice(l.dish) - l.dish.price) * l.quantity, 0);

  return (
    <div className="py-4 lg:py-8">
      <h1 className="sr-only">Shopping Cart</h1>
      <ol className="mb-6 flex items-center gap-3 text-body-sm text-gray-4">
        <li aria-current="step" className="font-bold text-primary">Cart</li>
        <li aria-hidden="true" className="flex-1 border-t border-dashed border-gray-4" />
        <li>Details</li>
        <li aria-hidden="true" className="flex-1 border-t border-dashed border-gray-4" />
        <li>Payment</li>
      </ol>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-lg border border-gray-3 bg-white px-4 py-20 text-center">
          <p className="text-body-md text-gray-7">You have no orders at the moment.</p>
          <Link href="/menu" className="rounded border border-primary px-8 py-2 text-body-sm text-primary hover:bg-tint-1">
            View Menu
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-[3fr_2fr]">
          <ul className="flex max-h-[32rem] flex-col gap-3 overflow-y-auto rounded-lg border border-gray-3 bg-white p-3">
            {lines.map(({ dish, quantity }) => (
              <li key={dish.id} className="flex shrink-0 overflow-hidden rounded border border-gray-3">
                <div className="relative w-24 shrink-0 bg-gray-3 sm:w-32">
                  {/* Dishes without a photo keep the gray tile */}
                  <Image src={`/menu/${dish.id}.png`} alt="" fill sizes="128px" className="object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3">
                  <h2 className="text-body-md">{dish.name}</h2>
                  <p className="line-clamp-1 text-caption-md text-gray-7">{dish.description}</p>
                  <div className="flex items-center justify-between gap-2">
                    <QuantityStepper id={dish.id} name={dish.name} quantity={quantity} className="flex-row-reverse" />
                    <span className="text-body-md">{money(dish.price * quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="rounded-lg border border-gray-3 bg-white p-4 text-body-sm">
            <div className="flex items-center justify-between border-b border-gray-3 pb-3">
              <h2 className="text-body-md">Your Cart ({count})</h2>
              <button type="button" onClick={clearCart} className="text-caption-md text-error">Clear all</button>
            </div>
            <dl className="divide-y divide-gray-3">
              <div className="flex justify-between py-3"><dt>You save</dt><dd className="text-accent">{money(saved)}</dd></div>
              <div className="py-3">
                <div className="flex justify-between"><dt>Delivery fee</dt><dd>{money(0)}</dd></div>
                <p className="mt-2 text-caption-md text-accent">The delivery fee is calculated later from your address and delivery option.</p>
              </div>
              <div className="flex justify-between py-3 font-bold"><dt>Total</dt><dd className="text-primary">{money(total)}</dd></div>
            </dl>
            {isLoggedIn ? (
              <Link href="/checkout" className="block w-full rounded bg-primary py-2 text-center text-white hover:bg-shade-1">Complete Information</Link>
            ) : (
              <button type="button" onClick={() => window.dispatchEvent(new Event("open-login"))} className="w-full rounded bg-primary py-2 text-white hover:bg-shade-1">
                Log In / Sign Up
              </button>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
