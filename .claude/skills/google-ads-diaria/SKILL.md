---
name: google-ads-diaria
description: Rutina diaria de Google Ads de Diluu (en la nube o en el Mac). Cada día hace una pasada corta de gasto, pruebas, medición e integridad de la cuenta; los lunes añade la revisión semanal, los días 1 y 15 la quincenal de keywords y anuncios, y el día 2 el cierre mensual. Solo lectura en la cuenta. Úsala cuando la lance la rutina programada o cuando Lucia pida "la rutina de Google Ads" o la revisión semanal, quincenal o mensual de Google Ads.
---

Trabaja desde la raíz del repo (`diluu-cmo`); todo lo de Google Ads vive en `google/`. Hoy es la fecha
de Bali (`TZ=Asia/Makassar date +%F`, y `+%u` para el día de la semana). Escribe a Lucia de tú, en
español de España, con las horas en hora de Bali.

**Solo lectura.** No cargues ni uses `manage_campaign` (además está bloqueado en
`.claude/settings.json`). Nada se escribe en Google Ads, Stripe, Meta ni Brevo. Los cambios se proponen
con su dato; los aplica Lucia. Lo único que esta rutina escribe fuera del repo es la hoja de
conversiones offline (paso S0, aprobado por Lucia el 16 oct 2026), y solo cuando hay producción.

## 0. Antes de empezar

1. Lee `google/CLAUDE.md` (reglas y **estado de la cuenta**: manda sobre lo que recuerdes). Para el
   porqué de un cambio antiguo, `google/memoria/google-ads-diluu-contexto.md` (36 KB: búscalo con grep,
   no lo leas entero).
2. Lee el último `google/informes/diario/*.md` (si la carpeta no existe, créala: el primer día no hay diario
   anterior) y el último informe semanal de `google/informes/`: lo que quedó propuesto, lo que Lucia aprobó o
   rechazó y los puntos de control con fecha.
3. **¿Hay producción?** Si existe `~/.claude/plugins/cache/diluu/diluu-ops` estás en el Mac y la hay; si
   no, estás en la nube y no la hay. No intentes rodearlo.
4. **Qué toca hoy.** La pasada diaria, siempre. Además:
   - **Semanal:** si es lunes, o si no existe en `google/informes/` un `AAAA-MM-DD-revision-semanal.md`
     con fecha de esta semana (de lunes a hoy) y ya pasó el lunes: se hace hoy.
   - **Quincenal:** si es día 1 o 15, o si el último `*-revision-quincenal.md` tiene más de 16 días.
   - **Mensual:** si es día 2, o si del día 3 al 10 no existe el cierre del mes anterior
     (`AAAA-MM-DD-cierre-<mes>.md`).
   Si coinciden varias, van en el mismo día, cada una en su fichero, y la pasada diaria se queda en lo
   mínimo.
5. **Doble lanzamiento.** Si ya existe `google/informes/diario/<hoy>.md`, la rutina se ha lanzado dos
   veces: no repitas nada. Contrasta con una consulta el gasto y las conversiones del informe, añade al
   final una nota breve con lo comprobado y dilo en el mensaje final.

## 1. Datos

Supermetrics (`data_query`, `campaign_and_resource_get`; cárgalas con ToolSearch si están diferidas),
`ds_id` "AW", cuenta 4584208097 («2 - Hey Spanish»), GBP. La conversión que cuenta es
«Purchase (diluu.com/thank-you)» (compra de una clase de prueba); su valor en Google es fijo: no uses
ROAS. No pidas `campaign_detail_level: "full"` salvo necesidad. Si una consulta falla, reinténtala una
vez; si vuelve a fallar, escribe «sin dato» y por qué.

## 2. Pasada diaria (corta: 10 líneas si no pasa nada)

Fichero: `google/informes/diario/AAAA-MM-DD.md`.

1. **Ayer y últimos 7 días por campaña:** gasto, clics, CPC, conversiones. Gasto de ayer frente al
   presupuesto diario de «Estado de la cuenta» (una campaña pausada que gasta, o una activa a £0 con
   presupuesto, es una alerta).
