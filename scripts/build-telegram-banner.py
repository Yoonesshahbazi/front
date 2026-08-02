#!/usr/bin/env python3
"""ساخت بنر «کانال تلگرام کورمگا» برای کاروسل صفحهٔ خانه (۱۱۲۰×۶۳۰).

    pip install Pillow arabic-reshaper python-bidi
    mkdir -p /tmp/banner-fonts && curl -sL -o /tmp/banner-fonts/Vazirmatn-Medium.ttf \
      https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/ttf/Vazirmatn-Medium.ttf
    python scripts/build-telegram-banner.py --bg /path/to/art.png

خروجی: public/banners/campaign-cm-channel.{webp,jpg}
(مسیر بدون کلمهٔ telegram — بعضی اپراتورهای موبایل این کلمه را در URL فیلتر می‌کنند.)
"""

from __future__ import annotations

import argparse
from pathlib import Path

import arabic_reshaper
from bidi.algorithm import get_display
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1120, 630
BRAND_YELLOW = (254, 214, 2)
INK = (18, 13, 2)
TELEGRAM_BLUE = (42, 171, 238)  # #2AABEE

SCRIPT_DIR = Path(__file__).resolve().parent
FONT_DIR = Path("/tmp/banner-fonts")
FA_MEDIUM = FONT_DIR / "Vazirmatn-Medium.ttf"
# Gaming Angular Italic — لایسنس فعلی Personal Use (exFont)
DISPLAY_FONT = SCRIPT_DIR / "fonts" / "Gaming-AngularItalic-Exfont7193.otf"


def fa(text: str) -> str:
    return get_display(arabic_reshaper.reshape(text))


def cover(img: Image.Image, w: int, h: int) -> Image.Image:
    img = img.convert("RGB")
    sw, sh = img.size
    scale = max(w / sw, h / sh)
    resized = img.resize((max(1, round(sw * scale)), max(1, round(sh * scale))), Image.LANCZOS)
    rw, rh = resized.size
    left = (rw - w) // 2
    # کمی بالاتر از مرکز تا سر شخصیت بریده نشود
    top = max(0, int((rh - h) * 0.35))
    return resized.crop((left, top, left + w, top + h))


def linear_gradient(size, top_alpha: int, bottom_alpha: int) -> Image.Image:
    w, h = size
    mask = Image.new("L", (1, h))
    for y in range(h):
        t = y / max(1, h - 1)
        mask.putpixel((0, y), round(top_alpha + (bottom_alpha - top_alpha) * t))
    return mask.resize((w, h))


