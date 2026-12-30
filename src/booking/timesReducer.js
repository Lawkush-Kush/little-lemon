// State logic for the list of available booking times (used with useReducer).
import { fetchAPI } from '../api/bookingApi.js';
import { toDateString } from '../utils/dates.js';

function loadTimes(date) {
  try {
    return { times: fetchAPI(date), error: '' };
  } catch {
    return { times: [], error: 'We could not load available times. Please try again.' };
  }
}

/** Times shown when the page first opens: today's. */
export function initializeTimes() {
  return loadTimes(toDateString(new Date()));
}

/** Recalculates the times when the guest picks another date. */
export function updateTimes(state, action) {
  switch (action.type) {
    case 'dateChanged':
      return loadTimes(action.date);
    default:
      return state;
  }
}
