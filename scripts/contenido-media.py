#!/usr/bin/env python3
"""Comprueba el «Vídeo o imagen final» de las piezas del gestor «Contenido orgánico de Diluu».

Para cada pieza sin publicar que tenga un enlace de Drive (campo `media`, o `url` en las antiguas):
  - que Claude pueda abrir el fichero (compartido como «cualquier persona con el enlace»);
  - tipo, peso, duración y tamaño, contra los límites de Instagram por la vía automática
    (Reel: MP4 o MOV, de 3 s a 15 min, 300 MB como máximo; imagen: 8 MB). Fuente: referencia
    «IG User Media» de Meta, leída el 20 dic 2026;
  - saca una miniatura (fotograma del primer segundo) para la vista «Feed».

No escribe en la base: deja un fichero por pieza con los campos que hay que fusionar
(`mediaCheck`, `mini` y, en las antiguas, `media` en lugar de `url`) y un `_escribir.json`
con la lista para db_write_files (op merge, con ifVersion).

Uso:  python3 scripts/contenido-media.py <piezas.json | fichero de db_list> [--todo]
      Salida en data/contenido-media/. Necesita curl, ffprobe y ffmpeg.
"""
import base64, datetime, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, 'data', 'contenido-media')
HOY = datetime.date.today().isoformat()
MAX_REEL_MB, MAX_IMG_MB, MIN_S, MAX_S, MAX_S_FB = 300, 8, 3, 900, 90


def leer(ruta):
    txt = open(ruta, encoding='utf-8').read()
    try:
        d = json.loads(txt)
        return d if isinstance(d, list) else [d]
    except ValueError:
        out = []
        for linea in txt.splitlines():   # fichero de db_list (as_file): un objeto por línea, con id, data y version
            try:
                o = json.loads(linea)
            except ValueError:
                continue
            if isinstance(o, dict) and o.get('id') and isinstance(o.get('data'), dict):
                out.append({'id': o['id'], 'data': o['data'], 'version': o.get('version')})
        return out


def id_drive(enlace):
    if re.search(r'/folders/', enlace):
        return None, 'carpeta'
    m = re.search(r'/file/d/([\w-]{20,})', enlace) or re.search(r'[?&]id=([\w-]{20,})', enlace)
    return (m.group(1), None) if m else (None, 'forma')


def directo(fid):
    return f'https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t'


def run(cmd, t=90):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=t)
    except subprocess.TimeoutExpired:
        return None


