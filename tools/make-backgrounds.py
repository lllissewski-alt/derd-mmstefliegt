# Erzeugt die gemalten Hintergrund-Motive (public/bg-<name>.jpg). Aufruf: python3 tools/make-backgrounds.py
import numpy as np, cv2, math, random, os
W, H = 1344, 756
OUT = os.path.join(os.path.dirname(__file__), "..", "public")

def hexc(h): h = h.lstrip("#"); return np.array([int(h[i:i+2], 16) for i in (4, 2, 0)], np.float32)  # BGR
def vgrad(stops):
    img = np.zeros((H, W, 3), np.float32)
    ys = np.linspace(0, 1, H)
    for c in range(3):
        img[..., c] = np.interp(ys, [p for p, _ in stops], [hexc(col)[c] for _, col in stops])[:, None]
    return img
def poly(img, pts, col): cv2.fillPoly(img, [np.array(pts, np.int32)], tuple(float(v) for v in hexc(col)), cv2.LINE_AA)
def circ(img, x, y, r, col): cv2.circle(img, (int(x), int(y)), int(r), tuple(float(v) for v in hexc(col)), -1, cv2.LINE_AA)
def rect(img, x0, y0, x1, y1, col): cv2.rectangle(img, (int(x0), int(y0)), (int(x1), int(y1)), tuple(float(v) for v in hexc(col)), -1)
def ridge(seed, base, amp, step=40, rough=.55):
    r = random.Random(seed); n = W // step + 3; ys = []; a = amp
    v = base
    pts = [base + r.uniform(-amp, amp) for _ in range(n)]
    xs = [i * step - step for i in range(n)]
    return [(x, y) for x, y in zip(xs, pts)]
def hills(img, seed, base, amp, col, step=60):
    p = ridge(seed, base, amp, step); poly(img, p + [(W + 80, H + 10), (-80, H + 10)], col)
def mountains(img, seed, base, amp, col, step=90):
    r = random.Random(seed); pts = []; x = -step
    while x < W + step:
        pts.append((x, base - r.uniform(.3, 1) * amp)); x += step * r.uniform(.6, 1.1)
        pts.append((x, base + r.uniform(0, .25) * amp)); x += step * r.uniform(.4, .8)
    poly(img, pts + [(W + 80, H + 10), (-80, H + 10)], col)
def pines(img, seed, base, size, col, n):
    r = random.Random(seed)
    for _ in range(n):
        x = r.uniform(-20, W + 20); s = size * r.uniform(.6, 1.3); y = base + r.uniform(-8, 8)
        for k in range(4):
            w = s * (.5 + k * .28); yy = y - s * 1.6 + k * s * .45
            poly(img, [(x, yy), (x - w, yy + s * .7), (x + w, yy + s * .7)], col)
        rect(img, x - s * .06, y - s * .2, x + s * .06, y + s * .3, col)

def paint(base, seed, strokes=None):
    """Malt das Bild mit vielen Pinselstrichen nach (Farbe kommt aus dem Grundbild)."""
    rng = np.random.default_rng(seed); random.seed(seed)
    base = base.astype(np.float32)
    blur = cv2.GaussianBlur(base, (0, 0), 3)
    gx = cv2.Sobel(cv2.cvtColor(blur, cv2.COLOR_BGR2GRAY), cv2.CV_32F, 1, 0, ksize=5)
    gy = cv2.Sobel(cv2.cvtColor(blur, cv2.COLOR_BGR2GRAY), cv2.CV_32F, 0, 1, ksize=5)
    canvas = cv2.GaussianBlur(base, (0, 0), 14).copy()
    passes = [(30, 7000, 26, 60), (16, 15000, 16, 38), (8, 30000, 10, 24), (4, 40000, 6, 14)]
    for width, n, lmin, lmax in passes:
        xs = rng.integers(0, W, n); ys = rng.integers(0, H, n)
        for x, y in zip(xs, ys):
            col = blur[y, x]
            ang = math.atan2(gx[y, x], -gy[y, x]) if abs(gx[y, x]) + abs(gy[y, x]) > 900 else rng.uniform(-.7, .7)
            ang += rng.uniform(-.35, .35)
            L = rng.uniform(lmin, lmax); dx, dy = math.cos(ang) * L / 2, math.sin(ang) * L / 2
            j = rng.uniform(-14, 14)
            c = np.clip(col + j + rng.uniform(-6, 6, 3), 0, 255)
            cv2.line(canvas, (int(x - dx), int(y - dy)), (int(x + dx), int(y + dy)), tuple(float(v) for v in c), int(width * rng.uniform(.7, 1.2)), cv2.LINE_AA)
    # Leinwand-Struktur
    n1 = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.2)
    n2 = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 6)
    canvas += (n1 * 3.5 + n2 * 8)[..., None]
    return np.clip(canvas, 0, 255).astype(np.uint8)

