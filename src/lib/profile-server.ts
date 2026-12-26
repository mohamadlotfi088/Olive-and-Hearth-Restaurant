// Server only: reads the user for the profile page
import type { Profile } from "@/services/profile.service";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:2222";

export async function getProfile(token: string): Promise<Profile | null> {
  try {
    const res = await fetch(`${API_URL}/profile/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const user = (await res.json())?.data?.user;
    if (!user) return null;
    return {
      first_name: user.first_name ?? "",
      last_name: user.last_name ?? "",
      email: user.email ?? "",
      birthday: user.birthday ?? "",
      username: user.username ?? "",
      mobile: user.mobile ?? "",
    };
  } catch {
    return null;
  }
}
