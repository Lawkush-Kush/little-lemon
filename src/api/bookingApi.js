// A stand-in for a real booking server. It runs entirely in the browser.
// Only the date and time of each booking are stored, never personal details.
import { isRealDate, toDateString } from '../utils/dates.js';

export const ALL_TIMES = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
const STORAGE_KEY = 'littleLemonBookedSlots';

function readSlots() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // storage blocked or corrupted: carry on without it
  }
}

/** Returns the free times for a date, leaving out booked and already-passed slots. */
export function fetchAPI(date, now = new Date()) {
  if (!isRealDate(date) || date < toDateString(now)) return [];

  const booked = readSlots();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  return ALL_TIMES.filter((time) => {
    if (booked.includes(`${date} ${time}`)) return false;
    return date !== toDateString(now) || time > currentTime;
  });
}

/** Saves a booking. Returns false if the slot is no longer free. */
export function submitAPI(booking, now = new Date()) {
  if (!fetchAPI(booking.date, now).includes(booking.time)) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readSlots(), `${booking.date} ${booking.time}`]));
  } catch {
    // Storage unavailable: the booking still succeeds in this demo
  }
  return true;
}
