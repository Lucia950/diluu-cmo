# Plan de marketing 2027: 8.000 plazas, dos idiomas nuevos, un libro al mes y un evento cada mes y medio

Fecha: 10 dic 2026 (≈ 21:30 Bali). Lo pide Lucia: objetivo de 8.000 plazas activas en diciembre de 2027, portugués en enero,
italiano en mayo, un libro al mes promocionado a nuestra audiencia, un evento cada mes y medio (gratis para alumnos, de pago
para quien no lo es) y un calendario mes a mes con las fechas importantes para preparar todo con tiempo.

Sustituye como objetivo a las 6.000 plazas aprobadas el 24 nov (docs/planes/plan-q4-2026-y-hoja-de-ruta-2027.md), que
quedan como suelo (aprobado por Lucia el 10 dic). **Lo decidido por Lucia** es el objetivo, las fechas de los idiomas, el libro mensual y los
eventos. **Lo demás es propuesta de Claude** y está marcado.

Página para el equipo (resumen y calendario; privada de Lucia hasta que la comparta): https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV
(fuente: dashboard/plan-2027.html; artefacto f13c6b1a-9f6b-44fe-a9ed-b90540cfa634).

## 1. Veredicto, sin suavizar

8.000 plazas el 31 de diciembre de 2027 es multiplicar por 2,4 las 3.386 de hoy. Con los datos de 2026 **no se sostiene
como compromiso; sí como objetivo con 6.000 de suelo**, por tres razones:

1. **Ventas.** Hay que vender ≈ 11.300 plazas en el año, 942 al mes de media. De mayo a noviembre de 2026 se vendieron 513
   al mes; el mejor mes limpio fue agosto (649) y noviembre, con Black Friday, 531. Es un +83 %, y agosto y septiembre
   tendrían que pasar de 1.200 cada uno.
2. **Coste.** A £65 por familia (el límite de la regla) son ≈ £404k de paid, frente a los ≈ £290k aprobados. Y el CAC no se
   mantiene al subir el gasto: noviembre cerró en ≈ £68 con £20,3k de paid (octubre £62,0 con £14,8k). Si el volumen
   extra cuesta £75–86, son £466k–534k.
3. **Pérdida.** El cálculo supone bajar la pérdida mensual de plazas al 8,5 %. La medida entre el 2 oct y el 10 dic es
   ≈ 9,1 %. Cada punto son ≈ 870 plazas más que vender (≈ £31k de paid).

Los dos idiomas nuevos ayudan, pero no cambian la cuenta: con el precedente del francés (192 plazas activas al acabar su
primer año, 393 el segundo, 962 hoy) portugués e italiano juntos aportarían del orden de 350–700 plazas el 31 dic de 2027,
un 4–9 % del objetivo (supuesto, sin dato de demanda). **Más del 90 % de las 8.000 tiene que salir de español y francés.**
Los libros y los eventos tampoco: su papel es retener, dar a conocer y abaratar la captación, no sumar plazas por sí solos.

## 2. Qué exige el objetivo

Modelo: `scripts/modelo-plazas-2027.cjs --objetivo 8000 --inicio 3300 --perdidas 7.5,8.5,9.5 --cacs 65,75,86` (salida en
`data/modelo-plazas-2027.json`). Apertura supuesta del 1 de enero: 3.300 plazas (3.386 hoy − 72 finales ya programados −
bajas aún sin programar + ventas hasta la pausa). Se rehace el 5 ene con la apertura real.

| Pérdida mensual | Plazas a vender | Media al mes | Sobre may–nov 2026 (513) | Paid a CAC £65 / £75 / £86 |
| --- | --- | --- | --- | --- |
| 7,5 % | ≈ 10.450 | ≈ 870 | +69 % | £373k / £430k / £493k |
| **8,5 % (objetivo)** | **≈ 11.300** | **≈ 940** | **+83 %** | **£404k / £466k / £534k** |
| 9,5 % | ≈ 12.200 | ≈ 1.015 | +98 % | £436k / £503k / £576k |

Hitos con 8,5 %, frente a la senda ya aprobada (≈ 8.250 plazas vendidas y ≈ £290k, que con la apertura nueva acaba en
≈ 6.150):

| Fecha | Senda de 8.000 | Senda aprobada (suelo) | Ventas del trimestre (8.000) | Paid del trimestre a £65 |
| --- | --- | --- | --- | --- |
| 31 mar | 4.950 | 4.300 | ≈ 2.650 | ≈ £95k |
| 30 jun | 5.950 | 4.900 | ≈ 2.500 | ≈ £90k |
| 30 sep | 7.550 | 5.900 | ≈ 3.400 | ≈ £122k |
| 30 nov | 8.200 | 6.300 | ≈ 2.700 (oct–dic) | ≈ £97k (oct–dic) |
| 31 dic | 8.000 | 6.150 | | |

Referencias: objetivo intermedio de 7.000 → ≈ 9.650 plazas (805 al mes, +57 %) y ≈ £345k a £65. Vendiendo al ritmo de 2026
con la pérdida actual, el 31 dic de 2027 quedaría en ≈ 4.500–4.900. Ingresos de 2027 en la senda de 8.000: ≈ £2,9M (a £40
por plaza y mes); el paid sería el 14–18 % de los ingresos.

**Enero es la primera prueba.** La senda pide ≈ 900 plazas vendidas en enero. Los £22.000 aprobados más los £3.000 de
portugués dan ≈ 700 a £65 (≈ 780 a £58). Enero de 2026 fue el mes más barato del año por compra de píxel (£33–36): es el
mes donde más sentido tiene pedir más.

### Propuesta de Claude

**Aprobado por Lucia el 10 dic (21:54 Bali): los dos primeros puntos** (suelo 6.000 y objetivo 8.000; gasto por encima de
£290k condicionado al CAC ≤ £65 con techo trimestral). El resto sigue pendiente.

- **Suelo 6.000, objetivo 8.000**, como en el Q4 (3.000 y 3.100). Los ≈ £290k aprobados pagan el suelo.
- **El dinero por encima de £290k se libera por la regla, no por el calendario:** techo trimestral = el de la senda de
  8.000 (£95k / £90k / £122k / £97k) y solo se gasta mientras el CAC de medios de Stripe sea ≤ £65. Si pasa de £65, la
  regla baja un 15 % y manda la regla, no el objetivo.
- **Enero: techo de £30.000** en vez de £22.000 (más los £3.000 de portugués), con la condición de que el coste por prueba
  pagada de las dos primeras semanas sea ≤ £35.
- **Primera revisión del objetivo el 6 abr 2027**, junto a la de portugués: con menos de 4.600 plazas el 31 mar, el año
  apunta a ≈ 7.000 o menos y se dice.
- **Objetivo de pérdida propio:** ≤ 8,5 % al mes de media, medido por stock cada mes (hoy ≈ 9,1 %). Es la palanca más
  barata: un punto equivale a ≈ £31k de paid.

## 3. Idiomas: portugués en enero e italiano en mayo

