# Page Guide & Dashboard Usage

## Public website

- **Homepage 1 (`index.html`)** — conversion-led cinematic landing page with a coastal hero, booking dock, fleet categories, featured cars, benefits, process, testimonials and a closing booking CTA.
- **Homepage 2 (`index-2.html`)** — a cinematic full-bleed hero with a glass trip planner, city marquee, interactive "what kind of day" journey picker, scrollable fleet carousel, a day-timeline, numbered promises, a testimonial slider and a giant "Where to?" call to action. Styles use the `h2x-*` prefix.
- **Fleet (`pages/fleet.html`)** — searchable vehicle list with category, transmission, fuel, price and passenger filters plus sort controls.
- **Vehicle details (`pages/car-details.html`)** — dynamic sample vehicle information based on the `id` query parameter, gallery, tabbed content and a booking form.
- **Pricing (`pages/pricing.html`)** — hourly, daily and weekly sample plans, long-stay messaging, luxury sample pricing and rental notes.
- **About (`pages/about.html`)** — brand story, purpose and operating principles.
- **Journal (`pages/blog.html`)** — featured article, searchable story cards and category filter.
- **Article (`pages/blog-details.html`)** — long-form story, author/date metadata and share placeholders.
- **Contact (`pages/contact.html`)** — contact methods, message form, map placeholder and FAQs.
- **Booking (`pages/booking.html`)** — route, vehicle, extras, customer, review, payment-placeholder and confirmation steps.
- **Authentication (`login`, `register`, `forgot-password`, `reset-password`)** — branded frontend screens ready for an authentication provider.
- **System pages (`404`, `coming-soon`)** — branded recovery screen and a local countdown placeholder.

## Customer dashboard

Open `pages/dashboard/index.html`. The left navigation separates the customer journey from operations tools. Use My bookings to search sample history; Active, Upcoming and Past pages split those records into useful views. Booking details includes a local sample cancellation action. Invoices, Saved vehicles, Notifications and Messages provide the supporting account screens. Profile, Account settings and Change password show editable sample forms.

Sample bookings confirmed in the booking flow are saved under `ad-demo-bookings` in localStorage and appear in My bookings in the same browser.

## Admin dashboard

Open `pages/admin/index.html`. The operations workspace is separate from the customer dashboard. Vehicle Management includes availability selection, an edit route and a local delete action. Add Vehicle stores sample data in localStorage. Booking Management demonstrates status changes. Customers, Payments, Invoices, Messages, Reviews, Reports, Notifications, Vehicle Categories, Analytics and Settings are separate admin views.

All numbers and records are demonstration data; they are not connected to a live business system.
