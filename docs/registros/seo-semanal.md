# Registro semanal de SEO (Bárbara)

Lo escribe la skill seo-lunes (domingo por la noche, hora de Bali). Entrada más reciente arriba.

## Semana 52 (21–27 dic 2026, Navidad) · preparado el domingo 27 dic, 20:01–20:22 hora de Bali (WITA, UTC+8), rutina en la nube

Séptima ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
La versión viva del fichero de datos coincidía con el repo (v59, 1797768646-e014, sha 599c6f65…): no había cambios sin volcar.
Artefacto publicado: **v60** (versión 1798373448-c10f, 20:11 Bali; solo el fichero de datos; el index.html vivo, sha 540ff17f…, sigue sin coincidir con el del repo y la rutina no lo
republica para no pisar un cambio hecho desde local).

### Qué hizo Bárbara (base del artefacto, `dias`)
- **Segunda semana seguida sin nada registrado: del lunes 21 al domingo 27 dic ningún paso marcado, ninguna nota del día, ninguna URL guardada,
  ninguna tarjeta de enlaces movida (`contactos` sin ningún `actualizado` de Bárbara desde el 11 dic), 0 conversaciones con Peter (la última, el
  11 dic) y las 6 «Preguntas para ti» (5 del 14 dic y la del 21) siguen en `abierta`.** El último día con pasos sigue siendo el viernes 11 dic. Era la
  semana de Navidad (sin pieza en el plan), así que lo esperable era poco; pero la semana anterior, laborable, tampoco tuvo nada, y nadie ha dicho
  si está de vacaciones.
- Consecuencias que se arrastran: la **propuesta pieza a pieza de los 4 artículos (36 piezas), que tocaba el 18 dic, sigue sin constar entregada**;
  las URL de la comparativa de español no están guardadas en su paso y su indexación sigue sin confirmar; el correo a Marcia (SBS) y el correo a
  Keith (020.co.uk) no constan enviados; la mejora del post de series no se hizo; ningún seguimiento de enlaces registrado desde el 11 dic.
- **Las 5 preguntas del 14 dic cumplen 13 días abiertas: pasan a «Bárbara no ha contestado»** (indexación y URL de la comparativa; correo a Marcia;
  contactos de diciembre y tres tarjetas corregidas; TCKHub y 020.co.uk; propuesta de las 9 vías). La del 21 dic (qué pasó la semana del 14) lleva 6.
  **Pregunta nueva** `preguntasLucia/2026-12-28-01-dos-semanas-sin-actividad` (de Claude, fecha 28 dic): si vuelve el 28 dic o el 4 ene, qué día
  entrega la propuesta de las 9 vías y el orden de lo pendiente al volver.
- Peter (`preguntas`): siguen dos «para Lucia» sin `respuestaLucia`, las dos ya resueltas por otra vía: Londres Accueil (7 dic; la tarjeta pasó a
  Rechazado el 13 dic) y el paso del 2 dic «Ofrece el post nuevo a tres sitios» (9 dic; en diciembre no hay contactos nuevos). Nada que corregir en
  `D.peter.reglas`.
- Revisiones: sin cambios (a1–a5, acomparativa y alibros en `ok`). Publicados: sin URL nuevas. Verificaciones: nada nuevo que comprobar (no hay URL
  guardadas desde el 11 dic). Las 14 URL de la tabla de resultados y el post de series responden 200 con title, una H1, canonical propia, sin noindex,
  sin LOROPEPE ni «prueba gratis» (curl, 20:07 Bali).
- Salud de la web: `auditoria-web.py --rapido`: **205 URLs de los sitemaps, todas 200** (la semana pasada 201: hay 4 URL nuevas en los sitemaps, sin
  mirar cuáles).
- Hoja «SEO Diluu · Búsquedas»: sin cambios de estado (24 filas siguen en «Pendiente»).

### Resultados
| Métrica | Sem. 52 (21–27 dic) | Sem. 51 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **8** (649 impr.; 21–26 dic, el 27 sale a 0) | 19 (1.209), recalculada con los días completos (el 20 dic salía 16) | Search Console, A 20 clics / 1.144 impr. − marca B 12 / 495 |
| Clics de padres del mes | **1–26 dic: 59** (4.785 impr.), 2,3 al día | nov cerrado: 150 (5 al día) | Search Console; el mes cierra en ≈ 62–65, **por debajo del objetivo de 110** y al nivel de dic 2025 (63) |
| Sesiones desde asistentes de IA | **1–27 dic: 235** (ChatGPT 230, Gemini 3, Perplexity 2) · 107 eventos clave · 8,7 al día | nov cerrado: 265 / 137 (8,8 al día) | GA4; **objetivo de 220 cumplido el 22–23 dic**; la semana de Navidad baja a 25 sesiones (3,6 al día); el mes cierra en ≈ 250 |
| Serie mensual | dic* 59 / 4.785 | nov 150 / 6.969 | Search Console A − B; Supermetrics ya solo lee desde el **27 ago 2025** (agosto de 2025 se queda con la lectura anterior); el resto de la serie coincide exacto con la lectura del 20 dic |

**Navidad en los datos:** las impresiones diarias de las páginas de padres pasan de ≈ 450–570 (1–10 dic) a 290–250 (21–23 dic) y a **56–110 del 24 al
26 dic** (el 24 dic, 1 clic de padres); la marca cae igual (de ≈ 290 a 30–57 al día). No hay señal de pérdida de posiciones: las búsquedas con
página asignada siguen donde estaban (abajo). El 25 y el 26 aún pueden subir algo (Google tarda 2–3 días).

Búsquedas de padres que se mueven (21–27 dic, páginas de clases, sin marca; 62 filas, **0 clics visibles**): modo IA «quelles sont les meilleures
classes d'espagnol en ligne pour enfants ?» **5 impresiones en posición 1 con su página** (/fr/cours-despagnol-pour-enfants-en-ligne/; 14–20 dic: 4 en 1)
y 4 en 6,8 con el post meilleurs-cours-de-francais; «…classes de français…» **4 impresiones en posición 1 con la de 7–9 años y 2 en 1,5 con su página**
(14–20 dic: 14 en 2,2: la mitad de impresiones, por Navidad); «speak heritage online» 5 impr. en 7; «cours de français pour enfants de 7 ans» 3 en 8,7;
«french programs for kids» 9 (1 impr.); «enfant espagnol» 8 con /fr/espagnol-pour-enfants-bilingues/; «trial class in spanish» 7 con el post de la
prueba; «remise à niveau français pour enfant» 6 impr. en 36; «clases de francés para niños» 6 impr. en 55 (página ES de 4–6); «online french classes
for kids» 63 con /french-classes-for-kids/ (14–20 dic: 30); «online spanish classes for kids» **105** con /spanish-classes-for-kids/ (1 impr.; la
comparativa EN, 30); «clases de español online para niños» 56 con la página ES; «docente empleo» posición 2 con la página ES (1 impr., ruido);
«vivo789» sigue (2 impr.).

**Las 30 búsquedas a 90 días (29 sep–27 dic)**: «cours de français pour enfants de 7 ans» 51 impr., 2 clics, pos. 5,5; «cours de français en ligne pour
enfants» 14 / 2 / 11,6 (con y sin tilde); «spanish classes near me» 10 / 0 / 21,3; «toddler spanish classes near me» 2 / 1 / 2,5; «aplicaciones para
aprender español niños» 1 / 1 / 1; «clases de español para niños de 3 a 5 años» 3 / 1 / 3,7; «french classes for kids online» 1 / 1 / 12; «clases de
español para niños» 74 / 0 / 33,4; «español para niños» 28 / 0 / 44,4; «spanish kids shows» 24 / 0 / 63,7; «idiomas para niños» 16 / 0 / 29,9; «aprender
español para niños» 14 / 0 / 52,4; «spanish online classes for kids» 6 / 0 / 39,8; «libros para aprender español para niños» 6 / 0 / 24,2 (sube de 28,8);
«spanish classes london» 4 / 0 / 1,75; «how to teach kids spanish at home» 1 / 0 / 94; «livres pour enfants en espagnol» 1 / 0 / 11. Las 13 restantes,
0 impresiones. Sin cambios de fondo respecto al 20 dic.

**Las 10 búsquedas de compra, semana del 21 dic** (`D.compraSerie["2026-12-21"]` = [8,7, —, 1,5, 1, —, —, —, —, 105, 63]): «7 ans» 8,7 (3 impr.);
**«quelles… français» 1,5 con su página (2 impr.) y 1 con la de 7–9 (4)**; **«quelles… espagnol» 1 con su página (5 impr.)**; «online spanish classes for
kids»: la página de clases sale por segunda vez en el trimestre, en posición 105 (1 impr.; la comparativa EN 1 en 30); «online french classes for kids»
63 con /french-classes-for-kids/ y 53,5 con la comparativa de francés; «clases de español para niños» la reciben el artículo 1 ES (2 impr., posición 10)
y la comparativa ES (2, 19,5); «clases de francés para niños» la página ES de 4–6 (6 impr., 55); «cours de français en ligne», «cours d'espagnol pour
enfants» y «spanish classes london», sin impresiones visibles esta semana.

### Publicaciones y revisiones
- **Comparativa de español** (8 dic, EN y ES; «listo» 11 dic): 20 días, EN **315 impr. en posición 25,5 y 0 clics** (antes de rehacerla, 376 en 28 días en
  30,8: de 13,4 a 15,8 impresiones al día, 5 posiciones mejor), ES **62 impr., 1 clic, posición 18,6** (antes 46 en 22,2). Indexación sin confirmar.
  Lectura a 28 días el 5 ene.
- **Artículo 4** (26 nov): 28 días completos, EN **158 impr. en posición 37,5 y 0 clics** (antes 129 en 26,4: algo más de impresiones, 11 posiciones más
  abajo; la posición empeora cada semana: 17,3 el 13 dic, 26,3 el 20, 37,5 el 27), ES 55 en 30,6 (antes 7). Indexado. Es el único post rehecho cuya
  posición va a peor de forma sostenida: a vigilar en enero (si sigue cayendo, revisar el title y el primer H2 frente a la búsqueda principal).
- **Comparativa de francés**, título y meta nuevos desde el 8 dic: 8–27 dic, **133 impr. en posición 20,2 y 0 clics** (6,7 al día frente a 0,5 en sus 28
  primeros días; el 20 dic iba en 13,1): más impresiones, peor posición, ningún clic. Lectura el 8 ene. El post FR meilleurs-cours-de-francais-en-ligne-
  pour-enfants recibe las conversacionales de español (8–27 dic: 31 impr. en posición 8).
- Artículo 3, libros ES, apps ES/EN y artículo 1: 28 días completos, sin cambios.
- Brief de la pieza siguiente: no hace falta. La semana del 28 dic no tiene pieza (`D.semanas` acaba en la de Navidad) y la lista de artículos de enero
  (solo compra o comparativas, decisión del 7 dic) la decide Lucia: **sin esa lista no hay brief que hacer para el 4 ene**. Propuesta de Claude, sin
  aprobar, igual que la semana pasada: «cuánto cuestan las clases de español/francés online para niños» en EN y una comparativa de francés en francés
  para /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/.

### Enlaces (tablero: 109 tarjetas; ninguna creada por la rutina)
- Estados antes de la rutina: Sin respuesta 25, Rechazado 16, Seguimiento 1 enviado 15, Enlace conseguido 11, Seguimiento 2 enviado 10, Contactado 10,
  Por contactar 8, En negociación 8, Respondió 6. Después: **Sin respuesta 35, Seguimiento 2 enviado 0**; el resto igual.
- **Cierre automático (regla del 7 dic): 10 tarjetas a «Sin respuesta»** (14 días o más tras el seguimiento 2 del 7, 10 u 11 dic): ASPI, Fluent in 3 Months
  (French for kids), France-Amérique (French Education Guide), Kid World Citizen, Kidsbook, Language Lizard, LatinoLife, Multicultural Kid Blogs,
  Multilingual Parenting (Rita Rosenback) y Viva la Mami. Ya no queda ninguna tarjeta en «Seguimiento 2 enviado». Ningún otro movimiento en la semana.
- **Menciones en medios: 0 de 3 a 4 días del cierre: el objetivo de diciembre no se cumple.** Abiertas: El Ibérico (declaraciones y fecha de Lucia desde
  el 10 nov), SBS en español (Marcia pidió el 3 dic una llamada previa con Lucia; 24 días sin noticias; el correo del 14 dic no consta enviado), Raíces NI,
  BiliKids, La Tundra y Expatica (correo del 9 dic sin respuesta).
- **Fichas: 10 de 10 si se confirma TCKHub** (sin respuesta a la pregunta del 14 dic; la nube sigue sin abrir tckhub.com). 020.co.uk: correo para Keith
  sin enviar desde el 7 dic.
- «Por contactar» con texto: 8 (sin cambios). No se completan a 10: en diciembre no hay contactos nuevos (decisión del 7 dic, se revisa en enero).
  Formato de las 109 tarjetas comprobado: ninguna con `creado` con hora ni `prioridad` fuera de las tres.
- Vencidos para el lunes 28: **seguimiento 2** a 16 tarjetas en «Seguimiento 1 enviado» (Accueil New York, Hispanic Mama y Miami Accueil, seg. 1 del
  30 nov; Bilingual Monkeys, Bilingualism Matters, French Bilingual Association Melbourne, Frenchly y The Raising Bilinguals Podcast, del 4 dic; Boston,
  San Francisco Bay y Washington Accueil, Easy Expat, Entre Mamás, HEN Victoria y UFE GB, del 7 dic; más Brisbane Kids); **seguimiento 1** a Houston y
  Perth Accueil (7 dic) y a FemmExpat, Latin Stories Australia, Latinhub y Melbourne Playgrounds (9 dic); y tres en Contactado desde hace más de un mes:
  020.co.uk (20 oct), Devenir Bilingue annuaire (2 nov) y The Homeschool Mom (13 nov). Respondieron y nadie les ha seguido: Cathy Duffy y Le Petit
  Journal (23 oct), OFTP y MommyMaestra (17 nov). La regla de cierre automático solo alcanza al seguimiento 2: estas 16 + 10 tarjetas se quedarán
  abiertas mientras nadie pulse el botón.

### IA (`ia/2026-11`, ronda del 27 nov)
- Diluu sale en 17 de 36 (ChatGPT 8, Perplexity 8, Gemini 1). **Sigue sin existir `ia/2026-12`**: la lectura por API (`scripts/ia-respuestas.cjs`, revisión
  mensual) no se ha hecho en diciembre. La siguiente ronda a mano sería el 8 ene.

### Herramienta: v60 (27 dic)
`D.actualizado` 27 dic; series de padres (dic* 59 / 4.785) e IA (dic* 235 / 107); 30 búsquedas a 90 días (29 sep–27 dic); `compraSerie` con la semana del 21 dic y
notas por fila; «Qué páginas convierten» 29 sep–27 dic (25 filas: 20 con más eventos, 3 mapas y 2 posts informativos; entra /es/clases-de-espanol-para-
ninos-online con 8 eventos); resultados (A4 con 28 días completos, comparativa de español a 20 días, comparativa de francés a 20 días con el título nuevo);
objetivos (IA 235 sesiones en 27 días, cumplido; padres 59; fichas 10/10 por confirmar; menciones 0/3, no se cumple); 40 tareas (6 actualizadas, 1 nueva:
semana del 28 dic); avisos y fuentes (Supermetrics desde el 27 ago 2025). HTML sin tocar. El objetivo «Pruebas pagadas que llegan por Google y las IA»
(100, octubre) sigue sin la cifra de noviembre (la da la revisión mensual, que no está en docs/registros).

### Semana del 28 dic al 1 ene: sin pieza nueva
- **Lucia (lunes 28 dic, por la mañana en Bali): si Bárbara ha estado de vacaciones, retoma esta semana.** La pregunta del 28 dic en «Preguntas
  para ti» ya se lo dice (firmada «Lucia y Claude») y le deja el orden de lo pendiente; la tarea de la semana en la herramienta pasa a «En curso».
- Al retomar: contestar las 7 «Preguntas para ti» (5 del 14 dic, 1 del 21 y 1 del 28); guardar las dos URL de la comparativa y confirmar su
  indexación; correo a Marcia (SBS) y a Keith (020.co.uk); 16 seguimientos 2 y 6 seguimientos 1 vencidos, sin contactos nuevos; la propuesta de las 9 vías.
- Lista de artículos de enero: la decide Lucia (solo compra o comparativas); el brief lo hace Claude en cuanto exista. Si no hay lista el 4 ene, la primera
  semana de enero se queda en enlaces y en la propuesta de las 9 vías.

### Pendientes para Lucia
- **Bárbara lleva dos semanas sin tocar la herramienta (14–27 dic): ni pasos, ni notas, ni tarjetas, ni respuestas a 6 preguntas.** La segunda era
  Navidad, pero la primera no, y nadie ha dicho si está de vacaciones. **La propuesta de las 9 vías del 18 dic no consta entregada.** Le he dejado una
  tercera pregunta (si vuelve el 28 dic o el 4 ene). **Resuelto por Lucia el 28 dic: si ha estado de vacaciones, retoma esta semana**; la pregunta
  queda reescrita con esa instrucción.
- **Menciones en medios: 0 de 3 y el objetivo de diciembre no se cumple.** Lo único con recorrido sigue dependiendo de ti: declaraciones y fecha para
  El Ibérico (desde el 10 nov) y la llamada previa con Marcia (SBS, 24 días). Propuesta de Claude: en enero, un objetivo de 2 menciones a 31 mar con las
  cinco conversaciones abiertas, y nada de contactos nuevos hasta que una se cierre.
- **El tablero se está quedando parado por falta de botón, no de respuestas:** 16 tarjetas esperan el seguimiento 2 y 6 el seguimiento 1 desde hace 18–27
  días; el cierre automático solo alcanza al seguimiento 2. Decide si la rutina puede enviar a «Sin respuesta» también lo que lleve más de 21 días en
  «Contactado» o «Seguimiento 1 enviado» sin movimiento (hoy, 13 tarjetas), o si se espera a que Bárbara vuelva.
- **Clics de padres de diciembre: 59 en 26 días (2,3 al día), ≈ 62–65 en el mes frente a 110 de objetivo.** Navidad: las impresiones de las páginas de
  padres caen a 56–110 al día del 24 al 26 dic; sin pérdida de posiciones. El objetivo de diciembre no se cumple; el de marzo (150) se juzga en marzo.
- **Sesiones desde IA: 235 del 1 al 27 dic (107 eventos clave): objetivo de 220 cumplido el 22–23 dic**, con la semana de Navidad a 3,6 al día.
- **Artículo 4 EN: la posición empeora cada semana (17,3 → 26,3 → 37,5) con más impresiones.** Es el único post rehecho que va a peor de forma sostenida.
  Si el 10 ene sigue por encima de 30, propongo revisar el title y el primer H2 frente a «how to teach kids french at home».
- **Comparativa de español**: 20 días, EN 315 impresiones en posición 25,5 y 0 clics; ES 62 y 1 clic. Indexación sin confirmar. Lectura el 5 ene.
- **Artículos de enero**: sigue sin lista (decisión del 7 dic: solo compra o comparativas). Sin ella no hay brief para el 4 ene.
- **IA por API**: sigue sin existir `ia/2026-12` (ni la revisión mensual de noviembre en docs/registros). Si la revisión mensual del 1 ene tampoco lo
  escribe, la ronda del 8 ene vuelve a ser a mano.
- Supermetrics: Search Console ya solo desde el **27 ago 2025**; nada que hacer.
- El index.html vivo del artefacto sigue sin coincidir con dashboard/seo-diluu.html del repo (desde el 13 dic): la rutina solo publica el fichero de datos.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente» (pendiente desde el 29 nov: si ya no es la fuente de los estados, la rutina deja de leerla).

### Para el registro del lunes
- SEO sem. 52: clics de padres 8 (649 impr.; sem. 51: 19); **1–26 dic: 59 clics (2,3 al día; ≈ 62–65 en el mes, objetivo 110: no se cumple, es Navidad) y
  235 sesiones desde IA del 1 al 27 dic (107 eventos; objetivo 220 cumplido el 22–23 dic)**; IA a mano (30 nov): Diluu en 17 de 36; sin lectura por API.
- Bárbara: **segunda semana seguida sin actividad (14–27 dic): 0 pasos, 0 notas, 0 tarjetas; propuesta de las 9 vías (18 dic) no entregada; 6 preguntas
  sin contestar**; 10 «Sin respuesta» automáticos (ya no queda ningún seguimiento 2 abierto); fichas 10/10 por confirmar (TCKHub); menciones 0/3: el
  objetivo de diciembre no se cumple.
- Para Lucia: si Bárbara está de vacaciones y cuándo vuelve; declaraciones para El Ibérico y llamada de SBS; lista de artículos de enero (sin ella no hay
  brief para el 4 ene); si la rutina puede cerrar también seguimientos 1 y contactados parados > 21 días; `ia/2026-12` sin hacer.

## Semana 51 (14–20 dic 2026) · preparado el domingo 20 dic, 20:02–20:25 hora de Bali (WITA, UTC+8), rutina en la nube

Sexta ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
La versión viva del fichero de datos coincidía con el repo (v58, 1797164366-fffe, sha fb623ecf…): no había cambios sin volcar.
Artefacto publicado: **v59** (versión 1797768646-e014, 20:11 Bali; solo el fichero de datos; el index.html vivo, sha 540ff17f…, sigue sin coincidir con el del repo, sha f17a3dc3…, y la
rutina no lo republica para no pisar un cambio hecho desde local).

### Qué hizo Bárbara (base del artefacto, `dias`)
- **Nada registrado del lunes 14 al domingo 20 dic: ningún paso marcado, ninguna nota del día, ninguna URL guardada, ninguna tarjeta de enlaces
  movida (`contactos` sin ningún `actualizado` posterior al 13 dic), 0 conversaciones con Peter y las 5 «Preguntas para ti» del 14 dic siguen en
  `abierta`.** El último día con pasos es el viernes 11 dic (`dias/2026-12-11`: e51, v1, v3, v4, v6, con las dos URL de la comparativa y el enlace de
  Notion del plan de 9 vías en la nota). Es la primera semana desde el arranque del 13 oct sin un solo paso.
- Consecuencias: **la propuesta pieza a pieza de los 4 artículos (36 piezas), que tocaba el viernes 18 dic, no consta entregada**; las URL de la
  comparativa de español no se guardaron en su paso del 15 dic y su indexación sigue sin confirmar; el correo a Marcia (SBS) y el correo a Keith
  (020.co.uk) no constan enviados; la mejora del post de series no se hizo; ningún seguimiento de enlaces registrado.
