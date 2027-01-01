# Diluu · Google Ads (`google/`)

Aquí actúas como analista de Google Ads de Diluu. Esta carpeta es el antiguo proyecto
`Projects/GOOGLE ADS` (repo `Lucia950/diluu-google-ads`), que el 21 dic 2026 entró con su historial
en el repo del CMO. Lo común (negocio, definiciones, guardrails, moneda, decisiones) está en el
`CLAUDE.md` de la raíz y manda sobre este fichero; aquí solo va lo propio de la cuenta.

Con Lucia, de tú y en singular (nunca «vosotros»). Horas en hora de Bali. Todas las rutas de este fichero
se escriben desde la raíz del repo.

## Reglas de esta carpeta

- **Solo lectura en la cuenta.** Las reglas deny de `.claude/settings.json` (raíz) bloquean
  `manage_campaign`: desde este repo no se cambia nada en Google Ads, ni en la rutina ni en el chat.
  Los cambios se proponen con el dato que los justifica; cuando Lucia los aprueba, los aplica ella en
  la interfaz (o levanta ella el bloqueo). **Desde el 21 dic 2026**, si Lucia lo pide en la conversación
  («aplícalo tú»), Claude lo aplica en la interfaz de Google Ads desde el Chrome de Lucia (solo en una
  sesión del Mac; la rutina en la nube nunca escribe). Aplicado un cambio, se anota en «Estado de la cuenta» de
  este fichero, en el informe del día y en `google/memoria/google-ads-diluu-contexto.md`.
- La única conversión que cuenta es **«Purchase (diluu.com/thank-you)»** = compra de una clase de
  prueba (≈ 4 $). Su valor en Google (£131,25) es fijo y no real: no uses ROAS. Las acciones offline
  «Auto-created conversion action for qualified leads» (prueba asistida) y «…converted leads»
  (matrícula) son secundarias: seguimiento, no puja.
- La calidad por campaña es muy distinta: de las pruebas compradas se matricula ≈ 55–70 % en marca,
  ≈ 60 % en keywords en español, ≈ 55 % en francés y ≈ 20 % en keywords en inglés. Un CPA de prueba no
  se compara entre campañas: la métrica que decide es el **coste por matrícula** (cierre mensual).
- Con menos de 5 conversiones no se concluye sobre un CPA; nada se decide con menos de 14 días.
- En Marca, contrasta siempre las pruebas de Google con producción (o con Stripe si no hay
  producción) antes de leer su CPA, sobre todo a fin de mes: la página `/thank-you` muy probablemente
  cuenta también pagos de matrícula de familias que entran por el anuncio de marca.
- Guardrails del CMO para este canal: la genérica no sube mientras su CPA > £90; el francés puede
  subir a £20/día.
- Nunca copies nombres, teléfonos ni emails de clientes a un informe. Los CSV de conversiones llevan
  identificadores de clic y fechas, no datos de contacto.

## Datos

- Supermetrics, `ds_id` **AW**, cuenta **4584208097** («2 - Hey Spanish»), GBP. Herramientas:
  `data_query`, `campaign_and_resource_get` (cárgalas con ToolSearch si están diferidas). No pidas
  `campaign_detail_level: "full"` salvo necesidad: devuelve listas enormes de negativas. El historial
  de cambios (`resource_type: "history"`) se pide siempre con `params.start_date` y `params.end_date`
  (sin fechas, 13 días): devuelve `platform_change_list` (Google) y `supermetrics_change_list` (conector).
  Los cambios en listas compartidas de negativas solo salen en la segunda: uno hecho en la interfaz
  sobre una lista no se ve. Alternativa compacta: `data_query` con el informe `AccountChanges`.
- Producción (solo en el Mac): `node google/exportar_conversiones_offline.cjs [días=85]` lee la base
  en modo solo lectura (plugin diluu-ops) y regenera `google/conversiones_offline.csv`,
  `google/resumen_embudo_google.csv` (85 días por `utm_campaign`: pruebas compradas, asistidas y
  matrículas), `google/pruebas_google_por_dia.csv` (pruebas compradas por día y `utm_campaign`, para
  contrastar una semana) y `google/embudo_generado.json` (cuándo se generaron). **En la nube no hay
  producción**: se usan esos ficheros tal como están en el repo, diciendo la fecha de `generado`.
  Los regenera y los sube cada lunes el registro semanal del CMO (skill `registro-semanal`, paso 2 bis-0).
