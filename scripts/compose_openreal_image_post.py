from pathlib import Path
from PIL import Image

BACKGROUND = Path("outputs/images/test-openreal-image-post.png")
LOGO = Path("assets/logo/logo-openreal.png")
OUTPUT = Path("outputs/images/test-openreal-image-post-final.png")

TARGET_W, TARGET_H = 1080, 1350
MARGIN = 72
LOGO_W = 180

if not BACKGROUND.exists():
    raise SystemExit(f"Missing background: {BACKGROUND}")

if not LOGO.exists():
    raise SystemExit(f"Missing logo: {LOGO}")

bg = Image.open(BACKGROUND).convert("RGBA")

# Resize background to cover 1080x1350, then center crop.
scale = max(TARGET_W / bg.width, TARGET_H / bg.height)
new_size = (int(bg.width * scale), int(bg.height * scale))
bg = bg.resize(new_size, Image.LANCZOS)

left = (bg.width - TARGET_W) // 2
top = (bg.height - TARGET_H) // 2
bg = bg.crop((left, top, left + TARGET_W, top + TARGET_H))

logo = Image.open(LOGO).convert("RGBA")
logo_ratio = LOGO_W / logo.width
logo_h = int(logo.height * logo_ratio)
logo = logo.resize((LOGO_W, logo_h), Image.LANCZOS)

# Place logo top-left with safe space.
bg.alpha_composite(logo, (MARGIN, MARGIN))

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
bg.convert("RGB").save(OUTPUT, quality=95)

print(f"Saved final branded image: {OUTPUT}")
