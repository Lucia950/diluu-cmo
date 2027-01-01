---
name: registro-semanal
description: Rutina semanal del CMO de Diluu (lunes). Mide cómo contribuye cada canal al objetivo del trimestre, actualiza el dashboard "Semana CMO Diluu", escribe la entrada en docs/registros/registro-semanal-canales.md, dice en qué centrarse esta semana y lista las tareas y fechas de Marta con su margen. Úsala los lunes o cuando Lucia pida el informe semanal, el control de presupuesto o los guardrails. La parte de SEO y Bárbara la hace la skill seo-lunes (domingo por la noche).
---

Trabaja desde la raíz del repo CMO. Hoy en hora de Bali (UTC+8). Nada se escribe en Stripe, Meta,
Google Ads, Brevo ni Notion (solo lectura). Objetivo de la rutina: menos de 20 minutos y pocas lecturas:
un script para la base, siete consultas fijas de Supermetrics, un fichero de datos de 10 KB para el dashboard.
No explores fuentes ni campos: todo lo que hace falta está aquí. Si una fuente falla, escribe "sin dato" y por qué,
sin reintentar más de una vez.

## 1. Periodo
- Semana ISO completa anterior (lunes–domingo) y "trimestre hasta hoy" (1 oct – ayer). Días que quedan hasta el
  31 dic y semanas completas.

## 2. Base de producción y Stripe: un solo comando
```bash
node scripts/semana-datos.cjs
```
(sin argumentos toma la semana ISO anterior; `node scripts/semana-datos.cjs 2026-10-12` para otra semana). Tarda
1–3 minutos, abre UNA conexión y escribe `data/semana-AAAA-SS.json`; el resumen que imprime tiene todo lo que
necesitas: plazas activas (definición oficial, con pausadas), empezadas, cancelaciones programadas, familias
activas; por semana, semana anterior y trimestre: plazas nuevas, canceladas netas y brutas, pruebas, no presentados,
altas (familias), familias nuevas, bajas aprox.; motivos de cancelación, pruebas y nuevas por día; referidos de la
semana y acumulados desde el 23 sep; pruebas pagadas de Stripe (semana y anterior) si hay `STRIPE_API_KEY` en `.env`.
Si Stripe sale "sin dato", NO sigas sin él (Lucia, 26 oct). **Vía preferida desde el 16 nov 2026: Sigma por el conector**
(`stripe_analytics`, `execute_query_run` y `retrieve_query_run`; las dos consultas de `scripts/stripe-semana.sql` con las
fechas cambiadas: pruebas pagadas por día y origen de la semana y la anterior, y suscripciones nuevas vivas del mes para el
guardrail; dos llamadas en vez de siete páginas; comprueba que `frescura` es posterior al domingo; validado: 108 en la
semana 45, igual que el listado). Con esos datos rellena también el bloque `ltv` y la serie `pruebasPagadas` del dashboard
(LTV:CAC = 248 ÷ (CAC de medios Stripe + 10)). Si Sigma falla, saca las pruebas pagadas con el conector de Stripe de la
sesión (vía oficial desde el 2 nov; Lucia no va a poner `STRIPE_API_KEY`: no lo pidas en los pendientes; las respuestas
de 100 cargos superan el límite de tokens y se procesan con `jq -s` sobre los ficheros de tool-results sin cargarlos) (`stripe_api_read`, `GetCharges` con `created[gte]`/`created[lt]` en hora de Londres, `limit 100`, paginando con
`starting_after`; mismo filtro que el script: `succeeded`, `metadata.direct_trial = true`, sin reembolso ni pruebas internas de Lucia). Nunca la búsqueda de Stripe
(el 19 oct dio 51 en vez de 69). Si tampoco se puede, "falta Stripe" va el primero en "Pendientes para Lucia" y Meta y
el CAC no se juzgan con el píxel: el píxel mete matrículas y se deja pruebas. No uses plazas.sh ni
referidos.sh en esta rutina: están dentro del script. Definiciones en docs/medicion/fuentes.md.