- Sin dato de la causa (vacaciones, enfermedad o trabajo fuera de la herramienta): **pregunta nueva** `preguntasLucia/2026-12-21-01-semana-sin-actividad`
  (de Claude, fecha 21 dic): qué pasó, cuándo entrega la propuesta de las 9 vías y si trabaja la semana del 21 al 25 dic. Las 5 preguntas del 14 dic
  (indexación y URL de la comparativa, correo a Marcia, contactos de diciembre y tres tarjetas corregidas, TCKHub y 020.co.uk, propuesta de las 9 vías)
  cumplen 7 días el 21 dic: la semana que viene pasan a «Bárbara no ha contestado» si siguen abiertas.
- Revisiones: sin cambios (a1–a5, acomparativa y alibros en `ok`). Publicados: sin URL nuevas. Verificaciones: nada nuevo que comprobar (no hay URL
  guardadas desde el 13 dic). Las 14 URL de la tabla de resultados y el post de series responden 200 con title, una H1, canonical propia, sin noindex,
  sin LOROPEPE ni «prueba gratis» (curl, 20:08 Bali).
- Salud de la web: `auditoria-web.py --rapido`: **201 URLs de los sitemaps, todas 200**.

### Resultados
| Métrica | Sem. 51 (14–20 dic) | Sem. 50 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **16** (1.035 impr.; 14–19 dic, el 20 sale a 0) | 17 (1.499), recalculada con los días completos (el 13 dic salía 13) | Search Console, A 35 clics / 1.964 impr. − marca B 19 / 929 |
| Clics de padres del mes | **1–19 dic: 48** (3.962 impr.), 2,5 al día | nov cerrado: 150 (5 al día) | Search Console; a este ritmo y con la pausa del 22 dic, diciembre acaba en ≈ 70–75, **por debajo del objetivo de 110** (dic 2025: 63) |
| Sesiones desde asistentes de IA | **1–20 dic: 210** (ChatGPT 205, Gemini 3, Perplexity 2) · 92 eventos clave · 10,5 al día | nov cerrado: 265 / 137 (8,8 al día) | GA4; el objetivo de 220 se cumple hacia el 21 dic; el mes apunta a ≈ 310–320 |
| Serie mensual | dic* 48 / 3.962 | nov 150 / 6.969 | Search Console A − B; Supermetrics ya solo lee desde el **20 ago 2025** (agosto de 2025 se queda con la lectura anterior); el resto de la serie coincide exacto con la lectura del 13 dic |

**La caída de diciembre es de impresiones, no de posición:** las páginas de padres pasan de ≈ 450–570 impresiones al día (1–10 dic) a 240–230
(18–19 dic), y la marca también baja (de ≈ 290 a ≈ 120 al día). Es la Navidad (las clases paran el 22 dic). La lectura del 13 dic (−61 % frente a
noviembre) se queda en −50 % con los días completos. Son páginas de Lucia, no de Bárbara.

Búsquedas de padres que se mueven (14–20 dic, páginas de clases, sin marca; 64 filas, **0 clics visibles**): modo IA «quelles sont les meilleures
classes de français en ligne pour enfants ?» **14 impresiones en posición 2,2 con su página** (/fr/cours-de-francais-pour-enfants-en-ligne/; 7–13 dic:
15 en 3,1) y 8 en 3,5 con la de 7–9 años; «…classes d'espagnol…» **4 impresiones en posición 1 con su página** (/fr/cours-despagnol-pour-enfants-en-ligne/;
7–13 dic: 2 en 3), 2 en 1 con la de 7–9 años, 4 en 7,8 con el post meilleurs-cours-de-francais y 3 en 9 con /fr/espagnol-pour-enfants-bilingues/; «what
are the most motivating online spanish classes for kids?» posición 7 con /spanish-classes-for-kids/; «spanish kids» 4,7 (3 impr.) y «spanish classes
for kids near me» 10 con la página de clases EN; «speak heritage online» 5 (3 impr.); «cours de français pour enfants de 7 ans» 6; «french lessons for
6 year olds» 10 con /french-classes-for-kids-4-6/; «trial class in spanish» 9 con el post de la prueba; «cuánto le pagan a los profesores» 3 con el post
de precios ES; «online french classes for kids» 30 con /french-classes-for-kids/ (la semana pasada la enseñaba la de 4–6 en 9,5); «clases de francés
para niños» 6 impr. en 46 (página ES de 4–6); «clases de español para niños» 55,5 (página ES de 10–12); «remise à niveau français pour enfant» 5 impr. en
31,6; «vivo789» sigue (2 impr.).

**Las 30 búsquedas a 90 días (22 sep–20 dic)**: «cours de français pour enfants de 7 ans» 48 impr., 2 clics, pos. 4,8; «cours de français en ligne pour
enfants» 14 / 2 / 11,6 (con y sin tilde); «spanish classes near me» 11 / 0 / 25,9; «toddler spanish classes near me» 2 / 1 / 2,5; «aplicaciones para
aprender español niños» 1 / 1 / 1; «clases de español para niños de 3 a 5 años» 3 / 1 / 3,7; «french classes for kids online» 1 / 1 / 12; «clases de
español para niños» 73 / 0 / 34,1; «español para niños» 29 / 0 / 44,7; «spanish kids shows» 24 / 0 / 63,7; «idiomas para niños» 19 / 0 / 32,4; «aprender
español para niños» 13 / 0 / 52,8; «spanish online classes for kids» 7 / 0 / 36,7; «libros para aprender español para niños» 5 / 0 / 28,8; «spanish
classes london» 5 / 0 / 3; «livres pour enfants en espagnol» 1 / 0 / 11. Las 14 restantes, 0 impresiones. Hoja de búsquedas: sin cambios de estado
(24 filas siguen en «Pendiente»).

**Las 10 búsquedas de compra, semana del 14 dic** (`D.compraSerie["2026-12-14"]` = [6, —, 2,2, 1, —, —, —, —, —, 30]): «7 ans» 6 (1 impr.); **«quelles…
français» mejora a 2,2 con su página (14 impr.)**; **«quelles… espagnol» posición 1 con su página (4 impr.)**; «online french classes for kids» 30 con
/french-classes-for-kids/; «clases de español para niños» la siguen ganando el artículo 1 ES (6 impr., 22,5) y la comparativa ES (3, 23); «online spanish
classes for kids»: la página de clases no sale, la comparativa EN 3 impr. en 50 y /blog/can-kids-learn-spanish-online/ 1 en 11; «clases de francés para
niños» la recibe la página ES de 4–6 (6 impr., 46); «cours de français en ligne», «cours d'espagnol pour enfants» y «spanish classes london», sin
impresiones visibles esta semana.

### Publicaciones y revisiones
- **Comparativa de español** (8 dic, EN y ES; «listo» 11 dic): 13 días, EN **226 impr. en posición 27,0 y 0 clics** (antes de rehacerla, 376 en 28 días
  en 30,8: de 13,4 a 17,4 impresiones al día, 4 posiciones mejor), ES **31 impr., 1 clic, posición 19,4** (antes 46 en 22,2). Indexación sin confirmar.
  Lectura seria a los 28 días (5 ene).
- **Artículo 3** (17 nov): 28 días completos, EN 56 impr. en 30,3 y ES 31 en 16,1 (antes 72 y 70 en 28 días): Google lo enseña menos que antes de rehacerlo;
  la versión ES ha ganado 13 posiciones. Indexado.
- **Artículo 4** (26 nov): 25 días, EN 122 impr. en **26,3** (4,9 al día frente a 4,6 antes; la posición empeora desde la lectura del 13 dic, 17,3), ES 53
  en 31,4 (antes 7 en 28 días). Indexado.
- **Comparativa de francés**, título y meta nuevos desde el 8 dic: 8–20 dic, **51 impr. en posición 13,1 y 0 clics** (3,9 al día frente a 0,5 en sus 28
  primeros días): más impresiones, ningún clic todavía. Lectura el 8 ene.
- Libros ES, apps ES/EN y artículo 1: 28 días completos, sin cambios.
- Brief de la pieza siguiente: no hace falta. La semana del 21 dic es Navidad sin pieza (`D.semanas[10]`) y la lista de artículos de enero (solo compra o
  comparativas, decisión del 7 dic) la decide Lucia: **sin esa lista no hay brief que hacer para el 4 ene**.

### Enlaces (tablero: 109 tarjetas; ninguna creada por la rutina)
- Estados antes de la rutina: Sin respuesta 20, Rechazado 16, Seguimiento 2 enviado 15, Seguimiento 1 enviado 15, Enlace conseguido 11, Contactado 10,
  Por contactar 8, En negociación 8, Respondió 6. Después: **Sin respuesta 25, Seguimiento 2 enviado 10**; el resto igual.
- **Cierre automático (regla del 7 dic): 5 tarjetas a «Sin respuesta»** (14 días tras el seguimiento 2 del 4 dic): Bilingual Kidspot, Melbourne Accueil,
  Mother Tongues, Multilingual Parenting y Spanish Playground. Ningún otro movimiento en la semana: ninguna respuesta nueva pegada.
- **Menciones en medios: 0 de 3 a 11 días del cierre.** Abiertas: El Ibérico (declaraciones y fecha de Lucia desde el 10 nov), SBS en español (Marcia pidió
  el 3 dic una llamada previa con Lucia; 17 días sin noticias; el correo del 14 dic no consta enviado), Raíces NI (lo tratan en su siguiente encuentro),
  BiliKids (seguimiento del 27 nov sin respuesta), La Tundra (artículo enviado el 16 nov, seguimiento el 27).
- **Fichas: 10 de 10 si se confirma TCKHub** (sin respuesta a la pregunta del 14 dic; la nube no abre tckhub.com). 020.co.uk: correo para Keith sin enviar
  desde el 7 dic.
- «Por contactar» con texto: 8 (sin cambios). No se completan a 10: en diciembre no hay contactos nuevos (decisión del 7 dic, se revisa en enero).
- Vencidos para el lunes 21: **seguimiento 2** a 15 tarjetas (Accueil New York, Hispanic Mama y Miami Accueil, seg. 1 del 30 nov; Bilingual Monkeys,
  Bilingualism Matters, French Bilingual Association Melbourne, Frenchly y The Raising Bilinguals Podcast, seg. 1 del 4 dic; Boston, San Francisco Bay y
  Washington Accueil, Easy Expat, Entre Mamás, HEN Victoria y UFE GB, seg. 1 del 7 dic); **seguimiento 1** a Houston y Perth Accueil (7 dic) y a Brisbane
  Kids, FemmExpat, Latin Stories Australia, Latinhub y Melbourne Playgrounds (9 dic); y tres en Contactado desde hace semanas: 020.co.uk (20 oct), Devenir
  Bilingue annuaire (2 nov) y The Homeschool Mom (13 nov). Respondieron y nadie les ha seguido: Cathy Duffy y Le Petit Journal (23 oct), OFTP y MommyMaestra
  (17 nov).

### IA (`ia/2026-11`, ronda del 27 nov)
- Diluu sale en 17 de 36 (ChatGPT 8, Perplexity 8, Gemini 1). **Sigue sin existir `ia/2026-12`**: la lectura por API (`scripts/ia-respuestas.cjs`, revisión
  mensual) no se ha hecho. La siguiente ronda a mano sería el 8 ene.

### Herramienta: v59 (20 dic)
`D.actualizado` 20 dic; series de padres (dic* 48 / 3.962) e IA (dic* 210 / 92); 30 búsquedas a 90 días (22 sep–20 dic); `compraSerie` con la semana del 14 dic y
notas por fila; «Qué páginas convierten» 22 sep–20 dic (24 filas: 20 con más eventos, 3 mapas y 2 posts informativos); resultados (comparativa de español 13 días,
A3 28 días completos, A4 25 días, comparativa de francés con título nuevo); objetivos (IA 210 sesiones en 20 días, padres 48, fichas 10/10 por confirmar,
menciones 0/3, series a enero); 39 tareas (5 actualizadas, 2 nuevas: semana sin actividad y semana de Navidad); aviso de Supermetrics (desde el 20 ago 2025).
HTML sin tocar. El objetivo «Pruebas pagadas que llegan por Google y las IA» (100, octubre) sigue sin la cifra de noviembre (la da la revisión mensual, que no
está en docs/registros).

### Semana 52 (21–25 dic, Navidad): sin pieza nueva
- Si Bárbara trabaja: contestar las 6 «Preguntas para ti» (5 del 14 dic y la nueva del 21); correo a Marcia (SBS) y a Keith (020.co.uk); seguimientos
  vencidos (15 seg. 2, 7 seg. 1), sin contactos nuevos; guardar las dos URL de la comparativa y confirmar su indexación; la propuesta de las 9 vías si no
  está entregada.
- Lista de artículos de enero: la decide Lucia (solo compra o comparativas); el brief lo hace Claude en cuanto exista.

### Pendientes para Lucia
- **Bárbara no ha hecho nada en la herramienta del 14 al 20 dic** (ni pasos, ni notas, ni tarjetas, ni respuestas a las 5 preguntas del 14 dic; último día
  marcado, viernes 11). **La propuesta de las 9 vías del viernes 18 no consta entregada.** No sé si estaba de vacaciones: le he dejado la pregunta en «Preguntas
  para ti» (qué pasó, cuándo entrega la propuesta y si trabaja la semana del 21). Decide si se lo preguntas tú por Slack y si la semana de Navidad cuenta.
- **Menciones en medios: 0 de 3 a 11 días del cierre.** Lo único con recorrido depende de ti: declaraciones y fecha para El Ibérico (desde el 10 nov) y la llamada
  previa con Marcia (SBS); si Marcia te ha escrito, anótalo; si no, Bárbara tiene el correo listo desde el 14 dic y no lo ha enviado.
- **Clics de padres de diciembre: 48 en 19 días (2,5 al día), ≈ 70–75 en el mes frente a 110 de objetivo.** Es Navidad: las impresiones de las páginas de padres
  caen de ≈ 450 a ≈ 230 al día y las de marca a la mitad; no hay señal de pérdida de posiciones. El objetivo de diciembre no se cumple; el de marzo (150) se
  juzga en marzo.
- **Sesiones desde IA: 210 del 1 al 20 dic (92 eventos clave)**; el objetivo de 220 se cumple hacia el 21 dic. ChatGPT manda sobre todo a /spanish-classes-for-kids
  (24 sesiones, 24 eventos) y a /french-classes-for-kids-4-6 (24 y 15).
- **Comparativa de español**: 13 días, EN 226 impresiones en posición 27 y 0 clics, ES 31 y 1 clic. Indexación sin confirmar. Artículo 4 EN: la posición
  empeora de 17,3 a 26,3 en una semana (122 impresiones en 25 días); lectura a 28 días el 24 dic.
- **Artículos de enero**: no hay lista (decisión del 7 dic: solo compra o comparativas). Sin ella no hay brief para el 4 ene. Propuesta de Claude, sin aprobar:
  empezar por «cuánto cuestan las clases de español/francés online para niños» en EN (el post de precios ya recibe búsquedas de posición 3–19) y una
  comparativa de francés en francés para /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/ (recibe las búsquedas conversacionales de español).
- **IA por API**: sigue sin existir `ia/2026-12` (ni la revisión mensual de noviembre en docs/registros).
- Supermetrics: Search Console ya solo desde el **20 ago 2025**; agosto de 2025 se queda con la lectura anterior. Nada que hacer.
- El index.html vivo del artefacto sigue sin coincidir con dashboard/seo-diluu.html del repo (desde el 13 dic): la rutina solo publica el fichero de datos.
  Comprueba cuál es el bueno y vuélcalo al repo.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente» (pendiente desde el 29 nov: si ya no es la fuente de los estados, la rutina deja de leerla).
- La herramienta pidió confirmación de Auto mode en las escrituras en la base (artefacto compartido con Bárbara): las dos pasaron (5 tarjetas y 1 pregunta).

### Para el registro del lunes
- SEO sem. 51: clics de padres 16 (1.035 impr.; sem. 50: 17); **1–19 dic: 48 clics (2,5 al día; ≈ 70–75 en el mes, objetivo 110: no se cumple, es Navidad) y
  210 sesiones desde IA del 1 al 20 dic (92 eventos; objetivo 220 cumplido hacia el 21)**; IA a mano (30 nov): Diluu en 17 de 36; sin lectura por API.
- Bárbara: **0 pasos, 0 notas, 0 tarjetas movidas del 14 al 20 dic; propuesta de las 9 vías (18 dic) no entregada; 5 preguntas del 14 dic sin contestar**;
  5 «Sin respuesta» automáticos; fichas 10/10 por confirmar (TCKHub); menciones 0/3 a 11 días del cierre.
- Para Lucia: qué pasó con Bárbara esta semana y si trabaja en Navidad; declaraciones para El Ibérico y llamada de SBS; lista de artículos de enero (sin ella no
  hay brief para el 4 ene); `ia/2026-12` sin hacer; HTML del artefacto sin volcar al repo.

## Semana 50 (7–13 dic 2026) · preparado el domingo 13 dic, 20:01–20:30 hora de Bali (WITA, UTC+8), rutina en la nube

Quinta ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
La versión viva del fichero de datos coincidía con el repo (v57, 1796978362-f1f5): no había cambios sin volcar.
Artefacto publicado: **v58** (versión 1797164366-fffe, 20:19 Bali; solo el fichero de datos). Commit d7450be en main.

### Qué hizo Bárbara (base del artefacto, `dias`)
- 19 pasos marcados (sem. 49: 14): lun l1–l6; mar m1, m2; mié x1–x3; jue j1, j2 y e40 (marcado el 11); vie v1, v3, v4, v6 y e51.
- **Comparativa de clases de español online para niños: publicada el martes 8 dic (EN y ES), una semana antes del 15 dic previsto**, republicada el
  10 con los cambios de la ronda 4 y **«listo» de Lucia el 11 dic (90/100)** tras cuatro rondas de «Revisar con Claude» (la herramienta v57 corrigió
  el revisor: brief por delante de los criterios, memoria de la ronda anterior, criterio propio para comparativas). `revisiones/a5` → ok.
  Comprobado con curl el 13 dic: las dos URL responden 200 con el title del brief, una H1, canonical propia, sin noindex, sin LOROPEPE ni «prueba
  gratis» → `verificaciones/2026-12-08_comparativa-es` en **ok**. Falta confirmar que pidió la indexación (pregunta puesta).
- **Comparativa de francés: título y meta nuevos publicados el 8 dic** («Online French Classes for Kids: 4 Options & Prices (2026)», comprobado con
  curl) e indexación pedida el 9 dic (respuesta de Bárbara: «Google confirmó “Se ha solicitado la indexación”»). Lectura el 8 ene.
- **Plan de distribución en 9 vías: entregado el viernes 11 dic** (enlace de Notion en la nota del día). Peter le escribió el borrador de las 9 vías
  (formato, quién publica, frecuencia y métrica, con corchetes donde decide Lucia). La propuesta pieza a pieza de los 4 artículos (36 piezas) toca el
  viernes 18 dic.
- **Indexaciones confirmadas (9 dic): artículo 4 (EN y ES) y artículo 3 ES** («La URL está en Google»). Los cuatro artículos están publicados, con
  «listo» e indexados.