def radial_mask(size, cx, cy, rx, ry, peak: int) -> Image.Image:
    """هاله نرم بیضوی برای جدا کردن متن از پس‌زمینه."""
    w, h = size
    small = Image.new("L", (w // 4, h // 4), 0)
    ImageDraw.Draw(small).ellipse(
        [(cx - rx) / 4, (cy - ry) / 4, (cx + rx) / 4, (cy + ry) / 4],
        fill=peak,
    )
    small = small.filter(ImageFilter.GaussianBlur(rx / 12))
    return small.resize((w, h), Image.LANCZOS)


def text_layer(text, font, fill, spacing=0.0, stroke=0, stroke_fill=None, pad=80, per_char=True):
    """متن را روی لایهٔ شفاف مستقل می‌کشد تا بشود shear/glow اعمال کرد.

    per_char=False برای فارسی لازم است تا اتصال حروف به هم نریزد.
    """
    widths = [font.getlength(ch) for ch in text]
    total = sum(widths) + spacing * max(0, len(text) - 1)
    asc, desc = font.getmetrics()
    layer = Image.new("RGBA", (round(total) + pad * 2, asc + desc + pad * 2), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    kwargs = dict(font=font, fill=fill, stroke_width=stroke, stroke_fill=stroke_fill)
    if not per_char:
        draw.text((pad, pad), text, **kwargs)
        return layer
    x = float(pad)
    for ch, cw in zip(text, widths):
        draw.text((x, pad), ch, **kwargs)
        x += cw + spacing
    return layer


def shear(layer: Image.Image, factor: float) -> Image.Image:
    w, h = layer.size
    extra = round(abs(factor) * h)
    canvas = Image.new("RGBA", (w + extra, h), (0, 0, 0, 0))
    canvas.paste(layer, (extra // 2, 0))
    return canvas.transform(
        canvas.size,
        Image.AFFINE,
        (1, factor, -factor * h / 2, 0, 1, 0),
        resample=Image.BICUBIC,
    )


def paste_centered(base, layer, cx, cy):
    lw, lh = layer.size
    base.alpha_composite(layer, (round(cx - lw / 2), round(cy - lh / 2)))


def telegram_glyph(size: int, color) -> Image.Image:
    """آیکن هواپیمای تلگرام، بدون وابستگی به فونت آیکنی."""
    s = size * 4
    layer = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    pts = [(0.03, 0.45), (0.98, 0.06), (0.80, 0.95), (0.42, 0.70), (0.36, 0.62)]
    draw.polygon([(x * s, y * s) for x, y in pts], fill=color)
    tail = [(0.40, 0.68), (0.37, 0.93), (0.55, 0.79)]
    draw.polygon([(x * s, y * s) for x, y in tail], fill=color)
    return layer.resize((size, size), Image.LANCZOS)


def build(bg_path: Path) -> Image.Image:
    base = cover(Image.open(bg_path), W, H).convert("RGBA")

    # تیره‌کردن سینمایی سبک: کمی بالا، بیشتر پایین
    shade = Image.new("RGBA", (W, H), (6, 7, 12, 255))
    base = Image.composite(shade, base, linear_gradient((W, H), 45, 30)).convert("RGBA")
    bottom = Image.new("RGBA", (W, H), (4, 5, 9, 255))
    base = Image.composite(bottom, base, linear_gradient((W, H), 0, 150)).convert("RGBA")

    # هالهٔ نرم پشت بلوک متن تا کنتراست حروف حفظ شود
    halo = Image.new("RGBA", (W, H), (3, 4, 8, 255))
    base = Image.composite(halo, base, radial_mask((W, H), W / 2, H * 0.5, 560, 190, 130))
    base = base.convert("RGBA")

    # ── لوگوتایپ Coremega (فونت خودش ایتالیک است؛ shear لازم نیست) ─
    word_font = ImageFont.truetype(str(DISPLAY_FONT), 96)
    glow = text_layer("Coremega", word_font, BRAND_YELLOW, spacing=-2, pad=100).filter(
        ImageFilter.GaussianBlur(22)
    )
    glow.putalpha(glow.getchannel("A").point(lambda v: int(v * 0.4)))
    paste_centered(base, glow, W / 2, H * 0.46)

    word = text_layer(
        "Coremega",
        word_font,
        BRAND_YELLOW,
        spacing=-2,
        stroke=3,
        stroke_fill=INK,
        pad=100,
    )
    paste_centered(base, word, W / 2, H * 0.46)

    # ── زیرنویس فارسی ─────────────────────────────────────────────
    sub_font = ImageFont.truetype(str(FA_MEDIUM), 25)
    sub_text = fa("کانال تلگرامی کورمگا فعال شد")
    sub_shadow = text_layer(
        sub_text, sub_font, (0, 0, 0, 190), pad=30, per_char=False
    ).filter(ImageFilter.GaussianBlur(7))
    paste_centered(base, sub_shadow, W / 2, H * 0.605)
    sub = text_layer(sub_text, sub_font, (255, 255, 255, 245), pad=30, per_char=False)
    paste_centered(base, sub, W / 2, H * 0.6)

    # خط تزئینی زرد زیر زیرنویس
    line = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(line)
    ld.rounded_rectangle(
        [W / 2 - 34, H * 0.665, W / 2 + 34, H * 0.665 + 3], 2, fill=BRAND_YELLOW + (200,)
    )
    base.alpha_composite(line)

    # ── آیدی تلگرام، گوشهٔ چپ‌پایین ───────────────────────────────
    handle_font = ImageFont.truetype(str(DISPLAY_FONT), 22)
    handle = "@coremega_game"
    icon_size = 26
    text_w = handle_font.getlength(handle)
    pad_x, pad_y, gap = 20, 12, 10
    pill_w = round(pad_x * 2 + icon_size + gap + text_w + 4)
    pill_h = round(pad_y * 2 + 28)
    px, py = 40, H - 40 - pill_h

    pill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pill)
    pd.rounded_rectangle(
        [px, py, px + pill_w, py + pill_h],
        radius=pill_h // 2,
        fill=(8, 10, 16, 165),
        outline=TELEGRAM_BLUE + (160,),
        width=2,
    )
    base.alpha_composite(pill)

    # دایرهٔ آبی تلگرام + هواپیما سفید داخلش
    badge = Image.new("RGBA", (icon_size, icon_size), (0, 0, 0, 0))
    ImageDraw.Draw(badge).ellipse([0, 0, icon_size - 1, icon_size - 1], fill=TELEGRAM_BLUE + (255,))
    plane = telegram_glyph(max(14, icon_size - 10), (255, 255, 255, 255))
    badge.alpha_composite(
        plane,
        ((icon_size - plane.size[0]) // 2 + 1, (icon_size - plane.size[1]) // 2),
    )
    base.alpha_composite(badge, (px + pad_x, py + (pill_h - icon_size) // 2))

    ImageDraw.Draw(base).text(
        (px + pad_x + icon_size + gap, py + pill_h / 2),
        handle,
        font=handle_font,
        fill=(255, 255, 255, 245),
        anchor="lm",
    )

    return base.convert("RGB")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bg", required=True, type=Path)
    parser.add_argument(
        "--out",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "public/banners/campaign-cm-channel",
    )
    args = parser.parse_args()

    img = build(args.bg)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    img.save(args.out.with_suffix(".webp"), format="WEBP", quality=88, method=6)
    img.save(args.out.with_suffix(".jpg"), format="JPEG", quality=86, optimize=True, progressive=True)
    for suffix in (".webp", ".jpg"):
        path = args.out.with_suffix(suffix)
        print(f"{path}  {path.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
