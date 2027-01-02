#!/usr/bin/env python
"""
Build the site's image assets from the raw WhatsApp field photos in source-images/.

Run from the project root:  python scripts/prepare-images.py

- reads the renamed originals in source-images/ (one per descriptive slug)
- writes responsive WebP derivatives (480 / 900 / 1600 px wide) plus a JPEG fallback
- builds the logo in light + dark variants, favicons and a social share card

Originals stay untouched in source-images/; everything under public/images/ is
generated, so the script can be re-run at any time.
"""

import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source-images"
OUT = ROOT / "public" / "images"

# renamed original in source-images/ -> (slug, human caption, service/sector tag)
PHOTOS = {
    "underground-surveyor-portrait.jpeg": (
        "underground-surveyor-portrait",
        "Mine surveyor underground on a production level",
        "mine-surveying",
    ),
    "load-haul-dumper-underground.jpeg": (
        "load-haul-dumper-underground",
        "LHD loader positioning on an underground level",
        "mine-surveying",
    ),
    "development-drift-lighting.jpeg": (
        "development-drift-lighting",
        "Development drift lit for survey pick-up",
        "mine-surveying",
    ),
    "total-station-field-book.jpeg": (
        "total-station-field-book",
        "Total station set up with field book and observation notes",
        "survey-equipment",
    ),
    "survey-marks-rock-face.jpeg": (
        "survey-marks-rock-face",
        "Face pegs and survey marks painted on a stope face",
        "mine-surveying",
    ),
    "underground-tunnel-service-cables.jpeg": (
        "underground-tunnel-service-cables",
        "Drive with trailing cables surveyed against the planned line",
        "mine-surveying",
    ),
    "mine-safety-signage.jpeg": (
        "mine-safety-signage",
        "Underground safety signage at a crosscut",
        "mine-safety",
    ),
    "loading-equipment-underground.jpeg": (
        "loading-equipment-underground",
        "Production loader working a blasted face",
        "mine-surveying",
    ),
    "stope-face-safety-sign.jpeg": (
        "stope-face-safety-sign",
        "Stope face with mandatory no-smoking signage",
        "mine-safety",
    ),
    "underground-chamber-lighting.jpeg": (
        "underground-chamber-lighting",
        "Chamber intersection surveyed for volume reconciliation",
        "mine-surveying",
    ),
    "ladderway-access-tunnel.jpeg": (
        "ladderway-access-tunnel",
        "Ladderway and services surveyed through a raise",
        "mine-surveying",
    ),
    "surveyor-total-station-operation.jpeg": (
        "surveyor-total-station-operation",
        "Resident surveyor taking a shot with a total station underground",
        "mine-surveying",
    ),
    "grade-control-face-mark.jpeg": (
        "grade-control-face-mark",
        "Grade control reference pegged on a development face",
        "grade-control",
    ),
    "underground-blue-total-station.jpeg": (
        "underground-blue-total-station",
        "Surveyor operating a total station underground with cap lamp",
        "mine-surveying",
    ),
    "total-station-underground-setup.jpeg": (
        "total-station-underground-setup",
        "Total station levelled on a tripod inside an underground drive",
        "survey-equipment",
    ),
    "surveyor-access-drift-case.jpeg": (
        "surveyor-access-drift-case",
        "Carrying survey gear down a lit underground drift",
        "mine-surveying",
    ),
    "tripod-setup-rock-face.jpeg": (
        "tripod-setup-rock-face",
        "Setting up a survey tripod against an underground heading",
        "mine-surveying",
    ),
    "gnss-pole-bubble-level.jpeg": (
        "gnss-pole-bubble-level",
        "Checking the circular bubble level on a GNSS rover pole",
        "survey-equipment",
    ),
    "construction-scaffolding-gnss.jpeg": (
        "construction-scaffolding-gnss",
        "GNSS RTK pick-up inside steel scaffolding and formwork",
        "engineering-surveying",
    ),
    "gnss-controller-reservoir-site.jpeg": (
        "gnss-controller-reservoir-site",
        "Handheld GNSS field controller overlooking civil works and water",
        "engineering-surveying",
    ),
    "rebar-column-setting-out.jpeg": (
        "rebar-column-setting-out",
        "Column reinforcement cage checked inside structural formwork",
        "engineering-surveying",
    ),
    "gnss-rover-sunrise-embankment.jpeg": (
        "gnss-rover-sunrise-embankment",
        "Early-morning GNSS rover and controller on an embankment",
        "gnss-rtk",
    ),
    "gnss-base-station-tripod.jpeg": (
        "gnss-base-station-tripod",
        "GNSS base station established on a tripod in open bush",
        "gnss-rtk",
    ),
    "gnss-base-rover-field-setup.jpeg": (
        "gnss-base-rover-field-setup",
        "RTK rover with base receivers running across rocky terrain",
        "gnss-rtk",
    ),
    "zimbabwe-topo-map-sheet.jpeg": (
        "zimbabwe-topo-map-sheet",
        "Published 1:50,000 Zimbabwe topographic map sheet reference",
        "topographical",
    ),
}

