# Surveyor WemuAfrica — website

Marketing site for **Surveyor WemuAfrica**, a Harare-based surveying, GIS and mining
consultancy led by Moreblessing Kunaka. Built with Laravel + Inertia + React, using the
brand's own fieldwork photographs.

The design language is deliberately technical rather than generic-corporate: survey-marker
orange on charcoal, monospaced coordinate labels, contour and grid motifs, and the practice's
real underground photography. Copy is written to be accurate — no invented project counts,
client names, testimonials or certificate numbers.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Hero, practice statement, six services, underground feature, fieldwork strip, process, hire teaser, FAQ, call to action |
| `/services` | All six service lines with deliverables and enquiry links |
| `/services/{slug}` | Full scope, deliverables sidebar, "how this is quoted", related services |
| `/fieldwork` | Filterable photo log with keyboard-accessible lightbox |
| `/equipment` | Hire steps, instrument list, hire terms, hire FAQ |
| `/about` | Principal, how we work, coverage, credentials & verification panel |
| `/contact` | Enquiry form (project type + location, as the business asks for), direct channels, FAQs |
| `/sitemap.xml` | Generated sitemap |

## Stack

- Laravel 13 (PHP 8.3+) with SQLite by default
- Inertia.js 3 + React 19, Vite 8
- Tailwind CSS 4 with a small design-token layer in `resources/css/app.css`
- Self-hosted variable fonts (Space Grotesk, Inter, JetBrains Mono) — no external font/CDN calls
- PHPUnit feature tests, no browser test dependency

## Local setup

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
npm run build          # or: npm run dev
php artisan serve
```

Open http://localhost:8000.

## Contact details

The published channels are live on the site: **+263 77 993 3841** (call and WhatsApp) and
**info@surveyorwemuafrica.co.zw**. They are not hard-coded in React — `config/company.php`
reads them from the environment, and any channel left empty is hidden rather than showing a
placeholder:

```dotenv
COMPANY_PHONE=0779933841          # local or international form both accepted
COMPANY_WHATSAPP=0779933841       # digits only
COMPANY_EMAIL=info@surveyorwemuafrica.co.zw
```

`App\Support\Phone` normalises whatever form is configured into the display text
(`+263 77 993 3841`), the `tel:` href (`tel:+263779933841`) and the `wa.me` link with a
prefilled opening message, and `HandleInertiaRequests` shares those derived values with every
page as `company.phone_display`, `company.phone_href`, `company.whatsapp_url`, and so on.

Social profiles (Instagram, Facebook, TikTok) live in `config/company.php` under `social`.

## Location and Google profile

The practice is presented as a **Gweru** business on Third Street, matching its Google Business
Profile (category: Land surveyor). Everything location-related is read from `config/company.php`:
`city`, `address_street`, `address_locality`, `address_region`, `coordinates` and `service_areas`,
which feed the header, footer, contact page, JSON-LD and sitemap.

The Google review strip on the home and contact pages is driven by the `google` block in the same
file:

```php
'google' => [
    'rating' => 5.0,          // set to null to hide the strip entirely
    'reviews' => 3,
    'category' => 'Land surveyor',
    'url' => 'https://www.google.com/maps/search/?api=1&query=Surveyor%20WemuAfrica%20Gweru',
],
```

Update `rating` and `reviews` when the profile changes; the site is not quoting anything it cannot
source. Opening hours are deliberately not published until they are confirmed.

## Where the content lives

Editorial content is seeded into the database so it can be edited without touching JSX:

| Content | Seeder | Model |
| --- | --- | --- |
| Services | `database/seeders/ServiceSeeder.php` | `Service` |
| Fieldwork log (photo + caption) | `database/seeders/FieldworkSeeder.php` | `FieldworkEntry` |
| Equipment | `database/seeders/EquipmentSeeder.php` | `EquipmentItem` |
| FAQs | `database/seeders/FaqSeeder.php` | `Faq` |

Re-run after editing: `php artisan migrate:fresh --seed` (destroys local data) or
`php artisan db:seed` (upserts by natural key, safe to repeat).

Page-level marketing copy (hero headline, section intros, process steps) sits in the React
pages under `resources/js/Pages/`.

## Images

Raw photos stay in `source-images/` with descriptive names. Everything under `public/images/`
is generated:

```bash
python scripts/prepare-images.py
```

That script:

- writes responsive WebP renditions (480 / 900 / 1600 px, never upscaled) plus a JPEG fallback
- writes `public/images/manifest.json`, which the Laravel `PhotoLibrary` reads to build `srcset`
- derives transparent light/dark versions of the supplied logo, favicons, the app icon and the
  social share card from the single supplied logo
- draws the share card's name, strap line and phone number in the first available system font
  (Segoe UI, Helvetica, DejaVu); if none is installed the card falls back to photo + logo only

To add a photo: drop `source-images/<slug>.jpeg` in, add it to the `PHOTOS` map in the script,
re-run it, then add a `FieldworkEntry` in `FieldworkSeeder` using that slug.

The real logo lock-up — the ring, the `SW` initials and the name inside it — is used as-is
everywhere the brand appears: header and footer via `public/images/brand/logo-light.png`, the
favicon and app icons, and the JSON-LD `logo` field. The transparent PNG is generated from
`source-images/logo.jpeg`, so replacing the source logo and re-running
`python scripts/prepare-images.py` updates every surface at once. Give it at least
`h-12` (56 px) of height on mobile, where the name inside the ring is the first thing to
disappear.

## Enquiries

`POST /contact` validates (name, project type, 20+ character message, email *or* phone,
consent), rejects honeypot submissions, is rate limited to 6 requests per minute, and stores to
the `enquiries` table with a `status` of `new`.

Read them with:

```bash
php artisan tinker --execute="\App\Models\Enquiry::newest()->take(5)->get(['id','name','project_type','location','created_at'])->each(fn(\$e) => print(\$e->id.' '.\$e->name.PHP_EOL));"
```

A log line is written on each submission (`ContactController@store`). Once SMTP is configured,
replace that log line with a notification mail — the comment in the controller marks the spot.

## Tests

```bash
php artisan test
```

Covers every route, service detail pages, 404 behaviour, presence of every fieldwork image on
disk, successful enquiry storage, validation failures, honeypot rejection, project-type
whitelisting, contact-form prefill from a service link, and the sitemap.

## Deploying

The production target is cPanel shared hosting, where only `public_html` is reachable from the
web. Keep the Laravel application outside `public_html` (for example in `~/surveyor`) and place
only the contents of `public/` (`build/`, `images/`, `robots.txt`, `.htaccess` and an updated
`index.php` that points at `../surveyor` and calls `$app->usePublicPath(__DIR__)`) inside
`~/public_html`.

`public/build` is committed on purpose so assets do not need to be built on cPanel. The server
needs **PHP 8.3+** with SQLite (`pdo_sqlite`, `sqlite3`) and no queue worker or cron job.

Elsewhere (a VPS, Laravel Cloud, Docker), the standard arrangement is `public/` as the document
root, `APP_ENV=production`, `APP_DEBUG=false`, a real `APP_URL`, then:

```bash
composer install --no-dev --optimize-autoloader
php artisan migrate --seed --force
php artisan config:cache route:cache view:cache
```

`DB_*` can point at MySQL or PostgreSQL instead of SQLite; the schema is portable.
