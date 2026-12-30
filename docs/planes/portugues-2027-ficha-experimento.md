# Portugués 2027: ficha del experimento de lanzamiento

Aprobada por Lucia el 24 nov 2026 (≈ 22:00 Bali). Contexto y cifras: docs/analisis/nuevas-lineas-2027-2026-11-24.md.
Lo previo de creatividades está en el proyecto FACEBOOK ADS (`informes/portugues-2027-que-replicar.md`, 4 nov).

| Campo | Valor |
| --- | --- |
| Hipótesis | Las familias de la diáspora de lengua portuguesa compran clases en directo para sus hijos a un coste por prueba parecido al de español |
| Periodo | 1 ene – 31 mar 2027 |
| Presupuesto máximo | **Sin tope** (Lucia, 11 dic; antes £3.000 de medios aparte de los £22.000 de enero). El gasto total de todas las campañas se reparte según dónde salga más barata la prueba pagada |
| Métrica de éxito | Coste por prueba pagada ≤ £45 **y** ≥ 25 familias nuevas en el trimestre |
| Fecha de revisión | 6 abr 2027 |
| Variante y mercados | Portugués de Brasil. Dos campañas: EE. UU. y Europa (Lucia, 10 dic). **Europa = todos los países menos Portugal** (Lucia, 18 dic); se lee por país. Búsqueda de Google en portugués, sí (Lucia, 18 dic) |
| Gasto diario | £20 al día en EE. UU. y £20 al día en Europa, para comparar el coste de adquisición (Lucia, 11 dic). **Sin límite de gasto diario ni punto de lectura por importe; se mira cada día** (Lucia, 18 dic) |

## Arranque: 29 dic 2026 (Lucia, 26 dic; antes 31 dic)

**26 dic: las dos campañas están creadas y programadas para el martes 29 dic a las 00:00 de Londres (08:00 Bali)**,
con el OK de Lucia: EE. UU. `120251904434940115` y Europa (30 países sin Portugal) `120251904962670115`, £20 al día
cada una, 4 anuncios por campaña, los 8 en revisión de Meta. Detalle y lo que puso Claude sin confirmar, en
decisiones.md (26 dic). El calendario de abajo es el del 22 dic, con lo que cambia:

| Fecha | Qué |
| --- | --- |
| Mié 23 dic | utm comprobado en Stripe: alguien llega al paso de pago de `/trial-pt/` desde un enlace con utm y Claude lee el intento (`landing`, `utm_campaign`, `utm_id`). El 22 dic no hay ninguno |
| Jue 24 dic | ~~Piezas y textos elegidos y convención de utm fijada~~: **hecho el 24 dic**, ver «Piezas del arranque» |
| ~~Lun 28 dic~~ Sáb 26 dic | ~~Dos campañas creadas en Meta con inicio programado el 31 dic~~: **hecho el 26 dic, con inicio el 29 dic**. Margen de tres días para la revisión de Meta y una segunda vuelta si rechaza algo |
| Lun 28 dic | Anuncios aprobados (se mira el 27–28) y reserva de prueba de punta a punta, con huecos de enero visibles con horario de Europa y de EE. UU. (antes, 29–30 dic; fecha de Claude) |
| Mar 29 dic | Arranque (08:00 Bali) y lectura diaria (pruebas de Stripe con `landing = /trial-pt/`) |
| Mié 30 dic | ~~Búsqueda de Google preparada~~ (creada en pausa el 29 dic; **encendida el 30 dic, ≈ 21:53 Bali**, con el OK de Lucia: empieza a servir el 31 dic) |
| Jue 14 ene | Primera lectura a 14 días y decisión sobre Japón, Australia y Canadá (los 14 días se cumplen el 11 ene; se queda en el jueves 14, de Claude) |

Profes (Lucia, 22 dic): Evelyn cubre Europa con su disponibilidad de enero; otra profe pondrá la suya para EE. UU.
La página «Diluu Português» ya sale en la cuenta act_2456974117647730 (22 dic), sin Instagram vinculado.

## Piezas del arranque (Lucia, 24 dic)

Las mismas cuatro piezas en las dos campañas, para comparar país y no anuncio. Filas de la pestaña «VIDEOS A REPLICAR
EN 🇵🇹» del tracker de creativos.

