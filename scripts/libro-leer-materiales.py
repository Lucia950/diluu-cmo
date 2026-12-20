#!/usr/bin/env python3
"""Materiales de «Aprendo a leer y escribir en español» a partir de los PDF finales.

Genera, en la carpeta de salida:
  - muestra-aprendo-a-leer-y-escribir.pdf  (portada, página de familias, vocales, la M y una
    página final con botón al cuaderno completo)
  - a-plus/recomendado y a-plus/minimo     (imágenes del contenido A+ de Amazon)

Uso (python3 -I para no cargar nada de la carpeta de los PDF):
  python3 -I scripts/libro-leer-materiales.py <site-packages> <interior.pdf> <cubierta.pdf> <salida> [enlace]

El enlace es a donde lleva el botón de la última página de la muestra.
"""
import os
import sys

sys.path.append(sys.argv[1])
from PIL import Image, ImageDraw, ImageFilter, ImageFont  # noqa: E402
from pypdf import PdfReader, PdfWriter  # noqa: E402
from pypdf.annotations import Link  # noqa: E402

INTERIOR, CUBIERTA, SALIDA = sys.argv[2], sys.argv[3], sys.argv[4]
ENLACE = sys.argv[5] if len(sys.argv) > 5 else "https://www.amazon.com/dp/B0HWF8HRH7"

W, H = 2100, 3000  # una página de 7 × 10 pulgadas a 300 puntos por pulgada
AZUL, AZUL_OSC, GRIS = (59, 130, 246), (30, 64, 175), (71, 85, 105)
REDONDA = "/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf"
AVENIR = "/System/Library/Fonts/Avenir Next.ttc"


def fuente(ruta, cuerpo, nombre=None):
    if nombre is None:
        return ImageFont.truetype(ruta, cuerpo)
    for i in range(12):
        try:
            f = ImageFont.truetype(ruta, cuerpo, index=i)
        except OSError:
            break
        if f.getname()[1] == nombre:
            return f
    return ImageFont.truetype(ruta, cuerpo)


def pagina(lector, n):
    """Imagen de la página n (desde 1): cada página del PDF es una sola imagen."""
    imgs = list(lector.pages[n - 1].images)
    return max(imgs, key=lambda im: im.image.size[0] * im.image.size[1]).image.convert("RGB")


def con_sombra(lienzo, img, xy, radio=18, desplaz=(10, 14)):
    sombra = Image.new("RGBA", (img.width + radio * 4, img.height + radio * 4), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).rectangle(
        [radio * 2, radio * 2, radio * 2 + img.width, radio * 2 + img.height], fill=(0, 30, 80, 90))
    sombra = sombra.filter(ImageFilter.GaussianBlur(radio))
    lienzo.paste(sombra, (xy[0] - radio * 2 + desplaz[0], xy[1] - radio * 2 + desplaz[1]), sombra)
    lienzo.paste(img, xy)


def centrado(d, y, texto, f, color, ancho=W):
    w = d.textlength(texto, font=f)
    d.text(((ancho - w) / 2, y), texto, font=f, fill=color)


