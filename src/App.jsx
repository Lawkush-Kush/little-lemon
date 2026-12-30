import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import ConfirmedPage from './pages/ConfirmedPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const TITLES = {
  '/': 'Little Lemon | Mediterranean Restaurant',
  '/booking': 'Reserve a Table | Little Lemon',
  '/confirmed': 'Booking Confirmed | Little Lemon',
};

/** Keeps the tab title and scroll position in step with the current route. */
function useRouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Page Not Found | Little Lemon';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView?.();
    } else {
      window.scrollTo?.(0, 0);
    }
  }, [pathname, hash]);
}

export default function App() {
  useRouteEffects();

  return (
    <>
      {/* Lets keyboard users jump past the navigation */}
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/confirmed" element={<ConfirmedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
