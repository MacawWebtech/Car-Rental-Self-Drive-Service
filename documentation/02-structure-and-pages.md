# Project Structure & Page Guide

## Shared assets

- `assets/css/style.css`: brand tokens, public components, layout and animation rules.
- `assets/css/responsive.css`: tablet and mobile behavior, plus reduced-motion handling.
- `assets/css/dark-mode.css`: dark-theme surface and contrast adjustments.
- `assets/css/rtl.css`: direction-aware public and workspace layout adjustments.
- `assets/css/dashboard.css`: customer and admin workspace styling.
- `assets/js/pages.js`: reusable HTML fragments, content templates, navigation and sample data.
- `assets/js/main.js`: public shell, theme/RTL controls, form feedback, navigation and reveal animations.
- `assets/js/booking.js`: multi-step booking form, summary calculation and local sample confirmation.
- `assets/js/fleet.js`: fleet search, filtering, price range, seating and sorting.
- `assets/js/dashboard.js`: customer portal booking history behavior.
- `assets/js/admin.js`: admin table search, availability control and demo vehicle form.

## Public pages

`index.html`, `index-2.html`, `pages/fleet.html`, `pages/car-details.html`, `pages/pricing.html`, `pages/about.html`, `pages/blog.html`, `pages/blog-details.html`, `pages/contact.html`, `pages/booking.html`, `pages/login.html`, `pages/register.html`, `pages/forgot-password.html`, `pages/reset-password.html`, `pages/404.html` and `pages/coming-soon.html`.

## Customer workspace

The pages in `pages/dashboard/` use a customer-focused side navigation and booking-first content layout. Profile, invoices, saved vehicles, notifications, messages, active/upcoming/past bookings and booking detail screens are included.

## Admin workspace

The pages in `pages/admin/` use a separate operations-focused workspace. Fleet inventory and booking tables, sample analytics, customer/payment/invoice records, messages, reviews, reports and settings are included.

## Routing

Each HTML file has a `data-page`, `data-area` and `data-base` attribute on the body. Shared JavaScript uses these values to render the appropriate page content and resolve asset paths from each folder depth. Keep these attributes intact when duplicating a page.
