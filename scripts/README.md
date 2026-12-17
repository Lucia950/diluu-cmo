# scripts/

- **`auditoria-web.py [--rapido] [--gsc CSV] [--oculto OCULTOS SIN_MARCA]`**: auditoría técnica de diluu.com,
  solo lectura (peticiones HTTP). `--rapido` (≈ 25 s, rutina seo-lunes): las URLs de los sitemaps deben dar 200
  sin redirección. Completa (≈ 75 s, revisión mensual del día 1): (1) URLs de los sitemaps y con tráfico en Search
  Console (`auditoria-urls-historicas.csv`, que `--gsc` amplía con el CSV del mes) que dan 404, encadenan
  redirecciones, cambian de idioma o acaban en una portada; (2) enlaces internos a páginas rotas o que redirigen;
  (3) páginas de clases sin JavaScript: contadores, línea de precios con los precios de la API, precio del schema
  (10 USD grupo, 15,75 EUR lectoescritura según la API), canonical, noindex, hreflang; (4) sitemap de Yoast;
  (5) alarma si > 50 % de los clics sin marca de las páginas de clases llegan sin búsqueda visible. Informe en
  `data/auditoria-web-AAAA-MM-DD.md`. Redirecciones aceptadas a propósito: `auditoria-excepciones.txt`.
- **`ia-respuestas.cjs [--probar] [--mes AAAA-MM] [--solo ChatGPT,Gemini,Perplexity]`**: las 12 preguntas a las IA
  (`PREGUNTAS_IA` del HTML de la herramienta) por API: OpenAI Responses con `web_search` y ubicación del usuario, Gemini con
  grounding de Google y Perplexity `sonar`, sin sesión ni memoria. Clasifica como la herramienta («No sale», «Sale 1.º–3.º»,
  «Sale 4.º o más»), saca a quién recomiendan y qué dicen de Diluu, y escribe `data/ia-respuestas-AAAA-MM.{json,md}`.
  Claves propias de Lucia (`personal-keys.cjs run --`): `OPENAI_API_KEY`, `GEMINI_API_KEY`, `PERPLEXITY_API_KEY`; modelos por
  `OPENAI_MODEL`, `GEMINI_MODEL`, `PERPLEXITY_MODEL`. Lo ejecuta la revisión mensual (día 1); `--probar` no gasta nada.
- **`canales-datos.cjs [HASTA] [--desde AAAA-MM-DD]`** (17 dic 2026): familias nuevas por canal de origen, mes en curso y
  acumulado del año, para el bloque «Por canal» del artefacto «Plan 2027 de Diluu». Base de producción, una conexión:
  primera matrícula de la historia en el periodo → prueba referida, o pedido de prueba de pago de la familia
  (`direct_trial_orders.tracking.sourceUrl`), o pedido de matrícula (`enrolment_orders`). 1 oct–16 dic 2026: 536 familias,
  482 con origen (90 %). Las pruebas por canal salen de Stripe (consulta 3 de `stripe-semana.sql`); la base clasifica por
  la URL del pago y da a Meta un 6–10 % más que Stripe. Escribe `data/canales-AAAA-MM-DD.json`. Bloque `cierre`: familias
  con un pedido de matrícula pagado desde un enlace de email o WhatsApp, por campaña (`utm_campaign`), nuevas y ya
  alumnas (1 oct–16 dic 2026: 57 y 4). Las suscripciones de Stripe no guardan utm: no hay contraste.
- **`stripe-redes.sql`** (3 dic 2026): pruebas pagadas cuyo origen es una red social sin pago (bio de Instagram, Linktree,
  TikTok, YouTube, ManyChat y enlaces de creadoras), por Sigma, una fila por pago; y la consulta de la base para saber
  cuántas acabaron en matrícula (`v3-bookings.sourceId` = `payment_intent`). Línea base: octubre 14, noviembre 15; 11 de 26
  familias convierten. La usa el plan docs/planes/redes-sociales-2027-plan.md.
