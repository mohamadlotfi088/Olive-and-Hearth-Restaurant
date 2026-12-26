"use client";

// Native date input. The value is stored as "YYYY/MM/DD".
type Props = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  disabled: boolean;
  className: string;
};

export default function BirthdayPicker({ value, onChange, label, disabled, className }: Props) {
  // Ignore values that are not a modern Gregorian date
  const iso = /^(19|20)\d{2}\/\d{2}\/\d{2}$/.test(value) ? value.replaceAll("/", "-") : "";

  return (
    <input
      type="date"
      aria-label={label}
      title={label}
      value={iso}
      max={new Date().toISOString().slice(0, 10)}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value.replaceAll("-", "/"))}
      className={className}
    />
  );
}
