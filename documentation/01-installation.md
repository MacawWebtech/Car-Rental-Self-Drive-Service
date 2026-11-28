# Installation Guide

## Local preview

The template is static HTML, CSS and JavaScript. No build step is required.

1. Extract the project archive.
2. Open a terminal in the `atlantic-drive` folder.
3. Start a static server with `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

Opening HTML directly from the file system works in modern browsers, but a local server is recommended for consistent navigation and query-string handling.

## Entry points

- Public landing page: `index.html`
- Alternative landing page: `index-2.html`
- Customer portal: `pages/dashboard/index.html`
- Admin portal: `pages/admin/index.html`

## External resources

Bootstrap 5.3.3 CSS and Google Fonts are referenced by CDN. The local CSS includes the full visual system and the project does not require a JavaScript framework or bundler.
