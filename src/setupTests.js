import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Start every test with an empty page and no saved bookings
// jsdom cannot scroll, so replace the function with an empty one
window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  localStorage.clear();
});
