// Date helpers. Dates are "YYYY-MM-DD" strings in the visitor's LOCAL time.
// (toISOString() is avoided because it uses UTC and can return the wrong day.)

export const MAX_DAYS_AHEAD = 90;

export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** True only for real calendar dates, so "2027-02-30" is rejected. */
export function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  return toDateString(new Date(year, month - 1, day)) === value;
}
