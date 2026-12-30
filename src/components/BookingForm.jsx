import { useState } from 'react';
import FormField from './FormField.jsx';
import {
  MAX_GUESTS, MAX_REQUEST_LENGTH, MIN_GUESTS, OCCASIONS, initialValues, validateBooking,
} from '../booking/validation.js';
import { MAX_DAYS_AHEAD, addDays, toDateString } from '../utils/dates.js';

/**
 * The reservation form.
 * Props: availableTimes (string[]), loadError (string),
 *        onDateChange(date), onSubmit(values) -> boolean (false if it failed)
 */
export default function BookingForm({ availableTimes, loadError, onDateChange, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({}); // fields the guest has left
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const errors = validateBooking(values, availableTimes);
  // Show a message only after the guest has used the field or tried to submit
  const errorFor = (field) => (touched[field] || submitted ? errors[field] : undefined);

  function handleChange(event) {
    const { name, value } = event.target;
    setSubmitError('');
    // A new date has different free times, so the old choice is cleared
    setValues((current) => ({ ...current, [name]: value, ...(name === 'date' && { time: '' }) }));
    if (name === 'date') onDateChange(value);
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    const currentErrors = validateBooking(values, availableTimes);
    const firstInvalid = Object.keys(initialValues).find((field) => currentErrors[field]);
    if (firstInvalid) {
      event.target.elements[firstInvalid].focus();
      return;
    }

    const saved = onSubmit({ ...values, name: values.name.trim(), email: values.email.trim() });
    if (!saved) {
      setSubmitError('Sorry, that table could not be booked. Please choose another time.');
    }
  }

  const control = { onChange: handleChange, onBlur: handleBlur };
  const dateChosen = values.date && !errors.date;
  const fullyBooked = dateChosen && availableTimes.length === 0 && !loadError;
  const now = new Date();

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table reservation">
      <p>All fields are required except special requests.</p>

      <fieldset>
        <legend>Your table</legend>

        <FormField id="date" label="Date" error={errorFor('date')}>
          <input
            type="date"
            required
            min={toDateString(now)}
            max={toDateString(addDays(now, MAX_DAYS_AHEAD))}
            value={values.date}
            {...control}
          />
        </FormField>

        <FormField
          id="time"
          label="Time"
          error={errorFor('time')}
          hint={!values.date ? 'Choose a date to see available times.' : undefined}
        >
          <select required disabled={!dateChosen} value={values.time} {...control}>
            <option value="">Select a time</option>
            {dateChosen && availableTimes.map((time) => <option key={time} value={time}>{time}</option>)}
          </select>
        </FormField>

        {fullyBooked && <p className="error" role="status">No tables are left on this date. Please try another day.</p>}
        {loadError && <p className="error" role="alert">{loadError}</p>}

        <FormField id="guests" label="Number of guests" error={errorFor('guests')}>
          <input type="number" required min={MIN_GUESTS} max={MAX_GUESTS} value={values.guests} {...control} />
        </FormField>

        <FormField id="occasion" label="Occasion" error={errorFor('occasion')}>
          <select value={values.occasion} {...control}>
            {OCCASIONS.map((occasion) => <option key={occasion}>{occasion}</option>)}
          </select>
        </FormField>
      </fieldset>

      <fieldset>
        <legend>Your details</legend>

        <FormField id="name" label="Name" error={errorFor('name')}>
          <input type="text" required minLength="2" autoComplete="name" value={values.name} {...control} />
        </FormField>

        <FormField id="email" label="Email" error={errorFor('email')}>
          <input type="email" required autoComplete="email" value={values.email} {...control} />
        </FormField>

        <FormField id="phone" label="Phone number" error={errorFor('phone')}>
          <input type="tel" required autoComplete="tel" value={values.phone} {...control} />
        </FormField>

        <FormField
          id="requests"
          label="Special requests (optional)"
          error={errorFor('requests')}
          hint={`${values.requests.length} of ${MAX_REQUEST_LENGTH} characters used`}
        >
          <textarea rows="3" maxLength={MAX_REQUEST_LENGTH} value={values.requests} {...control} />
        </FormField>
      </fieldset>

      {submitted && Object.keys(errors).length > 0 && (
        <p className="error" role="alert">Please correct the highlighted fields.</p>
      )}
      {submitError && <p className="error" role="alert">{submitError}</p>}

      <button type="submit" className="button">Confirm reservation</button>
    </form>
  );
}
