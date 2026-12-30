import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm.jsx';
import { initializeTimes, updateTimes } from '../booking/timesReducer.js';
import { submitAPI } from '../api/bookingApi.js';

export default function BookingPage() {
  const [{ times, error }, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  const handleDateChange = (date) => dispatch({ type: 'dateChanged', date });

  function handleSubmit(booking) {
    try {
      if (!submitAPI(booking)) {
        handleDateChange(booking.date); // refresh: the slot may have been taken
        return false;
      }
    } catch {
      return false;
    }
    navigate('/confirmed', { state: { booking } });
    return true;
  }

  return (
    <section className="container section narrow" aria-labelledby="booking-title">
      <h1 id="booking-title">Reserve a table</h1>
      <BookingForm
        availableTimes={times}
        loadError={error}
        onDateChange={handleDateChange}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