| Pieza | Fila | Original y dato (tracker, leído el 24 dic) |
| --- | --- | --- |
| Vídeo «nunca foi útil» | 2 | Britney V1: 258 reservas a £53; matriculan 72 de 193 familias (base de producción) |
| Vídeo «Minha meta para 2027», hasta el 30 ene | 17 | Sin dato: el original 226 lleva £70 y 2 reservas |
| Cartel «Buscamos pais» | 12 | 133: 27 reservas a £45 |
| Cartel en inglés «Portuguese classes for kids» | 13 | 174 (francés): 17 reservas a £49. Versión USD en EE. UU. y EUR en Europa (de Claude, sin confirmar) |

- Texto de cada anuncio: el de Evelyn (columna H). Titular, con su visto bueno: «Aulas de português ao vivo para
  crianças de 4 a 12 anos». Destino `https://diluu.com/trial-pt/`.
- Primer relevo (de Claude, sin confirmar): vídeo «…responde no idioma de onde vocês vivem» (3) y cartel «Oi, vovó!»
  (14). Fuera: «50 países» (9), porque afirma que 2.000 familias decidieron no perder el portugués.
- Utm: la plantilla de la cuenta
  (`utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{adset.name}}&utm_term={{ad.name}}&utm_id={{campaign.id}}`).
  Campañas `PT — Prospecting — USA — Compra de prueba` y `PT — Prospecting — Europa — Compra de prueba`; anuncios
  `PT <pieza> (fila N) - <video|imagen> - <USA|Europa>`, sin «+», tildes ni emojis. En Stripe: `landing = /trial-pt/`,
  campaña por `utm_id`, anuncio por `utm_term`, país por el del pago.
- La primera lectura (14 ene) es por campaña y por país: con ≈ 4–6 pruebas por campaña no se lee anuncio a anuncio.
- Las piezas que se usen se pasan a la pestaña CREATIVOS del tracker al crear los anuncios (Lucia, 24 dic).

## Cómo se mide

- **Coste por prueba pagada** = gasto de las campañas de portugués (Meta, y Google si se abre) ÷ pruebas pagadas de Stripe
  con el utm de portugués. Nunca con el píxel. Referencia en español: £27–42 por prueba (semanas 41–46 de 2026).
- **Familias nuevas** = suscripciones de Stripe creadas entre el 1 ene y el 31 mar con curso de portugués y vivas el 31 mar
  (el mismo criterio que el guardrail de Meta). La base de producción se anota como contraste.
- A £45 por prueba, £3.000 dan ≈ 67 pruebas y, con el 45 % de conversión de español, ≈ 30 familias.
- Ninguna lectura con menos de 14 días de datos.
- **Sin tope desde el 11 dic.** Arranca a £20 + £20 al día y después se mueve con el resto de campañas, dentro de la regla
  de tres tramos (CAC de medios de Stripe ≤ £65 subir, como mucho un 20 % por semana; £65–73 mantener; > £73 bajar un 15 %).
- **Misma vara para comparar campañas:** gasto de la campaña ÷ pruebas pagadas de Stripe con el utm de esa campaña. Con
  esa vara Meta salió en noviembre a ≈ £65 por prueba (£19.169 ÷ 297 pruebas con utm de Meta); los £27–42 del registro
  semanal dividen el gasto de Meta entre todas las pruebas pagadas, también las orgánicas. Portugués no tiene orgánico:
  comparado con los £27–42 parecería caro sin serlo.
- **Prueba barata no es familia barata.** Portugués no tiene dato de conversión de prueba a curso. A £45 por prueba y con
  el 45 % de español, la familia sale a £100 solo de medios (2,3:1 con LTV12 £248 y £10 de ventas); para 3:1 con ese 45 %
  la prueba tendría que costar ≤ £33. **Lucia, 18 dic: sin límites, para aprender más rápido, y se mira cada día**
  (queda retirada la propuesta de Claude de no pasar de £40 al día hasta tener ≥ 30 pruebas y de leer la ficha a los
  £3.000). Es una excepción al guardrail de «presupuesto máximo en todo experimento»; el único freno es la regla de tres
  tramos, que se calcula con el CAC de toda la cuenta: portugués puede perder dinero sin que la regla lo note, así que la
  lectura diaria lleva su propia cuenta (gasto, pruebas pagadas de Stripe con su utm y coste por prueba, por campaña y
  por país, y el acumulado). Con £40 al día sale como mucho una prueba al día: un día sin pruebas no dice nada.
