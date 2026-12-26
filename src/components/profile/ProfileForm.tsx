"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import BirthdayPicker from "@/components/profile/BirthdayPicker";
import { formatMobile } from "@/lib/digits";
import { ApiError } from "@/services/http";
import { updateProfile, type Profile, type ProfileUpdate } from "@/services/profile.service";

// Field order follows the two-column design.
const fields = [
  { name: "first_name", label: "First name", type: "text" },
  { name: "last_name", label: "Last name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "mobile", label: "Mobile number", type: "text" },
  { name: "birthday", label: "Birthday (optional)", type: "text" },
  { name: "username", label: "Display name", type: "text" },
] as const;

type Errors = Partial<Record<keyof ProfileUpdate, string>>;

// Every field is required except the birthday.
function validate(values: ProfileUpdate): Errors {
  const errors: Errors = {};
  for (const key of ["first_name", "last_name", "email", "username"] as const) {
    if (!values[key].trim()) errors[key] = "This field is required.";
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  return errors;
}

function toForm({ mobile: _mobile, ...rest }: Profile): ProfileUpdate {
  return rest;
}

export default function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [values, setValues] = useState(() => toForm(profile));
  const [saved, setSaved] = useState(() => toForm(profile));
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || loading) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setLoading(true);
    setError("");
    try {
      await updateProfile(values);
      setSaved(values);
      setEditing(false);
      setSuccess("Your details have been saved.");
      router.refresh(); // update the name in the sidebar
    } catch (err) {
      setError(err instanceof ApiError ? "Could not save your details." : "Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const isMobile = field.name === "mobile";
          const fieldError = field.name === "mobile" ? undefined : errors[field.name];
          if (field.name === "birthday") {
            return (
              <div key={field.name} className="min-w-0">
                <BirthdayPicker
                  label={field.label}
                  value={values.birthday}
                  disabled={!editing}
                  onChange={(birthday) => setValues({ ...values, birthday })}
                  className={`h-10 w-full rounded border border-gray-4 bg-white px-3 text-left text-body-sm outline-none ${
                    editing ? "focus:border-primary" : "text-gray-7"
                  }`}
                />
              </div>
            );
          }
          return (
            <div key={field.name} className="min-w-0">
            <input
              dir={isMobile ? "ltr" : undefined}
              aria-invalid={!!fieldError}
              aria-describedby={fieldError ? `${field.name}-error` : undefined}
              type={field.type}
              name={field.name}
              aria-label={field.label}
              placeholder={field.label}
              readOnly={isMobile || !editing}
              value={field.name === "mobile" ? formatMobile(profile.mobile) : values[field.name]}
              onChange={(e) => {
                if (field.name === "mobile") return;
                setValues({ ...values, [field.name]: e.target.value });
                setErrors({ ...errors, [field.name]: undefined });
              }}
              className={`h-10 w-full min-w-0 rounded border ${fieldError ? "border-error" : "border-gray-4"} px-3 text-left text-body-sm outline-none placeholder:text-gray-5 ${
                isMobile ? "bg-gray-1 text-gray-7" : editing ? "bg-white focus:border-primary" : "bg-white text-gray-7"
              }`}
            />
            {fieldError && (
              <p id={`${field.name}-error`} role="alert" className="mt-1 text-caption-md text-error">
                {fieldError}
              </p>
            )}
            </div>
          );
        })}
      </div>

      {error && <p role="alert" className="mt-4 text-center text-body-sm text-error">{error}</p>}
      {success && <p role="status" className="mt-4 text-center text-body-sm text-success">{success}</p>}

      <div className="mt-6 flex justify-center gap-3">
        {editing ? (
          <>
            <button
              key="save"
              type="submit"
              disabled={loading}
              className="rounded bg-primary px-8 py-2 text-button-sm text-white hover:bg-shade-1 disabled:bg-gray-2 disabled:text-gray-5"
            >
              {loading ? "Saving…" : "Save"}
            </button>
            <button
              key="cancel"
              type="button"
              disabled={loading}
              onClick={() => {
                setValues(saved);
                setErrors({});
                setEditing(false);
                setError("");
              }}
              className="rounded border border-gray-4 px-6 py-2 text-button-sm text-gray-8 hover:bg-gray-1"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            key="edit"
            type="button"
            onClick={() => {
              setEditing(true);
              setSuccess("");
            }}
            className="flex items-center gap-2 rounded border border-primary px-8 py-2 text-button-sm text-primary hover:bg-tint-1"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />
            </svg>
            Edit Personal Details
          </button>
        )}
      </div>
    </form>
  );
}