2. **Medición:** conversiones diarias de «Marca - Diluu» y del total, 7 días. ALERTA de posible rotura
   de etiquetado si Marca lleva 4 días o más con clics y 0 conversiones, o si el total cae más de un
   50 % con clics estables. `Conversions` va por fecha del clic y llega con retraso: **antes de llamarlo
   rotura, contrasta el mismo día** con las conversiones por fecha de conversión
   (`conversionsByConversionDate`) y con las pruebas reales: en el Mac, regenera y lee
   `google/pruebas_google_por_dia.csv` (`node google/exportar_conversiones_offline.cjs`); en la nube, las
   pruebas pagadas de Stripe con `gclid` o `utm_source=google`. Si las dos fuentes dan cero, no es la
   etiqueta: es que no ha entrado ninguna prueba, y se dice así. Una prueba de Stripe solo cuenta como
   «Google no la contó» si su clic es reciente: saca también `attr_ts` (fecha del clic, en segundos) de
   los metadatos del cargo y descarta las que tengan más de 30 días entre el clic y el pago (enlaces
   guardados con un `gclid` viejo: la del 26-dic-2026 venía de un anuncio sin clics desde septiembre).
   Con todo bien, Google deja sin contar ≈ 1 de cada 10 (1–13 dic 2026: 9 de 10), así que una sola prueba
   sin contar no es rotura; dos seguidas con clic reciente, sí se mira. La etiqueta se revisó el
   27-dic-2026: es una conversión por URL (la envía `AW-722667474` al cargar cualquier página de
   diluu.com con `thank-you` en la dirección) y se dispara; detalle en decisiones.md de esa fecha.
3. **Integridad:** historial de cambios de las últimas 48 h: `campaign_and_resource_get` con
   `resource_type: "history"` y **siempre** `params.start_date` y `params.end_date` (sin fechas devuelve
   13 días). Con fechas la respuesta llega pequeña, con dos listas: `platform_change_list` (lo que
   registra Google) y `supermetrics_change_list` (lo hecho por el conector); cada cambio trae `timestamp`
   (sin zona: escríbelo como «hora del conector»), `changes`, `app` y `user_email`. Alternativa más
   compacta: `data_query` con el informe `AccountChanges`. Lista cambios de estado, presupuesto, puja,
   keywords o anuncios y quién los hizo, escrito como «Lucia (conector)», «interfaz» o «Recommendations
   Auto-Apply», **nunca con el email**. ALERTA si alguno no coincide con un cambio aprobado por Lucia (los
   aprobados están en «Estado de la cuenta», en los informes y en la memoria) o si el autor es
   «Recommendations Auto-Apply». Límite que hay que decir cuando venga al caso: los cambios en las
   listas compartidas de negativas no salen en el historial de Google, solo en
   `supermetrics_change_list`; un cambio hecho en la interfaz sobre una lista no se ve desde aquí.
4. **Gasto sin resultado:** cualquier campaña con más de £40 en 7 días y 0 conversiones.
5. **Puntos de control con fecha de hoy** (los de «Estado de la cuenta» y los del último informe). Si lo
   que vence es una decisión de puja, presupuesto o keywords, en el diario va solo el dato; la propuesta
   va en la revisión semanal de ese día o, si no es lunes, en la siguiente.

En la pasada diaria **no se proponen cambios de puja, presupuesto ni keywords**: un día o una semana no
dan para decidir (regla del CMO: nada con menos de 14 días; con menos de 5 conversiones no se concluye
sobre un CPA). Solo alertas de avería, de integridad y de gasto sin resultado, y lo que venza hoy.

Formato: una línea de titular (todo en orden, o la alerta), una tabla de campañas de 4–5 filas y, si
las hay, las alertas con su dato. Sin relleno.

## 3. Revisión semanal (lunes)

Fichero: `google/informes/AAAA-MM-DD-revision-semanal.md`.

