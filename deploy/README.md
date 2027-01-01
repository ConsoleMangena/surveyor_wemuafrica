# Deploying to cPanel

The site is a Laravel application, so it must not be dumped into `public_html` as-is: only
`public/` may be reachable from the web. cPanel fixes the web root at `~/public_html` for a
main domain, so the application goes one level up and the web root holds just the public files.

```
/home/USER/
├── surveyor/          application code, vendor, database, .env   <- NOT reachable from the web
└── public_html/       build/, images/, index.php, .htaccess      <- the only public files
```

`deploy/public_html/index.php` already points at `../surveyor`, so nothing has to be edited by
hand after upload.

## 1. Check the server first

In cPanel, open **MultiPHP Manager** and set the domain to **PHP 8.3 or newer** (the application
requires `^8.3`). The following extensions must be on, and are on virtually every cPanel build:

`pdo_sqlite`, `sqlite3`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`, `fileinfo`, `curl`

You can confirm in **Select PHP Version → Extensions**. Nothing else is needed: no Node.js on
the server, no queue worker, no cron job.

## 2. Deploy from the cPanel terminal

Open **Terminal** in cPanel (or SSH) and run these two lines:

```bash
cd ~
git clone https://github.com/ConsoleMangena/surveyor_wemuafrica.git surveyor
bash ~/surveyor/deploy/cpanel-deploy.sh surveyorwemuafrica.co.zw
```

Pass your own domain as the argument if it is not `surveyorwemuafrica.co.zw`. The script then:

1. checks PHP is 8.3+ with `pdo_sqlite`
2. installs the production dependencies with Composer (it finds `composer`,
   `composer2`, `~/composer.phar` or a local `composer.phar`; if none exists it stops and
   prints the command that installs one)
3. writes `.env` from `deploy/env.production`, pointing `APP_URL` at your domain, and generates
   `APP_KEY`
4. creates `database/database.sqlite`, runs the migrations and seeds the content
5. copies `build/`, `images/`, the patched `index.php` and `.htaccess` into `~/public_html`
6. sets `storage/` and `bootstrap/cache/` writable, then caches config, routes and views

To deploy again after a push, the same command is enough:

```bash
bash ~/surveyor/deploy/cpanel-deploy.sh surveyorwemuafrica.co.zw
```

It pulls `main`, resets any edits made on the server (the repository is the source of truth),
refreshes dependencies and assets, re-copies the web root and clears the caches. An existing
`.env` and an existing database are left untouched, so the `APP_KEY` and any enquiries survive.
Set `FORCE_COMPOSER=1` in front of the command when dependencies changed.

The clone step needs no credentials because the repository is public. If `git` is missing, the
script downloads the same code as a tarball instead.

## 3. Or upload the archives

Use this when the terminal is unavailable or Composer cannot run on the host.

On your computer, in the project folder:

```bash
npm run build                 # fresh assets in public/build
python deploy/package.py      # writes dist/surveyor-app.zip and dist/public_html.zip
```

This produces two uploads:

| File | Contains | Goes to |
| --- | --- | --- |
| `dist/surveyor-app.zip` | application, production `vendor/`, seeded SQLite database, generated `.env` | `~/surveyor` |
| `dist/public_html.zip` | `build/`, `images/`, `robots.txt`, patched `index.php`, `.htaccess` | `~/public_html` |

The application archive ships a `vendor/` built with `composer install --no-dev`, so the server
does not need Composer. A fresh `APP_KEY` is generated into the packaged `.env` on every run.

If you would rather build the vendor yourself, run
`composer install --no-dev --optimize-autoloader` in a scratch copy and pass
`python deploy/package.py --vendor /path/to/that/vendor`.

### Upload

Both archives hold their files at the root, so each one is extracted *inside* its own folder.
In cPanel **File Manager**:

1. Go to `/home/USER` (the home folder, above `public_html`) and create the folder `surveyor`.
2. Open `surveyor`, upload `surveyor-app.zip` there, use **Extract**, delete the zip.
   You should now see `app/`, `vendor/`, `artisan` and `.env` directly inside `surveyor`.
3. Open `public_html`, delete the default `index.html` or placeholder page, upload
   `public_html.zip` there, use **Extract**, delete the zip.
   You should now see `index.php`, `.htaccess`, `build/` and `images/` directly inside
   `public_html`, and no `public_html` folder inside it.

Do not extract `surveyor-app.zip` in `public_html`, and do not extract the web archive in your
home folder: either mistake breaks the paths. If it happens, delete the extracted files and
start that step again.

### Permissions

Right-click → **Change Permissions** (or `chmod` in **Terminal**):

```bash
chmod -R 755 ~/surveyor
chmod -R 775 ~/surveyor/storage ~/surveyor/bootstrap/cache
```

`storage/` and `bootstrap/cache/` must be writable by PHP, or the site returns a blank page with
a 500 error.

### Point the site at its domain

Open `~/surveyor/.env` in the File Manager editor and set the address it will be served from:

```dotenv
APP_URL=https://surveyorwemuafrica.co.zw
```

Add `www.` here only if you intend to serve the `www` host. Then, if you are using **Terminal**
(most cPanel accounts have it), run:

```bash
cd ~/surveyor
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

