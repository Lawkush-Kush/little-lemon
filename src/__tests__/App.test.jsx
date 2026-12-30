import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';
import { addDays, toDateString } from '../utils/dates.js';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('Little Lemon app', () => {
  it('goes from the home page to the booking form', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('link', { name: 'Reserve a table' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Reserve a table' })).toBeInTheDocument();
  });

  it('has HTML validation attributes on the form', () => {
    renderAt('/booking');
    expect(screen.getByLabelText('Date')).toBeRequired();
    expect(screen.getByLabelText('Number of guests')).toHaveAttribute('min', '1');
    expect(screen.getByLabelText('Number of guests')).toHaveAttribute('max', '10');
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
  });

  it('shows errors and focuses the first invalid field', async () => {
    renderAt('/booking');
    await userEvent.click(screen.getByRole('button', { name: 'Confirm reservation' }));
    expect(screen.getByText('Please choose a date.')).toBeInTheDocument();
    expect(screen.getByLabelText('Date')).toHaveFocus();
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('completes a booking', async () => {
    const user = userEvent.setup();
    renderAt('/booking');
    const date = toDateString(addDays(new Date(), 1));

    fireEvent.change(screen.getByLabelText('Date'), { target: { value: date } });
    await user.selectOptions(screen.getByLabelText('Time'), '19:00');
    await user.type(screen.getByLabelText('Name'), 'Asha');
    await user.type(screen.getByLabelText('Email'), 'asha@example.com');
    await user.type(screen.getByLabelText('Phone number'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Confirm reservation' }));

    expect(screen.getByRole('heading', { name: 'Booking confirmed' })).toBeInTheDocument();
    expect(screen.getByText('19:00')).toBeInTheDocument();
  });

  it('handles opening the confirmation page directly', () => {
    renderAt('/confirmed');
    expect(screen.getByRole('heading', { name: 'No booking found' })).toBeInTheDocument();
  });

  it('shows a 404 message for unknown pages', () => {
    renderAt('/nope');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
