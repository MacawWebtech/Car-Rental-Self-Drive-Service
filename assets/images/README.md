# Image guide

Every image on the site is a `.jpg` with its own file name. **To use your own photo, save it over the file listed
below (same name, `.jpg`).** To use a different file name or folder, change the path instead:

- Images placed with `<img>` tags: the `IMAGES` block at the top of `assets/js/pages.js`
- Images drawn by CSS (rows marked *CSS*): the `IMAGE PATHS (CSS backgrounds)` block at the end of `assets/css/style.css`

All paths are relative to the `assets/` folder. The files currently in place are placeholders.

## Banner backgrounds  (`assets/images/banners/`)

| File | Where it appears | Suggested size |
|---|---|---|
| `home-hero.jpg` | Home 1 - hero image | 1920 x 1080 |
| `home2-hero.jpg` | Home 2 - hero background | 1920 x 1080 |
| `home-voices-banner.jpg` *(CSS)* | Home 1 - testimonials section background | 1920 x 900 |
| `home2-cta-banner.jpg` | Home 2 - "Where to?" bottom banner | 1920 x 800 |
| `fleet-banner.jpg` | Fleet page header | 1920 x 600 |
| `car-details-banner.jpg` | Car details page header | 1920 x 600 |
| `pricing-banner.jpg` | Pricing page header | 1920 x 600 |
| `about-banner.jpg` | About page header | 1920 x 600 |
| `blog-banner.jpg` | Blog page header | 1920 x 600 |
| `blog-details-banner.jpg` | Blog article header | 1920 x 600 |
| `contact-banner.jpg` | Contact page header | 1920 x 600 |
| `booking-banner.jpg` | Booking page header | 1920 x 600 |
| `auth-banner.jpg` *(CSS)* | Login, Register, Forgot and Reset password (left panel) | 1200 x 1400 |
| `404-banner.jpg` *(CSS)* | 404 page (left panel) | 1200 x 1400 |
| `coming-soon-banner.jpg` *(CSS)* | Coming soon page (left panel) | 1200 x 1400 |

Page headers are wide and shallow and are cropped to fit, so keep the subject in the middle. A dark blue overlay is
added on top so the white heading stays readable on any photo.

## Feature photos  (`assets/images/sections/`)

| File | Where it appears | Suggested size |
|---|---|---|
| `home-story.jpg` | Home 1 - "our story" photo | 1200 x 900 |
| `pricing-feature.jpg` | Pricing - split image | 1200 x 900 |
| `about-intro.jpg` | About - intro photo | 1200 x 900 |
| `about-story.jpg` | About - second photo | 1200 x 900 |
| `blog-featured.jpg` | Blog - featured story | 1200 x 800 |
| `blog-details.jpg` | Blog article - main photo | 1600 x 900 |
| `car-gallery.jpg` | Car details - 3rd gallery thumbnail | 1200 x 800 |

## Blog cards  (`assets/images/blog/`)

`post-01.jpg` to `post-06.jpg`, in the order the cards appear on the Blog page. Suggested size 1200 x 800.

## Testimonial profile photos (`assets/images/testimonials/`)

| File | Where it appears | Suggested size |
|---|---|---|
| `sarah-mitchell.jpg` | Home 1 and Home 2 - Sarah Mitchell testimonial portrait | 400 x 400 |
| `ethan-carter.jpg` | Home 1 and Home 2 - Ethan Carter testimonial portrait | 400 x 400 |
| `emily-parker.jpg` | Home 1 and Home 2 - Emily Parker testimonial portrait | 400 x 400 |

Add your own square JPGs with these exact filenames. Until a photo is added, the site keeps the initials visible. See `assets/images/testimonials/README.md` for details.

## Category tiles  (`assets/images/categories/`)

`hatchback.jpg`, `sedan.jpg`, `suv.jpg`, `luxury.jpg` - the four tiles on Home 1. Suggested size 1000 x 800.

## Vehicles  (`assets/images/vehicles/`)

`fleet-01.jpg` to `fleet-08.jpg`, one per vehicle (also used for the fleet cards, booking, car details and dashboard
thumbnails). Keep roughly the same wide shape as the current files (about 2.2 : 1, e.g. 1200 x 540).

## Notes

- Keep files under about 400 KB each (JPEG quality 75-82) so pages stay fast.
- `banners/coastal-drive.jpg` and `banners/coastal-editorial.jpg` are the original sample photos. Nothing uses them
  any more; keep them for reference or delete them.
- `team/` is an empty folder for future team photos.

## Dashboard and admin profile photos  (`assets/images/team/`)

| File | Where it appears | Suggested size |
|---|---|---|
| `alex-rivera.jpg` | Customer dashboard - profile card, sidebar and top bar | 400 x 400 |
| `admin-team.jpg` | Admin sidebar/top bar and the "Atlantic Drive support" message row | 400 x 400 |
| `olivia-bennett.jpg` | Admin messages - Olivia Bennett | 400 x 400 |

These are placeholder avatars - save your own square JPGs over them using the same file names. Ethan Carter's admin
message row reuses `testimonials/ethan-carter.jpg`. Paths are in the `people` block of `IMAGES` in `assets/js/pages.js`.
