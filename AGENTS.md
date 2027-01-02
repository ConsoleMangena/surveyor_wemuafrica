# Working in this repository

Marketing site for Surveyor WemuAfrica: **Laravel 13 + Inertia 3 + React 19 + Tailwind 4**.
Read `README.md` first; it covers setup, content locations and the image pipeline.

## Rules that matter here

- **Do not invent business facts.** No fabricated client names, project counts, tonnages,
  testimonials, registration numbers or certifications. Copy must stay defensible. Where a fact
  is unknown (phone, email, address), it is config- and env-driven and hidden when empty rather
  than replaced with a placeholder. The details the client confirmed are configured and live:
  `0779933841` for phone and WhatsApp, `info@surveyorwemuafrica.co.zw` for email. The base is
  Gweru, Third Street, and the 5.0 Google rating with 3 reviews comes from the business's Google
  Business Profile; both live only in `config/company.php`, so update them there and nowhere else.
- **No em dashes in copy.** Long dashes (—) stacked through marketing copy are the loudest
  machine-written tell. Use a full stop, comma, colon, semicolon or brackets instead. The
  middle dot (·) is a deliberate design separator in labels and titles and stays.
- **Content lives in seeders, presentation lives in React.** Services, fieldwork entries,
  equipment and FAQs are database rows seeded from `database/seeders/`. Page copy is in
  `resources/js/Pages/`.
- **Images are generated, never hand-edited.** Originals sit in `source-images/<slug>.jpeg`;
  run `python scripts/prepare-images.py` to rebuild `public/images/` and the manifest. Do not
  add binary assets directly to `public/images/projects/`.
- **The brand mark is the real logo, not a drawing.** Use
  `public/images/brand/logo-light.png` (generated from `source-images/logo.jpeg`) wherever the
  brand appears — header, footer, icons, structured data. Never substitute an SVG monogram or
  redraw it, and keep the rendered height at `h-12` or more so the name inside the ring stays
  legible.
- **Deployment keeps the app out of the web root.** cPanel serves `public_html` only, so keep
  the application outside `public_html` (for example `~/surveyor`) and place only the web
  files (`build/`, `images/`, `robots.txt`, `.htaccess` and a bridged `index.php` calling
  `$app->usePublicPath(__DIR__)`) in `~/public_html`. Never copy application files into
  `public_html` and never commit `dist/`.
- **Phone numbers go through `App\Support\Phone`.** Configure the local form
  (`0779933841`); the class derives display text, `tel:` and `wa.me` links, and
  `HandleInertiaRequests` shares them as `company.phone_display`, `company.phone_href`,
  `company.whatsapp_display` and `company.whatsapp_url`. Do not hard-code numbers in JSX.

## Conventions

- Pages: `resources/js/Pages/**` with a static `layout` pointing at `SiteLayout`.
- Shared primitives: `resources/js/Components/` (`Seo`, `PageHero`, `Reveal`, `Photo`,
  `Accordion`, `FieldworkGrid`, `EnquiryForm`, `Button`, `ServiceIcon`).
- Server data: controllers in `app/Http/Controllers/` render Inertia pages; `App\Support\Presenter`
  shapes Eloquent models for the frontend and `App\Support\PhotoLibrary` resolves image `srcset`s
  from the manifest.
- Forms: `StoreEnquiryRequest` holds validation and messages; keep the honeypot field.
- Styling: Tailwind utilities in JSX, design tokens and custom motifs in
  `resources/css/app.css`. Use the token colours (`ink`, `signal`, `silver`, `bone`), not raw hex.
- Accessibility is a requirement: labelled inputs, `aria-expanded` on disclosures, keyboard
  support in the lightbox (Esc, arrows), visible focus states, `prefers-reduced-motion` respected.

## Before you finish

```bash
npm run build
php artisan test
```

Both must pass. `php artisan migrate --seed` should also complete without errors, because the
seeders are the content source of truth.
