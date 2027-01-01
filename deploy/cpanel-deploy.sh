#!/usr/bin/env bash
#
# Deploy Surveyor WemuAfrica on cPanel from the terminal.
#
#   bash ~/surveyor/deploy/cpanel-deploy.sh [domain]
#
# First run: clones the repository into ~/surveyor, installs production
# dependencies, writes .env, creates and seeds the SQLite database, then copies
# the public files into ~/public_html. Later runs: pulls main, refreshes
# dependencies and assets, and clears the caches. Safe to re-run.
#
# It never overwrites an existing .env or database, so re-running will not
# change the APP_KEY or wipe enquiries.

set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/ConsoleMangena/surveyor_wemuafrica.git}"
DOMAIN="${1:-surveyorwemuafrica.co.zw}"
APP_DIR="${APP_DIR:-$HOME/surveyor}"
WEB_DIR="${WEB_DIR:-$HOME/public_html}"

step() { printf '\n==> %s\n' "$*"; }
warn() { printf 'warning: %s\n' "$*" >&2; }
die() { printf '\nerror: %s\n' "$*" >&2; exit 1; }

# --- checks ---------------------------------------------------------------
step "Checking PHP"
command -v php >/dev/null 2>&1 || die "php is not on PATH. Deploy through File Manager instead: see deploy/README.md."
PHP_BIN="$(command -v php)"
"$PHP_BIN" -r 'exit(PHP_VERSION_ID >= 80300 ? 0 : 1);' \
  || die "PHP 8.3 or newer is required, this account runs $("$PHP_BIN" -r 'echo PHP_VERSION;'). Set it in MultiPHP Manager."
printf '    PHP %s\n' "$("$PHP_BIN" -r 'echo PHP_VERSION;')"
"$PHP_BIN" -r 'exit(extension_loaded("pdo_sqlite") ? 0 : 1);' \
  || die "the pdo_sqlite extension is missing. Enable it under Select PHP Version -> Extensions."

# --- code -----------------------------------------------------------------
if [ -d "$APP_DIR/.git" ]; then
    step "Updating the application in $APP_DIR"
    command -v git >/dev/null 2>&1 || die "git is missing but $APP_DIR is a checkout. Remove $APP_DIR and run again."
    # Anything edited on the server is discarded; the repository is the source of truth.
    git -C "$APP_DIR" fetch --quiet origin
    git -C "$APP_DIR" reset --hard --quiet "@{u}" 2>/dev/null \
        || git -C "$APP_DIR" reset --hard --quiet origin/main
else
    step "Fetching the application into $APP_DIR"
    if command -v git >/dev/null 2>&1; then
        git clone --quiet "$REPO_URL" "$APP_DIR"
    else
        warn "git is not available, downloading a tarball instead"
        tmp="$(mktemp -d)"
        curl -fsSL "https://github.com/ConsoleMangena/surveyor_wemuafrica/archive/refs/heads/main.tar.gz" \
            | tar -xz -C "$tmp"
        mkdir -p "$APP_DIR"
        tar -c -C "$tmp/surveyor_wemuafrica-main" . | tar -x -C "$APP_DIR"
        rm -rf "$tmp"
    fi
fi
cd "$APP_DIR"

# --- dependencies ---------------------------------------------------------
if [ -d vendor ] && [ "${FORCE_COMPOSER:-0}" != "1" ] && [ -f vendor/autoload.php ]; then
    step "Dependencies already installed (set FORCE_COMPOSER=1 to refresh)"