**Portugués (enero).** Ficha aprobada el 24 nov (tope de £3.000 de medios hasta el 31 mar, **quitado por Lucia el 11 dic**), éxito = prueba pagada ≤ £45 y ≥ 25
familias nuevas, revisión el 6 abr. **Variante y mercados decididos (Lucia, 10 dic): portugués de Brasil, con EE. UU. y Europa como mercados
principales.** **Dos campañas, EE. UU. y Europa (todos los países menos Portugal; Lucia, 18 dic), a £20 al día cada una, para comparar el coste de adquisición (Lucia, 11 dic);** **búsqueda de Google en portugués, sí, y sin límite de gasto diario: se mira cada día (Lucia, 18 dic);** **sin tope
(Lucia, 11 dic):** el gasto total de todas las campañas se reparte según dónde salga más barata la prueba pagada, dentro de
la regla de tres tramos. **Email a las familias activas el 30 dic** (Lucia, 25 dic; antes 3 ene) con la novedad y la prueba gratis con su código de referido. Siguen pendientes antes del primer anuncio: la lista de países de la campaña de
Europa (propuesta: Reino Unido, Alemania y España; detalle en la ficha), página y landing `/trial-pt/`, utm y repaso de competidores. Quedan tres semanas, con la pausa de Navidad en medio.

**Italiano (mayo; decide Lucia el 10 dic).** Cambia la propuesta del 25 nov (primeros grupos en junio, campaña en
septiembre, solo si portugués cumplía el 6 abr). Con mayo, el italiano se prepara antes de conocer el resultado de
portugués. Dos avisos con datos: mayo y junio fueron los meses más flojos de 2026 (471 y 427 plazas nuevas) y junio es el
de más bajas; la primera cohorte entra justo antes del verano.

**Ficha no aprobada (Lucia, 10 dic, noche).** No hay lista de espera en marzo. A finales de marzo se revisa el presupuesto
y se busca una candidata que adapte el contenido de las clases y cree contenido para anuncios; con eso, las campañas
empiezan en mayo. Aviso de Claude: sin lista de espera no habrá ninguna señal de demanda antes de gastar, y entre
encontrar a la candidata (31 mar) y tener página, temario y creatividades quedan cinco semanas hasta el 3 may; lo
realista es que las primeras campañas salgan en la segunda mitad de mayo. La ficha de abajo queda como referencia para
la revisión de marzo.

Ficha propuesta el 10 dic (no aprobada):

| Campo | Valor |
| --- | --- |
| Hipótesis | Las familias italianas fuera de Italia compran clases en directo a un coste por prueba parecido al de español |
| Lista de espera | 1 mar – 30 abr, landing con registro y £500 de medios; **puerta el 15 abr: ≥ 100 familias apuntadas** para abrir grupos el 3 may |
| Medios | £3.000 del 3 may al 31 jul (aparte del presupuesto regular) |
| Métrica de éxito | Coste por prueba pagada (Stripe) ≤ £45 **y** ≥ 25 familias nuevas vivas el 31 jul |
| Revisión | 10 ago 2027, antes de decidir la campaña de vuelta al cole de italiano |

Calendario hacia atrás: profes contratados y temario del primer trimestre, 2 abr; página y `/trial-it/`, 26 feb; lista de
espera abierta, 1 mar; creatividades, 16 abr; primeros grupos, lunes 3 may. Si la lista no llega a 100 el 15 abr, se abre
igual con menos grupos y sin los £3.000 hasta septiembre.

## 4. Un libro al mes: la estrategia que hay que hacer

**Decidido por Lucia (10 dic, noche): los libros los lleva Victoria** (horas sin definir). **El código de la página «Para
familias» da la clase de prueba gratis, con un código por título** (se cuenta en Stripe; coste, 3 € por familia).

**Punto de partida (datos):** los cuatro libros actuales vendieron ≈ 45 copias en 12 meses (KDP). Doce títulos a ≈ 1 copia
al día serían ≈ 4.400 copias, ≈ £11k de regalías y, con los supuestos del 24 nov, ≈ 40 familias nuevas al año: el 0,6 % de
lo que pide el objetivo. Cada cuaderno son ≈ 60 horas de una profe más la maquetación (estimación sin cotizar): doce al año,
≈ 700–1.000 horas. **Los libros no llevan a 8.000; se justifican si cada uno hace tres trabajos a la vez.**

1. **Retener:** un motivo mensual para hablar con las familias que ya están (2.016 con plaza activa).
2. **Dar a conocer:** lo que un autor independiente no tiene es audiencia propia. La nuestra: 2.016 familias activas,
   3.753 que han tenido plaza alguna vez, 13.306 contactos en Brevo, 17.153 + 2.914 seguidores en Instagram y 6.727 en
   TikTok. Las ventas y valoraciones de la primera semana son las que colocan un libro en Amazon (los independientes de
   nuestro estante tienen 4–346 valoraciones; los nuestros, 0–19).
3. **Alimentar eventos y redes:** el libro del mes es el contenido del evento y de los reels.

**Qué tiene que responder la estrategia (entrega propuesta: 18 dic, antes de la pausa):**

- Quién escribe, quién maqueta y cuántas horas al mes hay de verdad. Sin responsable, un libro al mes no sale.
- Secuencia fija de lanzamiento a la audiencia propia (≈ 10 días: aviso en clase, email a la base, WhatsApp, reels,
  evento) y petición de valoración a los 7 días.
- Qué reciben los alumnos (¿PDF gratis del cuaderno?) y qué da el código de la página «Para familias» (pendiente desde
  el 3 dic: la prueba cuesta 3 € o 4 $).
- Objetivo por título, propuesto: ≥ 30 valoraciones a los 30 días y ≥ 60 copias el primer mes; y por el conjunto, pruebas
  pagadas con el código de cada libro en Stripe.
- Tope de gasto por título (propuesta: £100 de anuncios en Amazon, £1.200 al año) y fecha de revisión (31 jul, la puerta
  de los cuadernos, que pasa de decidir «si hay más títulos» a decidir «en qué tipo de título se pone el segundo semestre»).

**Orden propuesto de los doce** (títulos del análisis del 3 dic; cambia según lo que quede aprobado):

| Mes | Libro | Fecha que lo ancla | Estado |
| --- | --- | --- | --- |
| Ene | E1 · Aprendo a leer en español (4–6 años) **y** Aprendo a leer en francés (4–6 años) | Vuelta de Navidad | Decidido por Lucia el 11 dic (antes, E1 en febrero). El de francés es un título nuevo, fuera de la prueba de cuadernos. Los dos están escritos (Lucia, 11 dic): falta publicarlos en KDP |
| Feb | *Learn Spanish with Pepe*, interior nuevo con la página «Para familias» (misma ficha, 19 valoraciones) | Día de la Lengua Materna, 21 feb | Aprobado; solo subir el PDF (antes, en enero) |
| Mar | E2 · Escribo en español (5–7 años) | World Book Day, 4 mar (R. Unido e Irlanda) | Aprobado |
| Abr | E5 · Cuentos bilingües, 2.ª edición de *El Mundo Mágico* | Día del Libro y del Idioma Español, 23 abr | Aprobado |
| May | P1 o P2 · Cuaderno de portugués | Día de la Lengua Portuguesa, 5 may | Depende de la variante |
| Jun | Primer título de italiano | Lanzamiento de italiano; 2 jun | **Sin estudiar** (falta leer el estante en Amazon) |
| Jul | F2 · French Immersion Kindergarten | Antes de la rentrée | Ficha de francés sin aprobar |
| Ago | E6 · *Pepe celebra el Día de Muertos*, bilingüe | A la venta antes del 31 ago (ya decidido) | Aprobado |
| Sep | F1 · French Immersion Grade 1 | Rentrée, 1–2 sep | Ficha sin aprobar |
| Oct | E7 · *El Mundo Mágico* en español, color estándar | Mes de la Herencia Hispana (hasta el 15 oct) | Propuesta |
| Nov | E8 · «Español en casa: Kínder» (36 semanas) | Black Friday y regalos | Solo si E1 y E2 funcionan |
| Dic | E3 · Comprensión lectora 1.º–2.º, o libro de Navidad | Navidad | En reserva |

