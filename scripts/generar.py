"""Genera los banners y el menú desplegable de cada documento.

Uso, desde la raíz del repositorio:  python scripts/generar.py
Los temas se definen en assets/contenido.json.
"""
import json
import os
import re
from html import escape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DATOS = json.loads((RAIZ / "assets/contenido.json").read_text(encoding="utf-8"))
TEMAS = [t for c in DATOS["categorias"] for t in c["temas"]]
POR_ID = {t["id"]: t for t in TEMAS}
INICIO, FIN = "<!-- cabecera:inicio -->", "<!-- cabecera:fin -->"
FUENTE = "font-family=\"-apple-system,'Segoe UI',Helvetica,Arial,sans-serif\""


def guardar(ruta, texto):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_text(texto, encoding="utf-8", newline="\n")


def logo(nombre):
    svg = (RAIZ / f"assets/logos/{nombre}.svg").read_text(encoding="utf-8")
    caja = re.search(r'viewBox="([^"]+)"', svg)[1]
    return caja, re.search(r"<svg[^>]*>(.*)</svg>", svg, re.S)[1]


def banner(t):
    caja, dibujo = logo(t["logo"])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 260" role="img" aria-label="{escape(t["nombre"])}">
<style>
.f{{animation:f 5s ease-in-out infinite}}
.b{{transform-origin:260px 0;animation:b .9s cubic-bezier(.2,.8,.2,1) both}}
.t{{animation:t .7s .45s ease-out both}}
@keyframes f{{50%{{transform:translateY(-9px)}}}}
@keyframes b{{from{{transform:scaleX(0)}}}}
@keyframes t{{from{{opacity:0;transform:translateX(-24px)}}}}
@media (prefers-reduced-motion:reduce){{.f,.b,.t{{animation:none}}}}
</style>
<rect width="262" height="260" fill="#f4f5f7"/>
<rect class="b" x="260" width="940" height="260" fill="{t["color"]}"/>
<g class="f"><svg x="58" y="58" width="144" height="144" viewBox="{caja}">{dibujo}</svg></g>
<g class="t" fill="{t["texto"]}" {FUENTE}>
<text x="316" y="142" font-size="88" font-weight="700" letter-spacing="-2.5">{escape(t["nombre"])}</text>
<text x="320" y="194" font-size="30">{escape(t["desc"])}</text>
</g>
</svg>
'''


def banner_inicio():
    colores = list(dict.fromkeys(t["color"] for t in TEMAS))
    ancho = 1200 / len(colores)
    franjas = "".join(
        f'<rect class="s" style="animation-delay:{i * 60}ms" x="{i * ancho:.1f}" y="200" '
        f'width="{ancho + 1:.1f}" height="60" fill="{c}"/>' for i, c in enumerate(colores))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 260" role="img" aria-label="dev-handbook">
<style>
.s{{transform-origin:0 260px;animation:s .7s cubic-bezier(.2,.8,.2,1) both}}
@keyframes s{{from{{transform:scaleY(0)}}}}
@media (prefers-reduced-motion:reduce){{.s{{animation:none}}}}
</style>
<rect width="1200" height="260" fill="#1b2130"/>
<text x="56" y="112" font-size="84" font-weight="700" letter-spacing="-2.5" fill="#fff" {FUENTE}>dev-handbook</text>
<text x="60" y="160" font-size="28" fill="#d5d9e2" {FUENTE}>Lenguajes, frameworks, bases de datos, herramientas y sistemas</text>
{franjas}
</svg>
'''


def cabecera(doc, nombre, tema=None):
    def rel(destino):
        return os.path.relpath(RAIZ / destino, doc.parent).replace(os.sep, "/")

    lineas = [INICIO,
              f'<h1><img src="{rel("assets/banners/" + (tema["id"] if tema else "inicio") + ".svg")}" '
              f'alt="{escape(nombre)}" width="100%"></h1>', "",
              "<details>", "<summary><b>Menú de la documentación</b></summary>", "<br>", ""]
    if tema:
        lineas += [f"**[Inicio]({rel('README.md')})**", ""]
    lineas += ["| Sección | Documentos |", "|---|---|"]
    for c in DATOS["categorias"]:
        enlaces = " · ".join(
            f"**{t['nombre']}**" if t is tema else f"[{t['nombre']}]({rel(t['ruta'])})" for t in c["temas"])
        lineas.append(f"| {c['nombre']} | {enlaces} |")
    lineas += ["", "</details>"]
    if tema and tema.get("rel"):
        r = POR_ID[tema["rel"]]
        lineas += ["", f"Relacionado: [{r['nombre']}]({rel(r['ruta'])})"]
    return "\n".join(lineas + [FIN]) + "\n\n"


def actualizar(ruta, nombre, tema=None):
    doc = RAIZ / ruta
    texto = doc.read_text(encoding="utf-8")
    texto = re.sub(re.escape(INICIO) + ".*?" + re.escape(FIN) + r"\s*", "", texto, flags=re.S)
    texto = re.sub(r"\A\s*# .+\n+", "", texto)
    texto = re.sub(r"\A\[← Volver.*\n+", "", texto)
    guardar(doc, cabecera(doc, nombre, tema) + texto)


for tema in TEMAS:
    guardar(RAIZ / f"assets/banners/{tema['id']}.svg", banner(tema))
    actualizar(tema["ruta"], tema["nombre"], tema)
guardar(RAIZ / "assets/banners/inicio.svg", banner_inicio())
actualizar("README.md", "dev-handbook")
print(f"{len(TEMAS)} documentos actualizados")
