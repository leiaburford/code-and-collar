export const LAUNCH_DATE = "2026-12-26";
export const TIME_ZONE = "America/Chicago";

export function ctDate(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function previousCtDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export function dayNumber(dateStr: string): number {
  const start = Date.parse(`${LAUNCH_DATE}T00:00:00Z`);
  const current = Date.parse(`${dateStr}T00:00:00Z`);
  const diff = Math.round((current - start) / 86_400_000) + 1;
  return Math.max(1, diff);
}

export function msUntilNextMidnightCT(now = new Date()): number {
  const today = ctDate(now);
  let lo = now.getTime();
  let hi = lo + 36 * 3_600_000;
  while (ctDate(new Date(hi)) === today) hi += 3_600_000;
  while (hi - lo > 250) {
    const mid = Math.floor((lo + hi) / 2);
    if (ctDate(new Date(mid)) === today) lo = mid;
    else hi = mid;
  }
  return Math.max(0, hi - now.getTime());
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}