No terminal? Skip it: the site works without the caches, it is merely a little slower on the
first request.

### Enable HTTPS

In cPanel, **SSL/TLS Status** → run **AutoSSL** for the domain. Once the certificate is issued,
open `~/public_html/.htaccess` and uncomment the block at the bottom that redirects HTTP to HTTPS.

## Check the site

Visit the domain and confirm, in order:

- Home page loads with the logo and the fieldwork photographs
- `https://your-domain/services` and one service page open (this proves the rewrite works)
- Phone, WhatsApp and email links in the header and footer work
- The contact form submits and shows the confirmation banner
- `https://your-domain/sitemap.xml` returns XML
- `https://your-domain/images/brand/favicon-32.png` returns an image

Then look at `~/surveyor/storage/logs/laravel.log`: it should be empty of errors.

## Where enquiries go

Submissions are validated and written to the `enquiries` table in
`~/surveyor/database/database.sqlite`. Read them in **Terminal**:

```bash
cd ~/surveyor && php artisan tinker --execute="\App\Models\Enquiry::newest()->take(10)->get(['name','phone','email','project_type','created_at'])"
```

**The site does not email you yet.** To also receive each enquiry by email, set the cPanel
mailbox details in `.env` (`MAIL_MAILER=smtp`, `MAIL_HOST=localhost`, `MAIL_PORT=587`,
`MAIL_USERNAME=info@surveyorwemuafrica.co.zw`, `MAIL_PASSWORD=...`) and add a short notification
class to `app/Http/Controllers/ContactController.php`. Say the word and that can be wired in.
Until then, check the table weekly or ask for the notification.

## Updating the site later

1. Change the code in the repository, not on the server.
2. `npm run build` then `python deploy/package.py`.
3. Re-upload `public_html.zip` (it replaces `build/` and `images/`) and extract over the top.
4. If PHP files changed, download a copy of `~/surveyor/.env` first (it holds the live
   `APP_KEY` and your domain). Upload `surveyor-app.zip` to `~/surveyor` and extract over the
   top, then upload your saved `.env` back over the packaged one. Extracting writes a new
   `.env` with a different `APP_KEY`, which logs out sessions and changes encrypted values;
   restoring your copy avoids that.
5. Clear the caches afterwards (`cd ~/surveyor && php artisan optimize:clear`) so Blade and
   config changes show.

## Backups

The two things worth backing up are `~/surveyor/.env` (contains `APP_KEY`; losing it logs out
sessions and invalidates encrypted data) and `~/surveyor/database/database.sqlite` (site content
plus every enquiry). cPanel **Backup** covers both; a weekly download of those two files is
enough.

## Alternatives

**If your host lets you change the document root** (cPanel → **Domains** → the domain →
document root), point it at `~/surveyor/public` and upload the application archive only; the
patched `index.php` in this folder is then unnecessary. This is the cleanest arrangement
whenever it is offered.

**If you cannot upload above `public_html`**, create `~/public_html/surveyor` for the
application and change one line in `public_html/index.php` from
`dirname(__DIR__).'/surveyor'` to `__DIR__.'/surveyor'`. Slower to reason about and the files
sit inside the web root, so prefer the layout above.
