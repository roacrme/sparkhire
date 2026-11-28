from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

logo_path = Path(r"C:\Users\Administrator\Desktop\New folder (2)\SparkVaultPhone\android\app\src\main\res\mipmap-xxxhdpi\ic_launcher.png")
out_path = Path(r"C:\Users\Administrator\Desktop\New folder (2)\sparkhire-web\public\og.jpg")
apple = Path(r"C:\Users\Administrator\Desktop\New folder (2)\sparkhire-web\public\apple-touch-icon.png")

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#e8eef4")
draw = ImageDraw.Draw(img)

# soft gradient bands
for i in range(H):
    t = i / H
    r = int(232 + (248 - 232) * t)
    g = int(238 + (250 - 238) * t)
    b = int(244 + (252 - 244) * t)
    draw.line([(0, i), (W, i)], fill=(r, g, b))

draw.rounded_rectangle((36, 36, W - 36, H - 36), radius=40, fill="#f8fafc", outline="#d5dee8", width=2)
draw.rounded_rectangle((36, 36, 52, H - 36), radius=10, fill="#0f172a")

logo = Image.open(logo_path).convert("RGBA")
size = 300
logo = logo.resize((size, size), Image.Resampling.LANCZOS)
lx, ly = W - size - 100, (H - size) // 2
img.paste(logo, (lx, ly), logo)

bold_path = Path(r"C:\Windows\Fonts\segoeuib.ttf")
reg_path = Path(r"C:\Windows\Fonts\segoeui.ttf")
if not bold_path.exists():
    bold_path = Path(r"C:\Windows\Fonts\arialbd.ttf")
    reg_path = Path(r"C:\Windows\Fonts\arial.ttf")

font_brand = ImageFont.truetype(str(bold_path), 76)
font_title = ImageFont.truetype(str(bold_path), 36)
font_body = ImageFont.truetype(str(reg_path), 28)

draw.text((96, 140), "SparkHire", font=font_brand, fill="#0f172a")
draw.text((96, 250), "Get paid for machine idle time", font=font_title, fill="#1e293b")

lines = [
    "Earn MMT when your PC or phone sits unused.",
    "You press Start and Stop — SparkHire does the rest.",
]
y = 330
for line in lines:
    draw.text((96, y), line, font=font_body, fill="#475569")
    y += 46

img.convert("RGB").save(out_path, "JPEG", quality=92, optimize=True)

logo_sq = Image.open(logo_path).convert("RGBA").resize((180, 180), Image.Resampling.LANCZOS)
bg = Image.new("RGBA", (180, 180), (248, 250, 252, 255))
bg.paste(logo_sq, (0, 0), logo_sq)
bg.convert("RGB").save(apple, "PNG")
print("wrote", out_path, out_path.stat().st_size)
print("wrote", apple)