def save(name, img, seed):
    out = paint(img, seed)
    cv2.imwrite(os.path.join(OUT, f"bg-{name}.jpg"), out, [cv2.IMWRITE_JPEG_QUALITY, 80]); print(name)

def berge():
    i = vgrad([(0, "#2b1a5e"), (.45, "#a6407e"), (.7, "#f59e5b"), (1, "#fcd48a")])
    circ(i, 930, 380, 110, "#ffe2a8")
    mountains(i, 1, 470, 210, "#6a3f8f", 120); mountains(i, 2, 540, 190, "#4b2c79", 140)
    mountains(i, 3, 610, 170, "#33205e", 110); hills(i, 4, 700, 40, "#1d1340", 90)
    pines(i, 5, 720, 26, "#140c2e", 36); return i
def meer():
    i = vgrad([(0, "#1a2a6c"), (.35, "#b21f6b"), (.55, "#fdbb2d"), (.56, "#3a7bd5"), (1, "#0b2a5b")])
    circ(i, 700, 400, 120, "#fff1b0")
    for k in range(40):
        y = 430 + k * 8; w = 160 - k * 3
        rect(i, 700 - w, y, 700 + w, y + 3, "#ffe08a" if k % 2 else "#f6b24a")
    hills(i, 7, 410, 16, "#2d1f55", 200)
    for k in range(14):
        y = 440 + k * 24; c = ["#3a7bd5", "#2f67bd", "#1f4f9c"][k % 3]
        pts = [(x, y + 7 * math.sin(x / 70 + k)) for x in range(-20, W + 40, 30)]
        poly(i, pts + [(W + 40, y + 40), (-20, y + 40)], c)
    return i
def wald():
    i = vgrad([(0, "#0b2a2f"), (.4, "#1c5f5a"), (.7, "#7fb6a0"), (1, "#c7e3c3")])
    circ(i, 380, 210, 70, "#eafbd8")
    for k, (b, s, c) in enumerate([(430, 70, "#4c9a8a"), (500, 90, "#2f7f73"), (580, 110, "#1d5d57"), (670, 140, "#12403f"), (760, 170, "#0a2a2c")]):
        pines(i, 20 + k, b, s * .5, c, 22 + k * 4)
        if k < 4: i = cv2.addWeighted(i, 1, vgrad([(0, "#cfe9d6"), (1, "#cfe9d6")]), .0, 0) if False else i
        fog = np.zeros_like(i); fog[:] = hexc("#d9efe0"); a = np.zeros((H, W), np.float32); a[b - 30:b + 70] = .28
        a = cv2.GaussianBlur(a, (0, 0), 25)[..., None]; i = i * (1 - a) + fog * a
    return i
def stadt():
    i = vgrad([(0, "#0c1445"), (.5, "#3b2a86"), (.85, "#c2528f"), (1, "#f08a6c")])
    circ(i, 1030, 190, 60, "#fff1c9")
    r = random.Random(11)
    for layer, (base, col, wmin, wmax, hmin, hmax) in enumerate([(640, "#2a1f63", 60, 110, 120, 300), (700, "#1a1445", 70, 130, 140, 360), (760, "#0e0a2a", 80, 150, 160, 400)]):
        x = -40
        while x < W + 40:
            w = r.uniform(wmin, wmax); h = r.uniform(hmin, hmax)
            rect(i, x, base - h, x + w, base + 100, col)
            for wy in range(int(base - h + 18), int(base - 14), 26):
                for wx in range(int(x + 10), int(x + w - 10), 22):
                    if r.random() < .38: rect(i, wx, wy, wx + 9, wy + 13, ["#ffd96b", "#ffb84d", "#fff3b8"][r.randrange(3)])
            x += w + r.uniform(0, 14)
    return i
