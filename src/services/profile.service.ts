import { apiFetch } from "@/services/http";

export type Profile = {
  first_name: string;
  last_name: string;
  email: string;
  birthday: string;
  username: string;
  mobile: string;
};

/** The backend does not allow changing the mobile number */
export type ProfileUpdate = Omit<Profile, "mobile">;

export function updateProfile(data: ProfileUpdate) {
  return apiFetch<{ message: string }>("/profile/update-profile", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