Regla práctica: cada libro tiene que estar aprobado por KDP **tres semanas antes** de su fecha (la revisión tarda hasta
72 h y hay que pedir la copia de prueba). Publicar o cambiar algo en KDP, solo con el OK de Lucia a cada acción.

**Lanzamiento del primer título** (*Aprendo a leer en español*, propuesta del 11 dic, pendiente de OK):
docs/planes/libro-aprendo-a-leer-espanol-lanzamiento-2027-01.md. Sirve de plantilla para los siguientes.

## 5. Un evento cada mes y medio: la estrategia que hay que hacer

**Decidido por Lucia (10 dic, noche):** los eventos los lleva **Laura**, que deja **definido el plan de eventos el 10 de
enero de 2027**. **Entrada: 5 € por evento para quien no es alumno, con la clase de prueba de regalo.** Cada familia alumna
puede **invitar gratis a una familia amiga** a cada evento, con su código de referidos.

**Eventos que hay que sugerirle a Laura por temática** (cada uno empuja un idioma, un libro o una campaña que ya está en
el calendario; las fechas son las de la tabla de abajo y las puede mover):

- **Carnaval (13 feb): es el evento de presentación del portugués de Brasil.** Carnaval do Brasil como hilo, con Mardi
  gras para francés y carnaval hispano. Es además el experimento que fija formato y precio del resto.
- **Francofonía (20 mar):** coincide con el arranque del orgánico de francés (1 mar) y la semana de empuje de francés.
- **Día del Libro (24 abr):** feria de los libros de Diluu con Victoria; presenta los cuatro títulos publicados hasta abril.
- **Fin de curso (5 jun):** retención antes del verano (junio fue el mes de más bajas en 2026). La presentación de
  italiano solo entra si en marzo hay candidata y presupuesto; alternativa de temática: Festa Junina, para portugués.
- **Puertas abiertas de vuelta al cole (28 ago):** el evento de captación del año; cae dentro de la ventana de
  retargeting (23 ago–12 sep) y es donde más sentido tiene la familia amiga invitada.
- **Herencia hispana y Día de Muertos (16 oct):** presenta *Pepe celebra el Día de Muertos* (libro de agosto).
- **Navidad (4 dic):** tarjeta regalo y «reserva tu plaza de enero», antes de la pausa.
- Sin fecha en la tabla, por si Laura quiere cambiar alguno: Día de la Lengua Portuguesa (5 may), Día del Niño en México
  (30 abr), Día Europeo de las Lenguas (26 sep) y la Chandeleur (2 feb, francés).

Lo que tiene que traer el plan de Laura el 10 ene: formato y duración, quién conduce cada uno, dos pases por huso horario,
cómo se cobra la entrada en la web (encargo al developer), cómo se invita a la base y qué se graba para redes.

**Punto de partida:** no hay ningún dato de demanda de eventos en Diluu (ni asistencia ni disposición a pagar). El único
antecedente es la idea del cuentacuentos con Pepe del plan de ofertas de octubre, que no se lanzó. Por eso el primero es un
experimento con ficha, y los siete siguientes se fijan con su resultado.

Para qué sirven: (1) retención, porque son un extra gratuito para la familia que ya paga; (2) captación, porque el que no
es alumno paga poco, conoce a las profes y sale con la prueba reservada; (3) escaparate del libro del mes y de los
idiomas nuevos.

**Qué tiene que responder la estrategia (entrega propuesta: 18 dic, con la de libros):**

- Formato y duración, quién lo conduce, aforo y dos pases por huso horario (Europa y América; Australia, grabación).
- Precio para no alumnos y cómo se cobra: ventas no crea enlaces de pago, así que hace falta producto y checkout en la
  web (encargo al developer). Opción que propongo estudiar: **la entrada incluye la clase de prueba**, para que cada
  entrada de pago sea ya una prueba reservada.
- Cómo se invita a la base (email, WhatsApp, aviso en clase) y cómo se mide (utm y código por evento en Stripe).
- Qué se graba y se reutiliza en redes y YouTube.

Ficha del primer evento (propuesta, umbrales sin dato que los respalde):

| Campo | Valor |
| --- | --- |
| Hipótesis | Un evento en directo gratis para alumnos y de pago para el resto retiene a las familias y trae pruebas a menos coste que Meta |
| Evento | Carnaval en cuatro idiomas, sábado 13 feb 2027 |
| Presupuesto máximo | £300 de medios |
| Métrica de éxito | ≥ 150 familias alumnas conectadas (7 % de la base), ≥ 40 entradas de pago y ≥ 25 % de ellas con prueba pagada en 14 días |
| Revisión | 1 mar 2027 |

**Ocho fechas propuestas para 2027** (sábados; cada una apoyada en una fecha que las familias ya celebran):

| N.º | Fecha | Tema | Libro o línea que empuja |
| --- | --- | --- | --- |
| 1 | 13 feb | Carnaval (Carnaval, Carnaval do Brasil, Mardi gras, Carnevale) | Portugués; los dos libros de enero y *Pepe* |
| 2 | 20 mar | Fiesta de la Francofonía (20 mar) | Francés; E2 |
| 3 | 24 abr | Día del Libro: feria de libros de Diluu | E5 y los anteriores |
| 4 | 5 jun | Fiesta de fin de curso y presentación de italiano | Italiano; plan de verano |
| 5 | 17 jul | Cuentacuentos de verano | Cuaderno de francés; vuelta al cole |
| 6 | 28 ago | Puertas abiertas de vuelta al cole | El evento de captación del año |
| 7 | 16 oct | Herencia hispana y camino al Día de Muertos | E6 y E7 |
| 8 | 4 dic | Fiesta de Navidad | Tarjeta regalo; libro de diciembre |

## 6. Calendario 2027, mes a mes

Incluye desde el 10 dic (segunda parte) las líneas de la sección 7: ventanas de retargeting, tests de plataformas y SMS.
Columnas: lo que pasa fuera (fechas), lo que hacemos y lo que hay que dejar preparado ese mes para lo que viene. El paid
de la senda de 8.000 es el gasto del mes a £65 por familia; es un techo condicionado a la regla, no un presupuesto
aprobado. Las fechas escolares son aproximadas (cambian por estado, país y distrito).

