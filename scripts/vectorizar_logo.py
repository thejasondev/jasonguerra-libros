"""Vectoriza el monograma JGG del logo de autor a SVG (dos colores: azul y oro).

Fuente: ../author/Logotipo literario JGG en azul y oro.png (raster 1254 px).
Salida: src/assets/logo-mark.svg, que Header y Footer importan como componente.

Método: recorte del monograma, ampliación x4, cada píxel se asigna al color más cercano
(fondo, azul, oro), se suavizan las máscaras, se trazan los contornos con OpenCV
(huecos incluidos) y se escriben como curvas cuadráticas con fill-rule evenodd.

Uso (desde web/): python scripts/vectorizar_logo.py
"""
from pathlib import Path

import cv2
import numpy as np

WEB = Path(__file__).resolve().parents[1]
FUENTE = WEB.parent / "author" / "Logotipo literario JGG en azul y oro.png"
SALIDA = WEB / "src" / "assets" / "logo-mark.svg"

RECORTE = (100, 330, 1200, 800)   # x0, y0, x1, y1: el monograma, sin el nombre ni el filete
ESCALA = 4
AZUL = "currentColor"  # hereda el color del texto: azul en el header, crema en el footer
ORO = "#b8914f"


def mascaras(img):
    fondo = np.median(img[:30, :30].reshape(-1, 3), axis=0)
    azul = np.array([66, 33, 11], float)    # BGR
    oro = np.array([79, 145, 184], float)
    d = np.stack([np.linalg.norm(img - c, axis=-1) for c in (fondo, azul, oro)])
    clase = d.argmin(0)
    res = []
    for k in (1, 2):
        m = (clase == k).astype(np.float32)
        m = cv2.GaussianBlur(m, (0, 0), ESCALA * 0.9)
        res.append((m > 0.5).astype(np.uint8) * 255)
    return res


def ruta_svg(contornos, jerarquia, area_min):
    partes = []
    for c in contornos:
        if abs(cv2.contourArea(c)) < area_min:
            continue
        c = cv2.approxPolyDP(c, 1.6, True)[:, 0, :].astype(float) / ESCALA
        if len(c) < 3:
            continue
        # curvas cuadráticas pasando por los puntos medios: bordes suaves sin esquinas falsas
        medio = (c + np.roll(c, -1, axis=0)) / 2
        d = [f"M{medio[-1][0]:.1f} {medio[-1][1]:.1f}"]
        for p, m in zip(c, medio):
            d.append(f"Q{p[0]:.1f} {p[1]:.1f} {m[0]:.1f} {m[1]:.1f}")
        partes.append("".join(d) + "Z")
    return "".join(partes)


def main():
    img = cv2.imread(str(FUENTE))
    x0, y0, x1, y1 = RECORTE
    img = img[y0:y1, x0:x1]
    img = cv2.resize(img, None, fx=ESCALA, fy=ESCALA, interpolation=cv2.INTER_CUBIC).astype(float)
    capas, cajas = [], []
    for m, color in zip(mascaras(img), (AZUL, ORO)):
        cont, jer = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        d = ruta_svg(cont, jer, area_min=(ESCALA * 3) ** 2)
        capas.append(f'<path fill="{color}" fill-rule="evenodd" d="{d}"/>')
        ys, xs = np.nonzero(m)
        cajas.append((xs.min(), ys.min(), xs.max(), ys.max()))
    bx0 = min(c[0] for c in cajas) / ESCALA - 4
    by0 = min(c[1] for c in cajas) / ESCALA - 4
    bx1 = max(c[2] for c in cajas) / ESCALA + 4
    by1 = max(c[3] for c in cajas) / ESCALA + 4
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{bx0:.0f} {by0:.0f} '
           f'{bx1 - bx0:.0f} {by1 - by0:.0f}" aria-hidden="true" focusable="false">'
           + "".join(capas) + "</svg>\n")
    SALIDA.write_text(svg, encoding="utf-8")
    print(SALIDA, f"{len(svg) / 1024:.1f} KB", f"viewBox {bx1 - bx0:.0f}x{by1 - by0:.0f}")


if __name__ == "__main__":
    main()