- **Comparación EE. UU. frente a Europa:** £1.500 por campaña son ≈ 33 pruebas pagadas a £45 y ≈ 15 familias por lado. Se
  compara el coste por prueba pagada de Stripe por campaña (utm propio) y solo cuenta una diferencia grande (£35 frente a
  £55 serían 43 pruebas frente a 27); el CAC por familia, con ≈ 15 por lado, es orientativo. La campaña de Europa se lee
  por país (`Countryname`): si un país se lleva más del 60 % del gasto, lo que se ha probado es ese país.

## Qué se decide el 6 de abril

- **Cumple las dos:** portugués pasa al presupuesto regular, con los guardrails de Meta, y se abre el test de italiano en el
  tercer trimestre (landing + £1.000).
- **Prueba ≤ £45 pero menos de 25 familias:** el problema está entre la prueba y el curso (horarios, profes, seguimiento de
  ventas); se corrige eso antes de poner más medios.
- **Prueba > £45:** una ronda más de dos semanas con otras creatividades o mercado; si sigue por encima, se para y se deja
  en orgánico.

Aviso: el francés sumó 12, 19 y 34 plazas nuevas en sus tres primeros trimestres y 127 en el cuarto. El 6 de abril se decide
si seguir invirtiendo, no el tamaño final de la línea.

## Pendiente antes del primer anuncio

- ~~Mercados y variante de la lengua~~: Brasil, EE. UU. y Europa (10 dic).
- ~~Lista de países de la campaña de Europa~~: **todos los países de Europa menos Portugal** (Lucia, 18 dic), y se ve
  dónde convierte mejor. Sustituye a la propuesta de Claude (Reino Unido, Alemania y España), que dejaba fuera más de la
  mitad del público: ver «Tamaño del público en Meta».
- ~~Segmentación en Meta~~: **«Lived in Brazil (formerly Ex-pats – Brazil)» sigue existiendo** (catálogo de segmentación
  de Meta leído por Supermetrics el 18 dic; comportamiento, id `6019564340583`, «personas que vivían en Brasil y ahora
  viven fuera», 6,46 M en el mundo). Sin comprobar: el idioma «portugués (Brasil)» (la herramienta no busca idiomas) y si
  con público Advantage+ el comportamiento actúa como filtro o solo como sugerencia.
- **Japón, Australia y Canadá: esperan a la primera lectura a 14 días** (Lucia, 18 dic, ≈ 18:10 Bali): no entran el
  5 ene; se decide con esa lectura (19 ene si las campañas se encienden el 5 ene). Contexto: Lucia preguntó por qué
  dejar fuera Asia y Australia. Australia
  no puede ir en un conjunto con otros países: Meta exige allí anunciante verificado con beneficiario y pagador, y los
  conjuntos mezclados de francés dejaron de servirse en Australia el 5 oct (error 3858810); necesita un conjunto propio
  creado en Ads Manager, como el de francés del 2 nov. Japón y Australia tienen la salida del colegio entre las 03:00 y
  las 06:00 de Brasil (sin dato de dónde viven las profes). Propuesta de Claude: fuera de la campaña de Europa, para no
  mezclar la comparación; si entran, como tercera campaña con conjuntos por país. Canadá (70–82 mil, más que Australia y
  con el horario de EE. UU.) no está en ninguna de las dos campañas.
- **Búsqueda de Google en portugués: sí** (Lucia, 18 dic), £10 al día como en el plan (sección 7). **Diseñada el
  29 dic** (palabras clave, países, anuncios, negativas y medición) en
  google/informes/2026-12-29-campana-portugues-propuesta.md: Europa sin Portugal y sin EE. UU. mientras su campaña de
  Meta esté en pausa; estimación de Claude para enero, £50–170 y 0–3 pruebas. **Creada en pausa el 29 dic, ≈ 23:00–
  23:20 Bali** (Lucia: «Sí, créala en pausa»; Claude, en la interfaz desde su Chrome): `Búsqueda - Portugués`
  (24675276630), dos grupos (portugués e inglés), negativas, enlaces de sitio y textos destacados; en Marca, grupo
  `Marca - Português` y enlace «Aulas de português», también en pausa. **Encendidas las tres el 30 dic, ≈ 21:53 Bali**
  (Lucia: «Sí, enciéndelas»): la campaña sirve desde el 31 dic (00:00 de Londres) y los dos añadidos de Marca, desde
  el 30. Lecturas: 14 ene (términos y países) y 28 ene. Los textos en portugués, sin revisar por Evelyn.
