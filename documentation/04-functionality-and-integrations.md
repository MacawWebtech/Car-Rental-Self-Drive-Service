# JavaScript & Integration Guide

## Frontend interactions

- Responsive navigation opens from the mobile menu control.
- Light/dark theme preference is stored as `ad-theme` in `localStorage`.
- RTL preference is stored as `ad-rtl` and applied to the root document direction.
- Fleet search, category, transmission, fuel, passenger, price and sort controls filter the sample vehicle list.
- The booking wizard validates each step, calculates a sample estimate and stores a local booking record under `ad-demo-bookings`.
- Customer booking pages can display sample bookings confirmed in the same browser.
- Admin forms and availability controls demonstrate local interactions and status feedback.
- Contact, newsletter and account forms validate fields and display local demo feedback only.

## Production integration points

Replace the demo behavior with backend services for:

1. Vehicle inventory and real-time availability.
2. Pricing, taxes, extras and rental policies.
3. Customer registration, login, password reset and session management.
4. Booking creation, modification, cancellation and confirmation notifications.
5. Payment gateway checkout and payment status webhooks.
6. Contact and newsletter delivery services.
7. Maps and pick-up location search.
8. Invoice generation and downloadable receipts.

## Suggested booking API contract

A booking integration should accept a pickup location, return location, pickup and return timestamps, vehicle identifier, extras and verified customer details. The server should return a booking reference, confirmed inventory state, priced breakdown and clear next-step/payment URL. Validate availability and price again on the server before creating any actual reservation.

## Security notes

Do not trust prices, vehicle availability, booking identifiers or customer details from browser storage in production. Validate every request on the server, secure authentication cookies, protect account and admin routes, and use payment-provider hosted fields or tokenization.
