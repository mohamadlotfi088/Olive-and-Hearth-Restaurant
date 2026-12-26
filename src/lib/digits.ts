// Converts Arabic-script digits (U+0660 and U+06F0 ranges) to Latin ones
export function toLatinDigits(value: string) {
  return value.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) & 0xf));
}

// 09162435737 → 0916 243 5737
export function formatMobile(mobile: string) {
  return `${mobile.slice(0, 4)} ${mobile.slice(4, 7)} ${mobile.slice(7)}`;
}