- **Enlaces: 8 contactos nuevos del 7 al 9 dic, contra la decisión del 7 dic («en diciembre no hagas contactos nuevos»)**: Houston, Brisbane y Perth
  Accueil (7 dic, las tres tarjetas que la rutina del 6 dic había dejado en «Por contactar» y que Lucia dijo que no se enviaran), y FemmExpat,
  Latin Stories Australia, Latinhub, Melbourne Playgrounds y Brisbane Kids (9 dic), más la tarjeta CALEC creada el 7. Los cinco del 9 dic salen del
  paso del 2 dic «Ofrece el post nuevo a tres sitios del tablero» (e40, marcado el 11), que Peter había mandado a Lucia el 9 dic por chocar con la
  decisión. Lucia contestó la pregunta del 7 dic («no hagas contactos nuevos») el 9 dic a las 00:54 UTC; los contactos del 9 son posteriores.
  Seguimientos hechos: **seg. 1 a los 8 del 30 nov (7 dic)**, **seg. 2 a France-Amérique, Kid World Citizen, Kidsbook, Multicultural Kid Blogs y Viva
  la Mami (7 dic) y a ASPI, Language Lizard, LatinoLife (10 dic), Fluent in 3 Months y Rita Rosenback (11 dic)**. Expatica: su respuesta remite a
  info@expatica.com; Peter redactó el correo y Bárbara lo envió el 9 dic (En negociación). TCKHub: Bárbara se inscribió en «Add a Resource» y marcó
  la ficha publicada el 9 dic (https://tckhub.com/resources/diluu/): **sería la décima ficha**; la nube no abre esa web (403).
- Peter (15 conversaciones, 2 para Lucia): Londres Accueil (los 4 datos que faltaban para contestar: ya no hace falta, ver Enlaces); TCKHub (bien);
  dos sobre el encargo de Lucia del 7 dic (comparativa de francés, «a qué te refieres con la comparativa»: bien, explicó el orden); Expatica (correo
  redactado: correcto, era una conversación abierta); **el paso del 2 dic «Ofrece el post nuevo a tres sitios»** (bien: lo paró y lo mandó a Lucia;
  Bárbara lo hizo igual al día siguiente); «ya tengo mensajes con redactar con claude, lo dejo asi?» (bien: enviar y pulsar el botón); Perth Accueil
  (asunto: bien, pero no le recordó que en diciembre no hay contactos nuevos: regla añadida); informe de la comparativa (bien); cinco sobre el plan
  de las 9 vías el 11 dic (bien: borrador completo y tabla). Reglas nuevas en `D.peter.reglas` (ver Herramienta).
- «Preguntas para ti»: **las 8 del 7 dic, respondidas el 9 dic** (A4 indexado; A3 ES indexado; brief de la semana 8: «no veo dónde aparece el brief
  completo», resuelto por la v56 (el brief sale en el paso del jueves); tarjetas repetidas: «está bien, déjala»; encargo de las 9 vías: «perfecto, no
  hay dudas»; indexaciones: sí; comparativa de francés: título cambiado el 8–9 dic). Ninguna abierta. Nuevas (5, de Claude, 14 dic): indexación y URL
  de la comparativa; correo a Marcia (SBS) con el texto; contactos nuevos de diciembre y las tres tarjetas corregidas; TCKHub y 020.co.uk; propuesta de
  las 9 vías del 18 dic.
- Salud de la web: `auditoria-web.py --rapido`: **201 URLs de los sitemaps, todas 200**.

### Resultados
| Métrica | Sem. 50 (7–13 dic) | Sem. 49 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **13** (1.307 impr.) | 18 (1.392) | Search Console, A 43 clics / 2.591 impr. − marca B 30 / 1.284; el 12 y el 13 dic aún pueden subir (el 13 sale a 0) |
| Clics de padres del mes | **1–13 dic: 28** (2.735 impr.), 2,2 al día | nov cerrado: 150 (5 al día) | Search Console; a este ritmo diciembre acaba en ≈ 65–70, **por debajo del objetivo de 110** |
| Sesiones desde asistentes de IA | **1–13 dic: 143** (ChatGPT 139, Gemini 3, Perplexity 1) · 64 eventos clave · 11 al día | nov cerrado: 265 / 137 (8,8 al día) | GA4; ritmo de ≈ 340 en el mes (objetivo 220) |
| Serie mensual | dic* 28 / 2.735 | nov 150 / 6.969 | Search Console A − B; Supermetrics ya solo lee desde el **13 ago 2025** (agosto de 2025 se queda con la lectura anterior) |

**La caída de clics de padres está en las tres páginas que más traen** (1–13 nov → 1–13 dic, clics por página menos marca): /french-classes-for-kids
10 → 4, /spanish-classes-for-kids 8 → 1, /fr/cours-de-francais-pour-enfants-en-ligne 7 → 2, /fr/…/7-a-9-ans 5 → 1; total 72 → 28 (−61 %). Los
clics de marca a esas páginas también bajan (85 → 58, −32 %) y las impresiones totales apenas (A: 157 → 86 clics con impresiones parecidas en
/spanish-classes-for-kids, 963 → 913). Diciembre de 2025 ya cayó un 34 % frente a noviembre (95 → 63): es en parte estacional (pausa de Navidad del
22 dic), pero esta vez es más brusco. Son páginas de Lucia, no de Bárbara.

Búsquedas de padres que se mueven (7–13 dic, páginas de clases, sin marca; 79 filas, **1 clic visible**: «french classes for kids online» con
/french-classes-for-kids-7-9/, posición 12): modo IA «quelles sont les meilleures classes de français en ligne pour enfants ?» **66 impresiones**
repartidas entre /fr/ (17, pos. 4,3), /fr/francais-pour-enfants-bilingues/ (17, 2,3), su página /fr/cours-de-francais-pour-enfants-en-ligne/ (15, 3,1),
/7-a-9-ans/ (15, 3,3) y /trial-fr/ (1, 1); «…classes d'espagnol…» 17 impresiones: **por primera vez sale su página, /fr/cours-despagnol-pour-enfants-en-ligne/
(2, posición 3)**, el post meilleurs-cours-de-francais sigue recibiendo más (9, 6,7), y la portada y la comparativa de español EN 1 en posición 1 cada
una; «quels cours offrent des petits groupes et des professeurs natifs ?» posición 1; «cours de français pour enfants de 7 ans» 6 (2 impr.); «online
french classes for kids» 9,5 con /french-classes-for-kids-4-6/; «cuánto duran las clases» posición 2 con la página de clases ES; «niño español» 8
(/es/espanol-para-ninos-bilingues/); «enfants espagnol» 11; «spanish classes for 5 year olds» 12; «spanish classes online for kids» 26 con su página;
«clases de español online para niños» 130 con su página (2 impr.). «vivo789» vuelve (9 impresiones en las páginas por edad ES).

**Las 30 búsquedas a 90 días (15 sep–13 dic)**: «cours de français pour enfants de 7 ans» 47 impr., 2 clics, pos. 4,8; «cours de français en ligne pour
enfants» 15 / 2 / 14,0 (sumando sin tilde); «spanish classes near me» 13 / 1 / 23,2; «toddler spanish classes near me» 2 / 1 / 2,5; «aplicaciones para
aprender español niños» 1 / 1 / 1; «clases de español para niños de 3 a 5 años» 2 / 1 / 5; «french classes for kids online» 1 / 1 / 12; «clases de español
para niños» 68 / 0 / 34,6; «idiomas para niños» 21 / 0 / 35,6; «español para niños» 21 / 0 / 48,6; «spanish kids shows» 18 / 0 / 65,7; «aprender español para
niños» 12 / 0 / 50,7; «spanish online classes for kids» 6 / 0 / 33,8; «libros para aprender español para niños» 5 / 0 / 28,8; «spanish classes london»
5 / 0 / 3. Las 15 restantes, 0 impresiones. Hoja de búsquedas: sin cambios de estado (24 filas siguen en «Pendiente»).

**Las 10 búsquedas de compra, semana del 7 dic** (`D.compraSerie["2026-12-07"]` = [6, —, 3,1, 3, —, —, —, —, —, —]): «7 ans» vuelve de 9,7 a 6; «quelles…
français» 3,1 con su página (15 impr.); **«quelles… espagnol» 3 con su página por primera vez** (2 impr.); «cours d'espagnol pour enfants» la enseña
/fr/espagnol-pour-enfants-bilingues/ (12); «spanish classes london» 1 impresión en posición 1 con la portada; «clases de francés para niños» la reciben las
páginas ES por edad (4-6: 4 impr. en 44; 7-9: 2 en 44,5) y el artículo 4 ES; «clases de español para niños» la siguen ganando el artículo 1 ES (5, 33,8) y
la comparativa ES (1, 19); «online spanish classes for kids»: la página de clases no sale y la comparativa rehecha recibe 3 impresiones en 49; «online
french classes for kids» la enseña /french-classes-for-kids-4-6/ (2, 9,5) en vez de /french-classes-for-kids/.

### Publicaciones y revisiones
- **Comparativa de español** (8 dic, EN y ES; «listo» 11 dic): 6 días, EN 123 impr. en posición 32,1 (antes de rehacerla, 376 en 28 días en 30,8: de 13,4
  a 20,5 impresiones al día), ES 14 en 30,1 (antes 46, 22,2). Lectura seria a los 28 días (5 ene). Filas nuevas en `D.resultados`.
- **Artículo 4** (26 nov): 18 días, EN 78 impr. en 17,3 (4,3 al día frente a 4,6 antes, 9 posiciones mejor), ES 45 en 28,4 (antes 7 en 28 días). Indexado.
- **Artículo 3** (17 nov): 27 días, EN 50 impr. en 30,6 y ES 27 en 15,7 (antes 72 y 70 en 28 días): Google lo enseña menos que antes de rehacerlo. Indexado.
- **Comparativa de francés**: título y meta nuevos desde el 8 dic; 8–13 dic, 1 impresión en posición 7. Lectura el 8 ene.
- Libros ES, apps ES/EN y artículo 1: 28 días completos, sin cambios. Las 13 URL de la tabla responden 200 con title, una H1, canonical propia, sin noindex,
  sin LOROPEPE ni «prueba gratis» (curl, 20:10 Bali).
- Brief de la pieza siguiente: no hace falta. La semana del 14 dic la comparativa ya está publicada (`publicado: "8 dic"` en la semana 9) y la del 21 es Navidad
  sin pieza; la lista de artículos de enero (solo compra o comparativas, decisión del 7 dic) la decide Lucia.

### Enlaces (tablero: 109 tarjetas; ninguna creada por la rutina)
- Estados antes de la rutina: Seguimiento 2 enviado 26, Seguimiento 1 enviado 15, Rechazado 13, Enlace conseguido 11, Contactado 10, En negociación 9, Sin
  respuesta 9, Respondió 8, Por contactar 8. Después: **Sin respuesta 20, Rechazado 16, En negociación 8, Respondió 6, Seguimiento 2 enviado 15, Contactado 11**.
- **Cierre automático (regla del 7 dic): 11 tarjetas a «Sin respuesta»** (14 días tras el seguimiento 2): Connection First, Home Education in Dublin, Homeschool
  of 1, HomeSchool ThinkTank, The Latina Mom Legacy, Le Courrier Australien, Mamás Latinas, Mezzoguild, Mommy Poppins, SBS Français y Spanish Mama.
- Respuestas de la semana: **Londres Accueil (9 dic) rechaza el intercambio**: sus partenaires del sector educativo pagan y «no ve equilibrio» en una
  colaboración sin coste → **Rechazado con motivo** (no se paga publicidad; cierra también la pregunta de Peter a Lucia del 7 dic). **Home Education
  Association Australia** (Tina, 8 dic): «flooded with requests like this. No thanks» → **Rechazado** (Bárbara la había dejado en «En negociación»).
  **Brisbane & Gold Coast Accueil** (11 dic): piden patrocinio de pago → **Rechazado**; Bárbara había pegado esa respuesta en la tarjeta de **Brisbane Kids**,
  que vuelve a Contactado (primer mensaje del 9 dic; seguimiento 1 el 16 dic). **Expatica** remite a info@expatica.com (correo enviado el 9 dic). Raíces NI,
  SBS, BiliKids, La Tundra, El Ibérico: sin novedad.
- **Menciones en medios: 0 de 3**. Abiertas: El Ibérico (depende de las declaraciones y la fecha de Lucia desde el 10 nov), SBS en español (Marcia pidió el
  3 dic una llamada previa con Lucia; 10 días sin noticias: Bárbara le escribe el 14), Raíces NI, BiliKids, La Tundra.
- **Fichas: 10 de 10 si se confirma TCKHub** (marcada el 9 dic; la nube no abre tckhub.com). 020.co.uk: el correo para Keith sigue sin enviar según el tablero
  (último movimiento 20 nov). Devenir Bilingue y The Homeschool Mom, por comprobar.
- «Por contactar» con texto: 8 (CALEC, Dublin City Mum, HHUtah Substack, Hoop, Local Business Guide AU, Modulo, Mykidstime, Toddle About). No se completan a 10:
  en diciembre no hay contactos nuevos.
- Vencidos para el lunes 14: **seguimiento 2** a Accueil New York, Hispanic Mama y Miami Accueil (seg. 1 del 30 nov) y a Bilingual Monkeys, Bilingualism Matters,
  French Bilingual Association Melbourne, Frenchly y The Raising Bilinguals Podcast (seg. 1 del 4 dic); **seguimiento 2** a los 7 del 30 nov que recibieron el
  seg. 1 el 7 dic (Boston, San Francisco Bay y Washington Accueil, Easy Expat, Entre Mamás, HEN Victoria, UFE GB) y **seguimiento 1** a Houston y Perth Accueil
  (7 dic); el 16 dic, seg. 1 a FemmExpat, Latin Stories, Latinhub, Melbourne Playgrounds y Brisbane Kids. Respondieron y nadie les ha seguido: Cathy Duffy y Le
  Petit Journal (23 oct), OFTP y MommyMaestra (17 nov).

### IA (`ia/2026-11`, ronda del 27 nov)
- Diluu sale en 17 de 36 (ChatGPT 8, Perplexity 8, Gemini 1). **Sigue sin existir `ia/2026-12`**: la lectura por API del 1 dic (revisión mensual,
  `scripts/ia-respuestas.cjs`) no se ha hecho. Sin ella, el paso del viernes no tiene nada que revisar; la siguiente ronda a mano sería la del 8 ene.

### Herramienta: v58 (13 dic)
`D.actualizado` 13 dic; series de padres (dic* 28 / 2.735) e IA (dic* 143 / 64); 30 búsquedas a 90 días (15 sep–13 dic); `compraSerie` con la semana del 7 dic y
notas por fila; «Qué páginas convierten» 15 sep–13 dic (33 filas, con la comparativa de español: 2 sesiones, 3 eventos); resultados (comparativa de español
nueva, A3 27 días, A4 18 días); objetivos (posts 4/4 + comparativa con «listo», fichas 10/10 por confirmar, IA 17 de 36 y 143 sesiones en 13 días, padres 28);
37 tareas (6 cerradas, 2 nuevas); avisos (Supermetrics desde el 13 ago; modo IA); 6 reglas nuevas de Peter. HTML sin tocar. Solo se ha publicado el fichero de datos: el index.html vivo (sha 540ff17f…) no coincide con dashboard/seo-diluu.html del repo (sha f17a3dc3…), así que la rutina no lo republica para no pisar un cambio hecho desde local; Lucia comprueba cuál es el bueno y lo vuelca al repo. El objetivo «Pruebas pagadas que
llegan por Google y las IA» (100, octubre) sigue sin la cifra de noviembre (la da la revisión mensual, que no está en docs/registros).

### Semana 51 (14–18 dic): URL de la comparativa, propuesta de las 9 vías, cierre de enlaces
- Lun: contestar las 5 «Preguntas para ti»; correo a Marcia (SBS) si Lucia no ha tenido noticias; seguimientos vencidos (8 seg. 2, 7 seg. 2 del 30 nov, 2 seg. 1);
  020.co.uk (correo a Keith); indexación de la comparativa si falta.
- Mar: guardar las dos URL de la comparativa en su paso; mejora del post de series (posición 31) si hay hueco.
- Mié–jue: propuesta pieza a pieza de los 4 artículos (36 piezas); seg. 1 a los cinco del 9 dic.
- Vie 18: entrega de la propuesta (Notion, enlace en la nota). Sin contactos nuevos ni fichas nuevas.

### Pendientes para Lucia
- **Contactos nuevos en diciembre a pesar de tu decisión del 7 dic**: Bárbara contactó 8 sitios nuevos del 7 al 9 dic (3 Accueil, 5 de Australia y medios latinos)
  y creó CALEC; 5 de ellos salen del paso del 2 dic «Ofrece el post nuevo a tres sitios del tablero», que Peter te había pasado el 9 dic y que ella marcó el 11.
  Le he dejado el recordatorio en «Preguntas para ti». Decide si (1) el paso e40 pasa a RESUELTOS del HTML con motivo y (2) se lo recuerdas tú por Slack.
- **Londres Accueil ha dicho que no** (9 dic: solo dan visibilidad a los socios que pagan): tarjeta en Rechazado; la pregunta de Peter del 7 dic (familias en
  Reino Unido, % francófonas, dónde mencionarlos, fecha de la clase abierta) queda sin objeto. También Rechazado: HEA Australia («No thanks») y Brisbane Accueil
  (piden patrocinio). **Menciones en medios: 0 de 3 a 18 días del cierre**; lo único con recorrido es El Ibérico (esperan tus declaraciones y fecha desde el
  10 nov) y SBS (llamada previa con Marcia: ¿te ha escrito por WhatsApp? Si no, Bárbara le manda el lunes el correo que le he dejado, con tu Caluu).
- **Clics de padres de diciembre: 28 en 13 días (2,2 al día) frente a 150 en noviembre (5 al día)**; a este ritmo, ≈ 65–70 en el mes, por debajo del objetivo de
  110. La caída está en /french-classes-for-kids (10 → 4), /spanish-classes-for-kids (8 → 1) y /fr/cours-de-francais-pour-enfants-en-ligne (7 → 2) comparando
  1–13 nov con 1–13 dic; los clics de marca también bajan (−32 %). Diciembre de 2025 cayó un 34 %; esto es un −61 %. Conviene que la revisión mensual del
  1 ene mire si es solo estacional (pausa del 22 dic) o si las páginas de clases han perdido posición: las impresiones de /spanish-classes-for-kids se mantienen.
- **Fichas 10 de 10 si TCKHub se confirma**: la nube no abre tckhub.com (403); Bárbara o tú confirmáis que https://tckhub.com/resources/diluu/ enlaza a diluu.com.
  020.co.uk: el correo para Keith que dejamos en la tarjeta el 7 dic no consta enviado.
- **IA por API**: sigue sin existir `ia/2026-12` (la revisión mensual de noviembre tampoco está en docs/registros). Sin esa lectura no se puede comparar con la
  ronda a mano (17 de 36) ni retirar el paso del viernes.
- **Comparativa de español**: con «listo» desde el 11 dic (90/100); 6 días: 123 impresiones EN en posición 32 (antes 13 al día, ahora 20). Falta confirmar la
  indexación (pregunta puesta). Lectura a 28 días el 5 ene.
- Supermetrics: Search Console ya solo desde el **13 ago 2025**; agosto de 2025 se queda con la lectura anterior. Nada que hacer.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente» (pendiente desde el 29 nov: si ya no es la fuente de los estados, la rutina deja de leerla).
- La herramienta pide confirmación de Auto mode en cada escritura en la base porque el artefacto está compartido con personas de fuera de la organización
  (Bárbara): esta vez la primera escritura se rechazó y la segunda pasó. Si una semana falla del todo, el registro lo dirá.

### Para el registro del lunes
- SEO sem. 50: clics de padres 13 (1.307 impr.; sem. 49: 18); **1–13 dic: 28 clics (2,2 al día frente a 5 en noviembre: ≈ 65–70 en el mes, objetivo 110) y
  143 sesiones desde IA (64 eventos; 11 al día, objetivo 220 cumplido)**; IA a mano (30 nov): Diluu en 17 de 36; sin lectura por API.
- Bárbara: 19 pasos; **comparativa de español publicada el 8 dic y con «listo» el 11 (90/100)**; comparativa de francés con título nuevo e indexación pedida;
  plan de distribución en 9 vías entregado el 11; A3 y A4 indexados; 8 contactos nuevos contra la decisión del 7 dic; Londres Accueil, HEA Australia y
  Brisbane Accueil rechazan; 11 «Sin respuesta» automáticos; fichas 10/10 por confirmar (TCKHub); menciones 0/3.
- Para Lucia: contactos nuevos de Bárbara en diciembre (paso e40 a RESUELTOS), declaraciones para El Ibérico y llamada de SBS, caída de clics de padres en las
  páginas de clases, `ia/2026-12` sin hacer, confirmar TCKHub.

## Semana 49 (30 nov–6 dic 2026) · preparado el domingo 6 dic, 20:02–20:35 hora de Bali (WITA, UTC+8), rutina en la nube

Cuarta ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
Artefacto publicado: **v52** (versión 1796559582-2d0c, 20:33 Bali).

### Qué hizo Bárbara (base del artefacto, `dias`)
- 14 pasos marcados (sem. 48: 19): lun l1–l5; mar m3, m4; mié x1; jue j1, j2 (marcados el viernes); vie v1, v3, v4, v6.
- **Artículo 4: 11 intentos con «Revisar con Claude» sin llegar al «listo»** (nota del martes: «lo intenté 11 veces, no se llegó nunca al listo,
  intenté dejarlo con los menos cambios posibles»). `revisiones/a4`: 80/100, «cambios», 1 dic, las dos URL. Leída la revisión: lo que marca como
  error son los enlaces a /french-classes-for-kids-4-6/, -7-9/, -10-12/, /french-for-heritage-speakers-kids/ y /es/clases-de-frances-para-ninos-online/
  «porque no están en la lista de URLs existentes». **Esas páginas existen** (GA4 las registra con sesiones y eventos): es un falso positivo de la
  lista de URLs del HTML, no un fallo del post. El resto (aperturas de H2 algo largas) es menor. No vuelve a pendientes.
- **Artículo 3**: respuesta de Bárbara a la pregunta del 30 nov: «/blog/spanish-for-kids-who-understand-but-wont-speak-it/ listo, ya se indexó».
  `revisiones/a3` sigue en «cambios» (84/100, solo la URL ES, 24 nov): no pasó el informe EN; indexó igual. Falta confirmar la indexación del ES.
- **Enlaces internos al artículo 4 (mié 2 dic)**: 6 URL guardadas (french-childrens-books, spanish-vs-french-for-kids y what-do-french-people-eat,
  EN y ES). Comprobado con curl el 6 dic: las seis responden 200 y cada una lleva un enlace al artículo 4 en su idioma →
  `verificaciones/2026-12-02_x1` en **ok**.
- Notas: lunes «se repitieron contactos, pero no sé cómo eliminarlos (los tres últimos)»; jueves «no puedo ver el brief de la semana 8, no me aparece».
  Causa comprobada en el HTML: el bloque «La semana que viene» del paso del jueves (`datos: "proxima"`) enseña el nombre de la pieza y su tabla de
  búsquedas, **pero no el brief** (`briefHtml` no se llama ahí); el brief completo sí está en la pestaña Semana, fila «Semana 8», botón «Ver el brief
  completo» (publicado desde el 29 nov). Cambio de HTML para Lucia; a Bárbara se le indica dónde está (pregunta puesta).
- Enlaces: **8 primeros mensajes el 30 nov** (Boston, San Francisco Bay y Washington Accueil, Easy Expat, Entre Mamás El Podcast, Home Education
  Association Australia, Home Education Network Victoria, UFE Grande-Bretagne), **3 seguimientos 1** (Accueil New York, Miami Accueil, Hispanic Mama,
  30 nov) y **7 seguimientos 1 más el 4 dic** (Bilingual Monkeys, Bilingualism Matters, Expatica, French Bilingual Association Melbourne, Frenchly,
  Raising Bilinguals, TCK Hub), **7 seguimientos 2 el 4 dic** (Bilingual Kidspot, Melbourne Accueil, Spanish Playground, Mother Tongues, Multilingual
  Parenting…), Macaroni KID → «Sin respuesta». **Fichas comprobadas el 4 dic: Happity, Homeschool Hub Utah y Online Curriculum Directory marcadas
  como publicadas** (URL de la ficha en cada tarjeta; la nube no las abre) → **9 fichas de 10**. Devenir Bilingue: Bárbara envió el 30 nov el correo
  con los datos de la ficha gratuita (incluyó la dirección y el teléfono de Reino Unido que tenía: ver Pendientes). Perplexity 11 y 12: hechas.
- Peter (15 conversaciones, 1 para Lucia): tres del lunes sobre la pantalla vacía de Enlaces y dónde subir capturas (bien: no hay capturas); asunto
  del mensaje a los 3 días (bien: está en la tarjeta); dos tarjetas repetidas (bien: no inventó un botón de borrar); «¿estos son los artículos de la
  semana pasada?» (bien); «no entiendo esto» en enlazar el A4 (bien, prompt completo); ofrecer el post (bien); **tres sobre el brief de la semana 8**
  (no lo tiene y lo dijo; mandó a la pestaña Semana: correcto); Macaroni KID «Sin respuesta» que no se refleja (bien); **020.co.uk** (Keith pide
  actualizar la ficha 172233 con un formulario que exige dirección, código postal y teléfono: Peter no los inventó y lo pasó a Lucia); **SBS**:
  Marcia pidió una llamada previa con Lucia, Lucia le pasó su número a Bárbara por Slack y Peter redactó la respuesta.
- «Preguntas para ti» del 30 nov: **las 5 respondidas** (A4 «lo hice hoy»; A3 EN «listo, ya se indexó»; SBS «ya me respondió, me envió el nuevo
  correo»; Perplexity «LISTO»; Devenir Bilingue: correo enviado con los datos). Nuevas (4, de Claude, 7 dic): indexación del A4; indexación del A3 ES;
  dónde está el brief de la semana 8; tarjetas repetidas (borradas 2, conservada la de Homeschool Hub Utah – Spanish Resource Guide, que es otra cosa).
- Salud de la web: `auditoria-web.py --rapido`: **201 URLs de los sitemaps, todas 200**. **El duplicado `/blog/best-online-spanish-courses-for-kids-2/`
  ya redirige (301) al original**: el developer lo hizo antes del 14 dic; actualizado el aviso del brief de la comparativa.

### Resultados
| Métrica | Sem. 49 (30 nov–6 dic) | Sem. 48 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **18** (1.392 impr.) | 26 (1.197) | Search Console, A 42 clics / 2.660 impr. − marca B 24 / 1.268; el 5 y el 6 dic aún pueden subir (el 6 sale a 0) |
| Clics de padres del mes | **nov cerrado: 150** (6.969 impr.) · 1–6 dic: 11 (1.160) | 1–29 nov: 140 | Search Console; **noviembre supera el objetivo de diciembre (110)**: el mejor mes desde sep 2025 (202); oct 104 |
| Sesiones desde asistentes de IA | **nov cerrado: 265** (ChatGPT 248, Gemini 16, Perplexity 1) · 137 eventos clave · 1–6 dic: 56 / 31 (9,3 al día) | 1–29 nov: 247 / 126 | GA4; **noviembre supera el objetivo de 220** |
| Serie mensual | nov 150 / 6.969 · dic* 11 / 1.160 | oct 104 / 5.485 | Search Console A − B; Supermetrics ya solo lee desde el **6 ago 2025** (agosto de 2025 se queda con la lectura anterior) |

Búsquedas de padres que se mueven (30 nov–6 dic, páginas de clases, sin marca; 70 filas, ninguna con clic visible: los 18 clics vienen de búsquedas
que Google oculta): modo IA «quelles sont les meilleures classes de français en ligne pour enfants ?» **posición 1–1,4** con /fr/cours-de-francais-pour-enfants-en-ligne/
(5 impr.) y /7-a-9-ans/ (2), y 15 impr. en 2,7 con /fr/francais-pour-enfants-bilingues/; «…classes d'espagnol…» 6 impr. en 3,7 con el post meilleurs-cours-de-francais
(sigue faltando el enlace a la página de clases de español FR); «cours de français pour enfants de 7 ans» **baja de 1 a 9,7** (6 impr.); «cours de français en ligne
pour enfants» 10 con /4-a-6-ans/; «espagnol enfant» 10 y «enfant espagnol» 9,5 (/fr/espagnol-pour-enfants-bilingues/); «langue maternelle en espagnol» 9,5 (4 impr.);
«heritage spanish class» 10 y «top companies that teach heritage languages for family use?» 4 (/spanish-for-heritage-speakers-kids/); «what are the most affordable
online french classes for kids?» 10 (/french-classes-for-kids/); «aprender a leer desde cero» 9 (/es/lectoescritura-…/); «trial class in spanish» 10 (/trial-sp/);
«spanish 6 class» 9. «vivo789» ha desaparecido.

**Las 30 búsquedas a 90 días (8 sep–6 dic)**: «cours de français pour enfants de 7 ans» 44 impr., 2 clics, pos. 4,8; «cours de français en ligne pour enfants» 15 / 2 / 14,0
(sumando sin tilde); «spanish classes near me» 12 / 1 / 23,2; «toddler spanish classes near me» 2 / 1 / 2,5; «aplicaciones para aprender español niños» 1 / 1 / 1;
«clases de español para niños de 3 a 5 años» 1 / 1 / 9; «clases de español para niños» 67 / 0 / 35,4; «idiomas para niños» 25 / 0 / 38,5; «español para niños» 24 / 0 / 50,8;
«spanish kids shows» 17 / 0 / 65,5; «aprender español para niños» 10 / 0 / 44,3; «libros para aprender español para niños» 6 / 0 / 24,8; «spanish online classes for kids»
4 / 0 / 25; «spanish classes london» 4 / 0 / 3,5. Las 16 restantes, 0 impresiones. Hoja de búsquedas: sin cambios de estado (24 filas siguen en «Pendiente»).

**Las 10 búsquedas de compra, semana del 30 nov** (`D.compraSerie["2026-11-30"]` = [9,7, —, 1,4, —, —, —, —, —, 34, 26]): «7 ans» cae de 1 a 9,7; «quelles… français» 1,4 con
su página; «online spanish classes for kids»: la página de clases sube de 58 a **34** (1 impr.) y /blog/best-online-spanish-courses-for-kids/ 7 impr. en 29,4; «online
french classes for kids» («french classes for kids») sube de 39 a **26**; «cours de français en ligne pour enfants» Google enseñó /4-a-6-ans/ (pos. 10); «quelles…
espagnol» la gana el post de cours de français (6 impr., 3,7); «clases de español para niños» la gana el artículo 1 ES (7 impr., 40,9); «clases de francés para niños» la
recibe el artículo 4 ES (6 impr., 44,7); «cours d'espagnol» y «london» sin impresiones con su página.

### Publicaciones y revisiones
- **Artículo 4** (26 nov, EN y ES): 11 días, EN 35 impr. en posición 20,6 (antes de rehacerlo 129 en 28 días, 26,4) y ES 19 en 32,5 (antes 7). Enlazado desde 6 posts
  el 2 dic. Revisión en «cambios» (80/100) por falsos positivos: **propuesta a Lucia: darlo por bueno** (`revisiones/a4` → ok) y arreglar la lista de URLs del HTML.
- **Artículo 3** (17 nov): 20 días, EN 27 impr. en 30,2 y ES 14 en 17,6 (antes 72 y 70 en 28 días): Google lo enseña menos y, en inglés, más abajo que antes de
  rehacerlo. EN indexado (Bárbara, 1 dic); ES por confirmar. Revisión ES en «cambios» (84/100) por apartados del brief: cerrar desde Lucia como el A2.
- **Comparativa de francés, 28 días completos (3–30 nov): 15 impr., 0 clics, posición 10,3** (antes 16 impr. y 7,9). Está en la página 1 de sus búsquedas pero no da
  clics: la revisión del 7 dic (brief) debe mirar el title y la meta.
- Libros ES, apps ES/EN y artículo 1: 28 días completos, sin cambios desde el 29 nov. Las 11 URL de la tabla responden 200 con title, una H1, canonical propia, sin
  noindex, sin LOROPEPE ni «prueba gratis» (curl, 20:10 Bali).
- Brief de la comparativa de español (`BRIEFS[5]`): hecho el 29 nov; aviso actualizado (el 301 del duplicado ya está). Mapa de búsquedas a 6 meses (7 jun–6 dic): el
  duplicado -2 acumula 118 impr. para «online spanish classes for kids» frente a 46 del original, 125 frente a 42 para «spanish learning for kids online»; en ES
  «curso de español para niños» 38 impr. (pos. 29,5), «clases de español online para niños» 18 (35,6), «cursos online para niños» 11 (11,5) y dos conversacionales
  en posición 8,6–10,4. Borrador la semana del 7 dic; publicación el 15 dic.

### Enlaces (tablero: 102 tarjetas antes de la rutina, 103 después)
- Estados antes de la rutina: Seguimiento 2 enviado 24, Seguimiento 1 enviado 20, Rechazado 11, Contactado 11, Enlace conseguido 10 (**9 fichas**), Respondió 9, Por
  contactar 9, En negociación 8. Después: Rechazado 13, Respondió 7, En negociación 7, Por contactar 10, Sin respuesta 1.
- Respuestas de la semana: **FIAFE** (secretaría, 3 dic): «partenariat exclusif avec une société dans votre domaine» → **Rechazado con motivo**; se sigue Accueil por
  Accueil. **Expatability Chat** (Carole Hallett Mobbs, 3 dic): dejó de grabar en 2023 y «we aren't a good fit» (es la misma persona que ExpatChild) → **Rechazado**;
  **ExpatChild → Rechazado** (su «not a fit» del 23 nov se había anotado por error en Expat.com, que pasa a **Sin respuesta**). **Londres Accueil** (4 dic): pone en
  copia a su equipo de partenariats y envía su folleto de publicidad 2026-2027 → respuesta redactada en la tarjeta (no se paga; se ofrece una sesión de francés
  abierta y una guía para socios; Caluu de Lucia). **Raíces NI** (3 dic): lo tratan en su próximo encuentro. **SBS en español** (Marcia, 3 dic): necesita una llamada
  previa con Lucia; enfoque periodístico, no promocional. **SourceBottle** (Peta): consejos para responder a más call-outs. **Macaroni KID** → Sin respuesta (Bárbara).
- Decisiones de la rutina: **borradas 2 tarjetas repetidas sin historial** creadas el 30 nov (Bilingüismo Consciente (podcast) = BiliKids; Cathy Duffy Reviews = Cathy
  Duffy); conservada «Homeschool Hub Utah – Spanish Resource Guide» (guía de Substack, distinta de la ficha). **3 tarjetas nuevas FR** (misma plantilla que los Accueil;
  la FIAFE no vale, los Accueil sí): **Houston Accueil** (1979, FIAFE desde 1985, revista L'Écho du Bayou), **Brisbane & Gold Coast Accueil** (newsletter semanal
  «Vivre au Queensland») y **Perth Accueil** (FIAFE, solo Facebook; prioridad media). «Por contactar» con texto: **10** (Houston, Brisbane, Perth, Dublin City Mum,
  Hoop, HHUtah Substack, Local Business Guide AU, Modulo, Mykidstime, Toddle About). Contactos sin verificar desde la nube (cada tarjeta lo avisa).
- Vencidos para el lunes 7: **seguimiento 1** a los 8 contactados el 30 nov (Boston, San Francisco Bay, Washington, Easy Expat, Entre Mamás, HEA Australia, HEN Victoria,
  UFE GB); **seguimiento 2** a France-Amérique, Kid World Citizen, Kidsbook, Multicultural Kid Blogs y Viva la Mami (seg. 1 del 23 nov) y a ASPI, Language Lizard,
  LatinoLife, Fluent in 3 Months, Rita Rosenback (26–27 nov); **«Sin respuesta»** a Express News, Oxford Brookes, UFE Monde (seg. 2 del 16 nov), Dublin Accueil,
  Homeschool.com, Language Learning At Home, Sydney Accueil (19 nov); **fichas por comprobar**: The Homeschool Mom (13 nov), 020.co.uk (espera a Lucia), Devenir
  Bilingue (datos enviados el 30 nov). Respondieron y nadie les ha seguido: Cathy Duffy y Le Petit Journal (23 oct), OFTP y MommyMaestra (17 nov).
- Reglas nuevas en `D.peter.reglas`: buscar el sitio en el tablero antes de crear una tarjeta; la revisión que solo marca enlaces a páginas de clases por edad es un
  falso positivo (no reintentar, apuntar en la nota); el brief de la pieza siguiente se ve en la pestaña Semana; datos de empresa para directorios, pendientes de Lucia.

### IA (`ia/2026-11`, ronda del 27 nov completada el 30 nov)
- **Diluu sale en 17 de 36** (ChatGPT 8 de 12, Perplexity 8 de 12, Gemini 1 de 12). Línea base del 30 oct: 10 de 36. Objetivo de diciembre (14) superado; Gemini sigue
  a 1. **No existe `ia/2026-12`**: la lectura por API del 1 dic (revisión mensual, `scripts/ia-respuestas.cjs`) no se ha hecho o no se guardó; el paso manual del viernes
  sigue en pie mientras no exista.

### Herramienta: v52 (6 dic)
`D.actualizado` 6 dic; series de padres (nov 150 / 6.969, dic* 11 / 1.160) e IA (nov 265 / 137, dic* 56 / 31); 30 búsquedas a 90 días (8 sep–6 dic); `compraSerie` con la
semana del 30 nov y notas por fila; «Qué páginas convierten» 8 sep–6 dic (30 filas); resultados (comparativa 28 días, A3 20 días, A4 11 días); objetivos (posts 4/4, fichas
9/10, IA 17 de 36 y 265 sesiones, padres 150); 33 tareas; aviso del brief de la comparativa (301 hecho); 4 reglas nuevas de Peter. HTML sin tocar. El objetivo «Pruebas
pagadas que llegan por Google y las IA» (100, octubre) no se puede actualizar desde la nube (Stripe): lo rellena la revisión mensual.

### Semana 50 (7–11 dic): «Comparativa: clases de español online para niños» (borrador) + dos fichas
- Lun: leer el brief (pestaña Semana, «Ver el brief completo»); contestar las 4 «Preguntas para ti»; seguimientos 1 a los 8 del 30 nov; «Sin respuesta» a los 7 vencidos;
  responder a Londres Accueil (texto en la tarjeta); pedir la indexación del A4 (y del A3 ES) si no está.
- Mar–jue: borrador de la comparativa (precios verificados con fecha; competencia como rangos; Diluu con los precios de la API); seguimientos 2 (10).
- Vie: dos fichas (Mykidstime y Toddle About); 3 Accueil nuevos (Houston, Brisbane, Perth); nota para Lucia con las dudas del brief.

### Pendientes para Lucia
- **Artículo 4: dar el «listo»** (`revisiones/a4` → ok). Bárbara lo pasó 11 veces por «Revisar con Claude» (80/100) y la revisión marca como error enlaces a páginas de
  clases por edad y de herencia que sí existen: la lista de URLs del HTML está incompleta. Propuesta: lo das por bueno (como el A2) y en la próxima versión del HTML se
  completa la lista (/french-classes-for-kids-4-6, -7-9, -10-12, /french-for-heritage-speakers-kids, /es/clases-de-frances-para-ninos-online y las de español por edad).
  Lo mismo para el **artículo 3 ES** (84/100 por apartados del brief; el EN ya está indexado).
- **HTML (dos cambios)**: (1) el paso del jueves «Lee el brief de la siguiente pieza» no enseña el brief (el bloque `proxima` no llama a `briefHtml`): Bárbara no lo vio y
  preguntó tres veces a Peter; (2) la lista de URLs existentes de «Revisar con Claude». Siguen pendientes del 29 nov: Peter no ve los textos de seguimiento de la tarjeta y la
  semana de «borrador» no tiene paso de publicar.
- **Datos de empresa para directorios**: Bárbara envió el 30 nov a Devenir Bilingue una dirección postal de Reino Unido (Mildenhall) y un teléfono +44 como datos de Diluu.
  ¿Son los datos oficiales que se dan en fichas? Si sí, se quita la regla de Peter y se rellena el formulario de 020.co.uk (Keith, ficha 172233: dirección, código postal y
  teléfono obligatorios; pregunta de Bárbara del 4 dic marcada «para Lucia»). Si no, hay que pedir a Devenir Bilingue que los retire.
- **SBS en español**: Marcia necesita una llamada previa contigo (enfoque periodístico; decide después si hay entrevista). Le has dado tu número por Slack y pides que
  escriba antes por WhatsApp: espera su mensaje; si en 10 días no llega, Bárbara le pregunta por correo.
- **Londres Accueil**: respondieron con su equipo de partenariats en copia y su folleto de publicidad. La respuesta de la tarjeta ofrece una sesión de francés abierta y una
  guía para socios y tu Caluu; no se paga publicidad. Si prefieres otra oferta, cámbiala antes del lunes.
- **IA por API**: no hay `ia/2026-12`. La revisión mensual del 1 dic tenía que ejecutar `scripts/ia-respuestas.cjs` (claves OPENAI, GEMINI, PERPLEXITY): ¿se hizo? Sin esa
  lectura no se puede comparar con la ronda a mano (17 de 36) ni decidir si se retira el paso del viernes.
- **Comparativa de francés**: 28 días completos en posición 10,3 con 15 impresiones y 0 clics. El 301 del duplicado de español ya está hecho (developer): la comparativa de
  español sale el 15 dic sobre el original.
- Fichas 9 de 10: las tres nuevas (Happity, Homeschool Hub Utah, Online Curriculum Directory) las marcó Bárbara el 4 dic; la nube no abre las URL: conviene que una de las
  dos compruebe que la ficha enlaza a diluu.com. Hoop sigue bloqueada por el acceso de Zoho.
- Supermetrics: Search Console ya solo desde el **6 ago 2025**; agosto de 2025 se queda con la lectura anterior. Nada que hacer.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente». Si ya no es la fuente de los estados, la rutina deja de leerla (pendiente desde el 29 nov).

### Para el registro del lunes
- SEO sem. 49: clics de padres 18 (1.392 impr.; sem. 48: 26); **noviembre cerrado en 150 clics de padres (objetivo de diciembre 110) y 265 sesiones desde IA (137
  eventos; objetivo 220)**; 1–6 dic: 11 clics y 56 sesiones IA; IA a mano (30 nov): Diluu en 17 de 36 (línea base 10; Gemini 1 de 12); sin lectura por API.
- Bárbara: 14 pasos; artículo 4 enlazado desde 6 posts y revisado 11 veces sin «listo» (falsos positivos: Lucia lo cierra); artículo 3 EN indexado; 8 primeros mensajes,
  10 seguimientos 1, 7 seguimientos 2; **fichas 9 de 10**; FIAFE, Expatability y ExpatChild rechazados; Londres Accueil y Raíces NI responden; SBS pide llamada previa con Lucia.
- Semana 50: borrador de la comparativa de español (publicación 15 dic), 8 seguimientos 1, 10 seguimientos 2, 7 «Sin respuesta», dos fichas, 3 Accueil nuevos. Bloqueos para
  Lucia: «listo» de los artículos 4 y 3, datos de empresa para directorios (020.co.uk y Devenir Bilingue), dos cambios de HTML, lectura de las IA por API.

## Semana 48 (23–29 nov 2026) · preparado el domingo 29 nov, 20:03–20:22 hora de Bali (WITA, UTC+8), rutina en la nube

Tercera ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
Artefacto publicado: **v50** (versión 1795954910-e911, 20:21 Bali).

### Qué hizo Bárbara (base del artefacto, `dias`)
- 19 pasos marcados (sem. 47: 15): lun l1–l6; mar m1, m2 (borrador del artículo 4); mié x1–x3; jue j1, j2 y e40 («Diluu en 10 datos», marcado el
  viernes); vie v1, v3–v6. **Artículo 4 publicado el 26 nov en EN y ES**, una semana antes del 4 dic previsto, desde la semana de «borrador» (la
  herramienta no tenía paso de publicar esa semana: las URL están en las notas del martes, miércoles y jueves).
- **Artículo 3: los 4 cambios de la revisión ya están en la web desde el 24 nov** (dateModified; respuesta a la pregunta del 23 nov: «YA ESTA
  ARREGLADO»). Pasó el informe de la versión ES el 24 nov: **84/100, «cambios»** otra vez (faltan secciones del brief, la longitud se pasa y la
  versión EN no se revisó). Sin «listo» ni indexación.
- Notas: viernes «Pendiente los registros»; paso de ofrecer el post: «ya contactados todos los sitios del tablero; faltan solo los de registro»;
  Perplexity cortó la ronda de las IA por el límite gratuito (faltan las preguntas 11 y 12); y el **texto completo de «Diluu en 10 datos» con su
  FAQ** (10 datos y 8 preguntas; 10 corchetes para Lucia: plataforma, máximo por grupo, duración y clases por semana, precios y baja, franjas
  horarias, cómo se valora el nivel, objetivo de los grupos bilingües, formación de los profesores, equipo necesario, otros países).
- Enlaces: **12 primeros mensajes** (23 nov: Accueil New York, Londres Accueil, Miami Accueil; 26 nov: Frenchly, TCK Hub; 27 nov: 7 tarjetas que
  creó ella: Bilingual Monkeys, Bilingualism Matters, Expatica, FIAFE, French Bilingual Association Melbourne, Raíces NI, SourceBottle),
  **10 seguimientos 1** (tandas del 16 y del 19–20 nov) y **11 seguimientos 2** (tanda del 2 nov). BiliKids: seguimiento con la agenda de Lucia
  (Caluu) enviado el 27 nov. La Tundra: artículo enviado el 16 nov, sin respuesta; pidió a Peter una fecha para el seguimiento (Peter, bien: no la
  inventó). Devenir Bilingue: contestaron por correo el 23 nov que añaden la ficha gratuita y piden datos (Peter redactó la respuesta en francés;
  faltan teléfono y dirección, que no inventó).
- Verificación de lo publicado: `verificaciones/2026-11-26_a4` en **ok** (200, title y H1 nuevos con la búsqueda, canonical propia, sin noindex,
  2.549 y 2.603 palabras, 9 H2, sin FLAM). Nada vuelve a pendientes. `auditoria-web.py --rapido`: **201 URLs de los sitemaps, todas 200**.
  Los duplicados `/blog/how-teach-kids-french-at-home-2/` y `/blog/best-spanish-learning-app-for-kids-2/` **ya redirigen (301)**: el developer lo hizo.

### Resultados
| Métrica | Sem. 48 (23–29 nov) | Sem. 47 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **26** (1.197 impr.) | 31 (1.540) | Search Console, A 58 clics / 2.493 impr. − marca B 32 / 1.296; el 28 y el 29 nov aún pueden subir (el 29 sale a 0) |
| Clics de padres del mes (1–29 nov) | **140** (6.538 impr.) | 1–22 nov: 110 | Search Console; **supera el objetivo de diciembre (110)**; el mejor mes desde septiembre de 2025 (202); oct 104, sep 101 |
| Sesiones desde asistentes de IA (1–29 nov) | **247** (ChatGPT 231, Gemini 15, Perplexity 1) · 126 eventos clave | 1–22 nov: 191 / 89 | GA4; 8,5 al día; **supera el objetivo de 220** |
| Serie mensual | nov* 140 / 6.538 | oct 104 / 5.485 | Search Console A − B; Supermetrics ya solo lee desde el **29 jul 2025** |

Búsquedas de padres que se mueven (23–29 nov, páginas de clases, sin marca; 52 filas, ninguna con clic visible: los 26 clics vienen de búsquedas
que Google oculta): «cours de français pour enfants de 7 ans» **posición 1** (3 impr., /fr/…7-a-9-ans/); modo IA: «quelles sont les meilleures
classes de français en ligne pour enfants ?» posición 1 con /fr/cours-de-francais-pour-enfants-en-ligne/ (3) y con /7-a-9-ans/ (2),
«…classes d'espagnol…» 10 impr. en posición 2,5 con el post meilleurs-cours-de-francais (sigue faltando el enlace a la página de clases de
español FR), «what are the best value-for-money online french classes for kids?» posición 10 (/french-classes-for-kids/), «¿dónde puedo
encontrar clases de preescolar online?» posición 1 (/es/espanol-para-preescolar/), «cuanto cuestan los cursos» posición 1 (post de precios ES);
«cours de français pour les enfants» 8 (/7-a-9-ans/), «cours espagnol enfant» 10 y «langue maternelle en espagnol» 9 (/fr/espagnol-pour-…),
«español preescolar» 10, «maternelle en espagnol» 10, «spanish for heritage speakers online course» 11, «cours de francais pour enfant» 11,5,
«cours d espagnol pour enfants» 13 (/fr/…10-a-12-ans/). «vivo789» (apuestas) sigue dando 2 impresiones a /es/clases-de-frances-…7-a-9-anos/
(sem. 47: 18): ruido que baja.

