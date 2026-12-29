#!/usr/bin/env python3
"""
Generate cohesive DriveElectro-inspired imagery for руль.бел (wheel).

Reads curated source photographs from scripts/sources/ and writes optimised
WebP plates to public/images/:
  - hero-rack-dark.webp   : high-contrast silver steering rack on obsidian (#050505)
  - hero-rack-light.webp  : studio steering rack matted on technical daylight (#f4f4f1)
  - plate-*.webp          : obsidian-to-crimson duotone automotive workshop plates
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / 'scripts' / 'sources'
OUT = ROOT / 'public' / 'images'
OUT.mkdir(parents=True, exist_ok=True)


def build_crimson_lut() -> tuple[list[int], list[int], list[int]]:
	"""Build a 256-step RGB LUT mapping luminance to DriveElectro obsidian → crimson."""
	# Control points: (luminance, (R, G, B))
	stops = [
		(0, (5, 5, 6)),
		(38, (16, 4, 6)),
		(108, (108, 6, 13)),
		(178, (198, 12, 22)),
		(228, (226, 36, 44)),
		(255, (242, 146, 150)),
	]
	r_lut = [0] * 256
	g_lut = [0] * 256
	b_lut = [0] * 256

	for x in range(256):
		for idx in range(len(stops) - 1):
			x0, c0 = stops[idx]
			x1, c1 = stops[idx + 1]
			if x0 <= x <= x1:
				t = 0.0 if x1 == x0 else (x - x0) / (x1 - x0)
				r_lut[x] = int(round(c0[0] + (c1[0] - c0[0]) * t))
				g_lut[x] = int(round(c0[1] + (c1[1] - c0[1]) * t))
				b_lut[x] = int(round(c0[2] + (c1[2] - c0[2]) * t))
				break

	return r_lut, g_lut, b_lut


CRIMSON_R, CRIMSON_G, CRIMSON_B = build_crimson_lut()


def grade_crimson_duotone(
	src_path: Path,
	dst_path: Path,
	size: tuple[int, int],
	contrast: float = 1.25,
	brightness: float = 0.96,
	centering: tuple[float, float] = (0.5, 0.5),
) -> None:
	img = Image.open(src_path).convert('RGB')
	fitted = ImageOps.fit(img, size, method=Image.Resampling.LANCZOS, centering=centering)
	gray = ImageOps.grayscale(fitted)
	gray = ImageOps.autocontrast(gray, cutoff=2)
	gray = ImageEnhance.Contrast(gray).enhance(contrast)
	gray = ImageEnhance.Brightness(gray).enhance(brightness)

	r = gray.point(CRIMSON_R)
	g = gray.point(CRIMSON_G)
	b = gray.point(CRIMSON_B)
	graded = Image.merge('RGB', (r, g, b))

	# Subtle dark vignette so edges melt cleanly into obsidian containers.
	w, h = size
	vignette = Image.new('L', (w, h), 255)
	v_px = vignette.load()
	cx, cy = w / 2.0, h / 2.0
	for y in range(h):
		dy = (y - cy) / cy
		for x in range(w):
			dx = (x - cx) / cx
			d = (dx * dx + dy * dy) ** 0.5
			factor = max(0.58, min(1.0, 1.18 - 0.32 * d))
			v_px[x, y] = int(255 * factor)
	bg = Image.new('RGB', (w, h), (5, 5, 6))
	graded = Image.composite(graded, bg, vignette)

	graded.save(dst_path, 'WEBP', quality=86, method=6)
	print(f'wrote {dst_path.relative_to(ROOT)} ({w}x{h})')


def extract_rack_alpha(img: Image.Image, strip_floor_shadow: bool = False) -> Image.Image:
	"""Flood-fill the outer studio backdrop (and optionally pale floor shadow) into alpha."""
	rgb = img.convert('RGB')
	w, h = rgb.size
	px = rgb.load()

	visited = bytearray(w * h)
	bg_mask = bytearray(w * h)
	stack: list[tuple[int, int]] = []

	def is_backdrop(x: int, y: int) -> bool:
		r, g, b = px[x, y]
		chroma = max(r, g, b) - min(r, g, b)
		if r > 234 and g > 234 and b > 234 and chroma < 18:
			return True
		if strip_floor_shadow and y > int(h * 0.67) and r > 155 and g > 155 and b > 155 and chroma < 18:
			# Clear out the soft grey floor drop-shadow cast on the white sweep below the rack.
			return True
		if strip_floor_shadow and y > int(h * 0.78) and r > 118 and g > 118 and b > 118 and chroma < 18:
			return True
		return False

	for x in range(w):
		for y in (0, h - 1):
			if is_backdrop(x, y):
				idx = y * w + x
				if not visited[idx]:
					visited[idx] = 1
					stack.append((x, y))
	for y in range(h):
		for x in (0, w - 1):
			if is_backdrop(x, y):
				idx = y * w + x
				if not visited[idx]:
					visited[idx] = 1
					stack.append((x, y))

	while stack:
		cx, cy = stack.pop()
		idx = cy * w + cx
		bg_mask[idx] = 1
		for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
			if 0 <= nx < w and 0 <= ny < h:
				nidx = ny * w + nx
				if not visited[nidx] and is_backdrop(nx, ny):
					visited[nidx] = 1
					stack.append((nx, ny))

	alpha = Image.new('L', (w, h), 255)
	apx = alpha.load()
	for y in range(h):
		row = y * w
		for x in range(w):
			if bg_mask[row + x]:
				apx[x, y] = 0

	# Slightly erode light halo and feather edge cleanly.
	alpha = alpha.filter(ImageFilter.MinFilter(5 if strip_floor_shadow else 3))
	alpha = alpha.filter(ImageFilter.GaussianBlur(radius=0.9))
	return alpha


def process_hero_rack() -> None:
	src = Image.open(SOURCES / 'partner-rack.webp').convert('RGB')
	alpha_dark = extract_rack_alpha(src, strip_floor_shadow=True)
	alpha_light = extract_rack_alpha(src, strip_floor_shadow=False)

	# Dark theme: crisp silver-graphite metallic finish floating on #050505
	dark_rgb = ImageOps.grayscale(src).convert('RGB')
	dark_rgb = ImageEnhance.Contrast(dark_rgb).enhance(1.36)
	dark_rgb = ImageEnhance.Brightness(dark_rgb).enhance(1.02)
	dark_rgb = ImageEnhance.Sharpness(dark_rgb).enhance(1.25)

	w, h = src.size
	pad_y = 64
	canvas_h = h + pad_y * 2

	# Subtle red ambient undercarriage reflection under the rack on obsidian.
	glow = Image.new('RGB', (w, canvas_h), (5, 5, 6))
	gpx = glow.load()
	for y in range(canvas_h):
		dy = (y - (canvas_h * 0.66)) / (canvas_h * 0.40)
		for x in range(w):
			dx = (x - w * 0.5) / (w * 0.44)
			d = (dx * dx + dy * dy) ** 0.5
			intensity = max(0.0, 1.0 - d) ** 2.6
			r_val = int(5 + 32 * intensity)
			g_val = int(5 + 3 * intensity)
			b_val = int(6 + 4 * intensity)
			gpx[x, y] = (r_val, g_val, b_val)
	dark_canvas = glow

	edge_dark = ImageChops.multiply(dark_rgb, Image.new('RGB', (w, h), (242, 244, 248)))
	dark_canvas.paste(edge_dark, (0, pad_y), alpha_dark)
	dark_out = dark_canvas.resize((1600, int(round(1600 * canvas_h / w))), Image.Resampling.LANCZOS)
	dark_out.save(OUT / 'hero-rack-dark.webp', 'WEBP', quality=90, method=6)
	print(f'wrote public/images/hero-rack-dark.webp ({dark_out.size[0]}x{dark_out.size[1]})')

	# Light theme: architectural daylight #f4f4f1 with clean metallic rack + soft floor shadow
	light_rgb = ImageEnhance.Color(src).enhance(0.18)
	light_rgb = ImageEnhance.Contrast(light_rgb).enhance(1.16)
	light_rgb = ImageEnhance.Sharpness(light_rgb).enhance(1.15)
	light_canvas = Image.new('RGB', (w, canvas_h), (244, 244, 241))
	light_canvas.paste(light_rgb, (0, pad_y), alpha_light)
	light_out = light_canvas.resize((1600, int(round(1600 * canvas_h / w))), Image.Resampling.LANCZOS)
	light_out.save(OUT / 'hero-rack-light.webp', 'WEBP', quality=90, method=6)
	print(f'wrote public/images/hero-rack-light.webp ({light_out.size[0]}x{light_out.size[1]})')


def main() -> None:
	process_hero_rack()
	grade_crimson_duotone(
		SOURCES / 'unsplash-bmw-wheel.jpg',
		OUT / 'plate-steering.webp',
		(960, 640),
		contrast=1.32,
		brightness=1.05,
	)
	grade_crimson_duotone(
		SOURCES / 'unsplash-audi-brake.jpg',
		OUT / 'plate-chassis.webp',
		(960, 640),
		contrast=1.28,
		brightness=0.98,
	)
	grade_crimson_duotone(
		SOURCES / 'unsplash-mb-wheel.jpg',
		OUT / 'plate-wheel-play.webp',
		(960, 640),
		contrast=1.25,
		brightness=0.94,
	)
	grade_crimson_duotone(
		SOURCES / 'unsplash-tachometer.jpg',
		OUT / 'plate-gauge.webp',
		(960, 640),
		contrast=1.35,
		brightness=1.08,
	)
	grade_crimson_duotone(
		SOURCES / 'unsplash-engine-bay.jpg',
		OUT / 'plate-hydraulics.webp',
		(960, 640),
		contrast=1.30,
		brightness=1.04,
	)
	grade_crimson_duotone(
		SOURCES / 'partner-diagnostics.webp',
		OUT / 'plate-diagnostics.webp',
		(1200, 760),
		contrast=1.22,
		brightness=0.92,
		centering=(0.55, 0.48),
	)


if __name__ == '__main__':
	main()
