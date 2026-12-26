import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileForm from "@/components/profile/ProfileForm";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import { getProfile } from "@/lib/profile-server";

export default async function ProfilePage() {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) redirect("/");

  const profile = await getProfile(token);
  const name = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || profile?.username || "Guest";

  return (
    <div className="grid gap-6 py-4 lg:grid-cols-[18rem_1fr] lg:py-8">
      <ProfileSidebar name={name} mobile={profile?.mobile ?? ""} />
      <section className="rounded-lg border-gray-4 lg:min-h-[30rem] lg:border lg:p-6">
        <h1 className="mb-6 border-b border-gray-4 pb-3 text-h6">My Profile</h1>
        {profile ? (
          <ProfileForm profile={profile} />
        ) : (
          <p role="alert" className="text-center text-body-sm text-error">
            We could not load your details. Reload the page, or log out and log in again.
          </p>
        )}
      </section>
    </div>
  );
}