else
    step "Installing production dependencies"
    COMPOSER=()
    if [ -f "$APP_DIR/composer.phar" ]; then
        COMPOSER=("$PHP_BIN" "$APP_DIR/composer.phar")
    elif [ -f "$HOME/composer.phar" ]; then
        COMPOSER=("$PHP_BIN" "$HOME/composer.phar")
    elif command -v composer >/dev/null 2>&1; then
        COMPOSER=("$(command -v composer)")
    elif command -v composer2 >/dev/null 2>&1; then
        COMPOSER=("$(command -v composer2)")
    else
        die "composer was not found. Run: php -r \"copy('https://getcomposer.org/installer','/tmp/ci');\" && php /tmp/ci --install-dir=$HOME --filename=composer.phar, then run this script again."
    fi
    printf '    using %s\n' "${COMPOSER[*]}"
    "${COMPOSER[@]}" install --no-dev --optimize-autoloader --no-interaction --no-progress
fi

# --- environment ----------------------------------------------------------
if [ -f .env ]; then
    step "Keeping the existing .env"
else
    step "Writing .env for https://$DOMAIN"
    sed "s|__DOMAIN__|$DOMAIN|g" deploy/env.production > .env
    "$PHP_BIN" artisan key:generate --force --no-interaction >/dev/null
    printf '    APP_KEY generated\n'
fi
chmod 600 .env

# --- database -------------------------------------------------------------
step "Preparing the SQLite database"
[ -f database/database.sqlite ] || touch database/database.sqlite
"$PHP_BIN" artisan migrate --force --no-interaction

services=$("$PHP_BIN" -r '
    $db = new PDO("sqlite:database/database.sqlite");
    try { echo (int) $db->query("select count(*) from services")->fetchColumn(); }
    catch (Throwable $e) { echo 0; }
' 2>/dev/null || echo 0)

if [ "$services" = "0" ]; then
    step "Seeding the content (services, fieldwork, equipment, FAQs)"
    "$PHP_BIN" artisan db:seed --force --no-interaction
else
    printf '    %s services already present\n' "$services"
fi

# --- web root ------------------------------------------------------------
step "Copying public files into $WEB_DIR"
[ -d "$WEB_DIR" ] || die "$WEB_DIR does not exist. Is this a cPanel account with public_html?"
rm -rf "$WEB_DIR/build" "$WEB_DIR/images"
cp -R public/build public/images "$WEB_DIR"/
cp deploy/public_html/index.php "$WEB_DIR/index.php"
cp deploy/public_html/.htaccess "$WEB_DIR/.htaccess"
# robots.txt is generated so the sitemap address matches the deployed domain
printf 'User-agent: *
Allow: /

Sitemap: https://%s/sitemap.xml
' "$DOMAIN" > "$WEB_DIR/robots.txt"
printf '    index.php, .htaccess, build/ (%s files in manifest), images/\n' \
    "$("$PHP_BIN" -r 'echo count(json_decode(file_get_contents("public/build/manifest.json"), true));')"

# --- permissions ---------------------------------------------------------
step "Setting permissions"
chmod -R ug+rwX storage bootstrap/cache
printf '    storage/ and bootstrap/cache/ writable\n'

# --- caches --------------------------------------------------------------
step "Rebuilding caches"
"$PHP_BIN" artisan optimize:clear >/dev/null
"$PHP_BIN" artisan config:cache >/dev/null
"$PHP_BIN" artisan route:cache >/dev/null
"$PHP_BIN" artisan view:cache >/dev/null
printf '    config, routes and views cached\n'

# --- summary -------------------------------------------------------------
step "Deployed"
app_url=$(grep -m1 '^APP_URL=' .env | cut -d= -f2-)

cat <<SUMMARY
    application   $APP_DIR
    web root      $WEB_DIR
    address       $app_url
    domain check  https://$DOMAIN
    database      $APP_DIR/database/database.sqlite

    Check, in this order:
      https://$DOMAIN/
      https://$DOMAIN/services
      https://$DOMAIN/sitemap.xml
      https://$DOMAIN/images/brand/favicon-32.png
      the contact form, then:
      cd $APP_DIR && php artisan tinker --execute="\\App\\Models\\Enquiry::newest()->take(5)->get(['name','phone','created_at'])"

    Errors are logged to $APP_DIR/storage/logs/laravel.log
SUMMARY
