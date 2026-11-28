# Customization Guide

## Brand colours

Change the three brand tokens at the top of `assets/css/style.css`:

```css
:root {
  --navy: #0A0A0A;
  --coral: #F06449;
  --sand: #F4EFE6;
}
```

The theme uses opacity variations of these tokens for subdued surfaces, borders and overlays. `dark-mode.css` adjusts those derived surfaces while retaining the same colour identity.

## Typography

The template uses exactly two font families: Cormorant Garamond for editorial/display headings and DM Sans for interface/body text. Update the Google Fonts import in `style.css` if substituting either family, and keep the family references in `--serif` and `--sans` synchronized.

## Spacing and layout

`--page-pad: 30px` controls the shared left/right gutter. The responsive stylesheet keeps the same page gutter across desktop, tablet and mobile. Section spacing is controlled by `.section` and `.section-sm`.

## Images

Every image is a `.jpg` with its own file name, so you can add your own photo by saving it over the placeholder:

- Banner backgrounds (home heroes and every inner-page header): `assets/images/banners/`
- Feature photos inside sections: `assets/images/sections/`
- Blog cards: `assets/images/blog/post-01.jpg` to `post-06.jpg`
- Home category tiles: `assets/images/categories/`
- Vehicle photography: `assets/images/vehicles/fleet-01.jpg` to `fleet-08.jpg`

The complete list, with where each image appears and a suggested size, is in `assets/images/README.md`.

To use a different file name or folder, change the path in one of two places: the `IMAGES` block at the top of `assets/js/pages.js` (images placed with `<img>`), or the `IMAGE PATHS (CSS backgrounds)` block at the end of `assets/css/style.css` (testimonial, login, 404 and coming-soon banners). Inner-page headers show their banner behind a dark blue overlay so the heading stays readable. Keep vehicle images distinct within the same fleet listing.

## Content

Public page content and reusable components are kept in `assets/js/pages.js`. The `vehicles` array near the top of the file contains sample vehicle names, categories, prices and specifications. Do not use those sample rates as live commercial pricing.
