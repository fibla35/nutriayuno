"""Prueba de interfaz en Chrome real: usa la app como un usuario y comprueba resultados."""
import json, os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "file://" + os.path.join(ROOT, "www", "index.html")
SHOTS = os.path.join(ROOT, "capturas"); os.makedirs(SHOTS, exist_ok=True)
results, errors = [], []

def check(name, cond, info=""):
    results.append((name, bool(cond), info))

with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for scheme in ["light", "dark"]:
        for vw, vh, tag in [(1280, 900, "escritorio"), (390, 844, "movil")]:
            ctx = br.new_context(viewport={"width": vw, "height": vh}, color_scheme=scheme, device_scale_factor=2)
            pg = ctx.new_page()
            pg.on("pageerror", lambda e: errors.append(f"{tag}/{scheme}: {e}"))
            pg.on("console", lambda m: m.type == "error" and errors.append(f"{tag}/{scheme} consola: {m.text}"))
            pg.goto(URL); pg.wait_for_timeout(400)
            ov = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            check(f"[{tag}/{scheme}] sin desbordamiento horizontal", ov <= 0, f"{ov}px")
            pg.screenshot(path=f"{SHOTS}/{tag}-{scheme}-1-inicio.png", full_page=False)
            if tag == "escritorio" and scheme == "light":
                # Todas las fotos de todas las pestañas cargan
                bad, total = [], 0
                for tb in ["menu", "gustos", "ejer", "prog", "compra", "ajustes"]:
                    pg.locator(f".tabs button[data-t={tb}]").click()
                    pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
                    pg.wait_for_timeout(600)
                    res = pg.evaluate("[...document.querySelectorAll('img')].filter(i=>i.offsetParent!==null).map(i=>[i.getAttribute('src'),i.complete&&i.naturalWidth>0])")
                    total += len(res); bad += [r[0] for r in res if not r[1]]
                for d in range(7):
                    pg.locator(".tabs button[data-t=menu]").click(); pg.locator(f'#days button[data-day="{d}"]').click(); pg.wait_for_timeout(250)
                    pg.evaluate("document.querySelectorAll('#meals img').forEach(i=>i.loading='eager')")
                    pg.wait_for_function("[...document.querySelectorAll('#meals img')].every(i=>i.complete)", timeout=8000)
                    res = pg.evaluate("[...document.querySelectorAll('#meals img')].map(i=>[i.getAttribute('src'),i.complete&&i.naturalWidth>0])")
                    total += len(res); bad += [r[0] for r in res if not r[1]]
                check(f"Todas las fotos visibles cargan ({total} comprobadas)", not bad, str(bad[:5]))
                pg.locator(".tabs button[data-t=menu]").click(); pg.locator('#days button[data-day="0"]').click()
            if tag == "escritorio" and scheme == "light":
                # --- Flujo completo como usuario ---
                pg.fill("#peso", "82,5"); pg.dispatch_event("#peso", "input"); pg.wait_for_timeout(100)
                exp = round((10*82.5+6.25*176-5*42+5)*1.375*.8/10)*10
                check("Peso con coma (82,5) se entiende bien", pg.evaluate("__EF.calc.t") == exp, str(pg.evaluate("__EF.calc.t")))
                k0 = pg.inner_text("#kcal")
                pg.fill("#peso", "95"); pg.dispatch_event("#peso", "input"); pg.wait_for_timeout(150)
                k1 = pg.inner_text("#kcal"); t = pg.evaluate("__EF.calc.t")
                check("Cambiar el peso recalcula las calorías", k0 != k1, f"{k0.strip()} -> {k1.strip()}")
                exp = round((10*95+6.25*176-5*42+5)*1.375*.8/10)*10
                check("Calorías de 95 kg = fórmula Mifflin-St Jeor", t == exp, f"{t} vs {exp}")
                for ay, n in [("0", 4), ("14", 3), ("16", 3), ("18", 2)]:
                    pg.select_option("#ayuno", ay); pg.wait_for_timeout(120)
                    c = pg.locator("#meals .meal").count()
                    check(f"Ayuno {ay}: {n} comidas en pantalla", c == n, str(c))
                pg.locator(".tabs button[data-t=gustos]").click()
                pg.screenshot(path=f"{SHOTS}/escritorio-light-2-gustos.png", full_page=False)
                nchips = pg.locator("#cats .chip").count()
                check("Más de 120 ingredientes seleccionables", nchips >= 120, str(nchips))
                # Vegano: ningún ingrediente animal en toda la semana
                pg.locator("#dietas button[data-diet=vegano]").click(); pg.wait_for_timeout(150)
                bad = pg.evaluate("__EF.week.flat().flatMap(m=>m.items).filter(([k])=>__EF.F[k].t.some(t=>['m','pe','ma','h','an'].includes(t))).length")
                check("Vegano: 0 ingredientes de origen animal en la semana", bad == 0, str(bad))
                dis = pg.locator("#cats .chip:disabled").count()
                check("Vegano: carnes, pescados, huevos y lácteos aparecen bloqueados", dis > 30, str(dis))
                pg.locator("#dietas button[data-diet=vegano]").click()
                # Ciclo de un ingrediente: normal -> me encanta -> no me gusta
                chip = pg.locator('#cats .chip[data-f="salmon"]')
                chip.click(); s1 = pg.locator('#cats .chip[data-f="salmon"]').get_attribute("data-s")
                pg.locator('#cats .chip[data-f="salmon"]').click(); s2 = pg.locator('#cats .chip[data-f="salmon"]').get_attribute("data-s")
                check("Tocar ingrediente: me encanta y luego no me gusta", s1 == "fav" and s2 == "no", f"{s1},{s2}")
                used = pg.evaluate("__EF.week.flat().flatMap(m=>m.items).some(([k])=>k==='salmon')")
                check("'No me gusta' el salmón: no aparece en el menú", not used)
                # 'Nada' en verduras deja solo el aviso y usa respaldo; 'Me gusta todo' lo restaura
                pg.locator('button[data-none="veg"]').click(); pg.wait_for_timeout(100)
                w = pg.inner_text("#menuWarn")
                check("Quitar todas las verduras muestra aviso", "verduras" in w, w[:80])
                pg.locator('button[data-all="veg"]').click()
                on = pg.evaluate("Object.keys(__EF.F).filter(k=>__EF.F[k].c==='veg'&&__EF.allowed(k)).length")
                normal = pg.evaluate("Object.keys(__EF.F).filter(k=>__EF.F[k].c==='veg'&&!__EF.RARO.has(k)).length")
                check("'Me gusta todo' recupera todas las verduras habituales", on == normal, f"{on} de {normal}")
                badge = pg.locator('.chip[data-f="kale"] .rb').count()
                check("El kale lleva la etiqueta 'solo si lo marcas'", badge == 1)
                pg.locator(".tabs button[data-t=compra]").click(); pg.locator('#personas button[data-pers="2"]').click(); pg.wait_for_timeout(200)
                m1 = pg.evaluate("__EF.shopMult()"); pg.locator('[data-pz=peso]').fill("120"); pg.wait_for_timeout(200); m2 = pg.evaluate("__EF.shopMult()")
                check("En pareja se piden sus datos y la lista cambia con su peso", pg.locator('[data-pz]').count() == 6 and m2 > m1 > 1, f"{m1} -> {m2}")
                pg.locator('#personas button[data-pers="1"]').click(); pg.locator(".tabs button[data-t=gustos]").click(); pg.wait_for_timeout(150)
                n_ar = pg.evaluate("document.querySelectorAll('.hsc>.har').length")
                check("Los menús horizontales tienen flechas", n_ar == 4, str(n_ar))
                pg.fill("#buscar", "platano"); pg.wait_for_timeout(100)
                vis = pg.locator("#cats .chip").all_inner_texts()
                check("Buscador sin tildes encuentra 'Plátano'", any("Plátano" in v for v in vis), str(vis))
                pg.fill("#buscar", ""); pg.dispatch_event("#buscar", "input")
                pg.locator(".tabs button[data-t=menu]").click()
                before = pg.evaluate("JSON.stringify(__EF.week[0])")
                pg.locator("#regen").click(); pg.wait_for_timeout(100)
                after = pg.evaluate("JSON.stringify(__EF.week[0])")
                check("'Otro menú distinto' cambia el menú", before != after)
                pg.locator('#days button[data-day="4"]').click()
                check("Cambiar de día (viernes)", pg.locator('#days button[data-day="4"]').get_attribute("aria-pressed") == "true")
                dk = pg.evaluate("Math.round(__EF.tot(__EF.week[4].flatMap(m=>m.items)).k)")
                shown = int(pg.inner_text("#daysum b").replace(".", ""))
                check("Total del día en pantalla = suma de sus alimentos", shown == dk, f"{shown} vs {dk}")
                pg.screenshot(path=f"{SHOTS}/escritorio-light-3-menu.png", full_page=True)
                pg.locator(".tabs button[data-t=ejer]").click()
                pg.locator('#diasEj button[data-d="5"]').click()
                check("Rutina de 5 días: 4 sesiones + 1 movilidad", pg.locator("#sched .on").count() == 5)
                check("Cada ejercicio con su foto", pg.locator("#sess .exi img").count() == 10)
                pg.select_option("#nivel", "2"); pg.wait_for_timeout(100)
                check("Nivel avanzado cambia los ejercicios", "Dominadas" in pg.inner_text("#sess"))
                pg.screenshot(path=f"{SHOTS}/escritorio-light-4-ejercicio.png", full_page=True)
                pg.locator(".tabs button[data-t=compra]").click()
                pg.screenshot(path=f"{SHOTS}/escritorio-light-5-compra.png", full_page=True)
                # --- Cambiar una comida ---
                pg.locator(".tabs button[data-t=menu]").click(); pg.locator('#days button[data-day="0"]').click()
                w0 = pg.evaluate("JSON.stringify(__EF.week[0].map(m=>m.items))")
                pg.locator('#meals [data-swap="0"]').click(); pg.wait_for_timeout(100)
                w1 = pg.evaluate("JSON.stringify(__EF.week[0].map(m=>m.items))")
                import json as J
                a0, a1 = J.loads(w0), J.loads(w1)
                check("'Cambiar esta comida' cambia ese plato", a0[0] != a1[0])
                dk = pg.evaluate("Math.abs(__EF.tot(__EF.week[0].flatMap(m=>m.items)).k-__EF.calc.t)/__EF.calc.t")
                check("Tras cambiar el plato, el día sigue cuadrando (±4 %)", dk <= 0.04, f"{dk*100:.1f}%")
                # --- Receta ---
                pg.locator("#meals details.rec summary").first.click()
                steps = pg.locator("#meals details.rec").first.locator("li").count()
                check("La receta se abre con sus pasos", steps >= 3, str(steps))
                pg.screenshot(path=f"{SHOTS}/escritorio-light-7-receta.png", full_page=False, clip={"x":0,"y":pg.locator('#meals').bounding_box()["y"]-20,"width":1280,"height":900})
                # --- Progreso ---
                pg.locator(".tabs button[data-t=prog]").click(); pg.wait_for_timeout(100)
                ab = pg.evaluate("!document.getElementById('ayunoBox').hidden")
                check("Recuadro de ayuno visible con 16:8 / 18:6 y horario", ab and "Comes de" in pg.inner_text("#ayunoTxt"), pg.inner_text("#ayunoTxt")[:60])
                check("Progreso vacío explica qué hacer", "primer peso" in pg.inner_text("#pFig"))
                for d, w in [("2026-11-01", "96"), ("2026-11-15", "95,2"), ("2026-11-29", "94.5")]:
                    pg.fill("#pFecha", d); pg.fill("#pPeso", w); pg.locator("#pAdd").click(); pg.wait_for_timeout(80)
                check("Guardar peso actualiza el plan (peso 94,5)", pg.input_value("#peso") == "94,5", pg.input_value("#peso"))
                exp = round((10*94.5+6.25*176-5*42+5)*1.375*.8/10)*10
                check("Calorías recalculadas con el peso nuevo", pg.evaluate("__EF.calc.t") == exp, str(pg.evaluate("__EF.calc.t")))
                pg.fill("#pGoal", "85"); pg.dispatch_event("#pGoal", "change"); pg.wait_for_timeout(80)
                st = pg.inner_text("#pStats")
                check("Estadísticas: perdido 1,5 kg y faltan 9,5 kg", "1,5 kg" in st and "Has perdido" in st and "9,5 kg" in st and "−" not in st, st.replace("\n"," | ")[:200])
                h1 = pg.evaluate("document.getElementById('pFig').clientHeight"); pg.wait_for_timeout(600)
                h2 = pg.evaluate("document.getElementById('pFig').clientHeight")
                check("La gráfica tiene tamaño estable y ocupa todo el ancho", h1 == h2 and pg.evaluate("document.getElementById('pChart').getBoundingClientRect().width") > 1000, f"{h1}->{h2}")
                check("Gráfica dibujada con 3 puntos y línea objetivo", pg.locator("#pChart circle").count() == 3 and "Objetivo 85,0 kg" in pg.inner_html("#pChart"))
                pg.fill("#pPeso", "abc"); pg.locator("#pAdd").click()
                check("Peso no válido se rechaza con aviso", "Escribe una fecha" in pg.inner_text("#pMsg") and pg.locator("#pTable tbody tr").count() == 3)
                pg.screenshot(path=f"{SHOTS}/escritorio-light-8-progreso.png", full_page=False, clip={"x":0,"y":pg.locator('#s-prog').bounding_box()["y"],"width":1280,"height":900})
                pg.locator('#pTable [data-del="2026-11-15"]').click()
                check("Borrar un registro", pg.locator("#pTable tbody tr").count() == 2)
                # --- Entreno guiado completo ---
                pg.locator(".tabs button[data-t=ejer]").click(); pg.select_option("#nivel", "0"); pg.wait_for_timeout(80)
                pg.locator('[data-train="A"]').click(); pg.wait_for_timeout(80)
                check("Entreno: muestra el primer ejercicio y la serie", "serie 1 de 2" in pg.inner_text("#trainer") and pg.locator("#trainer .exi img").count() == 1 and "push-0" in pg.locator("#trainer .exi img").get_attribute("src"))
                pg.locator('#trainer [data-tr="done"]').click(); pg.wait_for_timeout(1300)
                t1 = pg.inner_text("#trainer")
                check("Tras la serie empieza el descanso con cuenta atrás", "Descansa" in t1 and pg.evaluate("__TR().left") < 90, t1[:60].replace("\n"," "))
                pg.screenshot(path=f"{SHOTS}/escritorio-light-9-entreno.png", full_page=False, clip={"x":0,"y":pg.locator('#trainer').bounding_box()["y"]-10,"width":1280,"height":700})
                clicks = 0
                while "completada" not in pg.inner_text("#trainer") and clicks < 80:
                    for act in ["skip", "go", "done"]:
                        loc = pg.locator(f'#trainer [data-tr="{act}"]')
                        if loc.count(): loc.click(); clicks += 1; break
                check("Entreno: se puede completar la sesión A entera", "completada" in pg.inner_text("#trainer"), f"{clicks} pasos")
                pg.locator(".tabs button[data-t=prog]").click()
                check("El entreno queda apuntado en Progreso", pg.evaluate("__EF.st.done.length") == 1 and "Entrenos" in pg.inner_text("#pStats"))
                # Guardado: recargar conserva datos
                pg.reload(); pg.wait_for_timeout(300)
                check("Al recargar se conservan peso, gustos, pesos y entrenos", pg.input_value("#peso") == "94,5" and pg.evaluate("__EF.st.pref.salmon") == "no" and pg.evaluate("__EF.st.log.length") == 2 and pg.evaluate("__EF.st.done.length") == 1)
            if tag == "movil":
                pg.locator(".tabs button[data-t=menu]").click()
                pg.screenshot(path=f"{SHOTS}/movil-{scheme}-2-menu.png", full_page=False)
                pg.locator(".tabs button[data-t=gustos]").click()
                pg.screenshot(path=f"{SHOTS}/movil-{scheme}-3-gustos.png", full_page=False)
                ov = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f"[movil/{scheme}] gustos sin desbordamiento", ov <= 0, f"{ov}px")
                pg.locator(".tabs button[data-t=ejer]").click()
                pg.screenshot(path=f"{SHOTS}/movil-{scheme}-4-ejercicio.png", full_page=False)
                pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')"); pg.wait_for_timeout(300)
                ovl = pg.evaluate("[...document.querySelectorAll('#sess .ex')].filter(e=>{const i=e.querySelector('.exi').getBoundingClientRect(),t=e.querySelector('.h').getBoundingClientRect();return i.right>t.left+1&&i.bottom>t.top+1&&i.top<t.bottom-1}).length")
                check(f"[movil/{scheme}] la foto del ejercicio no tapa el texto", ovl == 0, str(ovl))
                for lv in ["0","1","2"]:
                    pg.select_option("#nivel", lv); pg.wait_for_timeout(60)
                    ov = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                    check(f"[movil/{scheme}] ejercicios nivel {lv} sin desbordamiento", ov <= 0, f"{ov}px")
                pg.select_option("#nivel", "0")
                pg.locator('[data-train="B"]').click(); pg.wait_for_timeout(200)
                ov = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f"[movil/{scheme}] entreno guiado sin desbordamiento", ov <= 0, f"{ov}px")
                pg.screenshot(path=f"{SHOTS}/movil-{scheme}-5-entreno.png", full_page=False)
                pg.locator(".tabs button[data-t=prog]").click()
                pg.fill("#pFecha","2026-11-01"); pg.fill("#pPeso","83"); pg.locator("#pAdd").click()
                pg.fill("#pFecha","2026-11-29"); pg.fill("#pPeso","81.6"); pg.locator("#pAdd").click(); pg.wait_for_timeout(150)
                pg.evaluate("document.querySelector('#s-prog').scrollIntoView()")
                ov = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f"[movil/{scheme}] progreso sin desbordamiento", ov <= 0, f"{ov}px")
                pg.screenshot(path=f"{SHOTS}/movil-{scheme}-6-progreso.png", full_page=False)
            ctx.close()
    br.close()

for e in errors: results.append(("Sin errores JavaScript", False, e))
if not errors: results.append(("Sin errores JavaScript en 4 configuraciones", True, ""))
ok = sum(1 for r in results if r[1])
for n, c, i in results: print(("OK   " if c else "FALLO"), n, ("— " + i if i else ""))
print(f"\n{ok}/{len(results)} pruebas de interfaz superadas")
sys.exit(0 if ok == len(results) else 1)