WIDTHS = (480, 900, 1600)


def build_photos():
    dest = OUT / "projects"
    dest.mkdir(parents=True, exist_ok=True)
    manifest = []
    for raw, (slug, caption, tag) in PHOTOS.items():
        src_path = SOURCE / raw
        if not src_path.exists():
            print(f"  ! missing {raw}")
            continue
        im = ImageOps.exif_transpose(Image.open(src_path)).convert("RGB")
        orig_w, orig_h = im.size
        ratio = orig_h / orig_w

        for w in WIDTHS:
            if w > orig_w:
                continue
            h = round(w * ratio)
            resized = im.resize((w, h), Image.LANCZOS)
            resized.save(dest / f"{slug}-{w}.webp", "WEBP", quality=80, method=6)

        # JPEG fallback at the largest sensible size
        fb_w = min(1600, orig_w)
        fb = im if orig_w <= 1600 else im.resize((fb_w, round(fb_w * ratio)), Image.LANCZOS)
        fb.save(dest / f"{slug}.jpg", "JPEG", quality=82, optimize=True, progressive=True)

        widths = sorted(w for w in WIDTHS if w <= orig_w)
        manifest.append(
            {
                "slug": slug,
                "caption": caption,
                "tag": tag,
                "width": orig_w,
                "height": orig_h,
                "renditions": widths,
            }
        )
        print(f"  + {slug}  ({orig_w}x{orig_h}) -> {widths}")

    (OUT / "manifest.json").write_text(
        json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
    )
    print(f"  + manifest.json ({len(manifest)} photos)")
    return manifest


def trim_to_art(im):
    """Crop the logo image to its artwork so it sits tightly in the layout."""
    alpha = im.split()[-1]
    bbox = alpha.getbbox()
    return im.crop(bbox) if bbox else im