**Las 30 búsquedas a 90 días (1 sep–29 nov)**: «cours de français pour enfants de 7 ans» 38 impr., 2 clics, pos. 4,1; «cours de français en ligne pour
enfants» 15 / 2 / 17,3 (con tilde 10,9); «spanish classes near me» 13 / 1 / 21,8; «toddler spanish classes near me» 2 / 1 / 2,5; «aplicaciones para
aprender español niños» 1 / 1 / 1; «clases de español para niños de 3 a 5 años» 1 / 1 / 9; «clases de español para niños» 61 / 0 / 35,3; «idiomas
para niños» 29 / 0 / 39,5; «español para niños» 23 / 0 / 51,3; «spanish kids shows» 12 / 0 / 69,8; «aprender español para niños» 10 / 0 / 47,6;
«libros para aprender español para niños» 6 / 0 / 24,8; «spanish online classes for kids» 4 / 0 / 25; «spanish classes london» 4 / 0 / 3,5. Las 16
restantes, 0 impresiones. Hoja de búsquedas: sin cambios de estado (24 filas siguen en «Pendiente»).

**Las 10 búsquedas de compra, semana del 23 nov** (`D.compraSerie`): «7 ans» **posición 1** (4 → 1); «quelles… français» 1 con su página; «online
spanish classes for kids»: la página de clases sube de 96 a 58 (1 impr.) y /blog/best-online-spanish-courses-for-kids/ 7 impr. en 35,7; «online
french classes for kids» 39 (igual); «cours de français en ligne pour enfants» Google enseñó /fr/francais-pour-enfants-bilingues/ (pos. 7), no la
asignada; «quelles… espagnol» la gana el post de cours de français (10 impr., 2,5); «clases de español para niños» la sigue ganando el artículo 1
ES (7 impr., 36,7); «cours d'espagnol», «clases de francés» y «london» sin impresiones con su página.
**Hallazgo para la comparativa de diciembre**: en 6 meses (30 may–29 nov) el duplicado `/blog/best-online-spanish-courses-for-kids-2/` recibe **127
impresiones** para «online spanish classes for kids» frente a 39 del original (y 132 frente a 33 para «spanish learning for kids online»): el 301 es
urgente antes de publicarla.

