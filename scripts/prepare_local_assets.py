"""One-off helper: copy and normalize covers, logo, favicons and Open Graph images.

Run from the web folder:  python scripts/prepare_local_assets.py
Requires Pillow and PyMuPDF (already used by the KDP factory).
"""
from __future__ import annotations

import os
import shutil
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

WEB = Path(__file__).resolve().parent.parent
KDP = WEB.parent
COVERS = WEB / "src" / "assets" / "covers"
PUBLIC = WEB / "public"
OG = PUBLIC / "og"
COVERS.mkdir(parents=True, exist_ok=True)
OG.mkdir(parents=True, exist_ok=True)

NAVY = (10, 30, 63)
NAVY_DARK = (6, 20, 43)
GOLD = (198, 155, 75)
CREAM = (250, 245, 233)
CREAM_LIGHT = (255, 252, 244)
INK_SOFT = (190, 200, 216)

KINDLE_COVERS = {
    "terapia-abuela.jpg": "factory/humor/terapia-abuela/deliver/terapia-de-abuela-cover-kindle.jpg",
    "manual-mexico.jpg": "factory/humor/manual-cubano-mexico/deliver/manual-cubano-mexico-cover-kindle.jpg",
    "manual-canada.jpg": "factory/humor/manual-cubano-canada/deliver/manual-cubano-canada-cover-kindle.jpg",
    "manual-miami.jpg": "factory/humor/manual-cubano-miami/deliver/manual-cubano-miami-cover-kindle.jpg",
    "manual-espana.jpg": "factory/humor/manual-cubano-espana/deliver/manual-cubano-espana-cover-kindle.jpg",
    "manual-alemania.jpg": "factory/humor/manual-cubano-alemania/deliver/manual-cubano-alemania-cover-kindle.jpg",
    "lesson-planning.jpg": "factory/book1/deliver/Lesson-Planning-for-Teachers_cover-kindle.jpg",
    "learn-english-polyglot.jpg": "factory/english/book3-polyglot-method/deliver/learn-english-like-a-polyglot-cover-kindle.jpg",
    "ce-faci-asere.jpg": "factory/idiomas/ce-faci-asere/deliver/ce-faci-asere-cover-kindle.jpg",
    "leo-bolt.jpg": "factory/kids_stories/art/cover_leo-bolt-stolen-sun.jpg",
    "nova-night.jpg": "factory/kids_stories/art/cover_nova-night-forgot-to-end.jpg",
    "cuaderno-afasia.jpg": "factory/logopedia/afasia-vol1/cuaderno-de-afasia-cover-kindle.jpg",
    "cuaderno-dislexia.jpg": "factory/logopedia/dislexia-vol1/cuaderno-de-dislexia-cover-kindle.jpg",
    "estimulacion-cognitiva.jpg": "factory/logopedia/estimulacion-vol1/cover_front.png",
}

WRAP_COVERS = {
    "sopa-vol1.jpg": "factory/puzzles/sopa-letras-vol1/cover.pdf",
    "sopa-vol2.jpg": "factory/puzzles/sopa-letras-vol2/cover.pdf",
    "sudoku-vol1.jpg": "factory/puzzles/sudoku-vol1/cover.pdf",
    "planner-2027-weekly.jpg": "factory/agendas2027/planner-2027-weekly/cover.pdf",
}

TARGET_WIDTH = 1000


def save_cover(im: Image.Image, dest: Path, width: int = TARGET_WIDTH) -> None:
    im = im.convert("RGB")
    if im.width > width:
        h = round(im.height * width / im.width)
        im = im.resize((width, h), Image.Resampling.LANCZOS)
    im.save(dest, "JPEG", quality=90, optimize=True, progressive=True)
    print(f"  {dest.name}: {im.size}, {dest.stat().st_size // 1024} KB")


def crop_front_from_pdf(pdf_path: Path) -> Image.Image:
    doc = pymupdf.open(str(pdf_path))
    page = doc[0]
    dpi = 200
    pix = page.get_pixmap(dpi=dpi, alpha=False)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    total_in = page.rect.width / 72.0
    front_in = 8.625  # 8.5 trim + 0.125 outer bleed
    x0 = round((total_in - front_in) / total_in * im.width)
    return im.crop((x0, 0, im.width, im.height))


def prepare_covers() -> None:
    print("Covers:")
    for name, rel in KINDLE_COVERS.items():
        src = KDP / rel
        if not src.exists():
            print(f"  MISSING {src}")
            continue
        save_cover(Image.open(src), COVERS / name)
    for name, rel in WRAP_COVERS.items():
        src = KDP / rel
        if not src.exists():
            print(f"  MISSING {src}")
            continue
        save_cover(crop_front_from_pdf(src), COVERS / name)


