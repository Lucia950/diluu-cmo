#!/usr/bin/env python3
"""Genera dashboard/contenido-pt-2027.html (gestor de contenido de las redes de portugués) a partir de
dashboard/contenido-2027.html (el de español), para que las dos páginas no se separen: lo que se arregle en la de
español llega a la de portugués volviendo a ejecutar esto. Cada sustitución tiene que encontrarse exactamente una vez;
si la página de español cambia ese trozo, el script falla y dice cuál.

    python3 scripts/contenido-pt-generar.py

Diferencias de la de portugués: título y cabecera, fichero de datos (contenido-pt-2027-data.js), utm_campaign con
prefijo «pt-», meses desde enero de 2027 y objetivo de un periodo entero (C.objetivo.periodo) en vez de metas mensuales.
"""
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'dashboard'
html = (RAIZ / 'contenido-2027.html').read_text(encoding='utf-8')


def cambia(viejo, nuevo, veces=1):
    global html
    n = html.count(viejo)
    if n != veces:
        sys.exit(f'Se esperaba {veces} vez(es) y hay {n}: {viejo[:90]!r}')
    html = html.replace(viejo, nuevo)


def linea(empieza):
    """Devuelve la línea entera (sin el salto) que empieza por `empieza` tras los espacios."""
    ls = [l for l in html.split('\n') if l.strip().startswith(empieza)]
    if len(ls) != 1:
        sys.exit(f'Se esperaba una línea y hay {len(ls)}: {empieza[:90]!r}')
    return ls[0]


# --- Cabecera y textos fijos
cambia('<title>Contenido orgánico de Diluu</title>', '<title>Contenido orgánico de portugués · Diluu</title>')
cambia(linea('<meta name="claude:search"'),
       '<meta name="claude:search" content="Gestor de contenido de las redes sociales de portugués de Diluu para 2027, ligado al plan de marketing. Enseña el objetivo de pruebas pagadas que vienen de Instagram y Facebook en el primer trimestre, un calendario de piezas por semana que se crean y se editan aquí, y una tabla de qué contenido convierte. Es un calendario editorial con métricas por pieza y una guía para rellenarlo hablando con Claude.">')
cambia('<span class="eyebrow">Diluu · Redes orgánicas 2027</span>', '<span class="eyebrow">Diluu · Redes orgánicas de portugués 2027</span>')
cambia('<h1>Contenido orgánico: de 15 a <span class="mark">50 pruebas al mes</span></h1>',
       '<h1>Contenido orgánico de portugués: de 0 a <span class="mark">10 pruebas en el primer trimestre</span></h1>')
cambia('<b>diluu.espanol</b>', '<b>diluu.portugues</b>')
cambia('<script src="contenido-2027-data.js"></script>', '<script src="contenido-pt-2027-data.js"></script>')
cambia("fetch('contenido-2027-semilla.json')", "fetch('contenido-pt-2027-semilla.json')")
cambia('placeholder="https://diluu.com/trial-sp/"', 'placeholder="https://diluu.com/trial-pt/"')
cambia("cuenta: ui.cuenta || 'es'", "cuenta: ui.cuenta || 'pt'")
cambia('<h2>Objetivo y resultados por mes</h2>', '<h2>Resultados por mes</h2>')
cambia('<span><i style="background:var(--off-bg);border:1px solid var(--ink2)"></i>Objetivo del mes</span>', '')
cambia("'Vas a ayudarme con el gestor de contenido orgánico de Diluu: '", "'Vas a ayudarme con el gestor de contenido orgánico de portugués de Diluu: '")
cambia('Aquí está todo el contenido orgánico de Diluu:', 'Aquí está todo el contenido orgánico de portugués de Diluu:')
cambia('\n        <dt>TikTok y YouTube Shorts</dt><dd>Solo cuentan las pruebas que entren por el enlace del perfil.</dd>',
       '\n        <dt>Enlace en la publicación o en un grupo de Facebook</dt><dd>Cada publicación lleva su enlace medido. En un grupo se publica desde un perfil personal, nunca desde la página, y respetando las normas del grupo.</dd>')

# --- Enlace medido: la campaña lleva «pt-» delante para distinguirla de las de español
cambia("(p.camp || p.cuenta || 'es'));", "'pt-' + (p.camp || 'siempre'));")

# --- Meses: portugués empieza a medirse en enero de 2027
cambia('for (let y = 2026, m = 10; y < 2028; m++)', 'for (let y = 2027, m = 1; y < 2028; m++)')