**Cesta abandonada (WhatsApp a las 2 h, activo desde el 4 nov 2026; Lucia pide su efectividad en cada informe):**
```bash
node "$(ls -td ~/.claude/plugins/cache/diluu/diluu-ops/*/ | head -1)scripts/personal-keys.cjs" run -- node scripts/cestas.cjs
```
(≈ 30 s; hay varias versiones del plugin en caché y se usa la más reciente; con la clave de n8n lee también las ejecuciones del workflow «Cestas › 2 h sin pagar»). Del resumen, en el
registro, un bloque "Cesta abandonada" de 3–4 líneas: (a) semana: familias que abrieron cesta de curso directo, % pagadas,
abiertas a las 2 h y recuperadas tarde (n y %), frente a la línea base sin WhatsApp (sem. 40–44: 90,4 % pagan; 61,5 % de
las abiertas a las 2 h se recuperan solas); (b) WhatsApp: enviados, PAGADA/DESCARTADA, cuántos pagaron después y en 24 h;
(c) matrículas atribuibles = recuperadas tarde de la semana − 61,5 % × abiertas a las 2 h (di si la muestra, 5–11
familias por semana, da para concluir: con menos de 4 semanas, no); (d) cestas del panel en una línea si hay. Si n8n
sale "sin dato", escribe por qué y da solo la parte de la base. Definición en fuentes.md; mide por familia, nunca con el
"68 %" por pedido de Stripe.

### 2 bis-0. CSV de conversiones de Google Ads (desde el 21 dic 2026; Lucia: «añádelo al registro semanal»)
Hazlo lo primero, antes que el resto de la rutina: la rutina diaria de Google Ads corre en la nube, que no lee
producción, y saca el embudo hasta matrícula de estos ficheros.
```bash
node google/exportar_conversiones_offline.cjs
```
Tarda ≈ 20 s y regenera `google/conversiones_offline.csv`, `google/resumen_embudo_google.csv`,
`google/pruebas_google_por_dia.csv` y `google/embudo_generado.json` (identificadores de clic, fechas y recuentos; sin
datos de contacto). Después:
1. Vuelca `google/conversiones_offline.csv` en la hoja `10cEUm1NyA5tZQOWJvt4pQmmhkXESwmFWzs16zzaQSZM` (pestaña
   «Untitled», conector de Google Sheets): `batch_clear_values` de A2:E1000 y `update_values` desde A2 con las filas de
   datos (sin las 2 primeras líneas del CSV: «Parameters» no va y la cabecera ya está en A1). Relee la hoja y anota
   cuántas filas hay. Es lo único que esta rutina escribe fuera del repo (aprobado por Lucia el 16 oct 2026).
2. Sube solo esos cuatro ficheros, en un commit aparte, para que la nube los tenga cuanto antes:
   `git add` de cada uno, `git commit -m "google ads: CSV de conversiones AAAA-MM-DD"` y `git push origin main`. Si
   GitHub lo rechaza porque el remoto va por delante (las rutinas en la nube también suben a `main`; la de Google, a las 11:30 Bali de martes a domingo y a las 15:30 los lunes):
   `git fetch origin && git merge origin/main` y vuelve a subir; nunca `--force`, ni stash, ni reset.
3. En «Avisos de datos» del registro, una línea: filas subidas a la hoja y pruebas de Google de la semana según
   `google/pruebas_google_por_dia.csv`. Si el script falla (plugin diluu-ops, base), dilo ahí y en «Pendientes para
   Lucia»: la revisión semanal de Google usará los CSV de la semana anterior.
No abras ni resumas aquí los informes de `google/informes/`: el detalle de Google sigue saliendo de las consultas de
la sección 3.

## 3. Supermetrics: siete consultas fijas (data_query, compress true; nada de discovery)
Fechas: M1 = día 1 del mes, D = domingo de la semana, L = lunes. Cuentas en GBP; cost llega sin moneda.
1. **Meta por día** · ds `FA` · cuentas `["act_2456974117647730","act_911299640142242"]` · campos
   `Date,cost,impressions,action_link_click,offsite_conversions_fb_pixel_purchase,link_CTR,CPM` · M1→D.