| Mes | Fechas clave | Campañas, libro y evento | Preparar este mes | Plazas a vender · cierre · paid (senda 8.000) |
| --- | --- | --- | --- | --- |
| **Enero** | Vuelta de la pausa (5 ene) · Reyes (6 ene) · vuelta al cole en Australia (fin de mes) | Campaña de enero (encendida desde el 26 dic) · **lanzamiento de portugués de Brasil (EE. UU. y Europa, £20 al día cada campaña)** · email a las familias activas con la novedad de portugués (3 ene) · test de Threads (11–24 ene) · orgánico de español y de portugués (5 ene) · libros: *Aprendo a leer en español* y *Aprendo a leer en francés* (4–6 años) · ventana de retargeting (5–17 ene) · Demand Gen (desde el 11) · YouTube renombrado (15 y 31 ene) | Carnaval (evento 1): formato, checkout y creatividades antes del 22 ene · libros de enero en KDP antes del 8 ene · *Pepe* (interior nuevo) en KDP antes del 31 ene · modelo rehecho con la apertura real (5 ene) | 900 · 3.900 · £32k |
| **Febrero** | Carnaval (9 feb) · San Valentín (14) · vacaciones de mitad de trimestre en R. Unido (15–19) · Día de la Lengua Materna (21) | **Evento 1: Carnaval (13 feb)** · campaña de contenidos por el Día de la Lengua Materna · libro: *Pepe* relanzado · test de anuncios en ChatGPT (15 feb–14 mar) · recordatorios de la prueba por SMS en EE. UU. | plan de orgánico de francés (15 feb) · E2 en KDP antes del 12 feb · evento 2 · guía para padres en PDF: texto, portada y registro (19 feb) y anuncios entregados (26 feb) | 900 · 4.450 · £32k |
| **Marzo** | World Book Day (4 mar) · Día de la Madre en R. Unido (7) · Francofonía (20) · Semana Santa (28 mar; vacaciones escolares alrededor) | orgánico de francés (desde el 1 mar) · guía para padres en PDF (anuncios del 1 al 28 mar) · **italiano: presupuesto y candidata (finales de marzo)** · empuje de francés (semana del 20) · **evento 2 (20 mar)** · libro: E2 | Producto y oferta de verano decididos (15 mar) · E5 en KDP antes del 2 abr · cierre del trimestre: **hito 4.950** | 860 · 4.950 · £31k |
| **Abril** | Día del Libro y del Idioma Español (23) · Día del Niño en México (30) · en EE. UU. se reservan los campamentos de verano | **Revisión de portugués y del objetivo (6 abr)** · puertas de redes y TikTok (14 abr) · venta del plan de verano · **evento 3: feria del libro (24 abr)** · libro: E5 · test de Microsoft Ads · puerta de referidos (14 abr) · lectura de la guía en PDF (27 abr) | Creatividades de italiano con la candidata (abril) · libro de portugués en KDP antes del 14 abr · tarjeta regalo del Día de la Madre | 910 · 5.450 · £33k |
| **Mayo** | Día de la Lengua Portuguesa (5) · Día de la Madre: España (2), EE. UU., Brasil e Italia (9), México (10), Francia (30) · fin de curso en EE. UU. desde el 21 | **italiano: primeras campañas (si en marzo hay candidata y presupuesto)** · campaña de portugués por su día · tarjeta regalo del Día de la Madre · libro: portugués | Campaña de retención de junio (pausa de verano con plaza reservada) lista el 20 may · primer libro de italiano en KDP antes del 12 may · evento 4 | 900 · 5.900 · £32k |
| **Junio** | Fiesta de la República italiana (2) · Día de Portugal (10) · Día del Padre en EE. UU. y R. Unido (20) · fin de curso en EE. UU. e Irlanda | **Retención de fin de curso** (junio fue el mes de más bajas en 2026) · plan de verano · **evento 4: fin de curso e italiano (5 jun)** · YouTube, fase 1 (jun–ago) · libro: italiano · test de Reddit (1–14 jun) · revisión de email y referidos (30 jun) | Brief de creatividades de vuelta al cole (15 jun) · cuaderno de francés en KDP antes del 10 jun · cierre del trimestre: **hito 5.950** | 710 · 5.950 · £25k |
| **Julio** | Fiesta nacional francesa (14) · fin de curso en R. Unido (≈ 22) · Prime Day de Amazon (sin fecha) | **Producción de la vuelta al cole (1–20 jul)** · arranque de la campaña en el sur de EE. UU. (desde el 26) · **evento 5 (17 jul)** · puerta de los cuadernos (31 jul) · libro: francés | *Día de Muertos* bilingüe en KDP antes del 7 ago · puertas abiertas (evento 6) · oferta de vuelta al cole cerrada el 10 jul | 970 · 6.450 · £35k |
| **Agosto** | Vuelta al cole en EE. UU. (del ≈ 10 ago al 7 sep) · fin de mes en Irlanda | **Vuelta al cole: la campaña del año** (2026: agosto, el mejor mes, 649 plazas; la senda pide 1.200) · revisión de italiano (10 ago) · **evento 6: puertas abiertas (28 ago)** · libro: *Día de Muertos* · ventana de retargeting (23 ago–12 sep), con SMS a quien dio permiso en EE. UU. | Campaña de italiano de septiembre · cuaderno de francés de septiembre en KDP antes del 10 ago · primeras ideas de Black Friday | 1.200 · 7.000 · £43k |
| **Septiembre** | Rentrée en Francia y vuelta en R. Unido (1–3) · Labor Day (6) · Mes de la Herencia Hispana (15 sep–15 oct) · Día Europeo de las Lenguas (26) | Segunda ola de vuelta al cole (Europa) · campaña de italiano · Herencia Hispana · revisión de YouTube (30 sep) · libro: francés | **Oferta de Black Friday decidida (17 sep)** · tests de Navidad decididos (30 sep) · cierre del trimestre: **hito 7.550** | 1.250 · 7.550 · £44k |
| **Octubre** | Hispanidad (12) · Semana de la Lengua Italiana (tercera semana) · mitad de trimestre en R. Unido (25–29) · Halloween (31) | **Evento 7 (16 oct)** · contenidos de Día de Muertos · empuje de italiano por su semana · libro: *El Mundo Mágico* | **Plan de Black Friday en una página (1 oct)** · creatividades de BF (22 oct) · tarjeta regalo: creativos (30 oct) · libro de noviembre en KDP antes del 20 oct | 890 · 7.850 · £32k |
| **Noviembre** | Día de Muertos (1–2) · Acción de Gracias (25) · **Black Friday (26)** · Cyber Monday (29) | **Black Friday (22–29 nov)** (2026: 121 altas en 8 días a £54 de Meta por alta) · aviso de la pausa de Navidad (15 nov) · tarjeta regalo (desde el 19) · libro: «Español en casa» · ventana de retargeting (22–29 nov) | **Todo BF montado y probado (8 nov)** · calentamiento de la lista (15 nov) · evento 8 · creatividades de enero de 2028 pedidas (30 nov) · **hito 8.200 (30 nov)** | 1.120 · 8.200 · £40k |
| **Diciembre** | Navidad · pausa de clases (en 2026, 22 dic–5 ene; la de 2027, por decidir) | **Evento 8: Navidad (4 dic)** · tarjeta regalo · «reserva tu plaza de enero» · libro de diciembre · campaña de enero de 2028 encendida el 26 dic | Creatividades de enero listas (14 dic) · secuencia tras la baja y win-back de enero · plan 2028 · **cierre: 8.000 el 31 dic** | 700 · 8.000 · £25k |

