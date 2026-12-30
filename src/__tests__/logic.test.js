import { describe, expect, it } from 'vitest';
import { ALL_TIMES, fetchAPI, submitAPI } from '../api/bookingApi.js';
import { initializeTimes, updateTimes } from '../booking/timesReducer.js';
import { initialValues, validateBooking } from '../booking/validation.js';

// A fixed "now" (10 March 2027, 18:30) keeps the results predictable
const NOW = new Date(2027, 2, 10, 18, 30);
const valid = {
  ...initialValues,
  date: '2027-03-11',
  time: '19:00',
  name: 'Asha Kumari',
  email: 'asha@example.com',
  phone: '+91 98765 43210',
};
const check = (changes) => validateBooking({ ...valid, ...changes }, ALL_TIMES, NOW);

describe('validateBooking', () => {
  it('accepts a complete booking', () => {
    expect(check({})).toEqual({});
  });

  it.each([
    ['date', ''],
    ['date', '2027-03-09'],
    ['date', '2027-02-30'],
    ['date', '2028-01-01'],
    ['time', ''],
    ['time', '03:00'],
    ['guests', '0'],
    ['guests', '11'],
    ['guests', '2.5'],
    ['occasion', 'Party'],
    ['name', '   '],
    ['email', 'asha@'],
    ['phone', '12ab'],
    ['requests', 'x'.repeat(201)],
  ])('rejects a bad %s: "%s"', (field, value) => {
    expect(check({ [field]: value })).toHaveProperty(field);
  });
});

describe('booking API', () => {
  it('hides times that have already passed today', () => {
    expect(fetchAPI('2027-03-10', NOW)).toEqual(['19:00', '20:00', '21:00', '22:00']);
  });

  it('returns nothing for past or invalid dates', () => {
    expect(fetchAPI('2027-03-09', NOW)).toEqual([]);
    expect(fetchAPI('not-a-date', NOW)).toEqual([]);
  });

  it('does not allow the same slot to be booked twice', () => {
    expect(submitAPI(valid, NOW)).toBe(true);
    expect(fetchAPI(valid.date, NOW)).not.toContain('19:00');
    expect(submitAPI(valid, NOW)).toBe(false);
  });

  it('copes with corrupted storage', () => {
    localStorage.setItem('littleLemonBookedSlots', '{broken');
    expect(fetchAPI(valid.date, NOW)).toEqual(ALL_TIMES);
  });
});

describe('times reducer', () => {
  it('initialises with a list of times', () => {
    expect(Array.isArray(initializeTimes().times)).toBe(true);
  });

  it('updates the times when the date changes', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const date = [tomorrow.getFullYear(), tomorrow.getMonth() + 1, tomorrow.getDate()]
      .map((part) => String(part).padStart(2, '0'))
      .join('-');
    const state = updateTimes({ times: [], error: '' }, { type: 'dateChanged', date });
    expect(state.times).toEqual(ALL_TIMES);
  });

  it('keeps the state for an unknown action', () => {
    const state = { times: ['17:00'], error: '' };
    expect(updateTimes(state, { type: 'other' })).toBe(state);
  });
});
