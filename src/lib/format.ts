/** Shared formatting helpers. */

export const formatCurrency = (
  amount: number,
  currency: "USD" | "IDR" | "EUR" = "USD",
  locale = "en-US",
) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(amount);

export const formatNumber = (n: number, locale = "en-US") =>
  new Intl.NumberFormat(locale).format(n);

export const formatDate = (
  d: Date | string | number,
  opts: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
  locale = "en-US",
) => new Intl.DateTimeFormat(locale, opts).format(new Date(d));

export const formatRelative = (d: Date | string | number, locale = "en-US") => {
  const diff = (new Date(d).getTime() - Date.now()) / 1000;
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
    ["second", 1],
  ];
  for (const [unit, secs] of units) {
    if (abs >= secs || unit === "second") {
      return rtf.format(Math.round(diff / secs), unit);
    }
  }
  return "";
};

export const truncate = (s: string, n: number) =>
  s.length > n ? `${s.slice(0, Math.max(0, n - 1))}…` : s;

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