**Fechas de preparación de las cinco campañas grandes** (con más margen que en 2026, cuando la oferta de Black Friday se
cerró el 13 oct y todo quedó probado el 10–14 nov):

| Campaña | En marcha | Oferta decidida | Creatividades listas | Todo probado |
| --- | --- | --- | --- | --- |
| Enero y portugués | 26 dic 2026 | Ya decidida | 14 dic | 23 dic |
| Verano y retención de fin de curso | 1 abr (venta) · 20 may (retención) | 15 mar | 26 mar | 30 mar |
| Italiano | 3 may (lista de espera, 1 mar) | 26 feb (página y ficha) | 16 abr | 28 abr |
| Vuelta al cole | 26 jul (EE. UU.) · 23 ago (Europa) | 10 jul | 20 jul | 23 jul |
| Black Friday | 22–29 nov | 17 sep | 22 oct | 8 nov |
| Navidad y enero de 2028 | 19 nov (tarjeta regalo) · 26 dic | 30 sep | 30 oct y 14 dic | 12 nov y 21 dic |

## 7. Canales y líneas que faltaban (Lucia, 10 dic, segunda parte)

Trece líneas que pidió Lucia, cada una con el dato de partida, lo que propongo y su ficha.

**Respuestas de Lucia (10 dic, ≈ 22:40 Bali).** Aprobado: las tres ventanas de retargeting con grupo de control (7.1);
los tres tests de ChatGPT, Microsoft Ads y Reddit (7.4–7.6); recordatorios por SMS en EE. UU. y casilla de consentimiento
(7.8); el código de los libros como clase de prueba gratis (7.9) y la familia amiga gratis en cada evento (7.12).
**Orgánico (7.3):** español y portugués arrancan en enero y francés en marzo; Daniela lleva el de español y Evelyn el de
portugués. El plan se ve con Daniela el martes 15 dic y con Evelyn el miércoles 16 dic; el de francés, el lunes 15 feb
(fechas puestas por Claude). Queda por confirmar en esas sesiones el tope de £1.500, las creadoras y si TikTok entra.
**Persona de marketing (7.10):** se decide en enero entre ofrecérselo a Marta, que llevó Black Friday y funcionó, o
publicar la vacante. **WeChat y otras plataformas chinas: no** (4 familias activas en China de 2.016 y 4 pruebas en doce
meses; exige entidad o agencia en China, página en chino y campañas mínimas de ≈ 50.000 CNY según agencias).
Siguen como propuesta sin respuesta: email de ciclo de vida (7.2), plan de Google Ads (7.7), hoja de YouTube (7.11) y el
resto de mejoras de referidos (7.12). Cuánto pueden sumar entre todas (metas y supuestos, no previsión):
≈ 600–700 familias al año, ≈ 1.100–1.250 plazas, es decir, alrededor de un tercio de las ≈ 3.050 plazas que separan la
senda del suelo (8.250 vendidas) de la del objetivo (11.300). El resto sigue dependiendo del paid, de la pérdida y de los
idiomas nuevos.

| Línea | Hoy (dato) | Meta 2027 (propuesta) | Familias al año si se cumple |
| --- | --- | --- | --- |
| Retargeting por email, WhatsApp y SMS (3 ventanas) | BF 2026: 43 familias recuperadas; noviembre: 22 familias que vuelven | ≥ 40 altas por ventana | ≈ 120 |
| Recordatorios por SMS en EE. UU. | 19,0 % de no presentados en EE. UU. frente a 10,5 % en el resto | ≤ 12 % | ≈ 100–130 |
| Email de ciclo de vida | 9–10 pruebas pagadas al mes con origen email | ≥ 25 al mes en junio | ≈ 100 |
| Referidos | 5 altas en 11 semanas | ≥ 15 altas al mes en junio | ≈ 120 |
| Redes orgánicas | 15 pruebas al mes desde la bio | ≥ 40 pruebas en marzo | ≈ 150 |
| Libros | ≈ 45 copias en 12 meses | 12 títulos a ≈ 1 copia al día | ≈ 40 |
| Plataformas nuevas (ChatGPT, Microsoft, Reddit) | 0 | Encontrar una con prueba pagada ≤ £45 | 0–50 |

### 7.1 Retargeting por email y WhatsApp a quien probó, no llegó a probar o canceló (enero, septiembre y Black Friday)

**Audiencias hoy** (base de producción, 10 dic; `scripts/audiencias-retargeting.cjs`):

| Audiencia | Familias | De ellas, con contacto en los últimos 90 días |
| --- | --- | --- |
| Reservaron prueba y nunca han tenido matrícula | 2.191 (765 con asistencia confirmada) | 699 |
| Exalumnos (tuvieron plaza y hoy no tienen ninguna) | 1.737 (EE. UU. 570, R. Unido 407) | 356 |
| Leads sin prueba (lista de Brevo del envío de BF) | ≈ 6.400 | sin dato |

**Qué sabemos que funciona y qué no:**

- Black Friday 2026: tres emails a ≈ 9.700 contactos (aperturas 28–45 %, clic 1,7–3,2 % en el primero) y WhatsApp. De
  los 80 pedidos de matrícula, 37 eran de familias con prueba sin matrícula y 6 de exfamilias; por canal, email 24 y
  WhatsApp 5 (proyecto FACEBOOK ADS). En noviembre volvieron 22 familias (16 con menos de 90 días fuera).
- RTG26 (27 ago–30 sep): 84 envíos a ≈ 5.000 contactos; el clic cayó del 3,3 % al 0,6 %, se dieron de baja 239 y se le
  atribuyen 11 altas. **Insistir quema la lista.**
- **Meta no entrega plantillas de marketing de WhatsApp a números de EE. UU.** (desde el 1 abr 2025, sin fecha de fin).
  EE. UU. es el 41 % de las familias activas y el 33 % de los exalumnos: a esa mitad solo se llega por email o, con
  consentimiento, por SMS. En el resto, cada plantilla de marketing cuesta $0,06–0,08.

**Propuesta: tres ventanas fijas, con tope de mensajes.**

| Ventana | Fechas | Oferta | Preparado |
| --- | --- | --- | --- |
| Enero | 5–17 ene (el win-back del 5–6 ene ya está previsto) | «Propósito 2027» y vuelta de exalumnos | 28 dic |
| Vuelta al cole | 23 ago–12 sep | La de la campaña de vuelta al cole | 13 ago |
| Black Friday | 22–29 nov | La de BF | 8 nov |

- Cuatro segmentos con mensaje propio: probaron hace ≤ 90 días, probaron o reservaron hace más, exalumnos y leads sin prueba.
- Máximo por familia y ventana: 3 emails y 1 WhatsApp (fuera de EE. UU.). Entre ventanas, solo automatizaciones.
- **Grupo de control del 10 %** que no recibe nada: es la única forma de saber cuántas habrían vuelto solas (en la cesta
  abandonada, el 61,5 % paga sin que nadie le escriba).
