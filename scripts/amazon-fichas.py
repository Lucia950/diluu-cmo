#!/usr/bin/env python3
"""Lee fichas públicas de Amazon (/dp/<ASIN>) y saca posición en ventas, editorial, fecha, páginas y valoraciones.

Uso: python3 -I scripts/amazon-fichas.py <dominio: com | co.uk | ca | fr> <dir-cache> <ASIN> [<ASIN> ...] > salida.jsonl
Guarda el HTML en el directorio de caché y no vuelve a pedir lo que ya tiene. Si Amazon devuelve la página de
verificación, para (no se intenta saltar). Las búsquedas (/s?k=) no responden a curl: se leen con Chrome.
"""
import html
import json
import os
import re
import subprocess
import sys
import time

UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) "
      "Chrome/130.0 Safari/537.36")


def texto(h):
    t = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    t = html.unescape(re.sub(r"<[^>]+>", " ", t))
    t = re.sub(r"[‎‏]", "", t)
    return re.sub(r"\s+", " ", t)


def campo(t, nombre):
    fin = r"(?= Publisher| Publication date| Language| Print length| ISBN| Item [Ww]eight| Dimensions| Reading age| Grade level| Best Sellers| Customer| Lexile| Part of| Book \d| Accessibility|$)"
    m = re.search(nombre + r"\s*:?\s*(.{0,70}?)" + fin, t)
    return m.group(1).strip() if m else ""


def leer(dominio, cache, asin):
    ruta = os.path.join(cache, f"{asin}.{dominio}.html")
    if not os.path.exists(ruta) or os.path.getsize(ruta) < 50000:
        subprocess.run(["curl", "-s", "-m", "40", "-A", UA, "-H", "Accept-Language: en-US,en;q=0.9",
                        f"https://www.amazon.{dominio}/dp/{asin}", "-o", ruta], check=False)
        time.sleep(1.3)
    h = open(ruta, encoding="utf-8", errors="ignore").read() if os.path.exists(ruta) else ""
    if "validateCaptcha" in h or len(h) < 50000:
        return {"asin": asin, "error": "verificacion" if "validateCaptcha" in h else "vacia"}
    t = texto(h)
    tit = re.search(r'id="productTitle"[^>]*>(.*?)<', h, re.S)
    rangos = re.findall(r"#?([0-9][0-9,\.]*) in ([A-Z][^#(]{3,70}?)(?=\s*\(|\s*#|\s*Customer)", t)
    val = re.search(r"([0-9][0-9,\.]*) (?:global )?ratings", t)
    return {
        "asin": asin,
        "titulo": html.unescape(tit.group(1)).strip()[:160] if tit else "",
        "bsr": next((int(re.sub(r"[^0-9]", "", n)) for n, c in rangos if c.strip() == "Books"), None),
        "categorias": [f"{n} {c.strip()}" for n, c in rangos if c.strip() != "Books"][:3],
        "editorial": campo(t, "Publisher"),
        "fecha": campo(t, "Publication date"),
        "paginas": campo(t, "Print length"),
        "edad": campo(t, "Reading age"),
        "valoraciones": int(re.sub(r"[^0-9]", "", val.group(1))) if val else 0,
    }


if __name__ == "__main__":
    dominio, cache = sys.argv[1], sys.argv[2]
    os.makedirs(cache, exist_ok=True)
    for asin in sys.argv[3:]:
        d = leer(dominio, cache, asin)
        print(json.dumps(d, ensure_ascii=False), flush=True)
        if d.get("error") == "verificacion":
            sys.exit("Amazon pide verificación: parar y seguir más tarde o con Chrome.")
