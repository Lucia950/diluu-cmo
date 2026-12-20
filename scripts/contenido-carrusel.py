#!/usr/bin/env python3
"""Monta un carrusel de Instagram (1080 x 1350, JPEG) a partir de un anuncio en vídeo ya rodado.

Uso: python3 scripts/contenido-carrusel.py <guion.json>

El guion dice de qué vídeo sale y, por diapositiva, el segundo del que se toma la imagen, qué franja se recorta (los
anuncios llevan subtítulos incrustados hacia el 70 % de la altura: se recorta por encima) y el texto. Ejemplo en
scripts/carruseles/270110-4-etapas.json. Deja las diapositivas en data/contenido-carruseles/<id>/ (fuera de git) y una
hoja de contacto para revisarlas. No publica ni sube nada.
Necesita ffmpeg, Google Chrome (para pintar el texto con la tipografía de Diluu) y Pillow.
"""
import json, subprocess, sys, html, tempfile
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
LOGO = Path.home() / 'workspaces/design-system/landings/clase-de-prueba/assets/logo-diluu.png'
# Naranja y magenta, un punto más oscuros que los de marca (#FF9331, #E465F2) para que el texto blanco se lea.
COLORES = {'azul': '#3983ED', 'naranja': '#EE7410', 'magenta': '#C84BD8', 'verde': '#2FA808', 'amarillo': '#FBBC05', 'marino': '#1E3A8A'}
W, H, FOTO = 1080, 1350, 760   # la foto ocupa los 760 px de arriba; el texto, el resto

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:'Nunito',Arial,sans-serif;color:#fff;background:var(--c)}
.foto{position:absolute;left:0;top:0;width:1080px;height:760px;background-size:cover;background-position:center}
.foto:after{content:'';position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(to bottom,transparent,var(--c))}
.txt{position:absolute;left:0;right:0;top:730px;bottom:0;padding:26px 84px 96px;display:flex;flex-direction:column;justify-content:center;gap:22px}
.et{align-self:flex-start;background:#fff;color:var(--c);font-weight:900;font-size:36px;letter-spacing:.06em;text-transform:uppercase;padding:10px 26px;border-radius:999px}
.t{font-weight:900;font-size:70px;line-height:1.08;text-wrap:balance}
.t.g{font-size:84px}
.t.m{font-size:58px}
mark{background:none;color:#FFE27A}
.sub{font-weight:800;font-size:40px;line-height:1.22;opacity:.96;text-wrap:balance}
.pie{position:absolute;left:84px;right:84px;bottom:44px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:28px;opacity:.92}
.pie img{height:46px;filter:brightness(0) invert(1)}
.n{position:absolute;right:54px;top:54px;width:132px;height:132px;border-radius:50%;background:var(--c);border:8px solid #fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:84px;line-height:1}
.cta{align-self:flex-start;background:#FBBC05;color:#1E3A8A;font-weight:900;font-size:46px;padding:16px 34px;border-radius:22px}
.deco{position:absolute;border-radius:50%;background:rgba(255,255,255,.14)}
"""

def fotograma(video, t, y0, y1, dest):
    """Fotograma del segundo t, recortado entre las fracciones y0 e y1 de la altura y llevado a 1080 x 760."""
    f = f"crop=iw:ih*{y1 - y0:.4f}:0:ih*{y0:.4f},scale={W}:{FOTO}:force_original_aspect_ratio=increase,crop={W}:{FOTO}"
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(t), '-i', video, '-frames:v', '1', '-vf', f, '-q:v', '2', str(dest)], check=True)

def pagina(d, i, n, foto, cuenta):
    c = COLORES.get(d.get('color', 'azul'), d.get('color', '#3983ED'))
    e = lambda s: html.escape(s or '').replace('[', '<mark>').replace(']', '</mark>')
    partes = [f'<div class="foto" style="background-image:url(\'{foto.as_uri()}\')"></div>'] if foto else ['<div class="deco" style="width:720px;height:720px;left:-200px;top:-220px"></div>']
    if d.get('num'): partes.append(f'<div class="n">{e(str(d["num"]))}</div>')
    txt = []
    if d.get('etiqueta'): txt.append(f'<div class="et">{e(d["etiqueta"])}</div>')
    txt.append(f'<div class="t{" g" if d.get("grande") else " m" if d.get("pequeno") else ""}">{e(d["texto"])}</div>')
    if d.get('cta'): txt.append(f'<div class="cta">{e(d["cta"])}</div>')
    if d.get('sub'): txt.append(f'<div class="sub">{e(d["sub"])}</div>')
    estilo = '' if foto else ' style="top:0;padding-top:120px"'
    partes.append(f'<div class="txt"{estilo}>{"".join(txt)}</div>')
    der = f'<img src="{LOGO.as_uri()}" alt="">' if d.get('logo') and LOGO.exists() else (f'<span>{i} / {n}</span>' if i == n else '<span>Desliza →</span>')
    partes.append(f'<div class="pie"><span>{e(cuenta)}</span>{der}</div>')
    return f"<!doctype html><html lang='es'><head><meta charset='utf-8'><style>{CSS}</style></head><body><div class='s' style='--c:{c}'>{''.join(partes)}</div></body></html>"

def main():
    g = json.load(open(sys.argv[1], encoding='utf-8'))
    out = RAIZ / 'data/contenido-carruseles' / g['id']; out.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix='carrusel-'))
    n = len(g['diapositivas']); hechas = []
    for i, d in enumerate(g['diapositivas'], 1):
        foto = None
        if d.get('t') is not None:
            foto = tmp / f'f{i}.jpg'; fotograma(g['video'], d['t'], d.get('y0', 0), d.get('y1', 0.4), foto)
        h = tmp / f's{i}.html'; h.write_text(pagina(d, i, n, foto, g.get('cuenta', '@diluu.espanol')), encoding='utf-8')
        png = tmp / f's{i}.png'
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={tmp / "perfil"}', f'--window-size={W},{H}',
                        '--force-device-scale-factor=1', '--virtual-time-budget=6000', f'--screenshot={png}', h.as_uri()], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        jpg = out / f'{i:02d}.jpg'; Image.open(png).convert('RGB').save(jpg, 'JPEG', quality=90); hechas.append(jpg)
    hoja = Image.new('RGB', (n * 360 + (n + 1) * 12, 450 + 24), '#222')
    for i, j in enumerate(hechas): hoja.paste(Image.open(j).resize((360, 450)), (12 + i * 372, 12))
    hoja.save(out / 'hoja.jpg', 'JPEG', quality=85)
    print(f'{n} diapositivas en {out}')

if __name__ == '__main__':
    main()