def uno(enlace):
    """Comprueba un fichero de Drive. Devuelve (mediaCheck, miniatura o None)."""
    chk = {'cuando': HOY}
    fid, err = id_drive(enlace)
    if err:
        chk.update(estado='error', msg='Es el enlace de una carpeta: abre el vídeo en Drive y copia el enlace del fichero.' if err == 'carpeta'
                   else 'No es un enlace de Drive a un fichero (https://drive.google.com/file/d/…).')
        return chk, None
    chk['fid'] = fid
    url = directo(fid)
    r = run(['curl', '-sS', '-L', '-r', '0-0', '-D', '-', '-o', '/dev/null', '--max-time', '40', url], 60)
    cab = (r.stdout if r else '').split('\r\n\r\n')
    cab = [c for c in cab if c.strip()]
    ult = cab[-1] if cab else ''
    tipo = (re.search(r'(?im)^content-type:\s*([^\s;]+)', ult) or [None, ''])[1].lower()
    tam = re.search(r'(?im)^content-range:\s*bytes \d+-\d+/(\d+)', ult)
    if tipo == 'application/octet-stream':   # Drive no da el tipo de un .mov ni de algunos .mp4: se saca del nombre del fichero
        ext = (re.search(r'(?im)^content-disposition:.*filename="[^"]*\.(\w+)"', ult) or [None, ''])[1].lower()
        tipo = {'mov': 'video/quicktime', 'mp4': 'video/mp4', 'm4v': 'video/mp4', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png'}.get(ext, tipo)
    if not (tipo.startswith('video/') or tipo.startswith('image/')):
        chk.update(estado='error', msg='Claude no puede abrir este fichero como vídeo o imagen. Si es un vídeo, en Drive: Compartir › Acceso general › «Cualquier persona con el enlace».'
                   if tipo.startswith('text/') else 'El fichero no es un vídeo MP4 o MOV ni una imagen.')
        return chk, None
    mb = round(int(tam.group(1)) / 1e6, 1) if tam else None
    es_video = tipo.startswith('video/')
    chk.update(tipo='video' if es_video else 'imagen', mb=mb)
    pr = run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration,format_name', '-of', 'json', url])
    seg = w = h = None
    if pr and pr.returncode == 0:
        try:
            j = json.loads(pr.stdout)
            st = (j.get('streams') or [{}])[0]
            w, h = st.get('width'), st.get('height')
            seg = round(float(j.get('format', {}).get('duration') or 0), 1) or None
        except ValueError:
            pass
    chk.update(w=w, h=h)
    errores, avisos = [], []
    if es_video:
        chk['seg'] = seg
        if tipo not in ('video/mp4', 'video/quicktime'):
            errores.append('El vídeo tiene que ser MP4 o MOV.')
        if mb and mb > MAX_REEL_MB:
            errores.append(f'Pesa {mb:.0f} MB e Instagram admite {MAX_REEL_MB} MB como máximo: hay que comprimirlo y volver a subirlo a Drive.')
        if seg and seg < MIN_S:
            errores.append('Dura menos de 3 segundos.')
        if seg and seg > MAX_S:
            errores.append('Dura más de 15 minutos.')
        elif seg and seg > MAX_S_FB:
            avisos.append('Dura más de 90 segundos: en Facebook no entra como Reel.')
        if w and h and w > h:
            avisos.append('Es horizontal: en Reels y TikTok saldrá con bandas.')
        if seg is None:
            avisos.append('No se ha podido leer la duración.')
    else:
        if mb and mb > MAX_IMG_MB:
            errores.append(f'La imagen pesa {mb:.0f} MB y el máximo son {MAX_IMG_MB} MB.')
        if tipo != 'image/jpeg':
            avisos.append('Instagram pide la imagen en JPEG: se convierte al publicar.')
    # miniatura
    mini = None
    with tempfile.TemporaryDirectory() as tmp:
        jpg = os.path.join(tmp, 'm.jpg')
        ss = ['-ss', str(min(1.0, (seg or 3) / 3))] if es_video else []
        run(['ffmpeg', '-v', 'error', '-y'] + ss + ['-i', url, '-frames:v', '1', '-vf', 'scale=200:-2', '-q:v', '7', jpg], 120)
        if os.path.exists(jpg) and 0 < os.path.getsize(jpg) < 60000:
            mini = 'data:image/jpeg;base64,' + base64.b64encode(open(jpg, 'rb').read()).decode()
    chk['estado'] = 'error' if errores else 'aviso' if avisos else 'ok'
    if errores or avisos:
        chk['msg'] = ' '.join(errores + avisos)
    return chk, mini



def comprobar(doc):
    p, pid = doc['data'], doc['id']
    enlaces = (p.get('media') or '').split()
    viejo = False
    if not enlaces and 'drive.google.com' in (p.get('url') or ''):
        enlaces, viejo = [p['url'].strip()], True
    if not enlaces:
        return None
    res = [uno(e) for e in enlaces[:10]]
    if len(enlaces) == 1:
        chk, mini = res[0]
    else:   # carrusel o varias historias: un fichero por línea
        orden = {'ok': 0, 'aviso': 1, 'error': 2}
        peor = max((c.get('estado', 'error') for c, _ in res), key=lambda e: orden[e])
        tipos = {c.get('tipo') for c, _ in res if c.get('tipo')}
        msgs = [f"Fichero {k}: {c['msg']}" for k, (c, _) in enumerate(res, 1) if c.get('msg')]
        if len(enlaces) > 10:
            peor = 'error'; msgs.append(f'Son {len(enlaces)} ficheros y el máximo son 10.')
        chk = {'cuando': HOY, 'fid': ','.join(c.get('fid') or '' for c, _ in res), 'n': len(res), 'estado': peor,
               'tipo': tipos.pop() if len(tipos) == 1 else 'varios', 'mb': round(sum(c.get('mb') or 0 for c, _ in res), 1)}
        if msgs:
            chk['msg'] = ' '.join(msgs)
        mini = res[0][1]
    if p.get('formato') == 'carrusel' and len(enlaces) < 2 and chk.get('estado') != 'error':
        chk['estado'] = 'error'; chk['msg'] = (chk.get('msg', '') + ' Un carrusel necesita de 2 a 10 imágenes o vídeos, un enlace por línea.').strip()
    cambio = {'mediaCheck': chk}
    if mini:
        cambio['mini'] = mini
    if viejo:
        cambio.update(media=enlaces[0], url='')
    return pid, doc.get('version'), cambio


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    todo = '--todo' in sys.argv
    docs = [d for d in leer(sys.argv[1]) if d.get('data', {}).get('estado') not in ('publicado', 'descartado')]

    def pendiente(d):
        p = d['data']
        enlace = p.get('media') or (p.get('url') if 'drive.google.com' in (p.get('url') or '') else '')
        if not enlace:
            return False
        c = p.get('mediaCheck') or {}
        return todo or not (c.get('estado') in ('ok', 'aviso') and c.get('fid') == ','.join(id_drive(e)[0] or '' for e in enlace.split()) and p.get('mini'))

    cola = [d for d in docs if pendiente(d)]
    os.makedirs(SALIDA, exist_ok=True)
    for f in os.listdir(SALIDA):
        os.remove(os.path.join(SALIDA, f))
    with ThreadPoolExecutor(4) as ex:
        res = [r for r in ex.map(comprobar, cola) if r]
    escribir = []
    for pid, ver, cambio in sorted(res):
        ruta = os.path.join(SALIDA, pid + '.json')
        json.dump(cambio, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False)
        e = {'op': 'merge', 'path': 'piezas/' + pid, 'file_path': ruta}
        if ver:
            e['ifVersion'] = ver
        escribir.append(e)
        c = cambio['mediaCheck']
        print(f"{c['estado']:5} {pid[:40]:40} {str(c.get('mb') or '-'):>6} MB {str(c.get('seg') or '-'):>6} s {str(c.get('w') or '-')}x{str(c.get('h') or '-')} {'mini' if cambio.get('mini') else 'SIN MINI'} {'(estaba en url) ' if 'media' in cambio else ''}{c.get('msg', '')}")
    json.dump(escribir, open(os.path.join(SALIDA, '_escribir.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f"\n{len(res)} comprobadas de {len(docs)} piezas sin publicar; {sum(1 for r in res if r[2]['mediaCheck']['estado'] == 'error')} con error. Lista para db_write_files: {os.path.join(SALIDA, '_escribir.json')}")


if __name__ == '__main__':
    main()