- utm y código por segmento, para contarlo en Stripe y en la base.
- Ficha: hipótesis, tres ventanas con mensajes segmentados recuperan más que envíos continuos; éxito = ≥ 40 altas por
  ventana por encima del grupo de control y ≤ 0,8 % de bajas de la lista por envío; tope £150 por ventana (plantillas);
  revisión a los 21 días de cada cierre (7 feb, 3 oct, 20 dic).

### 7.2 Otros planes de email

**Hoy:** 13.306 contactos; seis automatizaciones activas en Brevo (cuestionario en tres idiomas, carrito abandonado de
prueba y de matrícula y una sin nombre). Del 1 sep al 9 dic el email trajo 962 sesiones y 239 eventos clave (GA4) y 9–10
pruebas pagadas al mes (Stripe). Las tres automatizaciones propuestas en octubre (prueba sin pago, primer mes, tras la
baja) son entregas de Marta del 12 nov, 11 dic y 12 ene; no consta que estén activas.

**Propuesta, por orden:**

1. **Ciclo de vida completo el 31 ene:** prueba sin compra (días 0, 3 y 10, igual que la cadencia de ventas), primer mes,
   aviso antes de las pausas (verano y Navidad) y tras la baja (días 0, 21 y 60).
2. **Un boletín al mes, y solo uno,** a toda la lista: el libro y el evento del mes. Sustituye a los envíos de promoción.
3. **Listas de espera con secuencia** para portugués (enero) e italiano (marzo).
4. **La guía para padres en PDF** (aprobada; movida a marzo el 11 dic: anuncios del 1 al 28 mar) como entrada de
   contactos nuevos.
5. **Limpieza de la lista:** quien no abre en 180 días deja de recibir el boletín.

Meta: ≥ 25 pruebas pagadas al mes con origen email en junio (hoy 9–10) y bajas de la lista ≤ 0,5 % por envío. Sin
presupuesto de medios. Revisión el 30 jun.

### 7.3 Contenido orgánico: Instagram, TikTok y Facebook

Los dos planes están escritos desde el 3 dic y **siguen pendientes de tu OK** (docs/planes/redes-sociales-2027-plan.md y
tiktok-2027-plan.md). Resumen:

- **Instagram y Facebook:** hoy 15 pruebas pagadas al mes desde la bio y ≈ 7 familias con £0; 8 reels en 90 días en
  español y ninguno en francés desde agosto. Plan: del 5 ene al 28 mar, 5 reels a la semana en español y 3 en francés
  (también en la página de Facebook, 4.385 seguidores), 6 creadoras al mes con enlace propio y respuesta automática por
  comentario; tope £1.500; éxito = ≥ 40 pruebas pagadas en marzo a ≤ £40 y conversión ≥ 38 %; revisión el 14 abr. Los
  grupos de Facebook de familias de la diáspora se prueban en la segunda fase.
- **TikTok:** 0 pruebas desde septiembre y último vídeo el 10 jul. Plan: orgánico del 5 ene al 28 mar con £0 (puerta el
  14 abr: ≥ 48 vídeos, mediana ≥ 2.500 vistas y ≥ 4 vídeos con ≥ 10.000); solo si la cruza, Spark Ads con tope £2.000.

Lo que falta para arrancar el 5 ene es el OK y la fase 0 de diciembre (utm, enlace por creadora, perfiles).

### 7.4 Anuncios en ChatGPT (OpenAI)

**Dato propio:** ChatGPT ya nos manda el tráfico que mejor convierte: 608 sesiones y 298 eventos clave del 1 sep al 9 dic
(49 por cada 100 sesiones; Facebook de pago, 18), casi todo a `/french-classes-for-kids`. En Stripe solo 1–2 pruebas al mes
llevan su utm; el resto entra como orgánico.

**La plataforma** (leído el 10 dic): autoservicio en ads.openai.com desde mayo de 2026, mínimo de £15 al día por campaña,
anuncios solo a usuarios adultos de los planes gratuitos, segmentación por país y por tema de la conversación (no por
edad ni por palabras clave), píxel y API de conversiones. Coste por clic observado por terceros: $3–22. No he podido
verificar que ya se sirvan en Reino Unido.

Ficha: hipótesis, quien pregunta a ChatGPT por clases de idiomas para sus hijos compra la prueba a un coste parecido al
de Meta; 15 feb–14 mar; tope £600; éxito = ≥ 12 pruebas pagadas de Stripe a ≤ £45; si en 14 días no ha gastado £200, se
cierra; revisión el 22 mar. Es la plataforma nueva que probaría primero.

### 7.5 Anuncios en Reddit

**Dato propio:** Reddit no aparece entre las 45 primeras fuentes de tráfico (menos de 27 sesiones en 100 días).
**La plataforma:** mínimo $5 al día, clic a $0,20–4, segmentación por comunidad; el 44 % de sus usuarios de EE. UU. tiene
18–29 años y no he encontrado ningún caso de educación infantil.

Veredicto: probarlo sí, pero pequeño y cuando no compita con nada: 1–14 jun, tope £300, comunidades de crianza bilingüe y
educación en casa, éxito = ≥ 6 pruebas pagadas a ≤ £50; revisión el 21 jun. Si no gasta o no trae pruebas, no se repite.

### 7.6 Otra plataforma

| Plataforma | Dato propio | Qué hago |
| --- | --- | --- |
| **Microsoft Ads (Bing)** | Bing orgánico: 988 sesiones y 53 eventos clave (1 sep–9 dic) | **Probar en abril:** importar Marca y Francés de Google; tope £400 en 28 días; éxito = prueba pagada sin marca ≤ £60; revisión el 10 may |
| Threads | 0,06 % del gasto de Meta | Test ya aprobado: 11–24 ene, £300 |
| YouTube / Demand Gen | 12 sesiones desde YouTube en cinco meses | Test ya aprobado en GOOGLE ADS: £280 desde el 11 ene |
| Amazon Ads | — | Solo para los libros: £100 por título |
| Pinterest | 227 sesiones y 0 eventos clave | No: ya descartado con datos propios |
| Nextdoor, Snapchat, Spotify, Quora | — | No en 2027: sin encaje o sin forma de medir |

Regla: como mucho dos plataformas nuevas en prueba a la vez y ≈ £2.000 al año entre todas (dentro del paid aprobado).

### 7.7 Plan de Google Ads

**Hoy** (Supermetrics y proyecto GOOGLE ADS): £4.233 del 1 sep al 9 dic; noviembre, £1.126 y 29–32 pruebas, de las que 25
son de Marca. **Sin marca, la prueba cuesta £146** (límite £60) y el CPA a 28 días es de £131. Pausadas: keywords en
español (£1.336 y 15 conversiones desde septiembre), EE. UU. exacta y PMax. Google no es hoy una palanca para las 8.000.

Plan 2027: ≈ £15–18k en el año (≈ 5 % del paid), sin subir mientras el CPA sin marca pase de £90.

1. **Marca siempre encendida** (£311 en 100 días, 67 conversiones).
2. **Idiomas nuevos por búsqueda:** portugués en enero e italiano en mayo, £10 al día cada uno dentro de sus fichas. Es
   donde más sentido tiene Google en 2027: intención de compra en un idioma donde todavía no tenemos anuncios en Meta
   rodados.
