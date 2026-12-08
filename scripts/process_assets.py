"""Prepara los recursos visuales a partir del material del cliente.
Uso: python3 -I scripts/process_assets.py <carpeta_fuente> <carpeta_frames> <public>
"""
import sys, os
from PIL import Image, ImageFilter, ImageDraw, ImageStat, ImageEnhance

src, frames, pub = sys.argv[1:4]
F = lambda n: os.path.join(src, n)

def find(prefix):
    for n in os.listdir(src):
        if n.startswith(prefix):
            return os.path.join(src, n)
    raise SystemExit("missing " + prefix)

def save(img, rel, q=84):
    p = os.path.join(pub, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    img.save(p, "WEBP", quality=q, method=6)
    print(rel, img.size)

def median_color(img, box):
    st = ImageStat.Stat(img.crop(box))
    return tuple(int(v) for v in st.median[:3])

# ---------- Seda: pila de cuatro fundas ----------
stack = Image.open(find("2c244c34")).convert("RGB")
c = stack.crop((60, 320, 853, 1015))
d = ImageDraw.Draw(c)
bgc = median_color(c, (700, 60, 790, 110))
for (x0, y0, x1, y1) in [(688, 120, 793, 150), (700, 270, 793, 300), (700, 405, 793, 437), (700, 545, 793, 575)]:
    d.rectangle((x0, y0, x1, y1), fill=median_color(c, (x0, y0 - 18, x1, y0 - 4)))
c = c.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=2))
save(c, "images/silk/stack-cuatro-colores.webp", 86)

# ---------- Seda: fundas individuales por variante ----------
ind = Image.open(find("bf80d61b")).convert("RGB")
boxes = {
    "rosa-dior": (112, 195, 495, 414),
    "beige": (112, 432, 495, 650),
    "gris": (112, 668, 495, 886),
    "negro": (112, 900, 495, 1110),
}
for name, box in boxes.items():
    crop = ind.crop(box)
    bg = median_color(ind, (box[0] + 20, box[1] + 2, box[2] - 20, box[1] + 8))
    big = crop.resize((crop.width * 2, crop.height * 2), Image.LANCZOS)
    big = big.filter(ImageFilter.UnsharpMask(radius=2, percent=55, threshold=2))
    W, H = 1200, 900
    canvas = Image.new("RGB", (W, H), bg)
    mask = Image.new("L", big.size, 0)
    ImageDraw.Draw(mask).rectangle((26, 22, big.width - 26, big.height - 22), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(14))
    canvas.paste(big, ((W - big.width) // 2, (H - big.height) // 2 + 10), mask)
    save(canvas, f"images/silk/funda-{name}.webp", 86)
    print("  bg", name, '#%02x%02x%02x' % bg)

# ---------- Seda: ambiente (cama) ----------
bed = Image.open(find("63aff6eb")).convert("RGB").crop((0, 348, 853, 800))
save(bed.filter(ImageFilter.UnsharpMask(radius=1.2, percent=35, threshold=2)), "images/silk/ambiente-beige.webp", 86)
# detalle de pliegue (recorte macro del mismo ambiente)
save(bed.crop((330, 160, 853, 452)), "images/silk/detalle-pliegue.webp", 86)

# ---------- SMUD: fotogramas del video del cliente ----------
def grade(im):
    im = ImageEnhance.Contrast(im).enhance(1.06)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.025 + 2)))
    b = b.point(lambda v: int(v * 0.975))
    return Image.merge("RGB", (r, g, b))

def frame(n):
    return grade(Image.open(os.path.join(frames, n)).convert("RGB"))

save(frame("v1_0.3.jpg"), "images/smud/trio-cristal.webp")
save(frame("v1_14.jpg"), "images/smud/trio-dorso.webp")
save(frame("v1_24.jpg").crop((170, 0, 678, 480)), "images/smud/mano-lavanda.webp")
save(frame("v1_26.jpg").crop((80, 0, 760, 480)), "images/smud/perfil-lavanda.webp")
save(frame("v1_3.jpg").crop((150, 40, 600, 440)), "images/smud/detalle-cristal.webp")
save(frame("v1_33.jpg").crop((130, 0, 638, 480)), "images/smud/mano-negro.webp")
save(frame("v1_35.jpg").crop((300, 0, 808, 480)), "images/smud/mano-rosa.webp")
save(frame("v1_6.jpg").crop((150, 20, 700, 480)), "images/smud/detalle-negro.webp")
tb = frame("v1_14.jpg")
save(tb.crop((60, 40, 380, 480)), "images/smud/dorso-lavanda.webp")
save(tb.crop((290, 40, 610, 480)), "images/smud/dorso-negro.webp")
save(tb.crop((528, 40, 848, 480)), "images/smud/dorso-rosa.webp")