2. **Meta por campaña (semana)** · `FA` · mismas cuentas · `adcampaign_name,cost,impressions,action_link_click,offsite_conversions_fb_pixel_purchase,link_CTR,frequency` · L→D.
3. **Google por día y campaña** · ds `AW` · cuenta `["4584208097"]` · `Date,Campaignname,Cost,Clicks,Conversions` · M1→D.
4. **GA4 por día y canal** · ds `GAWA` · cuenta `["425989233"]` · `date,sessionDefaultChannelGrouping,sessions,conversions` · M1→D.
5. **Search Console por día** · ds `GW` · cuenta `["sc-domain:diluu.com"]` · settings `{"report_type":"STANDARD"}` · `Date,clicks,impressions` · L→D.
6. **Search Console, clics de padres por día** (métrica del panel SEO desde el 26 oct 2026) · igual que 5, dos
   consultas: A con filtro `page =~ "classes-for-kids|online-language-classes-[0-9]|cours-de-francais|cours-despagnol|cours-de-langues|clases-de-espanol|clases-de-frances|clases-de-idiomas|espanol-para|espagnol-pour|frances-para|lectoescritura|literacy|lire-et-ecrire|heritage|kindergartners|cours-flam|how-much-do-online|cuanto-cuestan|/trial-|clase-de-prueba|cours-dessai" AND page !~ "near-me|online-spanish-classes-for-kids-usa|/blog/online-french|/blog/online-spanish"` y B con el mismo filtro `AND query =~ "diluu|dilluu|dillu|diilu|dilu|hey ?spanish"`. Clics de padres = A − B (por página, sin
   dimensión de búsqueda, para contar las búsquedas que Google oculta). Para el mes, las mismas con `Yearmonth` M1→D.
7. **Brevo**: una llamada a `email_campaign_management_get_email_campaigns` con `limit 10` y `excludeHtmlContent true`,
   sin filtro de fechas; mira `sentDate`. Los envíos A/B y las automatizaciones no salen en la lista: si Lucia dice que
   un email salió, salió; escribe "no aparece en la API" y nunca "no se envió".
Cálculos: semana = suma de L→D; ritmo del mes = gasto M1→D ÷ días × días del mes; CTR del núcleo = clics ÷
impresiones de las campañas sin "CRIBADO" ni "Reproducciones"; CPA píxel = cost ÷ compras; coste por prueba pagada =
gasto Meta de la semana ÷ pruebas pagadas de Stripe; CAC de medios por familia nueva = (Meta + Google) ÷ familias
nuevas de la base, semana y mes (contraste). **El guardrail se mide con Stripe (decidido el 2 nov): suscripciones creadas
en el mes y vivas (`GetSubscriptions` por el conector, `created` del mes, estados trialing/active/past_due; ficheros con jq);
umbrales desde el 10 dic 2026: ≤ £65 se puede subir (máx. +20 % por semana), £65–73 mantener, > £73 bajar un 15 %.** Guardrails de CLAUDE.md: tests con CPA píxel > £80, Video1 FR ≤ 30 % del gasto,
CTR del núcleo ≥ 1,1 %, frecuencia ≤ 3,5, CAC en tres tramos, £65 / £73 (base Stripe; £73 = LTV:CAC 3:1 con LTV12 £248), Google: genérica congelada, francés sube solo con CPA 14 d < £90, nada con < 14 días.

## 4. Marta, plan Q4 y Bárbara (una página de Notion; sin tablero de Marta, sin Chrome; decidido el 19 oct)
- **Plan Q4, fuente oficial de fechas: el repo** (la página de Notion «Q4 2026» ya no se usa; Lucia, 16 nov 2026; no
  la leas ni la pidas): docs/planes/q4-seguimiento-objetivos-fechas-2026-10-14.md, docs/contexto/decisiones.md (lo más
  reciente manda) y docs/equipo/marta-plan-entregas.md. Lista las de esta semana y la siguiente y las vencidas en un
  bloque "Pendientes para Lucia". Si Lucia cambia una fecha, actualiza el fichero de seguimiento.
- **Marta**: fecha de Marta y límite real en docs/equipo/marta-plan-entregas.md. No se consulta su tablero de Notion
  (Lucia, 19 oct). El estado
  (hecha o no) lo confirma Lucia; si no consta, "estado: sin confirmar", no "vencida".