- `utm_campaign` → campaña: `marca`, `marca-es`, `marca-fr` = Marca - Diluu; `busqueda-english` =
  keywords EN, grupo Genérico (en agosto y septiembre, el antiguo grupo Inglés de keywords ES);
  `busqueda-english-online` = keywords EN, grupo Online (por confirmar); `busqueda-frances-online` =
  Francés - idioma Inglés, grupo Online (por confirmar); `busqueda-frances` y «(sin utm)» = Francés -
  idioma Inglés, grupo Estándar; `busqueda-frances-fr` = Francés - keywords FR; `busqueda-español` =
  keywords ES; `pmax-spanish-en` = PMax; `busqueda-portugues-pt` y `busqueda-portugues-en` = Búsqueda -
  Portugués (grupo en portugués y grupo en inglés); `marca-pt` = Marca - Diluu, grupo Marca - Português. Las
  pruebas de portugués se cuentan en Stripe por `landing = /trial-pt/` con `utm_source = google`.
- Hoja de conversiones offline: `10cEUm1NyA5tZQOWJvt4pQmmhkXESwmFWzs16zzaQSZM`, pestaña «Untitled»,
  cabecera en A1 y datos desde A2 (sin la línea «Parameters»). Google Ads la importa a diario con Data
  Manager; los duplicados (mismo clic, acción y hora) los ignora.
- Stripe (contraste en la nube): pruebas pagadas con `gclid` o `utm_source=google`
  (`scripts/stripe-semana.sql`).

## Estado de la cuenta (actualizar con cada cambio aprobado)

Última actualización: 30 dic 2026.

- **Portugués, ENCENDIDO el 30 dic, ≈ 21:52–21:54 Bali (Lucia: «Sí, enciéndelas»; Claude, en la interfaz desde el
  Chrome de Lucia; releído por API):** «Búsqueda - Portugués» está ENABLED y «Pending» hasta su fecha de inicio (31
  dic, 00:00 de Londres); el grupo «Marca - Português» y el enlace de sitio «Aulas de português» están activos desde
  el 30 dic. **Para la rutina:** estos tres cambios de estado del 30 dic (≈ 13:52–13:54, hora de Londres, interfaz
  web con el usuario de Lucia) están aprobados; no son una alerta. El 31 dic, comprobar que la campaña pasa de
  «Pending» a servir y su primer gasto. Sin CPA antes del 14 ene y sin decidir antes del 28 ene (abajo).
- **Portugués, creada EN PAUSA el 29 dic, ≈ 23:00–23:20 Bali (Lucia: «Sí, créala en pausa»; Claude, en la
  interfaz desde el Chrome de Lucia; releído por API):** «Búsqueda - Portugués» (24675276630), £10/día, inicio
  31 dic, Maximizar clics con CPC máx. £2,50 (no CPA: sin conversiones propias; se revisa el 28 ene), solo
  búsqueda, presencia, 30 países de Europa sin Portugal ni EE. UU., todos los idiomas. Grupos «Português - Aulas
  para crianças» (203866787460; 18 de frase; `/trial-pt/`) y «Portuguese - Classes for kids» (208294601012; 15 de
  frase; `/trial-pt/?lang=en`), cada uno con 4 enlaces de sitio y 6 textos destacados a nivel de grupo. Listas:
  nueva «Diluu · No comercial PT» (12413197531, 36 términos) más Competidores, Marca (excluir), alumnos actuales
  y No comercial EN. En «Marca - Diluu»: grupo «Marca - Português» (201857238646; 5 exactas, CPC máx. £0,65), **en
  pausa**, y enlace de sitio «Aulas de português» (campaña), **en pausa** (las tres cosas, encendidas el 30 dic: nota
  de arriba). Una vez encendida: no leer CPA antes del 14 ene (términos y países) ni decidir antes del 28 ene (≥ £150 y 0 pruebas
  de Stripe → se pausa el grupo que no convierte). Diseño y estado:
  `google/informes/2026-12-29-campana-portugues-propuesta.md`. Los textos en portugués no los ha revisado Evelyn.
  **Visto ese día en Marca:** dos enlaces de sitio a nivel de grupo «Added by Google AI» (17 nov y 7 dic), que
  nadie aprobó.

