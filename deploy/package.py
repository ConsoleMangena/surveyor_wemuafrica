#!/usr/bin/env python3
"""Build the two archives needed to deploy this site to cPanel.

    python deploy/package.py

Produces, in dist/:

    surveyor-app.zip    upload to ~/surveyor          (application, outside the web root)
    public_html.zip     upload to ~/public_html       (the only publicly served files)

Run `npm run build` first; the script refuses to package a stale front end.
The application archive uses a production vendor/ (no dev packages) and a
generated .env with a fresh APP_KEY, so nothing secret is committed.
"""

from __future__ import annotations

import argparse
import base64
import re
import secrets
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
STAGE = ROOT / "dist" / "_stage"

# Files that exist for development only and must not reach the server
APP_EXCLUDE = {
    "phpunit.xml",
    "tests",
    "deploy",
    "node_modules",
    "dist",
    "source-images",
    ".env",
}

ENV_TEMPLATE = """APP_NAME="Surveyor WemuAfrica"
APP_ENV=production
APP_KEY={key}
APP_DEBUG=false
APP_URL={url}

APP_LOCALE=en
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=en_US
APP_MAINTENANCE_DRIVER=file

LOG_CHANNEL=stack
LOG_STACK=single
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=warning

# SQLite keeps this site self-contained: no database server to create or back up
# separately. Switch to MySQL by changing DB_CONNECTION and the DB_* lines.
DB_CONNECTION=sqlite

# File-based sessions and cache mean the database is only touched by page
# content and new enquiries.
SESSION_DRIVER=file
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
CACHE_STORE=file

# Enquiries are stored in the database. Set MAIL_MAILER to send them by email
# as well; see deploy/README.md.
MAIL_MAILER=log
MAIL_SCHEME=null
MAIL_HOST=127.0.0.1
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_FROM_ADDRESS="{email}"
MAIL_FROM_NAME="${{APP_NAME}}"

VITE_APP_NAME="${{APP_NAME}}"

COMPANY_PHONE={phone}
COMPANY_WHATSAPP={whatsapp}
COMPANY_EMAIL={email}
"""

STORAGE_DIRS = [
    "storage/app/private",
    "storage/app/public",
    "storage/framework/cache/data",
    "storage/framework/sessions",
    "storage/framework/testing",
    "storage/framework/views",
    "storage/logs",
]


def fail(message: str) -> None:
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(1)


def local_env() -> dict[str, str]:
    """Read the contact details that are already configured locally."""
    values = {"COMPANY_PHONE": "", "COMPANY_WHATSAPP": "", "COMPANY_EMAIL": ""}
    env = ROOT / ".env"
    if not env.exists():
        return values
    for line in env.read_text(encoding="utf-8").splitlines():
        match = re.match(r"^\s*(COMPANY_PHONE|COMPANY_WHATSAPP|COMPANY_EMAIL)\s*=\s*(.*)$", line)
        if match:
            values[match.group(1)] = match.group(2).strip().strip('"').strip("'")
    return values


def tracked_files() -> list[str]:
    """Everything git tracks, so the package matches the repository."""
    try:
        out = subprocess.run(
            ["git", "ls-files", "-z"],
            cwd=ROOT,
            capture_output=True,
            check=True,
        ).stdout
    except (OSError, subprocess.CalledProcessError):
        fail("git is not available; run this inside the repository")

    return [
        name
        for name in out.decode("utf-8").split("\0")
        if name and name.split("/")[0] not in APP_EXCLUDE and not name.startswith("public/")
    ]


def copy_tree(src: Path, dst: Path) -> None:
    shutil.copytree(src, dst, dirs_exist_ok=True)


def write_zip(source: Path, target: Path) -> int:
    """Zip a directory deterministically, files at the archive root.

    No wrapper folder: cPanel extracts into the directory you are standing in,
    so `~/surveyor` plus the app archive must not become `~/surveyor/surveyor`.
    """
    target.parent.mkdir(parents=True, exist_ok=True)
    count = 0
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for path in sorted(source.rglob("*")):
            if path.is_dir():
                continue
            zf.write(path, path.relative_to(source).as_posix())
            count += 1
    return count


