from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets-source" / "AL WADI"
OUTPUT = ROOT / "public" / "images"
OUTPUT.mkdir(parents=True, exist_ok=True)

ASSETS = {
    "al wadi logo.png": "brand-logo.webp",
    "al-wadi-zhour-main-hero.png": "gateway-hero.webp",
    "al-wadi-zhour-about-our-services.png": "consultancy-office.webp",
    "al-wadi-zhour-manpower-client-requirement.png": "workforce-requirement.webp",
    "al-wadi-zhour-family-tour-experience.png": "workforce-operations.webp",
    "al-wadi-zhour-skilled-workforce-readiness.png": "workforce-readiness.webp",
    "al-wadi-zhour-workforce-deployment-support.png": "workforce-workshop.webp",
    "al-wadi-zhour-manpower-screening-verification.png": "travel-consultation.webp",
    "al-wadi-zhour-business-travel-coordination.png": "travel-planning.webp",
    "al-wadi-zhour-complete-travel-package.png": "travel-airport.webp",
    "al-wadi-zhour-travel-consultation-booking.png": "travel-family.webp",
    "al-wadi-zhour-travel-and-manpower-contact.png": "contact-gateway.webp",
}


def convert(source_name: str, output_name: str) -> None:
    image = Image.open(SOURCE / source_name).convert("RGB")
    maximum = 1800 if "hero" in output_name else 1480
    image.thumbnail((maximum, maximum), Image.Resampling.LANCZOS)
    image.save(OUTPUT / output_name, "WEBP", quality=84, method=6)


for source_name, output_name in ASSETS.items():
    convert(source_name, output_name)

logo = Image.open(SOURCE / "al wadi logo.png").convert("RGB")
# The supplied artwork is a vertical lockup. Icons use only its complete symbol,
# never a crop that includes a severed piece of the wordmark.
mark = logo.crop((225, 55, 1035, 895))
mark = ImageOps.contain(mark, (900, 900), Image.Resampling.LANCZOS)

for size, name, padding in [
    (48, "icon-48.png", 4),
    (180, "apple-touch-icon.png", 14),
    (192, "icon-192.png", 16),
    (512, "icon-512.png", 38),
    (512, "icon-maskable.png", 74),
]:
    canvas = Image.new("RGB", (size, size), "#FBF8F1")
    fitted = ImageOps.contain(mark, (size - padding * 2, size - padding * 2), Image.Resampling.LANCZOS)
    canvas.paste(fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2))
    canvas.save(ROOT / "public" / name, "PNG", optimize=True)

favicon = Image.open(ROOT / "public" / "icon-512.png")
favicon.save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

print(f"Processed {len(ASSETS)} site images and 6 identity assets")
