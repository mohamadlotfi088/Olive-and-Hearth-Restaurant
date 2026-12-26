import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CheckoutView from "@/components/CheckoutView";
import { getProfile } from "@/lib/profile-server";

export const metadata: Metadata = { title: "Complete Information | Olive & Hearth" };

export default async function CheckoutPage() {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) redirect("/cart");

  const profile = await getProfile(token);
  const name = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ");

  return <CheckoutView userName={name} userPhone={profile?.mobile ?? ""} />;
}
