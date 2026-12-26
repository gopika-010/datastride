/**
 * Format total study time in minutes to human-readable string (e.g. "1h 45m" or "0h 0m").
 * Guarantees that NaN or invalid values never leak into the UI.
 */
export function formatStudyTime(totalMinutes: any): string {
  if (totalMinutes === null || totalMinutes === undefined || totalMinutes === "") {
    return "0h 0m";
  }
  const parsed = Number(totalMinutes);
  if (isNaN(parsed) || !isFinite(parsed) || parsed < 0) {
    return "0h 0m";
  }
  const totalMins = Math.floor(parsed);
  const hours = Math.floor(totalMins / 60);
  const minutes = totalMins % 60;
  return `${hours}h ${minutes}m`;
}

/**
 * Safely parse numeric stats (XP, Streak, Completed count, etc.)
 */
export function safeNumber(val: any, fallback: number = 0): number {
  if (val === null || val === undefined || val === "") {
    return fallback;
  }
  const parsed = Number(val);
  if (isNaN(parsed) || !isFinite(parsed)) {
    return fallback;
  }
  return Math.max(0, parsed);
}