- **`semana-datos.cjs [LUNES] [--sin-stripe]`**: todos los datos de la rutina semanal en UNA conexión a la
  base de producción (≈ 20 s): plazas activas (definición oficial), empezadas, cancelaciones programadas,
  familias activas; por semana, semana anterior y trimestre: plazas nuevas, canceladas netas y brutas, pruebas,
  no presentados, altas (familias), familias nuevas, bajas aprox.; motivos de cancelación y series por día;
  referidos de la semana y acumulados desde el 23 sep; pruebas pagadas de Stripe (listado /v1/charges por día
  en hora de Londres, cargos con éxito ≤ 400) si hay `STRIPE_API_KEY` en `.env`. Escribe
  `data/semana-AAAA-SS.json` e imprime un resumen de 10 líneas. Usa lib/mongo.cjs del plugin diluu-ops (la ruta
  se resuelve sola). Lo usa la skill registro-semanal; sustituye a plazas.sh y referidos.sh en la rutina.
- `plazas.sh INI FIN`: plazas activas, nuevas, perdidas y pruebas desde la base de producción (usa
  mongo-read.cjs del plugin diluu-ops; credenciales en ~/.diluu). Solo lectura. Para consultas sueltas.
- `audiencias-retargeting.cjs` (10 dic 2026): familias a las que se puede volver a escribir, por segmento (probaron y
  no se matricularon, reservaron prueba sin asistencia registrada, exalumnos), antigüedad del último contacto e idioma.
  Solo recuentos, sin datos personales. Escribe `data/audiencias-retargeting-AAAA-MM-DD.json`. Ojo: las pruebas constan
  desde marzo de 2025 y la asistencia solo en parte, así que «no llegaron a probar» incluye pruebas antiguas sin resultado.
- `referidos.sh INI FIN`: embudo de referidos desde la base de producción: familias con código,
  amigos invitados (v3-referrals, por estado y recompensas acreditadas), pruebas referidas (bookings
  con sourceId `referral:`) y altas referidas. Excluye las cuentas internas del equipo. Lo usan
  registro-semanal (semana y trimestre) y revision-mensual. Stripe no ve los referidos.
  Truco de mongo-read.cjs: `$regex` y `$nin` sobre el mismo campo van en un `$and` separado (juntos,
  Mongo ignora el `$nin`).
- Stripe: pendiente un `stripe_semana.py` que pagine suscripciones (status=all) y calcule altas,
  bajas y familias nuevas por semana y mes; necesita una clave de solo lectura en `.env`
  (STRIPE_API_KEY). Comprobar contra 2.523 altas en ene–sep 2026. Mientras tanto, el conector de
  Stripe de claude.ai en la conversación.
- Supermetrics y GA4 se consultan con el conector (ids en docs/medicion/fuentes.md); guarda los
  extractos en data/ con fecha.
- `retencion-familias.sh 2025-05 2025-06`: curva de retención de familias por cohorte de primera
  matrícula (supervivencia a 1, 2, 3, 6, 9 y 12 meses, vivas hoy y días medios del primer año);
  `--antiguedad AAAA-MM-DD` da el churn por tramo de antigüedad desde esa fecha. Base de producción,
  solo lectura. Lo usa docs/analisis/unit-economics-2026-10.md.
- **`mes-datos.cjs AAAA-MM`** (desde el 2 nov 2026, revisión mensual): todos los datos del mes de la base de producción en
  UNA conexión (≈ 80 s): plazas nuevas, canceladas netas y brutas, cambios de grupo, altas, familias nuevas, bajas de
  familias (aprox. y "sin ninguna plaza activa a fin de mes"), pruebas y no presentados, por semana ISO, por país; desglose
  de las altas (nueva / añade plaza / vuelve < 90 d / vuelve > 90 d); conversión prueba → curso a 30 días de las cohortes de
  los dos meses anteriores (por prueba no cancelada, por prueba asistida y por familia); bajas en los primeros 30 días;
  referidos del mes y desde el 23 sep; lo mismo para el mes anterior y el mismo mes de 2025. Escribe `data/mes-AAAA-MM.json`.
  Ojo: `plazas_activas_ini/fin` (stock reconstruido con createdAt ≤ fecha) NO sirve: da 4.357 → 3.155 en octubre porque los
  finales se editan después y los cambios de grupo dejan matrículas solapadas; el stock oficial es la lectura del día
  (`plazas_activas_hoy`) y las de los lunes. `course.language` no existe (el idioma está en `course.subject`).
  Las pruebas pagadas de Stripe no están en este script: con `STRIPE_API_KEY` usar la función de `semana-datos.cjs`.