- **Bárbara / SEO**: no la analices aquí. Copia el bloque "Para el registro del lunes" de la última entrada de
  docs/registros/seo-semanal.md (lo escribe seo-lunes el domingo). Si no existe, "sin dato: seo-lunes no ha corrido".
- El panel bi.diluu.com no se lee: la cifra oficial de plazas es la de la base (decidido el 8 oct).

## 5. Cálculo del aporte de cada canal al objetivo
- Objetivo: ≥ 3.000 plazas el 31 dic (3.100 deseable) y ≥ 700 altas en el Q4 (320/240/140).
- Altas necesarias por semana = (altas objetivo del mes − altas del mes hasta hoy) ÷ semanas que quedan del mes.
  Di a cuánto cierra el mes al ritmo actual. Plazas: idem con 1,65 plazas por alta y pérdida del 9,5–10,5 % mensual.
- Por canal, en la semana: inversión, resultado (compras píxel y pruebas pagadas / conversiones / clics de padres /
  altas referidas), coste por resultado, semana anterior y clasificación vigente (ESCALAR, MANTENER, ARREGLAR,
  CORTAR, MEDIR). Las altas se reparten por canal solo con utm o código; si no, reparto de conversiones de GA4 y dilo.
- Si el stock de plazas no cuadra con nuevas − canceladas, dilo con las cifras y sigue el objetivo con el stock del lunes.

## 6. Foco de la semana (3 a 5 puntos, en orden de impacto)
Reglas: (a) un guardrail saltado va primero, diciendo si la acción ya está aprobada (las pausas de tests > £80 lo
están desde el 14 oct: entran en la rutina diaria de Meta, no se vuelven a pedir); (b) si el ritmo de altas del mes
va por debajo del objetivo, el foco es conversión prueba→curso y seguimiento, no más gasto; (c) decisiones con fecha
esta semana o vencidas (plan Q4, decisiones.md); (d) entregas de Marta que vencen; (e) lo que más cambió respecto
a la semana anterior. Cada punto con la cifra que lo justifica.

## 7. Salidas
1. Nueva entrada al principio de docs/registros/registro-semanal-canales.md con el formato de la anterior (objetivo,
   plazas, altas, tabla de canales, CAC, detalle de Meta y Google, GA4, guardrails, cesta abandonada (bloque de la
   sección 2), foco, Marta, Bárbara en tres líneas, avisos de datos).
