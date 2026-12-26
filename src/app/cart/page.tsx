import type { Metadata } from "next";
import { cookies } from "next/headers";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Cart | Olive & Hearth" };

export default async function CartPage() {
  const isLoggedIn = (await cookies()).has("accessToken");
  return <CartView isLoggedIn={isLoggedIn} />;
}
