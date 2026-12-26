"use client";

const fieldClass =
  "w-full rounded border border-gray-6 bg-transparent px-3 py-2 text-body-sm text-white placeholder:text-gray-5 focus:border-tint-5 focus:outline-none";

export default function ContactForm() {
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: اتصال به API پیام‌ها (POST /contact/add)؛ این مسیر در بک‌اند فعلی توکن می‌خواهد.
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <input type="text" name="fullName" aria-label="Full name" placeholder="Full name" className={fieldClass} />
        <input type="tel" name="phone" aria-label="Phone number" placeholder="Phone number" className={fieldClass} />
      </div>
      <input type="email" name="email" aria-label="Email (optional)" placeholder="Email (optional)" className={fieldClass} />
      <textarea name="message" rows={4} aria-label="Your message" placeholder="Your message" className={`${fieldClass} resize-none`} />
      <button
        type="submit"
        className="self-start rounded border border-gray-4 px-6 py-2 text-button-sm text-white transition-colors hover:bg-white/10"
      >
        Send Message
      </button>
    </form>
  );
}
