"""Generate a social preview (Open Graph) image for WhatsApp link sharing.

WhatsApp link previews render best with:
- Landscape 1200x630 JPG/PNG (WebP often not fetched by WhatsApp crawler)
- Clear title + subtitle + brand mark
"""
from PIL import Image, ImageDraw, ImageFont
import os

# Brand palette from globals.css
BG_CLOUD = (248, 250, 252)      # #F8FAFC
WHITE = (255, 255, 255)
INK_NAVY = (36, 59, 83)         # #243B53
SLATE = (98, 125, 152)          # #627D98
ROYAL = (53, 106, 230)          # #356AE6

WIDTH, HEIGHT = 1200, 630
OUT = "public/images/og-preview.jpg"

os.makedirs(os.path.dirname(OUT), exist_ok=True)

img = Image.new("RGB", (WIDTH, HEIGHT), BG_CLOUD)
draw = ImageDraw.Draw(img)

# Left brand block (white card)
card_w = 700
draw.rounded_rectangle(
    [40, 40, 40 + card_w, HEIGHT - 40],
    radius=40,
    fill=WHITE,
    outline=SLATE,
    width=2,
)

# Royal accent bar at top of card
draw.rounded_rectangle(
    [40, 40, 40 + card_w, 110],
    radius=40,
    fill=ROYAL,
)

# Title text
try:
    title_font = ImageFont.truetype("C:/Windows/Fonts/calibrib.ttf", 64)
except Exception:
    title_font = ImageFont.load_default(size=64)

try:
    sub_font = ImageFont.truetype("C:/Windows/Fonts/segoeprb.ttf", 40)
except Exception:
    sub_font = ImageFont.load_default(size=40)

try:
    small_font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 28)
except Exception:
    small_font = ImageFont.load_default(size=28)

try:
    mono_font = ImageFont.truetype("C:/Windows/Fonts/calibrib.ttf", 130)
except Exception:
    mono_font = ImageFont.load_default(size=130)

cx = 40 + card_w // 2
cy = HEIGHT // 2 - 20

# Title
title = "Mohsinali Momin"
draw.text((cx, cy - 90), title, font=title_font, fill=INK_NAVY, anchor="mm")

# Subtitle (two lines)
sub1 = "Full Stack Developer & App Developer"
sub2 = "Modern web apps · Backend systems · Mobile experiences"
draw.text((cx, cy - 10), sub1, font=sub_font, fill=ROYAL, anchor="mm")
draw.text((cx, cy + 40), sub2, font=small_font, fill=SLATE, anchor="mm")

# Right side: abstract brand geometry + MM monogram
monogram_x = WIDTH - 260
monogram_y = HEIGHT // 2

# Decorative circles
draw.ellipse(
    [monogram_x - 140, monogram_y - 140, monogram_x + 140, monogram_y + 140],
    fill=WHITE,
    outline=SLATE,
    width=3,
)
draw.ellipse(
    [monogram_x - 70, monogram_y - 70, monogram_x + 70, monogram_y + 70],
    fill=ROYAL,
)

# MM monogram
try:
    mono_font = ImageFont.truetype("C:/Windows/Fonts/calibrib.ttf", 130)
except Exception:
    mono_font = ImageFont.load_default(size=130)
draw.text((monogram_x, monogram_y), "MM", font=mono_font, fill=WHITE, anchor="mm")

img.save(OUT, quality=90)
print(f"Saved {OUT} ({img.size})")
