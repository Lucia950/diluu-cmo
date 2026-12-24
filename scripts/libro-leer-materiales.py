#!/usr/bin/env python3
"""Materiales de «Aprendo a leer y escribir en español» a partir de los PDF finales.

Genera, en la carpeta de salida:
  - muestra-aprendo-a-leer-y-escribir.pdf  (portada, página de familias, vocales, la M y una
    página final con botón al cuaderno completo; en la nota «Para las familias» se quita
    «izquierda» y «derecha», que en un PDF suelto no existen)
  - a-plus/recomendado y a-plus/minimo     (imágenes del contenido A+ de Amazon)

Uso (python3 -I para no cargar nada de la carpeta de los PDF):
  python3 -I scripts/libro-leer-materiales.py <site-packages> <interior.pdf> <cubierta.pdf> <salida> [enlace]

El enlace es a donde lleva el botón de la última página de la muestra.
"""
import os
import sys
from statistics import median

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


def _grupos(v, minhueco=1):
    g, ini, fin, hueco = [], None, 0, 0
    for i, x in enumerate(v):
        if x:
            if ini is None:
                ini = i
            fin, hueco = i, 0
        elif ini is not None:
            hueco += 1
            if hueco >= minhueco:
                g.append((ini, fin))
                ini = None
    if ini is not None:
        g.append((ini, fin))
    return g


def familias_sin_lados(img):
    """Nota «Para las familias» de la página 2 sin «izquierda» ni «derecha» (en un PDF suelto no hay
    páginas enfrentadas): «En cada letra se repasa, se lee y se juega.» La letra del libro (Century
    Gothic) no está en este ordenador, así que la frase se recompone con las palabras de la propia
    página y el resto del párrafo se vuelve a repartir en líneas."""
    X0, X1, Y0, Y1 = 150, 1990, 1975, 2190  # el párrafo, bajo el título de la nota
    z = img.crop((X0, Y0, X1, Y1))
    w, h = z.size
    px = z.load()
    fondo = tuple(int(median(px[x, y][c] for x in range(0, w, 7) for y in range(0, h, 5))) for c in range(3))
    osc = [[sum(abs(px[x, y][c] - fondo[c]) for c in range(3)) > 60 for x in range(w)] for y in range(h)]
    lineas = _grupos([any(r) for r in osc], 3)
    assert len(lineas) == 3, lineas
    M = 5  # margen sobre y bajo la tinta de cada línea
    palabras, glifos = [], []
    for (s, e) in lineas:
        gl = _grupos([any(osc[y][x] for y in range(s, e + 1)) for x in range(w)], 1)
        pal, act = [], [gl[0]]
        for a, b in zip(gl, gl[1:]):
            if b[0] - a[1] - 1 >= 10:  # espacio entre palabras (entre letras no pasa de 7)
                pal.append(act)
                act = []
            act.append(b)
        pal.append(act)
        palabras.append(pal)
    assert [len(p) for p in palabras] == [18, 14, 8], [len(p) for p in palabras]

    def trozo(li, x_ini, x_fin, filas=None):
        s, e = lineas[li]
        t = z.crop((x_ini, s - M, x_fin + 1, e + M + 1))
        if filas:  # solo esas filas (de la línea); el resto, fondo
            limpio = Image.new("RGB", t.size, fondo)
            limpio.paste(t.crop((0, filas[0] + M, t.width, filas[1] + M + 1)), (0, filas[0] + M))
            t = limpio
        return t

    def pal(li, i, quitar=0):
        g = palabras[li][i]
        g = g[:len(g) - quitar] if quitar else g
        return trozo(li, g[0][0], g[-1][1])

    def hueco(li, i):  # espacio original entre la palabra i y la siguiente
        return palabras[li][i + 1][0][0] - palabras[li][i][-1][1] - 1

    ESP = 16
    # La coma sale de la mitad de abajo del punto y coma de «lee;».
    pyc = palabras[0][10][-1]
    s0, e0 = lineas[0]
    fil = _grupos([any(osc[y][x] for x in range(pyc[0], pyc[1] + 1)) for y in range(s0, e0 + 1)], 1)
    assert len(fil) == 2, fil
    coma = trozo(0, pyc[0], pyc[1], filas=fil[1])
    pega = pyc[0] - palabras[0][10][-2][1] - 1  # lo que separa «lee» de su punto y coma

    # (imagen, espacio que la separa de lo anterior)
    serie = [(pal(0, 0), 0), (pal(2, 6), ESP), (pal(1, 6, quitar=1), ESP), (pal(0, 6), ESP),
             (pal(0, 7), hueco(0, 6)), (coma, pega), (pal(0, 9), ESP), (pal(0, 10, quitar=1), hueco(0, 9)),
             (pal(0, 8), ESP), (pal(0, 16), ESP), (pal(0, 17), hueco(0, 16))]
    for li in (1, 2):
        for i in range(len(palabras[li])):
            serie.append((pal(li, i), hueco(li, i - 1) if i else ESP + 2))
    ANCHO = palabras[0][-1][-1][1] - palabras[0][0][0][0] + 12  # la línea más larga del original
    x_izq = palabras[0][0][0][0]
    filas_out, x = [[]], 0
    for t, esp in serie:
        if x and x + esp + t.width > ANCHO:
            filas_out.append([])
            x = 0
        x += esp if x else 0
        filas_out[-1].append((t, x))
        x += t.width
    assert len(filas_out) <= 3, len(filas_out)
    out = img.copy()
    out.paste(fondo, (X0 + x_izq - 6, Y0 + lineas[0][0] - M - 2, X0 + palabras[0][-1][-1][1] + 8, Y0 + lineas[2][1] + M + 3))
    for k, fila in enumerate(filas_out):
        for t, x in fila:
            out.paste(t, (X0 + x_izq + x, Y0 + lineas[k][0] - M))
    return out


def muestra(interior, portada):
    hojas = [portada] + [pagina(interior, n) for n in range(2, 8)]  # familias, vocales y la M
    hojas[1] = familias_sin_lados(hojas[1])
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
