"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import MapPicker from "@/components/MapPicker";
import PickupBranch from "@/components/PickupBranch";
import QuantityStepper from "@/components/QuantityStepper";
import { useCart } from "@/lib/cart";
import { menus } from "@/data/menu";

// Addresses are saved per user in the backend
type Address = { id: number; title: string; name: string; phone: string; street: string };

const dishes = new Map(Object.values(menus).flatMap((m) => m.flatMap((s) => s.dishes)).map((d) => [d.id, d]));
const money = (value: number) => `$${value.toFixed(2)}`;
const COURIER_FEE = 3.99;
const card = "rounded-lg border border-gray-3 bg-white p-4";
const input = "w-full rounded border border-gray-4 bg-white px-3 py-2 text-body-sm focus:border-primary focus:outline-none";

export default function CheckoutView({ userName, userPhone }: { userName: string; userPhone: string }) {
  const cart = useCart();
  const [method, setMethod] = useState<"courier" | "pickup">("courier");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [editing, setEditing] = useState<Address | null>(null);
  const [self, setSelf] = useState(true);
  const [notes, setNotes] = useState("");
  const street = useRef<HTMLTextAreaElement>(null);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setNotes(localStorage.getItem("orderNotes") ?? "");
    } catch {}

    fetch("/api/profile/addresses")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const list: Address[] = (await res.json()).data.addresses;
        setAddresses(list);
        setSelected(list[0]?.id ?? null);
      })
      .catch(() => setError("Could not load your addresses. Reload the page."))
      .finally(() => setLoading(false));
  }, []);

  async function save(next: Address[]) {
    setError("");
    try {
      const res = await fetch("/api/profile/addresses", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ addresses: next }),
      });
      if (!res.ok) throw new Error();
      setAddresses(next);
      return true;
    } catch {
      setError("Could not save the address. Please try again.");
      return false;
    }
  }

  function changeNotes(value: string) {
    setNotes(value);
    try {
      localStorage.setItem("orderNotes", value);
    } catch {}
  }

  function openForm(address: Address) {
    setSelf(!address.name || address.name === userName);
    setEditing(address);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const address: Address = {
      id: editing!.id || Date.now(),
      title: text("title"),
      name: self ? userName : text("name"),
      phone: text("phone"),
      street: text("street"),
    };
    const ok = await save(editing!.id ? addresses.map((a) => (a.id === address.id ? address : a)) : [...addresses, address]);
    if (!ok) return;
    setSelected(address.id);
    setEditing(null);
  }

  if (!cart) return <p className="py-24 text-center text-gray-6">Loading…</p>;

  const lines = Object.entries(cart).flatMap(([id, quantity]) => {
    const dish = dishes.get(id);
    return dish ? [{ dish, quantity }] : [];
  });
  if (!lines.length)
    return (
      <p className="py-24 text-center">
        Your cart is empty. <Link href="/menu" className="text-primary underline">View Menu</Link>
      </p>
    );

  const subtotal = lines.reduce((sum, l) => sum + l.dish.price * l.quantity, 0);
  const fee = method === "courier" ? COURIER_FEE : 0;
  const ready = method === "pickup" || selected !== null;

  return (
    <div className="py-4 lg:py-8">
      <h1 className="sr-only">Complete Information</h1>
      <ol className="mb-6 flex items-center gap-3 text-body-sm text-gray-4">
        <li><Link href="/cart" className="text-primary">Cart</Link></li>
        <li aria-hidden="true" className="flex-1 border-t border-dashed border-primary" />
        <li aria-current="step" className="font-bold text-primary">Details</li>
        <li aria-hidden="true" className="flex-1 border-t border-dashed border-gray-4" />
        <li>Payment</li>
      </ol>

      <div className="grid items-start gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-4">
          <fieldset className={`${card} flex flex-wrap items-center gap-6`}>
            <legend className="sr-only">Delivery method</legend>
            <span className="text-body-md">Delivery method</span>
            {(["courier", "pickup"] as const).map((value) => (
              <label key={value} className="flex items-center gap-2 text-body-sm">
                <input type="radio" name="method" checked={method === value} onChange={() => setMethod(value)} className="accent-primary" />
                {value === "courier" ? "Courier delivery" : "Pick up in person"}
              </label>
            ))}
          </fieldset>

          {method === "courier" && (
            <section className={card}>
              <div className="flex justify-between border-b border-gray-3 pb-3">
                <h2 className="text-body-md">Addresses</h2>
                <button type="button" onClick={() => openForm({ id: 0, title: "", name: "", phone: userPhone, street: "" })} className="text-body-sm text-primary">
                  + Add address
                </button>
              </div>
              {!addresses.length && <p className="py-8 text-center text-body-sm text-gray-6">{loading ? "Loading…" : "You have no saved addresses yet."}</p>}
              {error && <p role="alert" className="mt-2 text-caption-md text-error">{error}</p>}
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {addresses.map((a) => (
                  <li key={a.id} className={`rounded border p-3 text-body-sm ${selected === a.id ? "border-primary bg-tint-1" : "border-gray-3"}`}>
                    <label className="flex gap-2">
                      <input type="radio" name="address" checked={selected === a.id} onChange={() => setSelected(a.id)} className="accent-primary" />
                      <span>
                        <strong>{a.title}</strong>
                        <br />
                        {a.street}
                        <br />
                        <span className="text-gray-7">{a.name} · {a.phone}</span>
                      </span>
                    </label>
                    <div className="mt-2 flex justify-end gap-4 text-caption-md">
                      <button type="button" onClick={() => openForm(a)} className="text-primary">Edit</button>
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await save(addresses.filter((x) => x.id !== a.id));
                          if (ok && selected === a.id) setSelected(null);
                        }}
                        className="text-error"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {method === "pickup" && <PickupBranch />}

          <label className={`${card} block text-body-md`}>
            Order notes <span className="text-caption-md text-gray-6">(optional)</span>
            <textarea value={notes} onChange={(e) => changeNotes(e.target.value)} maxLength={300} rows={3} className={`${input} mt-2`} />
            <span className="text-caption-md text-gray-6">{notes.length}/300</span>
          </label>
        </div>

        <aside className={`${card} text-body-sm`}>
          <ul className="max-h-64 divide-y divide-gray-3 overflow-y-auto">
            {lines.map(({ dish, quantity }) => (
              <li key={dish.id} className="flex items-center justify-between gap-3 py-2">
                <span>
                  {dish.name}
                  <br />
                  <span className="text-caption-md text-gray-7">{money(dish.price * quantity)}</span>
                </span>
                <QuantityStepper id={dish.id} name={dish.name} quantity={quantity} className="shrink-0 flex-row-reverse" />
              </li>
            ))}
          </ul>
          <dl className="mt-2 divide-y divide-gray-3 border-t border-gray-3">
            <div className="flex justify-between py-3"><dt>Delivery fee</dt><dd>{money(fee)}</dd></div>
            <div className="flex justify-between py-3 font-bold"><dt>Total</dt><dd className="text-primary">{money(subtotal + fee)}</dd></div>
          </dl>
          <button type="button" disabled className="w-full rounded bg-gray-2 py-2 text-gray-6">
            Place order (coming soon)
          </button>
          {!ready && <p className="mt-2 text-caption-md text-accent">Add or select an address to continue.</p>}
        </aside>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Address" className={`${card} flex max-h-full w-full max-w-md flex-col gap-3 overflow-y-auto`}>
            <h2 className="text-center text-body-lg">{editing.id ? "Edit address" : "New address"}</h2>
            {error && <p role="alert" className="text-center text-caption-md text-error">{error}</p>}
            <input name="title" required autoFocus placeholder="Address title (Home, Work…)" defaultValue={editing.title} className={input} />
            <label className="flex items-center gap-2 text-body-sm">
              <input type="checkbox" checked={self} onChange={(e) => setSelf(e.target.checked)} className="accent-primary" />
              I will receive the order myself
            </label>
            {!self && <input name="name" required placeholder="Recipient's full name" defaultValue={editing.name} className={input} />}
            <input name="phone" type="tel" required placeholder="Phone number" defaultValue={editing.phone} className={input} />
            <MapPicker onPick={(address) => { if (street.current) street.current.value = address; }} />
            <textarea ref={street} name="street" required rows={3} placeholder="Full address" defaultValue={editing.street} className={input} />
            <div className="flex justify-between">
              <button type="button" onClick={() => setEditing(null)} className="px-4 text-body-sm text-primary">Cancel</button>
              <button type="submit" className="rounded bg-primary px-6 py-2 text-body-sm text-white">Save address</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