def pagina_final(portada, pepe):
    """Última página de la muestra. Devuelve la imagen y el rectángulo del botón (en píxeles)."""
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([110, 110, W - 110, H - 110], radius=70, outline=(242, 196, 60), width=14)
    centrado(d, 230, "¡Has terminado la muestra!", fuente(REDONDA, 118), AZUL)
    centrado(d, 400, "En el cuaderno completo te esperan", fuente(AVENIR, 64, "Medium"), GRIS)
    centrado(d, 485, "todas las letras, de la A a la Z.", fuente(AVENIR, 64, "Medium"), GRIS)

    mini = portada.copy()
    mini.thumbnail((760, 1086))
    con_sombra(im, mini, ((W - mini.width) // 2, 640))

    y = 1820
    f = fuente(AVENIR, 58, "Medium")
    for linea in ("Una letra nueva cada vez: se repasa, se lee y se juega.",
                  "Sílabas, palabras y frases con dibujos.",
                  "Juegos de colorear, buscar, unir y ordenar.",
                  "Y un diploma al final."):
        w = d.textlength(linea, font=f)
        x = (W - w) / 2
        d.ellipse([x - 62, y + 22, x - 30, y + 54], fill=(242, 196, 60))
        d.text((x, y), linea, font=f, fill=(30, 41, 59))
        y += 96

    fb = fuente(REDONDA, 76)
    texto = "Ver el cuaderno en Amazon"
    wb = d.textlength(texto, font=fb)
    boton = [int((W - wb) / 2 - 110), 2290, int((W + wb) / 2 + 110), 2470]
    d.rounded_rectangle(boton, radius=90, fill=AZUL)
    d.text(((W - wb) / 2, 2336), texto, font=fb, fill="white")
    centrado(d, 2510, "Aprendo a leer y escribir en español · A partir de 5 años",
             fuente(AVENIR, 46, "Regular"), GRIS)

    pepe = pepe.copy()
    pepe.thumbnail((300, 300))
    im.paste(pepe, (W - 110 - pepe.width - 60, H - 110 - pepe.height - 150))
    centrado(d, H - 215, "Muestra gratuita para las familias de Diluu · © 2027 Diluu · diluu.com",
             fuente(AVENIR, 36, "Regular"), (120, 130, 145))
    return im, boton


def muestra(interior, portada):
    hojas = [portada] + [pagina(interior, n) for n in range(2, 8)]  # familias, vocales y la M
    pepe = pagina(interior, 1).crop((860, 1720, 1290, 2260))
    final, boton = pagina_final(portada, pepe)
    hojas.append(final)
    peq = [h.resize((1575, 2250), Image.LANCZOS) for h in hojas]  # 225 puntos por pulgada
    tmp = os.path.join(SALIDA, "_muestra.pdf")
    peq[0].save(tmp, "PDF", save_all=True, append_images=peq[1:], resolution=225.0, quality=85)
    w = PdfWriter(clone_from=tmp)
    k = 504 / W  # de píxeles a puntos (7 pulgadas = 504 puntos)
    rect = (boton[0] * k, (H - boton[3]) * k, boton[2] * k, (H - boton[1]) * k)
    w.add_annotation(page_number=len(peq) - 1, annotation=Link(rect=rect, url=ENLACE, border=[0, 0, 0]))
    w.add_metadata({"/Title": "Aprendo a leer y escribir en español · Muestra", "/Author": "Diluu"})
    destino = os.path.join(SALIDA, "muestra-aprendo-a-leer-y-escribir.pdf")
    with open(destino, "wb") as fh:
        w.write(fh)
    os.remove(tmp)
    return destino, len(peq)


def cabecera(portada, p_izq, p_der, escala, texto_izq=True):
    """Cabecera del A+ (970 × 300 por la escala): portada y una doble página abierta.

    Deja libre un tercio del ancho, que es donde Amazon pone el recuadro del texto."""
    aw, ah = 970 * escala, 300 * escala
    im = Image.new("RGB", (aw, ah))
    d = ImageDraw.Draw(im)
    for y in range(ah):  # cielo como el de la cubierta, de arriba abajo
        t = y / ah
        d.line([(0, y), (aw, y)], fill=(int(58 + 140 * t), int(150 + 80 * t), int(236 + 14 * t)))
    alto_c, alto_p = 270 * escala, 240 * escala
    c = portada.resize((int(alto_c * 0.7), alto_c), Image.LANCZOS)
    paginas = [p.resize((int(alto_p * 0.7), alto_p), Image.LANCZOS) for p in (p_izq, p_der)]
    ancho = c.width + 28 * escala + 2 * paginas[0].width
    x = aw - ancho - 28 * escala if texto_izq else 28 * escala
    con_sombra(im, c, (x, (ah - alto_c) // 2), radio=6 * escala, desplaz=(4 * escala, 5 * escala))
    x += c.width + 28 * escala
    for q in paginas:
        con_sombra(im, q, (x, (ah - alto_p) // 2), radio=6 * escala, desplaz=(4 * escala, 5 * escala))
        x += q.width
    return im


def cuadrado(img, caja, lado):
    return img.crop(caja).resize((lado, lado), Image.LANCZOS)


def bienvenida(img, lado):
    """El saludo de Pepe y «Este cuaderno es de:» (página 2), sin la nota para las familias."""
    rec = img.crop((130, 145, 1970, 1850))
    fondo = Image.new("RGB", (rec.width, rec.width), "white")
    fondo.paste(rec, (0, (rec.width - rec.height) // 2))
    return fondo.resize((lado, lado), Image.LANCZOS)


def a_plus(interior, portada):
    m, juego, diploma, portadilla, hola = (pagina(interior, n) for n in (6, 7, 43, 1, 2))
    for carpeta, e in (("recomendado", 2), ("minimo", 1)):
        ruta = os.path.join(SALIDA, "a-plus", carpeta)
        os.makedirs(ruta, exist_ok=True)
        lado = 300 * e
        piezas = {
            "1-cabecera-texto-izquierda": cabecera(portada, m, juego, e),
            "1-cabecera-texto-derecha": cabecera(portada, m, juego, e, texto_izq=False),
            "2a-repasar": cuadrado(m, (120, 130, 1980, 1990), lado),
            "2b-leer": cuadrado(m, (120, 1010, 1980, 2870), lado),
            "2c-jugar": cuadrado(juego, (120, 130, 1980, 1990), lado),
            "3-hola": bienvenida(hola, lado),
            "4-diploma": cuadrado(diploma, (160, 160, 1940, 1940), lado),
        }
        for nombre, img in piezas.items():
            img.save(os.path.join(ruta, f"{nombre}-{img.width}x{img.height}.jpg"), quality=90)
        logo = portadilla.crop((780, 700, 1320, 862)).resize((600 * e, 180 * e), Image.LANCZOS)
        logo.save(os.path.join(ruta, f"5-logo-{logo.width}x{logo.height}.jpg"), quality=92)
        cuad = Image.new("RGB", (lado, lado), "white")
        mini = logo.resize((int(lado * 0.8), int(lado * 0.8 * logo.height / logo.width)), Image.LANCZOS)
        cuad.paste(mini, ((lado - mini.width) // 2, (lado - mini.height) // 2))
        cuad.save(os.path.join(ruta, f"5-logo-cuadrado-{lado}x{lado}.jpg"), quality=92)


def main():
    os.makedirs(SALIDA, exist_ok=True)
    interior = PdfReader(INTERIOR)
    cub = pagina(PdfReader(CUBIERTA), 1)
    # Cubierta de 14,35 × 10,25 pulgadas: sangre de 0,125, contraportada, lomo de 0,1 y portada.
    ppp = cub.width / 14.35
    x0 = int(round((0.125 + 7 + 0.1) * ppp))
    y0 = int(round(0.125 * ppp))
    portada = cub.crop((x0, y0, x0 + int(round(7 * ppp)), y0 + int(round(10 * ppp)))).resize((W, H), Image.LANCZOS)
    destino, n = muestra(interior, portada)
    a_plus(interior, portada)
    print(destino, n, "páginas,", round(os.path.getsize(destino) / 1e6, 1), "MB · enlace:", ENLACE)


main()
