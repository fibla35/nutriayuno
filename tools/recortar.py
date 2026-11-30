"""Recorta las hojas de ChatGPT en fotos sueltas para la app En Forma."""
import os, numpy as np
from PIL import Image
from scipy import ndimage

UP = "/mnt/user-data/uploads/"
OUT = "/home/claude/enforma/img"
for d in ["i", "d", "e", "w", "x"]:
    os.makedirs(f"{OUT}/{d}", exist_ok=True)

ING = {
 "1dc8eb7d": "pollo contramuslo pavo ternera picada solomillo lomo conejo cordero salmon merluza bacalao lubina dorada sardinas caballa",
 "626f1da1": "atunf emperador atun calamar pulpo gambas mejillones huevos claras tofu tempeh seitan sojat arroz arrozi pasta",
 "f74e9065": "pastai pastasg cuscus bulgur quinoa sarraceno fideosarroz patata boniato lentejas garbanzos alubias guisantes maiz wrap avena",
 "cb0d2825": "muesli pan centeno pansg tortitas pavol jamon salmonah burgos aguacate hummus brocoli espinacas calabacin berenjena tomate",
 "10ac268e": "pimientor pimientov cebolla zanahoria judias champi setas coliflor alcachofa esparragos lechuga rucula pepino repollo kale puerro",
 "74172b9e": "calabaza coles remolacha acelgas platano manzana pera naranja mandarina kiwi melocoton ciruelas higos fresas arandanos frambuesas",
 "cf61eb5e": "pina mango melon sandia uvas cerezas granada papaya yogur griego skyr batido requeson kefir leche soja",
 "3fca4367": "bavena yogsoja nueces almendras avellanas anacardos pistachos cacahuete chia chocolate aceite x-agualimon x-cafe x-infusion x-agua x-bascula",
}
EX = {"feb28203": 0, "2f83ad15": 1, "047f407a": 2}
EXK = "push squat pull core dip lunge hinge core2 cardio".split()
WARM = "brazos jacks cadera cuadriceps isquios pecho caminar escalon bascula".split()

def load(k):
    return Image.open(UP + k + "-image.png").convert("RGB")

def save_sq(im, box, path, size=360, pad=0.08, keep=None):
    if keep is not None:  # blanquea todo lo que no sea la casilla y su objeto
        a = np.array(im); m = np.zeros(a.shape[:2], bool)
        kx0, ky0, kx1, ky1 = [int(v) for v in keep]; m[max(0,ky0):ky1, max(0,kx0):kx1] = True
        a[~m] = 255; im = Image.fromarray(a)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    s = int(max(w, h) * (1 + 2 * pad))
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    canvas = Image.new("RGB", (s, s), (255, 255, 255))
    src = im.crop((int(cx - s / 2), int(cy - s / 2), int(cx - s / 2) + s, int(cy - s / 2) + s))
    # lo que cae fuera de la hoja queda negro: lo pintamos de blanco
    arr = np.array(src); W, H = im.size
    ox, oy = int(cx - s / 2), int(cy - s / 2)
    if ox < 0: arr[:, :-ox] = 255
    if oy < 0: arr[:-oy, :] = 255
    if ox + s > W: arr[:, W - ox:] = 255
    if oy + s > H: arr[H - oy:, :] = 255
    canvas = Image.fromarray(arr).resize((size, size), Image.LANCZOS)
    canvas.save(path, "JPEG", quality=84, optimize=True, progressive=True)

