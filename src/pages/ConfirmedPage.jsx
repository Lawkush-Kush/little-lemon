import { Link, useLocation } from 'react-router-dom';

export default function ConfirmedPage() {
  // Booking details are passed along by the booking page
  const booking = useLocation().state?.booking;

  // Edge case: someone opens /confirmed directly
  if (!booking) {
    return (
      <section className="container section narrow">
        <h1>No booking found</h1>
        <p>You have not made a reservation yet.</p>
        <Link className="button" to="/booking">Reserve a table</Link>
      </section>
    );
  }

  const details = [
    ['Name', booking.name],
    ['Date', booking.date],
    ['Time', booking.time],
    ['Guests', booking.guests],
    ['Occasion', booking.occasion],
    ['Email', booking.email],
    ['Phone', booking.phone],
    ['Special requests', booking.requests || 'None'],
  ];

  return (
    <section className="container section narrow">
      <div role="status">
        <h1>Booking confirmed</h1>
        <p>Thank you, {booking.name}. We look forward to seeing you.</p>
      </div>
      <dl className="summary">
        {details.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>This is a course demo, so no email is sent.</p>
      <Link className="button" to="/">Back to home</Link>
    </section>
  );
}