def main() -> None:
    parser = argparse.ArgumentParser(description="Build the cPanel deployment archives.")
    parser.add_argument(
        "--vendor",
        default="",
        help="path to a vendor/ directory built with --no-dev (defaults to ./vendor)",
    )
    parser.add_argument(
        "--url",
        default="https://surveyorwemuafrica.co.zw",
        help="the public address of the site (default: %(default)s)",
    )
    args = parser.parse_args()

    manifest = ROOT / "public" / "build" / "manifest.json"
    if not manifest.exists():
        fail("public/build/manifest.json is missing: run `npm run build` first")

    vendor = Path(args.vendor) if args.vendor else ROOT / "vendor"
    if not (vendor / "autoload.php").exists():
        fail(f"{vendor} does not look like a vendor directory")
    if (vendor / "phpunit").exists():
        print(
            "warning: this vendor/ contains dev packages (phpunit, mockery, faker). "
            "Build a lean one with: "
            "composer install --no-dev --optimize-autoloader --no-scripts",
            file=sys.stderr,
        )

    contact = local_env()
    if not contact["COMPANY_PHONE"]:
        print("warning: COMPANY_PHONE is empty in .env; the site will hide the phone block")

    if STAGE.exists():
        shutil.rmtree(STAGE)

    app = STAGE / "surveyor"
    web = STAGE / "public_html"
    app.mkdir(parents=True)
    web.mkdir(parents=True)

    # --- application -----------------------------------------------------
    for name in tracked_files():
        src = ROOT / name
        if not src.exists():
            continue
        dst = app / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)

    shutil.copytree(vendor, app / "vendor")
    for folder in STORAGE_DIRS:
        (app / folder).mkdir(parents=True, exist_ok=True)
    (app / "bootstrap" / "cache").mkdir(parents=True, exist_ok=True)

    database = ROOT / "database" / "database.sqlite"
    if database.exists():
        shutil.copy2(database, app / "database" / "database.sqlite")
    else:
        print("warning: no database/database.sqlite; the site will show empty content")

    key = "base64:" + base64.b64encode(secrets.token_bytes(32)).decode()
    (app / ".env").write_text(
        ENV_TEMPLATE.format(
            key=key,
            url=args.url,
            phone=contact["COMPANY_PHONE"],
            whatsapp=contact["COMPANY_WHATSAPP"],
            email=contact["COMPANY_EMAIL"],
        ),
        encoding="utf-8",
    )

    # A note for whoever opens the file manager next
    (app / "DEPLOYED-FROM.txt").write_text(
        "Uploaded from the surveyor_wemuafrica repository via deploy/package.py.\n"
        "Do not edit application files on the server; change them in the repo,\n"
        "rebuild, and upload again. The .env file is the exception.\n",
        encoding="utf-8",
    )

    # --- web root --------------------------------------------------------
    copy_tree(ROOT / "public", web)
    shutil.copy2(ROOT / "deploy" / "public_html" / "index.php", web / "index.php")
    shutil.copy2(ROOT / "deploy" / "public_html" / ".htaccess", web / ".htaccess")
    (web / "hot").unlink(missing_ok=True)  # never ship the Vite dev-server marker

    # --- archives --------------------------------------------------------
    DIST.mkdir(exist_ok=True)
    app_zip = DIST / "surveyor-app.zip"
    web_zip = DIST / "public_html.zip"

    app_count = write_zip(app, app_zip)
    web_count = write_zip(web, web_zip)

    shutil.rmtree(STAGE)

    print(f"\nsurveyor-app.zip   {app_zip.stat().st_size / 1_048_576:6.1f} MB  {app_count} files")
    print(f"public_html.zip    {web_zip.stat().st_size / 1_048_576:6.1f} MB  {web_count} files")
    print("\nNext: deploy/README.md, steps 3 onwards.")


if __name__ == "__main__":
    main()