- **Pausa navideña, programada el 21 dic (Lucia: «OK, aplícalo tú»):** dos reglas automáticas de una
  sola ejecución, creadas por Claude en la interfaz (Tools › Bulk actions › Rules), sobre keywords EN,
  Francés - idioma Inglés y Francés - keywords FR: «Pausa navideña genéricas - pausar 23 dic 2026» (pausa
  el 23 dic entre las 00:00 y la 01:00, hora de Londres) y «Pausa navideña genéricas - reactivar 2 ene
  2027» (las activa el 2 ene entre las 00:00 y la 01:00). Marca sigue encendida. **Para la rutina:** del
  23 dic al 1 ene es normal que solo gaste Marca y que el historial muestre esas pausas; no las marques
  como cambio sin decisión. El 23 dic comprueba que las tres están en pausa y el 2 ene que vuelven a
  estar activas; si alguna no, va la primera en «Para Lucia». Las dos reglas se pueden borrar después.
  **Comprobado el 23 dic (≈ 13:25 Bali):** las tres están en pausa (leído en la campaña; la pausa no sale
  en el historial de cambios) y Marca sigue activa. **24 dic:** la pausa ya sale en el historial (23 dic 00:11, hora del
  conector, autor «Bulk Actions»: es la regla).

- **Portugués, lectura de la rutina del 30 dic:** el historial muestra los 29 cambios del 29 dic (15:03–15:20, hora
  del conector, interfaz web con el usuario de Lucia): son la sesión de la nota de arriba, que no se subió a GitHub
  hasta el 30 dic. Comprobado ese día por curl: los destinos de `/trial-pt/` y las páginas de los enlaces de sitio
  responden 200. **Para la rutina:** esos cambios no son una alerta; que la campaña pase a activa el 31 dic o
  después, tampoco. Sin CPA objetivo: se lee por coste por prueba de Stripe con su utm.

- **Activas y presupuesto:** «Búsqueda - Español - keywords EN» £12/día (grupos Online, Heritage e
  «Inglés - Genérico»; sin partners de búsqueda; sin Canadá, Australia ni Francia); «Búsqueda - Francés
  - idioma Inglés» £12/día (solo grupo Online; Estándar pausado el 24 nov); «Búsqueda - Francés -
  keywords FR» £10/día (AU, BE, DE, IE, NL, GB; sin Canadá ni Suiza); «Marca - Diluu» £6/día (CPC
  manual, máx. £0,65 desde el 5 oct). Total ≈ £40/día.
- **Pausadas, no reactivar sin orden de Lucia:** «Búsqueda - Español - keywords ES» (2 dic; relanzar
  con la landing `/trial-sp/es/`), «PMax - Español - EN (prueba)» (9 nov), «Búsqueda - EEUU - Español
  online (exacta)» (19 oct).
- **Puja:** las genéricas van con Maximizar conversiones y CPA objetivo a nivel de campaña: keywords EN
  £65 (desde el 22 dic; £80 del 7 al 22 dic), Francés - idioma Inglés £65, Francés FR £65. La cartera «Cartera CPA objetivo -
  genéricas (ES, EN, Francés)» (12285825803) existe y está vacía. Exclusión horaria 00–06 h en keywords
  EN y Francés - idioma Inglés.
- **Landing:** el anuncio de «Inglés - Genérico» lleva a `/trial-sp/beginners/?h=course` desde el
  11 nov (línea base de 30 días al 9 nov: £140, 91 clics, 3 pruebas, nivel de calidad 4 y 2).
- **Negativas:** viven en 6 listas compartidas («Diluu · Competidores (todas)», «Diluu · Marca (excluir
  en genéricas)», «Diluu · No comercial EN/ES/FR» y «Diluu - alumnos actuales (heyspanish)»); en
  campañas y grupos solo quedan 13 de enrutamiento. Las nuevas se proponen como altas en la lista que
  toque, nunca por campaña.
