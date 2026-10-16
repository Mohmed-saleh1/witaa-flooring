export function formatSar(value: string | number | null | undefined) {
  if (value == null || value === "") return null;
  const amount = typeof value === "string" ? Number(value) : value;
  if (!Number.isFinite(amount)) return null;
  return new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export function whatsappHref(phone: string, lines: string[]) {
  const digits = phone.replace(/[^\d]/g, "");
  if (!digits) return null;
  const text = lines.map((line) => line.trim()).filter(Boolean).join("\n");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