def prepare_logo_and_icons() -> None:
    print("Logo and icons:")
    logo_src = KDP / "author" / "Logotipo literario JGG en azul y oro.png"
    logo = Image.open(logo_src).convert("RGB")
    logo.save(WEB / "src" / "assets" / "logo-jgg.png", optimize=True)
    print(f"  logo-jgg.png: {logo.size}")

    # Sample background and locate the monogram (above the author name line).
    bg = logo.getpixel((8, 8))
    print(f"  logo background: {bg}")

    # Monogram sits in the upper-middle; author name starts near y=820 of 1254.
    w, h = logo.size
    mono = logo.crop((round(w * 0.085), round(h * 0.20), round(w * 0.915), round(h * 0.635)))
    side = max(mono.size)
    canvas = Image.new("RGB", (side, side), bg)
    canvas.paste(mono, ((side - mono.width) // 2, (side - mono.height) // 2))

    canvas.resize((256, 256), Image.Resampling.LANCZOS).save(
        WEB / "src" / "assets" / "logo-mark.png", optimize=True
    )

    for size, filename in [(64, "favicon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
        canvas.resize((size, size), Image.Resampling.LANCZOS).save(PUBLIC / filename, optimize=True)
        print(f"  {filename}: {size}x{size}")

    # Apple touch icon: full logo on its cream background, rounded corners.
    touch = logo.resize((180, 180), Image.Resampling.LANCZOS).convert("RGBA")
    mask = Image.new("L", (180, 180), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 179, 179), radius=28, fill=255)
    touch.putalpha(mask)
    touch.save(PUBLIC / "apple-touch-icon.png", optimize=True)
    print("  apple-touch-icon.png: 180x180")


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    for candidate in candidates:
        for base in (os.environ.get("WINDIR", r"C:\Windows") + r"\Fonts",):
            path = Path(base) / candidate
            if path.exists():
                return ImageFont.truetype(str(path), size)
    return ImageFont.load_default(size=size)


def draw_tracked(draw: ImageDraw.ImageDraw, xy, text: str, font, fill, tracking: float = 0.0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    line = ""
    for word in words:
        test = (line + " " + word).strip()
        if draw.textlength(test, font=font) <= max_width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def make_og(lang: str) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), NAVY)
    draw = ImageDraw.Draw(img)

    # Subtle warm glow on the right, cooler tone on the left.
    glow = Image.new("RGB", (w, h), NAVY)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((760, -260, 1480, 460), fill=(40, 55, 86))
    gd.ellipse((-260, 330, 420, 1010), fill=(14, 38, 76))
    glow = glow.filter(ImageFilter.GaussianBlur(130))
    img = Image.blend(img, glow, 0.75)
    draw = ImageDraw.Draw(img)

    # Thin gold frame.
    draw.rounded_rectangle((30, 30, w - 30, h - 30), radius=22, outline=(150, 118, 58), width=2)

    # Logo card on the left.
    logo = Image.open(WEB / "src" / "assets" / "logo-jgg.png").convert("RGB")
    logo_size = 330
    logo = logo.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    lx, ly = 78, (h - logo_size) // 2
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((lx + 8, ly + 14, lx + logo_size + 8, ly + logo_size + 14), radius=26, fill=(0, 0, 0, 110))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.alpha_composite(img.convert("RGBA"), shadow).convert("RGB")
    draw = ImageDraw.Draw(img)
    mask = Image.new("L", (logo_size, logo_size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, logo_size - 1, logo_size - 1), radius=22, fill=255)
    img.paste(logo, (lx, ly), mask)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle((lx, ly, lx + logo_size, ly + logo_size), radius=22, outline=(198, 155, 75), width=3)

    # Text block on the right.
    tx = 462
    serif_bold = ["georgiab.ttf", "georgia.ttf", "timesbd.ttf"]
    serif = ["georgia.ttf", "times.ttf"]
    sans_bold = ["segoeuib.ttf", "arialbd.ttf", "arial.ttf"]
    sans = ["segoeui.ttf", "arial.ttf"]

    if lang == "es":
        eyebrow = "AUTOR  ·  ESPAÑOL E INGLÉS"
        headline = "Libros para disfrutar, regalar y compartir."
        sub = "15 títulos publicados en Amazon: humor, pasatiempos, idiomas, agendas y cuentos."
        cta = "amazon.com/author/jasonguerra"
    else:
        eyebrow = "AUTHOR  ·  SPANISH & ENGLISH"
        headline = "Books to enjoy, gift, and share."
        sub = "15 titles published on Amazon: humor, puzzles, languages, planners and stories."
        cta = "amazon.com/author/jasonguerra"

    f_eyebrow = load_font(sans_bold, 22)
    f_head = load_font(serif_bold, 58)
    f_sub = load_font(sans, 25)
    f_cta = load_font(sans_bold, 23)

    draw_tracked(draw, (tx, 106), eyebrow, f_eyebrow, GOLD, tracking=2.2)
    draw.line((tx, 146, tx + 92, 146), fill=GOLD, width=3)

    y = 174
    for line in wrap_text(draw, headline, f_head, max_width=650):
        draw.text((tx, y), line, font=f_head, fill=CREAM_LIGHT)
        y += 66

    y += 14
    for line in wrap_text(draw, sub, f_sub, max_width=640):
        draw.text((tx, y), line, font=f_sub, fill=INK_SOFT)
        y += 35

    # CTA pill.
    cy = 512
    pill_w = round(draw.textlength(cta, font=f_cta)) + 54
    draw.rounded_rectangle((tx, cy, tx + pill_w, cy + 52), radius=26, fill=GOLD)
    draw.text((tx + 27, cy + 12), cta, font=f_cta, fill=NAVY_DARK)

    dest = OG / f"og-{lang}.png"
    img.save(dest, "PNG", optimize=True)
    print(f"  {dest.name}: {img.size}, {dest.stat().st_size // 1024} KB")


if __name__ == "__main__":
    prepare_covers()
    prepare_logo_and_icons()
    make_og("es")
    make_og("en")
    print("Done.")
