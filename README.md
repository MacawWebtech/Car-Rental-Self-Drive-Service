# Atlantic Drive — Premium Self-Drive Rental HTML Template

A responsive, multi-page frontend template for a premium self-drive rental brand. The visual direction combines automotive editorial layouts, Swiss-inspired typography and a functional travel-booking interface. The two homepages are intentionally different: Homepage 1 is a cinematic conversion-led landing page; Homepage 2 is an editorial, image-led spread.

## Quick start

1. Extract the ZIP archive.
2. Open `index.html` in a modern browser, or serve the project from a local web server for the most reliable navigation and asset behavior.
3. Explore the public pages through the navigation, then open the sample portals:
   - Customer workspace: `pages/dashboard/index.html`
   - Admin workspace: `pages/admin/index.html`
4. Use the booking form and dashboard controls to try the local demo interactions.

A simple local server can be started from the project directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design system

- **Midnight Navy** — `#0A0A0A`
- **Coral Orange** — `#F06449`
- **Soft Sand** — `#F4EFE6`
- **Display typeface** — Cormorant Garamond
- **Interface typeface** — DM Sans
- **Page gutter** — 30px on desktop, tablet and mobile
- **Branding** — Atlantic Drive motion logo (PNG) in the header, footer, auth pages and dashboards, plus SVG/PNG/ICO favicons on every page

CSS custom properties are in `assets/css/style.css`. Theme surfaces and text are derived from the same three brand colours; no additional brand accent palette is introduced.

## Project structure

```text
atlantic-drive/
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   ├── dark-mode.css
│   │   ├── rtl.css
│   │   └── dashboard.css
│   ├── js/
│   │   ├── pages.js
│   │   ├── main.js
│   │   ├── booking.js
│   │   ├── fleet.js
│   │   ├── dashboard.js
│   │   └── admin.js
│   └── images/
│       ├── atlantic-drive-logo.png          (original colours, for light backgrounds)
│       ├── atlantic-drive-logo-light.png    (light version used on the navy header/footer)
│       ├── atlantic-drive-logo.svg          (previous vector logo, no longer used)
│       ├── favicon.svg / favicon.ico / PNG variants
│       ├── banners/        (hero + page header backgrounds)
│       ├── sections/       (feature photos)
│       ├── blog/
│       ├── categories/
│       ├── vehicles/
│       └── README.md       (every image path + suggested sizes)
├── pages/
│   ├── dashboard/
│   ├── admin/
│   └── public inner pages
├── documentation/
├── index.html
├── index-2.html
├── sitemap.xml
└── robots.txt
```

## Included experiences

- Two distinct homepages.
- Fleet browsing, category/transmission/fuel/passenger filters, search and sorting.
- Vehicle detail page with gallery, tabs and booking CTA.
- Pricing, About, Contact, Blog listing and Blog detail pages.
- Multi-step sample booking workflow and confirmation screen.
- Login, registration, forgot-password and reset-password screens.
- Custom 404 and Coming Soon pages.
- Customer workspace: overview, bookings, active/upcoming/past rentals, booking details/cancellation, saved vehicles, invoices, notifications, messages, profile, settings and password screen.
- Admin workspace: overview, analytics, vehicle management, add/edit vehicle screens, category management, bookings, customer records, payment records, invoices, messages, reviews, reports, notifications and settings.
- Light/dark theme toggle, RTL toggle, mobile navigation and reduced-motion support.

## Important demo limitation

This is a frontend template. Booking, availability, customer authentication, payment, email, newsletter and map integrations are not connected to real services. Sample interactions use browser-side JavaScript and `localStorage` to demonstrate expected behavior. The UI intentionally labels prices and booking data as sample data. Connect the relevant APIs and services before production use.

## Dependencies

- HTML5, CSS3 and JavaScript ES6+.
- Bootstrap 5.3 stylesheet is included by CDN for framework compatibility; the custom Atlantic Drive layout and component styles are maintained in local stylesheets.
- Google Fonts are loaded by CSS (Cormorant Garamond and DM Sans).

An internet connection is needed for the remote Bootstrap stylesheet and Google Fonts. Core layout, local images and JavaScript are included in the project.

## Documentation

See `documentation/` for installation, structure, customization, integration and changelog notes.


## Testimonial profile photos

Upload your own square JPG portraits to `assets/images/testimonials/` as `sarah-mitchell.jpg`, `ethan-carter.jpg`, and `emily-parker.jpg`. These paths are used in both home-page testimonial sections. Initials remain visible until each photo is added. See `assets/images/testimonials/README.md`.