report = []
# --- Ingredientes: objetos sobre blanco, asignados a su casilla por el centro ---
for k, names in ING.items():
    im = load(k); a = np.asarray(im).astype(int)
    mask = (a.min(axis=2) < 225)  # incluye sombra suave
    mask = ndimage.binary_opening(mask, iterations=2)
    lab, n = ndimage.label(mask)
    objs = ndimage.find_objects(lab)
    areas = ndimage.sum(mask, lab, range(1, n + 1))
    W, H = im.size; cw, ch = W / 4, H / 4
    cells = {i: [] for i in range(16)}
    for idx, (sl, ar) in enumerate(zip(objs, areas)):
        if ar < 150: continue
        ys, xs = sl
        cy, cx = ndimage.center_of_mass(mask, lab, idx + 1)
        c = min(3, int(cx // cw)) + 4 * min(3, int(cy // ch))
        cells[c].append((xs.start, ys.start, xs.stop, ys.stop, ar))
    for i, name in enumerate(names.split()):
        bs = cells[i]
        if not bs:
            # sin objeto detectado: casilla entera
            col, row = i % 4, i // 4; box = (col * cw, row * ch, (col + 1) * cw, (row + 1) * ch); report.append(f"{name}: casilla entera")
        else:
            box = (min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs))
        folder = "x" if name.startswith("x-") else "i"
        col, row = i % 4, i // 4
        keep = (min(box[0], col*cw)-2, min(box[1], row*ch)-2, max(box[2], (col+1)*cw)+2, max(box[3], (row+1)*ch)+2)
        save_sq(im, box, f"{OUT}/{folder}/{name.replace('x-','')}.jpg", keep=(box[0]-4, box[1]-4, box[2]+4, box[3]+4))

# --- Platos: rejilla 4×4 regular, plato centrado ---
for k, pre in [("048d8d01", 1), ("dd70473a", 2)]:
    im = load(k); W, H = im.size; cw, ch = W / 4, H / 4
    for i in range(16):
        col, row = i % 4, i // 4
        box = (col * cw + 4, row * ch + 4, (col + 1) * cw - 4, (row + 1) * ch - 4)
        save_sq(im, box, f"{OUT}/d/{pre}-{i+1}.jpg", size=420, pad=0)

# --- Ejercicios: casillas grises separadas por márgenes blancos ---
def grid_cells(im):
    a = np.asarray(im).astype(int).mean(axis=2)
    def runs(prof):
        gut = prof > 248; segs = []; inside = False
        for i, g in enumerate(gut):
            if not g and not inside: s = i; inside = True
            if g and inside: segs.append((s, i)); inside = False
        if inside: segs.append((s, len(gut)))
        return [x for x in segs if x[1] - x[0] > 200]
    return runs(a.mean(axis=0)), runs(a.mean(axis=1))

def save_rect(im, box, path, size=480):
    c = im.crop(box); c = c.resize((size, round(size * c.height / c.width)), Image.LANCZOS)
    c.save(path, "JPEG", quality=84, optimize=True, progressive=True)

for k, lvl in list(EX.items()) + [("80f89f68", "w")]:
    im = load(k); cols, rows = grid_cells(im)
    assert len(cols) == 3 and len(rows) == 3, (k, cols, rows)
    for i in range(9):
        x0, x1 = cols[i % 3]; y0, y1 = rows[i // 3]
        box = (x0 + 3, y0 + 3, x1 - 3, y1 - 3)
        if lvl == "w": save_rect(im, box, f"{OUT}/w/{WARM[i]}.jpg")
        else: save_rect(im, box, f"{OUT}/e/{EXK[i]}-{lvl}.jpg")

# --- Iconos (2×2) y portada ---
im = load("b21b518e"); W, H = im.size
for i, n in enumerate("abcd"):
    col, row = i % 2, i // 2
    im.crop((col * W // 2, row * H // 2, (col + 1) * W // 2, (row + 1) * H // 2)).resize((512, 512), Image.LANCZOS).save(f"{OUT}/icono-{n}.png", optimize=True)
hero = load("a29d8ab3")
hero.resize((1400, round(1400 * hero.height / hero.width)), Image.LANCZOS).save(f"{OUT}/portada.jpg", "JPEG", quality=82, optimize=True, progressive=True)
print("\n".join(report) or "Todos los objetos detectados")