# --- Objetivo de un periodo (10 pruebas entre enero y marzo), no de cada mes
cambia("/* ---------- Estado ---------- */",
       """/* ---------- Objetivo de un periodo entero (C.objetivo.periodo) ---------- */
const PER = (C.objetivo || {}).periodo || null;
const perIds = PER ? IDS_MES.filter(id => id >= PER.desde && id <= PER.hasta) : [];
const perNom = PER ? MESES[+PER.desde.slice(5) - 1] + '–' + MESES[+PER.hasta.slice(5) - 1] : '';
function perReal() { const v = perIds.map(id => (S.meses[id] || {}).pruebas).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) : null; }
function ritmoPer() {   // ritmo parejo entre el primer y el último día del periodo
  if (MES < PER.desde) return ['off', 'Aún no empieza'];
  const real = perReal(); if (real == null) return ['off', 'Sin dato todavía'];
  const ini = D(PER.desde + '-01'), fin = new Date(+PER.hasta.slice(0, 4), +PER.hasta.slice(5), 0, 12), hoy = D(HOY), dia = 864e5;
  const cerrado = hoy > fin, esp = PER.pruebas * (cerrado ? 1 : (hoy - ini + dia) / (fin - ini + dia));
  if (real >= esp) return ['ok', cerrado ? 'Cumplido' : 'En ritmo'];
  if (real >= esp * 0.7) return ['warn', cerrado ? 'Cerca' : 'Algo por debajo'];
  return ['bad', cerrado ? 'No cumplido' : 'Por debajo del ritmo'];
}

/* ---------- Estado ---------- */""")

cambia("$('#cab-lead').textContent = C.base + (ps.length ? ",
       "$('#cab-lead').textContent = C.base + (PER ? ' El objetivo: ' + fmt(PER.pruebas) + ' pruebas pagadas desde redes entre ' + MESES[+PER.desde.slice(5) - 1] + ' y ' + MESES[+PER.hasta.slice(5) - 1] + ' de ' + PER.hasta.slice(0, 4) + ', sumando ' + redes + '.' : ps.length ? ")

t1 = linea("tile('Pruebas desde redes · ' + nomMes(MES)")
assert t1.rstrip().endswith(' +'), t1[-40:]
cambia(t1, "    (PER ? tile('Pruebas desde redes · ' + perNom, perReal(), PER.pruebas, hasta + 'El objetivo es del trimestre entero, sumando ' + redes0 + '.', ritmoPer()) :\n"
           + t1.rstrip()[:-2] + ') +')
cambia("  const dato = ['off', 'Dato, sin objetivo'];\n  $('#tiles').innerHTML =",
       "  const dato = ['off', 'Dato, sin objetivo'], redes0 = (C.objetivo || {}).redes || 'las redes';\n  $('#tiles').innerHTML =")

cambia("st = ritmo(r.pruebas, m.pruebas, id), pas = id <= MES;",
       "st = PER ? ['off', perIds.includes(id) ? 'Cuenta para el objetivo' : 'Sin objetivo todavía'] : ritmo(r.pruebas, m.pruebas, id), pas = id <= MES;")
cambia("""$('#metas-acc').innerHTML = ed ? """, """$('#metas-acc').innerHTML = PER ? '' : ed ? """)

# --- Guía y Métricas: pilares y avisos propios
cambia(linea('<div class="panel"><h2>Pilares de contenido</h2>'),
       '    <div class="panel"><h2>Pilares de contenido</h2><ul class="pasos" style="list-style:disc">${li(C.pilares)}</ul><p class="small">${esc(C.pilaresNota || \'\')}</p></div>')
cambia('Sin enlace propio no se puede saber qué trajo.</p>',
       'Sin enlace propio no se puede saber qué trajo.</p>\n    <p class="note" id="aviso-met" hidden></p>')
cambia("renderGuia(); pintar(); ver(location.hash.slice(1));",
       "renderGuia(); pintar(); ver(location.hash.slice(1));\nif (C.avisoMetricas) { $('#aviso-met').textContent = C.avisoMetricas; $('#aviso-met').hidden = false; }")
n = linea('<li><b>Nadie apunta métricas.</b>')
assert n.rstrip().endswith('</li>')
cambia(n, n.rstrip()[:-5] + "${C.avisoMetricas ? ' ' + esc(C.avisoMetricas) : ''}</li>")

(RAIZ / 'contenido-pt-2027.html').write_text(html, encoding='utf-8')
print('Escrito', RAIZ / 'contenido-pt-2027.html', len(html.encode('utf-8')), 'bytes')
