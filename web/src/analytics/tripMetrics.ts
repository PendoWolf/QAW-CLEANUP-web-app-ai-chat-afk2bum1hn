import type { NewTrip } from "../api/trips";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Days since the epoch for a "YYYY-MM-DD" date, or null when the date can't be read. */
function dayNumber(date: string): number | null {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return null;
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

function todayDayNumber(): number {
  const now = new Date();
  return Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
}

/** The trip's length in days, counting the start and end days. */
export function tripLengthDays(trip: NewTrip): number | undefined {
  const start = dayNumber(trip.startDate);
  const end = dayNumber(trip.endDate);
  return start === null || end === null ? undefined : end - start + 1;
}

/** Days from today until the trip starts (negative when it already started). */
export function daysUntilStart(trip: NewTrip): number | undefined {
  const start = dayNumber(trip.startDate);
  return start === null ? undefined : start - todayDayNumber();
}
