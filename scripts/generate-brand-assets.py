#!/usr/bin/env python3
"""Generate crisp geometric Steering Wheel brand icons (SVG, PNG, ICO) for руль.бел."""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
PUBLIC.mkdir(parents=True, exist_ok=True)

FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  <rect width="64" height="64" fill="#050505"/>
  <rect x="2" y="2" width="60" height="60" stroke="#e10613" stroke-width="2"/>
  <circle cx="32" cy="32" r="20" stroke="#f2f2f0" stroke-width="4.5"/>
  <circle cx="32" cy="32" r="5" fill="#e10613"/>
  <line x1="13" y1="30" x2="27" y2="30" stroke="#f2f2f0" stroke-width="4" stroke-linecap="square"/>
  <line x1="37" y1="30" x2="51" y2="30" stroke="#f2f2f0" stroke-width="4" stroke-linecap="square"/>
  <line x1="32" y1="37" x2="32" y2="51" stroke="#f2f2f0" stroke-width="4" stroke-linecap="square"/>
</svg>
"""


def draw_icon(size: int) -> Image.Image:
	scale = 4
	s = size * scale
	img = Image.new('RGB', (s, s), (5, 5, 6))
	d = ImageDraw.Draw(img)

	# Crimson inner perimeter hairline
	pad = int(s * 0.035)
	bw = max(2, int(s * 0.03))
	d.rectangle([pad, pad, s - pad - 1, s - pad - 1], outline=(225, 6, 19), width=bw)

	# Outer steering wheel rim
	cx, cy = s // 2, s // 2
	r_outer = int(s * 0.32)
	rim_w = max(4, int(s * 0.072))
	d.ellipse(
		[cx - r_outer, cy - r_outer, cx + r_outer, cy + r_outer],
		outline=(242, 242, 240),
		width=rim_w,
	)

	# Horizontal and bottom spokes
	spoke_w = max(4, int(s * 0.062))
	spoke_y = cy - int(s * 0.025)
	d.line([(cx - r_outer + rim_w // 2, spoke_y), (cx + r_outer - rim_w // 2, spoke_y)], fill=(242, 242, 240), width=spoke_w)
	d.line([(cx, cy), (cx, cy + r_outer - rim_w // 2)], fill=(242, 242, 240), width=spoke_w)

	# Crimson center hub
	r_hub = int(s * 0.092)
	d.ellipse([cx - r_hub, cy - r_hub, cx + r_hub, cy + r_hub], fill=(225, 6, 19))

	return img.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
	(PUBLIC / 'favicon.svg').write_text(FAVICON_SVG, encoding='utf-8')
	icon_512 = draw_icon(512)
	icon_512.save(PUBLIC / 'icon.png', 'PNG')

	apple_180 = draw_icon(180)
	apple_180.save(PUBLIC / 'apple-icon.png', 'PNG')

	icon_48 = draw_icon(48)
	icon_48.save(PUBLIC / 'favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])
	print('wrote favicon.svg, icon.png, apple-icon.png, favicon.ico')


if __name__ == '__main__':
	main()