### Publicaciones y revisiones
- **Artículo 4 publicado el 26 nov** (EN /blog/how-teach-kids-french-at-home/, ES /es/blog/how-teach-kids-french-at-home/), sin pasar por «Revisar con
  Claude» (no hay `revisiones/a4`). Semana del 30 nov: informe → revisión → «listo» → indexación (pregunta puesta a Bárbara). Plan por estado: la
  semana del 30 nov lleva `publicado: "26 nov"`.
- **Artículo 3**: cambios publicados el 24 nov; `revisiones/a3` en «cambios» (84/100, solo la versión ES). Pregunta a Bárbara: informe del EN; con
  los dos, Claude decide el «listo» (Lucia manda).
- Resultados de lo publicado (Search Console, 29 nov): libros ES, **28 días completos: 163 impr., 2 clics, posición 34,9 → 18,9**. Apps ES, 28 días:
  208 impr., 2 clics, posición 14 → 22. Apps EN, 28 días: **5.659 impr.** (202/día frente a 95) y 2 clics, posición 32,5. Comparativa FR (27 días):
  15 impr., posición 10,3, sin clics. Artículo 3 (13 días): 6 y 8 impr. en posiciones 19 y 17 (antes 72 y 70 en 28 días: Google sigue releyendo).
  Artículo 4 (4 días): EN 6 impr. en 22,8 (antes 129 en 28 días, 26,4), ES 1 en 13 (antes 7).
- Las 11 URL de la tabla responden 200 con title, una H1, canonical propia, sin noindex, sin LOROPEPE ni «prueba gratis» (curl, 20:15 Bali).
- **Brief de la comparativa de español (`BRIEFS[5]`, const `A5`) hecho**: rehace /blog/best-online-spanish-courses-for-kids/ (1.203 palabras, 4 sep) y
  su versión ES (480 palabras); mapa de búsquedas con 23 filas (EN: variantes de «online spanish classes/courses/lessons for kids» ≈ 600 impr.
  sumando el duplicado; ES: «curso de español para niños» 31 impr. pos. 28,5, «clases de español online para niños» 21 / 35,6, dos conversacionales
  en posición 9–10); competencia (Outschool, italki, Preply, Homeschool Spanish Academy, TruFluency, AmazingTalker: todas guías de vendedor, sin
  precios de grupo para 4–6 ni diáspora); plantilla de la comparativa de francés. Semanas: borrador el 7 dic, publicación el 14 dic (fecha 15 dic).
  Lucia puede comprimirlo a una semana como se hizo con la de francés.

### Enlaces (tablero: 90 tarjetas antes de la rutina, 93 después)
- Estados antes de la rutina: Contactado 19, Seguimiento 2 enviado 19, Seguimiento 1 enviado 15, Rechazado 9, Respondió 8, Por contactar 8, Enlace
  conseguido 7, En negociación 5. **Fichas conseguidas: 6 de 10, sin cambios** (ninguna comprobación de fichas esta semana: «pendiente los registros»).
- Respuestas de la semana: **Expat.com** (Carole, 23 nov): «not a fit for me» → **Rechazado con motivo** (rutina). **Devenir Bilingue** (correo, 23 nov):
  añaden la ficha gratuita, piden datos (y ofrecen la de pago: no). **Expat Child** pasó a En negociación el 23 nov (Bárbara; sin texto de respuesta).
  SBS en español: el correo a Marcia **rebotó** (550, 17 nov; Bárbara lo descubrió el 27). BiliKids y La Tundra: seguimientos enviados.
- Decisiones de la rutina: **Kiddiehood → Rechazado** (el alta exige dirección postal y teléfono en Australia; Bárbara paró bien y Peter lo escaló; no
  se inventan datos). **SBS**: mensaje de Facebook redactado en la tarjeta para pedir una dirección válida. Modulo y Online Curriculum Directory
  llevan ahora el texto de la ficha. Tres tarjetas nuevas FR (red FIAFE, misma plantilla que los otros Accueil): **Washington Accueil**
  (bureau@washingtonaccueil.org; 35 años, ≈ 320 familias), **San Francisco Bay Accueil** (nueva junta 2026) y **Boston Accueil** (> 200 familias;
  contacto por confirmar). «Por contactar» con texto: 10 (Dublin City Mum, Hoop, Local Business Guide AU, Modulo, Mykidstime, Online Curriculum
  Directory, Toddle About + 3 Accueil). Contactos sin verificar desde la nube (la nube no abre webs de terceros; cada tarjeta lo avisa).
- Vencidos para el lunes 30: **seguimiento 1** de Accueil New York, Londres Accueil y Miami Accueil (primer mensaje 23 nov); **«Sin respuesta»** para
  Express News UK, UFE y Oxford Brookes Babylab (seguimiento 2 del 16 nov); seguimiento 2 de Bilingual Kidspot, Melbourne Accueil y Spanish
  Playground (1 dic); fichas por comprobar: Homeschool Hub Utah (1 dic), The Homeschool Mom y Happity (vencidas). Respondieron y nadie les ha
  seguido: Cathy Duffy y Le Petit Journal (23 oct), OFTP (17 nov).
- Peter (14 conversaciones, 2 para Lucia): Kiddiehood ×2 (tarjeta y dirección: paró, correcto), Devenir Bilingue (correo FR, sin inventar teléfono),
  «¿lo publico con los cambios?» (24 nov: «todavía no», correcto), Miami Accueil ×3 (pidió el mensaje de Facebook: **Peter no ve los textos de
  seguimiento ni de otra vía de la tarjeta** y acabó redactando uno nuevo), «ofrece el post» ×2 (explicó bien qué post y que los registros no
  cuentan), La Tundra (no inventó una fecha), SBS ×4 (rebote 550: explicó bien; no inventó dirección). Reglas nuevas en `D.peter.reglas`: correo
  que rebota → pedir dirección por la misma vía; directorios que exigen dirección o teléfono local → Rechazado salvo decisión de Lucia; los textos
  de seguimiento están en la tarjeta.
- «Preguntas para ti»: las 5 del 23 nov **respondidas** (artículo 3 arreglado; SBS por Facebook; La Tundra enviado; BiliKids enviado; Devenir
  Bilingue enviado el 23). Nuevas (5, de Claude, 30 nov): revisión e indexación del artículo 4; informe EN del artículo 3; SBS por Facebook;
  Perplexity 11 y 12; qué falta para Devenir Bilingue.

### IA (ronda del 27 nov, a mano, incógnito y sin sesión; `ia/2026-11`)
- **Diluu sale en 15 de 34 respuestas** (ChatGPT 8 de 12, Perplexity 6 de 10, Gemini 1 de 12); faltan las preguntas 11 y 12 de Perplexity (límite
  gratuito). Línea base del 30 oct: 10 de 36 (ChatGPT 5, Perplexity 5, Gemini 0). **Objetivo de diciembre (14) alcanzado** con 2 respuestas menos;
  Gemini sigue casi a cero. Citas guardadas en 9 preguntas: ChatGPT y Perplexity describen a Diluu como «live classes with native teachers, small
  groups of up to 6 (4 for beginners), ages 4–12, trial class at €3», y en la pregunta del niño que entiende pero no habla lo ponen primero.
  Contraste con la API el 1 dic (revisión mensual).

### Herramienta: v50 (29 nov)
`D.actualizado` 29 nov; series de padres (nov* 140 / 6.538) e IA (247 / 126) hasta el 29 nov; 30 búsquedas a 90 días (1 sep–29 nov); `compraSerie` con
la semana del 23 nov y notas por fila; «Qué páginas convierten» 1 sep–29 nov (29 filas); resultados con el artículo 4; objetivos (posts 4/4, fichas
6/10, IA 15 respuestas y 247 sesiones, padres 140); 29 tareas; semana del 30 nov con `publicado: "26 nov"`; **`BRIEFS[5]` y `A5`** (comparativa de
español: borrador 7 dic, publicar 14 dic); avisos (noviembre hasta el 29, Supermetrics desde el 29 jul 2025, modo IA); tres reglas nuevas de Peter.
HTML sin tocar.

### Semana 49 (30 nov–4 dic): «Artículo 4, publicar» (ya publicado: revisión e indexación) + dos fichas
- Lun: seguimientos 1 de los tres Accueil del 23 nov; pasar a «Sin respuesta» Express News UK, UFE y Oxford Brookes; SBS por Facebook; contestar las
  5 «Preguntas para ti»; Perplexity 11 y 12.
- Mar: informe de las dos URL del artículo 4 → «Revisar con Claude» → «listo» → indexar; informe EN del artículo 3 → «listo» → indexar las dos.
- Mié: enlazar el artículo 4 desde otros posts (FR y ES) y desde /blog/online-french-classes-for-kids/; ofrecerlo a France-Amérique, Frenchly y
  los Accueil que contesten.
- Jue: seguimientos 2 (Bilingual Kidspot, Melbourne Accueil, Spanish Playground); comprobar las fichas de Homeschool Hub Utah, The Homeschool Mom y
  Happity; Devenir Bilingue (datos de Lucia).
- Vie: dos fichas (Online Curriculum Directory y Toddle About); leer el brief de la comparativa de español (pestaña Semana).

### Pendientes para Lucia
- **Artículo 4 ya publicado (26 nov)**, sin revisión ni indexación todavía: Bárbara las hace esta semana (pregunta puesta). Si quieres leerlo antes del
  «listo»: EN /blog/how-teach-kids-french-at-home/ y ES /es/blog/how-teach-kids-french-at-home/.
- **Artículo 3**: cambios publicados el 24 nov; el informe ES sigue en «cambios» (84/100: secciones del brief y longitud) y el EN no se ha revisado.
  Propuesta: con los dos informes, Claude da el «listo» si lo que falta son solo apartados del brief (el post responde a la búsqueda y está bien
  escrito); si prefieres cerrarlo ya como el A2, dilo y se marca.
- **«Diluu en 10 datos»**: el texto y la FAQ están en la nota del viernes 27 de la herramienta, con **10 corchetes que solo tú puedes rellenar**
  (plataforma, máximo por grupo, duración y frecuencia, precios y baja, franjas horarias por zona, cómo se valora el nivel, objetivo de los grupos
  bilingües, formación de los profesores, equipo, otros países). Falta decidir dónde se publica (página propia o post) para que las IA lo lean.
- **Datos de empresa para directorios**: Kiddiehood exigía dirección postal y teléfono en Australia (la rutina la ha pasado a Rechazado) y Devenir
  Bilingue pide teléfono y dirección para la ficha gratuita. Decisión: ¿qué dirección y teléfono de Diluu se dan en fichas? Si ninguno, se descartan
  los directorios que los exijan (regla ya puesta en Peter, revisable).
- **SBS en español**: el correo a Marcia rebota (550, dirección rechazada). Bárbara le pide otra vía por Facebook. La entrevista contigo sigue en pie
  cuando haya dirección; hace falta tu disponibilidad (Caluu) y, si la piden, bio y foto.
- **Developer**: 301 de `/blog/best-online-spanish-courses-for-kids-2/` → `/blog/best-online-spanish-courses-for-kids/` (el duplicado recibe 127
  impresiones frente a 39 del original en 6 meses) **antes del 14 dic**; los otros dos duplicados (apps-2 y french-at-home-2) ya redirigen. Enlace
  interno que sigue faltando: del post /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/ a /fr/cours-despagnol-pour-enfants-en-ligne/
  (10 impresiones esta semana en posición 2,5 van al post).
- **Comparativa de español**: brief listo; en el plan ocupa dos semanas (borrador 7 dic, publicar 14 dic, fecha 15 dic). Si la quieres el 11 dic como
  en la decisión del 2 nov, hay que comprimirla a una semana (como la de francés, con los pasos de precios).
- **IA**: 15 de 34 el 27 nov (línea base 10 de 36); objetivo de diciembre alcanzado salvo Gemini (1 de 12). El 1 dic la API da la segunda lectura:
  decidir entonces si el paso manual del viernes se retira.
- El Ibérico: sin novedades; sigue pendiente de tus declaraciones y la fecha. La Tundra: artículo enviado el 16 nov sin pasar por ti (lo escribió
  Bárbara con Claude a partir del A3 ES); sin respuesta.
- **Herramienta (HTML, lo decides tú)**: Peter no ve los textos de seguimiento ni de «otra vía» de la tarjeta (Miami Accueil, 3 preguntas); la semana
  de «borrador» no tiene paso de publicar aunque Bárbara publique antes (A4), así que las URL quedan solo en las notas. Dos cambios para la próxima
  versión.
- Entorno `diluu-meta-ads`: sigue sin abrir dominios de terceros (WebFetch falla; WebSearch funciona). Las 3 tarjetas nuevas se hicieron con
  resultados de Google; Bárbara confirma cada contacto antes de enviar. Decisión pendiente desde el 9 nov.
- Supermetrics: Search Console ya solo desde el **29 jul 2025** (ventana móvil). Nada que hacer.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente». Si ya no es la fuente de los estados, la rutina deja de leerla.

### Para el registro del lunes
- SEO sem. 48: clics de padres 26 (1.197 impr.; sem. 47: 31); **1–29 nov 140, supera el objetivo mensual de diciembre (110)**, el mejor mes desde
  septiembre de 2025; sesiones desde IA 1–29 nov 247 (126 eventos clave), por encima del objetivo de 220; IA a mano 27 nov: Diluu en 15 de 34
  (línea base 10 de 36; Gemini 1 de 12).
- Bárbara: 19 pasos; **artículo 4 publicado el 26 nov** (EN y ES, una semana antes), sin revisión ni indexación aún; artículo 3 con los cambios
  publicados el 24 nov (revisión ES 84/100 en «cambios», EN sin revisar); «Diluu en 10 datos» escrito (10 corchetes para Lucia); 12 primeros
  mensajes, 10 seguimientos 1 y 11 seguimientos 2; Expat.com y Kiddiehood → Rechazado; SBS: el correo a Marcia rebota; fichas 6 de 10.
- Semana 49: revisión e indexación de los artículos 4 y 3, enlaces internos al A4, 3 seguimientos 1 y 3 «Sin respuesta», dos fichas, Perplexity 11 y 12;
  brief de la comparativa de español listo (borrador 7 dic). Bloqueos para Lucia: datos de empresa para directorios, 301 del duplicado de cursos
  online, corchetes de «Diluu en 10 datos».

## Semana 47 (16–22 nov 2026) · preparado el domingo 22 nov, 20:00–20:40 hora de Bali (WITA, UTC+8), rutina en la nube

