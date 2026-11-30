"""Actualiza en app.js la lista de fotos de platos disponibles."""
import os, re
D = os.path.join(os.path.dirname(__file__), "..", "www", "img", "d")
ids = sorted(f[:-4] for f in os.listdir(D) if f.endswith(".jpg"))
p = os.path.join(os.path.dirname(__file__), "..", "www", "app.js")
s = open(p).read()
line = "const DHAVE=new Set('" + " ".join(ids) + "'.split(' '));"
s = re.sub(r"const DHAVE=new Set\('[^']*'\.split\(' '\)\);", line, s) if "const DHAVE=" in s else s.replace("/* ---------- Catálogo de platos con foto", line + "\n/* ---------- Catálogo de platos con foto", 1)
open(p, "w").write(s)
print(len(ids), "fotos de platos disponibles")