- **`cestas.cjs [--desde LUNES] [--hasta DÍA]`** (4 nov 2026): cesta abandonada de curso directo por familia y semana ISO
  (abiertas, pagadas, pagadas ≤ 2 h, abiertas a las 2 h, recuperadas tarde y en 24 h, mediana de horas), línea base sin
  WhatsApp (sem. 40–44: 90,4 % pagan; 61,5 % de las abiertas a las 2 h se recuperan solas) frente a semanas con WhatsApp;
  cestas del panel aparte. Con `node "$(ls -td ~/.claude/plugins/cache/diluu/diluu-ops/*/ | head -1)scripts/personal-keys.cjs" run -- node
  scripts/cestas.cjs` (versión más reciente del plugin) lee además las ejecuciones del workflow
  «Cestas › 2 h sin pagar» de n8n (enviados por idioma, pagaron después, en 24 h). Escribe `data/cestas-AAAA-MM-DD.json`.
  Lo usan registro-semanal y revision-mensual.
- **`conversion-cohortes.cjs`** (4 nov 2026): conversión prueba → curso por semana ISO de la prueba a 7, 14 y 30 días (solo
  pruebas con esa antigüedad), no presentados y mezcla de idiomas; y por mes e idioma a 14 días. Sep 2026: 41,8 % a 14 d;
  oct: 36,9 % (ES 35,3 %, FR 38,8 %). Pendiente de integrarlo en semana-datos.cjs (decisión del 2 nov).
- **`modelo-plazas-2027.cjs [--objetivo 8000] [--inicio 3300] [--perdidas 7.5,8.5,9.5] [--cacs 65,75,86]`** (24 nov 2026;
  entradas actualizadas el 10 dic: noviembre real, apertura 3.300, 1,82 plazas por suscripción viva): modelo de plazas de 2027, sin conexiones
  (los datos de entrada y su fuente están en la cabecera). Para cada pérdida mensual (por defecto 8,5 / 9,5 / 10,5 %) calcula las plazas
  que hay que vender para cerrar el 31 dic en el objetivo, las ventas por mes y trimestre, los hitos y el presupuesto de paid
  a tres CAC. Escribe `data/modelo-plazas-2027.json`. Rehacer el 5 ene con la apertura real y cada trimestre con la pérdida real.
- **`amazon-sugerencias.cjs <semillas.json>`** (3 dic 2026): sugerencias del buscador de Amazon por tienda (us, uk, ca, au,
  fr, es, br) como indicador de demanda; da orden, no volumen. Consulta cada término con y sin espacio final y une los
  resultados. Ojo: `alias=aps` (con `stripbooks` y sin sesión devuelve una sola sugerencia) y sin `plain-mid` (deja vacías
  las tiendas que no son EE. UU.). Semillas de diciembre en `amazon-semillas-2026-12.json`. Segunda pasada (familias de herencia,
  padres, 7–12 años) en `amazon-semillas-herencia-2026-12.json`. Salida por stdout:
  `node scripts/amazon-sugerencias.cjs scripts/amazon-semillas-2026-12.json > data/amazon-sugerencias-AAAA-MM-DD.json`.
- **`amazon-fichas.py <com|co.uk|ca|fr> <dir-caché> <ASIN>...`** (3 dic 2026): lee fichas públicas `/dp/<ASIN>` por curl y
  saca posición en ventas, categorías, editorial, fecha, páginas, edad y valoraciones (JSONL por stdout). Guarda el HTML
  en el directorio de caché y para si Amazon pide verificación. Ejecutar con `python3 -I`; aguanta 4 procesos en paralelo.
  Las búsquedas (`/s?k=`) no responden a curl: se leen con Chrome. Copias al día en Amazon.com ≈ 371.480 × posición^−1,114
  (10.000 ≈ 13; 100.000 ≈ 1); no vale para .co.uk ni .ca. Resultado del 3 dic: `data/amazon-estantes-fichas-2026-12-03.csv`.