Segunda ejecución de la rutina en la nube sin intervención. Datos: base del artefacto (dias, revisiones, preguntas, preguntasLucia, contactos,
publicados, verificaciones, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni base de producción.
Artefacto publicado: **v49** (versión 1795350046-3641, 20:38 Bali).

### Qué hizo Bárbara (base del artefacto, `dias`)
- 15 pasos marcados (sem. 46: 16): lun l1–l6 (l4–l6 marcados el martes y el miércoles); mar m1, m2 (**artículo 3 publicado en EN y ES**, URLs
  guardadas el 17 nov); jue j1, j2; vie e50, v1, v3, v4, v6. Miércoles (x1 enlazar el post nuevo desde otros posts, x2 ofrecerlo a tres sitios) y
  martes m3/m4 (revisión e indexación) sin marcar; la revisión la hizo el viernes 20.
- Notas: lunes «pendiente las cosas con claude»; martes «problemas de acceso github, se lo paso a daniel»; viernes: la revisión del artículo 3
  pidió cambios, los aplicó en la sesión del blog y quedaron **guardados en local sin publicar** («Desde este Mac no se puede publicar porque no
  tiene Node.js. ¿Lo guardo para que lo publique Lucia o Daniel? Sí, guárdalo»).
- Enlaces: 13 primeros mensajes (16 nov: France-Amérique, Hispanic Mama, Kid World Citizen, Multicultural Kid Blogs, The Raising Bilinguals,
  Viva la Mami; 19–20 nov: 7 tarjetas que creó ella con «Redactar con Claude»: ASPI Irlanda, Expat Child, Fluent in 3 Months, Kidsbook, Language
  Lizard, LatinoLife, Multilingual Parenting · Rita Rosenback), 8 seguimientos 2 de la tanda del 19 oct (16 y 19 nov) y 4 seguimientos 1
  (17 y 20 nov). Las 7 tarjetas nuevas llevan «[por confirmar]» en el contacto: que lo compruebe antes de dar por enviado.
- Verificación de lo publicado: `verificaciones/2026-11-17_m1` y `_m2` en **ok** (200, título y H1 nuevos con la búsqueda, canonical propia,
  sin noindex, dateModified 19 nov, ≈ 2.300 palabras, 11 H2). Nada vuelve a pendientes.

### Resultados
| Métrica | Sem. 47 (16–22 nov) | Sem. 46 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **31** (1.540 impr.) | 35 (1.532) | Search Console, A 66 clics / 2.970 impr. − marca B 35 / 1.430; el 21 y el 22 nov aún pueden subir (el 22 sale a 0) |
| Clics de padres del mes (1–22 nov) | **110** (5.144 impr.) | 1–15 nov: 75 | Search Console; **ya iguala el objetivo de diciembre (110)** con 8 días por delante; ritmo ≈ 150, el mejor mes desde enero (119) |
| Sesiones desde asistentes de IA (1–22 nov) | **191** (ChatGPT 181, Gemini 10) · 89 eventos clave | 1–15 nov: 125 / 44 | GA4; 8,7 al día → ≈ 260 en el mes (objetivo 220) |
| Serie mensual | nov* 110 / 5.144 | oct 104 / 5.485 | Search Console A − B; Supermetrics ya solo lee desde el **22 jul 2025** (retrocede una semana cada semana) |

Búsquedas de padres que se mueven (16–22 nov, páginas de clases, sin marca; 64 filas): «cours de français pour enfants de 7 ans» **1 clic**, 6 impr.,
posición 4 (/fr/…7-a-9-ans/); «cours de français pour enfants» posición 9 y «8 ans en français» 8,5 (misma página); modo IA de Google: «quelles sont
les meilleures classes de français en ligne pour enfants ?» 19 impr. en posición 2,3 con /fr/francais-pour-enfants-bilingues/ (+3 en posición 1 con
/7-a-9-ans/ y 1 en posición 1 con la página asignada), «…classes d'espagnol…» 16 impr. en posición 6,9 (post meilleurs-cours-de-francais) y, **por
primera vez en inglés**, «what are the best online spanish classes for kids for an immersive experience?» 6 impr. en posición 10 con
/spanish-classes-for-kids/ y «what are the most affordable online french classes for kids?» posición 10 con /french-classes-for-kids/; «español
preescolar» 9, «curso para aprender a leer» 7 (/es/lectoescritura…), «espagnol maternelle» 7,5, «spanish classes for 5 year olds» 9 (/4-6/), «spanish
for heritage speakers online course» 10, «trial class in spanish» 9, «online spanish preschool» 20. Solo 1 de las 64 filas tiene clic visible: los
31 clics vienen de búsquedas que Google oculta. Anomalía: «vivo789» (marca de apuestas) da 18 impresiones a /es/clases-de-frances-para-ninos-de-7-a-9-anos/
en posición 11; la página no contiene ese texto (curl del 22 nov): es ruido de Google, vigilar que no se repita.

**Las 30 búsquedas a 90 días (25 ago–22 nov)**: «cours de français pour enfants de 7 ans» 35 impr., **2 clics**, pos. 4,3; «cours de français en ligne
pour enfants» 14 impr., 2 clics, pos. 18,1 (con y sin tilde); «spanish classes near me» 17 / 1 / 26,8; «toddler spanish classes near me» 2 / 1 / 2,5;
«aplicaciones para aprender español niños» 1 / 1 / 1; «clases de español para niños de 3 a 5 años» 1 / 1 / 9; «clases de español para niños» 58 / 0 /
35,5; «español para niños» 30 / 0 / 50,9; «idiomas para niños» 34 / 0 / 40,2; «spanish kids shows» 11 / 0 / 69,5; «spanish classes london» 4 / 0 / 3,5;
«spanish online classes for kids» 5 / 0 / 33,6; «aprender español para niños» 9 / 0 / 50,9; «libros para aprender español para niños» 6 / 0 / 24,8.
Las 16 restantes, 0 impresiones (incluidas las tres de la diáspora que entraron el 9 nov y las dos del artículo 3). Hoja de búsquedas: sin cambios de
estado (24 filas siguen en «Pendiente»).

**Las 10 búsquedas de compra, semana del 16 nov** (`D.compraSerie`): «7 ans» pos. 4 (antes 7); «quelles… français» 1 con su página; «online spanish
classes for kids»: la página de clases sale por primera vez (posición 96, 1 impr.) y /blog/best-online-spanish-courses-for-kids/ sube a 28,8 con 14 impr.
(se rehace en diciembre); «online french classes for kids» 39 con su página; «quelles… espagnol»: la página asignada no sale (el post
meilleurs-cours-de-francais, 16 impr., pos. 6,9: falta el enlace interno del post a /fr/cours-despagnol-pour-enfants-en-ligne/); «clases de español para
niños» la sigue ganando el artículo 1 ES (7 impr., pos. 33,9); las otras 4 sin impresiones con su página.

### Publicaciones y revisiones
- **Artículo 3 publicado el 17 nov** (EN: /blog/spanish-for-kids-who-understand-but-wont-speak-it/; ES: /es/blog/clases-de-espanol-para-ninos-que-
  entienden-pero-no-lo-hablan/), dentro de la semana prevista. Revisión con Claude del 20 nov: **84/100, estado «cambios»**, cuatro cambios menores
  (respuestas directas de 40–60 palabras bajo tres H2, FAQ de 6 a 5 con respuestas más largas, un solo bloque de Diluu en el cierre, confirmar «56 países»).
  Bárbara los aplicó en local el 20 nov y **no están publicados** (su Mac no tiene Node.js y el 17 nov tuvo problemas de acceso a GitHub: «se lo paso a
  daniel»). Lo que hay en la web es la versión del 17–19 nov, correcta (verificada). Siguiente: que Daniel o Lucia publiquen desde el repo del blog →
  informe → «Revisar con Claude» → «listo» → indexación de las dos URL.
- Resultados de lo publicado (Search Console, 22 nov): artículo 3 antes de rehacerlo 72 (EN) y 70 (ES) impresiones en 28 días; en los 6 primeros
  días, 3 y 4 impresiones en posiciones 13,7 y 8 (Google relee: es pronto). Libros ES (24 días): 137 impr., 2 clics, posición 34,9 → **17,2**. Apps ES
  (20 días): 159 impr., 2 clics, posición 25. Apps EN: 4.059 impr. y **los 2 primeros clics**, posición 32,5; el duplicado -2 sigue con 2 impresiones.
  Comparativa de francés (20 días): 14 impr., posición 10,6, sin clics. Artículo 1 a 28 días sin cambios (ya cerrado).
- Artículo 2: Bárbara **ya pidió la indexación** (respuesta del 17 nov). `revisiones/a2` sigue en «cambios»: Lucia marca el ok cuando pueda; no bloquea.
- Las 9 URL de la tabla y los 2 posts que rehace el artículo 4 responden 200 con title, una H1, canonical propia, sin noindex y sin LOROPEPE ni «prueba
  gratis» (curl desde la nube, 20:10 Bali). `auditoria-web.py --rapido`: **200 URLs de los sitemaps, todas 200**.
- Brief del artículo 4: ya estaba (`BRIEFS[4]`, 15 nov). Bárbara lo leyó el jueves 19 (j2; dos preguntas a Peter sobre dónde estaba). Empieza el lunes 23.

### Enlaces (tablero: 76 tarjetas antes de la rutina, 82 después)
- Estados antes de la rutina: Contactado 18, Seguimiento 1 enviado 16, Respondió 9, Seguimiento 2 enviado 8, Rechazado 7, Enlace conseguido 7 (6 fichas
  + perfil de Qwoted), Por contactar 6, En negociación 5. **Fichas conseguidas: 6 de 10, sin cambios.** Re-registros hechos: Homeschool Hub Utah (17 nov) y
  020.co.uk (20 nov); Online Curriculum Directory, pendiente.
- Respuestas de la semana (7): **SBS en español** (Marcia, 16 nov): «mándame un email y seguimos»; es la entrevista a Lucia (mención, no enlace). **La
  Tundra** (16 nov): «envíalo a latundrarevista@gmail.com, te esperamos»: espera el artículo de 500 palabras sobre mantener el español de los niños en
  Londres. **OFTP Ontario** (Gayle Hanlon, 17 nov): «lo miramos y posiblemente añadimos el enlace y una descripción neutra». **ellaslist** (17 nov): la
  ficha gratuita la decide su equipo editorial; Lucia dio el teléfono el 16 nov. **MommyMaestra** (17 nov): en pausa por asuntos legales. **Expat.com**
  (Carole, 20 nov): media pack de pago; la respuesta de la tarjeta insiste en lo editorial. **Français dans le Monde** (Romain Jarry, 16 nov): Club des
  Partenaires o PubliPodcast, ambos de pago; la respuesta propone la entrevista editorial sin coste o nada.
- Pasadas a **Rechazado con motivo** por la rutina: **Club Hub UK** (solo fichas de pago: £49, £99 o £249) y **Français à Londres** (solo partenariats
  publicitarios, «même sans contrepartie financière» no publican gratis). Bárbara envía las respuestas que declinan (ya redactadas en las tarjetas).
- Tarjetas nuevas (6, redactadas por la rutina; contactos **sin verificar desde la nube**, cada tarjeta lo avisa): **Londres Accueil** (FR, club Parents &
  Kids; correo de comunicación de su folleto 2024-2025; riesgo: venden publicidad), **Accueil New York** y **Miami Accueil** (FR, red FIAFE, misma
  plantilla que Sydney y Melbourne Accueil; Miami cumple 30 años), y tres directorios por registro: **Toddle About** (RU, ficha de proveedor gratuita según
  su blog), **Kiddiehood** (Melbourne, una ficha estándar gratis 12 meses) y **Local Business Guide** (Australia, alta gratuita; prioridad baja).
  «Por contactar» con texto redactado: 10 (Dublin City Mum, Hoop, Mykidstime, SourceBottle + las 6 nuevas); Modulo y Online Curriculum Directory son
  registros sin correo. Descartados en la investigación: Ici Londres (cerró en 2020), Kletsheads (podcast terminado en nov 2023), Bilingual Avenue (sin
  episodios recientes visibles), Femmexpat y Bicultural Mama (sin contacto ni encaje claros), familyfun.ie (solo publicidad de pago).
- Vencidos para el lunes 23: **6 seguimientos 1** de los primeros mensajes del 16 nov (France-Amérique, Hispanic Mama, Kid World Citizen, Multicultural
  Kid Blogs, The Raising Bilinguals, Viva la Mami); registros por comprobar a los 14 días: The Homeschool Mom (13 nov), Happity (6 nov), Devenir Bilingue
  (2 nov; el formulario dio error el 17 nov y Peter redactó el correo a contact@: sin constancia de envío). Los seguimientos 2 de la tanda del 2 nov
  (Home Education Dublin, SBS français, Homeschool of 1, Thinktank, Latina Mom Legacy, Courrier Australien, Mamás Latinas, Mezzoguild, Mommy Poppins,
  Spanish Mama, Connection First) vencen entre el 24 y el 27 nov. BiliKids sigue En negociación desde el 2 nov: el borrador lleva «[enlace de Calendly]»;
  el enlace es el Caluu de Lucia (pregunta puesta).
- Fallo de datos en una tarjeta: MommyMaestra tenía la página a enlazar mal formada (dos URLs pegadas); no importa ya (en pausa).

### Preguntas a Peter (16 desde el 16 nov, 0 para Lucia) y «Preguntas para ti»
- Las 4 preguntas de Claude del 16 nov están **respondidas** (19 nov): artículo 2, «ya había solicitado indexación»; El Ibérico, pidió el OK al borrador de
  respuesta (es el de la tarjeta, Lucia lo dio por perfecto el 9 nov; **la rutina lo da por OK**: que lo envíe); acceso a Claude, «no, aún no he podido»
  (16 nov; el 20 sí usó la sesión del blog); directorios, «me han dado problemas para registrarme» (los re-registró el 17 y el 20).
- Peter, 16 conversaciones: Devenir Bilingue ×6 (cómo ver si la ficha está publicada, formulario con error, redactar el seguimiento y el correo), asuntos
  de correo para La Tundra, SBS y Français à Londres, Multicultural Kid Blogs (le pidió rellenar la página de promoción de pago: Peter la frenó, bien),
  France-Amérique (Facebook), URL de la versión en inglés del artículo 3, dónde pedir el enlace del artículo 2, qué es «ofrece el post a tres sitios» y
  dónde está el brief del artículo 4 ×2 (la segunda vez Peter no tenía el texto y la mandó a Semana: correcto, no inventó). Respuestas bien, sin inventar;
  sin cambios en `D.peter.reglas`. Dos dudas repetidas apuntan a la herramienta, no a Peter: el brief completo no se ve desde el chat de Peter y el paso
  «ofrece el post nuevo a tres sitios» no se entiende (anotado para la próxima versión del HTML, que decide Lucia).
- Nuevas en «Preguntas para ti» (5, de Claude, 23 nov): artículo 3 (quién publica los cambios, acceso a Claude), SBS (correo a Marcia), La Tundra (el
  artículo prometido), BiliKids (Caluu, no Calendly), Devenir Bilingue (¿se envió el correo?).

### Herramienta: v49 (22 nov)
`D.actualizado` 22 nov; series de padres (nov* 110 / 5.144) e IA (191 / 89) hasta el 22 nov; 30 búsquedas a 90 días (25 ago–22 nov); `compraSerie` con
la semana del 16 nov y notas por fila; «Qué páginas convierten» 25 ago–22 nov (29 filas, Organic + IA sumados por página); resultados de lo publicado
con el artículo 3 (antes/después); objetivos (posts 3/4, fichas 6/10, IA 191, padres 110 = objetivo); tareas (artículo 2 hecho, artículo 3 en curso,
mensajes y respuestas de la semana, re-registros); semana del 16 nov marcada como publicada («17 nov»); avisos (modo IA en inglés, Supermetrics desde el
22 jul 2025). BRIEFS sin cambios (el 4 ya estaba).

### Semana 48 (23–27 nov): «Artículo 4, borrador» + «Diluu en 10 datos»
- Lun: 6 seguimientos 1 (tanda del 16 nov); enviar lo pendiente de respuestas (SBS a Marcia, La Tundra: artículo, BiliKids: Caluu, declinar Club Hub UK y
  Français à Londres, Français dans le Monde y Expat.com: solo editorial); contestar las 5 «Preguntas para ti»; avisar a Daniel de los cambios del A3.
- Mar–mié: borradores ES y EN del artículo 4 (francés en casa) con el brief de la herramienta; cuando Daniel publique los cambios del A3, informe →
  «Revisar con Claude» → «listo» → indexar las dos URL.
- Jue: texto de «Diluu en 10 datos» y su FAQ para Lucia (27 nov).
- Vie: ronda de las 36 preguntas a las IA (la última a mano; incógnito y sin sesión) y dos fichas: Online Curriculum Directory y Toddle About (RU);
  seguimientos 2 de la tanda del 2 nov según venzan.
- Semana del 30 nov: publicar el artículo 4 (4 dic).

### Pendientes para Lucia
- **Artículo 3**: está publicado (17 nov) y verificado, pero los 4 cambios de la revisión (84/100) están guardados en local y sin publicar porque el Mac
  de Bárbara no tiene Node.js (y el 17 nov tuvo problemas de acceso a GitHub, «se lo paso a daniel»). Que Daniel (o tú) publique desde el repo del
  blog; después Bárbara saca el informe, pasa la revisión y pide la indexación. Si prefieres, se da el «listo» ya (los cambios son menores, como en el A2).
- **Acceso de Bárbara a Claude** (heyspanishuk@gmail.com): el 16 nov seguía sin entrar; el 20 sí usó la sesión del blog. Confirmar que está resuelto.
- **SBS en español**: Marcia (marcia.deossantos@sbs.com.au) quiere seguir por correo la entrevista contigo. Hace falta tu disponibilidad (Caluu) y, si la
  piden, bio y foto. La Tundra espera un artículo de 500 palabras (lo escribe Bárbara con Claude a partir del A3 ES, salvo que prefieras hacerlo tú).
- **El Ibérico**: sigue pendiente de tus declaraciones y de la fecha de entrega (Paco aceptó el reportaje sin tarifas el 10 nov). Bárbara envía la
  respuesta de la tarjeta (la rutina la ha dado por OK; era la que diste por perfecta el 9 nov).
- **Français dans le Monde** y **Expat.com** solo ofrecen pago; las respuestas de las tarjetas piden la vía editorial. Si contestan que no, se cierran.
  Club Hub UK y Français à Londres ya están en Rechazado (solo pago).
- **Hoop**: las credenciales de Zoho Vault siguen sin funcionar (desde el 9 nov).
- **Developer**: 301 de /blog/how-teach-kids-french-at-home-2/ y de /blog/best-spanish-learning-app-for-kids-2/ (siguen recibiendo impresiones).
  Enlace interno que falta: del post /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/ a /fr/cours-despagnol-pour-enfants-en-ligne/ con
  «quelles sont les meilleures classes d'espagnol en ligne pour enfants» (16 impresiones esta semana van al post, no a la página).
- **Herramienta (HTML, lo decides tú)**: Peter no ve el brief completo y Bárbara preguntó dos veces dónde estaba; el paso «ofrece el post nuevo a tres
  sitios» no se entiende. Dos cambios pequeños para la próxima versión.
- Entorno `diluu-meta-ads`: sigue sin abrir dominios de terceros (WebFetch falla). Las 6 tarjetas nuevas se hicieron con resultados de Google; Bárbara
  confirma cada contacto antes de enviar. Decisión pendiente desde el 9 nov.
- Supermetrics: Search Console ya solo desde el **22 jul 2025** (retrocede una semana cada semana: ventana móvil de 16 meses). La serie anterior se
  conserva con la lectura del 26 oct; no hace falta hacer nada.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente». Si la hoja ya no es la fuente de los estados, decirlo y la rutina deja de leerla.

### Para el registro del lunes
- SEO sem. 47: clics de padres 31 (1.540 impr.; sem. 46: 35); **1–22 nov 110, ya en el objetivo mensual de diciembre (110)**, ritmo ≈ 150, el mejor mes
  desde enero; sesiones desde IA 1–22 nov 191 (89 eventos clave), ritmo ≈ 260/mes frente a 220 de objetivo.
- Bárbara: 15 pasos; **artículo 3 publicado el 17 nov** (EN y ES), revisión 84/100 con 4 cambios menores hechos en local y sin publicar (sin Node en su
  Mac: lo publica Daniel); 13 primeros mensajes y 12 seguimientos; 7 respuestas (SBS en español quiere la entrevista a Lucia por correo; La Tundra espera
  el artículo; OFTP posiblemente añade el enlace; 4 solo con pago: Club Hub UK y Français à Londres → Rechazado); fichas 6 de 10; re-registros de 020 y
  Homeschool Hub Utah hechos.
- Semana 48: borrador del artículo 4 (francés en casa, brief listo), «Diluu en 10 datos» (27 nov), última ronda manual de las IA (27 nov), 6 seguimientos 1
  y 6 tarjetas nuevas (3 Accueil francófonos + 3 directorios, contactos sin verificar desde la nube). Bloqueo: publicar los cambios del A3 (Daniel).

## Semana 46 (9–15 nov 2026) · preparado el domingo 15 nov, 20:00–20:30 hora de Bali (WITA, UTC+8), rutina en la nube

Primera ejecución de la rutina en la nube sin intervención (domingo 20:00 Bali). Datos: base del artefacto (dias, revisiones, preguntas,
preguntasLucia, contactos, publicados, ia), Search Console y GA4 por Supermetrics, hoja de búsquedas, curl desde la nube. Sin Stripe ni
base de producción (no están en la nube). Artefacto publicado: **v48** (versión 1794745641-7b5c; la v47 de las 20:25 fue la misma rutina, antes de corregir las búsquedas del artículo 4).

### Qué hizo Bárbara (base del artefacto, `dias`)
- 16 pasos marcados (sem. 45: 17): lun l1–l6 (l3–l5 marcados el martes); mar m1, m2; mié x1–x3; jue j2 (marcado el viernes); vie v1, v3, v4, v6.
- Artículo 3: borradores ES y EN pedidos y repasados el 10 y el 11 nov en la sesión del blog (notas con las dos URL en localhost; «no he
  publicado nada», correcto: se publica del 16 al 20). El jueves 12 no hizo el repaso final con el brief (j1 sin marcar).
- Nota del viernes 13: «no pude avanzar con tareas que implicaban Claude y Claude blog» (no entra en Claude con heyspanishuk@gmail.com,
  pregunta a Peter del 13 nov); «me queda pendiente post nuevo y dos fichas, los intentaré avanzar el fin de semana». Enrichment.kids quedó
  publicada ese día (6.ª ficha).
- Enlaces, su mejor semana: 11 primeros mensajes nuevos (10 nov: Bilingual Kidspot, La Tundra, Melbourne Accueil, SBS en español, Spanish
  Playground; 13 nov: Club Hub UK, ellaslist, Français à Londres, MommyMaestra, Mother Tongues, Multilingual Parenting, The Homeschool Mom),
  10 seguimientos 1 (13 nov) y 4 mensajes por otra vía (Instagram ya con acceso).
- Sin URLs guardadas en pasos que cambian el blog (nada que verificar en `verificaciones`).

### Resultados
| Métrica | Sem. 46 (9–15 nov) | Sem. 45 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | **35** (1.532 impr.) | 38 (1.625) | Search Console, A 76 clics / 2.750 impr. − marca B 41 / 1.218; el 14 y el 15 nov aún pueden subir |
| Clics de padres del mes (1–15 nov) | **75** (3.381 impr.) | oct completo: 104 | Search Console; a ritmo de ≈ 150 en el mes, el mejor desde enero (objetivo dic: 110) |
| Sesiones desde asistentes de IA (1–15 nov) | **125** (ChatGPT 116, Gemini 9) · 44 eventos clave | 1–8 nov: 65 / 18 | GA4; 8,3 al día frente a 5,3 en octubre → ≈ 250 en el mes (objetivo 220) |
| Serie mensual | nov* 75 / 3.381 | oct 104 / 5.485 | Search Console A − B; Supermetrics ya solo lee desde el 15 jul 2025 (el 9 nov era el 9 jul): jun–jul 2025 conservan la lectura del 26 oct |

Búsquedas de padres que se mueven (9–15 nov, páginas de clases, sin marca): «cours de français pour enfants» 3 impr. en posición 12,7 y
«cours de français pour enfants de 7 ans» posición 7 (/fr/…7-a-9-ans/); «quelles sont les meilleures classes de français en ligne pour
enfants ?» 14 impr. en posición 1,4 (modo IA de Google) y la de español sale por primera vez con la página asignada (1 impr., posición 1);
«español preescolar» posición 10 y «aprender a leer desde cero» posición 10 (/es/lectoescritura…); «spanish for heritage speakers online
course» posición 9; «online spanish preschool» posición 20,5. Ninguna de las 68 filas tiene clics visibles: los 35 clics vienen de búsquedas
que Google oculta.

**Las 30 búsquedas a 90 días (18 ago–15 nov)**: «aplicaciones para aprender español niños» 1 impresión y **1 clic en posición 1** (artículo 2 ES);
«clases de español para niños de 3 a 5 años» 1 clic, pos. 9; «cours de français pour enfants de 7 ans» 29 impr., 1 clic, pos. 4,4;
«cours de français en ligne pour enfants» 15 impr., 2 clics, pos. 20,1; «spanish classes near me» 17 impr., 1 clic, pos. 28,6; «clases de español
para niños» 53 impr., 0 clics, pos. 36,2; «idiomas para niños» 37 / 0 / 40,4; «spanish classes london» 6 / 0 / 5,7. Las 16 restantes, 0 impresiones.
Hoja de búsquedas: sin cambios de estado (sigue con «Pendiente» en 24 filas; `D.queries` conserva los estados de la v42).

**Las 10 búsquedas de compra, semana del 9 nov** (`D.compraSerie`): «7 ans» pos. 7; «quelles… français» 1,4; «quelles… espagnol» 1 (la página
asignada, por primera vez); «online french classes for kids» 38,5 (su página; el post how-teach-kids-french-at-home también sale, en 62,5);
«clases de español para niños» la sigue ganando el artículo 1 ES (4 impr., pos. 32); «online spanish classes for kids» la enseña
/blog/best-online-spanish-courses-for-kids/ (4 impr., pos. 40); las otras 4 sin impresiones con su página.

### Publicaciones y revisiones
- Resultados de lo publicado (Search Console, lectura del 15 nov; tabla en la herramienta): artículo 1 ES a 28 días 140 impr. y **3 clics**
  (antes 105 y 0; posición 38,5 → 28,5); artículo 1 EN 121 impr., 1 clic (antes 328: sigue por debajo, posición 24 → 40); A1 FR 52 (antes 66).
  Libros ES (21 días): 128 impr., 2 clics, posición 34,9 → 19,7. Apps ES (18 días): 168 impr., 2 clics, posición 14 → 21. Apps EN: 3.837 impr.
  (213 al día frente a 95), 0 clics, posición 33; el duplicado -2 sigue recibiendo impresiones. Comparativa de francés (13 días): 8 impr.,
  posición 4,6, sin clics.
- Las 7 URL de la tabla y los 4 posts que se rehacen (A3 ES/EN y A4 ES/EN) responden 200 con title, una H1, canonical propia, sin noindex y
  sin LOROPEPE ni «prueba gratis» (curl desde la nube, 20:10 Bali). `auditoria-web.py --rapido`: **200 URLs de los sitemaps, todas 200**.
- Artículo 2: Bárbara contestó el 9 nov qué la frenó (la herramienta le dio «listo» con 86 y al reenviar bajó a 84 y volvió a pedir cambios).
  **Claude lo da por bueno** (84/100, cambios menores). La rutina no escribe en `revisiones`: Lucia marca el ok (o se hace desde la sesión del
  CMO) y Bárbara pide la indexación. Pregunta puesta en «Preguntas para ti».
- Artículo 3: en la semana prevista. Falta el repaso final con el brief (jueves) y publicar (16–20 nov) → informe → «Revisar con Claude» → «listo»
  → indexar. Riesgo: el acceso a Claude de Bárbara (viernes 13).
- **Brief del artículo 4 escrito y publicado** (`BRIEFS[4]`, 10.300 caracteres; semana del 23 nov): rehace /blog/how-teach-kids-french-at-home/
  (16 may–15 nov: 372 impr., 3 clics, pos. 21,5) y /es/blog/how-teach-kids-french-at-home/ (91 impr., 1 clic, pos. 17,4). Mapa de búsquedas:
  conserva «how to teach kids new languages» (15, pos. 11,2), «enseñar frances» y «como enseñar frances a niños»; las de «online french classes
  for kids» (11 impr., pos. 39–60) son de /french-classes-for-kids/: el post la enlaza y deja de competir. Duplicado
  /blog/how-teach-kids-french-at-home-2/ (32 impr.): pedir el 301. Competencia leída solo en los resultados de Google (la nube no abre
  sus webs): guías de vendedores en inglés (Outschool, Dinolingo, Studycat, Talk in French), casi nada para padres en español. Es el último
  artículo informativo del plan (decisión del 9 nov).

### Enlaces (tablero, 69 tarjetas tras la rutina)
- Estados antes de la rutina (63): Seguimiento 1 enviado 22, Contactado 14, Rechazado 7, Enlace conseguido 7, Por contactar 6, Respondió 4,
  En negociación 3. **Fichas conseguidas 6 de 10** (+ Enrichment.kids, 13 nov) + perfil en Qwoted.
- Respuestas de la semana: **El Ibérico** (Paco de la Coba, 10 nov): «cuando tengáis el reportaje, enviádnoslo y, si pasa el corte editorial,
  lo publicamos», sin tarifas. Bárbara escribió en «Preguntas para ti» que «piden pagar»: el texto guardado en la tarjeta no lo dice; se le
  pregunta. La tarjeta pasa a En negociación; el borrador de respuesta espera la fecha y las declaraciones de Lucia. **Devenir Bilingue**
  (Emmanuelle Labbé, 12 nov): ficha en su anuario ahora y volver a hablar en 4 meses (sí) o publirreportaje de 900 € (no); respuesta en
  francés redactada en la tarjeta, recordatorio para la semana del 9 mar 2027. **Homeschoolpicks** (9 nov): solo opciones de pago
  (500–2.500 $) → Rechazado con motivo. **Growing Up Bilingual** (125 $) → Rechazado con motivo (Bárbara declinó el 6 nov).
- Correcciones de la rutina: **020.co.uk, Homeschool Hub Utah y Online Homeschool Curriculum Directory vuelven a «Por contactar»** (Bárbara
  los pasó a Rechazado por error con el botón «la ficha no se ha publicado»; las fichas del 20 oct no aparecieron: hay que registrarse otra vez).
  **Expatica → Rechazado** (ficha de 299 € por país y año). The Raising Bilinguals: el aviso que vio Bárbara es un certificado caducado
  (ERR_CERT_DATE_INVALID): la vía pasa a Instagram.
- Tarjetas nuevas (6, redactadas por la rutina; contactos **sin verificar desde la nube**, cada tarjeta lo avisa): Multicultural Kid Blogs
  (artículo de invitada), Kid World Citizen (mención), **Viva la Mami** (podcast latino activo: entrevista a Lucia por Caluu), Hispanic Mama
  (artículo), Mykidstime y Dublin City Mum (directorios, Irlanda, francés primero). «Por contactar» con correo redactado: 10 (020, France-Amérique,
  Hoop, The Raising Bilinguals, SourceBottle + las 5 nuevas con correo); directorios por registro: Modulo, Homeschool Hub Utah, Online
  Curriculum Directory, Dublin City Mum.
- Vencidos: 13 seguimientos 2 de la tanda del 19 oct (seg. 1 el 2–5 nov, toca ya: Dublin Accueil, Expat.com, Express News, Homeschool.com,
  Macaroni Kid, OFTP, Oxford Brookes, Sydney Accueil, UFE, Lepetitjournal y Cathy Duffy sin respuesta desde el 23 oct) y BiliKids (En negociación
  desde el 2 nov, falta el enlace de Caluu). Hoop: el acceso de Zoho Vault no funciona (respuesta de Bárbara del 9 nov).

### Preguntas a Peter (12 desde el 9 nov, 5 para Lucia) y «Preguntas para ti»
- Las 12 preguntas del 9 nov están **todas respondidas** (9 nov, 22:00–22:40 Bali). Lo relevante: Hoop, credenciales de Zoho incorrectas;
  Happity, escribió a hello@ pidiendo cambiar la ficha; FLAM Dublin, enviado el 4 nov; Connection First y Spanish Mama, no hizo seguimientos
  porque el primero era por Instagram (ya hechos el 13); IA, línea base en incógnito y sin sesión (vale); The Raising Bilinguals, certificado.
- Peter: 12 conversaciones (brief del A3, «¿aún no se publica?», «¿lo publico?», El Ibérico ×2, acceso a Claude, MommyMaestra ×2, Mother Tongues,
  Expatica, ellaslist ×2). Respondió bien y sin inventar; pasó a Lucia lo que toca (dinero, accesos, teléfono, tercero). Un fallo de uso: Bárbara
  le pidió «guarda este mail» y Peter no puede escribir en la tarjeta (ella lo hizo). Sin cambios en `D.peter.reglas`.
- Nuevas en «Preguntas para ti» (4, de Claude, 16 nov): artículo 2 (listo e indexación), El Ibérico (¿otro correo con tarifas?), artículo 3 y
  acceso a Claude, los tres directorios que vuelven.

### Herramienta: v48 (15 nov)
`D.actualizado` 15 nov; series de padres e IA hasta el 15 nov; 30 búsquedas a 90 días; `compraSerie` con la semana del 9 nov y notas por fila;
«Qué páginas convierten» 18 ago–15 nov (29 filas, con las páginas de prueba marcadas como no padres); resultados de lo publicado; objetivos
(fichas 6/10, IA 125, padres 75); tareas (FLAM hecha, El Ibérico, 11 mensajes, re-registro de los 3 directorios); `BRIEFS[4]` y `A4.kw`/`aviso`.

### Semana 47 (16–20 nov): «Artículo 3, publicar»
- Lun: seguimientos 2 vencidos (13), enlace de Caluu a BiliKids, respuesta a Devenir Bilingue (tarjeta), contestar las 4 «Preguntas para ti»;
  repaso final del A3 con el brief si ya entra en Claude.
- Mar–mié: publicar el artículo 3 (EN y ES) con el OK en la sesión del blog → informe (`scripts/informe-revision.py`) → «Revisar con Claude» →
  «listo» → indexar. Indexación del artículo 2 cuando Lucia marque el ok.
- Jue: 5 correos nuevos (Viva la Mami, Multicultural Kid Blogs, Kid World Citizen, Hispanic Mama, Mykidstime), confirmando antes cada contacto.
- Vie: dos fichas: volver a registrar Online Homeschool Curriculum Directory y 020.co.uk; Dublin City Mum si sobra tiempo. Nota de la semana.
- Semana del 23: artículo 4 (brief ya en la herramienta) y «Diluu en 10 datos» (27 nov).

### Pendientes para Lucia
- **Acceso de Bárbara a Claude** con heyspanishuk@gmail.com: no entra desde el viernes 13; bloquea el repaso final y la publicación del
  artículo 3 (16–20 nov) y la indexación.
- **El Ibérico**: Paco acepta recibir el reportaje sin tarifas (10 nov). Faltan tus declaraciones (o entrevista) sobre niños que entienden
  español pero no lo hablan en Reino Unido y la fecha de entrega para el borrador de la tarjeta. Bárbara dice que «piden pagar»: se le ha
  pedido el correo; si llega con tarifas, se cierra.
- **Artículo 2**: Claude lo da por bueno (84/100). Marcar `revisiones/a2` en ok desde la herramienta (pestaña Semana) o desde la sesión del CMO;
  la rutina no escribe en esa colección.
- **ellaslist** (Australia) pide un teléfono de Diluu para la ficha del directorio: ¿cuál, o se deja vacío?
- **Hoop**: las credenciales de Zoho Vault no funcionan (Bárbara, 9 nov); revisar o resetear la cuenta de organizador (lucia@heyspanish.com).
- **Developer**: 301 de /blog/how-teach-kids-french-at-home-2/ → /blog/how-teach-kids-french-at-home/ y de /blog/best-spanish-learning-app-for-kids-2/
  → /blog/best-spanish-learning-app-for-kids/ (los duplicados siguen recibiendo impresiones).
- Entorno `diluu-meta-ads`: sigue sin abrir dominios de terceros (WebFetch y curl fallan; WebSearch sí funciona). Las 6 tarjetas nuevas y los
  briefs se hacen con resultados de Google sin abrir las páginas; Bárbara confirma cada contacto antes de enviar. Decisión pendiente desde el 9 nov.
- Supermetrics: Search Console ya solo desde el **15 jul 2025** (el 9 nov era el 9 jul); la rutina lo resolvió sola. Si sigue retrocediendo,
  la serie mensual anterior se queda con la lectura del 26 oct.
- Hoja «SEO Diluu · Búsquedas»: 24 filas siguen en «Pendiente» (estado que la herramienta ya no usa). Si la hoja deja de ser la fuente de los
  estados, decirlo y la rutina deja de leerla.

### Para el registro del lunes
- SEO sem. 46: clics de padres 35 (1.532 impr.; sem. 45: 38); 1–15 nov 75 frente a 110 de objetivo mensual (ritmo ≈ 150, el mejor desde enero);
  sesiones desde IA 1–15 nov 125 (44 eventos clave), ritmo ≈ 250/mes, por encima del objetivo de 220.
- Bárbara: 16 pasos; borradores del artículo 3 hechos (se publica 16–20 nov); 11 primeros mensajes y 10 seguimientos; fichas 6 de 10
  (+ Enrichment.kids); El Ibérico acepta el reportaje sin tarifas (faltan declaraciones y fecha de Lucia); Devenir Bilingue ofrece ficha gratis
  (sí) o 900 € (no); artículo 2 dado por bueno por Claude (Lucia marca el ok).
- Semana 47: publicar e indexar el artículo 3, 13 seguimientos 2, 5 correos nuevos (contactos sin verificar desde la nube), re-registro de
  3 directorios; bloqueo: acceso de Bárbara a Claude desde el 13 nov. Brief del artículo 4 ya en la herramienta.

## Semana 45 (2–8 nov 2026) · preparado el lunes 9 nov, 13:00 hora de Bali (WITA, UTC+8), a mano; completado por la rutina en la nube a las 19:52 y 20:45 Bali

La rutina seo-lunes del domingo no dejó registro: Lucia la lanzó el lunes 9 a las 09:22 Bali y se interrumpió en un permiso.
Esta entrada la escribe Claude en la sesión del CMO con los datos de la herramienta (base del artefacto), Search Console y GA4.
Lo que a las 13:00 quedaba sin hacer (correos de «Por contactar», refresco de `D.*`, salud de la web, comprobación de lo publicado) lo
completó la rutina en la nube por la noche: ver «Completado por la rutina en la nube» más abajo.

### Qué hizo Bárbara (base del artefacto, `dias`)
- 17 pasos marcados, como la semana anterior: lun l1–l5; mar e21, e22, m3, m4; mié x1; jue e43, j1, j2; vie v1, v3, v4, v6.
- No hechos: x2 (ofrecer el artículo 2 a tres sitios), La Tundra y los mensajes por Instagram (sin acceso), Hoop.
- URLs guardadas y comprobadas con curl el 9 nov (`verificaciones`): comparativa de francés (enlaza 4 veces a las páginas de
  francés); 3 posts enlazan al artículo 2 (online-language-classes-vs-apps ES, family-activities ES y EN); 2 posts FR enlazan a
  las páginas de francés (livres-francais, francais-vs-espagnol). Todo 200.
- Notas: lun 2 «ME FALTA AÑADIRLOS» con los 10 candidatos (los añadió el vie 6); mar 3 reenvió revisiones del A2 buscando 100 y
  lo dejó en «cambios»; jue 5 comparativa indexada, «no encuentro el brief del artículo 3», «ESTANCADA CON INSTAGRAM»; vie 6 nota vacía.

### Resultados
| Métrica | Sem. 45 (2–8 nov) | Sem. 44 | Fuente |
| --- | --- | --- | --- |
| Clics de padres (páginas de clases, prueba y precios, sin marca) | 38 (1.625 impr.; a las 13:00 se leyeron 37 / 1.552) | 21 (1.254) | Search Console, filtros A−B, lectura de las 20:45 |
| Clics totales A / marca B | 80 / 42 (impresiones 3.167 / 1.542) | — | Search Console, 2–8 nov |
| Sesiones desde asistentes de IA (1–8 nov) | 65 (ChatGPT 59, Gemini 6) · 18 eventos clave | octubre: 164 / 69 | GA4 |
Ritmo de IA 8 sesiones/día frente a 5,3 en octubre: noviembre apunta a ≈ 240, por encima del objetivo nuevo (220). Los dos
últimos días de Search Console pueden subir aún. Búsquedas que empiezan a dar clics: «clases de español para niños de 3 a 5 años»
(pos. 9, /es/espanol-para-preescolar/), «cours de français pour enfants de 7 ans» (pos. 5 y pos. 1 en la página FR de clases).

### Publicaciones y revisiones
- Comparativa de francés (/blog/online-french-classes-for-kids/): publicada el 3 nov, revisión 88/100 y «listo» el 5 nov, indexada.
- Artículo 2 (apps): publicado el 29 oct, revisión 84/100 el 3 nov en «cambios» con 5 cambios menores (uno «mantener», uno
  opcional, tres de una línea). Sigue sin «listo» ni indexación confirmada. Pregunta abierta a Bárbara (qué la frenó); Claude da
  el «listo» en cuanto conteste.
- Brief del artículo 3 (mi hijo entiende español pero no lo habla, EN+ES, 20 nov): escrito el 3 nov en local y **sin publicar
  hasta hoy** (ni Peter ni Bárbara lo veían el 5 nov). Publicado en la v41 con las 10 búsquedas de compra. Esta semana: borrador.

### Enlaces (tablero, 57 tarjetas)
- Fichas conseguidas 5 de 10 (Mum's Guide To, KidsActivities.ie, ActivityHero, French Morning y Yell, las dos últimas el 6 nov) +
  perfil en Qwoted. 11 seguimientos 1 enviados (2 y 5 nov) y 6 mensajes por otra vía.
- Respuestas: El Ibérico (Paco de la Coba pide la propuesta a su correo; Lucia da declaraciones; respuesta redactada el 9 nov),
  Growing Up Bilingual (125 $ por el enlace: no se paga; respuesta que declina redactada el 5 nov, envío sin confirmar).
- En negociación: BiliKids (falta mandar el enlace de reuniones caluu). FLAM Dublin: web limpia desde el 3 nov, respuesta final
  sin confirmar envío.
- Pasados a Rechazado el 6 nov sin motivo: 020.co.uk, Homeschool Hub Utah y Online Homeschool Curriculum Directory (los tres con
  alta gratuita; el último, prioridad alta con 8 competidoras dentro). Preguntado a Bárbara uno a uno.
- Sin seguimiento desde el 19 oct: Connection First y Spanish Mama. Happity contactada el 6 nov (falta el acceso de proveedor).

### Preguntas a Peter (11, 2 para Lucia)
Siete de enlaces (destinatarios y asuntos de OFTP, Mezzoguild, El Ibérico y Mommy Poppins; dónde dejar los sitios; si el paso de
sitios es solo listados gratis; correo de The Raising Bilinguals, que no envió por parecerle inseguro), una de revisión (de dónde
salen las URLs del A2) y dos para Lucia: no encuentra el brief del A3. Patrón: casi todo está escrito en la propia tarjeta.
Peter contestó bien y sin inventar.

### Herramienta: v41 (9 nov)
- Bloque **«Preguntas para ti»** en Hoy (colección `preguntasLucia`): Lucia o Claude preguntan ahí, Bárbara contesta en el día y
  puede pedir ayuda a Peter, que responde con el contexto de la herramienta. 12 preguntas abiertas el 9 nov (A2, 3 directorios,
  Hoop, Happity, FLAM Dublin, Connection First y Spanish Mama, Growing Up Bilingual, línea base de las IA, The Raising Bilinguals,
  El Ibérico). La rutina lee las respuestas.
- **Método fijo de preguntas a las IA** en el paso del viernes y en la guía: incógnito y sin sesión (ChatGPT, Perplexity); Gemini con
  cuenta de Google creada solo para esto y actividad desactivada; nunca la cuenta de Diluu ni la de Bárbara; una conversación por
  pregunta; anotar cuenta y país. Si la línea base del 30 oct se hizo con sesión, se repite.
- Reglas de Peter ampliadas con las dos cosas anteriores.

### Semana 46 (9–13 nov): «Artículo 3, borrador»
- Lun: contestar a El Ibérico (texto en la tarjeta), declinar Growing Up Bilingual, respuesta final a FLAM Dublin, enlace caluu a
  BiliKids, seguimiento 1 a Connection First y Spanish Mama, seguimiento 2 a los correos del 19 oct; leer el brief del A3;
  contestar las 12 preguntas de «Preguntas para ti». Contactos nuevos solo con correo redactado (hoy no lo tienen).
- Mar: La Tundra, Hoop y los mensajes parados por Instagram (Lucia da el acceso el 10 nov); borrador del A3 (EN primero).
- Mié: borrador ES y revisión en frío. Jue: repaso con el brief y seguimientos. Vie: France-Amérique (edición de febrero), nota.
- Arrastrado: «listo» e indexación del artículo 2.

### Completado por la rutina en la nube (lunes 9 nov, 19:52 y 20:45 Bali)
- Panel refrescado (`D.*`, v45 a las 19:52 y v46 a las 20:53, versión 1794228821-65ef): Search Console del 9 jul 2025 al 8 nov 2026 (Supermetrics ya no deja
  leer antes del 9 jul 2025; jun–jul 2025 se quedan con la lectura del 26 oct), GA4 del 1 al 8 nov, las 30 búsquedas a 90 días
  (11 ago–8 nov), la serie de las 10 búsquedas de compra (semana del 2 nov: «cours de français pour enfants de 7 ans» pos. 5;
  «cours de français en ligne pour enfants» pos. 48; «quelles sont les meilleures classes de français…» pos. 1,5; «online french
  classes for kids» pos. 50; las otras 6 no salieron con su página asignada), «Qué páginas convierten» (90 días) y los resultados de
  lo publicado hasta el 8 nov (la comparativa: 5 impresiones, posición 5, 6 días; el A1 completa sus 28 días el 16 nov).
- Clics de padres definitivos de la semana: **38 (1.625 impresiones)**; Search Console 2–8 nov, A 80 clics / 3.167 impr. menos
  marca B 42 / 1.542. Del 1 al 8 nov: 40 (1.847), frente a 110 de objetivo mensual en diciembre.
- Salud de la web (`auditoria-web.py --rapido`, 20:45 Bali): **200 URLs de los sitemaps, todas 200**.
- Lo publicado, con curl desde la nube (20:45 Bali): las 7 URL de la tabla de resultados y las 5 que guardó Bárbara el 4 y el 6 nov
  (enlaces al artículo 2 y a las páginas de francés) responden 200, con title, una H1, canonical propia, sin noindex, sin LOROPEPE
  ni «prueba gratis», y con 4–14 enlaces a páginas de clases o al artículo 2 cada una.
- Enlaces: 13 tarjetas en «Por contactar»: **10 con correo redactado** (6 nuevas del 6 nov redactadas el 9: Bilingual Kidspot, Français
  à Londres, France-Amérique · French Education Guide, Melbourne Accueil, SBS en español y Spanish Playground; La Tundra, The Raising
  Bilinguals y SourceBottle ya lo tenían; Hoop, redactado a las 20:50: pedir a organisers@hoop.co.uk que la ficha antigua de HeySpanish
  pase a Diluu) y 3 directorios con pasos de registro (Enrichment.kids, Modulo y The Homeschool Mom). LCA News pasó a Rechazado con
  motivo (duplicado de Le Courrier Australien). **Los 6 sitios nuevos y los 3 directorios no se pudieron abrir desde la nube** (el
  entorno solo resuelve diluu.com): cada tarjeta pide a Bárbara confirmar correo o formulario antes de enviar.
- Brief del artículo 3: ya está en la herramienta (BRIEFS[3], 10.500 caracteres) con el mapa de búsquedas del 9 may al 8 nov: los dos
  posts casi no tienen búsquedas visibles y las dos objetivo tienen 0 impresiones; el artículo las gana desde cero.
- «Preguntas para ti»: las 12 del 9 nov siguen abiertas a las 20:45 Bali (Bárbara empieza a las 09:00 de Chile = 21:00 Bali). Ninguna
  respuesta de «¿qué te frenó?» todavía. Hoja de búsquedas sin cambios desde la mañana: `D.queries` conserva los estados de la v42.

### Pendientes para Lucia
- Acceso a Instagram para Bárbara (10 nov). Declaraciones para El Ibérico si Paco acepta.
- Entorno de la nube `diluu-meta-ads`: abre diluu.com pero **no los dominios de terceros** (bilingualkidspot.com, francaisalondres.com,
  france-amerique.com, melbourneaccueil.com, sbs.com.au, spanishplayground.net, enrichment.kids, joinmodulo.com, thehomeschoolmom.com):
  la rutina no puede verificar contactos nuevos ni leer a la competencia para los briefs. Decidir: ampliar la lista de dominios del
  entorno (o quitar la restricción) o dejar esa verificación a Bárbara antes de enviar (lo que dicen hoy las tarjetas).
- Skill seo-lunes: la consulta mensual fija arranca el 26 jun 2025 y Supermetrics la rechaza (Search Console solo desde el 9 jul 2025);
  cambiar la fecha de inicio en la skill a 2025-07-09 (la rutina lo resolvió a mano esta vez).
- Artículo 2 en «cambios» desde el 3 nov (6 días, 84/100): Claude da el «listo» en cuanto Bárbara conteste la pregunta 1 de
  «Preguntas para ti».
- GitHub: el push de esta rutina sí llegó a `main` (commit e735f02, 20:55 Bali); el de las 19:52 se quedó en la sesión. La rutina en la
  nube ya hace las cinco salidas; queda verla correr sola el domingo 15 nov.

### Para el registro del lunes
- SEO sem. 45: clics de padres 38 (1.625 impr.; sem. 44: 21); 1–8 nov 40 frente a 110 de objetivo mensual; sesiones desde IA 1–8 nov
  65 (18 eventos clave), ritmo ≈ 240/mes, por encima del objetivo de 220.
- Bárbara: 17 pasos; comparativa de francés publicada, «listo» 88/100 e indexada; artículo 2 en «cambios» desde el 3 nov; fichas 5 de
  10 (+ French Morning y Yell); El Ibérico pide propuesta (respuesta redactada); 13 tarjetas por contactar listas (10 con correo).
- Semana 46: borrador del artículo 3 (brief en la herramienta), La Tundra, Hoop e Instagram el martes, 12 preguntas en «Preguntas para
  ti» por contestar; la rutina en la nube funcionó salvo el acceso a dominios de terceros (pendiente de Lucia).

## Semana 44 (26 oct–1 nov 2026) · preparado el lunes 2 nov, 14:00 hora de Bali (WITA, UTC+8)

**Pasos y notas de Bárbara** (colección `dias`): marcó 17 pasos, los cinco días con nota (la semana anterior marcó 8 de unos 19).
- Lunes 26: l1, l2, l3 (seguimientos) y l6 (brief del A2), marcados entre el 27 y el 30. Pidió la indexación del A1 ES
  («Se ha solicitado la indexación»). La del EN la frenó la cuota diaria de Search Console. El martes anota el EN y el
  FR como «ya indexada». Era el pendiente de la semana pasada: queda cerrado.
- Martes 27: m1 y m2 (borrador del A2 y cambios). ActivityHero: ficha publicada.
- Miércoles 28: x1, x2 y x3 (revisión en frío, versión EN y nota) y el primer paso de la comparativa (precios).
- Jueves 29: j1 (repaso con el brief) y el segundo paso de la comparativa. **El A2 está publicado en ES y EN el 29 oct**
  (dateModified 29 oct en las dos), una semana antes de lo previsto y sin la revisión de la página publicada.
- Viernes 30: v3–v6 y el último paso de la comparativa. Línea base de IA hecha (12 preguntas). En la nota deja los rangos
  de precios de la comparativa, comprobados el 30 oct.
- Dudas de sus notas: (1) no puede entrar en Facebook ni en Instagram (lo repite el 27, el 28, el 29 y el 30), así que no hace
  los seguimientos por otra vía; (2) dónde guardar las capturas de las respuestas de las IA; (3) el 28 dice que hizo la
  comparativa pero no sabe dónde dejarla; (4) cómo pegar el post de libros en «Revisar con Claude» para que puntúe
  bien (26 y 27 oct). La 4 ya la resuelve el flujo del 28 oct: el informe de la página publicada.

**Revisiones:** A1 en `ok` (Lucia, 22 oct). Libros en `ok` (Lucia, 28 oct, sobre la página publicada). **El A2 no tiene
revisión**: está publicado desde el 29 oct sin el «listo».

**Publicado y comprobado con curl (2 nov):** las tres URLs del A1, la de libros y las dos del A2 responden 200. Todas
tienen title, una sola H1 y canonical propia, y ninguna lleva noindex, LOROPEPE ni «prueba gratis». El A2 tiene el
title «Las mejores aplicaciones para aprender español para niños» (ES, ≈ 2.100 palabras) y «Best Spanish Learning Apps
for Kids: By Age and Price» (EN, ≈ 2.300). La comparativa de francés **todavía no está en la web**:
/blog/online-french-classes-for-kids/ sigue con el post antiguo (no nombra a Preply, italki ni Outschool) y se publica
el martes 3. Ninguno de los pasos de la semana pedía URL, así que no hay verificaciones nuevas en la base.

**Resultados (Search Console; «ahora» va hasta el 1 nov):**

| Post | Antes (28 d) | Ahora | Clics | Posición antes → ahora |
| --- | --- | --- | --- | --- |
| A1 ES | 105 impr. | 60 (18 días) | 0 | 38,5 → 25,1 |
| A1 EN | 328 | 58 (18 días) | 0 | 24,4 → 51,5 |
| A1 FR | 66 | 29 (18 días) | 0 | 37,0 → 29,8 |
| Libros ES | 81 | 33 (7 días) | 0 | 34,9 → 29,9 |
| A2 ES (apps) | 92 | 18 (4 días) | 0 | 14,1 → 8,4 |
| A2 EN (apps) | 2.647 | 730 (4 días) | 0 | 32,3 → 33,0 |

En impresiones al día: el A1 EN baja de 11,7 a 3,2 aunque ya está indexado, y sigue en la posición 51. Es la peor señal
del trimestre en el blog. El ES se mantiene (3,8 → 3,3) y mejora de posición. Libros sube de 2,9 a 4,7. El A2 EN sube
de 95 a 183, pero ya subía antes de publicar porque hereda las impresiones del -2, que redirige desde el 22 oct; la
posición no se ha movido (33). El A2 ES entra en el top 10 (8,4). Con 4 a 7 días de datos no hay conclusiones. El post
de EE. UU. sale de la tabla porque redirige a /spanish-classes-for-kids/ (decisión del 26 oct).

**Enlaces** (37 tarjetas): 17 contactadas, 4 respondieron (Le Petit Journal, BiliKids, Cathy Duffy y FLAM, sin cambios), 4
«enlace conseguido», 11 por contactar (9 con correo y 2 fichas: Happity y Hoop) y 1 rechazada. Las 4 conseguidas,
comprobadas:
- Mum's Guide To: enlace nofollow a /spanish-classes-for-kids/.
- ActivityHero: ficha publicada el 27 oct; el enlace a diluu.com solo aparece en los datos que carga con JavaScript.
- KidsActivities.ie: ficha publicada, pero en la página no aparece ningún enlace a diluu.com.
- Qwoted: perfil de experto. No es un enlace de un medio y no cuenta para los 8.

Fichas: 3 de 10. Enlaces de medios: 0 de 8. **Vencidos:** a ninguno de los 12 correos del 19 oct se le ha registrado el
seguimiento 1, que tocaba el 26 oct (Bárbara marcó l3, pero el tablero no lo recoge en ninguna tarjeta), y hoy les toca el
seguimiento 2. Las 5 fichas enviadas el 20 oct (020, Yell, French Morning, Online Curriculum Directory y Homeschool Hub Utah)
se comprueban mañana, 3 nov. No hacen falta correos nuevos: las 9 tarjetas por contactar que no son fichas ya lo llevan, y
con 11 por contactar no se añaden candidatos (la semana pasada Lucia pidió además que no hubiera contactos nuevos).

**Clics de padres** (regla del 26 oct: por página, sin marca):
- Semana del 26 oct al 1 nov: 21 clics y 1.254 impresiones (19–25 oct: 20 y 1.246).
- Octubre completo: **104 clics** y 5.485 impresiones, frente a 101 en septiembre y 143 en octubre de 2025. El objetivo
  de diciembre es 110 y el de marzo, 150.

La serie de agosto de 2025 a septiembre de 2026 coincide con la del 26 oct. Search Console ya no deja leer antes del 2 jul
de 2025, así que junio y julio de 2025 se quedan con la lectura anterior. Búsquedas sin marca con clics o en el top 10:
- «cours de français en ligne pour enfants»: 2 clics, posición 4,3.
- Modo IA de Google: «quelles sont les meilleures classes de français en ligne pour enfants ?» (23 impr., pos. 2,1) y
  la de español (17 en posición 1 con /fr/espagnol-pour-la-maternelle/ y 13 en 4,9 con
  /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/).
- «cours de français pour enfants de 7 ans» (5; 4) y «cours espagnol enfant en ligne» (1; 1).

**GA4 (octubre completo):**
- Asistentes de IA: **164 sesiones y 69 eventos clave** (ChatGPT 139, Gemini 22, Perplexity 2, Copilot 1; septiembre:
  135 y 44). Superan ya el objetivo de diciembre (150). La página que más recibe es /french-classes-for-kids (29 sesiones
  y 18 eventos).
- Orgánico en páginas de padres: ≈ 389 sesiones y 140 eventos (septiembre: 145), 73 de ellos en
  /french-classes-for-kids. Hay 735 sesiones orgánicas con la página de entrada «(not set)» que no se pueden repartir.

**IA, línea base (`ia/2026-10`, 30 oct):** Diluu sale en 7 de las 12 preguntas en al menos un asistente y en 10 de las 36
respuestas. Por asistente:
- ChatGPT, 5 de 12, siempre en el top 3: niño de 6 años que entiende pero no habla, francés en Irlanda, «mejores clases
  de español online para niños» y las dos de francés nuevas.
- Perplexity, 5 de 12 (3 en el top 3).
- Gemini, 0 de 12.

Objetivo: +2 respuestas en diciembre.

**Salud de la web (rápida):** 204 URLs en los sitemaps. 4 no dan 200 directo, todas ya en el encargo al developer (sección
0.7): /fr/french/, que redirige a la página de francés, y los tres formularios de referidos, que acaban en un Google Form
cerrado.

**Pieza siguiente:** esta semana el A2 está en fase «publicar», pero ya está publicado. Lo que queda es revisar la página
publicada hasta el «listo», indexar, enlazarla desde otros posts y ofrecerla a tres sitios. El A3 (borrador desde el 9 nov) no
tiene brief: se prepara el domingo 8. El brief solo se hace cuando la pieza entra en borrador la semana siguiente.

**Tareas de la semana del 2 nov:**
- Lunes: seguimientos de enlaces (los 12 correos del 19 oct van con retraso) y revisión SEO del A2 sobre la página publicada.
- Martes 3: publicar la comparativa y revisarla hasta el «listo». Comprobar las 5 fichas del 20 oct.
- Miércoles 4: La Tundra por Instagram, si Bárbara ya tiene acceso. Enlazar el A2 desde otros posts.
- Viernes 6: dos fichas de directorio (Happity y Hoop).
- Pendiente: pedir la indexación de libros y, con el «listo», la del A2.

### Pendientes para Lucia
1. **Artículo 2 publicado sin el «listo».** Bárbara lo publicó el 29 oct en ES y EN, una semana antes del plan, y no hay
   revisión en la base. La página está bien en lo básico (200, title, una H1, canonical, sin LOROPEPE), pero nadie ha
   comprobado los datos de las apps ni los precios. Esta semana hay que pasarlo por el informe y «Revisar con Claude» antes
   de indexarlo. No hace falta tu OK, pero conviene que sepa que el orden es revisar y después publicar.
2. **Acceso a Facebook e Instagram:** Bárbara lo pide en cuatro notas seguidas (27–30 oct). Sin acceso no hace los
   seguimientos por otra vía, y La Tundra va por Instagram el miércoles 4. ¿Le das acceso o quitamos «otra vía» de sus
   tarjetas?
3. **Capturas de las IA:** pregunta dónde guardarlas. Una opción es una carpeta compartida (Drive). Otra es no guardarlas,
   porque la herramienta ya registra si salimos y en qué puesto.
4. **Comparativa de francés: precios de Preply.** En su nota del 30 oct pone «35–60 $ por clase de 50 min (tu hoja)», muy
   por encima del rango de partida (3–40 $), y no dice haberlo comprobado en la web de Preply. Por la regla del 28 oct, lo que
   no se pueda ver en una web pública se quita. La revisión del martes debería comprobarlo. italki y Outschool sí
   están comprobados en su web.
5. **Seguimientos de enlaces sin registrar:** 12 tarjetas siguen con el último contacto del 19 oct. O no se han enviado o
   no se pulsó el botón. Preguntar a Bárbara cuál de las dos.
6. **Siguen abiertos de la semana pasada:** FLAM (decisión prevista el 7 nov), BiliKids (¿Zoom o descartar?) y
   KidsActivities.ie, cuya ficha no lleva enlace a diluu.com (¿se puede añadir la web en la ficha?).

### Para el registro del lunes
- SEO semana 44: 17 pasos marcados (8 la anterior). A1 indexado. El A2 se publicó el 29 oct sin el «listo» (se revisa esta semana) y la comparativa sale el 3 nov. Línea base de IA: Diluu en 7 de 12 preguntas y en 10 de 36 respuestas (Gemini 0).
- Enlaces: 3 fichas de 10 y 0 enlaces de medios de 8. Los seguimientos de los 12 correos del 19 oct no constan. Bárbara no tiene acceso a Facebook ni a Instagram.
- Clics de padres: 104 en octubre (objetivo de diciembre: 110; sep 101) y 21 esta semana. IA: 164 sesiones y 69 eventos en octubre, ya por encima del objetivo de diciembre (150).

## Semana 43 (19–25 oct 2026) · preparado el lunes 26 oct, 13:00 hora de Bali (WITA, UTC+8)

**Pasos y notas de Bárbara** (colección `dias`): marcó 8 de unos 19 pasos.
- Lunes 19: l1 y l2 (ver el tablero y contestar), marcados el 21 y el 23. Ese día hizo 15 contactos (el plan pedía 5).
- Martes 20: m1 (revisión del artículo 1) y m3 (primera publicación), marcados el 21. **m2 (pedir la indexación) sin hacer.**
  En su nota del viernes lo deja «pendiente por problema de indexación», sin explicar cuál es el problema.
- Miércoles 21: x1 (mejorar el post de libros). x2 (revisión) y x3 (publicar) sin marcar.
- Jueves 22: no marcó nada (mensajes por otra vía, contactos nuevos y enlaces a las páginas de clases) ni escribió nota.
- Viernes 23: v3, v4 y v6. v0 (fichas de directorio), v1 y v5 sin marcar. Las 7 fichas ya se habían enviado el 20 oct.
- Dudas de sus notas: ActivityHero le pide tarjeta en todas las opciones (Lucia le había dicho el 22 oct que la ficha es
  gratis). En Qwoted ha creado el perfil, pero no sabe a quién escribir. BiliKids quiere una reunión con Lucia. FLAM
  (ver abajo).

**Revisiones:** artículo 1 en `ok` (Lucia, 22 oct). En el post de libros, la revisión de Claude del 21 oct pide cambios
(72/100). Sigue sin publicar y no hay ninguna revisión pendiente de Lucia.

**Publicado y comprobado con curl (26 oct):** las tres URLs del artículo 1 y
/blog/online-spanish-classes-for-kids-usa/ responden 200. Todas tienen title, una sola H1 y canonical propia, y
ninguna lleva noindex, LOROPEPE ni «prueba gratis». La primera publicación ya está en la web: dateModified del 20 oct,
enlace «online Spanish classes for kids» a /spanish-classes-for-kids/ y botón de prueba a /trial-sp/. La verificación
`2026-10-13_a5` pasa a ok. El post de libros sigue con dateModified del 4 sep (sin publicar).

**Resultados (Search Console):**

| Post | Antes (28 d) | Ahora | Clics | Posición antes → ahora |
| --- | --- | --- | --- | --- |
| A1 ES | 105 impr. | 25 (11 días) | 0 | 38,5 → 24,4 |
| A1 EN | 328 | 32 (11 días) | 0 | 24,4 → 56,0 |
| A1 FR | 66 | 17 (11 días) | 0 | 37,0 → 38,5 |
| EE. UU. (enlace a clases) | 162 | 19 (6 días) | 0 | 21,2 → 28,9 |

En impresiones al día, el A1 EN cae de 11,7 a 2,9 y el ES de 3,8 a 2,3. Con 11 días y sin indexación pedida no se puede
concluir nada, pero el EN es la señal que hay que vigilar. Los 28 días completos se leen el 16 nov.

**Enlaces** (32 tarjetas): 19 contactadas (12 por correo el 19 oct, 7 fichas de directorio el 20 oct), 4 respondieron
(Le Petit Journal, BiliKids, Cathy Duffy y FLAM Dublin), 1 enlace conseguido (Mum's Guide To, ficha con enlace a
diluu.com; cuenta como directorio), 1 rechazada (CourseHorse) y 8 por contactar (5 con correo y 3 fichas). Ninguna
respuesta trae enlace: Le Petit Journal pide 150 € (de pago, no se sigue), Cathy Duffy no reseña clases en directo,
BiliKids propone derivarse familias entre las dos y FLAM reclama por su marca. Para esta semana: el seguimiento 1 de
los 12 correos del 19 oct vence hoy, 26 oct (día 7), y la comprobación de las 7 fichas toca el 3 nov (día 14).
Esta noche se han añadido 5 tarjetas a «Por contactar», ya verificadas y con el correo redactado; con ellas hay 10
tarjetas con correo. Son The Raising Bilinguals Podcast y The Latina Mom Legacy (EE. UU.), El Ibérico (Londres), y SBS
Français y Le Courrier Australien (Australia). Le Courrier tiene prioridad baja porque puede ser de pago. No se ha
encontrado ningún sitio francés válido en Irlanda ni en Reino Unido.

**Búsquedas de padres** (regla del panel): semana 19–25 oct, 0 clics y 142 impresiones (12–18 oct: 0 y 192). Del 1 al
25 oct, 1 clic y 725 impresiones (septiembre: 1 y 555). El objetivo de diciembre es 25 clics al mes. Lo único en el top
10 son búsquedas del modo IA de Google: «quelles sont les meilleures classes d'espagnol en ligne pour enfants ?» (25
impr., pos. 5,5), la de francés (16; 2,3), «cours de français pour enfants de 7 ans» (6; 3,3) y «¿cuáles son las
mejores aplicaciones para aprender español para niños?» (4; 9,8). La serie mensual se ha recalculado entera con la
misma consulta: junio de 2025 empieza el 26 jun por el límite de 16 meses.

**GA4 (1–25 oct):** desde asistentes de IA, 114 sesiones y 36 eventos clave (ChatGPT 92, Gemini 21, Copilot 1;
septiembre entero: 135 y 44). Del 1 al 18 oct había 65 y 14, así que la semana del 19 al 25 suma unas 49 sesiones. Las
páginas de padres en orgánico llevan ≈ 338 sesiones y 134 eventos clave (septiembre: 145 eventos), de los que 72 son de
/french-classes-for-kids.

**IA:** no existe `ia/2026-10`, así que no hay línea base. Bárbara la hace el 30 oct.

**Pieza siguiente:** el artículo 2 (apps) está en borrador esta semana y el brief ya existe (`BRIEFS[2]`). Búsquedas
refrescadas (26 abr–25 oct): «¿cuáles son las mejores aplicaciones…?» 66 impr., pos. 10,2, y «best spanish app for kids»
46, pos. 40. El duplicado /blog/best-spanish-learning-app-for-kids-2/ ya redirige con un 301 al principal, igual que
el -2 del artículo 1, así que no hay que pedir nada al developer (aviso actualizado en la herramienta).

**Tareas de la semana del 26 oct:** lunes, seguimientos de enlaces; martes y miércoles, borrador del artículo 2 (ES y
EN); pedir la indexación del A1 (arrastrado); publicar el post de libros con el «listo»; 30 oct, línea base de IA
(10 preguntas); Mommy Poppins el 28 oct y Mamás Latinas el 29.

### Pendientes para Lucia
1. **FLAM: reclamación de marca (urgente).** La federación FLAM Monde escribió a través de FLAM Dublin. Dice que «FLAM»
   es una marca registrada del Estado francés (EUIPO, desde agosto de 2023), que solo pueden usarla asociaciones sin
   ánimo de lucro, y pide quitar la mención o lo notificará al MEAE y a la AEFE. Diluu tiene la página
   /fr/cours-flam-en-ligne: responde 200, con el title «Cours FLAM en Ligne…» y 46 menciones a «FLAM» (curl, 26 oct),
   y en octubre trajo 3 sesiones orgánicas. Bárbara, con buen criterio, no ha contestado. Hace falta
   decidir: quitar o redirigir la página y las menciones (web, blog, anuncios) y quién responde y cuándo. El borrador
   que hay en la tarjeta se compromete a una fecha y además vuelve a ofrecer contenido, así que no conviene enviarlo tal
   cual.
2. **BiliKids (Rebeca Imberg):** propone que las dos partes se deriven familias y pide un Zoom con la persona encargada,
   por la mañana en hora de Europa. ¿Lo haces tú o lo descartas?
3. **Indexación del artículo 1:** sin pedir desde el 20 oct, por un «problema de indexación» que Bárbara no explica.
   Preguntarle qué le sale. El EN va de 11,7 a 2,9 impresiones al día.
4. **ActivityHero:** a Bárbara le pide tarjeta en todas las opciones. O le dices dónde está la opción gratis o se
   descarta.
5. **Qwoted:** tiene el perfil creado pero no sabe a quién escribir. Hay que explicarle que no se manda correo: se
   responde a las peticiones de periodistas desde la plataforma (2 al mes con el plan Basic).
6. **HTML de la herramienta sin publicar:** en local, `dashboard/seo-diluu.html` lleva un cambio de otra sesión
   (12 preguntas a las IA en vez de 10, «añadidas el 26 oct») que no está en la web. Esta rutina ha publicado la
   versión 33 con el HTML vivo y solo los datos nuevos. Si el cambio es tuyo, publícalo desde esa sesión.

### Para el registro del lunes
- SEO semana 43: 8 de unos 19 pasos marcados. La primera publicación ya está en la web, pero falta la indexación del A1 y el post de libros sigue sin publicar (pide cambios, 72/100).
- Enlaces: 19 contactos, 4 respuestas, 1 ficha con enlace (Mum's Guide To) y 0 enlaces de medios. FLAM reclama por el uso de su marca: decisión de Lucia.
- Búsquedas de padres: 0 clics esta semana y 1 en octubre (725 impr.). IA: 114 sesiones y 36 eventos del 1 al 25 oct (objetivo de diciembre: 150).