def sterne():
    i = vgrad([(0, "#050818"), (.5, "#1a1b5c"), (.8, "#5b2a86"), (1, "#c3507f")])
    band = np.zeros((H, W), np.float32)
    cv2.line(band, (-100, 600), (W + 100, 120), 1.0, 170); band = cv2.GaussianBlur(band, (0, 0), 70)
    i = i * (1 - band[..., None] * .55) + np.array(hexc("#8fb4ff")) * band[..., None] * .55
    band2 = np.zeros((H, W), np.float32); cv2.line(band2, (100, 640), (W + 60, 200), 1.0, 60); band2 = cv2.GaussianBlur(band2, (0, 0), 35)
    i = i * (1 - band2[..., None] * .4) + np.array(hexc("#e8c0ff")) * band2[..., None] * .4
    r = random.Random(3)
    for _ in range(420): circ(i, r.uniform(0, W), r.uniform(0, H * .8), r.choice([1, 1, 2, 2, 3, 4]), r.choice(["#ffffff", "#ffeab0", "#cfe0ff"]))
    hills(i, 9, 680, 50, "#150a33", 130); pines(i, 10, 720, 30, "#0b0620", 28); return i
def duenen():
    i = vgrad([(0, "#5a2a6e"), (.35, "#e0566a"), (.6, "#fbb36a"), (1, "#fde6a8")])
    circ(i, 520, 330, 95, "#fff2c0")
    for k, (b, a, c) in enumerate([(470, 40, "#d8794f"), (540, 55, "#c25f3e"), (620, 60, "#a24630"), (700, 55, "#7e3224"), (770, 40, "#5a2219")]):
        pts = [(x, b + a * math.sin(x / (190 + k * 40) + k * 1.7) + 20 * math.sin(x / 60 + k)) for x in range(-40, W + 80, 30)]
        poly(i, pts + [(W + 80, H + 20), (-40, H + 20)], c)
        sh = [(x, y + 40) for x, y in pts]
        poly(i, [(x, y) for x, y in pts[::1]] + [(x, y + 26) for x, y in pts[::-1]], c)
    return i

def farben():
    """Farb-Varianten des gemalten Standard-Hintergrunds (bg.jpg): Farbton verschieben."""
    from PIL import Image
    im = Image.open(os.path.join(OUT, "bg.jpg")).convert("RGB"); hsv = np.array(im.convert("HSV")).astype(np.float32)
    h, sa, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    dom = np.histogram(h, bins=36, range=(0, 256), weights=sa * v)[0].argmax() * 256 / 36 + 3.5
    V = {"ozean": (215, 1.0, 1.0), "tuerkis": (176, 1.0, 1.0), "wald": (135, .95, .95), "sonne": (28, 1.05, 1.05), "glut": (355, 1.0, .95), "rosa": (322, .95, 1.05), "nacht": (228, .45, .62), "graphit": (0, 0.0, .85)}
    for k, (deg, sat, val) in V.items():
        a = hsv.copy(); a[..., 0] = (a[..., 0] + (deg * 256 / 360 - dom)) % 256
        a[..., 1] = np.clip(a[..., 1] * sat, 0, 255); a[..., 2] = np.clip(a[..., 2] * val, 0, 255)
        Image.fromarray(a.astype(np.uint8), "HSV").convert("RGB").save(os.path.join(OUT, f"bg-{k}.jpg"), quality=80); print(k)

if __name__ == "__main__":
    farben()
    for n, f, s in [("berge", berge, 101), ("meer", meer, 102), ("tannen", wald, 103), ("stadt", stadt, 104), ("sterne", sterne, 105), ("duenen", duenen, 106)]:
        save(n, f(), s)
