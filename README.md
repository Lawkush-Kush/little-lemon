# Little Lemon: Table Booking App

A responsive React web app for the Little Lemon restaurant, where guests can reserve a table. Built as a front-end capstone project.

## Features

- Home page with hero, weekly specials, sample reviews and an about section
- Booking form with date, time, guests, occasion, contact details and special requests
- Validation with clear error messages, using both HTML attributes and JavaScript
- Confirmation page summarising the reservation
- Accessible: semantic landmarks, skip link, labelled fields, ARIA error states, keyboard friendly
- Responsive layout with a collapsible menu on phones
- Unit and integration tests

## Requirements

- [Node.js](https://nodejs.org) 24.15 or newer (install the current LTS version)
- [Git](https://git-scm.com)

## Setup

```bash
git clone https://github.com/YOUR-USERNAME/little-lemon.git
cd little-lemon
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs all tests once |
| `npm run test:watch` | Re-runs tests as you edit |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```
src/
  api/          Stand-in booking server (runs in the browser)
  booking/      Validation rules and available-times reducer
  components/   Header, Footer, Logo, BookingForm, FormField
  data/         Home page content
  pages/        Home, Booking, Confirmed, NotFound
  utils/        Date helpers
  __tests__/    Tests
  App.jsx       Routes
  styles.css    All styles
```

## Edge cases handled

- Past dates, impossible dates and dates more than 90 days ahead
- Time slots that have already passed today
- Fully booked days and double booking of a slot
- Guest numbers outside 1 to 10 or with decimals
- Blocked or corrupted browser storage
- Opening `/confirmed` directly, and unknown addresses

## Limitations

- There is no real back end. Booked date and time slots are saved in your own browser only. To reset them, clear the site data.
- No confirmation email is sent.
- Reviews, contact details and illustrations are placeholders.
- If you deploy the app, configure the host to serve `index.html` for all routes.