3. **Francés en inglés:** se decide en el cierre de enero (£1.192 y 14 conversiones desde septiembre).
4. **Demand Gen:** test aprobado, £280 desde el 11 ene.
5. **Genérica de español:** no se reabre hasta tener la página de clases nueva y la landing de principiantes leída
   (≈ 90 clics).
6. **Conversiones offline:** ya suben solas; revisar en enero el doble conteo de Marca (Google cuenta 37 pruebas y la
   base 20).

El detalle semanal sigue en el proyecto GOOGLE ADS; aquí solo el presupuesto y la regla.

### 7.8 Marketing por SMS

**Dato propio, y es el hallazgo de esta revisión:** de septiembre a noviembre, el **19,0 % de las pruebas de EE. UU. no se
presentó** (157 de 828 con resultado), frente al 10,6 % en Reino Unido y el 10,3 % en el resto. EE. UU. son 859 de las
1.797 pruebas del trimestre. Si EE. UU. bajara al 10,5 %, serían ≈ 24 pruebas más al mes y, al 45 % de conversión,
≈ 10 familias al mes.

**Coste y normas** (leído el 10 dic): ≈ $0,013 por SMS en EE. UU. y ≈ $0,056 en Reino Unido; en EE. UU. hace falta
registrar la marca (10DLC) y, para SMS de marketing, consentimiento expreso por escrito y baja con STOP; en Reino Unido,
consentimiento específico o cliente propio con baja ofrecida al recoger el número.

Propuesta en dos pasos:

1. **Recordatorios de la prueba por SMS en EE. UU.** (24 h y 1 h antes). Es un mensaje de servicio, no de marketing.
   Ficha: hipótesis, en EE. UU. el WhatsApp no se lee y el SMS sí; 4 semanas desde que esté el registro (objetivo:
   febrero), la mitad de las pruebas de EE. UU. con SMS y la otra mitad como hoy; éxito = no presentados ≤ 12 % en el
   grupo con SMS; tope £100; revisión a las 4 semanas. Necesita a Daniel (n8n y proveedor de SMS).
2. **SMS de marketing, solo con permiso:** casilla de consentimiento en el pago de la prueba desde enero; primer uso en
   la ventana de vuelta al cole, solo a familias de EE. UU. que lo hayan dado (es donde no llega el WhatsApp).

### 7.9 Los libros como canal de adquisición

Amplía la sección 4. El problema de Amazon como canal es que no da los datos del comprador: el libro tiene que hacer el
trabajo de traerlo a nosotros.

1. **Página «Para familias»** al final de cada libro, con QR y un código por título (ya decidido).
2. **Material gratuito a cambio del email:** audios de las profes y fichas extra por QR. Convierte a un comprador anónimo
   en contacto de la lista. Meta: ≥ 15 % de las copias vendidas deja su email.
3. **El libro como regalo de referidos y de eventos:** la familia alumna regala el PDF del libro del mes a una amiga con
   su código (ver 7.12).
4. **Ficha de Amazon cuidada:** página de autora única, categorías infantiles y siete palabras clave por título (hecho en
   los cuatro actuales), y £100 de anuncios por título nuevo.
5. **Valoraciones de la audiencia propia** en la primera semana.

Medición: copias (KDP), registros por QR (Brevo) y pruebas pagadas con el código (Stripe). Expectativa con los supuestos
del 24 nov: ≈ 40 familias al año con doce títulos a una copia al día. Revisión el 31 jul.

### 7.10 Contratar una persona de marketing

**Lo que añade 2027 al equipo actual** (estimación de horas al mes, sin medir): libro del mes 60–80, eventos ≈ 17,
email y ventanas de retargeting ≈ 20, coordinación del orgánico y de creadoras ≈ 20, creatividades para anuncios ≈ 30:
**≈ 150–170 horas al mes, una jornada completa**. Hoy hay 20 horas a la semana de Marta (no consta cuándo acaban sus
prácticas) y Lucia lleva los anuncios.

De qué se encargaría:

- Operación de email, WhatsApp y SMS: segmentos, plantillas, envíos de las tres ventanas y el boletín mensual.
- Producción de «libro y evento del mes»: calendario, maquetación con plantilla, lanzamiento a la audiencia propia.
- Fábrica de creatividades: briefs, variantes, subtítulos y coordinación de las seis creadoras al mes.
- Publicación del orgánico en las tres redes y YouTube (títulos, descripciones, etiquetas).
- Puesta al día del seguimiento del plan.

Lo que no: estrategia, presupuesto ni tocar las cuentas de anuncios.

Coste de referencia ya usado en el plan de redes: £1.500–2.000 al mes, que equivale a 23–31 familias nuevas al mes a £65.
Las metas de las líneas que llevaría (retargeting, email, referidos, libros) suman ≈ 30 familias al mes. Propuesta:
decidir el 15 ene (cuando Marta entrega su primer experimento propio) si se le ofrece a ella o se abre el puesto;
incorporación en febrero; tres meses de prueba con dos medidas: libros y eventos en fecha, y ≥ 25 familias al mes desde
sus líneas en mayo.

### 7.11 YouTube: revisar, renombrar y poner palabras clave al contenido que ya existe

**Hoy** (auditoría del 3 dic): 63 vídeos, 1,5 mil suscriptores, ≈ 37 vistas al día y última subida en mayo de 2024.
40 títulos acaban en «| HeySpanish», 55 vídeos no tienen etiquetas, el canal no tiene palabras clave y 3 miniaturas no
coinciden con el título. Nadie lo tiene asignado. La fase 0 de YouTube está aprobada desde el 24 nov (£0–300).

Propuesta: Claude prepara la hoja con título, descripción (un solo enlace con utm) y etiquetas nuevas de los 63; se
aplican en YouTube Studio en dos tandas, los 20 más vistos antes del 15 ene y el resto antes del 31 ene, con tu OK a la
hoja. Meta: de 37 a ≥ 75 vistas al día el 31 mar y ≥ 30 sesiones al mes hacia la web (hoy 12 en cinco meses). Es barato
y hay que hacerlo antes de publicar nada nuevo; no esperes ventas de aquí.

### 7.12 Referidos: qué más hacer

**Hoy** (base, 23 sep–10 dic): 905 familias tienen código (759 activas, el 38 % de la base) pero solo 8 han referido:
12 amigos invitados, 17 pruebas (9 convertidas, el 53 %) y **5 altas, frente al objetivo de 25 del trimestre**. El
programa se conoce y la prueba referida convierte mejor que ninguna; lo que falla es que casi nadie comparte.

Propuesta:

1. **El evento como motor de referidos:** cada familia alumna puede invitar gratis a una familia amiga a cada evento,
   con su código. Es el gesto de compartir más fácil que podemos ofrecer, ocho veces al año.
2. **Compartir en un toque:** botón de WhatsApp con el mensaje escrito y el enlace con `?ref=`, estado de cada amiga y
   el importe en su moneda (pedido a Daniel en octubre; solo consta hecha la acreditación).
3. **Pedirlo en el momento bueno:** tras la cuarta clase, tras una valoración alta y con el informe de fin de trimestre.
4. **Probar el incentivo:** 30 $ de crédito frente a regalar a la amiga el libro del mes y su prueba.

