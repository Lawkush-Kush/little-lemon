// Form rules. Kept separate from the component so they can be unit tested.
import { MAX_DAYS_AHEAD, addDays, isRealDate, toDateString } from '../utils/dates.js';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const MAX_REQUEST_LENGTH = 200;
export const OCCASIONS = ['None', 'Birthday', 'Anniversary', 'Business'];

export const initialValues = {
  date: '',
  time: '',
  guests: '2',
  occasion: 'None',
  name: '',
  email: '',
  phone: '',
  requests: '',
};

/** Returns an object of { fieldName: message }. An empty object means valid. */
export function validateBooking(values, availableTimes, now = new Date()) {
  const errors = {};
  const { date, time, guests, occasion, name, email, phone, requests } = values;

  if (!date) {
    errors.date = 'Please choose a date.';
  } else if (!isRealDate(date)) {
    errors.date = 'Please enter a real date.';
  } else if (date < toDateString(now)) {
    errors.date = 'The date cannot be in the past.';
  } else if (date > toDateString(addDays(now, MAX_DAYS_AHEAD))) {
    errors.date = `Bookings open up to ${MAX_DAYS_AHEAD} days ahead.`;
  }

  if (!time) {
    errors.time = 'Please choose a time.';
  } else if (!availableTimes.includes(time)) {
    errors.time = 'That time is no longer available. Please choose another.';
  }

  const count = Number(guests);
  if (!Number.isInteger(count) || count < MIN_GUESTS || count > MAX_GUESTS) {
    errors.guests = `Enter a whole number from ${MIN_GUESTS} to ${MAX_GUESTS}. For larger groups, please call us.`;
  }

  if (!OCCASIONS.includes(occasion)) errors.occasion = 'Please choose an occasion from the list.';

  if (name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = 'Please enter an email address like name@example.com.';
  }

  // Digits with optional +, spaces, brackets and hyphens; 7 to 15 digits in total
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a phone number with 7 to 15 digits.';
  }

  if (requests.length > MAX_REQUEST_LENGTH) {
    errors.requests = `Please keep requests to ${MAX_REQUEST_LENGTH} characters or fewer.`;
  }

  return errors;
}