- ~~Horarios~~: los grupos se abren según entran reservas (Lucia, 18 dic). El 18 dic no hay ningún grupo de portugués en
  la base de producción.
- **Email a las familias activas el 30 dic** (Lucia, 25 dic; antes 3 ene, y antes 7 ene, fecha de Claude): lanzamos portugués, prueba gratis
  **con el código de referido de su panel**, y que lo compartan con las familias amigas. Solo activas (2.016 el 10 dic).
  Preparado el 23 dic: texto, lista y una comprobación: que el código propio valga para la familia que lo tiene (hasta
  ahora se ha usado para familias nuevas) y qué pasa con los 30 $ de recompensa si esa familia se matricula en portugués.
  Se envía con el OK de Lucia.
- ~~Crear la página de Facebook «Diluu Português»~~: **creada el 20 dic** (`facebook.com/profile.php?id=61597931756165`,
  «Language school», con foto, bio y enlace a `/trial-pt/`) **y añadida al portfolio de negocio «Diluu»** (id de activo
  `1567439233116447`; acceso total solo de Lucia). Falta: portada, Instagram de portugués y comprobar que sale al crear
  un anuncio en las dos cuentas publicitarias.
- Landing `/trial-pt/`: **ya responde 200** (18 dic; en portugués de Brasil, con
  conmutador PT/EN; el 10 dic daba 404).
- ~~Convención de utm y comprobar que llega a los metadatos del cargo de la prueba en Stripe~~: utm comprobado el
  23 dic y convención fijada el 24 dic (ver «Piezas del arranque»).
- Repaso de competidores en la biblioteca de anuncios de Meta.
- Profes y temario (fuera de este presupuesto: estimación de 200–300 horas y £5.000–8.000 el primer año con los medios).

## Tamaño del público en Meta (18 dic 2026)

Personas de 25 a 54 años con el comportamiento «Lived in Brazil», estimación mensual de Meta (`reach_estimate` por
Supermetrics, cuenta act_2456974117647730). Es el público que Meta dice poder alcanzar, no familias con niños.

| Zona | Personas |
| --- | --- |
| EE. UU. | 517–609 mil |
| Europa, 30 países sin Portugal | 609–717 mil |
| España | 119–140 mil |
| Reino Unido | 97–114 mil |
| Italia | 84–98 mil |
| Francia | 80–94 mil |
| Alemania | 54–64 mil |
| Irlanda | 54–63 mil |
| Los otros 24 países de Europa | ≈ 121–143 mil (20 %) |
| Japón | 90–106 mil |
| Canadá | 70–82 mil |
| Australia | 57–68 mil |
| Portugal (fuera) | 357–420 mil |

- Reino Unido, Alemania y España eran el 44 % de Europa sin Portugal; Italia, Francia e Irlanda pesan tanto como Alemania
  o más.
- Avisos de las campañas multipaís de la cuenta: el conjunto de español «Europa+AU» se sirve en la práctica en Reino
  Unido (≈ £52 por prueba, 26 oct); en el de francés de 13 países, las 9 colas se llevaron el 17 % del gasto a ≈ £150 por
  prueba (22 sep–21 oct); y con optimización a reproducciones, Grecia e Irlanda se llevaron más de la mitad de las
  impresiones (19 oct). La campaña de Europa se optimiza a «Compra de prueba» desde el primer día y se lee por país.

Nada se crea ni se edita en Meta, Google Ads, Stripe o Brevo sin el OK explícito de Lucia en la conversación.

## Redes orgánicas de portugués: objetivo del primer trimestre (Lucia, 23 dic 2026)

**10 pruebas pagadas desde redes de portugués entre enero y marzo** (Stripe, `landing = /trial-pt/` con utm de redes
sin anuncio: bio, colaboraciones y grupos de Facebook). Va aparte de la métrica del experimento, que no cambia
(prueba pagada ≤ £45 y ≥ 25 familias; revisión el 6 abr). Sirve para saber si existe un canal sin anuncio: nadie del
nicho tiene alcance orgánico vendiendo clases y @diluu.portugues tenía 27 seguidores el 22 dic. Análisis y vías
propuestas por Claude (seis colaboraciones con madres brasileñas que viven fuera, grupos de madres de Facebook desde
un perfil personal, la cuenta como escaparate), sin aprobar, en docs/analisis/competidores-redes-portugues-2026-12-22.md.
Depende de que el utm de `/trial-pt/` llegue al cargo de Stripe (pendiente `u-261222-pt-utm`).