def logo_variants():
    """Derive transparent logo marks from the single black-background PNG/JPEG."""
    src = SOURCE / "logo.jpeg"
    if not src.exists():
        print("  ! logo.jpeg missing")
        return
    im = ImageOps.exif_transpose(Image.open(src)).convert("L")  # luminance = the artwork
    im = im.resize((1200, 1200), Image.LANCZOS)

    # slight contrast lift so the anti-aliased edge stays clean when used as alpha
    lut = [min(255, int(v * 1.06)) for v in range(256)]
    mask = im.point(lut)

    def tinted(color):
        layer = Image.new("RGBA", mask.size, color)
        layer.putalpha(mask)
        return trim_to_art(layer)

    light = tinted((236, 240, 244, 255))  # silver-white mark for dark backgrounds
    dark = tinted((12, 16, 20, 255))  # ink mark for light backgrounds

    (OUT / "brand").mkdir(parents=True, exist_ok=True)
    brand = OUT / "brand"
    # 360 px is ample for a 64 px slot at 3x DPR and keeps the header payload small
    for name, img in (("logo-light.png", light), ("logo-dark.png", dark)):
        img.thumbnail((360, 360), Image.LANCZOS)
        img.save(brand / name, "PNG", optimize=True)
        print(f"  + brand/{name} {img.size}")

    # square app icon: dark plate, mark inset
    icon = Image.new("RGBA", (512, 512), (10, 13, 16, 255))
    mark = light.copy()
    mark.thumbnail((380, 380), Image.LANCZOS)
    icon.alpha_composite(mark, ((512 - mark.width) // 2, (512 - mark.height) // 2))
    icon.save(OUT / "brand" / "icon-512.png", "PNG", optimize=True)
    icon.resize((192, 192), Image.LANCZOS).save(OUT / "brand" / "icon-192.png", "PNG", optimize=True)
    icon.resize((180, 180), Image.LANCZOS).save(OUT / "brand" / "apple-touch-icon.png", "PNG")
    icon.resize((32, 32), Image.LANCZOS).save(OUT / "brand" / "favicon-32.png", "PNG")
    print("  + brand/icon-512.png, icon-192.png, apple-touch-icon.png, favicon-32.png")


FONT_CANDIDATES = [
    ("C:/Windows/Fonts/seguisb.ttf", "C:/Windows/Fonts/segoeui.ttf"),
    ("/System/Library/Fonts/Helvetica.ttc", "/System/Library/Fonts/Helvetica.ttc"),
    ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"),
]


def card_font(size, bold=True):
    """Best-effort system font for the share card; None when nothing is installed."""
    for bold_path, regular_path in FONT_CANDIDATES:
        path = bold_path if bold else regular_path
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return None


def social_card():
    """1200x630 share card: charcoal type panel + fieldwork photograph."""
    photo_path = OUT / "projects" / "surveyor-total-station-operation-900.webp"
    if not photo_path.exists():
        candidates = sorted((OUT / "projects").glob("*-900.webp"))
        photo_path = candidates[0] if candidates else None

    PANEL = 660
    card = Image.new("RGBA", (1200, 630), (10, 13, 16, 255))

    if photo_path and photo_path.exists():
        photo = Image.open(photo_path).convert("RGB")
        width = 1200 - PANEL
        scale = max(width / photo.width, 630 / photo.height)
        photo = photo.resize((round(photo.width * scale), round(photo.height * scale)), Image.LANCZOS)
        left = (photo.width - width) // 2
        top = (photo.height - 630) // 2
        photo = photo.crop((left, top, left + width, top + 630))
        card.paste(photo, (PANEL, 0))

        # soften the join so the photo melts into the panel instead of butting up to it
        feather = 120
        mask = Image.new("L", (feather, 630))
        for x in range(feather):
            # opaque at the seam, transparent 120 px in: the photo fades into the panel
            mask.paste(int(255 * (1 - x / feather) ** 0.8), (x, 0, x + 1, 630))
        card.paste(Image.new("RGBA", (feather, 630), (10, 13, 16, 255)), (PANEL, 0), mask)

    draw = ImageDraw.Draw(card)

    logo = Image.open(OUT / "brand" / "logo-light.png").convert("RGBA")
    logo.thumbnail((150, 150), Image.LANCZOS)
    card.alpha_composite(logo, (72, 66))

    draw = ImageDraw.Draw(card)
    name_font = card_font(74, bold=True)
    strap_font = card_font(20, bold=False)
    place_font = card_font(18, bold=False)
    phone_font = card_font(30, bold=True)

    bone = (236, 240, 244)
    silver = (150, 160, 170)
    signal = (242, 118, 42)

    if name_font:
        draw.text((70, 258), "Surveyor", font=name_font, fill=bone)
        draw.text((70, 338), "WemuAfrica", font=name_font, fill=bone)
    if strap_font:
        draw.text((74, 448), "SURVEY  ·  GIS  ·  MINE SURVEYING", font=strap_font, fill=silver)
    if place_font:
        draw.text((74, 484), "Harare, Zimbabwe  ·  nationwide mobilisation", font=place_font, fill=silver)
    if phone_font:
        draw.text((72, 534), "+263 77 993 3841", font=phone_font, fill=signal)

    draw.line([(PANEL, 0), (PANEL, 630)], fill=(242, 118, 42, 90), width=3)

    card.convert("RGB").save(OUT / "og-default.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    print("  + og-default.jpg")


if __name__ == "__main__":
    print("Photos:")
    build_photos()
    print("Brand:")
    logo_variants()
    social_card()
    print("Done.")