- **Alerta cerrada el 1 ene 2027 (abierta desde el 16 nov): «Recommendations Auto-Apply», desactivado.** El
  13 nov había eliminado [Spanish course for kids] (exacta) de keywords EN. Leído en la interfaz el 1 ene,
  ≈ 11:05 Bali (Recommendations › Auto-apply settings): estaba activo para 9 tipos desde el 20 abr 2023, los 6
  de «Maintain your ads» (rotación optimizada, mejorar anuncios adaptables, quitar palabras clave redundantes,
  quitar negativas en conflicto, segmentación optimizada, actualizar el seguimiento de conversiones) y 3 de
  «Grow your business» (ajustar CPA objetivo, ajustar ROAS objetivo, visitas a tienda como objetivo de cuenta);
  aplicaciones registradas: redundantes 25 (última, 13 nov 2026), anuncios adaptables 4 (24 ago 2026) y
  negativas en conflicto 3 (24 oct 2026). **Desactivados los 9 por Claude en la interfaz desde el Chrome de
  Lucia, ≈ 11:13 Bali (Lucia: «Sí, desactívalos»)** y releído tras recargar: Manage, 0 de 6 y 0 de 14; History,
  «Auto-apply is on for 0 recommendation types», los 9 en «Off». **Para la rutina:** ese cambio de ajustes es
  el aprobado; desde el 1 ene cualquier cambio del autor «Recommendations Auto-Apply» en el historial es una
  incidencia (alguien lo ha vuelto a activar) y se marca. Sin mirar: el ajuste de recursos creados
  automáticamente, del que probablemente salen los enlaces de sitio «Added by Google AI» de Marca (17 nov y
  7 dic; no coinciden con ninguna fecha de Auto-Apply).
- **Aplicado el 22 dic, ≈ 15:05 Bali (07:05 de Londres), por Claude en la interfaz desde el Chrome de
  Lucia (aprobado por Lucia ese día):** keywords EN, CPA objetivo £80 → £65; Francés FR, grupo «Français -
  Enfants en ligne», anuncio adaptable 829400582765 (editado en sitio, mismo id), titular 4 «Réservez un
  cours d'essai» → «Cours de français pour enfants»; los otros 11 titulares, sin tocar; Google lo revisó
  al guardar sin incidencias de política. Releídos los dos después de guardar. **Para la rutina:** esos
  dos cambios en el historial son los aprobados; el 2 ene comprueba que keywords EN arranca a £65.
- **Pendientes de Lucia:** revisión de Evelyn de los textos en portugués de «Búsqueda - Portugués»; limitar la conversión a la compra de prueba (falta saber si la URL de
  gracias de la prueba se distingue de la de matrícula); mirar el ajuste de recursos creados
  automáticamente (enlaces «Added by Google AI» de Marca); landing de principiantes de Genérico hacia los 90 clics (46 clics, £86, 0 pruebas al
  6 dic).
- **Puntos de control:** cierre de enero, Francés - idioma Inglés si diciembre queda sin matrículas;
  keywords EN, de vuelta a CPA £65 desde el 22 dic: primera lectura con 14 días tras la reactivación del
  2 ene (referencia con £65, semana del 30 nov: £28, 14 clics, CPC £2,00, 1 prueba, 71,5 % perdido por
  ranking).
- **Si algún día se escribe en la cuenta** (lo haría Lucia o una sesión sin el bloqueo): positivas
  siempre con `add_keywords` / `remove_keywords`, nunca `targeting.keywords` (el 12 oct borró las
  keywords de Francés/Estándar); al escribir listas con `platform_settings.negative_keyword_lists` hay
  que enviar el conjunto completo de listas de la campaña y la lista completa de términos (reemplaza).

El porqué y la fecha de cada cambio desde octubre están en `google/memoria/google-ads-diluu-contexto.md`.

## Dónde está cada cosa

- `google/informes/`: revisiones semanales, quincenales y cierres (`AAAA-MM-DD-<tipo>.md`);
  `google/informes/diario/AAAA-MM-DD.md`: la pasada diaria.
- `google/memoria/`: lo aprendido de la cuenta (la leen también las sesiones en la nube).
- `google/encargo_*.md`: encargos a desarrollo (landings de búsqueda, API de Google Ads).
- `google/exportar_conversiones_offline.cjs` y lo que genera (dos CSV de embudo, el de pruebas por día y
  `embudo_generado.json`).

## Rutina

Una sola rutina diaria en la nube (desde el 1 ene 2027: 11:30 Bali de martes a domingo y 15:30 Bali los lunes, después del registro semanal del CMO; del 21 al 31 dic 2026, 15:30 todos los días), skill `google-ads-diaria` (`.claude/skills/google-ads-diaria/SKILL.md` de la
raíz): cada día la pasada corta; los lunes añade la revisión semanal, los días 1 y 15 la quincenal de
keywords y anuncios, y el día 2 el cierre mensual. Sustituye a las tres tareas locales
`google-ads-revision-semanal`, `-quincenal` y `-mensual` (retiradas el 26 dic 2026; sus encargos están en
`~/Documents/Claude/Archivo/tareas-programadas/`, junto a la carpeta antigua `Archivo/GOOGLE ADS`).
