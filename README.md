# Tamas / تماس

Static, bilingual admin-management website for ten football courts. It uses HTML, CSS, and vanilla JavaScript, with browser `localStorage` for demo persistence.

Open `index.html` to view the landing page. The admin demo is available through the login page; any valid email and non-empty password pass the front-end form and open the dashboard. This is not real authentication, and there is no backend or payment processing.

Bookings, court rates, and maintenance status are stored in this browser. Initial court rates are editable sample values of 200 EGP per hour. Booking times use an operating date from 3:00 PM through 3:00 AM, and the form checks court availability, booking conflicts, and Egyptian mobile number format before saving.

## Structure

- `index.html` — bilingual public landing page
- `pages/about.html` — informational page
- `pages/` — admin login, dashboard, reservations, court management, and settings
- `assets/css/styles.css` — shared styles, responsive layouts, and RTL support
- `assets/js/app.js` — language switching and shared page behavior
- `assets/js/admin.js` — demo persistence, reservation validation, and admin interactions
- `assets/images/brand/` — supplied Tamas logos and app icons
- `assets/icons/` — original SVG icons
- `assets/fonts/` — licensed font files, if provided

No framework, backend, payment gateway, or build step is required.