2. Dashboard: edita SOLO `dashboard/semana-cmo-data.js` (el `const D`; añade la semana a las series y quita la más
   antigua para dejar seis). Conserva el bloque `mes:` tal cual: lo escribe la revisión mensual el día 1. Valida con `node -e "new Function(require('fs').readFileSync('dashboard/semana-cmo-data.js','utf8')+';return D')()"`.
   Antes de publicar, lee la versión viva (`Artifact` action `read`, url https://claude.ai/artifact/LsYQbEjQcBu4xcmiTWL5Lw);
   si no, la publicación se rechaza. Publica con `Artifact`: `file_path dashboard/semana-cmo.html`, esa `url` y
   `files {"semana-cmo-data.js": "dashboard/semana-cmo-data.js"}`. No toques el HTML salvo que Lucia lo pida.
2 bis. Plan 2027 (artefacto «Plan 2027 de Diluu», slug f13c6b1a-9f6b-44fe-a9ed-b90540cfa634): edita SOLO el bloque `hoy`
   de `dashboard/plan-2027-data.js` (fecha, plazas activas de hoy, pérdida mensual medida por stock si la recalculas) y
   `actualizado`. No toques `meses[].real` (lo escribe la revisión mensual) ni los `id` de tareas y decisiones (guardan lo
   marcado). Valida con `node -e "new Function('window',require('fs').readFileSync('dashboard/plan-2027-data.js','utf8'))({})"`.
   Lee la versión viva (`get_artifact`) y publica con `publish_files`: `index.html` = dashboard/plan-2027.html y
   `plan-2027-data.js`. Lo marcado como hecho se lee con `db_list` (colección `tareas`): di en el registro qué pendientes
   del plan vencen esta semana y cuáles están vencidos. Cada documento puede llevar además `nota` y `notaCuando` (lo que
   Lucia se apunta que falta, desde el 11 dic): cita la nota junto al pendiente y, si escribes en `tareas` con `db_write`,
   envía el documento entero con su `nota` (la escritura sustituye el documento y la borraría). Desde el 11 dic Lucia puede
   cambiar la fecha de un pendiente desde la página: el documento lleva entonces `f` (AAAA-MM-DD) y `fCuando`, y esa fecha
   manda sobre la `f` del fichero de datos (úsala para decir qué vence; no la copies al fichero ni la borres al escribir).
   Desde el 18 dic Lucia puede añadir pendientes desde la página («+ Añadir pendiente»): no están en el fichero de datos,
   son documentos de `tareas` con id `u-…` y `propia: true`, `t` (texto), `q` (quién), `f0` (fecha, AAAA-MM-DD), `l`
   (lanzamiento, si lo lleva) y `creada`, además de `hecho`, `nota`, etc. Cuéntalos como un pendiente más al decir qué
   vence y qué está vencido; no los copies al fichero ni los borres (los quita Lucia desde la página).
   **Bloque `canales` (desde el 17 dic 2026; tabla «Por canal» de «Cómo vamos»):** reescríbelo entero cada lunes con datos
   hasta el domingo. `mes` = mes en curso; `acum` = año en curso (en 2026, desde el 1 oct; desde enero, `n: '2027'`).
   (a) `pruebas`: consulta 3 de `scripts/stripe-semana.sql` (Sigma; una fila por canal con `mes` y `acum`).
   (b) `familias`: `node "$S/personal-keys.cjs" run -- node scripts/canales-datos.cjs <domingo>` (base de producción;
   también da las pruebas referidas, que van en la fila `referidos`). (c) `gasto`: Meta y Google del mes y del acumulado,
   en £ (las consultas 1 y 3 de Supermetrics ya dan el mes; para el acumulado, una más por canal con `year_month,cost` en
   `FA` y `Date,Cost` en `AW` desde el inicio del acumulado). (d) `fecha`, los `rango` y `lectura`: una frase con el % de
   familias de Meta, su coste por familia en el acumulado y el coste repartido entre todas. No calcules costes ni totales:
   los hace la página. Un canal de pago nuevo (ChatGPT, Microsoft, Reddit) es una fila más con su `gasto`; hasta que
   `canales-datos.cjs` lo reconozca por su utm, sus familias caen en `otros`. En el registro, cita el coste por familia de
   Meta del acumulado junto al CAC de medios de Stripe: no son la misma cifra (uno atribuye, el otro reparte).
   (e) `cierre` (tabla «Email y WhatsApp: lo que cierran»): el mismo `canales-datos.cjs` imprime «cierre por email o
   WhatsApp» con una entrada por campaña (`utm_campaign` del enlace desde el que se pagó la matrícula), `nuevas` y
   `ya_alumnas`, para el mes y el acumulado. Una fila por campaña con nombre legible (black_friday_26 → «Black Friday ·
   email»), `mes` y `acum` con `nuevas` y `ya`; reescribe `lectura` con los totales. No se suma a `filas`: son las
   mismas familias, vistas por quién cerró la compra. La fila «Email y WhatsApp» de arriba solo cuenta pruebas que
   vinieron de un email.
2 ter. Contenido orgánico (artefacto «Contenido orgánico de Diluu», slug 34ac9750-2098-439c-8276-287c42657f60, desde el
   16 dic 2026; lo rellena Daniela). No se publica nada: solo se escribe en su base con `db_write`, siempre con `merge`.
   (a) Ejecuta `scripts/stripe-redes.sql` para el mes en curso y escribe `meses/<AAAA-MM>`: `pruebas` (redes sin pago),
   `total` (todas las pruebas pagadas del mes), `eeuu`, `hasta` (último día leído; quítalo al cerrar el mes), `fuentes`
   (`bio`, `comentario`, `creadora`, `tiktok`, `youtube`) y, cuando la cohorte tenga ≥ 14 días, `familias` (consulta 2 del
   mismo script, base de producción). (b) Lee `piezas` con `db_list` y, para cada pieza publicada con enlace medido,
   escribe `pruebas` (pagos de Stripe con `utm_content` = id de la pieza), `ses` (GA4, sesiones con ese `utm_content`),
   `familias` y `rFecha`. No toques el resto de campos de una pieza: son de Daniela. (c) En el registro, dentro de
   «Social orgánico»: pruebas del mes frente a la meta (`metas` de `dashboard/contenido-2027-data.js`, o el documento
   `metas/<mes>` si Lucia la cambió), piezas publicadas en la semana, las que llevan más de 7 días sin métricas y la
   pieza con más pruebas. (d) Reescribe `contenido.foto` en `dashboard/plan-2027-data.js` (se publica con el paso 2 bis):
   `fecha`, `resumen` (pruebas del mes frente a la meta, familias del último mes cerrado, piezas totales y publicadas) y
   `camps.<id de lanzamiento>` (piezas, publicadas, vistas y pruebas o clics de cada lanzamiento con piezas). Es lo que
   Plan 2027 enseña en Herramientas (plegado, «Última lectura») y, en cada lanzamiento, cuando la vista en directo del gestor no carga.
   (e) Material de cada pieza (desde el 20 dic 2026): guarda `piezas` con `db_list` y `as_file: true` y ejecuta
   `python3 scripts/contenido-media.py <ese fichero>`. Comprueba el enlace de Drive (`media`) de las piezas sin publicar
   que no estén ya comprobadas: que el fichero se abre sin sesión, tipo, peso (Instagram admite 300 MB), duración, y saca
   la miniatura de la vista «Feed». Escribe el resultado con `db_write_files` y la lista de `data/contenido-media/_escribir.json`
   (op merge, con su ifVersion): campos `mediaCheck` y `mini`. En el registro, las piezas con error que salen en los
   próximos 14 días. No se publica nada en redes.
   (f) Métricas de Instagram (desde el 20 dic 2026; nadie las apunta a mano): `data_query` de Supermetrics con ds_id
   `IGI`, cuenta `17841414941035664` (diluu.espanol), `settings: {"report_type": "AccountMedia"}`, los últimos 60 días
   y los campos `timestamp, media_product_type, media_permalink, media_caption, media_views, media_reach, interactions,
   media_saved, media_shares, media_follows`. Casa cada publicación con su pieza (por `url` si ya la tiene; si no, por
   la fecha y el principio del texto) y escribe en la pieza, con `db_write` (merge): `estado: 'publicado'`, `url`,
   `vistas`, `alcance`, `inter`, `guard`, `comp`, `seg` y `mFecha`. Las historias, con el informe `AccountMediaStory`
   (`media_story_views`, `media_story_reach`, `media_story_replies`): solo se pueden leer mientras están vivas o poco
   después, así que se leen cada lunes. Lo que no se pueda casar con una pieza se nombra en el registro.
   (g) Carrusel de la semana (fijo `carrusel`, domingo): si falta el de las dos semanas siguientes, proponlo en el
   registro con el anuncio del que saldría (un reel del calendario a 21 días o más: `reutilizar.dias`). Se monta con
   `python3 scripts/contenido-carrusel.py scripts/carruseles/<id>.json` (fotogramas del anuncio recortados por encima de
   los subtítulos, texto con la tipografía de Diluu) y se enseña a Lucia antes de pasarlo a «listo».
   (h) Portugués (artefacto «Contenido orgánico de portugués · Diluu», slug 5a1aad6e-ad42-4775-ba08-957f1dc7b4a7, desde el
   23 dic 2026; redes de portugués, las lleva Evelyn). Misma base (`piezas`, `meses`) y mismos pasos (a), (b) y (e),
   con las filas de `scripts/stripe-redes.sql` cuya landing es `/trial-pt/` (columna `lp`); esas filas no se cuentan en
   el gestor de español. El objetivo no es mensual: 10 pruebas entre enero y marzo de 2027 (`objetivo.periodo` de
   `dashboard/contenido-pt-2027-data.js`); la página suma los meses. Sin paso (f): el Instagram de portugués no está
   en Supermetrics (23 dic); si sigue sin estar, dilo en el registro. Reescribe `contenidoPt.foto` en
   `dashboard/plan-2027-data.js` (`fecha` y `resumen`: pruebas del trimestre frente a 10, piezas y publicadas). La
   página se genera desde la de español: tras cambiar `dashboard/contenido-2027.html`, ejecuta
   `python3 scripts/contenido-pt-generar.py` y publica `contenido-pt-2027.html` como `index.html` de ese artefacto.
2 quinquies. Colaboraciones (artefacto «Colaboraciones de Diluu», slug e848705e-c464-4f4c-8e23-fac45407eab3, desde el
   24 dic 2026; creadoras y familias del programa de contenidos; lo usan Daniela, Morgane y Evelyn). No se publica nada:
   solo se escribe el campo `prod` de cada ficha. (a) Guarda `colabs` con `db_list` (`as_file: true`, limit 1000) en
   `data/colaboraciones/` y ejecuta `node scripts/colaboraciones-datos.cjs <ese fichero>`: cruza cada ficha con la base
   de producción por email (plazas activas, asistencia de 8 semanas, acuerdo del panel, próximo cobro) y deja
   `data/colaboraciones/escribir/_escribir.json` (si la salida va a `--salida data/colaboraciones/prod.json`). (b) Escríbelo con `db_write_files` en tandas de 50 (op merge; `ajustes/prod` con su
   ifVersion, que da `db_get`). No toques ningún otro campo: son del equipo. (c) En el registro, dentro de «Social
   orgánico», cuatro líneas: creadoras contactadas en la semana y respuestas (apuntes `contacto` y `respuesta` del
   `historial`), vídeos vencidos, quién no viene a clase (2 faltas seguidas sin avisar o más) y familias del programa
   con más de 45 días sin contenido, más los descuentos por contenido del panel sin ficha (`sinFicha`). (d) Si alguna
   ficha lleva `cola` (un mensaje que el equipo ha pedido que envíe Claude), dilo en «Pendientes para Lucia» con el
   número de mensajes; no se envía nada sin su OK en la conversación.
2 quater. SEO en Plan 2027 (desde el 20 dic 2026): tras `git pull` (la rutina seo-lunes del domingo sube su registro
   desde la nube), reescribe `seo.foto` en `dashboard/plan-2027-data.js` con la última entrada de
   `docs/registros/seo-semanal.md`: `fecha` (último día con datos), hasta cuatro `cifras` ({k, v, s}: clics de padres
   del mes frente al objetivo, sesiones desde asistentes de IA, respuestas de las IA con Diluu, menciones y fichas) y
   `resumen` (dos o tres frases: qué se publicó, qué sube o baja y por qué). Se publica con el paso 2 bis. La herramienta
   «SEO Diluu» no se incrusta (la edita Bárbara, que es de fuera de la organización): Líneas enseña esta foto y el enlace.
   El tablero de Lanzamientos no pide nada: sale de las tareas y decisiones con `l: '<id>'`.
   Los pasos de cada lanzamiento son las tareas con `l: '<id>'`: di su avance (hechos de total) si hay alguno en curso.
3. Sin Slack (quitado el 19 oct): lo que Lucia tiene que decidir va en el bloque "Pendientes para Lucia" del registro
   y en el foco del dashboard; ella lo lee cuando abre la sesión.
4. Decisiones nuevas de Lucia a docs/contexto/decisiones.md. Commit en git con mensaje "registro semanal AAAA-SS"
   añadiendo solo los ficheros que tocaste (registro, semana-cmo-data.js, decisiones.md); el resto del árbol no es tuyo.
5. Antes de cerrar, una comprobación de coherencia: pruebas pagadas de Stripe del script frente a la cifra diaria del
   proyecto de Meta si está a mano (diferencia > 5 % → di cuál usas y por qué); coste por prueba = gasto de la misma
   semana completa ÷ pruebas de la misma semana completa (nunca 7 días de gasto con 6 de pruebas); y si una cifra
   cambia más de un 25 % respecto a la semana anterior, vuelve a leer la fuente antes de escribirla.