Ficha: éxito = ≥ 15 altas referidas al mes en junio (hoy ≈ 2) a ≤ £40 por alta; revisión el 14 abr y el 30 jun.

### 7.13 ¿Campaña de alcance en TikTok?

No. El test de noviembre falló por retención (solo el 9,7 % llegó a 6 segundos), y el objetivo de alcance entrega
precisamente a quien menos retiene: compra impresiones a ≈ $4 por mil sin optimizar a interés, con un mínimo de $50 al
día. Si algún día hace falta crear una audiencia para retargeting, lo que toca es «visualizaciones de vídeo a 6 segundos»
con Spark Ads sobre vídeos orgánicos que ya retengan, y eso es la fase 2 del plan de TikTok (desde el 19 abr, si se
cruza la puerta del 14 abr).

### 7.14 Seguimiento

El plan se sigue en el artefacto «Plan 2027 de Diluu» (https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV): cómo vamos
frente al objetivo y al suelo mes a mes, las líneas con su estado y los pendientes con fecha, que se marcan en la propia
página. Los datos reales los actualiza la rutina de los lunes (plazas de hoy) y la revisión mensual del día 1 (cierre del
mes), desde `dashboard/plan-2027-data.js`.

## 8. Decisiones de Lucia y lo que sigue abierto

Decidido el 10 dic (tarde y noche, Bali):

1. Suelo 6.000 y objetivo 8.000.
2. **Paid sin techo fijo mientras la adquisición sea rentable: LTV:CAC ≥ 3:1** (cambia el techo de enero de £30.000 y los
   techos trimestrales aprobados por la tarde). Con el LTV12 de £248 y £10 de ventas por familia, 3:1 equivale hoy a un
   CAC de medios de Stripe de ≤ £73; noviembre (£68) da 3,2:1.
3. Portugués de Brasil; mercados principales, EE. UU. y Europa.
4. Orgánico: español (Daniela) y portugués (Evelyn) en enero; francés en marzo.
5. Italiano: ficha no aprobada; a finales de marzo se revisa presupuesto y se busca candidata; campañas en mayo.
6. Tres ventanas de retargeting con grupo de control del 10 % y tope de mensajes.
7. SMS: recordatorios de la prueba en EE. UU. y casilla de consentimiento en el pago.
8. Tests de ChatGPT (£600), Microsoft Ads (£400) y Reddit (£300).
9. Libros, Victoria; eventos, Laura, con el plan de eventos definido el 10 ene.
10. Entrada de los eventos: 5 €, con la clase de prueba de regalo.
11. Una familia amiga gratis en cada evento para las familias alumnas.
12. Código de los libros: clase de prueba gratis, uno por título.

Sigue abierto:

1. ~~Cómo se aplica el 3:1 mes a mes.~~ **Aprobado por Lucia el 10 dic (≈ 23:00 Bali): tres tramos.** Subir sin techo
   mientras el CAC de medios sea ≤ £65; mantener entre £65 y £73; bajar un 15 % por encima de £73; nunca más de un 20 %
   de subida por semana. Motivo: el 3:1
   se cumple de media cuando las últimas familias ya cuestan más (la familia marginal del Q3 de 2026 salió a £86, 2,6:1),
   y el LTV12 es del 4 nov con meses de calendario: si los meses pagados fueran 6,5 en vez de 7,3, 3:1 serían £64.
2. Persona de marketing: en enero, Marta o vacante.
3. Orgánico: tope de £1.500, creadoras y TikTok, al ver el plan con Daniela y Evelyn.
4. Horas de Victoria y de Laura.
5. ~~Lista de países de la campaña de Europa de portugués~~: todos menos Portugal (Lucia, 18 dic). Japón, Australia y Canadá esperan a la primera lectura a 14 días (Lucia, 18 dic).
6. Email de ciclo de vida, plan de Google Ads y hoja de YouTube (propuestas de la sección 7 sin respuesta).

## 9. Lo que no se sabe

- Demanda de portugués e italiano (el reparto por idioma es un supuesto a partir del francés).
- Demanda y disposición a pagar de los eventos; horas reales de producción de un libro.
- Capacidad de profes para pasar de 3.386 a 8.000 plazas (no está en los datos de marketing).
- Si el CAC aguanta ≤ £65 con un gasto de £32–45k al mes: hoy ya está en el límite con £20k.
- Fechas de la pausa de Navidad de 2027 y del Prime Day; las fechas escolares son aproximadas.
- Sigue abierto el aviso del 24 nov: si parte de las «familias nuevas» de Stripe de 2026 venían de Seal, el CAC
  histórico está infravalorado.

## Fuentes

- Base de producción (solo lectura, 10 dic 2026): 3.386 plazas activas (2.424 de español y 962 de francés), 2.016 familias
  activas (979 con una sola plaza), 3.753 familias con alguna matrícula; plazas nuevas: octubre 448, noviembre 531,
  1–9 dic 189; del 2 oct al 9 dic, 1.147 plazas nuevas con el stock de 2.882 a 3.386 (643 perdidas en 69 días, ≈ 9,1 % al mes).
- Stripe (Sigma, 10 dic): noviembre, 321 suscripciones nuevas, 299 vivas hoy y 294 familias nuevas; 1–9 dic, 91.
- Supermetrics: Meta £19.169 y Google £1.126 en noviembre; £5.132 y £145 del 1 al 9 dic. CAC de medios de noviembre
  ≈ £68 (leído el 10 dic con las suscripciones vivas hoy, no al cierre del mes).
- Audiencias de retargeting: `scripts/audiencias-retargeting.cjs` (base, 10 dic; las pruebas están registradas desde
  marzo de 2025 y la asistencia solo en 2.618 de ellas). No presentados por país: pruebas del 1 sep al 30 nov.
- Email: 124 campañas de Brevo del 25 sep al 9 dic (API, estadísticas globales) y seis automatizaciones activas.
  Orígenes de las pruebas pagadas: Stripe (Sigma), sep–9 dic. Tráfico por fuente: GA4, 1 sep–9 dic.
- Referidos: `scripts/referidos.sh 2026-09-23 2026-12-10`. Cierre de noviembre: `scripts/mes-datos.cjs 2026-11`.
- Google Ads por campaña: Supermetrics, 1 sep–9 dic; CPA sin marca, informes del proyecto GOOGLE ADS (2 y 7 dic).
- Plataformas nuevas, SMS y WhatsApp: páginas de ayuda de OpenAI, TikTok, Twilio, ICO y Meta y tarifas publicadas por
  terceros, leídas el 10 dic; los CPC y CPM son de terceros y orientativos.
- Brevo: 13.306 contactos (10 dic). Redes: lectura del 3 dic (docs/analisis/redes-sociales-estado-2026-12-03.md).
- Libros: docs/analisis/amazon-huecos-titulos-2026-12-03.md y libros-amazon-2026-11-24.md. Idiomas:
  docs/analisis/idiomas-siguientes-2026-11-25.md. Fichas: docs/planes/portugues-2027-ficha-experimento.md y
  pruebas-captacion-2027-fichas.md.
- Fechas de 2027 calculadas por calendario (Semana Santa 28 mar; Acción de Gracias 25 nov; Black Friday 26 nov).
