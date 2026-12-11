# MINUS Slimming Clinic, Nungambakkam: Landing Page

React + Vite landing page. Icons: lucide-react. Font: Public Sans.

Live: https://ara-tech-organization.github.io/Minus-Nungambakkam-Landing/

## Scripts

- `npm run dev`: local dev server
- `npm run build`: production build into `dist/`
- `npm run deploy`: build and publish `dist/` to the `gh-pages` branch (GitHub Pages)

Sections have clean URLs (`/form`, `/about`, `/faqs`, ...). `scripts/postbuild.js` writes one HTML file per section so they load directly on GitHub Pages.

Content (contact details, treatments, FAQs, reviews, video IDs) lives in `src/data.js`.
Images live in `public/images/`.

The booking form validates input and offers a "Continue on WhatsApp" hand-off. It is not yet
wired to a backend: see the `TODO` in `src/components/Hero.jsx`.
