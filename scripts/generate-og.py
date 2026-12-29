#!/usr/bin/env python3
"""Generate per-locale Open Graph cards (1200x630) for руль.бел (ru, be, en)."""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'og'
OUT.mkdir(parents=True, exist_ok=True)

FONT_CANDIDATES = [
	'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
	'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
	'/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
	'/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
]


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
	paths = FONT_CANDIDATES if bold else FONT_CANDIDATES[1:] + FONT_CANDIDATES[:1]
	for candidate in paths:
		p = Path(candidate)
		if p.exists():
			return ImageFont.truetype(str(p), size)
	return ImageFont.load_default()


CARDS = {
	'ru': {
		'brand': 'РУЛЬ.БЕЛ',
		'prefix': 'Ремонт',
		'highlight': '[рулевых реек]',
		'city': 'ГРОДНО · 53.6694°N 23.8131°E',
		'stats': '15 ЛЕТ ОПЫТА   ·   ГАРАНТИЯ 6 МЕСЯЦЕВ   ·   ДИАГНОСТИКА 0 BYN',
	},
	'be': {
		'brand': 'РУЛЬ.БЕЛ',
		'prefix': 'Рамонт',
		'highlight': '[рулявых рэек]',
		'city': 'ГРОДНА · 53.6694°N 23.8131°E',
		'stats': '15 ГАДОЎ ДОСВЕДУ   ·   ГАРАНТЫЯ 6 МЕСЯЦАЎ   ·   ДЫЯГНОСТЫКА 0 BYN',
	},
	'en': {
		'brand': 'WHEEL / РУЛЬ.БЕЛ',
		'prefix': 'Steering rack',
		'highlight': '[repair]',
		'city': 'HRODNA · 53.6694°N 23.8131°E',
		'stats': '15 YEARS FOCUS   ·   6-MONTH WARRANTY   ·   FREE DIAGNOSTICS',
	},
}


def render_card(locale: str, copy: dict[str, str]) -> None:
	w, h = 1200, 630
	img = Image.new('RGB', (w, h), (5, 5, 6))
	d = ImageDraw.Draw(img)

	# Outer hairline and crimson top accent stripe
	d.rectangle([24, 24, w - 25, h - 25], outline=(42, 42, 46), width=1)
	d.rectangle([24, 24, 260, 29], fill=(225, 6, 19))

	# Top row: city + phone
	f_meta = load_font(20, bold=False)
	f_brand = load_font(62, bold=False)
	f_title = load_font(56, bold=True)
	f_stats = load_font(20, bold=True)

	d.text((64, 58), copy['city'], fill=(160, 160, 166), font=f_meta)
	phone = '+375 33 669-43-39'
	pw = d.textlength(phone, font=f_meta)
	d.text((w - 64 - pw, 58), phone, fill=(242, 242, 240), font=f_meta)

	# Brand + DriveElectro-style right-shifted highlight title
	d.text((64, 128), copy['brand'], fill=(242, 242, 240), font=f_brand)

	prefix_x = 160
	title_y = 220
	d.text((prefix_x, title_y), copy['prefix'], fill=(242, 242, 240), font=f_title)
	prefix_w = d.textlength(copy['prefix'] + ' ', font=f_title)
	hl_x = int(prefix_x + prefix_w)
	hl_w = int(d.textlength(copy['highlight'], font=f_title))
	d.rectangle([hl_x - 12, title_y - 6, hl_x + hl_w + 14, title_y + 68], fill=(225, 6, 19))
	d.text((hl_x, title_y), copy['highlight'], fill=(255, 255, 255), font=f_title)

	# Composite hero rack visual cleanly in lower center without crossing the footer rule
	rack_path = ROOT / 'public' / 'images' / 'hero-rack-dark.webp'
	if rack_path.exists():
		rack = Image.open(rack_path).convert('RGB')
		target_w = 860
		target_h = int(round(target_w * rack.height / rack.width))
		rack_resized = rack.resize((target_w, target_h), Image.Resampling.LANCZOS)
		img.paste(rack_resized, ((w - target_w) // 2, 292))

	# Bottom stats rule
	d.line([(64, 548), (w - 64, 548)], fill=(42, 42, 46), width=1)
	d.text((64, 566), copy['stats'], fill=(210, 210, 214), font=f_stats)

	out_path = OUT / f'{locale}.png'
	img.save(out_path, 'PNG', optimize=True)
	print(f'wrote {out_path.relative_to(ROOT)}')


def main() -> None:
	for locale, copy in CARDS.items():
		render_card(locale, copy)


if __name__ == '__main__':
	main()