- **S0. Conversiones offline (solo con producción).** `node google/exportar_conversiones_offline.cjs`
  regenera `google/conversiones_offline.csv` y `google/resumen_embudo_google.csv`. Después vuelca el CSV
  en la hoja `10cEUm1NyA5tZQOWJvt4pQmmhkXESwmFWzs16zzaQSZM` (pestaña «Untitled», conector de Google
  Sheets): borra A2:E1000 con `batch_clear_values` y escribe las filas de datos (sin las 2 primeras
  líneas del CSV: la de «Parameters» no va en la hoja y la cabecera ya está en A1) desde A2 con
  `update_values` (Sheets convierte los importes en número: no pasa nada). Relee la hoja y di cuántas
  filas se subieron. **Sin producción (nube): sáltalo**, dilo en el informe con la fecha en que se
  generaron los CSV (`generado` de `google/embudo_generado.json`; no uses la fecha del commit, que
  engaña) y, si tiene más de 8 días, ponlo en «Para Lucia»: hay que regenerarlos en el Mac y subirlos.
  Desde el 21 dic 2026 los regenera y los sube cada lunes el registro semanal del CMO (paso 2 bis-0 de
  la skill `registro-semanal`, en el Mac, ≈ 14:45 Bali), y esta rutina corre los lunes a las 15:30 Bali (el resto de días, a las 11:30 Bali, desde el 1 ene 2027) para
  leerlos recién hechos. Si un lunes `generado` no es de hoy, el registro semanal no ha corrido (Mac
  apagado o fallo): haz la semanal con los CSV que hay, di su fecha y ponlo en «Para Lucia».
  En los dos casos añade por campaña las pruebas asistidas y las matrículas que muestra Google
  (`data_query` con `ConversionTypeName` y `AllConversions`, que va por fecha del clic; pide también
  `allConversionsByConversionDate`). Lo subido hoy a la hoja no se ve en Google hasta la siguiente
  importación diaria.
- **S1. Rendimiento** de los últimos 7 días frente a los 7 anteriores, por campaña y grupo de anuncios:
  gasto, clics, CPC, conversiones, CPA, cuota de impresiones de búsqueda, pérdida por presupuesto y por
  ranking. Añade el acumulado de 28 días para dar contexto.
- **S2. Términos de búsqueda** de los últimos 7 días con coste > £3: (a) candidatos a negativa
  (competidores, intención no comercial, «diluu» apareciendo en campañas genéricas), como altas en la
  lista compartida que toque; (b) términos con conversión que aún no son keyword.
- **S3. Medición:** lo de la pasada diaria, con la serie de 14 días. En Marca, contrasta las pruebas de
  Google con producción (`google/pruebas_google_por_dia.csv`, que el script acaba de regenerar: pruebas
  compradas por día y `utm_campaign`; el mapa de `utm_campaign` a campaña está en `google/CLAUDE.md`) o,
  sin producción, con las pruebas pagadas de Stripe con `gclid` o `utm_source=google`
  (`scripts/stripe-semana.sql`, por el conector).
- **S4. Alertas:** CPA sin marca a 28 días > £60; campaña con más de £40 en 7 días sin conversiones;
  Marca con cuota de impresiones < 80 % (el CPC máximo está en £0,65 como experimento: por debajo del
  80 %, recomienda £0,75).
- **S5. Experimentos y puntos de control** de «Estado de la cuenta»: di cómo va cada uno y si ya tiene
  datos para decidir.
- **S6. Integridad:** historial de cambios de 7 días de las campañas activas, como en la pasada diaria.

Formato: primero 3–5 frases con lo más importante y las alertas; después una tabla por campaña; después
las acciones propuestas (máximo 6), cada una con el dato que la justifica. Sin jerga innecesaria.

## 4. Revisión quincenal (días 1 y 15)

Fichero: `google/informes/AAAA-MM-DD-revision-quincenal.md`. Ventana de 30 días.

1. Keywords con gasto > £60 y 0 conversiones, o CPA > £90 con al menos 2 conversiones: propón pausar o
   pasar a concordancia exacta.
2. Las 15 keywords con más gasto: nivel de calidad y sus tres componentes (CTR esperado, relevancia del
   anuncio, experiencia de página de destino), CPC y cuota de impresiones, comparadas con la quincenal
   anterior.
3. Anuncios (RSA) por grupo: impresiones, CTR, conversiones y calidad del anuncio (`ad_strength`).
   Supermetrics devuelve `assetPerformanceLabel` «Not applicable»: usa el CTR por titular como
   aproximación y propón sustitutos de 30 caracteres como máximo que repitan la keyword del grupo.
