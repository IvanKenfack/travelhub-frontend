// Les dates de Django sont des jours sans heure (« 2026-12-03 ») : on les traite
// en UTC pour qu'elles ne changent jamais de jour selon le fuseau horaire.
const DAY = 86_400_000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

function format(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("fr-CA", { ...options, timeZone: "UTC" }).format(toDate(iso));
}

/** Aujourd'hui au Québec, et non sur le serveur (Vercel est en UTC) */
export function todayIso(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function daysBetween(from: string, to: string): number {
  return Math.round((toDate(to).getTime() - toDate(from).getTime()) / DAY);
}

/** « Vendredi 4 décembre » */
export function formatDay(iso: string): string {
  const text = format(iso, { weekday: "long", day: "numeric", month: "long" });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** « 4 déc. » */
export function formatShortDay(iso: string): string {
  return format(iso, { day: "numeric", month: "short" });
}

/** « 22 → 29 nov. 2026 », « 28 mars → 12 avr. 2027 » */
export function formatDateRange(start: string, end: string): string {
  const last = format(end, { day: "numeric", month: "short", year: "numeric" });
  if (start === end) return last;
  const first =
    start.slice(0, 7) === end.slice(0, 7) ? String(Number(start.slice(8)))
    : start.slice(0, 4) === end.slice(0, 4) ? formatShortDay(start)
    : format(start, { day: "numeric", month: "short", year: "numeric" });
  return `${first} → ${last}`;
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("fr-CA", {
    style: "currency", currency: "CAD", maximumFractionDigits: 0,
  }).format(amount);
}

/** plural(1, "voyage") → « 1 voyage » ; plural(3, "voyage") → « 3 voyages » */
export function plural(count: number, word: string): string {
  return `${count} ${word}${count > 1 ? "s" : ""}`;
}