4. Recomendaciones de Google (`resource_type: "recommendations"`): solo las que tengan sentido, y cuáles
   ignorar.

Formato: 3–4 frases de resumen; tabla de keywords problemáticas; tabla de nivel de calidad; acciones
propuestas (máximo 6) con su dato.

## 5. Cierre mensual (día 2)

Fichero: `google/informes/AAAA-MM-DD-cierre-<mes>.md` (el mes cerrado).

- **M0. Embudo real.** Con producción: `node google/exportar_conversiones_offline.cjs 85`. Sin
  producción: usa `google/resumen_embudo_google.csv` del repo, di cuándo se generó
  (`google/embudo_generado.json`) y, si es anterior al día 28 del mes cerrado, dilo arriba del informe: el embudo no está al día y la decisión de presupuesto queda
  provisional hasta que se regenere en el Mac.
- **M1.** Mes cerrado frente al anterior, por campaña: gasto, clics, CPC, pruebas, CPA de prueba, cuota
  de impresiones, pérdida por presupuesto y por ranking.
- **M2.** Embudo por campaña con el CSV: % de pruebas asistidas, % que se matricula y **coste por
  matrícula** (gasto de Google Ads de los mismos 85 días ÷ matrículas). Excluye del % de matrícula las
  pruebas de los últimos 10 días. Es la métrica que decide. Referencia del cierre de noviembre (85 días):
  Marca £12, keywords EN £93, Francés FR £72, Francés - idioma Inglés £156, keywords ES £346.
- **M3.** Por país (`settings: {"geo_view": true}`), dispositivo y día de la semana, 60 días: propón
  excluir países con gasto > £40 y 0 conversiones, y ajustes de dispositivo solo con diferencia clara y
  al menos 10 conversiones.
- **M4. Presupuesto:** subir (máximo +20 %) solo campañas con coste por matrícula razonable y pérdida de
  impresiones por presupuesto > 10 %; bajar o pausar las que lleven dos meses con coste por matrícula
  > £300. Dentro de los guardrails de la raíz (la genérica no sube con CPA > £90; francés hasta £20/día).
- **M5.** Para el CMO: gasto del mes, pruebas por semana, coste por prueba con y sin Marca y coste por
  matrícula.

Formato: 4–6 frases con la decisión de presupuesto recomendada; tabla de campañas; tabla del embudo
hasta matrícula; acciones propuestas con su dato.

## 6. Cierre de la rutina

1. Guarda cada informe en su fichero. Si Lucia ha aprobado algo en el chat desde la última pasada y
   consta que ya está aplicado en la cuenta (lo ves en el historial), actualiza «Estado de la cuenta»
   de `google/CLAUDE.md` y añade una línea con fecha en `google/memoria/google-ads-diluu-contexto.md`.
2. **Git.** En la nube: prepara solo lo que has escrito en `google/` (`git add -- <ruta>` fichero a
   fichero), commit con un mensaje que diga qué informe es y su titular, y `git push origin HEAD:main`;
   si GitHub lo rechaza porque el remoto va por delante, `git pull --rebase origin main` y vuelve a
   subir; nunca `--force`. En el Mac, lanzada a mano: no hagas commit ni push salvo que Lucia lo pida.
3. **Mensaje final a Lucia**, corto: el titular del día, las alertas, qué informes se han escrito (con
   su ruta) y un bloque «Para Lucia» con lo que tiene que decidir o hacer ella, cada cosa con su dato.
   Si no hay nada que decidir, dilo en una línea.
4. En el Mac, si todo ha salido bien, marca la sesión con ✅ al principio del título
   (`mcp__ccd_session_mgmt__set_session_title`, `session_id: "self"`). Si algo queda a medias, sin ✅.

## Lo que la nube no puede hacer (dilo, no lo rodees)

- Leer producción: conversiones offline (S0) y embudo hasta matrícula (M0) salen de los CSV del repo.
- Abrir la interfaz de Google Ads: lo que el conector no lee (p. ej. si «Recommendations Auto-Apply»
  está desactivado) queda en «Para Lucia».
- Cambiar la cuenta: bloqueado.
