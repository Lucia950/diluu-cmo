# Decisiones (más reciente arriba)

- **2027-01-01** · **Rutina diaria de Google Ads: 11:30 Bali de martes a domingo y 15:30 Bali los lunes** (Lucia,
  ≈ 11:50 Bali: «ok lo hacemos así»; pidió primero las 08:30). Motivo de no ir a las 08:30: son las 00:30 de Londres
  y Google tarda ≈ 3 h en cerrar el día de la cuenta; los lunes sigue a las 15:30 porque el registro semanal regenera
  los CSV de conversiones ≈ 14:45 Bali. Textos al día en `google/CLAUDE.md` y en las skills `google-ads-diaria` y
  `registro-semanal`. **Sin hacer: el horario, el nombre y el encargo de la rutina en la nube**
  (`trig_01R1AFFw2HC8MJG3hCdw8rEc`), que la sesión en la nube no puede editar: los cambia Lucia en claude.ai/code ›
  Rutinas (`CRON_TZ=Asia/Makassar 30 11 * * 0,2-6` y `30 15 * * 1`). Hasta entonces sigue a las 15:30 todos los días.

- **2027-01-01** · **Google Ads: «Recommendations Auto-Apply» estaba activo para 9 tipos; desactivado** (Lucia: «me miras esto», sobre el pendiente abierto desde el 16 nov; Claude, desde su Chrome,
  ≈ 11:05 Bali; Recommendations › Auto-apply settings de la cuenta 458-420-8097). Activo para **9 tipos, todos
  desde el 20 abr 2023**: los 6 de «Maintain your ads» (rotación optimizada, mejorar anuncios adaptables, quitar
  palabras clave redundantes, quitar negativas en conflicto, segmentación optimizada, actualizar el seguimiento
  de conversiones) y 3 de los 14 de «Grow your business» (ajustar CPA objetivo, ajustar ROAS objetivo, visitas a
  tienda como objetivo de cuenta). Aplicaciones que registra la pestaña History: redundantes 25 (última, 13 nov
  2026: es la que quitó [Spanish course for kids]), anuncios adaptables 4 (24 ago 2026) y negativas en conflicto
  3 (24 oct 2026); los otros seis, ninguna. Sin marcar: añadir palabras clave, concordancia amplia, Display y
  los cambios de estrategia de puja. **Riesgos, lectura de Claude:** «ajustar CPA objetivo» puede mover el £65
  de las genéricas cuando vuelvan el 2 ene; «quitar negativas en conflicto» toca las listas compartidas;
  «mejorar anuncios adaptables» reescribe titulares (también los de portugués). **Propuesta de Claude:** desactivar los 9
  (aprobada, ver abajo). **Inferencia, sin comprobar:** los enlaces de sitio «Added by Google AI» de Marca
  (17 nov y 7 dic) no salen de aquí (ninguna fecha coincide), sino del ajuste de recursos creados
  automáticamente, que no se ha mirado. Apuntado en `google/CLAUDE.md`.
  **Desactivados los 9 (Lucia, ≈ 11:10 Bali: «Sí, desactívalos»; hecho por Claude en la interfaz, ≈ 11:13 Bali).**
  Releído tras recargar la página: Manage, 0 de 6 y 0 de 14; History, «Auto-apply is on for 0 recommendation
  types», los 9 en «Off». Cierra la alerta abierta desde el 16 nov (`google/CLAUDE.md`, al día: desde hoy un cambio
  de ese autor en el historial es una incidencia). **Cómo se guarda:** esa página no tiene botón de guardar; el
  diálogo «Save changes to your auto-apply settings?» solo sale al ir a otra pestaña de Recommendations (cambiar
  entre Manage y History descarta lo desmarcado sin avisar). Nada más tocado en la cuenta. **Sin hacer:** mirar el
  ajuste de recursos creados automáticamente. **Subido a GitHub el 1 ene con el OK de Lucia** («Sí, súbelo»), antes
  de la rutina de Google de las 15:30 Bali; de este fichero solo esta entrada (las demás del 30 dic al 1 ene son de
  otras sesiones y siguen sin subir).

- **2026-12-30** · **«Enero al 50 %» a un día del cierre, libro de francés con fecha y plan, y enero frente al objetivo:
  propuestas de Claude, sin aprobar** (Lucia lo pide, ≈ 21:30 Bali; datos leídos hasta las 13:41 UTC).
  (1) **«Enero al 50 %», 16–30 dic (base de producción, `enrolment_orders` con el código o la página de la oferta;
  `resultados.py` de `_email-preview/enero-50/` y un desglose en el scratchpad):** 36 familias, 44 alumnos y 66
  matrículas (58 de español y 8 de francés; 1 individual); 34 familias nuevas y 2 que vuelven. Primera ronda
  (16–22 dic) 22 familias y 41 matrículas; segunda (23–30 dic) 14 y 25. Cobrado ≈ £1.204 y otro tanto de descuento
  (≈ £33 por familia). EE. UU. 18, Reino Unido 9. Días entre la prueba y la compra: 0–7 días 11, 8–14 días 8, más de
  14 días 15 (mediana 12). En el mismo periodo, 46 familias pagaron un pedido sin la oferta.
  **Por público:** prueba sin curso de la primera ronda, 17 de 247 (6,9 %); segunda ronda (emails del 23, 26 y 27, 75 envíos),
  5 familias más las 4 del grupo de control; **familias que cancelaron, 2 de 1.514** con dos emails (≈ 3.000 envíos, 25 bajas de la lista); 9 familias
  de fuera de las listas (ventas o enlace reenviado). **Por último enlace:** email 15, sin utm 15, WhatsApp 4, SMS 2.
  **WhatsApp del 21 dic:** 7 de 102 compraron después (6,9 %) frente a 5 de 140 sin WhatsApp (3,6 %). **SMS del
  28 dic a EE. UU. (el número de Brevo ya envía):** 88 enviados, 87 entregados, 4 compras en 48 h (4,5 %), 2 bajas.
  **El grupo de control no sirve:** 4 de 28 compraron (14,3 %), las 4 con la oferta, 2 antes del 23 dic por un enlace
  sin utm. **La conversión de las pruebas no ha vuelto a noviembre** (familias nuevas con prueba asistida, a 14 días,
  `scratchpad/cohortes.cjs`): semanas de noviembre 39–50 %; 30 nov 36,9 %; 7 dic 33,3 %; 14 dic 35,5 %; 21 dic 35,3 %
  (17 familias). **Lectura de Claude:** el éxito de la ficha (≥ 20 familias sobre el control) no se puede demostrar;
  el punto de equilibrio (≈ 12 familias adicionales) es probable, porque 15 compraron más de 14 días después de la
  prueba, cuando en octubre lo hacía el 12 %. Para quien canceló, el descuento no funciona. Quedan el email 4 de
  hoy (≈ 70 familias, 15:00 UTC, en cola), el SMS del 31 (105 familias, 17:00 UTC, en cola) y el WhatsApp del 31, que
  pide el OK de Lucia. Sin mirar: usos del código en Stripe.
  (2) **Libro de lectoescritura en francés: lanzamiento el martes 23 feb 2027** (Lucia: «decide tú la fecha»). Sube
  a Amazon el 27 ene, a la venta sin anunciar el 1 feb, primeras lectoras desde el 2 feb, lanzamiento el 23, World
  Book Day el 4 mar, email de valoración el 9 mar, Francofonía el 20 mar y lectura a 30 días el 25 mar. Motivo de la
  fecha: 1–5 feb, ficha sin valoraciones; 8–12 feb, Carnaval; 15–19 feb, vacaciones de mitad de trimestre en Reino
  Unido e Irlanda (114 de 327 familias) y dos arranques de Lucia; el 19 feb se lee el libro de español a 30 días.
  **Público (base, 30 dic):** 327 familias activas con un niño en francés 4–6 o lectoescritura (348 alumnos): EE. UU.
  117, Reino Unido 108, Australia 27, Alemania 24; contacto en francés 205, inglés 118, español 4; 310 familias
  probaron francés 4–6 en doce meses sin matricularse. El QR y el código ya existen (`l.diluu.com/libro-lecto-fr`,
  `LIBRO-LECTO-FR`, 0 usos). **Cargado en el Plan 2027** (pestaña Lanzamientos, `libro-leer-fr`: 18 pasos y 4
  decisiones; versión 1798638754-c827; probado en local, sin abrir en vivo). **Todo es de Claude, sin confirmar:**
  objetivos (≥ 45 copias y ≥ 7 valoraciones a 30 días, provisionales hasta el 2 feb), tope £90, precio $9,99 si tiene
  las páginas del de español, dos emails, tres piezas de redes y el reparto (Victoria, Amazon entera; Morgane, el
  francés y las redes). **Claude no ha visto el libro** (no está en el Drive de Lucia) ni ha leído el estante de
  francés de Amazon.com y Reino Unido. La tarea «libros de enero aprobados» (8 ene) ya no nombra el de francés.
  (3) **Enero frente al objetivo.** Senda: 3.900 plazas el 31 ene (suelo 3.650). Hoy 3.445, con 43 cancelaciones ya
  fijadas hasta el 31 ene. Con pérdida del 8,3–9,5 % hacen falta ≈ 740–780 plazas nuevas para el objetivo y ≈ 490–530
  para el suelo. El gasto previsto (≈ £17–18,5k) es el 55 % de lo que supone la senda (£32.200); a CAC £65 son ≈ 285
  suscripciones, ≈ 510 plazas, más ≈ 70 de familias que ya son alumnas: **≈ 3.700–3.750 el 31 ene (estimación de
  Claude), entre el suelo y el objetivo.** Datos nuevos: 975 de 2.023 familias activas tienen una sola plaza; las
  plazas nuevas de familias que ya eran o habían sido alumnas bajan de 129–186 al mes (jul–oct) a 76 (nov) y 66
  (dic); del 30 dic al 31 ene hay 68 pendientes en el plan, 51 con Lucia y 32 en la semana del 4 ene; portugués vendió
  8 pruebas con £57 en su primer día (29 dic, diario de Meta; un día no es lectura); el pago de la prueba volvió al
  81 % el 29 dic. **Propuestas de Claude, sin aprobar:** (a) subir Meta un 20 % los lunes 11, 18 y 25 ene si la
  prueba pagada cuesta ≤ £40 (≈ +£5.200 en el mes, ≈ +95 plazas, la mitad en enero), sin esperar al CAC de
  suscripciones, que va con un mes de retraso; (b) segunda clase a mitad de precio el primer mes para las 975
  familias con una plaza, en el boletín del 21 ene, con la mitad de las familias sin descuento como control;
  (c) SMS a EE. UU. como canal fijo: a las 48 h de la prueba sin compra y como recordatorio de la prueba (no
  presentados: 19,0 % en EE. UU. frente a 10,6 % en Reino Unido, sep–nov); (d) portugués: segunda profe confirmada
  antes del 7 ene si el ritmo se mantiene; (e) mover la ventana de retargeting al 11–23 ene, porque sus tres planes
  vencen el 2, 5 y 6 ene y las plantillas pasan por Meta; (f) sacar de enero los tests de Threads y Demand Gen y los
  cambios de YouTube. Sin comprobar: qué caso de uso de SMS aprobó Brevo (rechazó la casilla que juntaba
  recordatorios y ofertas).

  **Respuestas de Lucia (30 dic, ≈ 22:00 Bali) y comprobaciones de Claude (hasta ≈ 22:30).**
  (4) **Libro de francés: la parte de Amazon la lleva Lucia, no Victoria; las redes, Morgane** (Lucia). Plan 2027
  actualizado (versión 1798639851-1b26): los cinco pasos de Amazon (27 ene, 1, 3 y 8 feb y 15 mar) pasan a Lucia, con
  la ficha, los textos y el contenido A+ preparados por Claude en borrador. **Sin confirmar:** que Morgane revise
  también el francés del libro y de los envíos (Lucia solo nombró las redes).
  (5) **Aprobado por Lucia: Meta sube un 20 % los lunes 11, 18 y 25 ene si la prueba pagada cuesta ≤ £40**, sin
  esperar al CAC de suscripciones del mes. Es una regla de enero que se suma a la de tres tramos. **Puesto por
  Claude, sin confirmar:** «prueba pagada» = gasto de Meta de los 7 días anteriores (lunes a domingo) ÷ pruebas
  pagadas de Stripe de esos días sin las de Google; el 20 % se aplica al total diario comprometido (≈ £510 desde el
  31 dic, con retargeting y portugués: ≈ £610, £735 y £880 si se cumplen las tres) y el reparto por línea lo propone
  la rutina de Meta y lo aprueba Lucia; si el 18 ene el CAC de medios del 1 al 17 ene pasa de £73, vuelve a mandar
  la regla de tres tramos. Tres pendientes en el plan (`t-270111-`, `t-270118-` y `t-270125-meta-subida`).
  (6) **Francés en Meta vuelve el jueves 31 dic** (Lucia pregunta cuándo): ya estaba aprobado el 26 dic (A120 v2) y
  lo aplica la rutina de Meta: campaña principal a £45 al día (antes del parón, £90) y test a £60 con las piezas 213
  y 222. Leído por API el 30 dic ≈ 22:05 Bali: `FR — Prospecting — Compra de prueba`, en pausa, con el presupuesto ya
  en £45 y sus dos conjuntos activos (basta encender la campaña). El conjunto que lleva Australia sigue con el aviso
  3858810 (no sirve en Australia). **Sin comprobar:** el test de francés por API.
  (7) **Segunda clase a mitad de precio: no se aprueba.** Lucia recuerda que existe un descuento de hermanos del
  20 % y revisa en el CRM si se está comunicando (pendiente `t-270112-hermanos`, fecha de Claude). **Leído en
  producción el 30 dic:** en los cobros por familia (`v3-family-billings`, 2.282) no hay ningún acuerdo que nombre a
  los hermanos (los 8 acuerdos que hay son de contenido); lo que hay es la tarifa por tramos según las clases
  semanales de la familia (`pricedTierUnits`: 1 → 1.135 familias, 2 → 901, 3 → 86, 4 o más → 119): en euros, cada
  clase cuesta 12,75 € con una a la semana, 11 € con dos (−13,7 %) y 10 € con tres (−21,6 %). **Inferencia de
  Claude, sin confirmar:** el «20 %» es ese tramo y vale igual para un hermano que para la segunda clase del mismo
  niño. 465 familias activas tienen dos alumnos o más y 1.558, uno solo.
  (8) **SMS a EE. UU. como canal fijo: OK de Lucia; qué aprobó Brevo, comprobado** (Brevo › Configuración › Campañas
  › Id. de remitente SMS, leído desde el Chrome de Lucia, sin cambiar nada). `+18669599482`, «United States»,
  **«Verificada»**; caso de uso declarado, **«Marketing»**, 10.000 mensajes al mes: «promotional offers and news
  about our courses, up to 8 messages per month», y la documentación dice «It covers marketing texts only». La fila
  lleva las dos etiquetas de contenido (Promotional y Transactional). Queda un borrador sin enviar, `TFN_PENDING_24`.
  La casilla en vivo (`sms-consent-2026-12-22`) dice «Quiero recibir por SMS ofertas y novedades de Diluu».
  **Consecuencia:** el SMS a las 48 h de la prueba sin compra cabe en lo aprobado (pendiente `t-270111-sms-48h`);
  **los recordatorios de la prueba no**: ni el caso de uso ni la casilla actual los cubren. Hace falta pedir a Brevo
  un segundo caso de uso y un aviso propio junto al teléfono (pendiente `t-270108-sms-recordatorios`; lo envía
  Lucia). Dato: de las 1.141 altas registradas de octubre al 30 dic, 1.104 aceptaron el texto antiguo, que sí decía
  «recordatorios de clase y ofertas»; 37, el nuevo. Teléfonos +1 con alta: 177 en octubre, 292 en noviembre y 190
  en diciembre (sin quitar repetidos entre meses). **Sin decidir:** si el recordatorio va a toda familia de EE. UU.
  que reserva o solo a quien marca la casilla.
  (9) **Portugués: segunda profe confirmada antes del 7 ene, OK de Lucia** (pendiente `t-270107-pt-profe2`).
  (10) **La ventana de retargeting se queda del 5 al 17 ene** (Lucia: las plantillas de WhatsApp se aprueban el
  mismo día). Retirada la propuesta de Claude de moverla al 11–23 ene. **Sin contestar:** sacar de enero los tests
  de Threads y Demand Gen y los cambios de YouTube (siguen en el plan el 11 ene).
  **En `meta/`:** la regla de enero, apuntada en `CLAUDE.md` y en el backlog (A123); sin subir a GitHub.

- **2026-12-29** · **Portugués, búsqueda de Google: campaña diseñada por Claude, sin crear en la cuenta** (Lucia lo
  pide, ≈ 22:00 Bali; pendiente `t-261230-pt-google`; diseño completo en
  google/informes/2026-12-29-campana-portugues-propuesta.md). **Todo es propuesta de Claude, sin aprobar.**
  (1) **Datos (planificador de Google por Supermetrics, 29 dic):** en portugués, todas las búsquedas con «crianças»
  están en el tramo más bajo (10 al mes) en EE. UU., Reino Unido, Irlanda, España, Italia, Francia, Alemania y Suiza;
  **Google no da cifra de ninguna búsqueda con «for kids», «para niños» ni «pour enfants»**, tampoco de español ni
  de francés (oculta los términos sobre menores: corrige la lectura del 24 dic de que «no hay búsqueda en inglés»).
  Términos de adultos: «portuguese classes» 720 en EE. UU. y 140 en Reino Unido frente a 5.400 y 720 de «french
  classes» (portugués = 10–30 % del francés; EE. UU. = 3–5 veces Reino Unido). Molde, 23 oct–22 dic: Francés -
  keywords FR, 969 impresiones, 137 clics, £198, 3 pruebas (£66), y gastó £3,24 al día de £10; Francés - idioma
  Inglés, 3.481, 223, £602, 3 pruebas (£201).
  (2) **Veredicto de Claude:** la campaña no gastará £10 al día ni llegará a ≤ £45 por prueba. Estimación para enero,
  solo Europa: £50–170, 25–95 clics, 0–3 pruebas. Sirve para recoger a quien ve el anuncio de Meta y luego busca, y
  para leer los términos de búsqueda.
  (3) **Diseño:** una campaña, `Búsqueda - Portugués`, £10 al día, solo red de búsqueda, presencia, todos los
  idiomas, **los 30 países de Europa de la campaña de Meta y sin EE. UU.** (su campaña de Meta está en pausa desde el
  28 dic por falta de profe para sus tardes); **Maximizar clics con CPC máximo £2,50** hasta el 28 ene (el resto de
  genéricas va con CPA £65); dos grupos, portugués (18 palabras clave de frase → `/trial-pt/`,
  `utm_campaign=busqueda-portugues-pt`) e inglés (15 → `/trial-pt/?lang=en`, `busqueda-portugues-en`), cada uno con
  15 titulares, 4 descripciones, 4 enlaces de sitio y 6 textos destacados; lista nueva «Diluu · No comercial PT».
  Sin términos de adultos, sin precio y sin cifra de reseñas en los anuncios. **Añadido de Claude, sin pedirlo
  Lucia:** grupo `Marca - Português` (`marca-pt`) y enlace de sitio «Aulas de português» en la campaña de Marca,
  porque hoy quien busca «diluu» tras ver el anuncio de portugués acaba en `/trial-sp/?lang=es`.
  (4) **Lectura:** 14 ene (términos y países, sin CPA) y 28 ene (≥ £150 y 0 pruebas de Stripe → se pausa el grupo que
  no convierte). Pruebas por Stripe, `landing = /trial-pt/` con `utm_source = google`.
  (5) **Avisos:** en Francia, Suiza y Luxemburgo quien busca en portugués es sobre todo de Portugal (de memoria, sin
  cifra) y las clases son de portugués de Brasil: los anuncios dicen «Professoras brasileiras» y «Português do
  Brasil»; el grupo en inglés trae familias que empiezan de cero (en español, ≈ 20 % de matrícula frente a ≈ 60 %);
  **los textos en portugués no los ha revisado Evelyn**; la lectura diaria de Meta cuenta como suyas las pruebas con
  `landing = /trial-pt/` y tendrá que separar por `utm_source` cuando Google esté encendido (sin escribir todavía en
  `meta/`). Comprobado: `/trial-pt/` carga la etiqueta `AW-722667474` y no lee `ws_message`.
  **Sin hacer:** crear la campaña (pide el OK de Lucia), los añadidos de Marca y decidir cómo entra EE. UU. (propuesta:
  campaña aparte).
  (6) **Lucia (≈ 22:40 Bali): «Sí, créala en pausa».** Claude la montó en el asistente de Google Ads desde el Chrome
  de Lucia y a las ≈ 22:50 Bali **sigue siendo un borrador sin publicar** (borrador 10228554292): nombre, solo
  búsqueda, 30 países en «Presence», Maximizar clics con CPC máx. £2,50, inicio 31 dic, £10 al día, las 18 palabras
  clave de frase, 15 titulares y 4 descripciones del grupo en portugués. **Parado en el paso de revisión: Google pide
  «Confirm that it's you»** (verificación de identidad de la cuenta de Google) y, hasta que Lucia la pase, no guarda
  ni publica nada («Changes failed to save»). Claude no la pasa: es la contraseña o el segundo factor de Lucia.
  **Sin hacer:** publicar y pausar, renombrar el grupo, grupo en inglés, lista «Diluu · No comercial PT», enlaces de
  sitio, textos destacados y los dos añadidos de Marca. **Incidencia de Claude:** al escribir un titular sin el
  cursor en el campo, Google Ads tomó las teclas como atajos y salió del asistente; el historial de cambios del 28–29
  dic está vacío y las campañas siguen igual (Marca activa, genéricas en pausa): no cambió nada. El borrador traía
  además 24 palabras clave amplias que Claude no escribió («curso frances», «aulas online»…; sugerencias de Google):
  quitadas. Con ellas la estimación de Google era de 289–431 clics a la semana; con las 18 de frase, **65 clics a la
  semana a £1,08 (£70)**, por encima de la estimación de Claude (25–95 clics en todo enero).
  (7) **Lucia pasó la verificación (≈ 23:00 Bali: «Ya la he pasado») y Claude publicó la campaña y la dejó en pausa;
  comprobado por API a las ≈ 23:20 Bali.** `Búsqueda - Portugués` (id 24675276630): **en pausa**, £10 al día, inicio
  31 dic, Maximizar clics con CPC máx. £2,50, solo búsqueda, presencia, los 30 países, todos los idiomas. Grupos
  `Português - Aulas para crianças` (203866787460; 18 palabras clave de frase, anuncio 836151573480) y
  `Portuguese - Classes for kids` (208294601012; 15 de frase, anuncio 836286191189); los dos anuncios, aprobados sin
  incidencias de política; cada grupo, con sus 4 enlaces de sitio y sus 6 textos destacados. Lista nueva «Diluu · No
  comercial PT» (12413197531, 36 términos) y las de competidores, marca, alumnos actuales y No comercial EN, aplicadas
  a la campaña (leídas antes: ninguna bloquea las palabras clave). En `Marca - Diluu`: grupo `Marca - Português`
  (201857238646; 5 exactas, CPC máx. £0,65, `marca-pt`, anuncio 836152060305), **en pausa**, y enlace de sitio «Aulas
  de português» a nivel de campaña, **en pausa**. **Nada se enciende solo el 31 dic:** hay que activar tres cosas
  (campaña, grupo de Marca y enlace de sitio) y pide el OK de Lucia. **Puesto por Claude, sin confirmar:** dejar en
  pausa también los dos añadidos de Marca (el «en pausa» de Lucia era de la campaña); enlaces de sitio y textos
  destacados a nivel de grupo; «No comercial EN» aplicada a toda la campaña. **Incidencias:** el grupo de Marca estuvo
  activo ≈ 20 segundos entre guardarlo y pausarlo (0 impresiones) y el enlace, ≈ 1 minuto y en revisión; un clic de
  Claude abrió el editor de puja del grupo `Marca` y se canceló sin cambios (sigue en £0,65, leído por API). El
  historial de cambios del conector seguía vacío a las 23:20 (tarda en listar). **Visto de paso:** `Marca` lleva dos
  enlaces de sitio a nivel de grupo «Added by Google AI» (17 nov y 7 dic), recursos automáticos que nadie aprobó
  (alerta abierta de «Recommendations Auto-Apply»); y la campaña de Marca se sirve también en Portugal. **Sin
  hacer:** encenderla; la revisión de Evelyn de los textos en portugués; decidir cómo entra EE. UU. **En `meta/`:**
  apuntado en `contexto/negocio.md` que, con Google encendido, las pruebas de `/trial-pt/` se separan por
  `utm_source`; sin subir a GitHub.
  (8) **Subido a GitHub el 30 dic con el OK de Lucia («Sí, súbelo»):** `diluu-cmo` (commit 0cea295) y la nota de
  `diluu-meta-ads` (50e2c30). **Llegó tarde para la rutina de Google del 30 dic (15:33 Bali):** vio los 29 cambios
  del 29 dic en el historial sin nota en el repo y los describió como alerta de integridad en su diario
  (`google/informes/diario/2026-12-30.md`); no cambió nada en la cuenta y dio por bueno que encajan con la decisión
  del 18 dic. Sus dos avisos están contestados aquí: sin EE. UU. es a propósito (punto 3) y la pausa también (punto
  7). `google/CLAUDE.md` y `google/memoria` chocaban con lo que escribió la rutina: resueltos conservando los dos
  lados, con la nota de la sesión como la que manda. El commit lleva además las entradas de otras sesiones que
  estaban sin subir en este fichero (Escocia, 29 dic; Notion Q4, 28 dic; mix del Q4 de Daniela). **Dato de Meta del
  primer día (diario de `meta/` del 30 dic):** la campaña de portugués de Europa vendió 8 pruebas el 29 dic con £57
  (£7 por prueba; Reino Unido 5, Países Bajos 3). Un día no es una lectura; la de 14 días es el 14 ene.
  (9) **Encendidas las tres el 30 dic, ≈ 21:52–21:54 Bali (Lucia: «Sí, enciéndelas», a la pregunta de Claude de
  encenderlas el 31 dic desde su Chrome).** Hecho por Claude en la interfaz y releído por API a las ≈ 21:56 Bali:
  `Búsqueda - Portugués`, **ENABLED** y en estado «Pending» (no sirve hasta su fecha de inicio, el 31 dic a las 00:00
  de Londres, 08:00 Bali); grupo `Marca - Português`, **ENABLED** («Eligible»); enlace de sitio «Aulas de português»,
  activo («Eligible» en la interfaz; la API lo lista sin estado). Lo demás, igual que el 29 dic: £10 al día, CPC máx.
  £2,50, 30 países, las cinco listas de negativas, los dos grupos y sus recursos; `Marca` y `Marca - Francés`, sin
  tocar. **Decidido por Claude, sin confirmar:** hacerlo la noche del 30 dic y no el 31; para la campaña es
  equivalente (la fecha de inicio la retiene), pero **el grupo y el enlace de Marca sirven desde el 30 dic, unas 10
  horas antes del 31 de Londres** (5 palabras clave exactas de marca, CPC máx. £0,65, dentro de los £6 al día de
  Marca; la campaña de Meta de portugués corre desde el 29 dic). **Sin hacer:** la revisión de Evelyn de los textos
  en portugués y decidir cómo entra EE. UU. Lecturas: 14 ene (términos y países, sin CPA) y 28 ene.
  **Subido a GitHub el 30 dic con el OK de Lucia («Sí, súbelo», ≈ 22:10 Bali):** `diluu-cmo` (commit ef6db3d) y la
  nota de `diluu-meta-ads` (7fffb32), antes de las rutinas del 31 dic. Sin subir, por ser de otra sesión:
  `dashboard/plan-2027-data.js` y `plan-2027-objetivo-8000.md` aquí, y `CLAUDE.md` y el backlog en `meta/`.

- **2026-12-29** · **Profe y madre en Escocia: piloto de 5 vídeos en enero, acordado; contrato en borrador, sin firmar**
  (Lucia, ≈ 17:20 Bali, tras la reunión del 28 dic; redactado por Claude hasta ≈ 17:45; pendiente
  `u-261221-alba-contenido`).
  (1) **Acordado en la reunión (Lucia):** piloto de **5 vídeos entregados en enero de 2027, a £50 por vídeo, más las
  clases de su hijo gratis**; a ella le parece bien que el niño salga en los vídeos. Cambia la propuesta del 26 dic:
  5 vídeos y no 8, libras y no euros (£50 ≈ 58 €; tope del piloto £250), enero y no 11 ene–7 mar. **Lucia no nombró
  el extra de 50 € por reel de más de 10.000 vistas ni los dos primeros vídeos como prueba: no están en el contrato.**
  (2) **Contrato, borrador de Claude en un documento editable:** «Acuerdo de colaboración de contenido: piloto de enero
  de 2027» (https://claude.ai/artifact/DUd4PEyqGst37uznWEQoTH; privado de Lucia). Siete cláusulas (partes, entregables,
  pago, derechos, participación del menor, duración y terminación, ley y firmas), Anexo I (temas y fechas) y Anexo II
  (consentimiento de los progenitores para la imagen y la voz del menor, con tres casillas: cara, nombre de pila y
  uso en publicidad de pago). **Sin enviar ni firmar. Claude no es abogado: nadie con formación jurídica lo ha revisado.**
  (3) **Puesto por Claude, sin confirmar** (entre corchetes en el documento): clases gratis = la plaza que el niño
  tiene hoy, del 4 al 31 ene; pago con la liquidación de clases de enero y, como muy tarde, el 15 feb; licencia
  exclusiva de dos años, mundial, para redes, web, email y anuncios; una regrabación por vídeo y revisión en cinco
  días hábiles; un vídeo aceptado se paga aunque no se publique; retirada del consentimiento del menor en cualquier
  momento, con siete días para retirar las piezas; grabar con el niño como mucho 30 minutos al día y fuera del horario
  escolar; terminación con siete días de aviso; los cinco temas (cinco de los ocho del 26 dic) y sus fechas de entrega
  (8, 8, 15, 22 y 29 ene).
  (4) **Huecos que solo puede rellenar Lucia:** la sociedad de Diluu que firma, su número de registro y su domicilio
  (en el repo no consta qué sociedad factura); ley aplicable (Inglaterra y Gales o Escocia); domicilio y documento de
  ella; apellidos y fecha de nacimiento del niño; nombre del otro progenitor y si firma; email para la retirada.
  (5) **Avisos de Claude, sin comprobar:** (a) en Escocia la participación de un menor en contenido grabado con pago
  puede necesitar licencia del ayuntamiento (normas de actuación infantil; dicho de memoria, sin leer la norma): la
  cláusula 5.7 obliga a comprobarlo antes de grabar con él; (b) las clases gratis «para el niño» pueden leerse como
  pago por su participación y son pago en especie para ella; (c) los vídeos con el niño en anuncios dependen de la
  casilla del Anexo II: sin ella, solo orgánico.
  (6) **Coste del piloto:** £250 de vídeos más un mes de clases a tarifa (51 € cada 4 semanas, ≈ £44): ≈ £294.
  **Sin hacer:** cargar las cinco piezas en el gestor de contenido, decidir cómo se mide (el 26 dic: mediana ≥ 5.000
  vistas orgánicas; con 5 piezas la muestra es menor) y avisar a Daniela, que edita y publica.
  (7) **Decidido por Lucia (≈ 22:45 Bali: «Solo £50 por vídeo»): el pago es £50 por vídeo aceptado, sin extra por
  vistas.** Deja sin efecto, para este piloto, el extra de 50 € por reel de más de 10.000 vistas del 26 dic. El
  contrato ya lo recoge así (cláusula 3.1, tope £250): no cambia.

- **2026-12-28** · **Página «Q4 2026» de Notion: balance de objetivos hecho en una página nueva, porque la original es de solo
  lectura** (Lucia pide reordenarla para ver qué objetivos se han cumplido, ≈ 22:20 Bali; hecho por Claude hasta ≈ 23:10).
  (1) **La página original no se ha tocado:** está en un espacio de Notion donde la cuenta del Chrome de Lucia entra como invitada,
  sin edición (y el conector da 404). Leída entera desde Chrome (127 bloques: marketing, ventas, operaciones, contenido y finanzas).
  (2) **Página nueva, privada:** «Q4 2026 · Balance de objetivos» (https://app.notion.com/p/444ba622eef18143a2c4f96403f634f1; quedó
  en el espacio «HeySpanish's Notion», sin compartir). Arriba, el balance por estado; debajo, el plan original copiado por área, con
  el resultado en cada punto. Sin copiar: la imagen de la sección de ventas.
  (3) **Balance a 28 dic (38 objetivos): 5 conseguidos, 1 al límite, 13 no conseguidos, 5 en curso o aplazados y 10 sin dato.**
  Conseguidos: 730 altas (≥ 700), 3.452 plazas (3.000), pérdida de plazas ≈ 8,3 % al mes (≤ 9,5 %; la pausa retrasa bajas), bajas
  en los primeros 30 días 6,5 % (familias de octubre) y 6,0 % (noviembre) (≤ 14 %) y Black Friday para familias nuevas (121 altas a
  £54). Al límite: LTV:CAC 3,4 / 3,2 / 3,3 (≥ 3,3; LTV sin recalcular desde el 4 nov). No conseguidos: medios ≈ £46.100 frente a
  £27.500 (oct 14.821, nov 20.295, dic 10.976 hasta el 27); CAC de medios £62 / £69 / £66 (≤ £60) y completo £72 / £79 / £76
  (≤ £70); conversión de prueba a curso a 30 días 37,9 % (pruebas de octubre) y 32,5 % (noviembre) (≥ 48 %); referidos 5 de 25;
  trimestral de Black Friday 8 de 80; tarjeta regalo, no consta lanzada; emails tras la baja, sin configurar; WhatsApp de cesta
  abandonada, 0 envíos; plan de enero de ventas (noviembre 32,5 % frente a 40 %); asistencia 74 % / 76 % / 70 % (80 %; sin contar
  pausas, 76 % / 79 % / 77 %); cobros adelantados (trimestral, 8 % de las matrículas frente a 45 %); subida de precios en enero.
  **Datos nuevos de hoy:** `scripts/mes-datos.cjs 2026-12` (data/mes-2026-12.json) y la asistencia por mes de
  `v3-student-attendances` (clases con asistencia ÷ todas las clases registradas; cálculo de Claude en el scratchpad).
  (4) **De Claude, sin revisar:** el estado asignado a cada objetivo; que el gasto por encima de £27.500 cuente como «no conseguido»
  (se decidió subirlo el 4 y el 9 nov); «no hay subida de precios en enero», tomado de lo que dijo Lucia el 14 dic sobre las ofertas;
  y la nota de que el objetivo de 2027 cambió a 8.000. **Sin dato desde aquí:** todo finanzas salvo los cobros adelantados, Kommo,
  reversiones, ocupación de grupos y productividad de operaciones. **Sin hacer:** pasar el balance a la página original (necesita
  permiso de edición o que Lucia lo pegue).

- **2026-12-28** · **Daniela: balance del Q4 y objetivos del Q1, escritos en el Notion de la reunión como propuesta** (Lucia lo pide,
  ≈ 20:30–21:20 Bali: «Sí, añádelos» e «incluye también cómo ha ido el Q4 junto con los vídeos que hay de diciembre»).
  (1) **En ninguna reunión con Daniela se habló de un plan del Q4** (Notion, Daniela › Reuniones, leído desde el Chrome de Lucia: 29 sep,
  prioridades creativas a dos semanas, con su réplica; 25 nov, dinámica, bonus por inscripciones y orgánico; 11 dic, ángulos de enero;
  28 dic, plan 2027). Nunca ha tenido un objetivo trimestral con cifra. Sin abrir: las cuatro reuniones de mayo a julio.
  (2) **Sección nueva «12. Cómo ha ido el Q4 y objetivos para el Q1»**, al final de «28/12/26 - Plan 2027 - Español» (página que ve
  Daniela; sin presupuestos, CAC ni bonus). Balance: piezas del tracker, oct 46, nov 35, dic 36 (30 vídeos y 6 imágenes; 19 de español);
  ganadoras, 4 en octubre y 4 en noviembre, 6 de las 8 carteles; el vídeo de Navidad (203), 30 reservas a £51; Britney V1 sin relevo;
  orgánico, 14, 15 y 13 pruebas al mes. **Vídeos de español de diciembre (tracker, filas 205–240): 17, 9 publicados y 8 sin publicar,
  ninguno con entrega suficiente para leerse**; 4 son versiones de la oferta «Propósito 2027», parada el 15 dic con 0 matrículas.
  (3) **Objetivos del Q1, propuesta de Claude, sin aprobar ni hablada todavía con Daniela:** resultado compartido, 3.000 plazas activas
  de español el 31 mar (hoy 2.483, base de producción con pausadas; al ritmo del Q4, ≈ 2.750–2.800, estimación de Claude con 293 plazas
  nuevas de español al mes y pérdida del 8,3 %); orgánico, 50 pruebas pagadas desde redes en marzo con enero ≥ 25; anuncios, 6 ganadoras
  de español y 1 vídeo que releve a Britney V1; colaboraciones, 6 madres nuevas publicadas con enlace medido y permiso de anuncio de
  colaboración; entrega, ≥ 90 % de piezas publicables tal cual.
  (4) **Lucia duda de las 50 en marzo** («¿no crees que pasar de 15 a 50 es demasiado?»). Opinión de Claude: sí como compromiso; 40 en
  marzo (el listón del plan de redes del 3 dic y el «en camino» del 15 feb) y 50 como reto para junio. **Decidido por Lucia (≈ 21:30
  Bali: «Sí, cámbialo a 40»): el objetivo de orgánico del Q1 es 40 pruebas pagadas desde redes en marzo; las 50 quedan como reto para
  junio.** Cambiado en la página («40 … en marzo, con 25 en enero y 30 en febrero»). **Puesto por Claude, sin confirmar:** 25 en enero
  (y no 20–25, para no contradecir el umbral del 15 feb) y 30 en febrero. **Sin cambiar:** la cabecera de esa página («reto: 50 pruebas
  al mes»), los umbrales del 15 feb y la tarjeta del gestor en el Plan 2027 («objetivo de 50 pruebas al mes»). **Gestor «Contenido
  orgánico de Diluu», actualizado** (Lucia: «Sí, ponla»; versión 1798464773-37b8, solo `contenido-2027-data.js`): metas de 25 (enero),
  30 (febrero) y 40 (marzo), 50 desde abril, y nota del objetivo reescrita; la cabecera pasa a decir «de 25 a 50 pruebas pagadas al
  mes». La colección `metas` de la base sigue vacía. Comprobado que el fichero servido es el del repo; sin abrir la página en vivo.
  (5) **Avisos de Claude a Lucia, sin resolver:** el tramo de 2.500 del bonus está a 17 plazas con la definición oficial, y las 2.244
  que se le dieron el 25 nov no salen de esa definición (ese día, ≈ 2.280): falta fijar la fuente; la cifra de 2.483 ya está en la
  página que ve Daniela. **Corrección de Claude:** dijo primero que ningún vídeo a cámara nuevo de español había ganado en el trimestre;
  el de Navidad (203) sí funcionó en diciembre (quedó fuera del bonus de noviembre por 14 peniques).
  (6) **Mix del Q4 por formato, añadido a esa página** (Lucia lo pide, ≈ 21:45 Bali: «añádelo debajo de Cómo ha ido el Q4»).
  **Lucia había recortado antes la sección:** ahora es la 11, y «Cómo ha ido el Q4» tiene solo el párrafo de plazas y la tabla de
  octubre a diciembre (fuera «Lo que ha funcionado», «Lo que no» y la tabla de vídeos de diciembre; diciembre dice «Todavía sin
  confirmar» en ganadoras y «100 %» en publicables). El mix va debajo de esa tabla y antes de «Objetivos para el Q1»: un párrafo,
  una tabla de siete formatos y cinco puntos. **Datos** (tracker de creativos, filas 124–240, reservas de Stripe con utm hasta el
  27 dic; 117 piezas, 21 de promo aparte): vídeo a cámara 52 entregadas (44 %), 23 publicadas sin promo, 4 con ≥ 5 reservas, 97
  reservas a £71; imagen 37 (32 %), 21, 8, 129 a £57; colaboración 15 (13 %), 12, 3, 51 a £57; testimonio 5, 2, 1, 7 a £47;
  carrusel 4 y trend 2, sin probar; animación 2. Imagen frente a vídeo: español £45 y £57, francés £65 y £78 (sesgo: los carteles
  de español corren sobre todo en Canadá y el pool de Europa). Reparto del gasto sin promos: vídeo a cámara 81,5 % (oct), 57,7 %
  (nov) y 68,5 % (1–27 dic); imagen 15,4 %, 29,6 % y 22,5 %; colaboración 0,7 %, 10,1 % y 7,9 % (oct y nov, auditorías de Meta;
  dic, Supermetrics, £10.639, calculado por Claude). **De Claude, sin revisar:** la clasificación de cada fila (carruseles y
  animaciones aparte; «Noelia – My kid is Latino» como colaboración), los textos y que la página lleve el coste por reserva y el
  reparto en porcentaje, sin importes de gasto. Cuentas en el scratchpad de la sesión, sin script en el repo.

- **2026-12-28** · **Bárbara: si ha estado de vacaciones, retoma esta semana (28 dic–1 ene)** (Lucia, por la mañana en Bali, al leer el
  registro SEO de la semana 52: del 14 al 27 dic no hubo ningún paso, nota ni tarjeta en la herramienta «SEO Diluu» y la propuesta de las 9 vías del
  18 dic no consta entregada). Puesto en «Preguntas para ti» (`preguntasLucia/2026-12-28-01-dos-semanas-sin-actividad`, firmada «Lucia y Claude»)
  con el orden de lo pendiente: las preguntas del 14 y del 21 dic (indexación y URL de la comparativa de español, TCKHub, correo a Keith de 020.co.uk,
  correo a Marcia de SBS), fecha de entrega de la propuesta pieza a pieza de los 4 artículos, y los seguimientos vencidos (16 seg. 2 y 6 seg. 1), sin
  contactos nuevos hasta que Lucia reabra los enlaces en enero. **Sin decidir:** la lista de artículos de enero (sin ella no hay brief para el 4 ene),
  si la rutina puede cerrar también lo parado más de 21 días en «Contactado» o «Seguimiento 1 enviado», y el objetivo de menciones en medios para el
  primer trimestre (diciembre cierra en 0 de 3).
- **2026-12-27** · **Google Ads, etiqueta de conversión de `/thank-you`: revisada por Claude, no está rota; sin compra
  real de prueba** (Lucia: «mírame esto», sobre el pendiente `u-261221-google-marca-pago`; ≈ 16:00–16:45 Bali; nada
  cambiado en Google Ads, en la web ni en el Plan 2027).
  (1) **Cómo está montada:** «Purchase (diluu.com/thank-you)» (id 7681960219) es una conversión por URL, sin código en
  la página: la etiqueta `AW-722667474` la envía sola cuando carga una página de `https://diluu.com` cuya dirección
  contiene `thank-you` (regla leída en el `gtag.js` en vivo). `/thank-you/` y `/trial-sp/` cargan esa etiqueta; no hay
  modo de consentimiento que la bloquee. La página en vivo es idéntica a la del repo de landings.
  (2) **A dónde llega la familia tras pagar:** `/thank-you/?order_id=…&value=…&currency=…` más la query de entrada
  (utm, gclid, `lang`); con PayPal, iDEAL, Link o 3DS, además `payment_intent`, `payment_intent_client_secret` y
  `redirect_status`. El anuncio de marca lleva a `/trial-sp/?lang=es&utm_source=google&utm_medium=cpc&utm_campaign=marca-es`.
  (3) **Probado en el Chrome de Lucia** (sin pedido, sin pago y sin cookie de clic de Google, así que no cuenta como
  conversión): al cargar `/thank-you/` sale la llamada `googleadservices.com/pagead/conversion/722667474/` con su
  etiqueta y responde 200. La landing de marca carga con `app.js?v=88`, las dos etiquetas y sin errores de consola.
  **Sin probar:** el recorrido entero con pago real desde un clic en el anuncio (Claude no introduce datos de pago).
  (4) **Las dos pruebas de Stripe que Google no contó:** la del 26 dic (Australia, francés) llega con el identificador
  del anuncio 817581160729, que no recibe un clic desde septiembre (Supermetrics): es un enlace guardado, fuera de la
  ventana de conversión. La del 17 dic (EE. UU., clic de marca a las 02:25 UTC, pago a las 02:30) sí es un clic real y
  no se contó; GA4 sí registró la compra en `/thank-you/`. Del 1 al 13 dic, de 10 pruebas de Stripe con clic de Google
  dentro de ventana, Google contó 9: una sin contar entra en lo normal.
  (5) **Lo que sí ha caído:** Marca, 42 clics y 1 prueba real del 14 al 25 dic, frente a una cada ≈ 7–8 clics en la
  primera quincena; no es la etiqueta (Stripe tampoco tiene más). Sin explicar; coincide con la pausa de clases.
  (6) **Visto de paso:** la conversión cuenta cualquier carga de `/thank-you/` tras un clic (matrículas, reservas
  gratis con `free=1`, pagos fallidos), no solo pruebas pagadas; y la URL de gracias lleva el
  `payment_intent_client_secret` de Stripe, que acaba en GA4 (y en lo que lean los píxeles de la página).
  **Hecho por Claude:** la skill `google-ads-diaria` (paso de medición) y `google/memoria` dicen ahora que una prueba
  de Stripe con `gclid` solo cuenta como «no contada» si su clic (`attr_ts`) tiene menos de 30 días. Sin subir a GitHub.

- **2026-12-27** · **Ventana de retargeting de enero: el pendiente se parte en tres planes, uno por público** (Lucia, por
  la tarde, Bali; hecho por ella en la pestaña Pendientes del Plan 2027). `t-261228-ventana-enero` queda marcado
  (27 dic, ≈ 16:15 Bali) y lo sustituyen tres pendientes suyos: «Plan retargeting para los que cancelaron»
  (`u-261225-n759y5`, 27 dic; su nota: «Uso de SMS para USA si no vieron el mail de la oferta»), «Plan retargeting
  para los que probaron y no se apuntaron» (`u-261225-6gu8r5`, 29 dic) y «Plan retargeting de los que no llegaron a
  probar» (`u-261225-859wqv`, 2 ene). **Consecuencia, lectura de Claude:** el tercer público (pago de la prueba sin
  terminar, no presentados y leads) vuelve a tener plan propio; la propuesta de Claude del 25 dic lo dejaba solo con
  el boletín del 21 ene. Sigue sin aprobar qué recibe cada público. **Avisos de Claude:** (a) SMS a EE. UU.: el
  número de Brevo estaba en revisión tras el rechazo del 22 dic, sin volver a comprobar; (b) con el tercer plan el
  2 ene, una plantilla de WhatsApp nueva para ese público llegaría a Meta tres días antes del 5 ene; (c) 90 de las
  351 exfamilias de ≤ 90 días y 84 de las 310 personas con el pago de la prueba sin terminar no están en Brevo (25
  dic). **Sin confirmar:** que la ventana siga siendo del 5 al 17 ene para los tres públicos.

- **2026-12-26** · **Portugués: las dos campañas de Meta, creadas y programadas para el 29 dic** (Lucia, por la tarde,
  Bali: «¿puedes dejar las campañas de portugués programadas para que empiecen el 29/12?»; hecho por Claude en Ads
  Manager desde el Chrome de Lucia, publicadas ≈ 17:20–17:30 Bali; pendiente `t-261228-pt-meta` del Plan 2027, marcado).
  (1) **Decidido por Lucia:** las campañas se crean hoy (antes, el 28 dic) y **empiezan el 29 dic** (antes, 31 dic).
  Impacto en gasto: £40 al día desde el 29 dic, ≈ £80 más en diciembre que con el inicio del 31.
  (2) **Qué quedó, leído por API después de publicar:** `PT — Prospecting — USA — Compra de prueba`
  (`120251904434940115`; ad set `120251904434950115`, Estados Unidos) y `PT — Prospecting — Europa — Compra de prueba`
  (`120251904962670115`; ad set `120251904962700115`, 30 países de Europa sin Portugal). Las dos: ventas, presupuesto de
  campaña £20 al día, mayor volumen, optimizadas a la conversión «Compra de prueba» del píxel, inicio el 29 dic a las
  00:00 de Londres (08:00 Bali), sin fecha de fin, página «Diluu Português», destino `https://diluu.com/trial-pt/`, utm de
  la cuenta, titular «Aulas de português ao vivo para crianças de 4 a 12 anos». Cuatro anuncios por campaña, las mismas
  piezas (filas 2, 17, 12 y 13 de la hoja de Evelyn); **los 8, en revisión de Meta** (`IN_REVIEW`). Anuncios de EE. UU.:
  `120251904434960115` (Minha meta 2027), `120251904687820115` (Nunca foi útil), `120251904687830115` (Buscamos pais),
  `120251904687840115` (Portuguese classes, cartel en dólares). Europa: `120251904962680115`, `120251904962720115`,
  `120251904962710115` y `120251904962690115` (cartel en euros).
  (3) **Puesto por Claude, sin confirmar:** hacerlo por Ads Manager (la escritura por Supermetrics sigue bloqueada);
  público Advantage+ con «Lived in Brazil» como sugerencia, 18–65+, todos los idiomas; excluidos «Clientes activos y en
  prueba» y «Purchase pixel 180d - sept26» (no los visitantes de la landing a 14 días); ubicaciones Advantage+;
  botón «See details» (el que pone Meta); el texto del cartel 13 de Europa cerrado con «for only €3» (EE. UU., «$4
  USD»); titular en portugués también en el cartel en inglés; carteles 4:5 con su 9:16 propio; los dos vídeos subidos
  comprimidos (9 y 9,6 MB); apagados el catálogo de Shopify, los textos, imágenes y vídeos generados por IA, la
  traducción y las mejoras de Advantage+; quedan encendidos, como los deja Meta, «Multi-advertiser ads», comentarios
  relevantes, efectos de vídeo y ajuste de brillo. En la campaña de Europa, anunciante y pagador de la UE = «HeySpanish»
  (el valor guardado en la cuenta): así saldrá en la Biblioteca de anuncios.
  (4) **Avisos:** el vídeo «Nunca foi útil» dura 104,5 s (la hoja decía 30 s) y dice «3 euros» (en EE. UU. la prueba
  cuesta 4 $); el cartel en dólares lleva «4.9 with 200+ Google reviews» y tres citas, y el de euros no (Google tenía
  108 reseñas el 2 nov); **la reserva de punta a punta de `/trial-pt/` y la disponibilidad de la segunda profe para
  EE. UU. siguen sin comprobar y los anuncios entregan desde el 29 a las 08:00 Bali**: Claude movió el pendiente
  `t-261230-pt-comprobar` del 29 al 28 dic. La primera lectura a 14 días se queda en el jueves 14 ene (los 14 días se
  cumplen el 11 ene; de Claude). La búsqueda de Google de portugués sigue prevista para el 31 dic.
  **Sin comprobar:** que Meta apruebe los 8 anuncios (se mira el 27–28 dic); que el catálogo no salga en la entrega (la
  API da `product_extensions` y la experiencia de compra en `OPT_OUT`, pero `product_browsing` en `OPT_IN`); la API
  guarda en los 8 anuncios un enlace de sitio en francés hacia `/trial-fr/` con las extensiones de sitio apagadas.
  Los 2 borradores ajenos de Ads Manager, sin tocar.
  (5) **Registrado:** las 4 piezas, en la pestaña CREATIVOS del tracker (filas 241–244); Plan 2027 (base del
  artefacto): `t-261228-pt-meta` hecho, lectura diaria al 29 dic, notas en el arranque y en la lectura a 14 días; ficha
  de portugués. **En `meta/`:** `contexto/negocio.md`, `contexto/cuenta-meta.md`, el diario del 26 dic y la nota de la
  hoja de Evelyn, **subidos a GitHub el 26 dic con el OK de Lucia** («Sí, súbelo»; commit 9124e0b de
  `diluu-meta-ads`): la rutina del 28 dic ya lee que las campañas existen y que no hay que crearlas.

- **2026-12-26** · **Carpetas antiguas de Meta y Google Ads, archivadas; cinco tareas locales antiguas, retiradas**
  (Lucia, ≈ 17:25 Bali: «Sí, hazlo todo», sobre la comprobación de Claude de las ≈ 17:15; pendiente
  `u-261221-growth-archivar` del Plan 2027, marcado dos días antes de su fecha).
  (1) **Comprobado antes de mover:** la rutina de Google en la nube ha subido su diario los seis días del 21 al
  26 dic (hoy, 15:34 Bali) y la de Meta, hasta hoy a las 08:40; todo `GOOGLE ADS` está en `google/` con su historial
  (e39ddfe) y sus cuatro cambios sin subir; los 16 cambios sin subir de `FACEBOOK ADS` están en `meta/` (tres líneas
  no coinciden al pie de la letra porque GitHub tiene la versión posterior).
  (2) **Movidas, no borradas:** `Projects/FACEBOOK ADS` (512 MB) y `Projects/GOOGLE ADS` (864 KB) están ahora en
  `~/Documents/Claude/Archivo/`. Dentro de la de Meta sigue lo que no está en git ni en GitHub: `creativos/`
  (260 MB), tres carpetas `_to_delete_chunks…` (146 MB), cuatro vídeos sueltos (96 MB), el CSV del público de clientes
  activos de agosto (datos personales), dos HTML del bonus de Daniela y un zip de julio.
  (3) **Tareas:** las tres de Google (`google-ads-revision-semanal`, `-quincenal`, `-mensual`) ya estaban borradas de
  la app y solo quedaba su carpeta; `diluu-auditoria-mensual-meta`, igual. `diluu-analisis-diario-meta` (apagada
  desde el 13 oct) la borró Claude de la app: sus 8 sesiones de ejecución quedan archivadas. Los cinco encargos
  están en `Archivo/tareas-programadas/`. **Ya no hay respaldo local de la rutina de Meta:** si la nube falla, se
  abre una sesión en `meta/`.
  (4) **Rutas al día:** CLAUDE.md, mapa de proyectos, `google/CLAUDE.md`, `google/memoria/`, cinco notas de la
  memoria del CMO y tres ficheros de `meta/` (dos notas de memoria y un brief). **Los cambios de `meta/`, subidos a
  GitHub con el OK de Lucia** («Sí, súbelos», ≈ 17:45 Bali; commit 2ec093c de `diluu-meta-ads`).
  (5) **Puesto por Claude, sin confirmar:** el borrado definitivo se decide el 15 ene 2027 (fecha del plan de
  migración del 13 oct). **Sin hacer:** las tres rutinas antiguas de Google Ads en la nube, apagadas (chequeo de
  averías, quincenal y estrategia mensual), que Claude no puede borrar desde aquí; el repo `diluu-google-ads` sigue
  en GitHub, sin uso. **Sin probar todavía en la nube:** el primer lunes completo de Google (28 dic), su cierre
  mensual (2 ene) y la auditoría mensual de Meta (1 ene). Las sesiones antiguas de la app abiertas en esas dos
  carpetas conservan el historial, pero no se pueden continuar.

- **2026-12-26** · **Vuelta del 31 dic: reparto por línea, aprobado en su segunda versión (punto 13)** (Lucia la pide hoy,
  ≈ 16:40 Bali, en vez de esperar a la rutina de Meta del lunes 28; pendiente `t-261223-enero-probada`, que ella movió
  del 28 al 26 dic; en `meta/` es la propuesta A120 del backlog).
  (1) **Estado leído el 26 dic:** reparto sin proponer; español listo (test de EE. UU. con 4 de 4 anuncios); francés en
  pausa (campaña principal hasta el 31, test desde el 11 dic); **ninguna campaña de portugués creada** (prevista el
  28 dic con inicio el 31; piezas, utm y página, listos). Comprometido hoy: £215/día (núcleo ES 75, test ES 90, pool
  50) más ≈ £20 reales de retargeting.
  (2) **Referencia, 2–6 dic (£520 comprometidos; £512/día de gasto real, Supermetrics):** núcleo ES 150, test ES 90,
  pool 50, Canadá ES 55, «Ya nos conocen» 25, núcleo FR 90, test FR 60; el retargeting a 14 días (≈ £20) iba fuera
  de la suma.
  (3) **Propuesta para el 31 dic (£/día):** núcleo ES 75 → 150 · test ES 90 → 135 · pool Europa 50 → 65, solo si su
  lectura a 14 días del 28 dic da ≤ £50 por prueba · Canadá ES vuelve a 40 (estaba en pausa «hasta enero») · núcleo
  FR vuelve a 45, no a 90 · test FR vuelve a 60 con las piezas 213 y 222 · retargeting igual · «Ya nos conocen» no
  vuelve · £25 sin asignar hasta la lectura del 7–8 ene. Suma £495 más ≈ £20 de retargeting; portugués (£40), aparte
  (sigue siendo interpretación de Claude). Enero saldría en ≈ £17.200 de Meta.
  (4) **Datos** (diario de Meta del 25 dic, familias con primera prueba del 4 al 17 dic; £ por prueba y por familia
  matriculada): núcleo ES 57 y 257 · test ES 53 y 152 · pool 37 y 99 · núcleo FR 85 y 312 · retargeting 53 y 239;
  Meta entero 57 y 191. En la semana con el francés en pausa entraron 8 pruebas francesas sin anuncio. Canadá,
  30 nov–13 dic: £74 por prueba, 2 de 9 familias matriculadas. Muestras de 3 a 8 matrículas por línea.
  (5) **Tramo de gasto: diciembre va en £63,9 de CAC de medios** (1–25 dic: Meta £10.149 + Google £336 = £10.485,
  Supermetrics; 164 suscripciones creadas en diciembre y vivas, Stripe Sigma, 157 del 1 al 21 y 7 del 22 al 25).
  Cierra en ≤ £65 solo con ≈ 23 suscripciones más del 26 al 31; al ritmo de estos días, ≈ £70 (estimación de Claude,
  con ≈ £1.665 más de gasto): tramo «mantener». La vuelta a £520 se sostiene porque la decidió Lucia el 22 dic, pero
  el +20 % semanal no se podría usar en enero. Con ≈ £18.500 de paid en enero, ≤ £65 pide ≥ 285 suscripciones vivas.
  (6) **Riesgos:** núcleo ES +100 % y test ES +50 % en un solo paso reinician el aprendizaje (la regla por campaña es
  +20–30 %); del 31 dic al 3 ene no hay clases, así que la primera lectura que decide es la del 14 ene.
  (7) **Lista del grupo de control de la ventana del 5–17 ene** (Lucia pregunta de dónde sale): no existe todavía.
  Sale del sorteo de los segmentos de la ventana, como en «Enero al 50 %» (`publico.py` de
  `design-system/landings/_email-preview/enero-50/`: 10 % al azar por tramo, fijado en `control.json` y cargado en
  Brevo como `ENERO50_control`); esa lista, con email y teléfono, se sube en Ads Manager como público de clientes y
  se excluye en el ad set de retargeting. Con la propuesta de dos segmentos del 25 dic serían ≈ 52 familias; con los
  cuatro segmentos aprobados el 10 dic, ≈ 1.000. **Sin comprobar:** que Meta acepte como exclusión una lista tan
  pequeña. Depende de que se apruebe la ventana (`t-261228-ventana-enero`).
  (8) **Hecho por Claude:** apuntado para el próximo brief de creativos (Lucia: «apúntalo»): «¿Cuánto cuesta…?» en
  vídeo, cartel y carrusel y la profe que se presenta en francés y portugués, en
  `meta/informes/plan-creativos-enero-2027.md` y en la nota del pendiente `t-261214-creat-enero`. **Nada cambiado en
  la cuenta de Meta; los cambios de `meta/`, sin subir a GitHub.**
  **Respuestas de Lucia (≈ 17:15 Bali) y segunda versión de Claude.**
  (9) **Decidido por Lucia: la ventana de retargeting del 5–17 ene va sin grupo de control** («mejor sin grupo de
  control»). Deja sin efecto, para esta ventana, el control del 10 % aprobado el 10 dic y el punto (7): no hay lista
  que sortear ni exclusión que subir a Meta. Consecuencia: no se podrá saber cuántas familias habrían vuelto solas;
  el éxito se lee en altas brutas de los segmentos. **Interpretación de Claude, sin confirmar:** vale solo para
  enero; las ventanas de agosto y noviembre siguen como se aprobaron.
  (10) **Decidido por Lucia: los briefs de creativos son siempre los lunes; el vídeo de la profe en francés se le
  pide a Morgane y el de portugués a Evelyn, cuando Evelyn lleve algunas clases** (empieza el 4 ene; todavía no ha
  dado ninguna). **Puesto por Claude, sin confirmar:** francés, en el brief del lunes 28 dic; portugués, como pronto
  en el del lunes 18 ene (dos semanas de clases).
  (11) **Lucia pregunta si, visto el riesgo de aprendizaje, es mejor dejar lo que hay y crear campañas nuevas.**
  Opinión de Claude: campañas nuevas para el mismo público, no (empiezan de cero, parten las compras entre dos
  campañas y repiten el error n.º 1 de la cuenta); pero el salto del test sí sobra. Cuentas: a £53 por prueba, £75 al
  día son ≈ 10 compras a la semana y £150, ≈ 20; Meta pide ≈ 50 a la semana para salir de aprendizaje, así que dos
  campañas de £75 aprenden peor que una de £150. La campaña principal ya estuvo en £150 hace tres semanas con el
  mismo coste por prueba (≈ £53 frente a £52–59 a £75). Sin leer en la cuenta el estado de aprendizaje de cada
  campaña. **Segunda versión del reparto, sin aprobar (£/día):** principal de español 75 → 150 en un paso · **test
  de español se queda en 90** (sin tocar; sus dos anuncios nuevos se leen el 8 ene) · pool Europa 50 → 65 con la
  misma condición · Canadá 40 · francés principal 45 · test de francés 60 · retargeting igual · **£70 sin asignar
  hasta la lectura del 7–8 ene** (antes £25). Suma £450 más ≈ £20 de retargeting; portugués (£40), aparte.
  (12) **Lucia: «podemos subir el presupuesto si fuese necesario».** Sí, no hay techo; pero la regla sube el gasto
  cuando el CAC es ≤ £65, no cuando faltan suscripciones: quedarse corto de 285 es tener el CAC por encima de £65, y
  ahí la regla dice mantener. **Propuesta de Claude, sin aprobar:** no esperar al 1 feb para poder subir; lectura el
  lunes 18 ene del CAC de medios del 1 al 17 ene (Stripe) y, si es ≤ £65, +20 % esa semana.
  (13) **Aprobado por Lucia (≈ 17:30 Bali: «Sí, apruébalo»): el reparto de (11) para el jueves 31 dic.** Principal de
  español £150, test de español £90 (sin tocar), pool £65 solo si su lectura del 28 dic da ≤ £50 por prueba (si no,
  £50), Canadá £40, francés principal £45, test de francés £60 con las piezas 213 y 222, retargeting igual y £70 sin
  asignar hasta la lectura del 7–8 ene; £450 comprometidos más ≈ £20 de retargeting, portugués aparte. Lo aplica la
  rutina de Meta en la ventana del jueves 31. **Fuera de esta aprobación:** la lectura del 18 ene de (12), a qué
  línea van los £70 y las campañas de portugués (sin crear). En `meta/`: A120 marcada como aprobada en el backlog y
  apuntado en `contexto/cuenta-meta.md`; **subido a GitHub con el OK de Lucia** (commit ecb4ad1 de `diluu-meta-ads`). Pendiente `t-261223-enero-probada`
  del Plan 2027, marcado por Lucia (≈ 17:10 Bali); Claude añadió el reparto en la nota. Nada cambiado todavía en la cuenta.

- **2026-12-26** · **Profe y madre en Escocia como cara fija del orgánico de español: propuesta de Claude para la
  reunión del lunes 28 dic, sin aprobar** (Lucia la pide, ≈ 14:30 Bali; pendiente `u-261221-alba-contenido`).
  (1) **Leído en producción el 26 dic:** fue clienta antes que profe (familia desde may 2025, profe desde oct 2025);
  su hijo tiene 7 años, lleva 19 meses en Diluu y ha pasado del programa 4–6 de comprensión al de conversación 7–9
  (1 plaza activa); ella da 17 plazas en 10 grupos (4–6 y 7–9, conversación, comprensión y teatro), tiene
  lectoescritura entre sus programas (hoy sin alumnos) y no ha dado ninguna prueba asistida del 1 jul al 5 dic.
  Tarifa: 8,50 € la clase de 30 min y 12 € la de 45 (≈ 16–17 € la hora).
  (2) **Propuesta:** piloto de 8 semanas, un reel a la semana publicado desde @diluu.espanol (no como colaboración
  desde su cuenta: así se puede fijar y usar en anuncios), del 11 ene al 7 mar; ella graba en bruto en dos tandas al
  mes y Daniela edita y publica. Tres series: orgullo e identidad con su hijo (las ideas de febrero que piden una
  familia real), las preguntas de las familias sobre leer y escribir (enero, con el libro) y su historia («apunté a
  mi hijo y acabé dando clase»). Pago: 25 € por pieza entregada, la plaza de su hijo gratis mientras dure y 30 € por
  familia matriculada desde sus piezas; tope del piloto 400 €. Éxito: ≥ 8 pruebas pagadas con el utm de sus piezas
  (Stripe) y mediana ≥ 5.000 vistas orgánicas; lectura intermedia el 15 feb y decisión el 15 mar.
  **Todas las cifras son de Claude, sin precedente propio** (único dato: 801 vistas → 1 prueba; reels de madres, 18,9
  y 52,6 mil vistas frente a 800–2.800 de los propios).
  (3) **Sin saber, para preguntar el lunes:** si ella y el padre aceptan que el niño salga en pantalla, si tiene
  cuenta propia y con cuántos seguidores, cuántas horas tiene, qué idiomas se hablan en casa y si el niño contesta
  en español. Sin hacer: documento de cesión de imagen.
  **Respuestas de Lucia (≈ 15:00 Bali):** (a) **el variable por familia no vale**: publicando desde nuestra cuenta
  las familias entran por el enlace de la bio y no se sabe cuáles vienen por ella; plantea un fijo por horas o por
  vídeo, «tal vez 100 €»; (b) **no tiene cuenta propia**. **Segunda propuesta de Claude, sin aprobar:** fijo por
  pieza entregada, no por horas; 50 € por vídeo (100 € son ≈ 6 h de su tarifa por ≈ 1–2 h de trabajo en bruto,
  estimación sin medir, y 8 vídeos serían 800 €), con cesión para anuncios incluida, la plaza del hijo gratis y un
  extra de 50 € por cada reel que pase de 10.000 vistas orgánicas a 14 días (se lee de Instagram, no pide
  atribución); techo al negociar, 75 €. Los dos primeros vídeos, como prueba pagada antes de comprometer los otros
  seis (no hay nada suyo en cámara que ver). El éxito pasa a medirse por vistas (mediana ≥ 5.000, frente a las demás
  piezas propias de las mismas semanas); las pruebas, solo como dato en las piezas con «Comenta PRUEBA», que sí
  llevan utm. Tres variantes según el niño: con cara (8 piezas, las tres series, firma de los dos progenitores y
  anuncios solo con permiso aparte), sin cara (voz, manos, de espaldas: la que Claude llevaría como oferta de
  partida) y solo ella (6 piezas, sin la serie de orgullo, umbral de 3.000 vistas).
  **Decidido por Lucia (≈ 15:15 Bali: «50 € con extra»): a la reunión del 28 dic lleva 50 € por vídeo entregado más
  50 € por cada reel que pase de 10.000 vistas orgánicas a 14 días.** Dentro de la propuesta, sin que Lucia lo
  nombrara: la plaza del hijo gratis, el techo de 75 €, los dos primeros vídeos como prueba, las fechas (11 ene–7
  mar, lectura 15 feb, decisión 15 mar) y la variante sin cara como oferta de partida. Nada hablado todavía con la
  profe ni con Daniela.
  **Temas de los 8 vídeos, propuesta de Claude, sin aprobar ni cargar en el gestor** (Lucia los pide): 11 ene «Soy
  profe de español y mi hijo va a clase con otra profe»; 18 ene «Lee en inglés en el cole. ¿Y en español?»; 26 ene
  «¿Necesita clases para aprender a leer en español?»; 2 feb «El español es su superpoder»; 9 feb «Cosas que dice un
  niño que crece entre Escocia y España»; 16 feb «Hablas raro»; 23 feb «Nadie te dice lo cansado que es ser la única
  que habla español en casa»; 2 mar «Hace año y medio me contestaba en inglés». Los dos primeros son la prueba
  pagada. Cuatro ya estaban en el calendario como idea (26 ene, 2, 16 y 23 feb) y uno sustituye a otra (11 feb): el
  piloto añade tres piezas nuevas, no ocho. **Supuestos sin confirmar con ella:** que el niño lee en inglés en el
  colegio, que antes contestaba en inglés y que ella es la única que habla español en casa.

- **2026-12-25** · **Ventana de retargeting de enero (5–17 ene): lectura de los precedentes y propuesta de Claude, sin
  aprobar** (Lucia lo pide, ≈ 15:10 Bali; consultas en el scratchpad de la sesión, solo recuentos).
  (1) **Plan vigente** (aprobado el 10 dic): cuatro segmentos, hasta 3 emails y 1 WhatsApp, control del 10 %, éxito
  ≥ 40 altas sobre el control, oferta «Propósito 2027» y vuelta de exalumnos; preparación el 28 dic
  (`t-261228-ventana-enero`). En el repo no consta nada preparado (sin mirar borradores ni listas de Brevo).
  (2) **«Enero al 50 %», del 16 al 25 dic (base de producción, `enrolment_orders`):** 24 familias; 23 con prueba sin
  curso (prueba de hace 0–7 días 9, 8–30 días 10, 31–90 días 4) y **1 exfamilia de ≈ 1.500 que recibieron dos
  emails**; 10 de las 24 compraron el 21 dic, el último día, y 2 desde la ampliación; por enlace, email 10, página sin
  utm 10, WhatsApp 4; EE. UU. y Canadá 12; 11 familias con cesta sin pagar. **Sin lectura frente al control** (la del
  23 dic no consta y la lista de control no está en el repo). Brevo: prueba, 49 % de apertura y 6,1 % de clic en el
  email 1; exfamilias, 41 % → 37 % y 1,9 % → 1,0 % del email 1 al 2, con 22 bajas de la lista.
  (3) **«Propósito 2027»:** 0 pedidos pagados y 4 cestas desde el 8 dic; los dos ad sets de público templado gastaron
  £135 y £112 sin ningún pedido y se pausaron el 15 dic (`meta/`). GA4 no devuelve sesiones de esas páginas.
  (4) **Exfamilias que vuelven sin oferta** (familia con matrícula nueva cuando no tenía ninguna plaza viva): sep 59,
  oct 44, nov 30, 1–25 dic 22; entre el 80 y el 90 %, con menos de 90 días fuera. Motivo de las 351 que llevan ≤ 90
  días fuera: tiempo o asuntos familiares 62, pausa larga o viaje 52, no les gustan las clases 40, dinero 17.
  (5) **Pruebas de diciembre:** asistieron 181 familias del 7 al 24 dic y se ha matriculado el 35 % (semana del 30 nov:
  44 %); llegar al 44 % son ≈ 17 familias más. Hoy, 169 familias con prueba desde el 1 dic y sin curso (110 en
  EE. UU. y Canadá).
  (6) **Retargeting de pago en Meta** (visitantes 14 d, cohorte del diario del 25 dic): 9 pruebas, 2 familias, £239
  por familia (pool de Europa £99).
  (7) **Propuesta de Claude, sin aprobar:** sin «Propósito 2027» y sin descuento nuevo; dos segmentos (pruebas desde
  el 1 dic sin curso, con ventas y un email de vuelta a clase; exfamilias de ≤ 90 días, con email, WhatsApp fuera de
  EE. UU. y Canadá y llamada de operaciones a las de pausa o viaje), como mucho 2 emails (5 y 12 ene) y 1 WhatsApp;
  fuera de la ventana, exfamilias de más de 90 días, pruebas antiguas, no presentados y leads, que solo reciben el
  boletín del 21 ene; control del 10 % en los dos segmentos; éxito ≥ 25 altas sobre el control (estimación de Claude:
  15–25); retargeting de pago sin presupuesto extra. Sin cambiar: el pendiente del 28 dic ni el Plan 2027.
  **Respuestas de Lucia (≈ 15:40 Bali) y segunda lectura de Claude (hasta ≈ 16:30):** Lucia pide algo más ingenioso
  que otra oferta, llamadas con familias, mensajes según el motivo, email + WhatsApp + SMS en EE. UU., pensar qué
  recupera a las exfamilias, una revisión del embudo para ver quién se queda fuera de las listas, y considera poco
  dejar a los tramos fríos solo con el boletín. Recuerda que «Enero al 50 %» sigue viva hasta el 31 dic.
  (8) **Corrección de Claude: Black Friday sí movió a quien no había probado.** De 80 familias, 35 sin prueba previa
  (28 por anuncio, 4 por email, 3 sin utm; 24 en EE. UU. y Canadá), 33 con prueba asistida, 9 que reservaron y no
  asistieron y 3 exfamilias. La entrada sin prueba funcionó con tráfico de anuncios, no con la lista de leads.
  (9) **Vuelta a 90 días según el motivo de baja** (salidas de familia del 1 may al 25 sep, 638): pago fallido 18 de
  47 (38 %); otro 13 de 58; no les gustan las clases 5 de 47; inconformes 3 de 28; tiempo o asuntos familiares 10 de
  114 (9 %); pausa o viaje 9 de 98 (9 %); no responde 0 de 84; no lo necesitan 0 de 33; presenciales 0 de 25; dinero
  0 de 21. Sin las que no son bajas reales, 62 de 590 (10,5 %). Retención intentada en 210 de 676 plazas canceladas
  de oct a dic. **Motivo de no compra:** oct–nov, «más adelante» 60, en proceso de venta 55, no les gustó 27, precio
  o dinero 15, sin clasificar 128; **diciembre, 205 de 207 familias sin motivo apuntado.**
  (10) **Quién está en Brevo** (14.677 contactos leídos hoy; 956 dados de baja del email): **90 de las 351
  exfamilias de ≤ 90 días no están** (41 de las 96 que salieron en noviembre y 49 de las 98 de diciembre); no hay
  lista permanente, solo 190 listas de campaña; inferencia de Claude: las familias activas no estaban en Brevo hasta
  la importación de hoy y nada las añade al darse de baja. Pago de la prueba empezado y no terminado desde el 1 oct:
  310 personas (232 en EE. UU. y Canadá), 84 fuera de Brevo. Pruebas y no presentados, 99–100 % dentro. Sin mirar:
  quién preguntó por WhatsApp y no llegó a reservar (`v3-kommo-lead-stage-changes`, 25.374 cambios de etapa).
  (11) **SMS:** Claude no encuentra el permiso: ninguna colección de producción tiene `smsConsent` y en Brevo solo 1
  de las 110 familias de EE. UU. y Canadá con prueba en diciembre tiene teléfono de SMS (693 contactos lo tienen, 344
  con prefijo +1, 176 de ellos no presentados antiguos). Sin localizar la lista de 93 familias con permiso del 22 dic.
  (12) **Pruebas de diciembre sin curso:** 225 resultados de prueba, 217 con curso recomendado por la profe y 117 con
  comentario útil, de 62 profes. **Propuesta de Claude, sin aprobar:** nota personal de la profe de la prueba con el
  nivel, el curso y el grupo con hueco; email de una sola pregunta («¿qué te frenó?») que clasifica y responde según
  el motivo; 12–15 llamadas de Lucia y ventas; mensaje por motivo a las exfamilias y nada a los motivos con 0 %;
  revisión de cobertura del embudo el 29–30 dic, antes de la ventana.

- **2026-12-25** · **Email de portugués a las familias activas: enfoque de Lucia y borrador de Claude; WhatsApp el
  3 ene a quien no abra, sin aprobar** (Lucia, ≈ 15:00 Bali; docs/planes/email-portugues-familias-activas-2026-12.md).
  (1) **Enfoque, de Lucia:** el portugués es el protagonista; con su código de referido las familias invitan a otras
  a una prueba gratis; se recuerda que las clases vuelven el 4 de enero y que 2027 trae más eventos (cocina,
  manualidades, culturales) y un libro para leer y escribir en casa. Lucia plantea además un WhatsApp unos días
  después a quien no abra el email, el 3 de enero, que sirva de recordatorio de la vuelta, y pide opinión.
  (2) **Borrador de Claude en español, inglés y francés, y texto del WhatsApp, sin revisar.** Nada creado en Brevo ni
  en WhatsApp. De tú, con dos botones (página de clases de portugués y «Ver mi código», al panel) y una posdata: el
  código vale también para español y francés.
  (3) **Leído el 25 dic:** 2.022 familias activas (contacto en español 1.177, inglés 497, francés 348; EE. UU. 836,
  41 %; ninguna en Brasil ni en Portugal; base de producción). **El código propio no le vale a la familia que lo
  tiene** (`REFERRAL_OWN_CODE` en la landing): cierra la comprobación pendiente del 11 dic.
  `diluu.com/trial-pt/?code=…` deja el código escrito; sin probar una reserva gratis de portugués. **Brevo no tiene
  lista de familias activas ni ninguna campaña a ese público desde el 1 oct**: sin tasa de apertura propia.
  Referidos, 1 oct–25 dic: 996 familias con código, 8 que han invitado, 17 pruebas y 5 familias matriculadas.
  (4) **Opinión de Claude, sin aprobar:** email el miércoles 30 dic en dos tandas; WhatsApp el domingo 3 ene, sí,
  abriendo con la vuelta a clase, solo a quien no abrió y solo fuera de EE. UU. y Canadá (1.154 familias como
  máximo; Meta no entrega marketing a números de EE. UU.); para EE. UU., reenvío del email con otro asunto el 4 ene
  (5 días justos), que retrasa el email del libro al 9 ene para esas familias. Plantilla nueva a Meta el 28 dic.
  Con el precedente de referidos, el email traerá pocas pruebas de portugués (estimación de Claude: 0–5).
  **Sin decidir:** fecha, el WhatsApp, la línea del libro para las familias de francés y qué se ofrece a una familia
  activa que quiera portugués para sus hijos. **Sin cambiar:** fechas del Plan 2027.
  **≈ 15:20–15:45 Bali, respuestas de Lucia y borrador montado.**
  (5) **Decidido por Lucia:** el email sale el **miércoles 30 dic** (ya estaba en el Plan 2027 en vivo, versión
  1798181913-21ee, puesto por otra sesión de hoy); **el libro de francés sale en febrero**; **las familias activas
  que quieran portugués para sus hijos reservan una prueba gratis con un código** («vamos a crear un código en
  Stripe»); para EE. UU., SMS si para entonces vale y, si no, otro email; el WhatsApp de Nochevieja es de utilidad
  (en la cuenta las tres plantillas `nochevieja_2026_invitacion_*` figuran como MARKETING, leído el 25 dic).
  (6) **Hecho por Claude en Brevo con la orden de Lucia («ok créala», «monta el borrador»):** seis listas nuevas
  (195–200, carpeta `PT_ACTIVAS_30DIC`) con **2.008 familias** (2.010 con alguna plaza que sigue después del 4 ene,
  menos 2 profes; español 1.083 + 85 de Asia y Oceanía, inglés 463 + 31, francés 298 + 48) y seis campañas en
  **borrador, sin fecha** (514–519, etiqueta `pt-lanzamiento-activas`). Es campaña clásica y no plantilla del panel
  (como Navidad, Papá Noel o Nochevieja), para tener aperturas por contacto. Fuente:
  `~/workspaces/design-system/landings/_email-preview/portugues-activas/`. **Puesto por Claude, sin confirmar:**
  saludo sin nombre; bloque «¿Y para tus hijos?»; una sola línea del libro para todas las familias («el de español
  llega en enero y el de francés, en febrero»); quedan fuera las 12 familias cuya última clase es anterior al 4 ene.
  (7) **El código de las familias activas no existe y uno de Stripe no vale en la prueba:** la reserva solo acepta
  códigos de referido (el propio, rechazado) y códigos de prueba gratis de la plataforma, que son solo para familias
  nuevas. Hace falta Daniel. El borrador dice «[CÓDIGO PENDIENTE]» y su nombre «FALTA EL CÓDIGO».
  (8) **Plan 2027 (base del artefacto):** `t-261223-email-pt-prep` marcado; nota en `t-270107-email-pt`; pendientes
  nuevos `u-261225-pt-codigo-activas` (28 dic, Lucia y Daniel), `u-261225-pt-whatsapp-3ene` (3 ene) y
  `u-261225-pt-usa-4ene` (4 ene). Fechas y responsables, de Claude. **Sin hacer:** la plantilla de WhatsApp no se
  ha enviado a Meta (falta el OK de Lucia) y nada está programado.
  **≈ 16:00–16:15 Bali: el email lo monta Lucia con el sistema de diseño.**
  (9) **Los seis borradores de (6) se borraron de Brevo** (Lucia: «borra estos que hiciste»; campañas 514–519,
  comprobado que eran borradores sin fecha antes de borrarlas y que ya no existen). **Las seis listas (195–200)
  siguen** y son las del envío. El `build.mjs` de `_email-preview/portugues-activas/` queda marcado como sustituido.
  (10) **Lucia da el OK a los pendientes del Plan 2027 de (8)** («todo ok a esto»), con sus fechas.
  (11) **Copy, de Lucia:** más entusiasmo, y el bloque de invitar pasa de «una familia que hable portugués en casa» a
  «alguna familia que quiera que sus hijos aprendan o mejoren su portugués», **porque las clases son también para
  principiantes**. Texto nuevo de Claude en español, inglés y francés (brief para el sistema de diseño) y plantilla
  de WhatsApp (`vuelta_clases_portugues_2027_{es|en|fr}`, marketing, con botón «Ver mi código») en
  docs/planes/email-portugues-familias-activas-2026-12.md. **Puesto por Claude, sin confirmar:** el asunto «¡Diluu ya
  habla portugués! 🇧🇷», «el mismo método de juego» y el botón de la plantilla. Sin enviar a Meta.

- **2026-12-25** · ***Aprendo a leer*: la puerta del email se cumple, regla de 5 días entre emails y fechas en el aire**
  (Lucia, ≈ 14:45–14:55 Bali, al preguntar si el email «para las vacaciones» estaba listo).
  (1) **La puerta del 27 dic se cumple** (Lucia): la copia en papel está bien y **la portada que enseña Amazon es la
  final, la del título en arco**. **Corrección de Claude:** las lecturas del 19, 24 y 25 dic que decían que la ficha
  seguía con «la del título recto» estaban mal; la imagen `71yNRD59sPL` es la portada en arco. No hay nada que mirar
  en KDP por la cubierta.
  (2) **Regla nueva: al menos 5 días entre dos emails a las mismas familias** (Lucia). **Interpretación de Claude, sin
  confirmar:** vale para los envíos de marketing a la base activa, no para avisos de servicio.
  (3) **El email no estaba hecho** (Brevo, 25 dic: ni borrador, ni envío programado, ni lista de las 718). Lucia pide
  que lo redacte Claude (el 19 dic quedó en que lo escribía ella); **la lista no se saca todavía**. Borrador en español
  e inglés entregado en la conversación; **sin guardar en la herramienta ni en Brevo** hasta que haya fecha.
  (4) **Fechas, sin decidir.** Lucia propuso primero el 29 o el 30 dic y, minutos después, **esperar a tener unas 5
  opiniones en Amazon: email de portugués el 30 dic y el del libro el 7–8 ene**; pide opinión. **Leído el 25 dic:** la
  ficha tiene **1 valoración (5 estrellas)** en Amazon.com, .es y .co.uk (curl); **8 copias en papel procesadas del 1
  al 25 dic** (informe de pedidos de KDP, desde el Chrome de Lucia; incluye las que compró el equipo, que no puede
  valorar; sin saber cuántas son); el email de portugués sigue sin preparar (`t-261223-email-pt-prep`, que Lucia movió
  al 28 dic, sin marcar) y la reserva de punta a punta está prevista para el 30 dic (`t-261230-pt-comprobar`).
  **Opinión de Claude, sin aprobar:** portugués el 30 dic, sí, adelantando la prueba de la reserva al 29; el del libro
  el 7–8 ene ya no es un email de vacaciones sino el de lanzamiento, así que uno solo (no ese y otro igual el 19 ene),
  atado a la condición y no a la fecha: sale cuando la ficha tenga ≥ 5 valoraciones, no antes del 7 ene y como muy
  tarde el 19 ene; para eso las primeras lectoras (20–30 familias embajadoras, previstas del 11 al 17 ene) se piden
  ya; quedarían dos emails del libro (lanzamiento y petición de valoración el 2 feb) en vez de cuatro.
  (5) **Aprobado por Lucia (≈ 15:15 Bali: «Sí, lo dejamos así»): el email de portugués a las familias activas sale el
  30 dic (antes 3 ene) y el libro tiene un solo email de lanzamiento, cuando la ficha tenga 5 valoraciones, entre el 7
  y el 19 ene.** El email «para las vacaciones» del 28 dic no se envía. **Dentro de la propuesta que aprobó, sin que
  Lucia lo nombrara:** las familias embajadoras se piden ya (pendiente `t-270117-leer-primeras`, del 17 ene al 28 dic,
  fecha de Claude); la reserva de portugués de punta a punta pasa al 29 dic (`t-261230-pt-comprobar`); y el email del
  28 ene («cómo usarlo en casa») no se envía (cerrado en la base con esa nota): quedan dos emails del libro,
  lanzamiento y petición de valoración (2 feb). **Hecho por Claude:** Plan 2027 actualizado (versión
  1798181913-21ee): fechas, hitos, brief nuevo «Email de lanzamiento (7–19 ene)» y el borrador en español e inglés en
  un bloque propio de Lanzamientos; el pendiente `t-261228-leer-vacaciones` conserva su id y pasa a ser el email de
  lanzamiento (7 ene). También al día la ficha de portugués y plan-2027-objetivo-8000.md. **Sin decidir:** el boletín
  de enero (21 ene) va a toda la lista; si el email de lanzamiento sale después del 16 ene, quedan menos de 5 días
  entre los dos. **Sin hacer:** el email de portugués (texto, lista y comprobar el código de referido; el 28 dic),
  la lista de las 718 y nada en Brevo. Sin abrir el artefacto en vivo tras publicarlo (sintaxis del fichero
  comprobada con Node).

- **2026-12-25** · **«Enero al 50 %»: no se crea plantilla de WhatsApp «la oferta sigue hasta el 31»; el 31 dic sale
  «Hoy es el último día» solo a quien no la recibió el 21** (Lucia, ≈ 14:40 Bali, al preguntar si había plantilla para
  avisar de la ampliación fuera de EE. UU.). Cada familia recibe ese WhatsApp una sola vez: las **102 familias de
  prueba sin curso** que lo recibieron el 21 dic (73 de Europa, Asia, Oceanía y África y 29 de América sin EE. UU.;
  registro del envío, `whatsapp_enero50.log`) no reciben otro WhatsApp de la oferta. El 31 va la plantilla ya aprobada
  `enero50_ultimo_dia_prueba_{esp|fra}_v2` (es, en, fr) a las familias de fuera de EE. UU. y Canadá que no la
  recibieron (36 según el plan del 22 dic; se recuenta ese día), con el OK de Lucia al envío. Es el pendiente
  `t-261231-e50-whatsapp-final`, que no cambia. Descartada la propuesta de Claude de una plantilla nueva para las 102.
  **Leído el 25 dic en la cuenta de WhatsApp:** no existe ninguna plantilla de envío masivo que diga «hasta el 31»;
  las `call_2_no_contesta_enero50` (y `_v2`) sí lo dicen, pero son de ventas («Te acabo de llamar…»); las
  `enero50_ultimo_dia_ex_*` no se llegaron a enviar (el 21 no fue a ninguna familia que canceló). **Sin cambios:** el
  SMS a las 93 familias de EE. UU. (`t-261223-e50-sms-93`), que Lucia movió al 28 dic y depende de que Brevo apruebe
  el número (rechazado el 22 dic; sin volver a comprobar). Sin mirar: cuántas de las 102 se han matriculado desde el 21.

- **2026-12-25** · **Meta: anuncio de colaboración de Noelia (fila 238) creado en Ads Manager; el test español vuelve a
  4 de 4** (Lucia: «haz esto por chrome», sobre el pendiente del diario de Meta del 25 dic; hecho por Claude desde su
  Chrome, ≈ 13:55–14:10 Bali). Ad **`120251892242970115`**, `Noelia Video 9 colab (fila 238) - partnership utm fijos -
  USA Conversion ES CdP dic26`, en la campaña `USA — TEST Conversión — ES` (`120250527648680115`), ad set `USA 18+
  Español — Conversión (Compra de prueba)` (`120250804378050115`). Partnership ad con el **Post ID
  `17921562216518036`** (Creator Marketing Hub: `instagram.com/p/DhBhu9MyaIi/`, noey.cocoon, «Ad ready — Full profile
  permission», nunca usado); identidades 1 @noey.cocoon y 2 Diluu español / @diluu.espanol, identidad dinámica; botón
  «Learn more»; `https://diluu.com/trial-sp/`; utm fijos (`utm_source=facebook`, `utm_medium=paid`, `utm_campaign` y
  `utm_content` con el nombre de la campaña y del ad set, `utm_term` = nombre del anuncio, `utm_id=120250527648680115`,
  codificados). Publicado activo; a las ≈ 14:10 Bali, «Processing». **Impacto en gasto: £0** (dentro de los £90 al día
  del test). Los dos borradores ajenos que había en la cuenta, sin tocar. Lectura a 14 días: 8 ene.
  **Puesto por Claude, sin confirmar:** el nombre del anuncio (el de The Dunn Fam del 18 nov con «dic26»); **«Browser
  add-ons» en «None»** (Meta traía marcado «WhatsApp», que añade un botón de WhatsApp sobre la landing; quitado para que
  el anuncio se compare en compras de prueba con los otros tres); el resto, como lo deja Meta y como quedó The Dunn
  Fam: «Multi-advertiser ads» activado y formatos Carrusel y Colección con el catálogo de Shopify («Add product
  browsing»). **Visto de paso:** el rótulo del vídeo dice «Propósitos para 2026» y el texto de la publicación habla de
  2027 y da el código `NOEY`; el texto no se puede cambiar en una publicación existente. **Sin comprobar:** que pase
  la revisión y entregue (48 h), y que el utm llegue a Stripe. Sin apuntar todavía en el tracker de creativos.
  **En `meta/`:** apuntado en `contexto/cuenta-meta.md` y en la nota del Creator Hub; **subido a GitHub el 25 dic**
  con el OK de Lucia («Sí, súbelas»; commit f7f3445 de `diluu-meta-ads`).

- **2026-12-24** · **Web general con portugués: publicada el 24 dic y auditada; páginas por edad de portugués, se
  deciden el 6 abr** (Lucia pide la auditoría y pregunta por las páginas de edades, ≈ 17:50 Bali; hecho por Claude hasta
  ≈ 18:00; detalle al final de docs/analisis/encargo-dev-2026-12-24-web-portugues.md).
  (1) **El developer publicó el encargo entero el 24 dic** («Publícalo ya», Lucia; el plan decía 2 ene): 60 ficheros,
  las cuatro páginas de clases, portadas, menú, `/pt/`, sitemap, `llms.txt` y la landing en `index`. **Auditado por
  Claude en vivo (curl y Chrome): todo lo del encargo está y coincide**; 188 URL del sitemap en 200, hreflang `pt`
  recíproco, precios iguales a la API del 16 dic, 0 palabras vetadas, medición en las cuatro, y la ventana de idioma
  abre la reserva de portugués (visto el paso 1 de 4; **sin llegar al pago**). Sin volver a medir por Claude: la vista
  en móvil (la midió el developer en 53 páginas).
  (2) **Lo que falta, propuesto por Claude, sin aprobar:** párrafo del pie de las otras 46 páginas (sigue en dos
  idiomas); la pregunta frecuente «¿La profesora hablará su idioma?», que contesta «Sí» y dice lo contrario (heredada
  del molde de francés); Evelyn y Sylvain en `/our-teachers/`; formato de moneda en portugués, para Evelyn. Fuera del
  developer: **menú del blog (sin hacer; lo cambia Claude desde `diluu-blog` con el OK de Lucia)**, «Request indexing»
  y Rich Results de siete URL, reserva hasta el pago (30 dic), revisión de Evelyn y bio del Instagram de portugués.
  (3) **Hecho por Claude:** `scripts/auditoria-web.py` cuenta las cuatro páginas (39 → 43; pasan sin problemas) y
  distingue `/pt/` como idioma. Sin tocar: el Plan 2027 (los pendientes `t-270105-web-pt-minimo` y
  `t-270129-web-pt-rediseno` quedan hechos de facto; sin comprobar si están marcados).
  (4) **Páginas por edad de portugués: recomendación de Claude, no hacerlas ahora y decidirlo el 6 abr.** Datos, 24 sep–
  22 dic: las 18 páginas por edad de español y francés suman 112 clics de Google (Search Console; las 6 generales, 579);
  las 6 en inglés, 658 sesiones de entrada y 216 eventos clave (GA4): directo 252, Google Ads 167, búsqueda 111 y
  asistentes de IA 106 (71 eventos clave); las 12 en español y francés, ≈ 154 sesiones y 17 eventos. Sirven como
  destino de anuncios de búsqueda y de asistentes, no por Google. En portugués no hay búsqueda (≈ 10 al mes en EE. UU.,
  Keyword Planner), ni grupos por edad, ni familias, y serían 12 páginas casi iguales junto a cuatro recién publicadas
  y sin indexar. Propuesta: si portugués pasa la puerta del 6 abr, seis páginas (inglés y portugués), con el generador
  que ya existe.
  **Lucia (≈ 18:05 Bali: «Sí, apúntalo»): se decide el 6 abr.** Pendiente nuevo en el Plan 2027 (base del artefacto,
  `tareas/u-261224-pt-edades`, 6 abr, «Lucia y Claude», con los datos en la nota). Que sean seis páginas y solo si
  portugués pasa la puerta sigue siendo propuesta de Claude, sin aprobar.

- **2026-12-24** · **Plan 2027: pestaña «Herramientas» con un botón por herramienta; los gestores de contenido salen de
  Líneas** (Lucia lo pide, ≈ 14:25 Bali: botones para contenido orgánico de español, de portugués y colaboraciones, todas
  a la vista sin mucho scroll; artefacto «Plan 2027 de Diluu», versión 1798093726-f50c). Pestaña nueva, la última, con una
  tarjeta por herramienta (quién la usa, una línea de para qué sirve y botón «Abrir»); el resumen de cada lunes
  (`contenido.foto`, `contenidoPt.foto`) queda plegado en su tarjeta como «Última lectura». En Líneas ya no están los dos
  paneles de contenido ni sus vistas en directo incrustadas (620 px cada una); las piezas de cada lanzamiento siguen
  incrustadas en Lanzamientos. Lista en `herramientas` de `dashboard/plan-2027-data.js`; clave nueva `colaboraciones`
  con la dirección del artefacto. **Puesto por Claude, sin pedirlo Lucia:** una cuarta tarjeta, «SEO Diluu» (su panel de
  cifras sigue en Líneas), y los textos de las tarjetas. Colaboraciones no tiene «Última lectura»: la rutina de los
  lunes no escribe todavía un resumen suyo en el plan. Probado en local (ordenador y móvil); sin abrir en vivo.

- **2026-12-24** · **Herramienta «Colaboraciones de Diluu»: creadoras y familias del programa de contenidos en un solo
  sitio, con las tres hojas del tracker pasadas** (Lucia la pide, ≈ 13:55 Bali: seguimiento semanal de contactos, fase,
  condiciones del contrato, si el vídeo llegó cuando tocaba, si asisten a clase; la usarán Evelyn, Morgane y Daniela;
  hecho por Claude hasta ≈ 14:25).
  (1) **Artefacto nuevo** (https://claude.ai/artifact/VgdbE2AZm3PbpwYAS3kYU2, slug
  e848705e-c464-4f4c-8e23-fac45407eab3, versión 1798093076-a02f; fuente `dashboard/colaboraciones.html` y
  `colaboraciones-data.js`; **privado de Lucia, sin compartir todavía**). Seis vistas: Hoy (avisos y semana a semana),
  Embudo por fases, Activas (acuerdo, vídeos y clases), Familias, Mensajes (plantillas y cola de envíos) y Guía. Cada
  persona es una ficha de la colección `colabs` de la base del artefacto: datos, fase, condiciones del acuerdo (tipo,
  importe, vídeos al mes y en total, fechas, cómo se publica, uso en anuncios, plazas gratis, enlace al contrato y
  fecha de firma), entregas (fecha acordada y fecha en que llegó) e historial. **Las fichas no están en git** (llevan
  emails y teléfonos); la semilla de la vista previa local está en `.gitignore`.
  (2) **Pasadas 64 fichas** de INFLUENCERS SP (33), INFLUENCERS PR (23) y PROGRAMA DE CONTENIDOS (8). **Decidido por
  Claude, sin confirmar:** las tres «Activa» que en la hoja están «en agendamiento para la clase de prueba» pasan a
  «Acuerdo cerrado»; las 11 de portugués sin estado ni fecha pasan a «Por contactar» con el aviso de confirmar si ya se
  les escribió; quién lleva cada una (español Daniela, portugués Evelyn, familias de francés Morgane); y el 30 % como
  acuerdo de las 8 familias. **Sin pasar:** el texto literal del primer mensaje de cada creadora (queda en la hoja; las
  plantillas sí están) y las fechas de los vídeos ya entregados por las creadoras (la hoja no las tiene). Las hojas no
  se han tocado.
  (3) **Clases y descuentos se leen de producción, no se apuntan** (`scripts/colaboraciones-datos.cjs`, nuevo; cruza por
  email: plazas activas, asistencia de 8 semanas, acuerdo del panel y próximo cobro; lo escribe registro-semanal cada
  lunes, paso 2 quinquies). **Leído el 24 dic (clases del 2 nov al 23 dic), 17 de las 64 con familia en el panel:**
  The Dunn Family, activa, 2 plazas, vino a 5 clases y faltó sin avisar a 9, las 4 últimas seguidas (última clase,
  6 dic). Noelia: el acuerdo era de agosto a octubre para un hijo y hoy tiene 3 plazas (una acaba el 12 ene); asiste
  (13 de 15). Andy, en pausa, sigue con 1 plaza y asiste. Ninguna de las tres tiene acuerdo en el panel ni está en el
  cobro automático (**sin comprobar cómo se les cobra, si se les cobra**). Con plazas gratis aplicadas en el panel:
  Leszek 4 (24 nov), Alondra 2 (5 dic) y Julieth 1 (25 nov); Carolina, pendiente y sin plaza. Ninguna creadora tiene
  contrato enlazado. **Familias del programa:** de 8, solo 2 tienen el 30 % aplicado en el panel; 5 con plaza no tienen
  ningún acuerdo (su precio por clase es bajo: puede que el descuento esté en el precio; sin comprobar) y 1 ya no tiene
  plaza (última clase, 12 dic); otra acaba el 28 dic. Sin contenido desde hace 72, 61 y 55 días tres de ellas, y una
  sin ninguna entrega apuntada; las otras cuatro, entre 17 y 29 días. **Fuera de la hoja:** una familia con un 30 %
  aplicado por contenido (cupón «UGC30%», desde el 22 oct) y otra con un 20 % pendiente (24 nov): nadie las sigue.
  (4) **Avisos, con cifras de Claude sin dato propio** (`reglas` de `colaboraciones-data.js`): seguimiento a los 5 días
  del primer mensaje, segundo 7 días después y cierre 7 más tarde; conversación parada 7 días; vídeo vencido desde el
  día siguiente a la fecha acordada; 2 faltas seguidas sin avisar o el 40 % de 8 semanas; familias, recordatorio a los
  30 días sin contenido y revisar el descuento a los 45; acuerdo que caduca en 14 días; colaboración terminada que
  sigue con plazas sin cobro. Meta de 10 contactos nuevos por semana e idioma, también de Claude.
  (5) **Enviar mensajes** (Lucia pregunta si puede mandarlos Claude). La API de mensajes de Instagram no deja iniciar
  una conversación, así que el primer mensaje no se puede automatizar sin una persona o un navegador con la sesión
  abierta. Montado: cada ficha trae el mensaje que toca ya relleno, «Copiar y abrir» (Instagram o WhatsApp),
  «Personalizar con Claude» y «Que lo envíe Claude», que lo deja en una cola; Claude envía la cola desde el Chrome de
  Lucia (Instagram), por email o por WhatsApp (plantilla aprobada) **solo con el OK de Lucia a cada tanda**. Ocho
  plantillas: primer contacto y propuesta de canje, las que ya usaba el equipo; seguimientos, recordatorio de vídeo,
  aviso de no asistencia y las dos de familias, escritas por Claude (español, portugués, inglés y francés) y sin
  revisar. **Nada enviado.**
  (6) **Probado:** en local con los datos reales (avisos, fichas, fechas de entrega, mensajes) y en vivo desde el Chrome
  de Lucia (carga las 64 fichas; un apunte de prueba se guardó en la base y Claude lo retiró). **Sin probar en vivo:**
  «Personalizar con Claude» y la cola. **Falta, de Lucia:** compartir el artefacto con Daniela, Morgane y Evelyn como
  Editoras (quien entra desde fuera de la organización solo guarda con ese nivel) y decidir qué se hace con las tres
  creadoras y las familias de (3).

- **2026-12-24** · ***Aprendo a leer y escribir en español*: muestra corregida y subida a Drive con enlace público**
  (Lucia, ≈ 14:10 Bali, sobre el repaso de Claude de esa hora; pendiente `t-270115-leer-muestra` del Plan 2027, marcado
  por Claude; artefacto «Plan 2027 de Diluu», versión 1798092890-fd72).
  (1) **La cubierta que quedó subida en KDP es la del título en arco** (Lucia), la misma de la muestra: no se regenera
  la portada. **La ficha pública de Amazon.com seguía enseñando la del título recto** el 24 dic a las ≈ 14:00 Bali
  (imagen `71yNRD59sPL`, la misma que el 19 dic; curl). Sin mirar en KDP por qué no ha cambiado. La puerta del 27 dic
  para el email del 28 pide la portada final en la ficha.
  (2) **Nota «Para las familias» de la muestra, cambiada** (Lucia: «ok arregla esto»): «En cada letra se repasa, se lee
  y se juega.» en lugar de «En la página de la izquierda se repasa y se lee; en la de la derecha se juega.» (en un PDF
  suelto no hay páginas enfrentadas). **La frase es de Claude, sin revisar.** Como Century Gothic no está en el
  ordenador, está recompuesta con las palabras de la propia página (`familias_sin_lados` en
  `scripts/libro-leer-materiales.py`); las otras siete páginas son idénticas, píxel a píxel, a las del 19 dic. El libro
  impreso no cambia.
  (3) **En Drive, con acceso «cualquier persona con el enlace»** (Lucia: «sí»): «Aprendo a leer y escribir en español -
  Muestra.pdf», id `1UUOFW5cpoESlOtgSwFm4Ew6MSilX2iFM`, en la raíz del Drive conectado a Claude (la cuenta personal de
  Lucia, no una de Diluu). Vista: `https://drive.google.com/file/d/1UUOFW5cpoESlOtgSwFm4Ew6MSilX2iFM/view`; descarga
  directa: `https://drive.usercontent.google.com/download?id=1UUOFW5cpoESlOtgSwFm4Ew6MSilX2iFM&export=download&confirm=t`
  (probada sin sesión: baja el mismo fichero, 2,7 MB). El botón de la página 8 sigue llevando a
  `mybook.to/aprendoaleer`.
  (4) **Corrección de Claude a lo que dijo antes de subirla:** no puede sustituir el contenido de un fichero ya subido
  (el conector de Drive solo cambia nombre, carpeta y permisos); si la muestra cambia, o la sustituye Lucia en Drive
  («Gestionar versiones») o cambia el enlace. **Enlace corto creado por Claude (Lucia, ≈ 14:15 Bali: «Sí, créalo»;
  skill `enlaces-qr`): `l.diluu.com/leer-muestra`** (alias `l.diluu.com/KF3Q`), hacia la vista de Drive; es el que va
  en el botón del email. Probado por curl como móvil sin sesión: redirige y Drive enseña el PDF. Si la muestra se
  vuelve a subir, se cambia el destino del enlace corto. **Puesto por Claude, sin confirmar:** las UTM (`email` /
  `email` / `libro-leer-es` / `muestra`; Drive las ignora) y que las profes (18 ene) y ventas (19 ene) lleven su
  propio enlace corto cuando toque, sin crear. Sus primeras visitas son las pruebas de Claude.
  (5) **Para el email del 28 dic** (Lucia: «apúntatelo para cuando hagamos el mail»): una línea que diga que la muestra
  hay que imprimirla; el PDF no lo dice. Apuntado en la nota del pendiente `t-261228-leer-vacaciones` y en el brief del
  email del lanzamiento. Sin comprobar: que las 718 familias estén en una lista de Brevo. El pendiente de las copias
  en papel (`t-261221-leer-copias`) está marcado desde el 21 dic, sin nota: sin dato de si alguien la ha revisado ya.

- **2026-12-24** · **Web general con portugués: brief para el developer, escrito; decisiones de Claude, sin confirmar**
  (Lucia lo pide, ≈ 13:30 Bali; escrito ≈ 14:05; docs/analisis/encargo-dev-2026-12-24-web-portugues.md; pendiente
  `t-261229-web-pt-brief`). **Leído el 24 dic por curl:** las tres portadas no nombran el portugués (título, bloque
  «Two languages, one method: play» con dos tarjetas y ventana de idioma con dos opciones, que carga la landing en un
  `iframe`); `/portuguese-classes-for-kids/`, `/pt/` y `/pt-br/` dan 404; **`/trial-pt/` sigue con `noindex, nofollow`**
  y su hreflang es `pt-BR`; sitemap estático, 184 URL (50 que no son del blog); la API de precios (16 dic) no distingue
  idioma y no tiene reales. **Búsqueda (Keyword Planner, 24 dic):** «aulas de português para crianças» y «português
  para crianças», 50 y 90 al mes en Brasil y ≈ 10 en EE. UU.; el planificador no da cifra para ninguna búsqueda en
  inglés con «for kids». Lectura de Claude: la web no trae familias por Google en el primer trimestre; sirve para que
  quien llega por el email del 3 ene o por el menú encuentre el portugués.
  **Puesto por Claude, sin confirmar:** (1) dos bloques: A para el 2 ene (página de clases en inglés,
  `/portuguese-classes-for-kids/`, y en portugués, `/pt/aulas-de-portugues-para-criancas-online/`, con el molde de la
  de francés; portadas con tres idiomas; ventana de idioma; `/pt/` con 302; hreflang; sitemap; `llms.txt`; landing a
  `index`; menú y pie de las 50 páginas) y B para después (versiones en español y francés, portada en portugués,
  fichas de profes); si A no llega, lo primero que se cae es el menú y el pie; (2) portugués existe en inglés y en
  portugués, y las portadas y menús en español y francés enlazan la página en inglés; (3) el H1 en portugués dice
  «crianças que crescem fora do Brasil»; (4) hreflang `pt` y no `pt-BR` (el público vive fuera de Brasil); (5) sin
  páginas por edad, herencia ni lectoescritura hasta el 6 abr; (6) las reseñas son las seis de la landing con su
  aviso y los vídeos de familias se quitan; (7) todos los textos del brief (inglés, español, francés y portugués).
  **Seis marcas [CONFIRMAR] para Lucia:** nombres, país y fotos de las profes; si todas son de Brasil; fecha de las
  primeras clases; si eventos y amigos por carta valen para portugués; si hay lectoescritura; y la revisión del
  portugués por Evelyn, sin la que la página en portugués no se publica. **Visto de paso:** `/es/` dice «decides si
  seguís» (vosotros), en la página y en el schema; va en el brief. Sin enviar al developer: lo pega Lucia. El menú
  del blog se cambia desde el repo del blog cuando la página exista.
  **Respuestas de Lucia (≈ 14:20 Bali) y segunda versión del brief (≈ 14:40):** (a) **las cuatro versiones de la
  página de clases para el email del 3 ene** (inglés, portugués, español y francés; deja sin efecto el reparto en dos
  bloques de Claude): `/es/clases-de-portugues-para-ninos-online/` y `/fr/cours-de-portugais-pour-enfants-en-ligne/`
  (slugs de Claude), hreflang a cuatro, selector con los cuatro idiomas en esas páginas, y tarjetas, menús y pies de
  cada idioma a su versión; sitemap 184 → 188; (b) **profes: Evelyn y Sylvain, de Brasil**; foto de Sylvain subida
  por Lucia (`data/web-portugues/profe-sylvain.png`, fuera de git); **falta la foto de Evelyn** (sin ella, el bloque de
  profes va sin fichas); (c) **primeras clases, lunes 4 ene**; (d) **eventos de la comunidad sí, amigos por carta no**;
  (e) **hay lectoescritura en portugués en enero**; (f) **Evelyn revisa el portugués cuando la página esté subida**,
  no antes de publicar. **Puesto por Claude, sin confirmar:** la lectoescritura va solo como pregunta frecuente, sin
  decir si es individual o en grupo (no lo sé); desde las páginas en español y francés el botón de prueba abre la
  landing en inglés (`/trial-pt/?lang=en`), como ya hace la página de francés en español; Evelyn en la tarjeta «en
  directo» del hero; si no llega todo el 2 ene, se cae primero el menú y el pie y después la versión en francés.
  Pendiente `t-261229-web-pt-brief`, marcado. Sin cambiar: el texto de `t-270105-web-pt-minimo` en el Plan 2027, que
  sigue diciendo «en inglés y en portugués».
  **≈ 14:50 Bali: Lucia sube la foto de Evelyn** (`data/web-portugues/profe-evelyn.png`, 504 × 516 px, fuera de
  git). El bloque de profes va con las dos fichas y el encargo queda sin ninguna marca [CONFIRMAR] abierta: listo
  para que Lucia lo pegue en el proyecto del developer.
  **≈ 15:00 Bali: la lectoescritura en portugués es solo individual** (Lucia), como en español y francés. La
  pregunta frecuente de las cuatro versiones lo dice así («in one-to-one classes», «em aulas individuais», «en clases
  individuales», «en cours individuels»), sin precio propio en el texto.

- **2026-12-24** · **Portugués: piezas del arranque y convención de utm, aprobadas** (Lucia, ≈ 13:50 Bali: «sí»,
  sobre la propuesta de Claude corregida por ella; pendiente `t-261224-pt-piezas` del Plan 2027, marcado).
  (1) **Las mismas 4 piezas en las dos campañas (EE. UU. y Europa sin Portugal), para que la comparación sea de país y
  no de anuncio:** vídeo «nunca foi útil» (fila 2 de la hoja de Evelyn; original Britney V1, 258 reservas a £53,
  matriculan 72 de 193 familias), vídeo «Minha meta para 2027» (17; sin dato: el original 226 lleva £70 y 2 reservas;
  **hasta el 30 ene**, Lucia), cartel «Buscamos pais» (12; original 133, 27 reservas a £45) y cartel en inglés
  «Portuguese classes for kids» (13; en francés, 17 reservas a £49). Fuentes: tracker de creativos (vida de cada
  concepto) y base de producción (`scripts/creativo-matriculas.cjs`, pruebas pagadas del 23 jul al 5 dic), leídos el
  24 dic. **De Claude, sin confirmar:** dos vídeos y dos carteles (en octubre llegaron al núcleo 2 de 9 imágenes nuevas
  y ninguno de ≈ 30 vídeos); primer relevo, el vídeo «…responde no idioma de onde vocês vivem» (3; Reel 1 Daniela, 70
  reservas a £42) y el cartel «Oi, vovó!» (14); del cartel 13, la versión en dólares en EE. UU. y la de euros en Europa
  (la carpeta tiene USD, EUR y GBP, Lucia), con el texto de cada una cerrado con su precio.
  (2) **Correcciones de Lucia a los criterios de Claude:** no hay relación entre el anuncio que se ve y si la prueba
  convierte, así que no se descarta una pieza por la matrícula de su original («Oi, vovó!», 1 de 9, vuelve a la cola de
  relevo); las piezas que dicen «responde em inglês» valen para Europa (dato: de 70 familias que reservaron desde los
  anuncios de español en Europa del 1 ago al 20 dic, 43 son de Países Bajos, Alemania, Italia, Dinamarca y Suecia y 25
  de Reino Unido e Irlanda; base de producción); el cartel en inglés funciona también con quien vivió en Brasil, porque
  hay familias con más de 20 años fuera que ya están más cómodas en inglés.
  (3) **Textos:** el de cada anuncio es el de Evelyn (columna H de su hoja). **Titular, con el visto bueno de Evelyn**
  (Lucia): «Aulas de português ao vivo para crianças de 4 a 12 anos». Destino `https://diluu.com/trial-pt/`. Fuera del
  arranque «50 países» (9): su gancho dice que más de 2.000 familias decidieron no perder el portugués y no hay
  ninguna familia de portugués. Los guiones de los vídeos 2 y 5 dicen «3 euros» y en EE. UU. la prueba cuesta 4 $
  (Britney V1 en español dice lo mismo y es el núcleo de EE. UU.); Claude no ha visto los vídeos finales.
  (4) **Convención de utm:** la plantilla de la cuenta, sin cambios
  (`utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{adset.name}}&utm_term={{ad.name}}&utm_id={{campaign.id}}`);
  campañas `PT — Prospecting — USA — Compra de prueba` y `PT — Prospecting — Europa — Compra de prueba`; anuncios
  `PT <pieza> (fila N) - <video|imagen> - <USA|Europa>`, sin «+», tildes ni emojis. En Stripe: portugués por
  `landing = /trial-pt/`, campaña por `utm_id`, anuncio por `utm_term`, país por el del pago.
  (5) **No se leerá anuncio a anuncio con Stripe en la primera lectura:** £20 al día son £280 por campaña en 14 días,
  ≈ 4–6 pruebas (1–2 por anuncio), y solo ≈ 37 % guarda el utm; se lee por campaña y por país.
  (6) **Las piezas de portugués que se vayan usando se pasan a la pestaña CREATIVOS del tracker** (Lucia). Sin hacer
  todavía: se añaden al crear los anuncios (28 dic), con su nombre de anuncio.
  (7) **Enlaces de la hoja, comprobados:** los 10 vídeos tienen enlace de Drive (filas 2–10 y 17; la 7, Portugal y
  Brasil); los de las filas 2, 3, 4, 5 y 17 se descargan sin sesión (29–104 MB).
  **En `meta/`:** apuntado en `contexto/negocio.md`, en el plan de creativos de enero y en la nota de la hoja de
  Evelyn; **subido a GitHub el 24 dic** con el OK de Lucia («Sí, súbelos»; commit a501273 de `diluu-meta-ads`).

- **2026-12-23** · **Umbrales del 15 de febrero para el orgánico de español, aprobados; plan de Evelyn en Notion; 23
  ideas en el gestor de portugués** (Lucia, ≈ 18:50–19:00 Bali; hecho por Claude hasta ≈ 19:15).
  (1) **Qué se hace el 15 feb con el reto de 50 pruebas al mes, aprobado por Lucia** («ok me parece bien»; las cifras
  las propuso Claude, sin dato que las respalde): con enero cerrado, **menos de 25 pruebas pagadas desde redes → se
  cambia el plan; entre 25 y 40 → se mantiene y se sube la proporción de piezas con «Comenta PRUEBA»; 40 o más → en
  camino a 50.** Escrito por Claude en el Notion de la reunión con Daniela («28/12/26 - Plan 2027 - Español», sección
  nueva «11. Qué hacemos el 15 de febrero», al final). Sin definir qué significa «cambiar el plan». Esa página tiene
  ya diez secciones de Lucia (miniaturas, estilo del texto, requisitos para que publique Claude, carruseles e
  historias, contenido del mes siguiente, competidores, lo que falta, colaboraciones, vocabulario y eventos).
  (2) **Plan para Evelyn, en el Notion del equipo** (Lucia: «necesito que el plan para Evelyn esté en este Notion»):
  subpágina nueva «Plan 2027 - Portugués» dentro de REUNIONES SM
  (https://app.notion.com/p/43f0218fc6ff80ee9d19f1c669d04345), con el reto de 10 pruebas entre enero y marzo, de dónde
  partimos, lo visto en la competencia (con la tabla de madres creadoras y los grupos de madres), qué contenido se ve,
  las tres vías, los perfiles por dejar listos, cómo se trabaja, el umbral del 31 mar y cuatro puntos para decidir en
  la reunión. Sin presupuesto ni CAC. **Las vías, el umbral del 31 mar y la palabra «AULA» van como propuesta.**
  Puesto por Claude: el título (sin fecha: no sé cuándo es la reunión con Evelyn) y todo el texto. **El conector de
  Notion solo ve el espacio personal de Lucia** (404 en las páginas del equipo): las dos páginas se escribieron desde
  su Chrome; pegar Markdown con un evento de pegado funciona (títulos, listas y tabla), y escribir con atajos de
  Markdown deja los símbolos dentro del bloque. El borrador del análisis sigue en el espacio personal de Lucia
  (https://app.notion.com/p/43fba622eef1813c92a2fae180a3b4ec): el equipo no lo ve.
  (3) **Gestor de portugués, 23 piezas como idea** (Lucia: «sí, cárgalo»), todas a nombre de Evelyn y en la campaña
  de lanzamiento: 12 reels de escaparate (lunes, miércoles y viernes del 4 al 29 ene), 6 colaboraciones con madres
  brasileñas (21 y 28 ene, 11 y 25 feb, 11 y 18 mar; sin creadora elegida) y 5 publicaciones en grupos de madres de
  Facebook (Londres 12 ene, Francia 19 ene, Alemania 26 ene, París 2 feb, EE. UU. 9 feb). **De Claude, sin confirmar:**
  fechas, títulos (en portugués, sin revisar por Evelyn), guiones, llamadas (11 con «Comenta AULA» y enlace medido) y
  pilares. **Sin comprobar:** que la respuesta automática por comentario esté montada en el Instagram de portugués,
  las normas de los grupos, desde qué perfil se publica en ellos, y si el evento de Carnaval del 13 feb es también
  para portugués. `contenidoPt.foto` del Plan 2027, al día.

- **2026-12-23** · **Gestor de contenido de portugués, creado y enlazado al Plan 2027; conclusiones del análisis de
  portugués, en Notion** (Lucia lo pide, ≈ 18:15 Bali; hecho por Claude hasta ≈ 18:40).
  (1) **Artefacto nuevo «Contenido orgánico de portugués · Diluu»** (https://claude.ai/artifact/C8LPGopX65hPPN5FDbzndc,
  slug 5a1aad6e-ad42-4775-ba08-957f1dc7b4a7, versión 1798022347-e713; privado de Lucia, **sin compartir con
  Evelyn**). Es el gestor de español con otra configuración: `dashboard/contenido-pt-2027-data.js` y una página que se
  genera desde la de español (`scripts/contenido-pt-generar.py`; no se edita a mano). Misma base (`piezas`, `meses`,
  `metas`, con las mismas reglas). **Objetivo en la página: el aprobado el 23 dic, 10 pruebas pagadas desde redes de
  portugués entre enero y marzo**, como objetivo de trimestre y no de cada mes (`objetivo.periodo`; el estado lo compara
  con un ritmo parejo, ≈ 3 al mes). **Puesto por Claude, sin confirmar:** los nueve pilares (madres brasileñas en
  primera persona, orgullo e identidad, cultura infantil brasileña, eventos de la comunidad, leer y escribir, el
  problema, la profe y cómo es una clase, testimonios, lanzamiento; sin pilar de vocabulario), las tres campañas
  (siempre, lanzamiento 31 dic–31 mar, Carnaval 13 feb), solo Instagram y Facebook, dos llamadas nuevas (enlace en la
  publicación de Facebook y enlace en un grupo de Facebook, las dos con `utm_source=facebook_org`), `utm_campaign` con
  prefijo `pt-`, Evelyn como quien la lleva y el 4 ene como arranque. **Sin fijos semanales y sin ninguna pieza:** el
  calendario está vacío; las tres vías del análisis siguen sin aprobar y no se han cargado como ideas.
  (2) **Enlazado al Plan 2027** (versión 1798022247-e6ba): panel «Contenido orgánico de portugués, en directo» en la
  pestaña Líneas, con enlace, resumen fijo (`contenidoPt.foto` de plan-2027-data.js) y la vista en directo incrustada.
  Comprobado en vivo desde el Chrome de Lucia (≈ 18:35 Bali): el gestor carga y guarda en su base, y su vista en
  directo se ve dentro del Plan 2027. **Visto de paso: la vista en directo del gestor de español ya no se muestra
  dentro del Plan 2027** («no se puede mostrar aquí ahora»); la plataforma no incrusta un artefacto que ha editado
  alguien de fuera de la organización, y ese gestor lo edita Daniela. Si Evelyn entra como editora de fuera, a la de
  portugués le pasará lo mismo; el enlace y el resumen fijo siguen funcionando.
  (3) **Medición:** `scripts/stripe-redes.sql` devuelve ahora la landing del pago (`lp`): portugués = `/trial-pt/`, y
  esas filas dejan de contar en el gestor de español. **Sin probar en Sigma.** registro-semanal lleva el paso 2 ter
  (h) para el gestor de portugués. **El Instagram de portugués no está en Supermetrics:** las métricas de cada pieza
  (vistas, alcance) no se pueden leer solas hasta que Lucia lo conecte; la página lo avisa en Métricas.
  (4) **Notion, borrador privado de Lucia:** «Portugués como lengua de herencia: quién hay en redes y qué conclusiones
  sacamos» (https://app.notion.com/p/43fba622eef1813c92a2fae180a3b4ec): conclusiones, tablas, objetivo aprobado y las
  propuestas de Claude marcadas como sin aprobar; sin cifras de presupuesto ni de CAC.
  (5) **Aclaración a Lucia sobre «qué se hace el 15 de febrero si no hay señal»** (punto del repaso del plan de Notion
  del 28 dic): el 15 feb figura como fecha de lectura de cinco cosas del orgánico de español (historias, carrusel,
  plan de 21 días, pruebas propuestas el 20 dic y punto de control de las metas), pero ninguna decisión dice qué
  cifra ese día significa seguir, cambiar o parar. Ejemplo de Claude, sin aprobar: con enero cerrado, < 25 pruebas
  desde redes → se cambia el plan; 25–40 → se mantiene y se sube la proporción de piezas con «Comenta PRUEBA»; ≥ 40
  → en camino a 50.

- **2026-12-23** · **Bonus de Daniela de noviembre: se queda en 300 $; el vídeo de Navidad (fila 203) no entra**
  (Lucia, ≈ 17:35 Bali: «Dejarlo en 300 $»). Es el cierre que aprobó el 1 dic (hoja «Bonus Daniela», pestaña
  «Cierres»): cuatro carteles ganadores a 75 $ (173, 174, 175 y 176), motor 0 $ y mix 0 $; se paga con la nómina de
  diciembre. La 203 se entregó el 27 nov y sus 14 días fueron del 30 nov al 13 dic: **£857,57 de gasto (Meta, por día,
  Supermetrics) y 19 familias con prueba pagada y su utm (Stripe Sigma) = £45,14 por familia, sobre un tope de £45**
  (14 peniques; con las 3 familias del 14 dic, día 15, habría sido £40,9). Claude recomendó darla por buena (375 $);
  Lucia aplica la regla tal cual, como con «Tutoría Samantha» (£48,2) y el cartel 181 (4 familias en 14 días).
  Releído de paso: motor de la 175 y la 176, no (ad set de ganadores FR a 14 días, £489 y 6 familias ≈ £82; pide 10 a
  ≤ £55); The Dunn Fam (200), 5 familias a £71; la 186, 3 familias; 197, 199, 201 y 202, sin entrega. Es el último
  cierre con esta regla (desde diciembre, sistema por inscripciones). **Hoja actualizada por Claude** (Lucia: «puedes
  actualizar su documento»): en «Cierres», el total de noviembre (G7) deja de decir «por aprobar los 75 $ de F203» (no
  sé quién lo escribió) y pasa a «300 $ (definitivo…)», el motor (D7) ya no dice «se leen el 7-dic», y dos filas nuevas
  de detalle (52 y 53: revisión de la 203 y total definitivo); en «Regla», la fila de noviembre del histórico (28) deja
  de ser «provisional». **Sin tocar:** `meta/`. Sin comprobar si los 300 $ ya están pagados.

- **2026-12-23** · **Colaboración con Yoandy («Andy» en Meta): análisis hecho; veredicto de Claude, no renovar a 700 €
  por vídeo; decisión de Lucia, pendiente** (Lucia lo pide, ≈ 16:40 Bali;
  docs/analisis/yoandy-colaboracion-2026-12-23.md; script nuevo `scripts/creativo-matriculas.cjs`, matrícula en la base
  de las familias de un anuncio).
  (1) **2026: tres vídeos (sep–nov), £2.113 de anuncios** (Meta £2.068, Supermetrics; TikTok £45) **y, a 700 € cada
  uno, 2.100 € (≈ £1.796) de vídeos. Supuesto de Claude: que son tres los pagados.** ≈ 30 reservas con su utm y
  **5 familias matriculadas seguras + 2 probables** (las dos pruebas de `/trial-sp/` con el utm sin resolver del 6 y el
  17 nov); las 7 siguen activas, ≥ 13 plazas. Por familia: £302 solo de medios y **£558 con los vídeos** (£423 y £782
  con las 5 seguras), frente a £164 de Meta entero por familia atribuida y ≈ £165–185 de Britney V1. A doce meses,
  0,44:1 (LTV12 £248).
  (2) **Reserva barata, familia cara:** el vídeo 3 en colaboración hizo £46–54 por reserva, pero matriculan 4 de 25
  familias (16 %), frente a 46 de 140 de Britney (33 %), 7 de 13 de Noelia (54 %) y 32 de 81 del resto de Meta en
  español (40 %) (Stripe, primera prueba 18 oct–5 dic, leído el 23 dic). Los vídeos 1 y 2: £564 y una familia.
  (3) **Corrige el «0 de 13» de la auditoría de Meta del 3 dic:** leído hoy son 4 de 25, o 6 de 27 con las probables.
  No cambia la pausa del 30 nov. `meta/` sigue con la cifra antigua (sin tocar).
  (4) **Orgánico:** «Que mi hija sea la que…» (27 sep, 52,6 mil vistas orgánicas) dejó ≈ 2–3 pruebas de más en la
  semana. El pico del 29 sep que se le atribuyó el 6 oct (F2 del backlog de Meta) lleva utm de anuncios en 8 de las 11
  pruebas de español (6 de Britney V1): probablemente no fue ella (inferencia de Claude).
  (5) **Propuestas de Claude, sin aprobar:** no más vídeos a fijo de 700 €; si se mantiene, fijo bajo más variable por
  familia matriculada (ejemplo de Claude: 200 € + 40 € por familia a 30 días) y siempre como anuncio de colaboración
  desde su cuenta con permiso de 60–90 días, fichero original y código de Spark Ads; pedirle permiso para republicar el
  reel del 27 sep en enero. Sin leer: su audiencia por país y las vistas actuales de sus reels.
  (6) **Dirección de Lucia (≈ 18:10 Bali): no seguir a 700 € por vídeo y proponerle para 2027 un vídeo cada tres
  meses, clases semanales gratis para sus hijas y 30 € por cada familia que se apunte con el código `YOANDY`.**
  Mensaje para ella redactado por Claude en la conversación; **sin enviar** (lo manda Lucia). Tarifa pública leída el
  23 dic (`platform.diluu.com/api/public/class-prices`, actualizada el 16 dic), en euros: una clase a la semana, 51 €
  cada 4 semanas (≈ 640 € al año); dos, 88 € (≈ 1.100 € al año). **Puesto por Claude, sin confirmar:** dos clases a la
  semana (una por hija; no sé cuántas hijas ni cuántas clases) y «se apunte» = familia que paga su primer mes.
  **Sin hacer ni decidir:** el código `YOANDY` no existe; qué le da a la familia que lo usa; si las familias que llegan
  por su anuncio sin escribir el código cuentan para el variable (este año las 7 llegaron por anuncio).
  (7) **Lucia (≈ 18:25 Bali): además del variable, un fijo por vídeo; importe sin decidir.** Propuesta de Claude:
  **150 € por vídeo, con 200 € de techo al negociar.** Con la regla del 3:1 no cabe ningún fijo (solo los anuncios
  ya son £302 por familia frente a un tope de £73): el fijo es el precio de mantenerla, no algo que pague el
  retorno. Cuentas de Claude con el ritmo de 2026 (2,3 familias por vídeo, 4 vídeos, clases a coste real ≈ 500 € al
  año, estimado como el 45 % de la tarifa): con 150 €, ≈ 148 € por familia sin anuncios (hoy 300 €) y ella recibe
  ≈ 495 € por vídeo entre fijo, clases a tarifa y variable; con 200 €, ≈ 170 € y ≈ 545 €. Sin dato de lo que cobran
  otras creadoras (no consta en el repo ni en `meta/`).

- **2026-12-23** · **Portugués: el rediseño de la web, antes del email a las familias; página de Facebook sin contenido**
  (Lucia, ≈ 16:10 Bali; artefacto «Plan 2027 de Diluu», versión 1798013755-9fa2).
  (1) **El rediseño de la web general con portugués tiene que estar publicado cuando salga el email que anuncia
  portugués a las familias** (Lucia). El email sigue el 7 ene (fecha de Claude del 11 dic, sin confirmar).
  `t-270129-web-pt-rediseno` pasa del 29 ene al **6 ene**. **Puesto por Claude, sin confirmar:** el 6 ene y el brief
  (`t-261229-web-pt-brief`) adelantado del 29 al **24 dic**. **Aviso de Claude:** del brief a la publicación quedan
  7 días laborables (sin contar el 25 dic ni el 1 ene); si no llega, lo que se mueve es el email o se publica solo el
  mínimo del 5 ene (portada, menú y página de clases). El brief no está escrito.
  (2) **El pendiente `t-261223-pt-web` es solo la página de Facebook y la landing de reserva**, no la web general.
  Abierto: el utm en Stripe. `/trial-pt/` (`app.js?v=7`, generada desde la de francés) lee los utm y los manda al
  crear el intento de pago; enlace de prueba dado a Lucia con `utm_source=test`. Sin comprobar todavía en Stripe.
  (3) **Página «Diluu Português», leída desde Chrome:** 0 seguidores, una sola publicación (la foto de perfil del
  20 dic), sin portada; el enlace se ve como `diluu.com`. Lucia pide publicar en ella lo mismo que hay en el Instagram
  de portugués. **Instagram `@diluu.portugues`, leído:** 28 seguidores, 9 publicaciones, todas del 22 oct, imagen
  única cuadrada (1254 × 1254) hecha con IA (Instagram las marca «AI content»), 2–3 «me gusta» cada una. Tres textos
  dicen «link na bio», uno «Ative as notificações» y uno «Siga a gente»; cinco dan el 4 de enero como inicio. **La bio
  de Instagram enlaza a un formulario de Google** (`forms.gle/uSyHuTPaLw9MgPxm6`), no a `/trial-pt/`.
  **Nada publicado en Facebook:** ni la página ni el Instagram de portugués están en Supermetrics (Facebook tiene
  «Diluu», «Diluu Français» y «Diluu español»; Instagram, solo `diluu.espanol`), así que la vía es Meta Business Suite
  desde el Chrome de Lucia, que pide bajar antes las 9 imágenes; pendiente del OK de Lucia a la tanda y a la descarga.
  **≈ 17:35 Bali, respuestas de Lucia** (artefacto actualizado, versión 1798018407-07b0).
  (4) **El email de portugués a las familias activas sale el 3 ene** (Lucia; antes 7 ene, fecha de Claude). El 3 ene es
  domingo. `t-270107-email-pt` pasa al 3 ene. **Puesto por Claude, sin confirmar:** como la web tiene que estar hecha
  cuando salga el correo, el rediseño (`t-270129-web-pt-rediseno`) pasa del 6 al **2 ene** y el mínimo
  (`t-270105-web-pt-minimo`: portada, menú y página de clases) del 5 al **2 ene**, como respaldo si el rediseño no
  llega. Del brief (24 dic) al 2 ene quedan 5 días laborables (24, 28, 29, 30 y 31 dic). También al día
  docs/planes/portugues-2027-ficha-experimento.md y plan-2027-objetivo-8000.md.
  (5) **utm de `/trial-pt/` en Stripe, comprobado.** Lucia hizo la prueba a las ≈ 17:30 Bali y el intento de pago
  (sin pagar) guarda `landing = /trial-pt/` y los seis utm del enlace (`utm_source`, `utm_medium`, `utm_campaign`,
  `utm_content`, `utm_term`, `utm_id`), además de `ab_variant` y `first_slot`. Cierra el punto (6) de la entrada de
  ads de enero del 22 dic. `t-261223-pt-web`, marcado por Claude; en `u-261222-pt-utm` queda solo poner el utm en el
  enlace de la página de Facebook. Sin mirar: si el pedido de prueba sin pagar deja ocupado el hueco del 5 ene.
  (6) **Tanda de Facebook, aprobada por Lucia** («Me parecen bien los cambios de los textos»): las 9 publicaciones
  del Instagram de portugués, en su orden, con «link na bio» → «Agende a aula experimental:» más el enlace con
  `utm_source=facebook_org&utm_medium=social&utm_campaign=pt`, y «Ative as notificações» → «Siga a página». Lucia
  pide publicarlas por Supermetrics. **Sin publicar:** la conexión de Facebook de Supermetrics (usuario de Laura)
  sigue dando solo tres páginas («Diluu», «Diluu Français», «Diluu español»); la de portugués se creó el 20 dic,
  después de autorizar. Enlace de reconexión con permisos de publicación dado a Lucia (vale 24 h). El enlace de la
  bio del Instagram de portugués lo cambia Lucia.
  (7) **≈ 17:55 Bali: Lucia reconecta y «Diluu Português» ya sale en Supermetrics** (Facebook, id
  `1567439233116447`). Tanda de 9 publicaciones validada y enviada como programada para el 23 dic, de 18:30 a 19:18
  Bali, una cada 6 minutos, en el orden de Instagram. **Sin publicar todavía:** la escritura está apagada en esa
  página y Supermetrics pide la aprobación de Lucia por enlace (caduca a las 18:09 Bali; al aprobar se enciende la
  escritura de Claude en la página). Supermetrics no acepta la dirección de una publicación de Instagram como imagen:
  se le pasa la dirección directa del fichero (`instagram.com/p/<código>/media/?size=l` redirige a ella sin sesión),
  1080 × 1080. Frases finales de las dos con enlace, de Claude: «Vagas abertas para janeiro! Agende a aula
  experimental: <enlace>» y «Garanta a vaga do seu filho. Agende a aula experimental: <enlace>».
  (8) **≈ 19:05 Bali: ese enlace caducó a las 18:10 sin abrirse y no se publicó nada** (Supermetrics: `expired`,
  `link_opened: false`; ninguna publicación programada en la página). Lucia había escrito «no hace falta que lo
  apruebe, publica directamente»: Claude no puede saltarse el enlace, que es el candado de Supermetrics. La misma
  tanda, reenviada por Claude con horas nuevas (19:40–20:28 Bali, una cada 6 minutos); enlace nuevo, caduca a las
  19:19 Bali. Sin comprobar en la propia página de Facebook que siga con una sola publicación.
  **Aprobado por Lucia ≈ 19:05 Bali:** las 9 quedan programadas en Supermetrics (ids 166142–166150) y la escritura
  de Claude en «Diluu Português» queda encendida. Sin comprobar todavía que hayan salido en la página.

- **2026-12-22** · **Orgullo e identidad en el gestor, plan de Notion del 28 dic revisado y portugués de herencia en
  redes** (Lucia, ≈ 23:35 Bali; trabajo de Claude hasta ≈ 00:10 del 23 dic).
  (1) **Las siete ideas de orgullo e identidad, en el gestor** (Lucia: «mételas en el gestor donde haya hueco»).
  Colección `piezas` del artefacto «Contenido orgánico de Diluu», como idea, reel, a nombre de Daniela: 2 feb «El
  español es su superpoder», 10 feb «No es solo un idioma: son los abuelos», 11 feb «Cosas que solo entiende un niño
  que crece con dos idiomas», 16 feb «Hablas raro» (la única con «Comenta PRUEBA» y enlace medido), 18 feb «El día que
  tradujo para su abuela», 23 feb «Nadie te dice lo cansado que es ser la única que habla español en casa» y 25 feb
  «El Ratón Pérez, los Reyes y la merienda». **Elegido por Claude, sin confirmar:** las fechas (las semanas del 8, 15 y
  22 feb tenían 3 piezas, casi todas de vocabulario, y pasan a 5; dos ocupan los huecos de las colaboraciones
  descartadas del 10 y el 16 feb), las llamadas (compartir o comentar en seis), guiones y un **pilar nuevo, «Orgullo e
  identidad»** (`orgullo`), para que Métricas lo compare con los demás (artefacto actualizado, versión
  1797954356-c7fa; fichero de datos local, igual). Tres de las siete piden una familia o alumnos reales en pantalla.
  Sintaxis del fichero comprobada; sin abrir la página en vivo.
  (2) **Plan de Notion «28/12/26 - Plan 2027», leído desde el Chrome de Lucia** (el conector de Notion no ve la
  página: 404). Tiene el reto de 50 pruebas, las miniaturas, la guía de estilo del texto y un punto 3, «Requisitos
  para que publique Claude», vacío. **Lo que Claude echa en falta para la reunión, sin decidir:** qué llamada lleva
  cada pieza (de las 38 piezas activas de 2027 antes de añadir las siete, 13 piden «comenta una palabra», 10 mandan a
  la bio y 14 solo piden compartir o comentar: con eso no salen 50 pruebas); el calendario se acaba el 3 mar; nueve
  piezas de vocabulario; colaboraciones con madres (2 en el calendario, del libro, y la lista de creadoras es del
  4 ene); quién sube cada semana las tres historias y el carrusel; ManyChat antes del 6 ene; los dos vídeos que pasan
  de 300 MB (6 y 16 ene; la última comprobación guardada en la base los da en error); qué se hace si el 15 feb no hay señal; y el reparto
  entre Instagram, Facebook y TikTok.
  (3) **Portugués como lengua de herencia en redes** (docs/analisis/competidores-redes-portugues-2026-12-22.md; 35
  búsquedas y 44 perfiles de Instagram, 13 búsquedas de Facebook, 2 etiquetas de TikTok). **Nadie tiene alcance
  orgánico vendiendo clases:** mediana de 100–600 vistas por reel; la mejor, Sabiá Dúvida (Londres, 3.671 seguidores,
  1.503), que con Tagarelas (Australia) es la única con clases en grupo online; 17 de 36 cuentas son una profe sola
  con menos de 1.500 seguidores. Las cuentas grandes en portugués no son el nicho (LUMA, 19,8 mil, público en Brasil;
  «filhos bilíngues» es inglés para niños de Brasil). **La audiencia está en las madres brasileñas que viven fuera**
  (cuentas de 1.400–5.300 seguidores con reels de 73 mil a 1,6 millones de vistas; muestra de 8) **y en los grupos de
  Facebook** (Mães Brasileiras em Londres y na França, 10 mil cada uno; Brasileiros nos EUA, 136 mil). Lo que más se
  ve: eventos de la comunidad (Carnaval en Londres, 12,4 mil), orgullo, hablarle a «mãe brasileira que vive fora» y
  leer y escribir. @diluu.portugues: 27 seguidores, 9 publicaciones, ningún reel. TikTok no tiene nicho.
  **Objetivo del primer trimestre, aprobado por Lucia (23 dic, ≈ 00:30 Bali: «Sí, vale»): 10 pruebas pagadas desde
  redes de portugués entre enero y marzo** (Stripe, `landing = /trial-pt/` con utm de redes sin anuncio). El resto
  sigue siendo propuesta de Claude, sin aprobar: las vías, la cifra de 2027 y el umbral de mantenimiento. Propuesta:
  primer trimestre, 10 pruebas pagadas desde redes de portugués entre
  enero y marzo (seis colaboraciones con madres brasileñas, grupos de madres de Facebook desde un perfil personal y
  la cuenta como escaparate de los anuncios); 2027, 10 al mes en el cuarto trimestre solo si portugués pasa la puerta
  del 6 abr; con menos de 3 pruebas a 31 mar, cuentas en mantenimiento. Las dos cifras son de Claude, sin precedente
  en portugués. Sin leer: precios de las competidoras, normas de los grupos, país de la audiencia de las creadoras.

- **2026-12-22** · **Dos auditorías a principios de enero, en el Plan 2027: landings y embudo de ventas** (Lucia,
  ≈ 23:45 Bali; base del artefacto, colección `tareas`). `u-261222-auditoria-landings` (7 ene) y
  `u-261222-auditoria-embudo` (8 ene). **Puesto por Claude, sin confirmar:** las dos fechas (landings primero, porque
  Meta vuelve a ≈ £520/día el 31 dic), «Lucia y Claude» como responsables y el alcance. Landings: `/trial-sp/`,
  `/trial-fr/`, `/trial-pt/`, curso directo, `/reserva/` y páginas de clases; conversión de visita a prueba pagada por
  origen y dispositivo (GA4 y Stripe), velocidad en móvil, coherencia anuncio–página, recorrido hasta el pago y utm en
  el cargo de Stripe. Embudo, entendido como el tramo de la reserva de la prueba al segundo pago: prueba reservada →
  pagada → asistida → compra sola o con ventas → cesta → segundo pago, por idioma, país y canal, más tiempo al primer
  contacto, cadencia 0/3/10, motivos de no compra y conversión por vendedora. **Aviso:** Kommo no ha estado
  disponible para Claude (2 nov); sin ese acceso, el tramo de ventas sale solo con la base de producción. Sin decidir:
  si entran las landings de ofertas. Ninguna de las dos está empezada.

- **2026-12-22** · **Ads de enero: la vuelta del 31 dic repone el nivel de primeros de diciembre, portugués arranca
  el 31 dic y las creatividades de enero las lleva Lucia** (Lucia, ≈ 22:15 Bali, sobre el repaso de Claude de esa
  tarde; artefacto «Plan 2027 de Diluu», versión 1797949021-5924).
  (1) **Nivel de la vuelta:** el 31 dic Meta vuelve al nivel de primeros de diciembre (**£520/día comprometidos del
  2 al 6 dic**; hoy, £215/día), no sube desde £215 con el tope del 20 % semanal. El +20 % por semana de la regla de
  tres tramos cuenta desde ese nivel. El reparto por línea lo propone la rutina de Meta el 28 dic y lo aprueba Lucia.
  **Interpretación de Claude, sin confirmar:** los £40/día de portugués van aparte de esos £520.
  (2) **CAC de medios de diciembre, hasta el 21 dic: £61** (Meta £9.266 + Google £329 = £9.595, Supermetrics; 157
  suscripciones creadas del 1 al 21 dic y vivas el 22, Stripe Sigma: 82 del 1 al 7, 33 del 8 al 14, 42 del 15 al 21).
  Hoy sería tramo «subir». **El mes no está cerrado:** con ≈ £2.550 más de gasto del 22 al 31 (estimación de Claude:
  £215/día hasta el 30 y la vuelta el 31), cierra en ≤ £65 si entran ≥ 30 suscripciones más, entre £65 y £73 si
  entran de 10 a 29 y por encima de £73 con menos de 10. Noviembre releído hoy: 293 vivas de 321 → £69 (era £68 con
  299 el 10 dic).
  (3) **Portugués arranca el 31 dic** (Lucia; el plan decía 5 ene y el repo de Meta, 1 ene). Calendario de Claude,
  sin confirmar: 23 dic, utm comprobado en Stripe; 24 dic, piezas, textos y convención de utm; **lunes 28 dic, las dos
  campañas creadas en Meta con inicio programado el 31** (la revisión de Meta suele tardar menos de 24 h, pero en
  fiestas y con página y landing nuevas puede alargarse, y un rechazo pide segunda vuelta); 30 dic, anuncios
  aprobados, reserva de punta a punta y búsqueda de Google preparada; 31 dic, arranque y lectura diaria; primera
  lectura a 14 días, el 14 ene (antes 19 ene). **Puesto por Claude, sin confirmar:** que la búsqueda de Google de
  portugués se encienda también el 31 dic (las genéricas vuelven el 2 ene).
  (4) **Piezas de portugués, suficientes** (hoja «VIDEOS A REPLICAR EN 🇵🇹» leída el 22 dic): 10 vídeos entregados
  (filas 2 a 10 y 17, «Propósito 2027»; la 7 en dos versiones, Portugal y Brasil) y 4 carteles (12, 13, 14 y 16).
  Sin vídeo: la madre real (fila 11) y el cartel de la escuela del sábado (15). No consta el vídeo de la profe que se
  presenta. Con £20/día por campaña no caben más de 3 o 4 anuncios por campaña.
  (5) **Profes de portugués** (Lucia): Evelyn ha puesto mucha disponibilidad en enero, suficiente para Europa; otra
  profe pondrá la suya para dar más huecos a EE. UU. Leído por Claude: la API pública ofrece los 672 huecos de la
  semana del 4 ene en portugués, ninguno con profe asignada (en español, 557 de 672).
  (6) **utm de portugués en Stripe, sin comprobar:** no hay ningún cargo ni intento de pago con `landing: /trial-pt/`
  desde el 1 dic. Stripe guarda `landing`, `utm_campaign`, `utm_content`, `utm_id`, `utm_source`, `utm_medium` y
  `utm_term` en cada prueba: portugués se distinguirá por `landing = /trial-pt/`. Falta que alguien llegue al paso de
  pago desde un enlace con utm.
  (7) **La página «Diluu Português» sale en la cuenta publicitaria** act_2456974117647730 (Supermetrics, 22 dic), sin
  Instagram vinculado. Ninguna campaña de portugués creada todavía.
  (8) **Creatividades de enero: las lleva Lucia, ya no Marta** (Lucia). CLAUDE.md y el pendiente
  `t-261214-creat-enero`, al día. Lo que falta, según el repo de Meta: «¿Cuánto cuesta…?» en vídeo, cartel y
  carrusel (Daniela, 4 ene; Morgane, 11 ene), la profe que se presenta en francés y en portugués, y las
  colaboraciones nuevas (solo está Noelia).
  (9) **Diluu Wrapped 2026 no se hace** (Lucia, ≈ 22:40 Bali; caducaba el 5 ene y seguía sin decidir).
  (10) **Calendario de portugués, confirmado por Lucia** (campañas creadas el lunes 28 dic) y **profes apuntadas en
  el plan**: el pendiente del 30 dic (`t-261230-pt-comprobar`) incluye comprobar que la segunda profe ha puesto su
  disponibilidad para EE. UU.
  **En `meta/`:** apuntado en `contexto/negocio.md`, en el diario del 22 dic y en el plan de creativos de enero;
  subido a GitHub el 22 dic con el OK de Lucia («Sí, súbelo»).

- **2026-12-22** · **Pendiente «Redes: utm, enlace por creadora y perfiles (fase 0)», partido; perfiles de español
  leídos** (Lucia, ≈ 22:00 Bali: «Sí, pártelo»; base del artefacto «Plan 2027 de Diluu», colección `tareas`).
  (1) **`t-261222-redes-fase0` queda cerrado por partirlo, no porque esté hecho.** Hecho de la fase 0: Stripe y el
  registro semanal cuentan los orígenes de redes y el gestor da enlace medido por pieza y por creadora. Lo que queda,
  en cinco pendientes del 4 ene: `u-261220-linktree` y `u-261220-perfiles` (ya existían) y tres nuevos,
  `u-261222-creadoras-lista` (Daniela: lista de creadoras en canje, que el plan del 3 dic daba para diciembre; hoy
  ninguna creadora tiene enlace), `u-261222-pt-perfiles` (Evelyn y Lucia: portada, @, contacto y bio revisada de la
  página de Facebook, y decidir si se abre Instagram de portugués antes del 5 ene) y `u-261222-pt-utm` (Claude y
  Lucia: utm en el enlace de la página y comprobar que el utm de `/trial-pt/` llega al cargo de Stripe). **Fechas y
  responsables, de Claude.** Sin pendiente: «¿cómo nos conociste?» en el pago de la prueba.
  (2) **Corrección de Claude a la entrada del 20 dic: el Linktree de la bio de Instagram es `linktr.ee/learnwithdiluu`,
  no `linktr.ee/heyspanish`.** En `learnwithdiluu` la prueba y la web van sin utm. `heyspanish` es otro, antiguo: su
  enlace de prueba ya lleva el utm preparado el 20 dic (no sé quién lo cambió), pero no lo enlaza ninguno de los tres
  perfiles. La bio de Instagram tiene además un enlace directo a la prueba que sí va medido (`utm_source=ig`,
  `utm_content=link_in_bio`): de ahí salen las ≈ 15 pruebas al mes.
  (3) **Perfiles leídos desde el Chrome de Lucia (≈ 22:10 Bali), sin cambiar nada.** Instagram (17,3 mil; última
  publicación, 14 nov): nombre bien, bio genérica, enlace de prueba medido pero segundo y con título en inglés, **ninguna
  publicación fijada**. TikTok (6.722; último vídeo, 10 jul): nombre, bio y enlace medido (`utm_source=tiktok`,
  `utm_medium=bio`), bien. Facebook (4,4 mil; lo último del muro, 16 jul): **el enlace va a
  `/spanish-classes-for-kids/` (página en inglés) sin utm y el botón principal es «Message»**, sin botón de reservar.
  Ningún perfil nombra HeySpanish; queda en el Linktree («Canciones», Spotify). Sin abrir: destacados de Instagram y
  pestaña de Reels de Facebook.
  (4) **Propuestas de Claude, sin aprobar ni aplicar:** Instagram: bio «Para niños de 4 a 12 años que crecen entre dos
  idiomas 🌍 / Clases en directo con profes nativas y grupos pequeños / 👇 Reserva su clase de prueba»; la prueba como
  primer enlace, con título en español y `utm_campaign=es`; fijar «Que mi hija sea la que…» (52,6 mil vistas
  orgánicas), «Hasta regañada salí yo…» (18,9 mil) y una pieza de qué es Diluu. Linktree `learnwithdiluu`: utm en la
  prueba y dejarlo en prueba, comunidad y web. Facebook: enlace y botón «Reservar» a
  `https://diluu.com/trial-sp/?utm_source=facebook_org&utm_medium=social&utm_campaign=es`, la misma bio y un
  testimonio fijado. TikTok: nada. **Aviso:** es higiene de medición; lo que limita el canal es que no se publica.
  (5) **Aplicado por Claude desde el Chrome de Lucia (≈ 22:30–23:00 Bali; Lucia: «Sí, aplícalos»).**
  **Instagram, bio nueva, acortada por Claude sin consultarlo:** «Para niños de 4 a 12 años que crecen entre dos
  idiomas 🌍 / Clases en directo con profes nativas / 👇 Reserva su prueba» (115 caracteres). El texto aprobado (142)
  se guardó primero, pero el perfil corta la bio a los 115 y escondía la línea de la prueba tras «more». Bio anterior:
  «💙 Español online para niños de 4-12 años. / 💻 ¡Reserva una clase de prueba! / 🎉 La diversión está asegurada».
  **Instagram, sin hacer: los enlaces y las publicaciones fijadas solo se cambian desde la app del móvil** (la web dice
  «Editing your links is only available on mobile» y el menú de una publicación no ofrece fijar). Además, los dos
  reels propuestos para fijar son colaboraciones cuya dueña es la creadora (el de 52,6 mil, de `yoandy_official`).
  **Facebook «Diluu español», hecho y comprobado como visitante:** bio (primera línea de antes + el texto aprobado
  entero, 210 de 255 caracteres), enlace «Reserva una clase de prueba» a
  `diluu.com/trial-sp/?utm_source=facebook_org&utm_medium=social&utm_campaign=es` (antes,
  `/spanish-classes-for-kids/` sin utm) y botón de acción **«Sign up»** con el mismo enlace más `utm_content=boton`
  (antes «Send message»; «Message» sigue al lado). «Book now» no vale: exige conectar una herramienta de citas.
  El botón no se guardó al primer intento; al segundo, sí. **Facebook, sin hacer: fijar un testimonio**; los reels de
  la página son piezas propias y las colaboraciones de madres no están en Facebook: no hay candidato. Visto de paso:
  la portada de la página enseña a un niño con camiseta de HeySpanish. Para editar la página Claude cambió la sesión
  a «Diluu español» y la devolvió al perfil «Laura Fernandez».
  (6) **Lucia, ≈ 23:15 Bali: la prueba ya es el primer enlace de la bio de Instagram** (lo cambió ella desde el
  móvil; sin releer por Claude) **y las colaboraciones no se pueden fijar** (la app no deja): para fijar quedan solo
  piezas propias, ninguna por encima de ≈ 2.800 vistas; sin elegir. **Enlace del libro en la bio, propuesta de
  Claude, sin aprobar:** enlace propio en los enlaces de la bio de Instagram, segundo tras la prueba (10 de las 13
  piezas del libro, 7 ene–4 feb, mandan a la bio; ahí está a dos toques y en el Linktree a tres, entre nueve
  enlaces), y también en el Linktree; como Instagram admite cinco enlaces, sale el de Facebook. No a Amazon directo:
  enlace corto de Diluu hacia `mybook.to/aprendoaleer` (tienda de cada país), uno por sitio (bio, Linktree y
  «Comenta LEER») para contar los clics de cada uno; es el pendiente `t-270108-leer-enlace`, sin crear. Cuándo: con
  la puerta del email del 28 dic (copia en papel revisada y portada final en Amazon) y, como muy tarde, el 6 ene.
  (7) **Enlaces cortos del libro, creados por Claude** (Lucia, ≈ 23:35 Bali: «Sí, créalos»; skill `enlaces-qr`),
  los tres hacia `mybook.to/aprendoaleer`: `l.diluu.com/leer-ig` (enlaces de la bio de Instagram),
  `l.diluu.com/leer-linktree` (Linktree `learnwithdiluu`) y `l.diluu.com/leer-comenta` (respuesta de «Comenta LEER»).
  Probados por curl: redirigen a BookLinker y de ahí a la ficha de Amazon (`B0HWF8HRH7`); `leer-ig` tiene 1 visita,
  que es esa prueba. Los finales no se pueden cambiar; el destino, sí. Pendiente `t-270108-leer-enlace`, marcado.
  **Sin poner todavía en ningún sitio:** el de la bio lo pone Lucia o Daniela desde el móvil; el del Linktree,
  Claude con la sesión de Lucia; el de «Comenta LEER», con el pendiente de ManyChat del 4 ene. **Sin confirmar por
  Lucia:** quitar el enlace de Facebook de la bio, el título del enlace y la fecha.
  (8) **Linktree, sin tocar: la sesión que Lucia dejó abierta (≈ 23:55 Bali) es la de `linktr.ee/heyspanish`**
  (cuenta «Diluu español», plan gratuito, un solo Linktree, 7 enlaces), no la de `linktr.ee/learnwithdiluu`, que es
  el que enlaza la bio y pertenece a otra cuenta. Claude no añadió el libro ahí: no lo enlaza ningún perfil. **Bio de
  Instagram, releída a esa hora:** cuatro enlaces, la prueba primero (su título sigue en inglés, «Book a trial
  class»), `linktr.ee/learnwithdiluu`, Reviews y YouTube; el de Facebook ya no está, así que cabe el del libro sin
  quitar ninguno. Falta que Lucia inicie sesión en la cuenta dueña de `learnwithdiluu` (sin saber cuál es) o decida
  cambiar el enlace de la bio a `heyspanish`.
  (9) **El Linktree de español pasa a ser `linktr.ee/heyspanish`** (Lucia, 23 dic ≈ 00:00 Bali: «Pasamos a
  heyspanish»); `learnwithdiluu` se deja de enlazar. **Hecho por Claude en el Linktree `heyspanish` (≈ 00:00 Bali),
  publicado y comprobado en la página pública:** enlace nuevo «📕 Libro: Aprendo a leer y escribir en español» →
  `l.diluu.com/leer-linktree`, segundo, justo debajo de la prueba. La prueba ya llevaba el utm
  (`utm_source=linktree&utm_medium=social&utm_campaign=es&utm_content=link_in_bio`): sin tocar. **Elegido por Claude,
  sin consultar:** el título y el emoji del enlace. Nada más cambiado: siguen Pepe el Loro, «YOUTUBE 🎵» y «FACEBOOK»
  (dos bit.ly), la entrevista a las madres y «CANCIONES» (Spotify), y el de Diluulimpiadas de 2024, oculto.
  **Falta, desde el móvil (Lucia o Daniela):** en la bio de Instagram, cambiar `linktr.ee/learnwithdiluu` por
  `linktr.ee/heyspanish`; hasta entonces el libro no se ve desde la bio. **El nombre de usuario del Linktree no se cambia** (Lucia, 23 dic ≈ 00:15 Bali: «Déjalo en heyspanish»): la
  dirección sigue siendo `linktr.ee/heyspanish`. **Sin decidir:** limpiar los enlaces antiguos.

- **2026-12-22** · **Competidores en redes, respuestas de Lucia: plan de 21 días como regalo, revisión mensual de redes
  el día 1 y páginas de Facebook leídas** (Lucia, por la tarde, Bali; sobre el análisis del 20 dic,
  docs/analisis/competidores-redes-organico-2026-12-20.md, que queda corregido y ampliado).
  (1) **Regalo por comentario: un «plan de 21 días para practicar español en casa»** (idea de Lucia). Lo crea ella y,
  una vez hecho, se publica por orgánico. Dos pendientes en el Plan 2027 (base del artefacto):
  `tareas/u-261222-plan-21-dias` (Lucia, 9 ene) y `tareas/u-261222-plan-21-dias-organico` (Daniela y Lucia, 12 ene).
  **Puesto por Claude, sin confirmar:** las dos fechas (enero es el mes de los propósitos y el 19 empieza el libro), la
  palabra «PLAN», los responsables del segundo y la medida (≥ 50 comentarios; pruebas a 30 días; lectura 15 feb).
  **Sin decidir:** formato (PDF, emails o mensajes), si se pide el email y a dónde lleva el día 21.
  (2) **Revisión mensual de redes, el día 1 sobre el mes anterior** (Lucia la pide; incluye decir si hay algún reel
  que convenga volver a publicar). Skill nueva `.claude/skills/redes-mensual` y tarea programada local
  `redes-revision-mensual` (día 1 a las 10:00 del reloj del ordenador, ≈ 16:00 Bali; primera, el 1 ene 2027 sobre
  diciembre; guardada en modo sin preguntar, solo lectura por encargo). Escribe docs/registros/redes-mensual-AAAA-MM.md.
  **Criterio de «republicar», de Claude, sin dato propio:** vistas orgánicas ≥ 3 veces la mediana de 12 meses,
  publicado hace ≥ 60 días, no republicado en 6 meses, sin fecha ni promoción caducada, permiso si es de una creadora;
  como mucho dos al mes. Corre aparte del cierre mensual (`cmo-mes-diluu`, 09:00).
  (3) **«Por qué entiende pero no habla», contado por una madre experta con sus hijos: apuntado para el plan de ads de
  enero** (Lucia), en `meta/informes/plan-creativos-enero-2027.md` (**en GitHub desde el 22 dic, ≈ 23:00 Bali:** la nota
  entró en el commit 6973dd0 de `diluu-meta-ads`, que subió otra sesión con el cambio de la vuelta del 31 dic; Lucia
  dio el OK a subirla, «Sí, súbela», y Claude comprobó que ya estaba en `origin/main`, sin hacer commit propio). **Aviso de Claude:** ese plan tiene el ángulo de «la razón por la que te responde en inglés» al
  final de la cola porque trae reservas baratas que no matriculan (Britney: 1 familia de 30, cohorte 30 nov–13 dic, sin
  madurar); las 127–336 mil vistas de @bilinguitos son orgánicas y no dicen nada de matrícula. Propuesta, sin aprobar:
  probarlo como tercer gancho del brief de colaboraciones (F66), con una madre que sea profe o lingüista, medido por
  familias matriculadas a 14 días.
  (4) **Clase real: retirada del análisis** (Lucia: todas las colaboraciones que tenemos ya enseñan cómo es una clase).
  (5) **Corrección de Claude a su cifra de vocabulario:** son 9 piezas del pilar educativo, 7 de las 8 publicaciones del
  14 feb al 3 mar (la otra es de humor), y una sí lleva palabra para comentar («Antónimos», 26 feb); el 20 dic escribí
  «8 seguidas y sin un solo enlace».
  (6) **Páginas de Facebook, leídas desde Chrome (pestaña de Reels de 9 páginas, 10 búsquedas): Facebook es un espejo
  de Instagram y a nadie del nicho le da alcance.** Mediana de vistas por reel: Diluu español 852 (4,4 mil seguidores;
  la más alta entre quienes venden clases a niños), TruFluency 384, Llamitas 361, Homeschool Spanish Academy 330 (18 mil
  seguidores), Bilingüitos 253 (13.300 en Instagram), Kids' Club 90. Lo que sí tiene alcance en Facebook no vende
  clases online de herencia: «Ms. Claudia» (829 mil seguidores; Montessori presencial en Washington, consejos de
  crianza) y «Spanish for Kids, Teens, and Adults» (Toronto; fichas de vocabulario para quien aprende, 74–274 mil).
  Sin fechas por reel ni publicaciones que no son reel. Las vistas incluyen anuncios.
  (7) Ideas de orgullo e identidad (siete) y qué tipo de humor funciona fuera: en el análisis, como propuesta de
  Claude; nada metido en el gestor.

- **2026-12-22** · **Historia del martes, alterna: una semana el reel de la semana y la siguiente un anuncio subido
  como historia** (Lucia, ≈ 16:20 Bali: «Sí, martes alterno»; artefacto «Contenido orgánico de Diluu», versión
  1797928302-d886). Lucia propuso transformar un anuncio en historias con enlace o «deja un comentario», cada semana o
  cada dos. **Opinión de Claude, aceptada:** no como cuarto fijo (ya hay tres historias a la semana), sino dentro del
  hueco del martes. Cuentas de Claude: una historia tiene 147 vistas de media (3 dic); con el único precedente (801
  vistas → 1 prueba) son ≈ 0,7 pruebas al mes si fuera semanal y ≈ 0,4 quincenal: no mueve el objetivo de 50, pero
  cuesta casi cero porque los anuncios ya están en vertical y se suben tal cual. Sirve además para comparar si el
  anuncio convierte más que el reel de la semana en el mismo hueco. **En el gestor:** el fijo `historia-reel` lleva
  `alterna` (dos variantes que se turnan por semanas desde el 4 ene: 5 ene reel, 12 ene anuncio, 19 ene reel…); el
  hueco del calendario dice cuál toca y «+ Añadir» crea la pieza ya rellena (la del anuncio, con el distintivo «De
  anuncio» y el aviso de decir de qué anuncio sale, para los 21 días respecto a su reel). El id del fijo no cambia.
  **Elegido por Claude, sin confirmar:** que empiece por el reel de la semana; que lleve pegatina de enlace (la sube
  Daniela desde el móvil) y no «Escríbeme PRUEBA», que ya es el papel del jueves; que no se elija todavía qué anuncio
  va el 12 ene (con la regla de 21 días, de los 8 pasados a orgánico caben «Videollamada con los abuelos», cuyo
  reel es el 3 feb, y «4 etapas», reel el 5 feb, pero este sale en carrusel el 10 ene, dos días antes). Probado en local con la semilla; sin abrir la página en vivo. No hay ninguna historia de martes
  creada en la base. Lectura el 15 feb, con el resto de historias.

- **2026-12-22** · **«Enero a mitad de precio» se amplía hasta el 31 de diciembre** (Lucia, ≈ 00:30 Bali; antes cerraba
  el lunes 21). Pendiente para el 22 dic en el Plan 2027 (base del artefacto, `tareas/u-261221-e50-ampliacion`,
  colgado del lanzamiento `oferta-enero-50`; «Lucia» como responsable, puesto por Claude): informar a ventas y
  cambiar la landing. **Leído por Claude esa noche, sin cambiar nada:** (1) la landing (`/enero-50/`, `/enero-50-fr/`)
  se cierra sola el 22 dic: redirige a `/reserva/` desde las 00:00 del 22 en la hora de cada visitante y, para todos,
  desde las 12:00 UTC (20:00 Bali) (`build.py` de `~/workspaces/design-system/landings/enero-mitad-precio/`); para
  Asia y Oceanía ya está cerrada. (2) Sus textos dicen «antes del lunes 21 de diciembre» y «las clases hasta el 22 de
  diciembre son gratis»: desde el 23 no hay clases, así que la oferta ampliada es solo enero al 50 % empezando el
  4 ene. (3) El código `ENERO50` caduca en Stripe el 23 dic a las 23:59 UTC: llegar al 31 pide ampliarlo (Lucia, en
  Stripe). (4) La cortesía `enero-50=2027-01-03` no cambia. **Sin definir:** qué otros cambios lleva la landing, a
  qué públicos se comunica la ampliación (los emails y el WhatsApp del 16–21 dic decían «hasta el 21») y si la
  revisión de altas del 23 dic (`t-261223-e50-rev`) pasa al 2 ene. Sin dato todavía de cuántas familias ha traído la
  oferta desde el 19 dic (11 hasta ese día).
  **≈ 01:15 Bali (Lucia: «Sí, cámbiala»): landing regenerada en local, sin subir** (`app.js?v=3`; copia de lo que está
  en vivo en `landings/_backups/enero-50-antes-ampliacion-22dic/`). Cierra el 1 ene 2027 (hora del visitante, o las
  12:00 UTC), fechas al jueves 31 dic en los tres idiomas y en `?aud=ex`, fuera las clases de diciembre gratis (hero,
  paso 2, primera pregunta, letra pequeña y línea de tiempo; **textos de Claude, sin revisar**) y el formulario ya no
  dice «clases gratis hasta el 22 dic» desde el 22. Probado en local con fechas simuladas (22, 23 y 31 dic cargan;
  1 ene redirige; el horario enseña solo la semana del 4 ene); sin recorrer el pago. **Stripe, leído por el conector:
  el cupón `noBcKQtQ` caduca el 23 dic a las 23:59 UTC y no se puede alargar** (Stripe solo deja cambiar nombre y
  metadatos de un cupón, y un código no puede caducar después que su cupón): hacen falta cupón y código nuevos, con
  el mismo texto `ENERO50` desactivando antes el actual, que lleguen al 1 ene a las 12:00 UTC. La landing nueva
  funciona con el código actual hasta el 23 dic; después, sin código nuevo, el pago cae al respaldo por WhatsApp.
  **El código lleva 23 usos** (Stripe, 22 dic ≈ 00:45 Bali; sin cruzar con la base cuántos son familias nuevas).
  Mensaje nuevo para ventas, propuesto por Claude, en la sección 8 de docs/planes/oferta-enero-mitad-precio-2026-12.md.

- **2026-12-21** · **Tres pendientes de Lucia para el 22 dic, en el Plan 2027** (Lucia, por la noche, Bali; base del
  artefacto, colección `tareas`). Dos copias de regalo de *Aprendo a leer y escribir en español*
  (`u-261221-leer-regalo-yoandy` y `u-261221-leer-regalo-luca`, colgadas del lanzamiento `libro-leer-es`) y una
  conversación con una profe y madre española en Escocia que Lucia ve como posible fichaje para contenido de redes
  (`u-261221-alba-contenido`). **Puesto por Claude, sin confirmar:** que el libro es el de español (el único de lecto
  a la venta), «Lucia» como responsable y colgar los dos envíos del lanzamiento. Sin definir qué se le propone a la
  candidata (piezas al mes, pago o canje de plazas). Encaja con lo que faltaba en el análisis de competidores del
  20 dic («una madre fija») y con el dato del 3 dic (el 83 % de las vistas orgánicas, dos reels de madres en primera
  persona).

- **2026-12-21** · **Gestor «Contenido orgánico de Diluu»: distintivo «De anuncio»** (Lucia lo pide, ≈ 21:40 Bali: saber
  si un contenido salió de un anuncio; artefacto actualizado, versión 1797860294-1d66). El dato ya estaba en la base
  (campo `origen: 'anuncio'` en las 11 piezas que Claude pasó de anuncios el 20 dic: 8 reels en el calendario, el
  carrusel de prueba y las 2 colaboraciones descartadas), pero la página no lo enseñaba. Ahora: chip morado «De
  anuncio» en cada fila del calendario (también en la vista incrustada en el Plan 2027), etiqueta en la miniatura del
  Feed, filtro «Origen» en el calendario (todos, de anuncio, contenido nuevo), campo «Origen del contenido» en la
  ficha y, en Métricas, la marca en «Pieza a pieza» y una tabla «Por origen» (anuncio frente a contenido nuevo:
  piezas, mediana de vistas, pruebas). **Elegido por Claude, sin confirmar:** una pieza que reutiliza otra (`de`)
  hereda su origen; el fijo del carrusel del domingo crea la pieza ya marcada; las piezas publicadas de sep–nov y las
  de Daniela cuentan como contenido nuevo (nadie ha revisado si alguna de las suyas sale de un anuncio). Valores en
  `origenes` de dashboard/contenido-2027-data.js. Probado en local con la semilla; sin abrir la página en vivo.

- **2026-12-21** · **Growth unificado: la raíz es `Projects/CMO`, con `google/` dentro y `meta/` con su repo propio;
  Google Ads pasa a una rutina diaria en la nube** (Lucia, ≈ 21:20 Bali, sobre el inventario y las dos opciones de
  Claude del 20 dic; sustituye al plan del 13 oct de una carpeta `growth/` nueva; permiso para commits locales, sin
  push).
  (1) **Google Ads, dentro del repo:** `google/` trae el historial de `Lucia950/diluu-google-ads` (7 commits, hasta
  e39ddfe; commit de fusión 5630965) y lo que estaba sin subir en la carpeta antigua (revisiones del 7 y 14 dic y los
  dos CSV). `google/CLAUDE.md` nuevo, con las reglas y el estado de la cuenta al 14 dic (antes vivía en el encargo
  de la tarea semanal). La skill `commit` pasa a la raíz, adaptada a este repo.
  (2) **Una sola rutina de Google, diaria y en la nube** (Lucia: «quiero que esté en la rutina diaria y que llegado el
  día incluya el análisis semanal o el que toque […] en la nube igual que la de meta»; pausó ella las tres tareas
  locales `google-ads-revision-semanal`, `-quincenal` y `-mensual`). Skill `google-ads-diaria`: pasada corta cada día
  (gasto, pruebas, medición, historial de cambios), semanal los lunes, quincenal los días 1 y 15 y cierre el día 2; si
  un día no corrió, lo recupera al siguiente. Rutina creada y **apagada**: «Diluu — rutina diaria Google Ads (11:00
  Bali)», `trig_01R1AFFw2HC8MJG3hCdw8rEc`, mismo entorno que la de Meta, conectores Supermetrics y Stripe limitados a
  sus herramientas de lectura. **Puesto por Claude, sin confirmar:** las 11:00 Bali (Google tarda ≈ 3 h en cerrar el
  día de Londres) y que sea una rutina aparte de la de Meta (clonan repos distintos). **No puede encenderse hasta que
  `google/` esté en GitHub:** falta el OK de Lucia al push. **Lo que la nube no hace:** no lee producción, así que las
  conversiones offline de los lunes (hoja de Google) y el embudo hasta matrícula del cierre salen de los dos CSV del
  repo, que solo se regeneran en el Mac (`node google/exportar_conversiones_offline.cjs`); sin decidir quién lo lanza
  cada lunes (propuesta de Claude: un paso más del registro semanal, que ya corre en el Mac).
  (3) **Meta, repo propio dentro de la carpeta:** `meta/` es `Lucia950/diluu-meta-ads` clonado y fuera de este git
  (`.gitignore`); su rutina diaria en la nube y sus permisos no se tocan. **El diario no estaba parado** (corrige la
  entrada del 20 dic): lo escribe y lo sube cada día la rutina en la nube (hoy, 08:34 Bali; `informes/diario/
  2026-12-21.md`); la tarea local está apagada desde el 13 oct y la carpeta del Mac no se actualizaba desde el 7 dic.
  Lo que había sin subir en el Mac (16 ficheros, entre ellos **la regla de tres tramos del 10 dic**) está aplicado
  sobre lo último de GitHub, con cuatro choques resueltos conservando los dos lados (`contexto/cuenta-meta.md`,
  `informes/backlog-propuestas.md`, `memoria/MEMORY.md` y `memoria/whatsapp-anuncios-pagina-sin-vincular.md`), en un
  commit local de `meta/` (4ff22cb) **sin subir: la rutina de Meta sigue leyendo el `CLAUDE.md` anterior a la regla
  hasta que Lucia dé el OK a ese push.** El Slack del 14 dic del Mac era un borrador; se queda el de GitHub.
  (4) **Permisos, sin tocar:** `.claude/settings.json` sigue bloqueando `manage_campaign`, la escritura en Stripe y
  crear campañas y plantillas en Brevo. **Consecuencia nueva:** desde este repo Claude ya no puede aplicar en Google
  Ads los cambios que Lucia apruebe (en el proyecto antiguo los aplicaba con `manage_campaign`): los aplica ella en
  la interfaz, o quita ella esa regla, que entonces también dejaría de proteger la tarea semanal del CMO. Los
  permisos de lectura que tenía el proyecto de Google (`campaign_and_resource_get`, el script de conversiones) no
  están en la lista de este repo: una sesión en el Mac los pedirá la primera vez.
  (5) **Memoria:** la de Meta (97 notas) copiada tal cual a la ruta nueva de `meta/` y enlazada con una línea desde la
  del CMO; la de Google vive en `google/memoria/` (su contexto, puesto al día con las notas del 7 y 14 dic que solo
  estaban en el Mac); «de tú, nunca vosotros» pasa al perfil de Lucia. Solo había un `decisiones.md`, este.
  (6) **Sin hacer:** push de este repo y del de Meta; las carpetas `Projects/FACEBOOK ADS` y `Projects/GOOGLE ADS`
  quedan intactas como copia (los ≈ 500 MB de vídeos de Meta siguen en la antigua) hasta que Lucia diga que se
  archivan. Aparte: el aviso diario por Slack de las novedades de Bárbara (`trig_01VNb5bPhpwTNRqbWxU4X1UK`, 9 nov) ya
  no está entre las rutinas en la nube; sin mirar desde cuándo ni por qué.
  (7) **Probado el 21 dic, ≈ 21:45 Bali:** la rutina de Google lanzada a mano desde la ruta nueva (pasada diaria y
  semanal del lunes) lee `google/CLAUDE.md` y escribe `google/informes/diario/2026-12-21.md` y
  `google/informes/2026-12-21-revision-semanal.md`; regeneró los CSV desde producción y subió 90 filas a la hoja de
  conversiones offline. De la prueba salieron 14 correcciones a la skill, aplicadas; el script escribe ahora además
  `google/pruebas_google_por_dia.csv` (recuentos por día y campaña) y `google/embudo_generado.json`. **Dato de la
  cuenta:** 0 pruebas de Google del 14 al 20 dic con £101,52 y 71 clics, también 0 en producción (la semana anterior,
  4–5); Marca, 30 clics y 0 pruebas; sin comprobar si el recorrido del anuncio de marca hasta el pago funciona.
  Pendiente de Lucia, como muy tarde el 22 dic: pausa navideña de las tres genéricas (23 dic–1 ene). La de Meta no
  se relanzó (escribe en la cuenta y ya había corrido): comprobada por su ejecución de hoy.
  (8) **Subido y encendido** (Lucia, ≈ 21:50 Bali: «Sube los dos»): `diluu-cmo` en 4af0c59 y `diluu-meta-ads` en
  4ff22cb, así que la rutina de Meta lee la regla de tres tramos desde el 22 dic. El commit de fusión de Google
  (5630965) ya lo había subido otra sesión con su propio push. Rutina de Google en la nube encendida y lanzada a mano
  a las 21:52 Bali: clonó el repo, leyó `google/CLAUDE.md` y la skill, vio que el diario de hoy ya existía, contrastó
  las cifras con Supermetrics (coinciden al céntimo), añadió su nota al diario y subió a `main` (947c8e1) en 40
  segundos; mandó además un aviso al móvil de Lucia. **Sin probar en la nube todavía:** el historial de cambios
  (`campaign_and_resource_get`) y el contraste con Stripe, que esa ejecución no usó; la primera pasada completa es la
  del 22 dic a las 11:00 Bali.
  (9) **Respuestas de Lucia a lo pendiente (≈ 22:05 Bali).** **Pausa navideña de las tres genéricas de Google, OK**
  («aplícalo tú o que lo haga la rutina por Supermetrics»): Claude la programó en la interfaz de Google Ads desde el
  Chrome de Lucia con dos reglas automáticas de una sola ejecución (Tools › Bulk actions › Rules), sobre keywords EN,
  Francés - idioma Inglés y Francés - keywords FR: pausar el 23 dic entre las 00:00 y la 01:00, hora de Londres
  (08:00–09:00 Bali), y reactivar el 2 ene 2027 a la misma hora; Marca sigue. **Elegido por Claude:** hacerlo en la
  interfaz y no dar escritura a la rutina en la nube (`manage_campaign` sigue bloqueado y la rutina, en solo lectura);
  las reglas avisan por email a Lucia si cambian algo o fallan. Sin comprobar hasta el 23 dic que la regla se ejecuta.
  Desde hoy, un cambio de Google Ads que Lucia pide aplicar en la conversación lo hace Claude en la interfaz (CLAUDE.md
  y `google/CLAUDE.md`, al día). **Anuncio de marca:** pendiente `tareas/u-261221-google-marca-pago` del Plan 2027 para
  el 22 dic (Lucia). **CSV de conversiones:** los regenera y los sube cada lunes el registro semanal (paso 2 bis-0 de la
  skill, lo primero de la rutina; también vuelca la hoja de conversiones offline). **Consecuencia sin resolver:** la
  rutina de Google corría a las 11:00 Bali y el registro semanal a las ≈ 14:45, así que la revisión semanal del lunes
  leería los CSV de la semana anterior. **Resuelto (Lucia, ≈ 22:30 Bali: «Pásala a 15:30»):** la rutina de Google corre
  desde el 22 dic a las 15:30 Bali (`CRON_TZ=Asia/Makassar 30 15 * * *`; nombre y encargo, al día); el informe diario
  llega por la tarde. Commit 69d65ff subido a GitHub con el OK de Lucia («Súbelo»).
  **Tareas locales de Google y carpetas antiguas:** se esperan unos días; pendiente `tareas/u-261221-growth-archivar`
  (28 dic, fecha de Claude).

- **2026-12-21** · ***Aprendo a leer y escribir en español*, A+: fichas leídas el 21 dic; Canadá en francés enseña la
  copia de Amazon e India no hace falta** (Lucia retoma el tema, ≈ 17:10 Bali; el 20 dic no le funcionó la verificación
  por SMS de Amazon.es). Fichas públicas por curl, ≈ 17:10 Bali: **con el texto propio**, Amazon.com, Reino Unido,
  Australia, Canadá en inglés y Amazon.de en alemán. **Canadá en francés enseña la copia traducida por Amazon desde el
  inglés** («1. Trace», «De Diluu»), no el texto propio que KDP daba por aprobado el 20 dic: falta mirar en KDP si sigue
  en «Publishing» y, si no, reenviarlo como en Reino Unido. Amazon.de en inglés sigue con la copia traducida desde el
  español; España, con la copia («1. Rastro»); Francia e Italia, con la de Amazon. **Amazon.in devuelve «Page Not
  Found» para el libro**: no está a la venta en India (tampoco figura entre las tiendas donde se vende), así que
  **propuesta de Claude, sin decidir: quitar India de la lista**. Chrome: kdp.amazon.ca vuelve a pedir iniciar sesión
  y la pestaña del grupo de Claude se quedó bloqueada antes de abrir España y Francia: **nada hecho hoy en KDP**.
  Siguen pendientes: España (apagar copia y reenviar), Francia (montar), Canadá en francés (reenviar) e Italia (Claude
  no puede abrir kdp.amazon.it; sin decidir).
  **≈ 21:00–21:10 Bali:** Lucia inicia sesión en Canadá. En KDP el francés propio seguía «Approved» con el libro en
  «Publishing» desde el 20 dic; el contenido en inglés tiene una copia de Amazon al francés de Canadá, «Approved» y con
  el libro asignado, que es la que enseña la ficha. **Claude reenvió el francés propio sin cambios ≈ 21:08 Bali**; sin
  comprobar todavía si sustituye a la copia. España y Francia, abiertas en la verificación en dos pasos.
  **22 dic, ≈ 16:40 Bali (curl):** Canadá en francés ya enseña el texto propio («1. Tracer», «À propos de Diluu»):
  el reenvío funcionó. España y Francia siguen con la copia y a la espera de la sesión de Lucia en Amazon.es y
  amazon.fr; la portada de la ficha sigue siendo la antigua.
  **23 dic, ≈ 00:05 Bali:** Lucia pasa la verificación de Amazon.es. La copia automática del gestor de España ya
  estaba apagada; el contenido propio seguía «Approved» sin llegar a «Published» (como en Canadá) y **Claude lo reenvió
  sin cambios ≈ 00:07 Bali**. A las ≈ 00:10 la ficha seguía con la copia («1. Rastro»): falta releerla. Francia, sin
  montar: kdp.amazon.fr vuelve a quedar en el inicio de sesión en la pestaña de Claude.
  **≈ 00:20 Bali:** la ficha de Amazon.es ya enseña el texto propio («Tres pasos con cada letra», «1. Repasar»).
  **Lucia no puede iniciar sesión en amazon.fr: queda solo Francia y el pendiente `t-261220-leer-aplus` pasa al
  26 dic** (Lucia: «dentro de 3 días»; contado por Claude desde el 23 dic de Bali), con la nota en el propio
  pendiente. Italia sigue sin decidir.
  **24 dic, ≈ 16:40 Bali (curl, 12 fichas):** con texto propio, Amazon.com en inglés, Reino Unido, España, Canadá
  (inglés y francés), Australia y Alemania en alemán; con la copia de Amazon, Francia, Italia, Países Bajos,
  Amazon.com en español y Alemania en inglés.
  **26 dic, ≈ 14:00 Bali: Francia sigue sin montar.** Lucia pide terminarlo; `kdp.amazon.fr/aplus/content-manager`
  vuelve a redirigir al inicio de sesión de amazon.fr (el 24 dic, igual), página que Claude tiene bloqueada, y la
  pestaña del grupo de Claude se queda inutilizada hasta que Lucia la cierra (tampoco deja abrir otra tienda para
  probar otra vía). La ficha de Amazon.fr sigue con la copia («1. Trace», «De Diluu») y la de Italia, también
  («1. Traccia»). Sin cambiar la fecha del pendiente `t-261220-leer-aplus`.

- **2026-12-20** · **Competidores en redes: análisis hecho, propuestas de Claude sin aprobar** (Lucia lo pide, por la
  noche, Bali; docs/analisis/competidores-redes-organico-2026-12-20.md; cubre la mitad del pendiente `t-261223-organico-reunion`,
  que sigue sin marcar). 44 cuentas de Instagram leídas desde Chrome (Supermetrics no da datos públicos de Instagram con
  la licencia Growth), 9 perfiles de TikTok y la biblioteca de anuncios de 5 páginas. **Solo una cuenta que vende clases
  de español a niños bilingües tiene alcance orgánico: @bilinguitos** (52,4 mil seguidores, mediana de 13.300 vistas por
  reel en 12 meses, 44 reels, 0 anuncios); la segunda somos nosotros (17,3 mil; mediana 1.837 con anuncios). TruFluency
  Kids (≥ 97 reels, mediana 310 en 90 días) y Kids' Club (sin reels desde oct 2024) venden con anuncios (≈ 20 activos
  cada una). Nadie del nicho hace funcionar TikTok. Lo que más se ve: «por qué entiende pero no habla» (127–336 mil) y
  orgullo e identidad, «el español es un superpoder» (586 mil y 249 mil, el mismo guion repetido). Única mecánica con
  señal de captación: regalo por comentario (584 comentarios en «comenta DEMO»). **Lo que falta en nuestras 38 piezas
  de 2027:** regalo por comentario que no sea la prueba de pago, orgullo e identidad (0 piezas), clase real (0), repetir
  los reels que ganaron, reels fijados y una madre fija; y sobra vocabulario (9 piezas, 7 de las 8 publicaciones del 14 feb al 3 mar, corregido el 22 dic;
  es lo que peor rinde entre quienes venden clases). Cuatro pruebas propuestas a £0, lectura el 15 feb. Sin leer:
  páginas de Facebook y conversión real de ninguna cuenta (nadie la publica).

- **2026-12-20** · **Página de Facebook «Diluu Português», creada** (Lucia, ≈ 18:45 Bali: «Sí, créala»; hecho por Claude
  desde el Chrome de Lucia). `facebook.com/profile.php?id=61597931756165`, categoría «Language school» (la de español;
  la de francés es «Education website»), tipo «Business». Puesto: foto de perfil (el logotipo del favicon de las
  landings, a sangre), bio en portugués sacada de `diluu.com/trial-pt/` («Aulas de português online, ao vivo, para
  crianças de 4 a 12 anos que crescem em outro idioma. Professores nativos e grupos pequenos. Agende uma aula
  experimental!»; **sin revisar por nadie que hable portugués**) y enlace a `diluu.com/trial-pt/`. Con el nombre queda
  confirmado «Diluu Português». **La dueña es el perfil de Facebook «Laura Fernandez»**, que es la sesión abierta en
  el Chrome de Lucia y el que administra «Diluu español», «Diluu Français» y «Diluu». Saltado a propósito: conectar
  WhatsApp, invitar amistades y emails de marketing de Meta. **Sin hacer:** portada, nombre de usuario (@), teléfono y
  email de contacto e Instagram de portugués. **Comprobado a las ≈ 19:05 Bali (Lucia confirmó la llave de acceso): la
  página no está en el portfolio de negocio «Diluu» (id 2309726222645065)**, que tiene tres páginas: «Diluu español»
  (propia), «HeySpanish» (desactivada) y «Diluu Français» (la posee otro portfolio, `diluu.francais`; aquí, acceso
  parcial de 1 persona). **Añadida al portfolio por Claude a las ≈ 19:10 Bali** (Lucia: «Sí, añádela» y «Sí, márcala y
  añade»): Ajustes › Páginas › Add › «Add an existing Facebook Page»; Lucia aprobó marcar la casilla de las condiciones
  comerciales de Meta y las políticas de páginas en nombre del portfolio. Comprobado después: «Diluu Português», id de
  activo `1567439233116447`, «Owned by: Diluu», 1 persona con acceso total («Lucia Marin (You)», que es la sesión del
  perfil «Laura Fernandez»). **Sin asignar a nadie más**: ni a `platform-backend` ni a Daniela, que sí están en «Diluu
  español». Sin comprobar que la página salga al crear un anuncio en las cuentas act_2456974117647730 y
  act_911299640142242. Pendiente `tareas/u-261219-pt-facebook` del artefacto «Plan 2027 de Diluu», marcado.

- **2026-12-20** · **Las tres cuentas de español ya pasan la validación para publicar; historias en tres días con tres
  papeles, métricas leídas por Claude y primer carrusel de prueba** (Lucia, ≈ 20:45 Bali; artefacto «Contenido orgánico
  de Diluu», versión 1797763077-531b).
  (1) **Supermetrics: Instagram (`diluu.espanol`, id 17841414941035664), la página de Facebook «Diluu español»
  (703735490069252, conectada con el usuario de Laura) y TikTok (`diluu.espanol`) validan un reel programado sin
  publicarlo**: licencia, permiso de publicación y vídeo, correctos (vídeo de prueba: «4 etapas», 101 MB, 35 s; el
  `.mov` del 5 ene también pasa en Instagram). **Queda un paso:** la escritura está apagada en las tres cuentas, así que
  la primera publicación devuelve un enlace de aprobación que la enciende (o se enciende antes en
  hub.supermetrics.com/write-settings). **Nada publicado ni programado.** Leído de paso: los seguidores de Instagram
  están más conectados de 19:00 a 21:00, hora de Londres (≈ 7.200 a las 20:00, media de 30 días), y la lectura de
  publicaciones funciona (3 reels de septiembre con «Comenta PRUEBA»: 835–1.032 vistas).
  (2) **Historias** (Lucia: alternar «escríbeme» y enlace para clicar; pregunta cómo se reparten las tres).
  **Propuesta de Claude, montada en el gestor y confirmada por Lucia (≈ 21:00 Bali: «Vale el reparto»):** tres días
  distintos, tres papeles. Martes: el reel de
  la semana compartido con pegatina de enlace (lo sube Daniela desde el móvil). Jueves: testimonio de una familia con
  «Escríbeme PRUEBA» escrito en la imagen (se puede programar). Sábado: una encuesta o pregunta, sin vender (desde el
  móvil). Motivos: una historia dura 24 horas, así que tres días son tres días arriba en vez de uno; **Supermetrics no
  deja poner pegatinas (enlace, encuesta) al programar una historia**, solo imagen o vídeo. Sin dato propio de qué
  convierte más, enlace o mensaje: los dos llevan utm distinto (`ig` y `manychat`) y se compara el 15 feb. Cuentas de
  Claude: con 147 vistas por historia son ≈ 1.900 vistas al mes; a la tasa del único precedente (801 vistas → 1 prueba)
  serían 2–3 pruebas al mes. Las historias no llevan a 50: sirven para convertir a quien ya sigue la cuenta.
  Llamada nueva «Escríbeme una palabra por mensaje» (`cta: dm`); el pendiente de ManyChat (4 ene) incluye ahora que
  salte por mensaje directo y al contestar una historia. La ficha admite varios enlaces de Drive, uno por línea
  (carrusel de 2 a 10, historias seguidas hasta 10) y `scripts/contenido-media.py` los comprueba todos.
  (3) **Métricas fuera de la ficha** (Lucia): quitado «Cuando esté publicada»; nadie apunta nada a mano. Claude lee cada
  lunes las métricas de Instagram con Supermetrics y las escribe en la pieza (paso 2 ter (f) de registro-semanal); la
  pestaña «Qué convierte» pasa a llamarse «Métricas».
  (4) **Carrusel de prueba, hecho por Claude:** «Un idioma no se pierde de golpe, se pierde en 4 etapas», 7
  diapositivas de 1080 × 1350 con fotogramas del anuncio recortados por encima de los subtítulos
  (`scripts/contenido-carrusel.py`; guion en `scripts/carruseles/270110-4-etapas.json`; imágenes en
  `data/contenido-carruseles/270110-carrusel-4-etapas`, fuera de git). Pieza `270110-carrusel-4-etapas` creada como
  idea para el domingo 10 ene. **Por revisar por Lucia**: textos, colores (naranja y magenta un punto más oscuros que
  los de marca) y pie de publicación, todos de Claude. Sin subir a Drive. Las imágenes de familias del anuncio están
  hechas con IA.
  (5) **Cada carrusel dice de qué anuncio sale** (Lucia: que pase tiempo suficiente entre el vídeo y el mismo
  contenido en carrusel): campo `de` de la pieza; el calendario avisa si hay menos de **21 días** entre los dos (cifra
  de Claude, sin dato propio; `reutilizar.dias`). El de prueba sale 26 días antes que su reel (5 feb).
  (6) **Al plan** (base del artefacto «Plan 2027 de Diluu»): `tareas/u-261220-linktree`, mejorar el Linktree de Diluu
  español (Lucia; 4 ene y «Lucia y Claude», de Claude), y `tareas/u-261220-yt-miniaturas`, cambiar las miniaturas de
  YouTube con el nombre de HeySpanish (31 ene, de Claude; Lucia preguntó si estaba en el plan: los títulos sí, 15 y
  31 ene; las miniaturas no estaban). Sin contar cuántas miniaturas son.
  (7) **Perfiles, al plan** (Lucia, ≈ 21:10 Bali): `tareas/u-261220-perfiles`, revisar los perfiles de Instagram,
  Facebook y TikTok para dejarlos lo más optimizados posible (4 ene y «Lucia, Daniela y Claude», de Claude; entendido
  como los de español). Sin mirar todavía ninguno.

- **2026-12-20** · **Plan Growth de Supermetrics contratado; faltan los permisos de publicación de cada cuenta. Carrusel
  y tres historias con enlace, fijos de cada semana** (Lucia, ≈ 19:10 Bali; artefacto «Contenido orgánico de Diluu»,
  versión 1797761338-dd93).
  (1) **Lucia contrata Growth con 7 fuentes** (licencia 2312894, 2 usuarios, vence el 20 ene 2027). La validación sin
  publicar ya no falla por licencia: falla por permisos (`SCOPE_UPGRADE_REQUIRED` en la página de Facebook «Diluu
  español»). Estado leído: Facebook Insights conectado sin permiso de publicación; Instagram Insights y TikTok Organic,
  sin conectar; TikTok Ads sigue apareciendo conectado. Claude dejó abiertas en el Chrome de Lucia las tres pantallas
  (Instagram, TikTok y reconexión de Facebook; los enlaces valen 24 h): autorizar es de Lucia. Después hay que activar
  la escritura en hub.supermetrics.com/write-settings. **Nada publicado; sin validar todavía ningún vídeo.**
  (2) **«3 ideas para practicar español en casa» (5 ene) estaba bien: el error era de la comprobación de Claude.** Drive
  sirve los `.mov` como `application/octet-stream` y el script solo aceptaba `video/*`. Corregido
  (`scripts/contenido-media.py`: saca el tipo del nombre del fichero): 112 MB, 73 s, correcto. Quedan dos con error de
  verdad: «Si le hablas en español…» (6 ene, 469 MB) y «Top 5 canciones» (16 ene, 306 MB).
  (3) **La comprobación de enlaces de Drive, cada lunes** (Lucia): va en el paso 2 ter (e) de registro-semanal, que
  corre la tarea `cmo-semana-diluu-2` (activa; próxima ejecución, lunes 21 dic ≈ 14:43 Bali).
  (4) **Fijos nuevos de cada semana en el gestor, desde el 5 ene** (Lucia: «añade esto al plan», sobre la propuesta de
  Claude): **tres historias con enlace a la clase de prueba** (la del testimonio cuenta como una) y **un carrusel
  sacado de un anuncio ya rodado**, con «Comenta PRUEBA». Salen como hueco en el calendario la semana en que faltan.
  Puesto por Claude: que el carrusel lleve «Comenta PRUEBA» y la revisión el 15 feb. Nadie ha hecho todavía el primer
  carrusel; no hay ninguno medido.

- **2026-12-20** · **Publicar en redes: Supermetrics vale con cualquier plan que incluya la fuente; enlaces de Drive
  comprobados, vista «Feed» y colaboraciones ya publicadas, fuera** (Lucia, ≈ 18:45 Bali; artefacto «Contenido orgánico de
  Diluu», versión 1797760371-abcb).
  (1) **Qué hace falta para que Claude publique** (guía de Supermetrics, 20 dic): cualquier plan sirve si la suscripción
  incluye la fuente (Instagram Insights, Facebook Insights, TikTok Organic); se cambia una fuente por otra (una cada 30
  días, pide estar en la última versión del paquete y pierde la fuente antigua) o se añade aparte. Programa en sus
  servidores hasta 75 días antes, 50 publicaciones por aprobación; no depende de Chrome ni de este ordenador. Además:
  conectar cada cuenta con permiso de publicación, activar la escritura en hub.supermetrics.com/write-settings y la
  aprobación de Lucia por tanda. **Growth** (captura de Lucia: $177 al mes facturado anual, 7 fuentes) cubriría
  Facebook Ads, Google Ads, GA4, Search Console, Instagram, Facebook y TikTok orgánico, sin TikTok Ads; hoy paga $147,6
  al mes (≈ +$353 al año y compromiso anual). **Propuesta de Claude, sin decidir:** antes de subir de plan, cambiar
  TikTok Ads por Instagram en el plan actual (el test de TikTok Ads cerró el 29 nov con £238 y 0 pruebas; todas las
  pruebas orgánicas vienen de Instagram) y validar una publicación. Sin mirar: precio de añadir una fuente suelta y si
  el plan actual está en la última versión. Otros conectores que programan sin Chrome (registro de conectores): Buffer
  y Metricool; sin mirar precio ni probar.
  (2) **Enlaces de Drive comprobados** (`scripts/contenido-media.py`, nuevo; límites de Meta para Reels por API, leídos
  hoy: MP4 o MOV, de 3 s a 15 min, 300 MB). La ficha avisa al escribir si el enlace es de una carpeta o no es de un
  fichero y no deja guardarlo; que el fichero se abra y su peso los comprueba Claude cada lunes (paso 2 ter (e) de
  registro-semanal) o cuando Lucia lo pida, porque la página no puede leer Drive por sí sola. Resultado de hoy, 24
  piezas con enlace: 21 bien y **3 con error**: «3 ideas para practicar español en casa» (5 ene, el fichero no está
  compartido), «Si le hablas en español…» (6 ene, 469 MB) y «Top 5 canciones» (16 ene, 306 MB y 101 s). Los enlaces
  que Daniela tenía en «Enlace de la publicación» (16 piezas) han pasado al campo del vídeo. Sin probar: que
  Supermetrics acepte el enlace directo (no hay licencia para validarlo).
  (3) **Vista «Feed»** (Lucia la pide): la cuadrícula del perfil con las 36 piezas sin publicar, lo último arriba, con
  un fotograma del primer segundo como portada (23 con imagen). La portada real se elige al publicar.
  (4) **Las colaboraciones que la creadora ya publicó etiquetando a Diluu no se vuelven a subir** (Lucia). Descartadas
  «Las primeras clases de Luca» y «Mis hijas y el alemañol»; quedan 8 anuncios reutilizados. Claude no comprobó si la
  de Luca se publicó así. La regla está en la guía del gestor y en el mensaje para el Claude de Daniela.
  (5) **ManyChat, al plan** (Lucia): pendiente `tareas/u-261220-manychat` del artefacto «Plan 2027 de Diluu», 4 ene
  (fecha y «Lucia y Daniela», de Claude): comprobar que «Comenta PRUEBA» responde con el enlace medido antes del reel
  del 6 ene. Claude no pudo mirarlo: ManyChat pide iniciar sesión.
  (6) **utm de la bio, sin arreglar:** Linktree (`linktr.ee/heyspanish`) pide iniciar sesión. Leído hoy: el primer
  enlace sigue siendo `https://diluu.com/trial-sp/` sin utm. Cambio preparado:
  `https://diluu.com/trial-sp/?utm_source=linktree&utm_medium=social&utm_campaign=es&utm_content=link_in_bio`
  (`linktree` ya lo reconocen `scripts/canales-datos.cjs` y `stripe-redes.sql`). El Linktree arrastra además enlaces
  de HeySpanish (Instagram `heyspanish`, dos bit.ly).
  (7) **Formatos, opinión de Claude sin aprobar:** el calendario tiene 32 reels, 1 carrusel y 1 tanda de historias. Los
  reels siguen siendo la base (único formato que llega a quien no sigue la cuenta: 800–2.800 vistas frente a 147 de una
  historia); añadir un carrusel a la semana sacado de un anuncio ya rodado y tres historias a la semana con enlace
  (son el único formato con enlace que se pulsa). Sin dato propio de carruseles: no hay ninguno medido.

- **2026-12-20** · ***Aprendo a leer y escribir en español*: A+ en alemán y en francés de Canadá, aprobados; España,
  Francia e India, abiertas en Chrome para que Lucia inicie sesión** (Lucia, ≈ 17:30 Bali: «envíalos tú»; artefacto
  «Plan 2027 de Diluu», versión 1797759542-c25b).
  (1) **Alemán** (kdp.amazon.de, id `2ecd8b26-d317-4491-a75f-3af0de9ee351`): Claude revisó la vista previa y lo envió
  ≈ 17:34 Bali; a las ≈ 17:38 KDP lo da por «Approved». Texto de Claude, sin revisar por nadie que hable alemán.
  (2) **Francés de Canadá** (id `22f92794-acd7-4145-9652-762c252845b4`): al entrar Claude (≈ 17:36) ya estaba enviado
  el 20 dic y «Approved», con el libro en «Publishing». **Claude no lo envió y no sabe quién lo hizo.** El inglés de
  Canadá sigue «Approved» y con el libro en «Published»: el aviso «Override existing content» no lo ha quitado en KDP.
  (3) **Fichas públicas por curl, ≈ 17:36:** Reino Unido y Australia enseñan el texto propio (Australia no enseñaba
  nada a las ≈ 15:15); España sigue con la copia («1. Rastro»); Canadá (inglés y francés) y Amazon.de en alemán, sin
  ningún texto nuestro todavía.
  (4) **Abiertas en el Chrome de Lucia (≈ 17:37):** Amazon.es (verificación en dos pasos), amazon.fr y amazon.in
  (inicio de sesión). **kdp.amazon.it no se deja abrir desde Claude in Chrome** («Cannot access this page», antes de la
  pantalla de inicio de sesión): el italiano lo tendría que montar Lucia, o se deja la copia de Amazon. Sin decidir.

- **2026-12-20** · **Gestor de contenido solo para las redes de español, diez anuncios pasados a orgánico y publicar
  desde la herramienta, parado por la licencia de Supermetrics** (Lucia, ≈ 17:35 Bali; artefacto «Contenido
  orgánico de Diluu», versión 1797758999-6308).
  (1) **La herramienta es solo para las redes de español** (Lucia). Quitado el desplegable «Cuenta» y la cuenta de la
  ficha; «Quién la hace» ofrece solo a Daniela y Laura (fuera Marta, Morgane, Lucia y Evelyn). **Hecho por Claude, sin
  pedirlo Lucia:** quitadas las campañas de portugués, del libro de francés y de la Francofonía (ninguna pieza las
  usaba) y retocados los textos de dos pilares.
  (2) **Cada pieza lleva dos campos nuevos, «Vídeo o imagen final (enlace de Drive)» y «Texto de la publicación»**
  (`media` y `texto`). El enlace de Drive que Daniela apuntaba en «Enlace de la publicación» aparece ya en el campo nuevo.
  (3) **La carpeta de Drive del orgánico sirve** (corrige el «no valen tal cual» de la entrada de abajo: aquel fichero
  no estaba compartido). Compartido como «cualquier persona con el enlace», el id del fichero se convierte en
  `https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t`, que devuelve el vídeo (probado
  con 2 de la carpeta y 5 del tracker). La carpeta solo tiene mayo–junio, julio y agosto (11 vídeos en agosto).
  (4) **Publicar desde la herramienta no se puede hoy: la licencia de Supermetrics no lo incluye** (corrige el «hoy,
  solo en Facebook» de la entrada de abajo). Plan «Supermetrics Starter», 5 fuentes de 5 (Facebook Ads, Google Ads,
  GA4, Search Console y TikTok Ads), $147,6 al mes, renueva el 16 ene 2027. La validación sin publicar devuelve
  `LICENSE_DATA_SOURCE_NOT_AVAILABLE` para la página de Facebook, Instagram y TikTok orgánico. Conectar las cuentas no
  lo arregla: hay que cambiar una fuente por otra o subir de plan (precio sin mirar). Pestañas de conexión de Instagram
  y TikTok y la de la suscripción, abiertas en el Chrome de Lucia; Claude no ha autorizado ni cambiado nada. **Nada
  publicado.** Sin probar: publicar por Meta Business Suite desde Chrome y el peso máximo que admite cada red (los
  anuncios pesan 97–448 MB).
  (5) **Diez anuncios pasados al calendario orgánico** (Lucia: los que ya no se usan, no los que no se enseñaron lo
  suficiente). Criterio de Claude: español, vídeo, sin impresiones en Meta del 7 al 20 dic (Supermetrics, dos cuentas),
  ≥ £100 gastadas, sin promoción caducada y fuera del banquillo y de la cola. 6 ene «Si le hablas en español y te
  responde…» (Reel 1 Daniela: £2.923, 70 reservas, thumbstop 14,6 %), 8 ene Testimonio Karem (£1.035), 13 ene
  «Hablarle todos los días no es suficiente» (£1.104), 15 ene «50 países, 2.000 familias» (£410), 27 ene «¡No estás
  fallando!» (£200), 29 ene Testimonio Cindy (£315), 3 feb «Videollamada con los abuelos» (£198), 5 feb «4 etapas» en
  30 s (£166) y, como idea porque piden permiso de la creadora, 10 feb «Las primeras clases de Luca» (£322) y 16 feb
  «Mis hijas y el alemañol» (£304). Todas con «Comenta PRUEBA» y enlace medido; el texto es el del anuncio, por revisar.
  Fuera: los 22 anuncios con impresiones, banquillo y cola, promociones de Black Friday y **las 14 «cerradas sin leer»
  del 10 dic** (Tutoría Sara V1, thumbstop 13,1 %; Andy Vídeo 2, 12,8 %…), que Claude no ha metido por la regla de
  Lucia: **sin decidir**. El calendario pasa de 29 a 39 piezas de 2027 (≈ 3,4 → ≈ 4,6 por semana hasta el 3 mar).
  (6) **Reutilizar formatos: probado a medias.** Claude sacó cinco fotogramas del anuncio «4 etapas» leyéndolo desde
  Drive con ffmpeg (1440 × 2560, 35 s). Los vídeos llevan subtítulos palabra a palabra incrustados, así que un
  fotograma no vale tal cual como diapositiva: el carrusel se monta en Canva con el texto del tracker. Sin transcripción
  automática en este ordenador. Ningún carrusel hecho.
  (7) **Plan orgánico, propuestas de Claude sin aprobar.** De las 29 piezas de 2027 que había, solo 4 pedían «comenta
  una palabra» y una de ellas lleva a Amazon; 14 piden comentar o compartir sin enlace y 10 mandan a la bio. Precedentes
  (muestra de 1): «Comenta PRUEBA» del 8 sep, 801 vistas → 10 sesiones → 1 prueba; la bio, ≈ 15 pruebas con ≈ 29 mil
  vistas al mes. Propuestas: «Comenta PRUEBA» en todos los reels de problema, testimonio y preguntas; 5 reels a la
  semana desde el 5 ene con los anuncios ya rodados; dos colaboraciones al mes con madres en primera persona (el 83 %
  de las vistas del trimestre fueron dos reels así); arreglar el utm de la bio; punto de control el 15 feb. Sin dato:
  si la respuesta automática por comentario sigue montada.

- **2026-12-20** · **Ofertas de 2027 decididas, objetivo del orgánico en una cifra y Google Ads, SEO y web con portugués
  apuntados en el plan** (Lucia, ≈ 15:30 Bali; artefactos «Plan 2027 de Diluu», versión 1797752022-6bbc, y «Contenido
  orgánico de Diluu», versión 1797752024-1929).
  (1) **Ofertas** (pestaña nueva «Ofertas» del plan: las de 2027 con su estado y las siete ya probadas con su
  resultado; `ofertas` de plan-2027-data.js). **Aprobadas por Lucia:** curso directo sin prueba con dos semanas gratis
  en tráfico frío de Meta (16 feb–29 mar, tope £4.000, éxito: la familia que paga el segundo mes cuesta ≤ £100);
  «un mes gratis por cada familia que traigas», a prueba (abril y mayo, fechas de Claude); repetir «Diciembre gratis»
  en Black Friday; y **en cuanto acabe Black Friday, «Enero al 50 %» manteniendo «Diciembre gratis»** (Lucia; desde el
  30 nov hasta la pausa). **Descartada:** «las dos primeras semanas son gratis» tras la prueba («no me convence»).
  Sin contestar: prueba a 9 $ descontable, «paga 3 y el cuarto gratis», primer mes del hermano y «Agosto gratis».
  Aviso de Claude sobre «Enero al 50 %» con «Diciembre gratis»: ≈ £60 por familia si entra a primeros de diciembre
  (2026: ≈ £43), sin decidir a qué público va; en anuncios en frío el 50 % daba 2,6:1 con el CAC de noviembre.
  (2) **Idea de Lucia para verano: intensivo de 5 clases a la semana y, si asiste a todas, se le devuelve la mitad**
  (como Lingoda). Se decide el 15 mar con la oferta de verano. Datos (base de producción, `v3-student-attendances`):
  del 6 jul al 2 ago de 2026 se asistió al 56 % de las clases (6.313 de 11.315) y del 5 oct al 1 nov al 74 %; sin
  incentivo, asiste a todo en cuatro semanas el 5–8 % de los alumnos con 3 o más clases a la semana (4 de 72 en julio,
  4 de 49 en octubre) y el 11–20 % de los que tienen dos. Cuentas de Claude (estimación): 20 clases a ≈ 10 € son
  ≈ £171; quien no completa deja ≈ £94 de contribución y quien completa, ≈ £9; con la mitad de los alumnos
  completando, ≈ £51 por alumno en el mes frente a ≈ £34 de una familia normal. Propuesta de Claude, sin decidir:
  devolverlo en clases de septiembre en vez de en dinero. Sin dato: cuántos completarían con el incentivo, si hay
  profes y grupos diarios en julio y las reglas exactas de Lingoda.
  (3) **Orgánico: el objetivo pasa a ser una cifra, 50 pruebas pagadas al mes desde redes, sumando Instagram,
  Facebook y TikTok** (Lucia: el anterior estaba «muy enrevesado»). Sustituye a la rampa del 16 dic (645 pruebas y 258
  familias, con metas de piezas y colaboraciones). Familias y piezas publicadas siguen como dato, sin objetivo. Hoy
  son 14–15 al mes. **Filtro «Quién la hace»** arriba en el calendario del gestor, para que Laura vea sus piezas:
  tiene cinco (cuatro ya puestas en la herramienta; Claude le pasó «¿Cómo le ayudo en casa a leer en español?», 28 ene,
  que estaba a nombre de Daniela). El reel del lanzamiento es «El libro por dentro, con la voz de una profe» (19 ene).
  (4) **Publicar en redes desde la herramienta: hoy, solo en Facebook.** En Supermetrics están conectadas la página
  de Facebook y la ficha de Google; Instagram y TikTok orgánico, no (los conecta Lucia). Los enlaces de Drive de las
  piezas no sirven tal cual: el de prueba devuelve una página, no el vídeo. Cada tanda pide la aprobación de Lucia y
  las piezas no tienen todavía un campo con el texto de la publicación. Sin probar ninguna publicación.
  (5) **Web general: rediseño para incluir portugués** (Lucia). El 20 dic la portada en inglés y en español no nombra
  el portugués y `/portuguese-classes-for-kids/` y `/pt/` dan 404; solo existe `/trial-pt/`. Línea nueva y tres
  pendientes, con fechas de Claude: brief el 29 dic, portugués en portada, menú y página de clases el 5 ene, rediseño
  publicado el 29 ene.
  (6) **Google Ads y SEO, al plan** (Lucia: «apúntalo en el plan»; 10 pendientes con fechas de Claude). Google Ads:
  campañas sin marca juntas y conversión de Marca arreglada (4 ene), sin marca solo en Reino Unido e Irlanda (4 ene),
  segunda prueba de EE. UU. con página propia (12 ene–8 feb, tope £600, ≥ 10 pruebas a ≤ £60; revisión 15 feb). SEO:
  Bing Webmaster Tools (8 ene), página de clases de español con el molde de la de francés (29 ene), páginas de
  portugués (5 ene), los cuatro artículos de las preguntas de las familias (15 ene–26 feb) y dato propio para medios
  (encuesta 26 feb, nota 31 mar). Nada cambiado en Google Ads: los cambios en la cuenta piden el OK de Lucia.

- **2026-12-20** · ***Aprendo a leer y escribir en español*: A+ con textos propios y sin la copia automática de
  Amazon; el reenvío repone el texto propio** (Lucia, ≈ 14:45 Bali: «ok, hazlo así», sobre la propuesta de Claude del
  mismo día; artefacto «Plan 2027 de Diluu», versión 1797751001-6c4e; decisión `d-leer-aplus-copias`, marcada).
  (1) **Copia automática apagada por Claude** (ajustes «Amazon stores translation» de cada gestor, todo desmarcado y
  guardado): Reino Unido, Canadá y Australia (copiaba a Japón). El de Amazon.com sale apagado después de guardar el de
  Canadá: es el mismo ajuste. El de Alemania ya estaba apagado. Sin tocar: España (ver 4).
  (2) **Reino Unido, reenviado sin cambios (≈ 14:53 Bali) y aprobado.** A las ≈ 15:03 la ficha de Amazon.co.uk seguía
  con la copia traducida desde el español; a las ≈ 15:12 y ≈ 15:15 enseña el texto propio («one letter at a time»,
  «1. Trace», «From Diluu»; leído por curl). **Comprobado: reenviar repone el texto propio.**
  (3) **Montados por Claude como borrador, con el libro `B0HWF8HRH7` asignado y sin enviar** (no hay OK de Lucia para
  enviarlos): **alemán** en kdp.amazon.de («Aprendo a leer y escribir - DE German», id
  `2ecd8b26-d317-4491-a75f-3af0de9ee351`; texto de Claude, sin revisar por nadie que hable alemán) y **francés de
  Canadá** en kdp.amazon.ca («… - CA French», id `22f92794-acd7-4145-9652-762c252845b4`; texto de Claude, por revisar
  por Morgane). Sin abrir la vista previa de ninguno. Al asignar el libro al francés, Amazon avisó «Applying this content
  will override the existing content on these detail pages»; Claude aceptó: el inglés de Canadá sigue «Approved» y con
  el libro. Sin comprobar qué pasa con el inglés cuando se apruebe el francés.
  (4) **Sin hacer, por falta de sesión:** España (kdp.amazon.es pide la verificación en dos pasos de Amazon.es; su
  ficha sigue con la copia traducida desde el inglés, «1. Rastro», ≈ 15:12), Francia (kdp.amazon.fr pide iniciar
  sesión), Italia e India (sin probar). Las inicia Lucia; después Claude apaga la copia y reenvía España y monta las
  otras tres. Pendiente `t-261220-leer-aplus` reescrito (21 dic).
  (5) **Sin comprobar:** si las copias ya creadas (Amazon.com en español, México, Brasil, Países Bajos, Japón; Francia e
  Italia hasta que tengan texto propio) se quedan o se retiran con la copia apagada; las fichas de Canadá y Australia
  siguen sin enseñar ningún A+ (≈ 15:15), aunque KDP los da por aprobados; Amazon.de en inglés sigue con la copia
  traducida desde el español. Sin decidir: qué se hace con las copias de Amazon.com en español, México y Brasil, que no
  tienen gestor propio.

- **2026-12-20** · **Ofertas, Google Ads y SEO para 2027: tres propuestas de Claude, sin aprobar; tablero de
  lanzamientos y SEO Diluu enlazado en Líneas** (Lucia lo pide, ≈ 16:00 Bali; artefacto «Plan 2027 de Diluu», versión
  1797749457-2cff). (1) **Herramienta, hecho:** la pestaña Lanzamientos abre con una tarjeta por lanzamiento (tipo,
  cuenta atrás, % de pasos, vencidos, decisiones abiertas y lo siguiente) y debajo solo el lanzamiento elegido, con el
  detalle plegado; la pestaña Líneas lleva un panel «SEO y asistentes de IA» con enlace a SEO Diluu y cuatro cifras
  fijas (`seo.foto` de plan-2027-data.js, que registro-semanal reescribe cada lunes, paso 2 quater). SEO Diluu no se
  puede incrustar en directo: lo edita alguien de fuera de la organización. Probado en local; sin mirar en vivo.
  (2) **Ofertas** (docs/analisis/ofertas-2027-2026-12-20.md; base de producción, 1 oct–19 dic). No todas han ido bien:
  «Diciembre gratis» de Black Friday, 121 altas en 8 días frente a 75; **«Enero al 50 %», 11 familias hasta el 19 dic,
  10 de las 220 con prueba reciente y 1 de las 1.712 que cancelaron; «Propósito 2027» (solo trimestral), 0 matrículas
  pagadas y 4 cestas abiertas desde el 8 dic**, sin dato de tráfico leído (la copia local del diario de Meta acaba el 7 dic; la rutina en la nube lo sigue subiendo a GitHub: corregido el 20 dic); el trimestral
  es el 7–8 % de los pedidos. Lectura de Claude: mueve «empieza ya con menos riesgo y menos dinero hoy», no «comprométete
  más y ahorra un poco», y el descuento no recupera a quien se fue. Ocho ofertas propuestas, ninguna con prueba gratis;
  las dos primeras: «las dos primeras semanas son gratis» en las 48 h tras la prueba (≈ £17 por familia; pide pasar de
  ≈ 42 % a ≥ 46 %; 2 feb–1 mar) y curso directo sin prueba con dos semanas gratis en tráfico frío (tope £4.000;
  16 feb–29 mar).
  (3) **Google Ads** (docs/analisis/google-ads-seo-2027-2026-12-20.md; Supermetrics, 1 sep–19 dic): limitado por
  ranking, no por presupuesto; keywords EN en Reino Unido £51 por conversión frente a £127 en el resto; EE. UU. sin
  marca apagado desde el 19 oct con cuota del 12,5 %. Propuesta: juntar campañas y arreglar la conversión de Marca antes
  del 5 ene, sin marca solo en Reino Unido e Irlanda, segunda prueba de EE. UU. (tope £600, 12 ene–8 feb, ≥ 10 pruebas
  a ≤ £60) y familias que educan en casa (tope £300, febrero). Tamaño: ≈ 150–200 familias en el año (estimación).
  (4) **SEO:** búsqueda, directo e IA traen 159 de 536 familias nuevas (30 %). Propuesta: rehacer la página de clases
  de español con el molde de la de francés, páginas de portugués antes del 5 ene, Bing Webmaster Tools e IndexNow,
  artículos con las cuatro preguntas que las familias hacen a ventas, un dato propio para medios en vez de contacto en
  frío (87 contactos, 0 menciones) y «¿cómo nos conociste?» en el pago de la prueba.
  (5) **Unificar los tres proyectos:** el plan del 13 oct sigue en pie (22–23 dic). Estado leído hoy: FACEBOOK ADS
  517 MB, 16 cambios sin commit y último commit local el 7 dic (GitHub va por delante: el diario lo sube la rutina en la nube); GOOGLE ADS ya tiene repo (`diluu-google-ads`) pero no
  CLAUDE.md, 4 cambios sin commit; al menos cinco tareas programadas son de esos proyectos (dos de Meta y tres de
  Google Ads; sin abrir a qué carpeta apunta cada una). Propuesta de Claude, sin decidir:
  que la raíz sea la carpeta CMO (de ella cuelgan las rutinas en la nube, los artefactos y la memoria) y los otros dos
  entren como `meta/` y `google/`, en vez de crear una carpeta `growth/` nueva.

- **2026-12-20** · ***Aprendo a leer y escribir en español*: A+ aprobado en las cinco tiendas montadas; las copias
  automáticas de Amazon han pisado los textos propios de Reino Unido y España** (Lucia, ≈ 14:15 Bali; artefacto «Plan
  2027 de Diluu», versión 1797749156-bffe). (1) **Canadá y Australia, enviados por Lucia y aprobados** (leído por Claude
  en KDP ≈ 14:40 Bali). A Lucia le salió «Content validation failed: HttpRequestError»; al entrar Claude después, el
  borrador de Canadá llegaba sin fallos hasta la pantalla de envío (Claude no pulsó «Submit for approval») y minutos más
  tarde los dos salían «Approved». Causa sin confirmar; lo más probable, la sesión caducada de esas dos tiendas.
  **Canadá se envió con la copia a otras tiendas marcada:** en cola, francés de Canadá, México y Brasil; las dos de
  EE. UU. dan error y no tocan Amazon.com. (2) **Casilla «AI-generated people»: se queda sin marcar** (Lucia: «está bien
  sin marcar»). (3) **Fichas públicas leídas por curl el 20 dic ≈ 14:40 Bali** (ASIN `B0HWF8HRH7`): **Amazon.co.uk enseña
  la copia traducida desde el español** («letter by letter», «1. Review», «By Diluu») **y Amazon.es la traducida desde el
  inglés** («una letra a la vez», «1. Rastro», «Desde Diluu»), no los textos que montamos. Amazon.com en inglés, bien;
  en español y México, «1. Rastro»; Brasil, «1. Rastreamento» y «3. Reproduzir»; Francia, «1. Trace»; Italia, «Una
  cartella di lavoro illustrata»; Países Bajos, «1. Traceren»; Amazon.de en alemán, sin A+; Canadá y Australia, todavía
  sin verse. La portada sigue siendo la imagen `71yNRD59sPL` en todas. (4) **India no se arregla reintentando:** el error
  es «The target store and language are not currently supported when translating from the provided source store and
  language». **El alemán no lo ofrece la copia automática** (ajustes del gestor de Reino Unido: Alemania solo tiene «UK
  English» y «NL Dutch»), aunque Amazon.de admite A+ en alemán (ayuda de KDP «Create A+ Content»): las dos se crean a
  mano en kdp.amazon.de y kdp.amazon.in, con la sesión iniciada por Lucia. Texto en alemán escrito por Claude, sin
  revisar, en el lanzamiento. (5) **Sin hacer: la versión francesa de Canadá con texto propio** (Lucia: «hazla»): al probar
  kdp.amazon.de, Chrome se quedó en una página bloqueada y no volvió. (6) **Propuesta de Claude, sin decidir**
  (`d-leer-aplus-copias`; pendiente `t-261220-leer-aplus`, 21 dic): apagar la copia automática en los gestores, volver a
  enviar los textos propios en Reino Unido y España y montar a mano francés (Canadá y Francia), alemán, italiano e India.
  Sin comprobar que el reenvío vuelva a poner el texto propio.

- **2026-12-19** · ***Aprendo a leer y escribir en español*: A+ de Reino Unido y España, aprobados; Canadá y Australia,
  montados como borrador** (Lucia inicia sesión en las dos tiendas, ≈ 23:40 Bali; artefacto «Plan 2027 de Diluu», versión
  1797695773-f3e2). (1) **Lucia envió los de Reino Unido y España y KDP los da por «Approved»** el mismo 19 dic (leído por
  Claude ≈ 23:55 Bali; las fichas públicas, sin mirar). (2) **Montados por Claude, en inglés, con los mismos módulos e
  imágenes y el libro `B0HWF8HRH7` asignado, sin enviar:** Canadá (id `aa3a3bc2-2399-49ed-906e-71749bd9dba6`) y Australia
  (id `d9cd55bb-410e-44e7-9614-fe5d010302f3`). Los revisa y los envía Lucia (pendiente `t-261220-leer-aplus`, 21 dic).
  (3) **Copias de Amazon en cola** (traducción pendiente): Francia, Italia, Países Bajos y Alemania (inglés y neerlandés;
  el alemán no aparece), casi todas por duplicado, desde Reino Unido y desde España; India da error desde las dos.
  **También se han cruzado:** España tiene en cola una copia del de Reino Unido y Reino Unido una del de España, con el
  libro asignado. Sin comprobar si sustituyen al texto propio: mirar las dos fichas cuando acabe la traducción.
  (4) **Propuesta de Claude, sin decidir:** en Canadá, desmarcar la copia a otras tiendas antes de enviarlo (tiene marcadas
  México, Brasil y EE. UU., que ya reciben la de Amazon.com); Australia copia solo a Japón. Sin hacer: la versión en
  francés de Canadá. Sigue sin decidir la casilla «AI-generated people».

- **2026-12-19** · ***Aprendo a leer y escribir en español*: A+ de Amazon.es montado como borrador, con los textos
  propios en español** (Lucia inicia sesión en Amazon.es, ≈ 23:20 Bali; artefacto «Plan 2027 de Diluu», versión
  1797694256-40cb). (1) «Aprendo a leer y escribir - ES Spanish» (id `ddc19be9-5e20-4e8b-a46f-d9358ecca8fc`): cinco
  módulos, las mismas imágenes y el libro `B0HWF8HRH7` asignado; **sin enviar: lo revisa y lo envía Lucia**. El título
  del módulo de las tres imágenes, «Tres pasos con cada letra», es de Claude, sin aprobar. El de Reino Unido sigue en
  borrador (leído ≈ 23:30). (2) **Copias cruzadas, sin decidir:** los ajustes de traducción del gestor de España tienen
  marcadas Francia, Países Bajos, Reino Unido, Alemania, India e Italia, y los de Reino Unido, España: cada uno copiaría
  al otro. Sin comprobar qué hace Amazon si la tienda ya tiene contenido propio. Propuesta de Claude: que copie solo el de
  Reino Unido y desmarcar todas las tiendas en los ajustes del de España antes de enviarlo. (3) **Canadá y Australia,
  sin hacer:** las dos piden iniciar sesión (amazon.ca y amazon.com.au).

- **2026-12-19** · **Portugués: hay que crear la página de Facebook** (Lucia). Pendiente nuevo en el artefacto «Plan 2027 de
  Diluu» (base del artefacto, `tareas/u-261219-pt-facebook`; fecha 23 dic y «Lucia» como responsable, puestos por Claude).
  Tiene que existir antes del primer anuncio (campañas previstas para el 5 ene). «Diluu Português» es el nombre que usan la
  ficha y el informe de FACEBOOK ADS del 4 nov; sin confirmar por Lucia.

- **2026-12-19** · ***Aprendo a leer y escribir en español*: A+ de Amazon.co.uk montado como borrador; Canadá y
  Australia siguen sin hacer** (Lucia, ≈ 23:00 Bali: «Ya inicié sesión»; artefacto «Plan 2027 de Diluu», versión
  1797693129-c4d5). (1) **Con la sesión de Reino Unido iniciada por Lucia, `kdp.amazon.co.uk` sí abre** y Claude montó
  el mismo contenido que en Amazon.com: «Aprendo a leer y escribir - UK English», en inglés, cinco módulos, las mismas
  imágenes (la biblioteca es común a todas las tiendas) y el libro `B0HWF8HRH7` asignado. Guardado como borrador (id
  `27de5c2f-f0bf-417a-bf0e-f5660b3b3e35`), revisado en la vista previa y **sin enviar: lo revisa y lo envía Lucia**.
  (2) **Qué copia Amazon desde Reino Unido** (ajustes «Amazon stores translation» de ese gestor, leídos sin tocar):
  Alemania, Francia, España, Italia, Países Bajos e India, traducido por Amazon, cuando se envíe y se apruebe; mientras
  es borrador, su pestaña «Additional stores» sale vacía. Los textos propios de Claude en español, francés e italiano
  solo harían falta si esas traducciones salen flojas; ponerlos exige entrar en el gestor de cada tienda. **Sin decidir.**
  (3) **Canadá y Australia no entran en ninguna copia.** El cambio de tienda ofrece las dos (Canadá admite inglés y
  francés), pero Canadá redirige a iniciar sesión en amazon.ca y España también acaba en una página bloqueada para
  Claude; Australia, sin probar. Hace falta que Lucia inicie sesión en cada una. Pendiente `t-261220-leer-aplus`
  reescrito: enviar el de Reino Unido (21 dic, fecha puesta por Claude). Sin decidir todavía: la casilla «AI-generated
  people» de las imágenes.

- **2026-12-19** · **SMS en EE. UU. y Canadá: a la solicitud de Brevo no le falta nada; Canadá va dentro de la misma**
  (Lucia pega el aviso genérico de Brevo sobre el número gratuito y pregunta qué falta, ≈ 22:30 Bali; leído por Claude en
  Brevo › Configuración › Campañas › Id. de remitente SMS, sin escribir nada). (1) **Estado:** `+18669599482`, «United
  States», «En revisión» desde el 18 dic, sin aviso de acción requerida; queda un borrador sin enviar, `TFN_PENDING_24`.
  (2) **Contrastado con la guía de Brevo** («Register a Sender ID to send SMS messages»): captura del consentimiento subida
  y la casilla en vivo coincide (`trial-sp/app.js`, versión `sms-consent-2026-12-18`); la cláusula literal está en
  `diluu.com/privacy-policy-2/`; la sección 6 de `diluu.com/terminos-y-condiciones/` (en inglés) lleva empresa, descripción,
  8 mensajes al mes, tarifas, soporte y STOP; contacto info@diluu.com; dos mensajes de muestra con marca y STOP/HELP.
  (3) **Canadá no se pide aparte** (Lucia dio el OK a que Claude preparase y enviase la solicitud): el formulario solo
  ofrece «USA + Puerto Rico + Canada» como un único país, que es la solicitud ya enviada; Claude no envió un duplicado.
  Sin confirmar con Brevo que la fila «United States» cubra Canadá al aprobarse. (4) **Australia:** sin solicitud (va por
  un formulario de Airtable); no hay SMS a Australia en el plan. (5) **Aviso de plazo:** el panel dice «5 días hábiles» y
  la guía, hasta 4–6 semanas para EE. UU. y Canadá (15–29 ene): la ventana del 5–17 ene y el SMS del libro del 19 ene
  pueden quedarse sin número. (6) **Posible pega, opinión de Claude:** en la captura el campo del teléfono dice «Your
  WhatsApp number» y la casilla habla de SMS. (7) El encargo a Daniel de guardar `smsConsent` en el backend ya está hecho
  (Lucia); sin comprobar si está en producción.

- **2026-12-19** · ***Aprendo a leer y escribir en español*: el A+ de Amazon.com, aprobado; las tiendas europeas siguen
  sin poder abrirse desde Claude** (Lucia, ≈ 22:55 Bali: «¿puedes ver si ya te deja?»; artefacto «Plan 2027 de Diluu»,
  versión 1797692226-69a0). (1) **Lucia envió el A+ de Amazon.com a revisión y KDP lo da por aprobado y publicado el
  mismo 19 dic** (leído por Claude: «Approved», «Published on 19/12/2026», 1 ASIN). A las ≈ 22:55 Bali la ficha pública
  de Amazon.com todavía no enseñaba el A+ ni la portada nueva (sigue la imagen `71yNRD59sPL`).
  (2) **Lo que Amazon copia solo** (pestaña «Additional stores» del contenido, 5 filas): US Spanish, MX Spanish y BR
  Portugues, con el libro asignado y la traducción pendiente; **CA English y CA French dan «Errors detected»** («The
  target store and language are not currently supported when translating from the provided source store and
  language») y quedan sin libro: Canadá no lo recibe por esta vía.
  (3) **Las demás tiendas siguen sin hacer.** Claude in Chrome vuelve a funcionar y abre kdp.amazon.com, pero el gestor
  de Reino Unido está en `kdp.amazon.co.uk/aplus/content-manager`, que redirige a iniciar sesión en amazon.co.uk: esa
  página Claude la tiene bloqueada y la contraseña solo la pone Lucia. Esta vez el navegador no quedó inutilizado (la
  prueba se hizo en una pestaña aparte, que Claude no puede cerrar). Sin comprobar: si, con la sesión ya iniciada por
  Lucia, kdp.amazon.co.uk se deja abrir; qué dirección usan .de, .nl, .es, .fr, .it y .com.au; y si el cambio de tienda
  ofrece Canadá. Pendiente `t-261220-leer-aplus` reescrito: montar a mano .co.uk, .de, .nl, .es, .fr, .it, .com.au y
  .ca (21 dic, fecha puesta por Claude).

- **2026-12-19** · ***Aprendo a leer y escribir en español*: imagen nueva en el A+ de Amazon.com y las demás tiendas,
  sin hacer** (Lucia, ≈ 22:40 Bali: «sí, cámbiala» y «hazlo en todos»). (1) **Imagen del tercer módulo cambiada:** el
  saludo de Pepe con Ana y Lulu y «Este cuaderno es de:» (página 2 del interior; `3-hola` en
  `scripts/libro-leer-materiales.py`) en lugar de «Mi mamá me ama.». Borrador guardado (revisión `1797690985825`),
  sigue en «Draft» y sin enviar; abierto en el Chrome de Lucia en modo edición para que lo envíe ella.
  (2) **Las demás tiendas no están montadas: Claude no puede abrirlas.** Al cambiar de tienda (Switch Marketplace ›
  Amazon.co.uk › Open marketplace) el gestor sale de kdp.amazon.com a una página que Claude in Chrome tiene bloqueada;
  la pestaña se queda inutilizada hasta que Lucia la cierra. Quedan a mano: .co.uk, .de, .nl y .com.au (inglés), .es
  (español), .fr y .it. (3) **Leído en los ajustes del gestor de Amazon.com** («Amazon stores translation», sin tocar):
  están marcadas todas las tiendas e idiomas de América (MX Spanish, CA English, CA French, BR Portugues, US English, US
  Spanish), así que Amazon copia y traduce el contenido de Amazon.com a esas; sin comprobar el resultado hasta que esté
  aprobado. «Duplicate» copia dentro de la misma tienda. (4) **Textos en francés e italiano, escritos por Claude y sin
  revisar** (bloque «Contenido A+ en las demás tiendas» del lanzamiento; el francés, para Morgane). (5) **Sin decidir:**
  la casilla «AI-generated people» que Amazon pide con cada imagen quedó sin marcar en las siete; las ilustraciones son
  de IA y la cubierta y el diploma llevan niños dibujados. Artefacto «Plan 2027 de Diluu» actualizado (versión
  1797691217-c08b).

- **2026-12-19** · ***Aprendo a leer y escribir en español*: contenido A+ de Amazon.com montado como borrador y portada
  definitiva confirmada** (Lucia, ≈ 18:55 Bali: «sí, móntalo»; artefacto «Plan 2027 de Diluu», versión
  1797677674-ccbb). (1) **La portada definitiva es la del fichero «cubierta definitiva» del 18 dic** (título en arco;
  Lucia). Es la que ya llevan la muestra en PDF y la cabecera del A+: nada que regenerar. A las ≈ 18:55 Bali Amazon
  seguía enseñando la del título recto (imagen `71yNRD59sPL`) y los precios antiguos en euros (Amazon.es 9,90 € y
  Amazon.de 9,28 € antes de IVA): si el lunes 21 sigue igual, mirar en KDP qué cubierta quedó subida.
  (2) **Contenido A+, creado por Claude en KDP (A+ Content Manager, tienda Amazon.com): borrador «Aprendo a leer y
  escribir - US English»**, en inglés, con los cinco módulos (Image & Dark Text Overlay, Three Images & Text, Single
  Left Image, Single Right Image, Single Left Image con el logotipo), sus seis imágenes con texto alternativo y el libro
  `B0HWF8HRH7` asignado (Amazon lo da por apto). **Sin enviar a revisión: lo revisa y lo envía Lucia** (pendiente nuevo
  `t-261220-leer-aplus`, 20 dic, fecha puesta por Claude). Visto en el editor: el recuadro del texto del primer módulo
  va a la derecha en ordenador y debajo de la imagen en móvil; admite cinco módulos; aceptó todos los textos (límites de
  caracteres sin anotar). **Añadido por Claude, sin aprobar:** el título «Three steps for every letter» del módulo de las
  tres imágenes. La imagen del tercer módulo («Mi mamá me ama.» sobre fondo liso) es la más floja. Aviso: la revisión
  tarda hasta 8 días hábiles, así que enviado el 20–21 dic puede no verse el 28 dic (email de vacaciones). Sin hacer:
  las demás tiendas (.co.uk, .ca, .com.au, .de, .nl en inglés; .es en español) y las versiones en francés e italiano.

- **2026-12-19** · ***Aprendo a leer y escribir en español*: email «para las vacaciones» el 28 dic, enlace por país
  creado y cambios de KDP publicados** (Lucia, ≈ 18:45 Bali; artefacto «Plan 2027 de Diluu», versión 1797676836-c2e5).
  (1) **El lanzamiento sigue el 19 ene y antes sale un email a las 718 familias** (Lucia: «ok, ponlo en la herramienta»).
  **Puesto por Claude, sin confirmar:** lunes 28 dic en dos tandas (05:00 UTC Asia y Oceanía, 15:00 UTC Europa y América);
  puerta el 27 dic (una copia en papel revisada y la portada final en Amazon; si no, 2 ene; si tampoco, no se envía);
  botón principal a Amazon y secundario a la muestra; sin petición de valoración, sin código de prueba y sin descuento.
  Pendiente nuevo `t-261228-leer-vacaciones`, hito y bloque con el brief en el lanzamiento; la muestra pasa del 15 ene al
  24 dic (falta un enlace público). **Propuesta de Claude, sin decidir** (`d-leer-email28`): quitar el email del 28 ene
  (cómo usarlo en casa), porque con el de vacaciones serían cuatro del libro en cinco semanas a las mismas familias, más el
  de portugués del 7 ene. El objetivo de 30 días no cambia y cuenta las copias desde el 16 dic (propuesta de Claude).
  (2) **Enlace único por país: `mybook.to/aprendoaleer`** (BookLinker; cuenta creada por Lucia, enlace creado por Claude
  en su Chrome). Probado por curl desde EE. UU., Reino Unido, España, Alemania, Francia, Italia, Países Bajos, Canadá y
  Australia: cada uno llega a su tienda con el mismo código. Es el enlace de la muestra (regenerada) y de los emails; el
  enlace corto de Diluu para redes sigue pendiente (8 ene) y apuntará a este.
  (3) **Lucia publica en KDP los cambios del 19 dic.** Leído por Claude ≈ 18:45 Bali: la estantería dice «Live» (ya no
  «With unpublished changes») y la descripción nueva se ve en Amazon; **los precios nuevos en euros todavía no**
  (Amazon.es 9,90 € más IVA; Amazon.de 9,28 €). **La portada que se ve en Amazon lleva el título recto y el fichero
  «cubierta definitiva» del 18 dic lo lleva en arco:** sin saber cuál es la final; la muestra y la cabecera del A+ usan
  la del fichero. El borrador duplicado sin cubierta sigue en la estantería.
  (4) **El equipo compra el libro para las fotos, no para valorar** (Lucia). **SMS a EE. UU.:** Lucia espera la aprobación
  de Brevo (número gratuito en revisión desde el 18 dic; 638 teléfonos con alta); si llega, un SMS el 19 ene a las
  familias de EE. UU. con alta (canal nuevo en el lanzamiento); no entra en el email del 28 dic. Sin dato: cuántas de las
  311 familias del libro en EE. UU. tienen el alta.
  (5) **Contenido A+: dónde se sube.** kdp.amazon.com › Marketing › A+ Content › tienda › Manage A+ Content
  (`kdp.amazon.com/aplus/content-manager`); gestor vacío el 19 dic; trae traducción entre tiendas en pruebas. Claude in
  Chrome abre esa página (no abre amazon.com). Sin crear nada: falta el OK de Lucia para montarlo como borrador.
  Único dato de entrega (dirección de Bulgaria): Amazon.es y .de, 28 dic; .co.uk, 7 ene; .com, 2–19 ene.

- **2026-12-19** · ***Aprendo a leer y escribir en español*: contenido A+ escrito, muestra en PDF hecha y enlaces
  comprobados** (Lucia, ≈ 17:50 Bali; artefacto «Plan 2027 de Diluu», versión 1797673776-6894, tres bloques nuevos en el
  lanzamiento). **Decidido por Lucia:** los tres emails del lanzamiento los escribe ella; el contenido A+ lo escribe
  Claude, en inglés y en español; el equipo comprará el libro la semana del 21 dic (de ahí sale la foto).
  (1) **Contenido A+**: cinco módulos con título, texto y texto alternativo en los dos idiomas, y sus imágenes, sacadas
  del interior final y de la cubierta nueva (`scripts/libro-leer-materiales.py`; salida en `data/libro-leer-es/a-plus`,
  fuera de git). Ya se puede enviar (el libro está publicado); Amazon tarda hasta 8 días hábiles. Sin subir a KDP. Francia
  e Italia solo admiten francés e italiano: sin texto. Sin comprobar: límites de caracteres por módulo.
  (2) **Muestra en PDF**, hecha por Claude: 8 páginas (portada nueva, página de familias, las tres de vocales, la M entera
  y una página final con botón a Amazon; 6 de las 44 del libro), en `data/libro-leer-es/`. Sin el código ni el QR de
  prueba gratis. El botón lleva a amazon.com/dp/B0HWF8HRH7 hasta que haya enlace por país. Por revisar y subir a Drive.
  (3) **Enlace único por país:** es BookLinker (booklinker.com, de Geniuslink; enlaces `mybook.to/…`, gratis, se quedan
  con la comisión de afiliado de Amazon; pide cuenta para editar). Alternativas: Books2Read (página intermedia) y Amazon
  OneLink (pide Afiliados; sin comprobar). Los enlaces `l.diluu.com` no redirigen por país. **Sin decidir**; propuesta de
  Claude: BookLinker detrás de un enlace corto de Diluu para redes, bio y muestra, y en los emails la tienda de cada
  familia. Claude no ha creado ninguna cuenta ni enlace.
  (4) **Enlace de valoración**, probado: `amazon.<tienda>/review/create-review?asin=B0HWF8HRH7` pide iniciar sesión y abre
  el formulario en .com, .co.uk, .de, .fr, .nl, .ca y .se; en .es, .it y .com.au Amazon bloqueó la prueba automática, y
  Claude in Chrome no abre amazon.com («not allowed»): sin probar con sesión iniciada. La ficha responde en diez tiendas.
  (5) **Aviso de Claude: el equipo no puede dejar las primeras opiniones.** Normas de la comunidad de Amazon (leídas el
  19 dic): no admite contenido sobre productos propios ni de amigos, familiares, empleadores o socios, y retira las
  valoraciones de quien tenga interés en el producto; para valorar en Amazon.com hay que haber gastado 50 $ en doce
  meses. Las copias del equipo sirven para la foto y para revisar la impresión; las valoraciones, de familias embajadoras.
  (6) **Adelantar el lanzamiento a Navidad: propuesta de Claude, sin decidir.** No mover el lanzamiento del 19 ene (sin
  clases del 22 dic al 5 ene no hay profes, que son el único canal directo en EE. UU. además del email; nadie ha visto
  una copia impresa; portada, descripción y precios en euros nuevos siguen sin publicar y pasan hasta 72 h de revisión),
  pero sí un email «para las vacaciones» a las 718 familias en cuanto haya copia revisada y la portada nueva esté viva
  (≈ 26–28 dic). Sin dato: cuánto compran estas familias en diciembre y cuánto tarda Amazon en entregar. Dos decisiones
  abiertas nuevas en el artefacto (`d-leer-navidad`, `d-leer-enlace`). Bloque «Ficha de Amazon» y estado del
  lanzamiento, puestos al día con lo leído en KDP esta mañana.

- **2026-12-19** · ***Aprendo a leer y escribir en español* ya está a la venta; descripción nueva y precios de la zona
  euro y Suecia, guardados en KDP sin publicar** (Lucia, OK ≈ 16:45 Bali: «Sí, guárdalos»). Ficha pública
  (`B0HWF8HRH7`, ocho tiendas) y KDP leídos por Claude: «Live» desde el 16 dic (no quedó programado para el 8 ene);
  título, subtítulo, edad, las tres categorías y las siete palabras clave, como la propuesta del 16 dic; $9,99 · £7,99 ·
  C$13,99. **Los precios en euros y coronas no estaban como se aprobó el 11 dic** y cobraban el 50 %: España 9,90 € sin
  IVA (1,05 € por copia), Alemania, Francia, Italia, Países Bajos, Bélgica e Irlanda 9,28 € automático desde el dólar
  (0,74 €) y Suecia 105,30 kr (8,90 kr). **Guardado como borrador:** 9,99 € en las siete tiendas de euro (60 %, 2,10 € por
  copia; con IVA 10,39 € en España e Italia, 10,69 € en Alemania, 10,54 € en Francia) y 110 kr (22,25 kr). Australia se
  queda en A$15,54 automático (aprobado A$13,99; ya cobra el 60 %); Japón y Polonia, automáticos. **Descripción nueva,
  guardada:** el público arriba («niños que hablan español en casa y van al colegio en otro idioma»), una línea en inglés
  en el segundo párrafo, fuera «Cada letra tiene dos páginas» (el 11 dic solo valía para 11 letras; sin volver a comprobar
  en el interior final) y aviso de que es para niños que ya entienden español (criterio de Claude, sin dato de
  conversión). La estantería dice «Live With unpublished changes»: **en Amazon no cambia nada hasta que Lucia pulse
  publicar**, junto con la portada nueva (una sola revisión, hasta 72 h). **Sin decidir:** quitar el «Miss» de la autora
  (los campos de título y autora seguían editables hoy; KDP dice que solo en las 72 h tras publicar) y añadir páginas
  interiores con contenido A+ (la ficha solo enseña la cubierta). El borrador duplicado sin cubierta sigue en la
  estantería. Sin actualizar: el bloque «Ficha de Amazon» del artefacto «Plan 2027 de Diluu».

- **2026-12-18** · **Cambiar la portada de *Aprendo a leer y escribir en español*, el sábado 19 dic** (Lucia, ≈ 18:20
  Bali). Pendiente nuevo en el artefacto «Plan 2027 de Diluu» (base del artefacto, `tareas/u-261218-leer-portada`,
  lanzamiento `libro-leer-es`; «Lucia» como responsable, puesto por Claude). Sin dato aquí de qué cambia en la portada
  ni de quién la rehace (los PDF del 14 dic los hizo Laura). **Aviso de Claude:** el libro está «In review» en KDP desde
  el 16 dic; mientras dura la revisión no se puede editar y una cubierta nueva pasa otra revisión (hasta 72 h), lo que
  mueve las primeras copias en papel (pendiente del 21 dic). Si cambian el título o el subtítulo de la cubierta, tienen
  que seguir coincidiendo con la ficha (en papel no se cambian después de publicar). Sin comprobar hoy el estado en KDP.

- **2026-12-18** · **Plantillas de marketing de WhatsApp, también por SMS para EE. UU.: revisión a finales de diciembre**
  (Lucia, ≈ 18:10 Bali). Pendiente nuevo en el artefacto «Plan 2027 de Diluu» (base del artefacto,
  `tareas/u-261218-waba-sms`; fecha 30 dic y «Lucia y Claude», puestos por Claude): revisar las plantillas de marketing de
  WhatsApp y dejar de cada una una versión en SMS para los números de EE. UU., donde Meta no entrega el WhatsApp de
  marketing (41 % de las familias activas y 33 % de los exalumnos, 10 dic). Depende del alta de SMS de la base de EE. UU.
  (`tareas/u-261218-smsalta`, de otra sesión de hoy: remitente de Brevo en borrador, sin enviar). Sin hacer: Claude no ha
  listado las plantillas ni ha leído Brevo. **Aviso de Claude:** un SMS no lleva botones ni imagen y con tildes baja a 70
  caracteres por tramo, así que cada plantilla pide un texto propio, no una copia; primer uso posible, la ventana de
  retargeting del 5–17 ene, solo si el remitente está aprobado para entonces.

- **2026-12-18** · **Portugués: Europa entera menos Portugal, sin límite de gasto diario y búsqueda de Google** (Lucia,
  ≈ 17:45 Bali; ficha docs/planes/portugues-2027-ficha-experimento.md; pendiente «variante y mercados decididos» marcado).
  (1) **La campaña de Europa lleva todos los países menos Portugal** y se ve dónde convierte mejor (Lucia). Sustituye a
  la propuesta de Claude (Reino Unido, Alemania y España), que era el 44 % del público. Meta, personas de 25 a 54 años
  con el comportamiento «Lived in Brazil» (estimación mensual, Supermetrics, 18 dic): EE. UU. 517–609 mil; Europa (30
  países sin Portugal) 609–717 mil: España 119–140, Reino Unido 97–114, Italia 84–98, Francia 80–94, Alemania 54–64,
  Irlanda 54–63 y los otros 24 países ≈ 121–143 mil; Japón 90–106, Canadá 70–82, Australia 57–68; Portugal 357–420.
  (2) **Sin límites, para aprender más rápido, y se mira cada día** (Lucia): retirada la propuesta de Claude de no pasar
  de £40 al día hasta tener ≥ 30 pruebas y de leer la ficha a los £3.000. Es una excepción al guardrail de «presupuesto
  máximo en todo experimento». Queda la regla de tres tramos, que se calcula con el CAC de toda la cuenta y no ve si
  portugués pierde dinero: la lectura diaria lleva su cuenta propia (gasto, pruebas pagadas de Stripe con su utm, coste
  por prueba, por campaña y por país). **Interpretación de Claude, sin confirmar:** el «+20 % por semana como mucho» se
  aplica al gasto total de Meta, no al reparto entre campañas. Pendiente nuevo: lectura diaria en marcha el 5 ene.
  (3) **Búsqueda de Google en portugués: sí** (Lucia), £10 al día como en el plan. Falta montarla en el proyecto GOOGLE
  ADS; pendiente nuevo el 30 dic (fecha puesta por Claude). El resto de la decisión «plan de Google Ads» sigue abierto.
  (4) **Horarios: los grupos se abren según entran reservas** (Lucia). El 18 dic no hay ningún grupo de portugués en la
  base de producción.
  (5) **Segmentación en Meta, comprobada:** «Lived in Brazil (formerly Ex-pats – Brazil)» sigue en el catálogo
  (comportamiento, id `6019564340583`, 6,46 M en el mundo). Sin comprobar: el idioma «portugués (Brasil)» y si con
  público Advantage+ el comportamiento filtra o solo sugiere.
  (6) **Japón, Australia y Canadá esperan a la primera lectura a 14 días** (Lucia, ≈ 18:10 Bali: «Esperar 14 días»): no
  entran el 5 ene; pendiente nuevo el 19 ene (fecha puesta por Claude, si las campañas se encienden el 5 ene). Lucia preguntó por qué dejar fuera Asia y Australia («cuanto más amplio
  el público, mejor»). Respuesta de Claude: amplio dentro de la campaña, sí; pero Australia no puede ir en un conjunto con
  otros países (Meta exige anunciante verificado con beneficiario y pagador; los conjuntos mezclados de francés dejaron de
  servirse allí el 5 oct, error 3858810) y Japón y Australia tienen la salida del colegio entre las 03:00 y las 06:00 de
  Brasil (sin dato de dónde viven las profes). Propuesta: tercera campaña con conjuntos por país, no dentro de Europa.
  Canadá no está en ninguna de las dos campañas y es mayor que Australia. Decisión `d-pt-apac` del artefacto, marcada.
  (7) `diluu.com/trial-pt/` ya responde 200 (portugués de Brasil, con conmutador PT/EN; el 10 dic daba 404). Sin
  comprobar: que el utm llegue al cargo de la prueba en Stripe. Artefacto «Plan 2027 de Diluu» publicado con los cambios.

- **2026-12-18** · **Los correos de «Conoce a Papá Noel» salen el sábado 19 dic** (Lucia, ≈ 17:50 Bali). Apuntado como
  pendiente en el artefacto «Plan 2027 de Diluu» (base del artefacto, `tareas/u-261218-papanoel`, fecha 19 dic; «Lucia»
  como responsable, puesto por Claude). Es la primera mención de «Conoce a Papá Noel» en este repo: sin dato aquí de
  público, número de correos, hora de envío ni objetivo; Claude no ha leído Brevo ni ha programado nada.

- **2026-12-18** · **Reunión de contenido orgánico el 28 dic y pendientes que se añaden desde la herramienta** (Lucia,
  ≈ 15:50 Bali; artefacto «Plan 2027 de Diluu», versión 1797580517-c501).
  (1) **Pendiente nuevo el 23 dic:** preparar la reunión de contenido orgánico del 28 dic, con un **análisis de
  competidores** y el **plan estratégico** (`t-261223-organico-reunion`; «Lucia y Claude», puesto por Claude). Ninguno de
  los dos está hecho. Punto de partida: el plan de redes del 3 dic (docs/planes/redes-sociales-2027-plan.md), que no
  menciona a ningún competidor (el único barrido del nicho es el de TikTok del 3 dic, 264 cuentas), y el gestor «Contenido orgánico
  de Diluu» (metas mensuales todavía sin aprobar). Sin dato: quién asiste a la reunión y a qué hora.
  (2) **«+ Añadir pendiente» en la pestaña Pendientes** (Lucia lo pide): texto, fecha, quién y, si toca, lanzamiento. Se
  guarda en la base del artefacto (colección `tareas`, id `u-…`, campos `propia: true`, `t`, `q`, `f0`, `l`, `creada`),
  no en el fichero de datos; se marca, se anota y se cambia de fecha como los demás, cuenta en la barra de progreso y en
  el avance de su lanzamiento, y lleva «Quitar» (con confirmación). Solo pueden añadir quienes pueden editar la página.
  Probado en local y en vivo desde el Chrome de Lucia (un pendiente de prueba añadido y quitado; la base vuelve a 35
  documentos). registro-semanal los lee desde el lunes (skill actualizada).

- **2026-12-18** · **Rutina de los lunes, programada de nuevo** (Lucia, OK ≈ 16:00 Bali). Al preguntar Lucia si «Cómo
  vamos» del artefacto «Plan 2027 de Diluu» se actualiza solo cada día: no, y tampoco cada semana. La tarea local
  `cmo-semana-diluu` no estaba entre las tareas programadas de la app (quedaba solo su carpeta) y las dos rutinas en la
  nube «Dashboard semanal canales Diluu» están apagadas desde agosto y octubre; **el último registro semanal es el de la
  semana 46 (16 nov)** y faltan las semanas 47–50. Los datos del artefacto eran del 10 dic (cinco cifras) y del 16 dic
  (por canal, sacado a mano). En directo solo van los pendientes y la vista del gestor de contenido. El cierre mensual
  sí está programado (corrió el 1 dic), pero en docs/registros no hay revisión de noviembre: sin mirar por qué.
  **Tarea nueva: `cmo-semana-diluu-2`**, lunes 08:30 del reloj del ordenador (el identificador antiguo sigue ocupado por
  la carpeta vieja), con el encargo puesto al día: sin Notion, regla de tres tramos, pasos 2 bis y 2 ter (Plan 2027 y
  gestor de contenido) y sin rellenar las semanas que faltan. Primera ejecución: lunes 21 dic. **Aviso:** el reloj del
  ordenador está en Europe/Sofia (UTC+2) y las tareas usan la hora local: el 21 dic corre a las 08:44 de ese reloj,
  14:44 en Bali; lo mismo pasa con las de Google Ads y el cierre mensual («09:00 Bali» son las 09:00 locales). Se guardó
  en modo sin preguntar (el de la sesión): el encargo dice solo lectura y las reglas deny del repo bloquean escribir en
  Stripe, gestionar campañas de anuncios y crear campañas o plantillas en Brevo, pero no cubren todas las acciones. Recomendación de Claude: semanal y no diaria (las decisiones de anuncios piden 14 días de datos).

- **2026-12-18** · **Gestor «Contenido orgánico de Diluu»: testimonio semanal en historias, tres pilares y dos llamadas a
  la acción** (Lucia, ≈ 15:30 Bali; artefacto actualizado, versión 1797579545-f1d6).
  (1) **Una vez por semana se comparten testimonios en historias** (Lucia). En el gestor es un «fijo de cada semana»
  (`fijos` de dashboard/contenido-2027-data.js): la semana en que falta sale en el calendario como hueco con «+ Añadir»,
  que crea la pieza ya rellena (formato historia, pilar nuevo «Testimonios», enlace medido a la clase de prueba), y en
  «Esta semana» de «Cómo vamos»; está en la guía y en el mensaje para el Claude de Daniela. Se da por hecho la semana
  (lunes a domingo) en que hay una pieza no descartada de esa cuenta con ese formato y ese pilar. **Elegido por Claude, sin
  confirmar:** vale para español desde el 5 ene y para francés desde el 1 mar (cuando arranca cada cuenta); la historia
  lleva enlace medido a la prueba (`utm_source=ig`, `utm_content` = id de la pieza); sin día fijo (propone el miércoles);
  material, las reseñas de Google (108) y Trustpilot (94; 2 nov) y los mensajes a ventas y profes. No cuenta para la
  meta de piezas del mes (las historias no cuentan). Ya estaba en el plan de redes del 3 dic («historias con enlace dos
  veces por semana: plazas libres, testimonio de la semana»), sin fecha ni seguimiento. **Aviso:** una historia tiene 147
  vistas de media (3 dic): 52 al año son ≈ 7.600 vistas; es prueba social barata, no una fuente de pruebas. No se han
  creado piezas en la base: las crea Daniela.
  (2) **Pilares nuevos: Trends, Educativo y Humor** (Lucia; descripciones de Claude). Las piezas de Daniela que están «sin
  clasificar» (13 de las 16 que ha creado, 5 ene–3 mar) no se han reclasificado.
  (3) **Llamadas a la acción nuevas: Comentar y Compartir** (Lucia): piden una interacción y no llevan enlace; se juzgan
  por comentarios y compartidos, no por pruebas. «Comenta una palabra y recibe el enlace» sigue siendo la que se mide.

- **2026-12-17** · **«Por canal» en la vista «Cómo vamos» del artefacto «Plan 2027 de Diluu»** (Lucia lo pide, ≈ 15:15
  Bali: coste por conversión, conversiones del mes y del año, por canal). Tabla nueva con dos periodos, el mes en curso y
  el acumulado del año, y dos conversiones por canal: **pruebas pagadas** (Stripe, por el origen de la visita) y
  **familias nuevas** (base de producción: primera matrícula de la historia, en el canal de su prueba), con el coste por
  prueba y por familia de los canales de pago y el total. **Elegido por Claude, sin confirmar:** que «conversión» sean
  las dos; que el acumulado de 2026 empiece el 1 oct (del 15 al 30 sep, 61 de 181 pruebas no llevaban origen) y pase a
  ser 2027 en enero; y agrupar búsqueda, directo y asistentes de IA en una fila (la base no los distingue).
  **Cómo se saca:** `scripts/canales-datos.cjs` (nuevo; familias por el pedido de prueba, `direct_trial_orders`, que
  guarda la URL con sus utm), consulta 3 de `scripts/stripe-semana.sql` (pruebas) y Supermetrics (gasto). Lo reescribe
  registro-semanal cada lunes (bloque `canales` de dashboard/plan-2027-data.js).
  **Datos, 1 oct–16 dic 2026:** 1.074 pruebas pagadas y 536 familias nuevas con £43.250 de anuncios. Meta: £40.603, 596
  pruebas (£68) y 248 familias (46 %), **£164 por familia atribuida**; Google Ads (con la campaña de marca): £2.647, 68
  pruebas (£39) y 36 familias, £74; búsqueda, directo e IA: 349 pruebas y 159 familias (30 %); redes orgánicas 36 y 17;
  email y WhatsApp 25 y 16; referidos 17 pruebas gratis y 6 familias; sin origen conocido 54 familias (10 %). Del 1 al
  16 dic: 231 pruebas y 114 familias con £8.134; Meta 133 pruebas (£59) y 56 familias (£140).
  **Aviso de Claude:** el CAC de medios de la regla (noviembre, £68; 3,2:1) reparte todo el gasto entre todas las
  suscripciones nuevas de Stripe, también las que llegan sin anuncio. Atribuyendo, cada familia nueva de Meta cuesta
  £164, y con £10 de ventas el LTV12 de £248 da 1,4:1; repartido entre todas las familias nuevas de la base, £81. La
  verdad está entre las dos cifras (parte de las familias «sin anuncio» vieron antes un anuncio) y no hay dato para
  situarla. La regla de tres tramos no cambia: la decidió Lucia sobre Stripe el 2 nov y el 10 dic. Límites: la base
  clasifica por la URL del momento del pago y da a Meta un 6–10 % más de pruebas que Stripe; una familia que vuelve no
  cuenta como nueva; las familias de un mes vienen en parte de pruebas del anterior.
  **17 dic, ≈ 19:40 Bali: email sale con 16 familias y Black Friday trajo más** (Lucia). Tiene razón y la tabla no
  estaba mal sumada: atribuye cada familia al canal de su **prueba**, y las familias de Black Friday habían probado por
  un anuncio o por búsqueda y compraron después con el email. Por el enlace desde el que se pagó la matrícula
  (`enrolment_orders`, 1 oct–16 dic): **57 familias nuevas y 4 que volvieron compraron desde un email o un WhatsApp**:
  Black Friday por email 19 y 2 (compras del 21 nov al 5 dic), Black Friday por WhatsApp 4 y 2, Enero a mitad de precio
  2, y el email de carrito sin pagar 32. De las 22 nuevas de Black Friday con origen leído, 9 venían de una prueba de
  Meta, 3 de búsqueda, 1 de Google Ads, 1 de email y 8 no tenían prueba de pago registrada; entre la prueba y la compra
  pasaron de 9 a 99 días (mediana ≈ 35). Además, 10 familias nuevas pagaron en la página de la oferta sin enlace
  medido y 11 desde los anuncios de Black Friday. **Elegido por Claude, sin confirmar:** la tabla «Por canal» sigue
  atribuyendo por la prueba (quién trae a la familia) y debajo va una tabla nueva, «Email y WhatsApp: lo que cierran»,
  por campaña; no se suman, son las mismas familias. Límites: no es incremental (no hubo grupo de control en Black
  Friday; en el carrito, la línea base del 4 nov dice que el 61,5 % pagaba sola); las suscripciones de Stripe no guardan
  utm, así que no hay contraste; fuera quedan las compras cerradas por ventas con enlace de pago (91 familias nuevas).
  Mismo día: **quitado «Ahora toca» de «Cómo vamos»** (Lucia); los pendientes viven solo en su pestaña.

- **2026-12-16** · **«Enero a mitad de precio» entra en el plan de marketing, con las familias que cancelaron**
  (Lucia, ≈ 18:45 Bali; ficha en docs/planes/oferta-enero-mitad-precio-2026-12.md; lanzamiento `oferta-enero-50` en la
  pestaña Lanzamientos del artefacto «Plan 2027 de Diluu», con 7 pendientes y 2 decisiones abiertas).
  **Decidido por Lucia:** 50 % de enero si se apuntan antes del 21 dic; emails el 16 y el 17 dic a quien probó y no se
  apuntó y a quien canceló; un WhatsApp «la semana que viene». **Estado leído el 16 dic:** página en vivo
  (`/enero-50/`, `/enero-50-fr/`; con `?aud=ex`, textos de exfamilias), cortesía y código `ENERO50` creados por Lucia
  (caduca el 23 dic 23:59 UTC, sin tope de usos), 12 borradores del email de prueba en Brevo, nada enviado; **no existe
  ninguna plantilla de WhatsApp de la oferta.** **Públicos (base de producción y Brevo, 16 dic):** prueba sin curso
  285 (503 asistieron desde el 1 oct y no tienen matrícula, menos 218 que ya recibieron la oferta de Black Friday; 28
  de control; 244 con la prueba de hace ≥ 7 días y 41 más recientes, que van el 21; EE. UU. 151); cancelaron 1.749
  (1.757 menos 8 bloqueadas; 1.522 con la ruleta de BF; ≤ 90 días 350, 91–365 días 829, más de un año 570; EE. UU.
  576). **Programado en Brevo** (otra sesión, 16 dic, 18:41 Bali; leído por el conector): el email 1 de los dos
  públicos en dos tandas por zona, 16 dic 15:00 UTC (23:00 Bali; 1.514 que cancelaron y 210 de prueba) y 17 dic
  05:00 UTC (13:00 Bali; Asia y Oceanía, 198 y 10); 25 campañas en cola, todas excluyen la lista de control.
  **Las familias que cancelaron van todas, sin grupo de control** (Lucia, ≈ 18:50 Bali: «No, envía a todas»).
  **Puesto por Claude, sin confirmar:** el WhatsApp, el **lunes 21** (último
  día: la página redirige el 22 y el 23 empieza la pausa), fuera de EE. UU. y solo a quien no haya reservado, ≈ 121
  de prueba y 713–1.173 exfamilias, ≈ $50–105; plantillas a Meta el jueves 17 (textos propuestos en la ficha).
  Sustituye al WhatsApp del 17 y al email 2 del 21 de la ficha del 14 dic. **Sin decidir:** WhatsApp a todas las
  exfamilias de fuera de EE. UU. o solo a las de los últimos 12 meses (propuesta de Claude); email de «último día» el
  21 solo a EE. UU. Sin control en exfamilias no se sabrá cuántas habrían vuelto solas (referencia: 22 en noviembre).
  Aviso: estas familias son el público de la ventana del 5–17 ene (hasta 3 emails y 1 WhatsApp más).

- **2026-12-16** · **Gestor de contenido orgánico y libro sin audios** (Lucia, ≈ 16:50 Bali).
  (1) ***Aprendo a leer y escribir en español* no tendrá audios** (Lucia). Quitados del plan del lanzamiento: muestra para
  alumnos (solo PDF), web `diluu.com/leer` (quedaría con fichas extra a cambio del email, prueba gratis y botones de
  compra), emails y riesgos; la propuesta del QR con audios en la página 1 queda retirada. **Sin decidir:** si la web se
  hace igualmente (sin audios, lo único que da a cambio del email son las fichas) y a dónde lleva el enlace de las redes.
  (2) **Redes del libro: más de un reel y no solo Instagram** (Lucia). Propuesta de Claude, sin aprobar pieza a pieza: unas
  diez piezas del 11 ene al 7 feb (reels, dos carruseles, historias, dos colaboraciones con creadoras, publicación fijada y
  «Comenta LEER y te mandamos el enlace», idea de Lucia), el mismo vídeo en Instagram, Facebook, TikTok y YouTube Shorts,
  como mucho 2 de los 5 reels semanales. Datos: reel propio 800–2.800 vistas, historia 147; TikTok 300–2.200 vistas y 0
  pruebas desde septiembre; YouTube 12 sesiones en cinco meses.
  (3) **Artefacto nuevo «Contenido orgánico de Diluu»** (https://claude.ai/artifact/7WFutaxwR4GPgnjjNKf1jm, slug
  34ac9750-2098-439c-8276-287c42657f60; fuente dashboard/contenido-2027.html + contenido-2027-data.js), pedido por
  Lucia para que el orgánico sea un canal de captación y para que Daniela ponga ahí su plan hablando con su Claude. Va
  aparte del artefacto del plan (Daniela no ve presupuestos ni CAC) y enlazado desde su pestaña Líneas. Cuatro vistas:
  cómo vamos (metas mensuales de pruebas pagadas y familias nuevas frente a lo conseguido), calendario de piezas por
  semana, qué convierte (por pieza, formato y pilar) y guía con el mensaje para el Claude de Daniela. Base del artefacto:
  `piezas` (las escribe quien pueda editar), `meses` y `metas` (solo la propietaria). **Cada pieza con enlace lleva su id
  en `utm_content`**: así Stripe dice cuántas pruebas trajo; las que solo remiten a la bio no se pueden atribuir.
  Cargado con las 8 piezas publicadas de sep–nov y las 11 del libro como ideas. Stripe (Sigma, 16 dic): redes orgánicas
  14 pruebas en octubre (de 348), 15 en noviembre (de 495) y 5 del 1 al 15 dic (de 223), todas de la bio.
  (4) **Metas mensuales, propuesta de Claude sin aprobar:** 20 pruebas en enero, 30 en febrero, 40 en marzo (la única que
  sale del plan de redes), 45–55 de abril a julio, 70 en agosto, 80 de septiembre a noviembre y 45 en diciembre (645 en el
  año); familias al 40 % (≈ 258; 32 al mes en el cuarto trimestre). Lucia las cambia desde la página.
  (5) Pendiente de Lucia: compartir el artefacto con Daniela como editora; metas; web del libro. registro-semanal escribe
  cada lunes las pruebas del mes y de cada pieza (paso 2 ter). Aviso: otra sesión dejó hoy en Lanzamientos la ficha de
  Amazon con la publicación programada para el 8 ene; si se programa así, no hay primeras lectoras en vacaciones.
  **16 dic, ≈ 17:05 Bali (Lucia): «Directo a Amazon».** `diluu.com/leer` **no se hace**: las redes, la bio y la respuesta de
  «Comenta LEER» llevan directo a la ficha de Amazon. Quitados del artefacto «Plan 2027 de Diluu» el bloque de la web con su
  brief y tres pendientes (encargo a Daniel, web publicada y redirección del QR). Consecuencias: el QR impreso sigue
  llevando a la prueba gratis con el código `LIBRO-LECTO-ES`; **el objetivo de emails (≥ 15 % de las copias) queda sin
  efecto**, en este libro y en la línea «Los libros como canal», cuya meta pasa a ≥ 3 pruebas con el código a 90 días por
  título; las piezas de redes del libro no se pueden medir en pruebas, solo en clics si el enlace es uno corto de Diluu.
  Pendiente nuevo (8 ene, fecha puesta por Claude): crear ese enlace corto cuando exista la ficha. Sin comprobar: si el
  enlace corto puede llevar a la tienda de Amazon de cada país (uno solo a Amazon.com deja a las familias de Reino Unido y
  Europa en la tienda de EE. UU.).
  **Objetivo del orgánico con cifra** (Lucia lo pide para la cabecera del gestor): **645 pruebas pagadas y 258 familias
  nuevas desde redes en 2027, hasta llegar a 32 familias al mes** (hoy ≈ 7). Es la suma de las metas mensuales, que siguen
  siendo propuesta de Claude sin aprobar; la frase se recalcula si Lucia las cambia.
  **16 dic, ≈ 17:15 Bali: las dos herramientas, enlazadas** (Lucia lo pide). «Plan 2027 de Diluu» enseña el gestor en la
  pestaña Líneas (resumen) y en cada lanzamiento (sus piezas de redes): un resumen fijo (`contenido.foto` de
  plan-2027-data.js, que registro-semanal reescribe cada lunes) y, debajo, la vista en directo del gestor incrustada (el
  gestor tiene un modo incrustado: resumen o piezas de una campaña). **La vista en directo sale bloqueada** (comprobado en
  el Chrome de Lucia): la plataforma no incrusta un artefacto en una página que puede abrir alguien de fuera si esa
  persona no puede abrir también el incrustado. Motivo: **Plan 2027 tiene una invitación pendiente como Editora a una
  dirección de fuera de la organización y el gestor sigue privado**; la invitación de Daniela se hizo en el artefacto
  equivocado (Plan 2027 lleva presupuestos y CAC). Lo corrige Lucia desde Compartir; Claude no puede cambiar accesos. Sin
  comprobar: que el directo cargue cuando el acceso esté corregido (la norma también lo bloquea si alguien de fuera edita
  una de las dos páginas). Publicar desde la herramienta: Supermetrics puede publicar y programar en Instagram, Facebook
  y TikTok con aprobación de Lucia por tanda, pero Instagram y TikTok orgánico no están conectados; sin decidir.
  Piezas por semana que piden las metas: ≈ 5 en enero y febrero y ≈ 8 desde marzo; lo que sube es lo que tiene que traer
  cada pieza (0,3 pruebas en enero, 0,7 en marzo, 1,9 en otoño, descontando las 15 de la bio); punto de control, 15 feb.
  **16 dic, ≈ 17:40 Bali: el contenido responde a lo que preguntan las familias** (Lucia: al hablar con ventas, muchas
  preguntan la mejor edad para leer y escribir en español viviendo fuera, si esperar a que lean en el otro idioma, si
  hacen falta clases y cómo apoyarlo en casa). Pilar nuevo en el gestor, **«Preguntas de las familias»**, y cuatro piezas
  en la campaña del libro, que pasa de 11 a 13 (7 ene–4 feb): «¿A qué edad puede empezar a leer en español si vive
  fuera?» (reel, 7 ene, nueva), «¿Espero a que lea en inglés antes de empezar con el español?» (carrusel, 14 ene; antes
  «Por qué leer en español es más fácil»), «¿Necesita clases para aprender a leer en español?» (reel, 26 ene, nueva;
  «Comenta CLASE» con enlace medido a la prueba: es la única de la serie que se mide en pruebas) y «¿Cómo le ayudo en
  casa? Diez minutos al día» (reel, 28 ene; antes «Cómo usarlo diez minutos al día»). Guiones propuestos por Claude, sin
  aprobar: **las respuestas (edad de 5 a 7 años, «no hace falta esperar») las valida quien lleve pedagogía antes de
  grabar**. Sin dato: cuántas familias hacen cada pregunta (no hay registro en Kommo disponible) y si la pieza de las
  clases debe llevar a la prueba de español 4–6 o a lectoescritura (que es solo individual). El acceso ya está corregido:
  el gestor tiene invitada de fuera y Plan 2027 vuelve a ser solo de Lucia (leído en el servidor, ≈ 17:40 Bali).

- **2026-12-14** · **Oferta «Enero a mitad de precio» para quien ya hizo la prueba** (Lucia; textos y fichas en
  docs/planes/oferta-enero-mitad-precio-2026-12.md; **nada creado todavía en Stripe, Brevo ni WhatsApp**). Enero al 50 %
  y las clases que quedan de diciembre gratis si se apuntan antes del 22 dic (hasta el lunes 21 incluido); el descuento
  vale igual si empiezan el 4 ene. Motivo: la conversión cae en diciembre (12,0 % a 1 día frente a 16,6 %; 23,9 % a
  7 días frente a 32–39 %) y las familias dicen que prefieren empezar en enero. Lucia descartó las propuestas de Claude
  por poco llamativas, y además: prueba gratis para quien no se presentó (**no quiere pruebas gratis, porque no se
  presentan**), «empieza ya, pagas enero» (es la oferta de Black Friday, que ya vieron), precio de 2026 bloqueado (**no
  hay subida prevista en enero**) y el cuadernillo de regalo (segmento pequeño). Cuentas de Claude: ≈ £43 por familia
  (medio enero £34 + semana de diciembre ≈ £9), LTV12 de £248 a ≈ £205, punto de equilibrio ≈ 12 familias adicionales;
  **solo como recuperación de pruebas ya pagadas, no en anuncios** (con el CAC de noviembre daría 2,6:1) y sin hacerse
  pública (para el primer trimestre mejora a Propósito 2027 sin compromiso). Diseño propuesto: código `ENERO50` (50 %,
  un solo cobro, caduca el 22 dic a las 12:00 UTC, tope de 250 usos, **sin** «solo primer pedido» porque ya pagaron la
  prueba), página propia generada desde la de Black Friday con `source=enero-50`, dos emails (16 y 21 dic) y un
  WhatsApp fuera de EE. UU. (17 dic) a las 496 familias que asistieron a una prueba desde el 1 oct y no tienen
  matrícula (278 de 0–30 días, 218 de 31–75, que solo reciben un email), 10 % de control; éxito ≥ 20 familias más que
  el control; revisión el 23 dic y el 15 feb (pago de febrero frente al 93 %). Datos nuevos (base, 14 dic): 612
  familias con prueba desde el 1 oct sin matrícula, 332 en EE. UU. (54 %); en octubre el 88 % de las familias que
  compraron lo hicieron en los 14 días siguientes a la prueba; motivos de no compra de noviembre (739 pruebas): no
  contestan 78, no asistieron 100, «más adelante» 40, precio o dinero 9; solo 1 de las 456 plazas creadas en diciembre
  empieza en enero; 138 de 1.103 matrículas con prueba enlazada son en el mismo grupo de la prueba. Stripe (14 dic): el
  código `PRIMERMES` (10 %, creado el 12 dic, caduca el 15) lleva 0 usos y tiene marcado «solo primer pedido»; los
  cupones no están limitados a un plan. «Tu plaza de enero» (propuesta del 7 dic) no llegó a salir. Sin comprobar: que
  el pago mensual cobre la mitad con código y cortesía juntos, que deje empezar el 4 ene y que el backend pueda limitar
  el código al plan mensual.
  **14 dic, más tarde (Lucia: «monta la página»):** página generada y probada en local, **sin subir**:
  `diluu.com/enero-50/` y `/enero-50-fr/` (generador en `~/workspaces/design-system/landings/enero-mitad-precio/`).
  Lleva el código puesto, los precios a la mitad con el normal tachado y un botón «¿Cuándo empieza?» (esta semana
  o el 4 de enero, mismo descuento); se cierra sola el 22 dic. Orden de puesta en marcha: cortesía
  `enero-50=2027-01-03`, cupón y código en Stripe, subir y recorrido en vivo sin pagar. Nada comprobado contra el
  backend real.

- **2026-12-11** · ***Aprendo a leer en español*: cuadernillo revisado por Claude** (≈ 18:00 Bali; PDF de Canva que
  subió Lucia; lista completa en la pestaña Lanzamientos del artefacto «Plan 2027 de Diluu»). **Hechos:** cubierta y
  **42 páginas** (no 40) de 7 × 10 pulgadas, a color; enseña por sílabas y cada frase solo usa letras ya vistas; letra
  de imprenta; sin audio. El código impreso es `LIBRO-LECTO-ES` y los dos QR (contraportada y página 41) llevan a
  `l.diluu.com/5CQD`, el enlace del panel: queda confirmado el código; falta probar una reserva. **Cuentas a 42
  páginas** (deja de ser tarifa fija: $1,00 + $0,08 por página): imprimirlo cuesta $4,36 y a $9,99 quedan **$1,63**
  (antes $1,79); £3,36 y £1,43; 3,75 € y 2,24 €. El precio de $9,99 se mantiene; quitar dos páginas daría 16 céntimos.
  **Propuestas sin aprobar:** (1) título **«Aprendo a leer y escribir en español»**: es la primera sugerencia de
  Amazon EE. UU. al escribir «aprendo a leer», es lo que el libro es (la mitad es escritura) y lo separa del «Aprendo
  a leer en español… Vol. 2» que ya existe; «cuaderno de lectoescritura», que va en la portada, no da sugerencias en
  EE. UU.; (2) edad en la ficha, 5–7 años (la portada dice «A partir de 5 años»), no 4–6; (3) doce correcciones, las
  principales: ficheros en el formato de Amazon (páginas sueltas; cubierta con sangre de 14,35 × 10,25 pulgadas), error
  de la página 35 («ca co cu ce ci» bajo «suenan igual»), «dos páginas por letra» solo vale para 11 letras, I y l
  iguales en las burbujas de vocales, nombres de los personajes sin presentar, «zumo» para un mercado con 311 de 718
  familias en EE. UU., y **QR con los audios en la página 1** (hoy el libro no da motivo para dejar el email). Dos
  pendientes nuevos: correcciones (Laura, 17 dic) y ficheros para Amazon (Victoria, 18 dic). Sin dato: cómo se
  hicieron las ilustraciones (Amazon pregunta por el uso de IA al subirlo).
  **Respuestas de Lucia (11 dic, por la noche, Bali):** título aprobado, **«Aprendo a leer y escribir en español»**;
  en la ficha, **de 5 a 7 años**; nombres de los personajes en la página 1 (Ana, Pepe y **Lulu, sin tilde**); **zorro
  en vez de zumo** (página 38: dibujo, sílabas «rro · zo» y frase «Zoe ve un zorro en el zoo.»); en la página 41,
  «para familias nuevas», una línea en inglés y créditos (© 2027 Diluu); petición de valoración en el diploma.
  **Las ilustraciones se hicieron con IA a partir de los personajes de Diluu:** al subirlo a KDP se declaran las
  imágenes como hechas con IA. Claude no puede editar el Canva: la hoja de cambios con el texto exacto (22 líneas, 9
  aprobadas) está en la pestaña Lanzamientos y la aplica Laura. Siguen como propuesta sin contestar: QR con los audios
  en la página 1, página 35 («ce ci» a la página de la Z), «dos páginas por letra», burbujas de la página 4,
  chistera, recuadro del código de barras y la línea bajo el título de la portada. El título del libro de francés se
  decide con el libro.
  **14 dic (Lucia):** «En cada doble página, una para repasar y otra para jugar» suena raro; propuesta nueva de Claude,
  sin contestar: contraportada «Con cada letra: repasar, leer y jugar.» y página 1 «En la página de la izquierda se
  repasa y se lee; en la de la derecha se juega.». Lucia plantea **quitar el inglés del libro** porque no se vende solo
  en países de habla inglesa. Opinión de Claude: sí, fuera del libro (contraportada, página 1 y las dos líneas nuevas de
  las páginas 41 y 42, que quedan en espera) y dentro de la ficha de Amazon y de la web del QR; único dato, 129 de las
  718 familias (18 %) no tienen el español como idioma de contacto. **Sin decidir.** El conector de Canva no aparece en
  la sesión de Claude Code: el cuadernillo sigue sin tocar.
  **14 dic, más tarde (Lucia): aprobadas la frase nueva** (contraportada «Con cada letra: repasar, leer y jugar.»;
  página 1 «En la página de la izquierda se repasa y se lee; en la de la derecha se juega.») **y quitar el inglés de
  todo el libro** (párrafo y «Ages 5+» de la contraportada, nota de la página 1; las líneas en inglés de las páginas 41
  y 42 no se añaden). El inglés queda en la ficha de Amazon y en la web del QR. **Canva conectado y leído:** el diseño
  `DAHdUnHY-8w` son 22 dobles páginas con una imagen plana por página (44 imágenes); lo único editable son los dos QR y
  el texto «LIBRO-LECTO-ES» de la página 41. Los textos no se pueden cambiar en Canva y parchear encima no queda
  limpio: la contraportada lleva degradado y la letra es Century Gothic, que no está en el ordenador de Lucia. Los
  cambios se hacen en el fichero de origen (lo tiene Laura; no está en Drive, ni en los artefactos, ni en este
  ordenador) y se vuelven a subir las páginas. Claude creó una copia de trabajo en Canva (`DAHdsnZrFjc`), sin cambios,
  que se puede borrar.
  **14 dic, por la tarde (Lucia):** la petición de valoración del diploma va en boca de Pepe: «¡Lo has conseguido! ¿Me
  ayudas a llegar a más niños? Cuenta en Amazon qué te ha parecido el cuaderno.» **Los dos PDF para Amazon entran en
  las instrucciones de Laura** (antes, pendiente de Victoria; sigue el 18 dic): interior de 42 páginas sueltas de
  7 × 10 pulgadas (7,125 × 10,25 si algo llega al borde) y cubierta en una pieza de 14,35 × 10,25 con lomo de 0,1, sin
  texto en el lomo y sin el recuadro blanco. Bloque nuevo «Entregable para Amazon» en la pestaña Lanzamientos.
  **14 dic, ≈ 19:30 Bali: Laura entrega los dos PDF y Claude los revisa** (Drive, `interior-…` y `cubierta-aprendo-a-leer-y-
  escribir.pdf`). Cumplen lo que pide Amazon: interior de **44 páginas** sueltas de 7 × 10 pulgadas (portadilla nueva, las
  42 y una en blanco; la portadilla hace que la página de repasar y la de jugar queden enfrentadas), 300 puntos por
  pulgada, margen mínimo de 0,43 pulgadas, sin sangrado; cubierta de 14,35 × 10,25 a 300 puntos por pulgada, lomo sin
  texto y hueco del código de barras libre. Los 12 cambios aprobados están hechos y los dos QR llevan a `l.diluu.com/5CQD`.
  **Un cambio antes de subirlo:** las zapatillas de la página 38 llevan el logotipo de Nike. La página 35 sigue igual
  (propuesta sin contestar). Con 44 páginas imprimirlo cuesta $4,52 y a $9,99 quedan **$1,47** (antes $1,63); libras y
  euros, sin recalcular. Sin comprobar: el previsualizador de Amazon y la copia impresa.
  **14 dic, ≈ 19:45 Bali (Lucia): la página 35 se queda como está** («ca co cu ce ci»): es para que practiquen las cinco
  vocales con cada letra. Se retira la propuesta de Claude. **Las zapatillas con el logotipo de Nike las cambia Laura**
  (Lucia, 14 dic, ≈ 22:15 Bali; pendiente nuevo con fecha 17 dic, puesta por Claude): es lo único que falta para subir
  los dos PDF a Amazon.
  **16 dic (Lucia empieza a subirlo a KDP).** Ficha, propuesta de Claude (bloque «Ficha de Amazon» en Lanzamientos):
  **subtítulo nuevo**, «Cuaderno de lectoescritura con Pepe: libro para aprender a leer y escribir con sílabas, para
  niños de 5 a 7 años» (KDP pide que coincida con la cubierta y la portadilla; sustituye al del 11 dic, que llevaba
  inglés; en papel, título y subtítulo no se cambian después de publicar); tienda principal Amazon.com; categorías del
  árbol de KDP leído el 16 dic: Children's Books › Education & Reference › Reading & Writing › Handwriting, Children's
  Books › Education & Reference › Language Study › Spanish y Education & Teaching › Schools & Teaching › Instruction
  Methods › Reading & Phonics; siete palabras clave validadas con las sugerencias del buscador; descripción con un
  párrafo final en inglés; publicación programada para el 8 ene 2027. **Claude in Chrome ya abre kdp.amazon.com** (el
  6 dic estaba bloqueado). El borrador no estaba guardado: Claude no rellenó nada en KDP.
  **16 dic, ≈ 18:40 Bali: libro subido y enviado a revisión** (Lucia; pendiente de aprobación para pedir las primeras
  copias). Estantería de KDP, leída por Claude: «In review», $9,99, título y subtítulo como la propuesta; autora «Miss
  Laura Nuñez Fernandez», quinta forma del nombre en la cuenta (en papel no se cambia después de publicar: el libro de
  francés tiene que llevar exactamente este). Queda un segundo borrador con el mismo título y sin cubierta, duplicado.
  Mientras está en revisión la ficha no se abre: **sin comprobar** categorías, palabras clave y si la salida quedó
  programada para el 8 ene o sale al aprobarse (≈ 19 dic). Interior: Laura dejó en Drive el 14 dic «interior libro sin
  nike.pdf» y Lucia marcó hechas las zapatillas; Claude no lo ha comparado con el del 14 dic (36,7 MB, el conector de
  Drive no lo descarga). Ayuda de KDP (16 dic): copias de autora desde un día después de la aprobación; con salida
  programada, desde «Release Scheduled» hasta cinco días antes, y la fecha programada no se puede mover; con el libro en
  revisión no hay copia de prueba. Pendiente nuevo: primeras copias pedidas y revisadas en papel (Lucia, 21 dic, fecha
  puesta por Claude); sustituye a la copia de prueba del 5 ene.

- **2026-12-11** · ***Aprendo a leer en español*: respuestas de Lucia y cambios en la herramienta** (≈ 17:30 Bali;
  artefacto «Plan 2027 de Diluu», versión 1796981164-9b8e y siguiente). **Decidido:** los alumnos reciben una muestra (y
  los audios); objetivos (≥ 100 copias y ≥ 15 valoraciones a 30 días) y tope de £150, OK; el código de prueba gratis es
  **el que Laura ha puesto en el libro** y va en pendientes. En el panel de «Enlaces y QR» existe desde el 10 dic
  `l.diluu.com/libro-lecto-es` con el código `LIBRO-LECTO-ES` (y `libro-lecto-fr` / `LIBRO-LECTO-FR`), creados por Daniel,
  que hoy llevan a `/trial-sp/` y `/trial-fr/`: **falta confirmar que son los impresos**. Consecuencias: no hace falta
  cupón en Stripe (es un código de prueba gratis de la plataforma); el QR se puede redirigir a `diluu.com/leer` sin
  reimprimir, así que la web ya no frena el envío a Amazon; desde el 11 dic las páginas de prueba aceptan `?code=`.
  **El libro es a color y tiene unas 40 páginas** (Lucia; Claude había supuesto 110 en blanco y negro). Tabla de KDP
  leída el 11 dic: color prémium de 24–40 páginas, tarifa fija de $4,20 en tamaño grande ($3,60 en pequeño), £3,24,
  3,61 €, C$5,26, A$6,42; regalía del 60 % desde $9,99 / £7,99 / 9,99 € / C$13,99 / A$13,99 y del 50 % por debajo.
  **Propuesta de precio (sin aprobar): $9,99 fijo, sin precio de lanzamiento** (£7,99 · 9,99 € · C$13,99 · A$13,99):
  deja $1,79 por copia; a $8,99 quedarían $0,30 y el mínimo es $8,40. A $11,99 serían 30 céntimos por página, el más
  caro del estante (los que más venden tienen 108–145 páginas a $9,99–11,99). El email del 28 ene deja de ser «últimos
  días a precio de lanzamiento». **Título (propuesta, sin aprobar):** se queda «Aprendo a leer en español» y las
  búsquedas van en el subtítulo («Mi primer libro para aprender a leer con sílabas, para niños de 4 a 6 años | Learn to
  Read in Spanish for Kids»); el de francés, en francés («J'apprends à lire en français», que sale en las sugerencias de
  Amazon.ca). Lo más buscado es «aprender a leer en español» y «libro para aprender a leer en español». **Se vende en
  todas las tiendas de Amazon** (EE. UU., Canadá, Reino Unido, zona euro, Suecia, Polonia, Australia y Japón): las 311
  y 178 eran el reparto de las familias, no un límite. **Herramienta:** una sola lista de pendientes (la pestaña
  Lanzamientos enseña el % y lo siguiente, sin casillas; Pendientes se filtra por lanzamiento); **Lucia puede cambiar la
  fecha de cualquier pendiente** (campo `f` del documento de `tareas`, manda sobre el fichero de datos; hitos y cuenta
  atrás del lanzamiento la siguen); **las webs por desarrollar llevan su brief** (`web.brief`, desplegable con botón de
  copiar; el de `diluu.com/leer` está escrito); estudios de precio y de título dentro del lanzamiento. Tres pendientes
  nuevos (confirmar código y QR, 14 dic; redirigir el QR, 8 ene; muestra y audios, 15 ene). Sin ver todavía: el libro
  (tamaño de página, audio, método) y la ficha del título casi igual.
  **Precio aprobado (Lucia, 11 dic, ≈ 17:35 Bali): $9,99 fijo, sin precio de lanzamiento.** En el resto de tiendas, el
  umbral del 60 %: £7,99 · 9,99 € · C$13,99 · A$13,99 · 110 kr. Si del día 31 al 90 se vende ≥ 1 copia al día, se
  propone probar $10,99. Queda abierta una decisión del lanzamiento: el título.

- **2026-12-11** · Herramienta SEO Diluu **v57** y «listo» de la comparativa de español (Lucia, OK ≈ 16:35 Bali; publicada a
  las 16:39 Bali, versión 1796978362-f1f5). Bárbara paró tras cuatro rondas de «Revisar con Claude» (84/100 con el listón
  en 85): el revisor pedía en español una sección que la ronda 2 mandó acortar en inglés, quitar «Diluu es nuestra
  escuela», un enlace externo y `?lang=es` en el botón. Tenía razón en los tres puntos que no aplicó; el fallo era del
  revisor. **Causas:** cada ronda empezaba de cero; aplicaba «una sola mención a Diluu» a una comparativa; convertía lo
  opcional en cambio pedido; y su lista de posts estaba desfasada (faltaban 12 en inglés: marcaba como 404 un enlace que
  responde 200). **Cambios:** el brief manda sobre los criterios generales (no se piden secciones fuera de su esquema ni
  búsquedas del otro idioma); el revisor recibe lo que pidió en la ronda anterior y no puede pedir lo contrario; campo
  nuevo «qué no has aplicado y por qué» (campos `ronda` y `noAplicado` en `revisiones`); criterio propio para
  comparativas (la frase de parte interesada es obligatoria y no se cuentan menciones); regla del botón de prueba tal
  como está en el CLAUDE.md del blog; a la tercera ronda con cambios, Bárbara para y escribe a Lucia por Slack; lista de
  posts tomada del repo del blog (45 EN, 44 ES, 44 FR; hay que refrescarla cuando se publiquen posts nuevos). Probado
  sobre lo publicado con un modelo aparte: 90/100 y «listo». **Decisiones de contenido:** en una comparativa, «Diluu es
  nuestra escuela» va en la entradilla (como en la de francés) y las preguntas frecuentes que piden nombres de escuelas
  nombran a Diluu y a las demás; no se enlaza a competidores. `revisiones/a5` → ok (revisora Lucia) con lo que Bárbara
  tiene que dejar antes de publicar: puntos 2, 4 y 5 como los tiene, frase de parte interesada de vuelta a la
  entradilla, pregunta de Latinoamérica como estaba y la frase «Son nuestras clases… en Diluu, Preply…» corregida.
  Pendiente: que el informe de la página (`scripts/informe-revision.py`, repo del blog) dé el código HTTP de cada enlace,
  para no depender de una lista.

- **2026-12-11** · **Portugués sin tope de gasto** (Lucia, ≈ 00:35 Bali; deja sin efecto el tope de £3.000 de la ficha
  del 24 nov y el «no cambia» de la entrada de abajo): «distribuiremos el gasto total de todas las campañas según veamos
  dónde conseguimos pruebas más baratas». Arranca a £20 + £20 al día y rige la regla de tres tramos. Avisos de Claude:
  (1) comparar con la misma vara, gasto de la campaña ÷ pruebas de Stripe con su utm: así Meta salió en noviembre a
  ≈ £65 por prueba (£19.169 ÷ 297), no a los £27–42 del registro, que cuentan también las pruebas orgánicas; (2) prueba
  barata no es familia barata: portugués no tiene conversión medida y a £45 por prueba con el 45 % de español la familia
  sale a £100 de medios (2,3:1). **Propuesta sin aprobar:** portugués no pasa de £40 al día hasta tener ≥ 30 pruebas con
  14 días y su conversión propia, y los £3.000 pasan de tope a punto de lectura (£3.000 gastados o 6 abr, lo que llegue
  antes). Ojo: el guardrail de CLAUDE.md pide presupuesto máximo en todo experimento; métrica y revisión no cambian.
  **Email de portugués** (Lucia): solo a las familias activas; la prueba gratis se da con el código de referido de su
  panel. Por comprobar antes del 23 dic: que el código propio valga para la familia que lo tiene y qué pasa con los 30 $.

- **2026-12-11** · **Portugués: dos campañas, EE. UU. y Europa, a £20 al día cada una** (Lucia, ≈ 00:30 Bali), para
  comparar el coste de adquisición en vez de elegir los países solo con datos de emigración; marcó el pendiente en el
  artefacto con esa nota. El tope de £3.000 no cambia: a £40 al día dura 75 días (≈ 20 mar si se enciende el 5 ene; llegar
  al 31 mar pediría ≈ £3.440). Con £1.500 por campaña salen ≈ 33 pruebas pagadas y ≈ 15 familias por lado: se compara el
  coste por prueba pagada de Stripe y solo vale una diferencia grande; nada antes de 14 días. **Sin Asia ni Australia**
  (propuesta de Claude; Lucia planteó Europa con Asia y Australia): en francés las colas de 13 países costaron ≈ £150
  por prueba frente a £78–100 en Reino Unido y EE. UU. (22 sep–21 oct), Australia no se sirve mezclada (error 3858810)
  y Japón pide franja horaria propia. **Sin confirmar: la lista de países de Europa**; propuesta, Reino Unido, Alemania
  y España (Itamaraty, informe consular de 2025: 190.000, 187.090 y 196.990 brasileños; Italia 159.200, Francia 95.000;
  Portugal, 628.000, fuera). Sin dato: CPM de España y si Ads Manager sigue ofreciendo «vivió en Brasil».
  **Email a todas las familias a principios de enero** (Lucia): sacamos portugués, invitación a una prueba gratis y
  recordatorio de que con su código de referido las familias amigas tienen la prueba gratis. Fechas puestas por Claude:
  preparado el 23 dic y envío el 7 ene. Por resolver: cómo se da la prueba gratis a una familia que ya es alumna (la
  prueba cuesta 3 € o 4 $; solo la referida es gratis) y si «todas las familias» son las 2.016 activas o también
  exalumnos y leads (a estos les cuenta como uno de los 3 emails de la ventana del 5–17 ene). Ficha, plan y artefacto
  «Plan 2027 de Diluu» actualizados.

- **2026-12-11** · ***Aprendo a leer en español*: estrategia de lanzamiento, pendiente de Lucia** (≈ 00:45 Bali;
  docs/planes/libro-aprendo-a-leer-espanol-lanzamiento-2027-01.md). Datos nuevos (base de producción, 11 dic): **718
  familias activas** con un niño en español 4–6 o en lectoescritura (EE. UU. 311, Reino Unido 178; contacto en español
  589); por fecha de nacimiento, casi la mitad de los alumnos del programa «4–6» tendrá 7–8 años en enero; 617 familias
  probaron español 4–6 en 12 meses sin matricularse. Estante (3 dic): un independiente del 2 oct con 4 valoraciones ya
  vende ≈ 2,3 al día porque su título repite la búsqueda. **Propuesta:** libro vivo en Amazon el 8 ene sin anunciar,
  primeras lectoras del 11 al 17 y **lanzamiento el martes 19 ene** (después de «Propósito 2027» y de la ventana de
  retargeting): profes en clase, tres emails a las 718, WhatsApp fuera de EE. UU., boletín del 21 ene y tres reels;
  $9,99 hasta el 31 ene y $11,99 después (si es en blanco y negro); muestra y audios gratis para los alumnos, el libro
  en Amazon; QR a una dirección propia (`diluu.com/leer`) con audios a cambio del email y prueba gratis con código;
  tope £150 (Amazon Ads £100 desde el 1 feb, con ≥ 10 valoraciones). **Objetivos propuestos:** ≥ 100 copias y ≥ 15
  valoraciones a 30 días (19 feb); ≥ 1 copia al día entre el día 31 y el 90, ≥ 30 valoraciones, ≥ 15 % de emails y ≥ 3
  pruebas con el código (20 abr). Sustituirían a «≥ 30 valoraciones y ≥ 60 copias el primer mes», que exige que valore
  una de cada dos copias. Veredicto de Claude: el lanzamiento no trae familias nuevas; la cola (1–2 copias al día)
  serían ≈ 3–7 al año. **Avisos:** Amazon sugiere «aprendo a leer en español learning to read in spanish vol.2» (título
  casi igual, sin verificar: Amazon bloqueado en Claude in Chrome y curl recibe fichas recortadas); Claude no ha visto
  el libro (páginas, color, audio); las normas de Amazon no dejan dar nada a cambio de valoraciones ni que valoren
  profes o equipo.
  **Lucia (11 dic, ≈ 00:55 Bali): fechas y canales, al plan** (libro vivo el 8 ene, primeras lectoras del 11 al 17 y
  lanzamiento el martes 19 ene; tres emails a las 718, un WhatsApp fuera de EE. UU., boletín del 21 ene, tres reels y
  Amazon Ads de £100 desde el 1 feb con ≥ 10 valoraciones); **hay que crear la web `diluu.com/leer`** (encargo a Daniel
  el 18 dic, publicada el 5 ene); y **el plan de cada lanzamiento vive en la herramienta, no en un documento aparte:**
  pestaña nueva «Lanzamientos» del artefacto «Plan 2027 de Diluu» (`lanzamientos` en dashboard/plan-2027-data.js; sus
  pasos y decisiones son las tareas y decisiones con `l: '<id>'`; versión 1796920878-3b0e). Añadidos 18 pendientes con
  fecha y 5 decisiones abiertas: qué reciben los alumnos, precio, código y cupón, objetivos y tope, y título. El
  documento de docs/planes queda como fuente de los datos y del razonamiento.

- **2026-12-11** · **Libros de enero y febrero, cambiados** (Lucia, ≈ 00:10 Bali). **Enero: *Aprendo a leer en español*
  (4–6 años) y *Aprendo a leer en francés* (4–6 años)**; **febrero: *Learn Spanish with Pepe*, relanzado** (antes: Pepe
  en enero y *Aprendo a leer en español* en febrero). El de francés es un título nuevo: no estaba en la lista del 3 dic
  ni entra en la prueba de cuadernos del 24 nov (tope £1.200, dos cuadernos de español), y la ficha de francés para
  Canadá sigue sin aprobar. Fechas puestas por Claude con la regla de las tres semanas: los dos de enero aprobados en
  KDP el 8 ene para estar a la venta antes del 31 ene; Pepe (solo subir el PDF) el 31 ene. **Los dos cuadernos ya están
  escritos; falta publicarlos** (Lucia, ≈ 00:25 Bali; Claude había supuesto que estaban sin escribir). Por comprobar qué
  queda de la publicación: interior y cubierta en el formato de KDP, página «Para familias» con el QR y el código de
  prueba gratis, ficha (título, subtítulo, siete palabras clave, categorías, descripción, precio) y copia de prueba.
  Plan y artefacto actualizados.
  **Artefacto «Plan 2027 de Diluu»** (Lucia lo pide): cada pendiente admite una nota («+ Nota»; se guarda en el mismo
  documento de la colección `tareas`, campos `nota` y `notaCuando`) y la pestaña Pendientes lleva una barra de progreso
  del año, una casilla por mes que se cierra al completarlo y confeti al marcar. La skill registro-semanal lee las notas.

- **2026-12-11** · **Guía para padres en PDF: pasa de enero a marzo** (Lucia, ≈ 00:05 Bali). Los anuncios van del 1 al
  28 mar 2027 (antes 12 ene–8 feb) y la revisión el 27 abr (antes 10 mar); tope de £500 y métrica de éxito sin cambios.
  Motivo: el plan 2027 solo recogía encender los anuncios; la guía no tiene título, portada ni responsable (≈ 20 h) y
  enero ya lleva cinco arranques (campaña de enero, portugués, ventana de retargeting, Threads y Demand Gen). Es además la
  prueba de menos retorno esperado (≈ 170 registros y 6–8 familias; aun cumpliendo, £67–83 por familia frente a £68 de
  Meta en noviembre). Fechas puestas por Claude: texto, portada y registro en Brevo el 19 feb; cartel de portada y vídeo
  corto el 26 feb. **Sin asignar quién la escribe**; propuesta: primer encargo de la persona de marketing (decisión del
  15 ene). Ficha, plan y artefacto «Plan 2027 de Diluu» actualizados. Sale del repaso de creatividades de enero del
  10 dic: español cubierto; en francés falta el vídeo sin fecha que releva al 167 (pedido a Morgane para el 21 dic); en
  portugués hay 2 vídeos y 4 carteles y `/trial-pt/` da 404.

- **2026-12-10** · **Regla de gasto de paid en tres tramos, aprobada** (Lucia, ≈ 23:00 Bali; sustituye a la regla de
  £50 / £65 del 2 oct y del 2 nov y a los techos del 10 dic por la tarde). Sin techo fijo de gasto; el mínimo es un
  LTV:CAC de 3:1. Con el CAC de medios por suscripción nueva viva de Stripe: **≤ £65 → se puede subir, como mucho un
  20 % por semana; entre £65 y £73 → mantener; > £73 → bajar un 15 %.** £73 es el 3:1 con LTV12 £248 y £10 de ventas
  por familia: el umbral se recalcula cada vez que la revisión mensual cambie el LTV. Noviembre (£68; 3,2:1) queda en
  «mantener». Motivo de los tramos: la familia marginal cuesta más que la media (Q3 2026: £86, 2,6:1) y el LTV12 lleva
  sin recalcular desde el 4 nov. CLAUDE.md y la skill registro-semanal, actualizados.

- **2026-12-10** · Plan 2027: **doce respuestas de Lucia** a las decisiones pendientes (≈ 22:40 Bali; detalle en las
  secciones 3, 4, 5, 7 y 8 de docs/planes/plan-2027-objetivo-8000.md).
  (1) **Paid sin techo fijo mientras la adquisición sea rentable: LTV:CAC ≥ 3:1** («mientras la adquisición sea rentable
  no hace falta que pongamos un techo»). Deja sin efecto el techo de enero de £30.000 y los techos trimestrales
  (£95k / £90k / £122k / £97k) aprobados esa tarde. Con LTV12 £248 y £10 de ventas, 3:1 = CAC de medios de Stripe ≤ £73;
  noviembre (£68) da 3,2:1. **Aprobado después (entrada de arriba), propuesta de Claude:** subir sin techo con CAC ≤ £65, mantener entre £65
  y £73, bajar un 15 % por encima de £73 y no subir más de un 20 % por semana (la familia marginal del Q3 costó £86,
  2,6:1; el LTV12 es del 4 nov y con 6,5 meses pagados en vez de 7,3 el 3:1 serían £64). Aviso: la revisión
  mensual de noviembre no está en docs/registros, así que el LTV no se ha recalculado desde el 4 nov.
  (2) **Portugués de Brasil; mercados principales, EE. UU. y Europa.** Falta elegir los países de Europa con datos.
  (3) **Orgánico:** español y portugués arrancan en enero y francés en marzo. **Daniela lleva el de español y Evelyn el de
  portugués.** Ver el plan con Daniela el mar 15 dic y con Evelyn el mié 16 dic; el de francés, el lun 15 feb (fechas
  puestas por Claude). Cambia el plan del 3 dic (francés desde el 5 ene y sin cuentas de portugués antes del 6 abr). Por
  confirmar: tope de £1.500, creadoras, TikTok y quién lleva el francés.
  (4) **Italiano: ficha no aprobada.** A finales de marzo se revisa el presupuesto y se busca una candidata que adapte el
  contenido de las clases y cree contenido para anuncios; campañas en mayo. Sin lista de espera en marzo.
  (5) **Aprobado:** tres ventanas de retargeting (5–17 ene, 23 ago–12 sep, 22–29 nov) con 3 emails y 1 WhatsApp como
  máximo y grupo de control del 10 %; recordatorios de la prueba por SMS en EE. UU. (tope £100, encargo a Daniel) y
  casilla de consentimiento de SMS en el pago de la prueba; tests de ChatGPT (£600, 15 feb–14 mar), Microsoft Ads (£400,
  abril) y Reddit (£300, 1–14 jun); una familia amiga gratis en cada evento para las familias alumnas.
  (6) **Libros, Victoria; eventos, Laura,** que deja definido el plan de eventos el **10 ene 2027** (sugerencias de
  temática en la sección 5 del plan). **Entrada: 5 € por evento, con la clase de prueba de regalo.** **Código de los
  libros: clase de prueba gratis, uno por título.**
  (7) **Persona de marketing:** en enero se decide si se le ofrece a Marta (llevó Black Friday y funcionó) o se publica
  la vacante.
  (8) **WeChat y otras plataformas chinas: no** (respuesta de Claude a la pregunta de Lucia): 4 familias activas en China
  de 2.016 y 4 pruebas en doce meses (Japón 15 y 40; Singapur 7 y 15); llega a público de habla china, exige entidad o
  agencia en China y página en chino, y las agencias hablan de campañas mínimas de ≈ 50.000 CNY (sin cifra oficial).

- **2026-12-10** · Plan 2027, segunda parte: las trece líneas que faltaban y el seguimiento (Lucia las pide ≈ 22:00 Bali;
  sección 7 de docs/planes/plan-2027-objetivo-8000.md). **Todo es propuesta pendiente de OK** salvo lo ya aprobado.
  (1) **Seguimiento: artefacto, no Notion.** «Plan 2027 de Diluu» (https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV;
  fuente dashboard/plan-2027.html + plan-2027-data.js) pasa a tener cuatro vistas: cómo vamos (cinco cifras con semáforo,
  senda objetivo/suelo/real, tabla mes a mes), pendientes con fecha y casillas (59; se guardan en la base del artefacto,
  colección `tareas`), 26 líneas con su estado y el calendario. Lo actualizan registro-semanal (`hoy`) y revision-mensual
  (`real` del mes); las dos skills llevan el paso.
  (2) **Dato nuevo: en EE. UU. no se presenta el 19,0 % de las pruebas** (157 de 828 con resultado, sep–nov) frente al
  10,6 % en Reino Unido y el 10,3 % en el resto; EE. UU. es el 48 % de las pruebas. **Meta no entrega plantillas de
  marketing de WhatsApp a números de EE. UU.** (41 % de las familias activas, 33 % de los exalumnos). Propuesta: recordatorios
  de la prueba por SMS en EE. UU. (encargo a Daniel; éxito ≤ 12 %, tope £100, 4 semanas) y casilla de consentimiento de
  SMS en el pago de la prueba desde enero.
  (3) **Retargeting en tres ventanas** (5–17 ene, 23 ago–12 sep, 22–29 nov) a 2.191 familias con prueba sin matrícula,
  1.737 exalumnos y ≈ 6.400 leads: máximo 3 emails y 1 WhatsApp por familia y ventana, grupo de control del 10 %, éxito
  ≥ 40 altas por ventana y ≤ 0,8 % de bajas de la lista. Referencia: BF 2026 recuperó 43 familias; RTG26 quemó la lista
  (clic del 3,3 % al 0,6 %, 239 bajas, 11 altas).
  (4) **Plataformas nuevas, por orden:** ChatGPT (£600, 15 feb–14 mar, ≥ 12 pruebas pagadas a ≤ £45; el tráfico orgánico de
  ChatGPT da 49 eventos clave por 100 sesiones), Microsoft Ads (£400, abril, prueba sin marca ≤ £60) y Reddit (£300,
  1–14 jun, ≥ 6 pruebas a ≤ £50). **Campaña de alcance en TikTok: no** (el test falló por retención). Pinterest, Nextdoor,
  Snapchat, Spotify y Quora, no en 2027.
  (5) **Google Ads:** ≈ £15–18k en el año, sin subir mientras la prueba sin marca cueste más de £90 (noviembre: £146);
  marca, francés y búsqueda de portugués e italiano dentro de sus fichas.
  (6) **Referidos:** 5 altas de 25 en el trimestre con 905 familias con código y solo 8 que refieren. Propuesta: invitar
  gratis a una familia amiga a cada evento, compartir en un toque, pedirlo tras la cuarta clase y probar el libro del mes
  como incentivo; éxito ≥ 15 altas al mes en junio.
  (7) **Persona de marketing:** 2027 añade ≈ 150–170 h al mes (estimación sin medir): decidir el 15 ene, incorporación en
  febrero, £1.500–2.000 al mes (23–31 familias a £65). **YouTube:** hoja de títulos, descripciones y etiquetas de los 63
  vídeos, en dos tandas (15 y 31 ene), con OK de Lucia a la hoja. **Email:** cinco automatizaciones el 31 ene y un solo
  boletín al mes (libro y evento). **Libros como canal:** QR a material gratuito a cambio del email y código por título.
  (8) Si todas las líneas cumplen su meta suman ≈ 600–700 familias al año (≈ 1.100–1.250 plazas), un tercio de las ≈ 3.050
  plazas que separan el suelo del objetivo: son metas, no previsión. Sin dato: altas por segmento de los emails de BF,
  consumo real de SMS, si ChatGPT sirve ya anuncios en Reino Unido, y horas reales del trabajo nuevo.

- **2026-12-10** · **Objetivo 2027: 8.000 plazas activas el 31 dic 2027** (Lucia, por la noche, Bali; antes 6.000), con **portugués en
  enero e italiano en mayo**, **un libro al mes** promocionado a la audiencia propia y **un evento cada mes y medio** (gratis
  para alumnos, de pago para quien no lo es). Plan y calendario mes a mes en docs/planes/plan-2027-objetivo-8000.md; página
  para el equipo en https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV (fuente dashboard/plan-2027.html).
  (1) **Qué exige** (`scripts/modelo-plazas-2027.cjs --objetivo 8000 --inicio 3300`, apertura supuesta 3.300): ≈ 11.300 plazas
  vendidas con pérdida del 8,5 % (≈ 940 al mes, +83 % sobre las 513 de may–nov 2026; mejor mes, 649), ≈ 10.450 con 7,5 % y
  ≈ 12.200 con 9,5 %. Hitos: 4.950 (31 mar), 5.950 (30 jun), 7.550 (30 sep), 8.200 (30 nov). Paid ≈ £404k a CAC £65
  (£466k a £75, £534k a £86) frente a los ≈ £290k aprobados el 24 nov, que con la apertura nueva llevan a ≈ 6.150.
  (2) **Veredicto de Claude:** no se sostiene como compromiso con los datos de 2026; sí como objetivo con 6.000 de suelo.
  El CAC de medios de noviembre fue ≈ £68 con £20,3k de paid (Stripe: 321 suscripciones nuevas, 299 vivas el 10 dic;
  Meta £19.169 y Google £1.126), ya por encima de la regla; la pérdida medida del 2 oct al 10 dic es ≈ 9,1 % al mes
  (1.147 plazas nuevas, stock de 2.882 a 3.386); portugués e italiano juntos aportarían 350–700 plazas el 31 dic (supuesto
  con el precedente del francés: 192, 393 y 962 plazas al acabar sus tres años).
  (3) **Italiano en mayo** cambia la propuesta del 25 nov (grupos en junio, campaña en septiembre, condicionado a
  portugués). Ficha propuesta, **pendiente**: lista de espera 1 mar–30 abr (£500; puerta el 15 abr, ≥ 100 familias),
  grupos el 3 may, £3.000 de medios hasta el 31 jul, éxito = prueba pagada ≤ £45 y ≥ 25 familias, revisión el 10 ago.
  (4) **Libros y eventos: hay que hacer la estrategia** (entrega propuesta: 18 dic). Dato de partida: doce títulos a ≈ 1
  copia al día son ≈ 40 familias al año; no hay ningún dato de demanda de eventos. Propuesta: una sola responsable de
  «libro y evento del mes»; orden de los doce libros y ocho fechas de evento (13 feb, 20 mar, 24 abr, 5 jun, 17 jul,
  28 ago, 16 oct, 4 dic); el primero, Carnaval, como experimento (£300; ≥ 150 familias alumnas, ≥ 40 entradas de pago,
  ≥ 25 % con prueba en 14 días; revisión 1 mar). El libro mensual sustituye a la puerta del 31 jul como límite de títulos.
  (5) **Aprobado por Lucia (10 dic, 21:54 Bali): suelo 6.000 y objetivo 8.000.** Los ≈ £290k de paid pagan el suelo; el gasto
  por encima solo se libera mientras el CAC de medios de Stripe sea ≤ £65, con el techo trimestral de la senda de 8.000
  (£95k / £90k / £122k / £97k, ≈ £404k en el año). Si el CAC pasa de £65, manda la regla (−15 %), no el objetivo.
  **Sigue pendiente de Lucia:** enero a £30.000 si la prueba pagada cuesta ≤ £35 las dos primeras semanas; ficha de
  italiano; responsable y horas de libros y eventos; variante de portugués; precio de la entrada. Primera revisión del
  objetivo: 6 abr 2027 (con < 4.600 plazas el 31 mar, el año apunta a ≈ 7.000 o menos). Datos nuevos: 2.016 familias
  activas (979 con una plaza), 3.753 con alguna matrícula, 13.306 contactos en Brevo; noviembre, 531 plazas nuevas.

- **2026-12-09** · Herramienta SEO Diluu **v56** (Lucia, OK; publicada a las 16:55 Bali, versión 1796806505-2f2e). Bárbara
  entendió que el viernes 11 entregaba el «artículo 1» (era el primero de los cuatro ya publicados que lista el encargo de las
  9 vías): el encargo no existía como paso, solo en «Preguntas para ti». Cambios: paso el viernes 11 dic «Entrega el plan de
  distribución en 9 vías» (solo el plan, una página) y el viernes 18 dic «Entrega la propuesta para los 4 artículos»; la
  comparativa de español la publicó el martes 8 dic (EN y ES, comprobado con curl), una semana antes del plan, así que la
  revisión con «listo» y la indexación se adelantan al jueves 10 dic y la semana 9 lleva `publicado: "8 dic"`; el tema del
  jueves deja de llamarse «Pasarlo a Lucia y enlaces» y el paso de seguimientos ya no invita a contactos nuevos (60 min);
  dos reglas nuevas de Peter. Subida al repo el mismo día, después de integrar los 4 commits que la nube había
  subido a `origin/main` (v53–v55) y de subir los análisis, planes y decisiones que llevaban sin commit en local desde
  noviembre. Regla: antes de tocar la herramienta desde local, `git fetch` y partir de `origin/main` y de la versión viva.

- **2026-12-07** · SEO, seis OK de Lucia (noche, Bali):
  (1) **Sin contactos nuevos de enlaces en diciembre**: 87 sitios contactados en 7 semanas (plan: 5 por semana) han dado 0 menciones de 3
  y 9 fichas; el trabajo de enlaces se limita a seguimientos y a cerrar las conversaciones abiertas. Los pasos «Cinco contactos nuevos»
  y «Añade sitios» quedan resueltos las semanas del 7 y del 14 dic; se revisa en enero.
  (2) **La rutina del domingo cierra sola los «Sin respuesta»** (14 días tras el seguimiento 2; en la skill seo-lunes). Hoy, 8 tarjetas.
  (3) **Artículos solo de compra o comparativas** desde enero (GA4, 8 sep–6 dic: páginas de clases 613 sesiones → 265 eventos en
  /french-classes-for-kids; artículos 1–4, 2 eventos). Confirma la decisión del 9 nov; la lista de enero se hace con ese criterio.
  (4) **Comparativa de francés: título y meta nuevos** (28 días en posición 10,3, 15 impresiones, 0 clics; Search Console oculta las
  búsquedas). Título «Online French Classes for Kids: 4 Options & Prices (2026)»; lo cambia Bárbara desde la sesión del blog (texto en
  «Preguntas para ti»). Lectura el 8 ene 2027.
  (5) **El plan de distribución en 9 vías ocupa las horas de los contactos nuevos.**
  (6) **Notion del plan de distribución**: Bárbara lo entrega en su Notion o en el de heyspanishuk, compartido con Lucia.

- **2026-12-07** · SEO, decisiones de Lucia tras el registro de la semana 49 (tarde, Bali):
  (1) **Artículos 4 y 3 con «listo»**: Claude revisó las cuatro URL publicadas (title, meta, canonical, hreflang, H1–H3, FAQ con schema,
  enlaces internos todos 200, prueba a 3 € / 4 $, sin corchetes ni FLAM) y no falta nada que impida cerrarlos; `revisiones/a3` y `a4` → ok.
  Mejora menor apuntada: el A4 ES no enlaza las páginas de francés por edad.
  (2) **Datos de empresa para directorios, confirmados**: Unit A, 82 James Carter Road, Mildenhall, IP28 7DE, Reino Unido · +44 7784 628261 ·
  partnerships@diluu.com. Se dan en cualquier directorio gratuito que los pida (020.co.uk: correo para Keith en la tarjeta). Sustituye a
  la regla del 29 nov de rechazar los directorios que exigen dirección.
  (3) **Peter: cuando no sabe o la decisión es de Lucia, manda a Bárbara a preguntarle a Lucia por Slack** con el mensaje ya redactado
  (regla en `D.peter.reglas`; el aviso del chat dice «Esto lo decide Lucia: escríbele por Slack»).
  (4) **HTML v54**: el paso del jueves «Lee el brief de la siguiente pieza» enseña ya el brief y las búsquedas de la pieza; la lista de
  páginas de clases de «Revisar con Claude» pasa de 8 a 39 (todas las del sitemap estático: por edad, herencia, preescolar y
  lectoescritura, en EN, ES y FR).
  (5) **Plan de distribución en 9 vías: Bárbara lo entrega en una página de Notion** (cambia el «documento» de esta mañana; si no tiene
  acceso al Notion de Diluu, lo pide por Slack; la decisión del 13 oct de que Bárbara no usa Notion sigue para el trabajo diario).
  (6) **Lectura de las IA por API**: no se puede lanzar desde la nube (el entorno no tiene `OPENAI_API_KEY`, `GEMINI_API_KEY` ni
  `PERPLEXITY_API_KEY`); se ejecuta en local (`node scripts/ia-respuestas.cjs`) o se añaden las tres claves al entorno `diluu-meta-ads`.

- **2026-12-07** · Encargo nuevo a Bárbara (Lucia, por Slack y por la herramienta): **plan de distribución de contenidos en 9 vías**
  (LinkedIn, YouTube, Reel, Carrusel, grupos de Facebook, Stories, email, ficha de Google y TikTok) y **propuesta pieza a pieza para los
  4 artículos publicados** (A1 aprender español en casa, A2 apps, A3 entiende pero no habla, A4 francés en casa). Fechas propuestas por
  Claude: plan el viernes 11 dic, propuesta el viernes 18 dic; la comparativa de español (15 dic) va antes. Entrega: documento cuyo enlace
  pega en la nota del día; medición por `utm_source=<vía>&utm_medium=social&utm_campaign=<articulo>` en GA4. Puesto en «Preguntas para ti»
  (preguntasLucia 2026-12-07-05), en `D.tareas`, en las notas de las semanas 8 y 9 y en las reglas de Peter (artefacto v53).

- **2026-12-07** · Ofertas para facturar en diciembre: análisis y propuesta, **pendiente de Lucia** (00:50 Bali;
  docs/analisis/ofertas-diciembre-2026-12-07.md). Datos: 3.386 plazas activas el 6 dic y 648 altas en el trimestre (objetivos
  3.100 y 700: diciembre ya no los decide). Black Friday con «diciembre gratis»: 121 altas del 24 nov al 1 dic (61 con
  cortesía hasta el 3–4 ene; 75 los 8 días anteriores), £54 de Meta por alta (antes £71); pagaron enero por adelantado. La
  caja cae en diciembre por la pausa (2025: −26 % frente a noviembre; con noviembre de 2026 en £143,4k serían ≈ £37k menos).
  Veredicto de Claude: **tarjeta regalo, no este año** (sin producto en Stripe ni landing; quedan 16 días); **no repetir
  «diciembre gratis» con ese nombre**, sino «tu plaza de enero» (pagas enero hoy, clases hasta el 23 dic de regalo; misma
  cortesía) solo a quien ya hizo la prueba y a exalumnos, del 9 al 20 dic, sin medios extra (≈ £2,5–4k); y **prepago de la
  base** (trimestral y anual 2027: 1.916 familias pagan cada 4 semanas, 88 trimestral, 7 anual), la única palanca del tamaño
  del hueco (≈ £10–25k adelantados). Sin dato: qué pasó con el trimestral de BF para familias activas (solo 8 suscripciones
  antiguas en trimestral desde el 21 nov), si el checkout deja empezar en enero (ninguna de las 444 plazas nuevas desde el
  16 nov empieza más de 14 días después) y la demanda de la tarjeta regalo.
  **Lucia (≈ 01:00 Bali):** el trimestral de BF para familias activas no funcionó bien (se retira el prepago trimestral);
  la tarjeta regalo se puede montar en un día con Claude y lo que falta es dato de demanda (propuesta: venderla como test a
  la base el 10 dic, éxito ≥ 15 tarjetas el 20 dic, £0 de medios); y pide el to-do de «Tu plaza de enero» para sacarla
  adelante (sección 5 del análisis). Ojo: desde el 14 dic ya estaba decidida «Propósito 2027» (trimestral, proyecto FACEBOOK
  ADS, 30 nov); «Tu plaza de enero» es el puente del 9 al 13 dic y falta decidir si conviven después.

- **2026-12-06** · KDP, prueba de precio de *El Mundo Mágico* ($16,99 / £12,99): **sin aplicar** (≈ 11:00 Bali). La tarea
  programada `kdp-precio-mundo-magico` no pudo abrir kdp.amazon.com: Claude in Chrome respondió «This site is not
  allowed due to safety restrictions» antes de cargar el Bookshelf. No se leyó el estado de revisión ni se tocó ningún
  precio; los dos libros en papel siguen como el 4 dic ($20,25 / £16,25 el español, `C4DKPBFA68A`; $22,48 / £14,24 el
  bilingüe, `J4SWEYHE0CE`). No se reprograma: el bloqueo se repetiría. Pendiente de Lucia: cambiar el precio a mano en KDP
  (Pricing de cada libro, Expanded Distribution desmarcada, mínimos $16,47 / £12,48) o lanzar la tarea desde una sesión
  con ella delante. La revisión de la prueba será 60 días después de que el precio esté vivo.

- **2026-12-04** · KDP: los siete borradores de los libros de Pepe, enviados a publicación (≈ 18:05–18:40 Bali;
  docs/planes/kdp-fichas-pepe-propuesta-2026-11.md). **Lucia declara que no se usó IA** en textos, ilustraciones ni
  traducciones (libros enviados a KDP entre mayo de 2020 y octubre de 2022); marcado «No» en los siete. En revisión
  («Live · Updates in review», hasta 72 h) los cuatro libros en papel y los tres Kindle, con tienda principal EE. UU.,
  categorías infantiles, siete palabras clave y descripción nueva; precios sin cambios.
  **Expanded Distribution quitada en los dos libros en papel de *El Mundo Mágico*** (Lucia, OK): con ella el mínimo de
  KDP (£18,72; $24,70) quedaba por encima del precio y no dejaba publicar; la regalía que KDP mostraba por ese canal era 0.
  Sin ella los mínimos son $16,47 y £12,48. **Prueba de precio aprobada (Lucia, ≈ 19:00 Bali):
  $16,99 en Amazon.com y £12,99 en Amazon.co.uk** en esos dos libros (antes $20,25 / £16,25 el español y $22,48 /
  £14,24 el bilingüe). Regalía = 60 % del precio − impresión ($9,88 / £7,49): pasa de $2,27–3,61 y £1,05–2,26 por copia
  a ≈ $0,31 y £0,30 (en el mínimo exacto sería 0). Hipótesis: el precio frena la venta. Métrica: copias al mes de los
  dos libros en los 60 días siguientes frente a los 60 anteriores (pedidos de KDP). Coste máximo: la regalía que se deja
  de cobrar (los cuatro libros vendieron ≈ 45 copias en 12 meses). Revisión: 60 días después de que el precio esté vivo.
  Aun así quedan un 21–43 % por encima de los independientes ($11,89–13,99): el precio de estante solo se alcanza con
  la edición en color estándar (E5 y E7). **Sin aplicar todavía:** KDP bloquea los libros mientras dura la revisión;
  lo hace la tarea programada `kdp-precio-mundo-magico` el 6 dic a las 10:00 Bali (si siguen en revisión, se repite al
  día siguiente). Alemania, España, Francia e Italia tienen precio manual (18,20–18,90 € el español, 16,20 € el
  bilingüe) y no se tocan sin OK de Lucia. Ids de papel correctos: español `C4DKPBFA68A`, bilingüe `J4SWEYHE0CE`.

- **2026-12-03** · Libros en Amazon: decisiones de Lucia y fichas de KDP corregidas en borrador (≈ 18:15 Bali;
  docs/analisis/amazon-huecos-titulos-2026-12-03.md, sección 5; títulos de 2027 en Notion,
  https://app.notion.com/p/42bba622eef18114b4cffbdafa9d2fff, página privada de Lucia con 16 títulos).
  (1) **Canadá sí es mercado de Diluu** (Lucia; yo había escrito que no). Stripe: 26 familias pagan en CAD, ≈ 1,3 % de las
  ≈ 2.000 con suscripción viva.
  (2) **Los libros son un canal para darnos a conocer, no una fuente de ingresos**: todos terminan con la página «Para
  familias» que lleva a la clase de prueba, y los cuatro actuales se actualizan. Falta decidir qué da el código (la prueba
  cuesta 3 € o 4 $).
  (3) **Aprobado:** segunda edición de *El Mundo Mágico* bilingüe como «Spanish-English Bilingual Short Stories for Kids
  Ages 3-6» (E5) y de *Día de Muertos* en bilingüe a la venta antes del 31 ago 2027 (E6); *Learn Spanish with Pepe* no se
  reedita: se sube un interior nuevo a la misma ficha, que conserva las 19 valoraciones (R1); tienda principal EE. UU.;
  un solo nombre de autora y sello en lo nuevo; palabras clave elegidas por Claude con las sugerencias del buscador.
  (4) **KDP, hecho en borrador y sin publicar** (cuatro libros en papel y tres Kindle): tienda principal EE. UU., tres
  categorías infantiles (cambio que no se puede deshacer), siete palabras clave y descripción nueva con «Diluu (antes
  HeySpanish)». Precios sin cambios: en Kindle el cambio de tienda los recalculó y se devolvieron a los originales.
  **No se puede publicar hasta que Lucia conteste la pregunta de KDP sobre uso de IA** en textos, imágenes o traducciones.
  Valores anteriores en docs/planes/kdp-fichas-pepe-propuesta-2026-11.md.
  (5) **Correcciones de Claude a su análisis de la tarde:** papel y Kindle de *El Mundo Mágico* ya estaban unidos en
  Amazon (solo faltaba enlazarlos en la estantería de KDP, hecho); el estante de cuentos en español no es solo de
  editoriales (independientes a $11,89–13,99 venden 1–5 copias al día; el nuestro cuesta $20,25); coste de impresión
  verificado en la tabla de KDP (112 páginas: color prémium $9,96, color estándar $5,50; cuaderno en blanco y negro de
  110 páginas, $2,84).
  (6) **Qué buscan las familias de herencia en Amazon** (86 términos y 44 fichas más): enseñar a leer y escribir en casa
  y cuentos por edad; los libros para padres casi no se venden (el mejor ≈ 0,3 copias al día); lo que más vende en el
  nicho es identidad cultural en cartoné (Si Sabo Kids, 1–6 al día por libro), que KDP no imprime; en portugués, EE. UU.
  busca sobre todo la variante de Brasil.
  (7) **Propuestas nuevas, pendientes de Lucia:** E7, segunda edición de *El Mundo Mágico* en español en color estándar a
  $12,99–13,99 (cambia mi recomendación de dejarlo como está); E8, «Español en casa: Kínder», programa de 36 semanas que
  junta los dos cuadernos, solo si cruzan la puerta del 31 jul; y la ficha de francés para Canadá (F1 y F2, tope £600,
  ≥ 60 copias al mes a los 90 días), todavía sin aprobar.

- **2026-12-03** · TikTok como canal de captación en 2027: análisis y plan, **pendiente de Lucia** (≈ 17:19 Bali;
  docs/analisis/tiktok-estado-2026-12-03.md y docs/planes/tiktok-2027-plan.md). Hoy: **0 pruebas pagadas con origen TikTok
  en Stripe desde el 15 sep** y test de anuncios del 14–29 nov cerrado con **£238 / 0** (15.271 impresiones, CTR 0,62 %,
  £2,53 por clic, solo el 9,7 % llega a 6 s; Supermetrics TIK). Orgánico: mediana de ≈ 900 vistas por vídeo desde 2024,
  último vídeo el 10 jul. Publicar no es requisito de TikTok para anunciarse (solo cuenta vinculada desde enero de 2026);
  el fallo fue de retención de los vídeos de Meta y de presupuesto (£20 al día frente a 10 × CPA que recomienda TikTok).
  Nicho (636 vídeos de 8 etiquetas, 264 cuentas): dominan las familias en primera persona, ninguna escuela online entre
  las 50 con más presencia. **Fichas propuestas:** fase 1 del 5 ene al 28 mar, £0 de medios y ≈ 2 h semanales más de
  Daniela, puerta el 14 abr (≥ 48 vídeos, mediana ≥ 2.500 vistas y ≥ 4 vídeos con ≥ 10.000); fase 2 solo si la cruza,
  Spark Ads del 19 abr al 16 may con tope £2.000 dentro del paid aprobado, éxito = ≥ 20 pruebas pagadas a ≤ £45, corte el
  3 may y revisión el 31 may 2027. Faltan dos datos: qué fue el tráfico `tiktok / paid` de oct 2025–feb 2026 (2.618
  sesiones, gasto desconocido) y la lectura cuenta a cuenta del nicho (TikTok pidió captcha).

- **2026-12-03** · Amazon, huecos, títulos y segunda edición de Pepe: análisis y propuesta, **pendiente de Lucia** (≈ 17:30
  Bali; docs/analisis/amazon-huecos-titulos-2026-12-03.md; `scripts/amazon-sugerencias.cjs` y `scripts/amazon-fichas.py`;
  280 términos en 7 tiendas, 71 búsquedas y 377 fichas, leído el 3 dic). No cambia el veredicto del 24 nov (no es línea de
  ingresos: doce títulos a ≈ 1 copia al día son ≈ £11k al año). Huecos: (1) **cuadernos de inmersión en francés en Amazon.ca**
  (kínder–3.º): nueve títulos independientes de sep–nov 2026 con 0 valoraciones, tres ya en posición 12.497, 26.340 y 40.453;
  Canadá no es mercado de Diluu. (2) **Leer y escribir en español para niños que lo hablan en casa** (EE. UU.): confirma la
  prueba aprobada; un título de 2026 con 4 valoraciones vende ≈ 2,3 al día. (3) Comprensión lectora en español por grado
  (nadie pasa de 24 valoraciones; el primero ≈ 1,1 al día) y cuentos cortos bilingües (≈ 1,2 al día con 8–93 valoraciones).
  (4) Portugués: estante vacío y pequeño (cuaderno líder ≈ 0,9 al día); solo como captación del lanzamiento. Sin hueco:
  español como segunda lengua, Reino Unido (Collins, CGP, DK), sílabas trabadas, alfabetización en portugués. Lista de 12
  títulos con sus siete palabras clave validadas (≤ 50 caracteres; título + subtítulo ≤ 200). **Libros de Pepe: el borrador
  de KDP del 24 nov sigue sin publicar**; categorías de adultos; descripciones de 306 y 457 caracteres; papel y Kindle de
  El Mundo Mágico sin unir por nombres de autora distintos; posición 3,8–9,4 millones. Propuesta: publicar el borrador con
  las palabras clave afinadas; segunda edición de El Mundo Mágico bilingüe («Spanish-English Bilingual Short Stories for
  Kids Ages 3-6») y de Día de Muertos en bilingüe antes del 31 ago 2027; Learn Spanish with Pepe conserva su ficha (19
  valoraciones); el de solo español no se rehace. Pendiente de Lucia: OK para escribir las claves nuevas en el borrador de
  KDP, tienda principal (propuesta: EE. UU.), segundas ediciones, francés para Canadá (ficha propuesta: tope £600, ≥ 60
  copias al mes entre dos títulos a los 90 días) y un solo nombre de autora y sello. Sin dato: volúmenes de búsqueda, curva
  de ventas de .ca y .co.uk, coste de impresión en color estándar.

- **2026-12-03** · Redes sociales como canal de captación en 2027: análisis y plan, **pendiente de Lucia** (≈ 17:15 Bali;
  docs/analisis/redes-sociales-estado-2026-12-03.md y docs/planes/redes-sociales-2027-plan.md; consulta
  scripts/stripe-redes.sql). Hoy: **14–15 pruebas pagadas al mes desde el enlace de la bio de Instagram** (Stripe, `utm_source=ig`;
  3–4 % de las pruebas; noviembre: Meta 297, orgánico 117, Google Ads 29, directo 25, bio 15, email 9) y ≈ 7 familias nuevas
  al mes; 11 de 26 familias convierten (42 %; todas las pruebas, 38 %; muestra pequeña); 34 de 35 reservas son de español.
  Se publica muy poco: @diluu.espanol (17.153 seguidores, EE. UU. 30,7 % y Reino Unido 13,7 %) 8 reels en 90 días;
  @diluu.francais (2.914) sin reels desde el 6 ago; TikTok (6.727) sin vídeos desde el 10 jul. El 83 % de las 86 mil vistas
  orgánicas del trimestre son dos reels de madres en primera persona; las historias tienen 147 vistas de media. El Linktree
  perdió el utm en agosto (154 sesiones en julio, 0 desde entonces): probable fuga a «Directo». El canal «Organic Social» de
  GA4 incluye WhatsApp y Trustpilot (123 de 497 sesiones en noviembre). **Ficha propuesta:** fase 0 en diciembre (£0:
  utm, enlace por creadora, «¿cómo nos conociste?», perfiles); fase 1 del 5 ene al 28 mar con tope £1.500 y hasta 10 plazas
  de canje (5 reels a la semana en español y 3 en francés con lo ya rodado para anuncios, 6 creadoras al mes con enlace
  propio, respuesta automática por comentario); éxito = ≥ 40 pruebas pagadas de redes en marzo, conversión ≥ 38 % y ≤ £40 por
  prueba; lectura intermedia 15 feb, revisión 14 abr 2027. Objetivo propuesto para el 4.º trimestre: ≥ 30 familias nuevas al
  mes (≈ 10 %), sin dato que lo respalde todavía. No se contrata a nadie en el primer semestre ni se abren cuentas de
  portugués antes del 6 abr. Sustituye a los «90 días de vídeo diario» de la hoja de ruta del 2 oct.

- **2026-11-25** · Presentación de nuevas líneas rehecha para la reunión de estrategia con Laura y Daniel (Lucia, ≈ 21:30
  Bali): 20 diapositivas con la marca de Diluu (https://claude.ai/artifact/XiUYVbSXfQBSfVkrGCG3Kw); fuera la diapositiva de
  «decisiones para Lucia», sustituida por «qué hay que decidir»; los libros dejan de ser anexo (2 diapositivas).
  (1) **YouTube no se puede probar hasta mayo–junio**: depende de que Laura esté instalada en su casa nueva. La fase 1 pasa a
  jun–ago y la revisión al 30 sep 2027 (fecha puesta por Claude, por confirmar con Laura; antes 3 may). Ficha actualizada.
  (2) **La música de Diluu ya está en Spotify** (Lucia), con el nombre de artista **HeySpanish**: 53 oyentes al mes, cinco
  sencillos de 2020–2021 y 2.255 reproducciones la canción más escuchada («Recoger»), leído el 25 nov 2026. Referencia:
  Spanish with Liz (91,7 mil suscriptores en YouTube) tiene 79.811 oyentes al mes. El perfil sigue con la marca antigua.
  (3) **Siguiente idioma, estudio nuevo** (docs/analisis/idiomas-siguientes-2026-11-25.md): la recomendación de italiano del
  24 nov se apoyaba en poco y se ha rehecho con emigrantes por origen en todo el mundo (ONU 2024) y competencia por idioma.
  Italiano sigue primero (≈ 2,7 M de emigrantes en países ricos de otra lengua, 156 mil más en 2024, sin proveedor online a
  escala); alemán segundo (≈ 3,1 M, sin oferta gratuita, precio de mercado igual al de Diluu); polaco descartado (escuela
  estatal gratuita); portugués: Brasil sin oferta pública (739 mil en EE. UU.) y Portugal con el Camões gratuito.
  **Idiomas africanos: todavía no** (clases a $20–69 al mes, 2–3 veces menos que Diluu, y sin demanda de pago probada).
  (4) **Italiano en junio** (Lucia cree que habrá capacidad): opinión de Claude, sí como apertura suave (primeros grupos en
  junio, campaña en septiembre), si portugués cumple el 6 abr; mayo y junio de 2026 fueron los meses más flojos (471 y 427
  plazas nuevas). Ficha propuesta, **sin aprobar**: £500 de lista de espera + £3.000 de medios, éxito = prueba pagada ≤ £45
  y ≥ 25 familias, revisión 15 oct 2027. Se decide en la reunión.

- **2026-11-24** · B2B y fondos públicos de EE. UU. (ESA): estudio y prueba propuesta. **Lucia (≈ 00:00 Bali del 25 nov): de
  momento solo queda en la presentación; la prueba no se aprueba ni se ejecuta** hasta que ella lo diga
  (docs/analisis/b2b-fondos-publicos-eeuu-2026-11-24.md; 4 diapositivas nuevas en la presentación de nuevas líneas, ahora
  32). B2B hoy = 0 (ningún cliente con más de 4 alumnos). Colegios no por ahora (otro producto, $1,33–5 por alumno y clase).
  Familias de EE. UU. por estado (Stripe, código postal; 602 de 770): Florida 101, Texas 46, Arizona 15; 198 (33 %) en
  estados con programa; no se sabe cuántas tienen fondos (solo alumnos fuera de la escuela pública). Florida autoriza
  «foreign language lessons»; Arizona admite reembolso con factura y credencial del tutor; Texas exige sociedad en EE. UU.,
  registro (≈ $750) y profes certificados: fuera por ahora. Prueba propuesta: £0 y 15–20 h (pregunta a las familias de
  FL/TX/AZ, factura para reembolso, consulta a Step Up y ClassWallet), éxito = ≥ 15 familias con fondos o ≥ 5 reembolsos en
  60 días, revisión 15 feb 2027. Falta saber qué sociedad factura en Diluu.

- **2026-11-24** · KDP, fase 0 de los cuadernos (Lucia, OK ≈ 23:10 Bali): palabras clave nuevas y edad de lectura de los
  cuatro libros de Pepe **guardadas como borrador en KDP, sin publicar**; categorías sin tocar (el cambio no se puede deshacer
  y falta decidir si la tienda principal es Reino Unido o EE. UU.). Publicar lo hace Lucia desde KDP; El Mundo Mágico bilingüe
  arrastra cambios sin publicar anteriores que hay que revisar antes. Propuesta, valores anteriores y pasos en
  docs/planes/kdp-fichas-pepe-propuesta-2026-11.md. Son cuatro libros en papel, no seis fichas. Otras vías de ingreso
  miradas ese día (segunda clase a la base: 926 familias con un alumno y una clase; fondos ESA de EE. UU.; clases para
  padres), sin decidir, en docs/analisis/nuevas-lineas-2027-2026-11-24.md.

- **2026-11-24** · **Tres pruebas de captación aprobadas para 2027** (Lucia, ≈ 22:40 Bali), cada una con su puerta
  (docs/planes/pruebas-captacion-2027-fichas.md): (1) **guía para padres en PDF**, £500 de medios, éxito = registro ≤ £3 y
  ≥ 8 % a prueba pagada en 30 días, anuncios 12 ene–8 feb (fechas propuestas por Claude), revisión 10 mar 2027; (2)
  **YouTube**, fase 0 en dic–ene (£0–300: publicar el piloto de Pepe, renombrar episodios, medición) y fase 1 feb–abr con
  tope £3.000, puerta el 3 may 2027 (≥ 100.000 vistas en 90 días y ≥ 15 pruebas pagadas que citen YouTube); (3) **dos
  cuadernos de leer y escribir en Amazon**, fase 0 en dic–ene (£0: categorías, marca Diluu, código de prueba, histórico de
  KDP) y fase 1 feb–abr con tope £1.200, puerta el 31 jul 2027 (≥ 60 copias al mes y ≥ 5 pruebas pagadas con el código).
  Total sin puerta £4.700 (+ £3.000 de portugués). Lo que venga tras cada puerta pide OK nuevo. Formato común: niños de
  herencia de 4–8 años; no canal para bebés ni más cuentos a color. Siguen pendientes: quién lleva cada prueba, canciones y
  curso pregrabado (propuesta: no como líneas propias) e italiano como siguiente idioma.

- **2026-11-24** · **Portugués: ficha del experimento aprobada** (Lucia, ≈ 22:00 Bali): tope de £3.000 de medios del 1 ene
  al 31 mar 2027, aparte de los £22.000 de enero; éxito = coste por prueba pagada de Stripe ≤ £45 y ≥ 25 familias nuevas
  (suscripciones creadas en el trimestre y vivas el 31 mar); revisión el 6 abr 2027. Cierra el pendiente del 14 nov. Siguen
  pendientes antes del primer anuncio: mercados y variante (Portugal / Brasil), página y landing /trial-pt/, utm,
  competidores. Ficha y reglas de decisión en docs/planes/portugues-2027-ficha-experimento.md. El resto de la propuesta de
  nuevas líneas (guía, YouTube, cuadernos, italiano) sigue pendiente.

- **2026-11-24** · Hitos y presupuesto de 2027 recalculados para las 6.000 plazas del 31 dic (Lucia lo pide, 22:15 Bali;
  `scripts/modelo-plazas-2027.cjs`, salida en `data/modelo-plazas-2027.json`). **Aprobados por Lucia a las 22:55 Bali**: los
  hitos de (1) y los ≈ £290k de paid de (4) son el plan de 2027. El reparto mensual se sigue rigiendo por la regla del CAC
  (Stripe ≤ £65), y el modelo se rehace el 5 ene con la apertura real y cada trimestre con la pérdida real:
  (1) **Hitos con pérdida del 8,5 %: 4.200 plazas el 31 mar, 4.850 el 30 jun, 5.950 el 30 sep, 6.300 el 30 nov y 6.000 el
  31 dic** (sustituyen a 3.900 / 4.400 / 5.600 / 5.800). Casi no cambian con la pérdida: lo que cambia es cuánto hay que vender.
  (2) **Ventas: ≈ 8.250 plazas en el año (≈ 690 al mes)** con 8,5 %; ≈ 8.950 (750) con 9,5 %; ≈ 9.700 (810) con 10,5 %.
  Referencia: may–nov 2026, 506 al mes (base); mejor mes, agosto con 649. Por trimestre (8,5 %): ≈ 2.000 / 1.900 / 2.550 / 1.800.
  Sustituye a la interpolación de esta mañana (≈ 8.000).
  (3) **Pérdida real hoy ≈ 9,5 % al mes**, medida por stock: 2.882 plazas el 2 oct → 3.195 el 24 nov con 818 plazas nuevas
  (505 perdidas en 53 días). Es más que las cancelaciones netas del registro (403; 8,2 % en octubre) porque hay finales que
  no llevan motivo CANCEL. Cada punto de pérdida mensual son ≈ 725 plazas más que vender en 2027 (≈ £25k de paid).
  (4) **Presupuesto de paid 2027 ≈ £290k** (£287k a CAC de medios Stripe £65; £256k a £58; £322k a £73), ≈ 12 % de unos
  £2,4M de ingresos (£40 por plaza y mes): Q1 ≈ £69k, Q2 ≈ £66k, Q3 ≈ £89k, Q4 ≈ £62k. Enero sale en ≈ £21–23,5k, coherente
  con los £22.000 ya decididos. Si el volumen extra cuesta lo que la familia marginal del Q3 de 2026 (£86), el CAC medio
  acaba en ≈ £65, justo en el límite de la regla.
  (5) Sin cambios (ritmo de 2026 y pérdida del 9,5 %), el 31 dic de 2027 quedaría en ≈ 4.350 plazas. La apertura pesa poco:
  100 plazas más o menos el 1 de enero mueven las ventas necesarias en ≈ 60.
  Supuestos sin dato: forma mensual de la pérdida, reparto de ventas igual al de 2026, apertura de 3.100 y portugués dentro
  del total. Aviso: Stripe solo tenía 607 suscripciones activas el 1 ene 2026 (1.756 el 1 nov); si parte de las «familias
  nuevas» de Stripe de 2026 son familias que venían de Seal, el CAC histórico está infravalorado. Pendiente de comprobar.

- **2026-11-24** · Nuevas líneas para 2027 (YouTube, libros, canciones, cursos pregrabados, guías para padres, idiomas):
  comparativa y propuesta, **pendiente de Lucia** (docs/analisis/nuevas-lineas-2027-2026-11-24.md; presentación
  https://claude.ai/artifact/XiUYVbSXfQBSfVkrGCG3Kw, que ahora incluye los libros como anexo). Veredicto de Claude: solo
  abrir idiomas mueve las cuentas. Francés hoy: 915 plazas (29 %) de 543 familias, ≈ £37k de MRR; tardó un año en arrancar
  (65 plazas nuevas en sus tres primeros trimestres; 192 activas a fin de 2024, 393 a fin de 2025). Solo 13 familias tienen
  los dos idiomas. Penetración en Reino Unido ≈ 1.400 familias por millón de hablantes en español y en francés. **Ficha
  propuesta para portugués:** tope £3.000 de medios ene–mar aparte de los £22.000, éxito = prueba pagada ≤ £45 y ≥ 25
  familias, revisión 6 abr 2027. **Siguiente idioma:** italiano (test de £1.000 en T3 si portugués cumple), alemán detrás;
  chino y árabe no. Guía para padres: hacer el test de £500 sabiendo que aun cumpliendo sale £67–83 por familia. Canciones:
  solo como ingrediente. Curso pregrabado: no sin preventa (30 compras a £39). Total sin puerta ≈ £9.000 y ≈ 450 h.
  Importes y horas: estimaciones sin cotizar. Sin dato de volumen de búsqueda por idioma.

- **2026-11-24** · Objetivo 2027, fecha de medición decidida (Lucia, 21:45 Bali): **6.000 plazas activas el 31 de diciembre de
  2027**, medidas con la definición oficial (base de producción, con pausadas). Cierra el pendiente del 14 nov. Lo que exige,
  interpolando los escenarios de la hoja de ruta del 2 oct (no es una nueva pasada del modelo): llegar al 30 nov con
  ≈ 6.200–6.300 plazas, vender ≈ 8.000 plazas en el año (≈ +52–55 % sobre 2026, ≈ 670 al mes; ago–oct 2026: 649, 519 y 448) y
  bajar la pérdida mensual de plazas del ≈ 10,5 % al 8,5 %. Los hitos trimestrales de la hoja de ruta (3.900 / 4.400 / 5.600)
  son los del objetivo anterior de 5.800 y **quedan sin recalcular**: hay que rehacer el modelo con el punto de partida real
  del 5 ene y con portugués dentro.

- **2026-11-24** · Más libros en Amazon como fuente de ingresos: análisis y propuesta, **pendiente de Lucia**
  (docs/analisis/libros-amazon-2026-11-24.md; presentación https://claude.ai/artifact/XiUYVbSXfQBSfVkrGCG3Kw). Veredicto de
  Claude: no como ingresos; sí una prueba de dos cuadernos como captación que se autofinancia. **Dato nuevo de KDP: las 6
  fichas de Pepe vendieron ≈ 45 copias en 12 meses (≈ 4 al mes, ≈ £150 de regalías al año), no las ≈ 30 al mes que suponía la
  hoja de ruta del 2 oct**; el QR en los libros actuales traería como mucho una familia al año. Los libros están mal
  clasificados en Amazon («Education Theory», «Fantasy for Children») y tienen 19 y 7 valoraciones. Regalía ≈ $2–4 por copia;
  un título independiente bueno deja ≈ £2,8k al año y el líder de la categoría ≈ £14k (estimación por posición en ventas). El
  hueco: cuadernos de leer y escribir en español para niños de herencia de 4–8 años (estante dominado por independientes).
  Propuesta: fase 0 en diciembre (£0: categorías, marca Diluu, código de prueba, histórico de KDP); fase 1 feb–abr con tope
  £1.200 y puerta el 31 jul 2027 (≥ 60 copias al mes y ≥ 5 pruebas pagadas con el código); fase 2 hasta £3.000 solo si la
  cruza. No más cuentos a color. Costes de producción: supuestos sin cotizar.

- **2026-11-24** · YouTube como fuente de ingresos en 2027 («Ms Rachel en español»): análisis y propuesta, **pendiente de
  Lucia** (docs/analisis/youtube-canal-propio-2026-11-24.md; presentación https://claude.ai/artifact/9scLr4sbvFbV12Xxvjs8mR).
  Veredicto de Claude: viable como marca y captación, no como línea de ingresos. Contenido «para niños»: RPM mediano $0,33
  (AIR, terceros) y sin enlaces ni comentarios; el líder en español (Aprende Peque, 1,33 M de suscriptores, 18 M de vistas
  al mes) ingresaría £52k–318k al año por anuncios frente a £120,5k de MRR mensual de Diluu; el canal típico, 0,25 M de
  vistas al mes (£0,7k–4,4k al año). El 44 % de las plazas nuevas son de 4–6 años y el 0,4 % de menos de 4: un canal para
  1–4 años siembra, no vende en 2027. Diluu Español: 1,51 mil suscriptores; 12 sesiones desde YouTube (GA4, 1 jul–22 nov).
  **El piloto de Pepe el Loro del 4 oct no consta publicado** (63 vídeos, igual que entonces). Propuesta: formato para niños
  de herencia de 4–8 años + canal para padres; fase 0 en diciembre (£0–300), fase 1 feb–abr con tope £3.000 y puerta el
  3 may 2027 (≥ 100.000 vistas en 90 días y ≥ 15 pruebas pagadas que citen YouTube), fase 2 hasta £3.000 al mes solo si la
  cruza. Costes de producción: supuestos sin cotizar.

- **2026-11-16** · Registro de la semana 46, correcciones de Lucia (13:30 Bali):
  (1) **La página de Notion «Q4 2026» ya no se usa.** Las fechas oficiales del trimestre son las del repo:
  docs/planes/q4-seguimiento-objetivos-fechas-2026-10-14.md, este fichero y docs/equipo/marta-plan-entregas.md. La rutina de
  los lunes deja de leer Notion (skill registro-semanal y tarea cmo-semana-diluu actualizadas).
  (2) **Stripe semanal por Sigma** (`stripe_analytics`, `execute_query_run`; consultas en scripts/stripe-semana.sql): una
  consulta para las pruebas pagadas por día y origen y otra para las suscripciones nuevas vivas del mes. Validado: da 108 para
  la semana 45, igual que el listado de cargos. Semana 46: 144 pruebas pagadas, £27,7 de Meta por prueba; CAC de medios
  1–15 nov £57,8 (150 suscripciones nuevas vivas) → mantener. El listado de cargos queda como respaldo.
  (3) **LTV:CAC visible en el dashboard** (bloque propio con ratio, componentes, margen hasta 3:1 y serie): 1–15 nov 3,7:1
  (£248 / (£57,8 + £10)); octubre 3,4:1. Pendiente de Lucia: quitar el tope de ≈ £15.400 de Meta y regirse solo por la regla
  (CAC Stripe ≤ £65 y coste por prueba ≤ £42), con +15 % si la semana 47 repite.
  (4) **WhatsApp de cesta abandonada: no ha salido nunca.** «Cestas › 2 h sin pagar» tiene 0 ejecuciones desde el 4 nov y
  «Cestas › abierta» falla en 100 de 196 con `INVALID_CARD: «Cestas» takes no card type`. Se arregla desde diluu-crm (n8n);
  la medición del efecto empieza de nuevo cuando salga el primer mensaje.
  (5) **Google Ads:** el salto de gasto del 12–13 nov viene del cambio de puja a Maximizar conversiones aprobado por Lucia en el
  proyecto GOOGLE ADS (presupuestos sin tocar); no es un cambio sin decisión. Francés idioma inglés (£207 / 0 en 14 días) se
  decide allí.
  (6) **Black Friday: todo montado; solo faltan los anuncios** (Lucia).

- **2026-11-16** · «Diciembre gratis» como campaña propia tras Black Friday: **se decide el 2 dic con el resultado de BF**
  (Lucia). Propuesta: 2–14 dic, «apúntate ahora, diciembre gratis, pagas en enero», con los £150/día ya previstos (sin
  presupuesto extra); desde el 15 dic, «reserva tu plaza de enero». Condición de arranque: BF con ≥ 60 altas y ≤ £47 de
  medios por alta (tope 3:1 contando el regalo: £47 con 3 semanas gratis, £56 con 2, £64 con 1). Requisitos: tarjeta
  guardada, fecha de cobro comunicada y recordatorio antes del 5 ene. Métrica: % que paga el cobro de enero y el de febrero
  frente a una cohorte normal (93 % al mes). Nombre y cierre propios (14 dic), no «BF ampliado». Detalle en
  docs/planes/ads-diciembre-2026.md.

- **2026-11-14** · Plan de marketing 2027 para la presentación de cierre de año (Lucia, 11:30 Bali):
  (1) **Objetivo 2027: 6.000 plazas activas en diciembre de 2027** (antes ≥ 5.800 el 30 nov). Falta fijar la fecha de medición:
  interpolando los escenarios de la hoja de ruta (pérdida 8,5 %: +40 % de plazas vendidas → 5.800; +60 % → 6.450), 6.000 el
  30 nov pide ≈ +46 % (≈ 7.600 plazas vendidas, ≈ 635 al mes) y 6.000 el 31 dic pide llegar al 30 nov con ≈ 6.200–6.300
  (≈ +52–55 %, ≈ 8.000), porque diciembre vende poco y pierde. Es una interpolación, no una nueva pasada del modelo.
  (2) **Portugués se lanza en enero de 2027** y entra en el calendario. Lo previo está en el proyecto FACEBOOK ADS
  (`informes/portugues-2027-que-replicar.md`, 4 nov): faltan página, landing /trial-pt/, utm, competidores, mercados y variante
  (Portugal / Brasil). La hoja de ruta del 2 oct lo dejaba para el segundo semestre con un test de £1.000: queda sustituida.
  Pendiente: ficha del experimento (hipótesis, métrica, presupuesto máximo aparte de los £22.000 de enero, fecha de revisión).
  (3) **Evolutivo del CAC mes a mes 2025–2026** en `data/cac-mensual-2025-2026.csv`: gasto Meta + Google (Supermetrics) ÷
  familias con su primera suscripción de pago en el mes (Stripe). Ene–oct: £54,0 (2025) → £54,8 (2026) con el doble de
  familias (1.091 → 2.069); dentro de 2026 sube de £39–45 (feb–abr) a £58–60 (jun–sep) y £70,9 en octubre. Octubre con el
  denominador del guardrail (239 suscripciones nuevas vivas) sigue siendo £62,0: no son la misma cifra y no se comparan.
  Ene–abr 2025 puede estar inflado (Stripe con 37–97 familias nuevas al mes frente a 100–170 compras de píxel).
  (4) **Stripe Sigma ya responde por el conector** (`stripe_analytics`, `execute_query_run`; el 11 oct decía «requires a Sigma
  subscription»). La consulta mensual cuadra exacto con 2025 (1.139 altas y 926 familias nuevas en ene–sep) y da un 2 %
  menos que el plan en ene–sep 2026 (2.469 / 1.860 frente a 2.521 / 1.912; sin explicar). Sustituye a paginar suscripciones.
  (5) Infoproducto (guía para padres o curso pregrabado): sin decidir. Recomendación de Claude: guía como captación (fase 1
  ya diseñada: £500, lead ≤ £3 y ≥ 8 % a prueba en 30 días) y no producir curso pregrabado sin una preventa que lo valide.

- **2026-11-10** · Threads: **no se fuerza en el Q4; test apuntado para enero** (Lucia, 16:40 Bali). Threads es una ubicación
  de Meta, no un canal, y ya está activa por Advantage+: del 11 ago al 8 nov recibió £25,7 de £41.886 (0,06 %; 34 clics, 1 compra
  de píxel; Supermetrics). El algoritmo no entrega ahí. Test: ubicación manual solo «Threads feed», campaña propia con UTM, £300,
  11–24 ene 2027, éxito = coste por prueba pagada de Stripe ≤ £40 (≥ 8 pruebas); si no gasta £150 en 14 días, se cierra. Lectura
  el 25 ene. Antes de montarlo hay que comprobar en Ads Manager que Threads se puede marcar sola (las guías se contradicen).
  Ficha en docs/planes/ofertas-a-testear-2026-10.md («Tests de medios apuntados»).

- **2026-11-09** · Google Ads: **PMax se corta** (Lucia, 22:15 Bali; £186 y 1,3 conversiones en 17 días, lectura del registro de
  la semana 45). La campaña «PMax - Español - EN (prueba)» (24381629181, £10/día) **ya estaba en pausa desde las 11:07 Bali del
  9 nov** (la pausó la revisión semanal de Google Ads); la sesión abierta a las 22:30 lo comprobó sin escribir nada y dejó
  constancia en el proyecto GOOGLE ADS (`informes/2026-11-09-pmax-pausada.md`, commit da5367d). Genérica, Francés y Francés
  FR sin cambios. Los £10/día liberados se quedan sin reasignar hasta la lectura prevista de PMax y keywords FR.

- **2026-11-09** · seo-lunes se queda en la nube (Lucia, 20:30 Bali). La primera ejecución (lanzada a mano a las 19:52 Bali)
  hizo todo lo que depende de datos (Supermetrics, hoja, base del artefacto, 6 correos y 3 registros redactados, fichero de
  datos con noviembre y las 30 búsquedas a 90 días, registro y artefacto publicado, v45) y falló en dos cosas de configuración:
  el entorno «Default» no abre ningún dominio externo (sin auditoría de sitemaps, sin curl de lo publicado, sin verificar
  contactos) y la app de Claude en GitHub no tenía acceso al repo (el commit se quedó en la sesión). Arreglos: la rutina pasa
  al entorno `diluu-meta-ads` (`env_01A831JhorxPeR4m7FtQue1q`), que sí abre diluu.com y la web; Lucia da acceso a la app de
  Claude a `Lucia950/diluu-cmo` (hecho desde su Chrome, con código de GitHub, y sincronizado en claude.ai); el prompt indica
  partir siempre del fichero de datos vivo del artefacto y completar la entrada de la semana si ya existe. La rutina local del
  domingo (`seo-lunes-diluu`) ya está desactivada (comprobado el 9 nov, 22:00 Bali): no hay riesgo de que las dos publiquen
  el mismo domingo; se reactiva solo si la nube falla. Search Console en Supermetrics volvió a responder a las 22:00 Bali sin
  reconectar: el fallo de las 15:00 fue pasajero. Regla: no publicar la herramienta desde
  local sin leer antes la versión viva del fichero de datos (la nube puede ir por delante del repo).
  **Resultado (20:45–20:55 Bali)**: segunda ejecución en el entorno nuevo, todo correcto en 9 minutos: artefacto v46
  (1794228821-65ef), registro de la semana 45 completado sin duplicar, sitemaps 200/200, las 12 URL publicadas verificadas,
  correo de Hoop redactado, push a main (e735f02, 795c362). Lo único que el entorno no abre son los dominios de terceros
  (sitios de outreach y competencia): decisión pendiente de Lucia, abrir la red del entorno `diluu-meta-ads` o dejar que
  Bárbara verifique cada contacto antes de enviar (las tarjetas ya lo avisan). La skill cambia la fecha de inicio de la
  serie mensual a 2025-07-09 (Supermetrics no lee Search Console antes).

- **2026-11-09** · Meta en noviembre (Lucia, 18:30 Bali, tras el registro de la semana 45): **se acepta el ritmo real, ≈ £15.400**
  (£514/día del 1 al 8 nov) en vez de volver a los £450/día (£13.500) del 4 nov. Motivo: coste por prueba pagada £32,6 (108 pruebas,
  el mejor del trimestre) y CAC Stripe 1–8 nov £57,5, en banda. Los £2.000 de Black Friday (24 nov–1 dic) siguen aparte; noviembre
  total ≈ £18.900 (Meta 15.400 + BF 2.000 + Google 1.500). Frenos vigentes: coste por prueba > £46 dos semanas seguidas o CAC Stripe
  del 1–15 nov > £65 → −15 %. Pendiente de Lucia: el corte de PMax en Google (£186 / 1,3 conv. en 17 días).

- **2026-11-09** · Revisión de la estrategia SEO y herramienta v42 (Lucia, 17:00 Bali; análisis en
  docs/analisis/seo-revision-estrategia-2026-11-09.md):
  (1) **Qué convierte** (GA4, 11 ago–8 nov, Organic Search + AI Assistant, eventos clave): mapas 10.800 sesiones → 11; blog
  sin mapas 1.400 → 10; páginas de clases 930 → 270 (/french-classes-for-kids 402 → 148); IA 390 → 140. Decisiones: desde el
  A4 (último informativo), los artículos de Bárbara solo con intención de compra o de problema; francés primero; las páginas
  de clases de español son un problema de páginas (encargo de Lucia), no de posts; medir por página de destino.
  (2) **No se invierte en «clases de español para niños» ni «español para niños»** (Search Console 6 meses: 110 impresiones,
  1 clic, posición 35; México 43, España 17, EE. UU. 16, Reino Unido 10; Google enseña el A1 ES, no la página de clases).
  La página ES se orienta a la diáspora. **Fuera de las 30 búsquedas** «cursos para niños de 10 a 12 años» y las dos de
  lectoescritura (9 impresiones en 6 meses, México y España); **entran** «clases de español online para niños en Estados
  Unidos» (página ES, Lucia), «mi hijo entiende español pero no lo habla» (A3 ES + test) y «cómo mantener el español de mi
  hijo en el extranjero» (A1 ES). Hoy las tres tienen 0 impresiones: son objetivo. Hoja y herramienta actualizadas.
  (3) **Ciudades: ningún programa.** «london» 105 impresiones y 2 clics en 12 meses; Dublin, Manchester, Nueva York y Miami
  0. Solo el test de Londres de enero (≥ 1 prueba pagada en 8 semanas) y mejorar /blog/spanish-classes-for-kids-near-me/
  (4 sesiones → 7 eventos clave).
  (4) **Herramienta v42** (versión 1794216192-50ef): estados de las 30 búsquedas «Página de Lucia / Artículo / Mejorar /
  Vigilar / Sin plan» (nunca «Pendiente») y columna de impresiones con su periodo (90 días desde el 15 nov); motivo
  obligatorio al mover una tarjeta a Rechazado o Sin respuesta (campo `motivo`, se añade a notas); aviso rojo bajo la
  cabecera si los datos tienen más de 8 días (`D.actualizado`); en los pasos con más de 7 días pendientes, «¿qué te frenó?»
  que se guarda en `preguntasLucia` (de «Herramienta») y llega a Lucia por el aviso diario; el paso de las IA del viernes
  pasa desde diciembre a revisar las respuestas de la API (10 min; la ronda del 27 nov es la última a mano, para
  comparar); nueva tabla «Qué páginas convierten» (`D.convPaginas`) y tendencia semanal de las 10 búsquedas de compra
  (`D.compraSerie`, la rellena seo-lunes). Search Console en Supermetrics perdió la conexión el 9 nov: Lucia la reconecta.

- **2026-11-09** · Rutinas en la nube y preguntas a las IA por API (Lucia, 15:00–16:30 Bali):
  (1) **Aviso diario por Slack** de las novedades de Bárbara: rutina en la nube `trig_01VNb5bPhpwTNRqbWxU4X1UK` («Diluu SEO ·
  aviso diario a Lucia», 10:00 Bali, Sonnet 5.5, conector Slack), primera ejecución el 10 nov. Lee `contactos` (actualizado en
  26 h con estado Respondió / En negociación / Enlace conseguido / Ficha publicada / Rechazado / Sin respuesta), `preguntas`
  para Lucia sin respuesta, `preguntasLucia` respondidas, `revisiones` y la nota del día; si hay algo, un DM a Lucia; si no, nada.
  (2) **seo-lunes pasa a la nube**: rutina `trig_012ahJ9Mm5z9VcHmHH92EtRw` (domingo 20:00 Bali, Fable 5.1, conectores
  Supermetrics y Google Sheets, repo diluu-cmo), primera ejecución el 15 nov; la rutina local de Claude Code del domingo
  se desactiva cuando la de la nube lleve dos ejecuciones correctas. El repo `Lucia950/diluu-cmo` que figuraba desde el
  8 oct **nunca se había creado**: Lucia lo creó privado el 9 nov (≈ 16:30 Bali) y Claude hizo el primer push (36 commits). La skill seo-lunes lee desde hoy `preguntasLucia` y sabe que corre en la nube (sin
  mongo ni claves; push a main o rama + PR).
  (3) **Preguntas a las IA por API, no a mano**: `scripts/ia-respuestas.cjs` (OpenAI Responses + web_search con ubicación,
  Gemini con grounding, Perplexity sonar; 36 llamadas; país del padre fijado por pregunta; clasificación igual que la
  herramienta; citas). Lo ejecuta la revisión mensual desde el 1 dic. Claves que Lucia guarda con claves-propias:
  `OPENAI_API_KEY`, `GEMINI_API_KEY`, `PERPLEXITY_API_KEY`. El paso manual del viernes de Bárbara se mantiene hasta comparar las
  dos lecturas en diciembre (decisión pendiente). GA4 sigue siendo la métrica que decide.
  (4) **Cómo se redactan las respuestas de colaboración** (Lucia dio por perfecta la de El Ibérico): prosa natural, sin
  listas de «lo que os ofrecemos»; la entrevista se reserva en el Caluu de Lucia, sin plazos; recursos al final; regla en
  docs/equipo/barbara-seo-propuesta.md (Enlaces) y en la memoria de Claude.
  (5) El Ibérico: la respuesta a Paco deja claro que lo gratuito es el cuestionario online de 2 minutos, no una clase (la clase
  de prueba cuesta 3 £); si el periodista escribe «prueba gratuita», se pide la corrección.

- **2026-11-09** · SEO de Bárbara, semana 45 y herramienta v41 (Lucia, mediodía Bali):
  (1) **Preguntas a Bárbara por la herramienta, no por Slack**: bloque «Preguntas para ti» en Hoy (colección `preguntasLucia`;
  cada pregunta con su campo de respuesta y botón «Pedir ayuda a Peter», que responde con el contexto de la herramienta). Lucia
  escribe las suyas desde el mismo bloque; Claude las escribe por la base; la rutina seo-lunes lee las respuestas. Primeras 12 el
  9 nov: artículo 2 en «cambios» (84/100: los 5 cambios son menores, Claude da el «listo» cuando sepamos qué la frenó), los tres
  directorios pasados a Rechazado el 6 nov (020.co.uk, Homeschool Hub Utah y Online Homeschool Curriculum Directory tienen alta
  gratuita), Hoop, Happity, FLAM Dublin (respuesta final sin confirmar envío), Connection First y Spanish Mama (sin seguimiento
  desde el 19 oct), Growing Up Bilingual (125 $: no se paga), cómo hizo la línea base de las IA, The Raising Bilinguals y El Ibérico.
  (2) **Método fijo para las preguntas a las IA** (paso del viernes y guía): ChatGPT y Perplexity en incógnito y sin sesión; Gemini
  con una cuenta de Google creada solo para esto y la actividad desactivada; nunca la cuenta de Diluu ni la de Bárbara (con memoria,
  el asistente sabe que quiere oír «Diluu»); una conversación nueva por pregunta; anotar cuenta y país. Si la línea base del 30 oct
  (10 de 36) se hizo con sesión, se repite. La métrica que decide sigue siendo GA4 (sesiones y eventos clave desde asistentes).
  (3) **El Ibérico**: Lucia da declaraciones. Paco de la Coba (fundador y director del periódico gratuito en español de Londres,
  2010; hoy digital) pidió el 6 nov la propuesta a su correo: respuesta redactada en la tarjeta, Bárbara la envía el lunes 9 a
  director@eliberico.com. Propuesta editorial (reportaje sobre niños que entienden español pero no lo hablan, test gratuito); si
  contestan con tarifas, se cierra.
  (4) Instagram: Lucia da acceso a Bárbara el 10 nov (desde Meta Business Suite no podía iniciar conversaciones). La Tundra, los
  seguimientos parados por Instagram y Hoop pasan al martes.
  (5) El brief del artículo 3 se escribió en local el 3 nov y no se publicó hasta hoy (la rutina seo-lunes del 9 nov se interrumpió
  en un permiso): Bárbara no lo veía. Publicado en la v41 con las 10 búsquedas de compra. Pendiente: pasar seo-lunes a rutina en la
  nube (domingo 20:00 Bali = 12:00 UTC) y una rutina diaria que avise a Lucia por Slack de las respuestas de colaboraciones.

- **2026-11-04** · WhatsApp de cesta abandonada a las 2 h: **funciona desde hoy, 4 nov** (Lucia), no desde el 24–25 oct como
  decían el registro de la semana 43 y la revisión de octubre. Los cuatro workflows de n8n («Cestas › abierta», «2 h sin
  pagar», «pagada», «nos escribe») se publicaron el 4 nov a las 12:18 Bali; plantilla `curso_directo_dudas_<idioma>`;
  **la tarea de Kommo a las 24 h no está montada**. Lucia pide su efectividad en los próximos informes: entra en
  registro-semanal (bloque "Cesta abandonada") y en revision-mensual, con `scripts/cestas.cjs` (fuentes.md). Se mide por
  familia, no por pedido: **línea base sin WhatsApp (sem. 40–44) 90,4 % de las familias que abren cesta de curso directo
  acaban pagando; de las 39 que seguían sin pagar a las 2 h, 24 (61,5 %) pagaron solas después**. El margen real del
  WhatsApp son ≈ 3 familias por semana (las 15 de 39 que no volvieron), no "una de cada tres" como sugería el 68 % por
  pedido de Stripe (que mezcla reintentos de la misma familia). Efecto = recuperadas tarde − 61,5 % × abiertas a las 2 h;
  nada que concluir antes de 4 semanas (≈ 1 dic). Análisis: docs/analisis/cesta-abandonada-linea-base-2026-11-04.md.

- **2026-11-04** · Diciembre 2026, propuesta de ads (pendiente del OK de Lucia): docs/planes/ads-diciembre-2026.md. Datos de la
  Navidad de 2025: con Meta apagado (£68 en todo diciembre) hubo 56 pruebas y 25 altas; la demanda volvió el 29 dic (33 reservas,
  £1.695) y desde el 5 ene 120 reservas/semana a £33–36 por compra del píxel, el coste más bajo del año; apagar no costó
  aprendizaje. Propuesta: £150/día del 1 al 13 dic solo núcleo, tarjeta regalo £500, £100/día de mantenimiento del 14 al 25
  ("reserva tu prueba de enero" + retargeting), relanzamiento £2.000 del 26 al 31 subiendo un 20 %/día hacia los £700/día de
  enero; Google £1.000 con genérica y PMax paradas del 15 al 26. Total ≈ £6.700 (plan £4.500). Decisión final el 1 dic con la
  conversión a 14 días de noviembre (si < 35 %, 1–13 dic a £100/día). Pendiente también desde el 4 nov: meses facturados por
  familia en Stripe en la revisión del 1 dic (añadido a la skill revision-mensual).

- **2026-11-04** · Presupuesto de paid de noviembre (Lucia, OK): **£17.000** = Meta £13.500 (≈ £450/día, el nivel de octubre)
  + Black Friday £2.000 aparte (24 nov–1 dic, templadas) + Google £1.500. Sustituye a los £9.000 del plan del 2 oct
  (Meta £7.500), que se fijaron antes de ver octubre y con una estacionalidad de noviembre de 2025 que no vale (Meta gastó
  £3,4k ese mes y cambió de objetivo). Motivos: coste por prueba pagada estable (£35,5–42,2 con £2.700–3.600 semanales),
  CAC Stripe £62 (tope 3:1: £73; techo £100) y 439 altas pendientes para 700. Freno semanal: coste por prueba pagada de
  Meta > £46 dos semanas seguidas, o CAC Stripe del 1–15 nov > £65 → −15 %. Enero sigue en £22.000. Trimestre: ≈ £36.300
  de paid frente a £27.500 del plan, dentro de los £44.100 de marketing del P&L si "otro marketing" se queda en ≈ £12k.
  **Seguimiento del LTV**: cada revisión mensual recalcula la vida en el primer año con las cohortes que ya tienen 12 meses
  (noviembre añade la de nov-25) y publica los indicadores adelantados (supervivencia a 1, 3 y 6 meses de las últimas
  cohortes frente a la base may–jul 2025, churn por antigüedad, ARPU de Stripe); el LTV12 "mejora" cuando la cohorte que
  cumple 12 meses supera 7,3 meses o cuando m3/m6 de las nuevas superan 67 %/55 %. Pendiente para el 1 dic: meses
  facturados por familia en Stripe (facturas por cliente) para sustituir los meses de calendario.

- **2026-11-04** · LTV:CAC con un solo CAC (Lucia): el ratio y las decisiones se calculan solo con el CAC de medios por
  suscripción nueva viva de Stripe (+ £10 de ventas); octubre 3,4:1 a 12 meses (antes se daban dos: 2,6:1 con la base y
  3,4:1 con Stripe). El CAC por familia nueva de la base y el CAC por alta se anotan como contraste, sin ratio. LTV12 de
  contribución £248 = 7,3 meses de vida en el primer año (cohortes may–jul 2025, base de producción, tiempo entre la
  primera y la última clase con tope de 365 días, incluye pausas) × £34 de contribución mensual (ARPU Stripe £68,4 × 55 %
  tras profes − £3,45 de soporte). Aviso: si las pausas no se cobran, 7,3 meses de calendario sobreestiman los meses
  pagados; pendiente de medir meses facturados por familia en Stripe. Noviembre 2025 no sirve de referencia estacional:
  Meta gastó £3,4k (−60 % frente a octubre) y cambió de objetivo (CPM £5–7, 24 compras, £143 por compra).

- **2026-11-03** · Enlaces internos desde las páginas con más tráfico (Lucia dio el OK a tocar los mapas): no hace falta. Las
  tres páginas de mapas ya enlazan 3 veces cada una a su página de clases con el texto de la búsqueda de compra, y los
  13 posts con más sesiones orgánicas de octubre también (1–3 enlaces cada uno). La palanca está agotada. Diagnóstico de
  los clics de padres (Search Console, ago–oct 2025 frente a 2026): la caída está en las páginas en español, que
  perdieron su tráfico con el cambio de URL de abril de 2026 (antiguas /es/spanish-classes-for-kids/,
  /es/spanish-for-kindergartners/ y literacy-from-scratch: ≈ 208 clics en ago–oct 2025; las nuevas, ≈ 15 en ago–oct 2026).
  Se recuperan desde que las redirecciones se arreglaron (clases ES: 49 → 148 → 253 impresiones de ago a oct).
  /french-classes-for-kids/ sube de 80 a 424 clics. /spanish-classes-for-kids/ nunca ha posicionado para búsquedas
  genéricas (posición 40–80 también en 2025).

- **2026-11-02** · WordPress, hecho con Claude in Chrome (Lucia, OK): las redirecciones de /referidos-diluu/,
  /referrals-diluu/ y /programme-de-parrainage/ (plugin Redirection; llevaban a formularios de Google cerrados, 668, 472
  y 512 visitas acumuladas) van ahora a https://students.diluu.com/referrals (panel de familias). Las páginas de WordPress
  «French» (/fr/french/, cuya redirección la hace el servidor) y las tres de referidos pasan a borrador: salen del sitemap
  de Yoast y las redirecciones siguen. La portada /fr/ es estática y no cambia. auditoria-web --rapido: 200 URLs, todas
  200. Encargo al developer en un solo prompt: FLAM, llms.txt (hoy lo genera el plugin Hostinger Tools con 2 URLs que dan
  404) y sameAs del schema Organization (docs/analisis/encargo-dev-2026-11-02-flam-llms-schema.md; faltan las URLs de
  Instagram, Facebook y LinkedIn). Fichas públicas (2 nov): Google Maps ya sin dirección, 108 reseñas, 5,0, pero sigue
  enlazando a heyspanish.com; Trustpilot (94 reseñas, 4,9, «no ha pedido reseñas recientemente») y Yelp siguen con
  178 Webheath, NW6. Bing Webmaster Tools: sin verificar (ni DNS, ni fichero, ni etiqueta).

- **2026-11-02** · SEO, segunda tanda (Lucia, 17:00 Bali):
  (1) **FLAM: se quita de toda la web y no se vuelve a nombrar nunca** (textos, metas, schema, menús, URL; tampoco
  «Français Langue Maternelle»). /fr/cours-flam-en-ligne/ pasa a /fr/francais-pour-enfants-bilingues/ con 301; hoy
  15 páginas y 61 menciones, y el menú de todas las páginas FR. Encargo al developer: docs/analisis/encargo-dev-flam-2026-11.md.
  Bárbara contesta hoy a FLAM Dublin (texto en su tarjeta: retirada antes del vie 6 nov) y confirma cuando esté en la web;
  Parapluie FLAM pasa a Rechazado (sin seguimientos). El menú del blog FR (74 ficheros) lo cambia Claude desde el repo del
  blog cuando la URL nueva esté publicada.
  (2) **«Pregúntale a Peter»** en la herramienta SEO Diluu (v40), en honor a Peter Lead: chat con Claude (capacidad sample)
  con el plan, las reglas (`D.peter.reglas`) y el paso o la tarjeta. Marca, dinero, terceros, accesos y cambios de plan
  van «para Lucia» (colección `preguntas`; Lucia contesta en la pestaña Semana).
  (3) **10 búsquedas de compra** (`D.compra`, pestaña Datos), cada una con una sola página; todos los enlaces internos y
  externos de Bárbara van a esa página. Posición semanal en seo-lunes. La comparativa de español del 7 dic rehace
  /blog/best-online-spanish-courses-for-kids/, que es la URL que Google enseña para «online spanish classes for kids».
  (4) Herramienta: plan por estado (el A2, publicado el 29 oct, ya no pide publicarse), campos de precios en el paso de la
  comparativa que entran solos en el texto, columna «a quién recomienda cada IA» en las preguntas, brief del A3 con mapa
  de búsquedas (la versión FR no se toca: 201 impresiones, posición 19,6). Reseñas de Google al mes, métrica de ops.

- **2026-11-02** · SEO de Bárbara, auditoría de la semana 44 (Lucia, 16:00 Bali):
  (1) **Objetivos nuevos de Bárbara**: sesiones desde asistentes de IA 220 al mes en diciembre (antes 150; octubre 164–171)
  y Diluu en 14 de 36 respuestas de las IA en diciembre (línea base 30 oct: 10 de 36; Gemini 0 de 12, prioridad). Enlaces:
  10 fichas de directorio + 3 menciones en podcasts o medios (antes 8 enlaces de medios). Las fichas cuentan como presencia
  (citas), no como enlaces: de las 4 «conseguidas», solo Mum's Guide To lleva un enlace visible (nofollow); KidsActivities.ie
  solo enlaza en Premium (no se paga) y ActivityHero lo carga con JavaScript. Clics de padres (110 en dic) queda como métrica
  del equipo, que depende sobre todo de las páginas de clases (Lucia). Bárbara ve también lo que trae el canal: pruebas
  pagadas de origen orgánico en Stripe (octubre: 100 de 348; incluye búsquedas de marca y asistentes).
  (2) Pieza libre de la semana del 7 dic: comparativa de clases de español online para niños (equivalente a la de francés).
  (3) **Los briefs y todas las comprobaciones previas los hace Claude** (búsquedas que trae el post y cuáles conserva o se
  mueven a otra URL, canibalización, enlaces, datos), siempre antes de encargarle nada a Bárbara y según lo que haya que
  publicar; no se espera al domingo anterior. El brief del A3 se hace ahora.
  (4) El plan de la herramienta avanza por el estado de cada pieza, no por la fecha: si ya está publicada, salta a revisión.
  La herramienta guía para que lo que Bárbara averigua (precios de la comparativa, a quién citan las IA) entre directamente
  en el texto del artículo o del brief, no para guardarlo aparte. Las capturas de las IA no se guardan.
  (5) Redes: Bárbara tiene acceso al Instagram de Learn with Diluu y usa su Facebook personal para los mensajes por otra vía.
  (6) BiliKids: sí al Zoom con Lucia; se reserva en https://caluu.diluu.com/VNKv8VsEGkgTsBPb1hHg6QvE (vale para cualquier
  reunión de enlaces).
  (7) Los 5 enlaces internos del 22 oct están publicados (commit aa309ff del blog, 30 oct). Respuesta a Bárbara publicada en la herramienta el 2 nov (respuestas/2026-11-02).

- **2026-11-02** · Guardrail del CAC de Meta, decidido (Lucia, 13:10 Bali): **la base es Stripe**, como en el plan del 2 oct.
  Denominador = suscripciones creadas en el mes y vivas al cierre (una por familia; leídas por el conector, `GetSubscriptions`
  con `created` del mes y estado `trialing`/`active`/`past_due`). Umbrales del plan: CAC de medios < £50 → Meta +15 %;
  > £65 → −15 %; entre medias, mantener. Octubre: £14.821 / 239 = **£62,0 → mantener** (sep £60,2). En términos de LTV
  (contribución £34/mes, LTV12 £248): £65 de medios + £10 de ventas = 3,3:1 a 12 meses, coherente con el mínimo de 3:1.
  La cifra por familia nueva de la base de producción (£86,7) se sigue anotando como contraste, no decide. La regla no
  obliga a bajar Meta en noviembre: el nivel (plan £7.500 frente a la propuesta de £11.500 del registro de la semana 44)
  es una decisión de presupuesto pendiente de Lucia.

- **2026-11-02** · Correcciones y decisiones de Lucia sobre el registro de la semana 44 (12:40 Bali):
  (1) El presupuesto de Meta se decide por rendimiento, no por el plan: los £7.500 de noviembre eran una cifra del
  2 oct. Coste por prueba pagada estable (£35,5–42,2 en las semanas 41–44 con gasto de £2.700–3.600; sin saturación),
  pero CAC de medios £86,7 por familia nueva (> £65) y LTV:CAC 2,6:1 a 12 meses (< 3:1): la regla da −15 %, no −45 %.
  Propuesta de Claude: Meta ≈ £11.500 en noviembre (≈ £385/día) + BF aparte; pendiente del OK de Lucia. Dato que falta:
  conversión de las pruebas de nov–dic 2025 frente a oct 2025 (efecto Navidad), se saca de la base.
  (2) La conversión prueba → familia nueva no es el problema (42 %, 43 %, 47 % en las últimas tres semanas; cohorte
  sep 45,5 %; objetivo 48 %). Las 50 altas de la semana 44 son 43 familias nuevas (+43 %) y 7 añadidos/vueltas (oct
  ≈ 20/semana): la caída está en hermanos, segundo idioma y vueltas, no en captación. Datos que faltan: conversión por
  cohorte semanal (7/14/30 d), por idioma y por canal de origen de la prueba (se añaden a semana-datos.cjs); Kommo
  (tiempo al primer contacto, motivo de no compra) no está disponible.
  (3) Black Friday para familias nuevas, oferta decidida: «apúntate ahora, diciembre gratis y lo que pagas empieza en
  enero». Diciembre gratis cuesta 3 semanas de clase (1–21 dic): ≈ £26 de contribución por familia. Presupuesto
  propuesto: £2.000 en Meta (24 nov–1 dic, templadas: ≈ 900 familias con prueba sin curso desde julio, web 90 d, lista),
  +£500–1.000 a lookalikes si al tercer día el coste por alta es < £40; objetivo 60 altas ≤ £55 de medios. Primer cobro
  de renovación (febrero) = punto de churn a vigilar. Noviembre total ≈ £15.000 (Meta £11.500 + BF £2.000 + Google £1.500).
  (4) Umbral de CAC de medios por familia nueva (contribución £34/mes, LTV12 £248): ≤ £73 permite escalar (3:1 a
  12 meses); £100 es el techo (5:1 a vida completa, payback 3 meses). Propuesta para el 5 nov: < £75 subir Meta 15 %,
  > £100 bajar 15 %, entre medias mantener; semanal, coste por prueba pagada en banda £33–42.
  (5) Stripe: no hace falta `STRIPE_API_KEY`; el conector (GetCharges por listado, hora de Londres, jq sobre los
  ficheros) es la vía oficial de la rutina. Se retira el pendiente.
  (6) Notion: la página Q4 2026 sigue en la misma URL; el 404 es de la integración de Claude (1f8d872b…): Lucia la
  comparte con la conexión desde Notion. Brevo: el conector está en la sesión; última campaña clásica 30 sep (RTG26).
  (7) Política de pausa larga: email a las familias con la información de la pausa de Navidad el 15 nov.
  (8) Landing de curso directo con garantía: no sale el 3 nov; se prueba dentro de la oferta de BF y, según vaya, se
  arranca en enero.
  (9) Marta: plan de BF, informe «qué vende y qué no» y brief de vídeos de BF entregados (Lucia, 2 nov).

- **2026-11-02** · Revisión mensual de octubre (docs/registros/revision-mensual-2026-10.md): 261 altas (objetivo 320), 171
  familias nuevas, 2.973 plazas el 2 nov, paid £14.821 (+5,9 %), CAC de medios £86,7 por familia nueva (sep £72,9),
  LTV:CAC 2,3:1 a 12 meses. Clasificación: Meta MANTENER a la baja (£7.500 en noviembre, como el plan; cortar UGC ES, FR ABO
  a la mitad o fuera, Video1 FR ≤ 30 %), Google MANTENER (£1.500; **EEUU exacta CORTADA**: £148 / 0 en octubre, £356 / 3 desde
  septiembre; PMax y keywords FR se leen el 6 nov), SEO ARREGLAR, IA pasa de MEDIR a MANTENER (164 sesiones, línea base
  10 de 36 respuestas), Email CAMBIAR DE FUNCIÓN, Referidos ARREGLAR (2 de 25), Social MANTENER. Tres decisiones para Lucia:
  5 nov CAC (propuesta: familia nueva de la base, subir < £80 / bajar > £100) y Black Friday + pausa larga; 7 nov FLAM y
  schema de precios. Script nuevo `scripts/mes-datos.cjs`; el stock de plazas a fecha pasada no se reconstruye (fuentes.md).
  Auditoría web: 39 páginas de clases con el schema desfasado porque la API subió los precios EUR/USD el 1 nov (encargo 0.8).
  Stripe leído por el conector a petición de Lucia (2 nov, 12:30 Bali): 348 pruebas pagadas (£39,0 de Meta por prueba),
  ingresos cobrados ≈ £125,2k, MRR £120,5k en 1.763 familias (£68,4 por familia), 239 suscripciones nuevas vivas (CAC de
  medios £62,0 con esta base, la del plan), cestas pagadas 78 %, 23 enlaces de pago con vendedora todavía en octubre.
  LTV:CAC 2,6:1 a 12 meses con la base de producción y 3,4:1 con Stripe. Las suscripciones vivas están en `trialing` desde
  la migración de cobros del 22 oct: el MRR se suma con `trialing` + `active` + `past_due`. Notion: la integración no ve
  la página Q4 2026 (404; la búsqueda solo encuentra EQUIPO OPS): hay que compartirla con la conexión de Claude.

- **2026-10-28** · Revisión SEO de los posts sobre lo publicado, sin pasar por Lucia (Lucia): Bárbara publica con el OK
  de la persona en la sesión del blog, saca el informe de la página publicada (`scripts/informe-revision.py` del repo
  del blog: title, meta, canonical, hreflang, fechas, H1/H2/H3, enlaces y alt reales) y lo pega en «Revisar con
  Claude». La herramienta rechaza el texto copiado y solo acepta el informe. Si pide cambios: aplicar, republicar y
  revisar otra vez; con el «listo», indexar. Claude da el «listo» solo: los datos de libros, precios y Diluu son
  públicos y ya no van a «Datos a confirmar» (solo bloquean los corchetes o las cifras inventadas). La herramienta
  no puede leer la URL por sí misma: el blog es estático y no envía CORS. Pasos y textos cambiados en la herramienta
  (v37), en la skill seo-lunes y en el CLAUDE.md del blog. Post de libros: OK de Lucia el 28 oct sobre la página
  publicada (la nota de 68/100 era sobre texto plano, incompleto). La comparativa de francés tampoco necesita ya el OK
  de Lucia (cambia la decisión del 26 oct): se publica el 3 nov y pasa la revisión después; lo que no se pueda comprobar
  en una web pública se quita. Script y regla subidos al repo del blog (commit c1a1d79, sin despliegue).

- **2026-10-27** · Herramienta SEO Diluu, tablero de Enlaces (Lucia): «Enlace conseguido» (en directorios, «Ficha
  publicada») se puede marcar desde cualquier estado, no solo desde Respondió o En negociación: en un directorio basta
  con registrarse. Sigue pidiendo la URL donde está el enlace; si falta, abre la ficha con el campo listo (v36).

- **2026-10-26** · Auditoría técnica automática de la web (Lucia, OK): `scripts/auditoria-web.py`. Cada domingo (seo-lunes)
  `--rapido`: las URLs de los sitemaps deben dar 200 directo. Cada día 1 (revisión mensual, sección 4 bis) la completa:
  URLs con tráfico histórico (`scripts/auditoria-urls-historicas.csv`, 293 rutas de Search Console desde jun 2025, se
  amplía cada mes), enlaces internos, páginas de clases sin JavaScript (contadores, precios de la API, schema,
  canonical, hreflang), sitemap de Yoast y alarma de búsquedas ocultas (> 50 % de los clics sin marca de las páginas
  de clases; sep 2026: 100 de 101). Primera pasada (26 oct): páginas de clases 39/39 bien; 23 URLs con tráfico que
  cambian de idioma o dan 404, /fr/french/ enlazada desde 40 páginas y los formularios de referidos cerrados →
  encargo al developer, sección 0.7. WordPress (26 oct, Lucia): 8 posts que redirigían pasados a borrador (los 3 de
  0.6 d, Duolingo EN y 4 duplicados ES); salen del sitemap de Yoast y las redirecciones siguen. Indexación pedida en
  Search Console para los 9 posts recuperados (Thanksgiving, idioma más fácil, HeySpanish is Diluu, en ES/EN/FR);
  los 9 EN nuevos, el 27 oct en la tarea programada de PageSpeed.

- **2026-10-26** · Métrica del SEO (Lucia, OK): «clics de padres» = clics de Google a las páginas de clases, de prueba
  y de precios, contados por página (sin la dimensión de búsqueda), menos los clics de marca visibles. La regla anterior
  filtraba por el texto de la búsqueda y daba ≈ 1 clic al mes porque Google oculta la mayoría de las búsquedas de una
  web pequeña (1–25 oct: 2.169 clics de diluu.com sin búsqueda visible). Serie nueva: jul–sep 2025 179/mes, jul–sep
  2026 103/mes, 1–25 oct 85. Objetivos: 110 al mes en diciembre (antes 25) y 150 en marzo. Filtros en la skill
  seo-lunes (y registro-semanal); panel de Bárbara actualizado (v35). Encargo al developer: sección 0.6 del encargo
  de páginas de clases (URLs antiguas con tráfico que dan 404, p. ej. /es/home/ con 775 clics, y enlaces internos a
  ellas). Canibalización: docs/analisis/canibalizacion-paginas-clases-2026-10.md (Lucia da el OK a tres 301
  de posts a /spanish-classes-for-kids/: online-spanish-classes-for-kids, -lessons- y -usa; encargo 0.6 d). Enlaces internos de Bárbara: a las páginas de francés y por edad (posición
  3–15), no a «online spanish classes for kids» (posición 50+).

- **2026-10-26** · Apuesta de visibilidad en asistentes de IA (Lucia): comparativa de clases de francés online para niños
  (Diluu, Preply, italki y Outschool; Novakid solo enseña inglés) rehaciendo /blog/online-french-classes-for-kids/ (EN,
  0 impresiones en 6 meses). La escribe Bárbara esta semana (precios mié 28, borrador jue 29, revisión y nota vie 30) y
  se publica el 3 nov solo con el OK de Lucia. Precios de Diluu de la API pública; los de la competencia, como rangos
  (son marketplaces) que verifica Bárbara con fecha. Preguntas a las IA: 12 (las 10 de la línea base + «best online
  french classes for kids» y «meilleurs cours de français en ligne pour enfants»). Encargo al developer: contadores y
  precios escritos en el HTML (hoy salen a 0 y vacíos sin JavaScript) y textos del bloque de precios en el idioma de
  cada página (docs/analisis/encargo-dev-contadores-precios-2026-10.md). Schema Course (Lucia): «desde 10 $ por clase» (plan
  anual, 3 clases a la semana, en grupo) en todas las páginas de clases; hoy llevan 11, 44 o 47,80 €. Lectoescritura (Lucia): solo individual, desde 15,75 € por clase (plan anual, 3/semana); schema 15.75 EUR y widget solo individual (encargo, sección 5). Brief y medición: docs/analisis/brief-comparativa-frances-2026-10.md
  (revisión 7 dic y 8 ene 2027).

- **2026-10-26** · Correcciones de Lucia al registro de la semana 43: (1) si Stripe falta, se usa el conector de Stripe
  (listado de cargos, nunca la búsqueda) o se pide el acceso; Meta y el CAC no se juzgan con el píxel (skill y rutina
  actualizadas). Semana 43: 92 pruebas pagadas, £39,1 por prueba (sem. 42: 69, £42,2). (2) El WhatsApp automático a la
  familia a las 2 h de una cesta de matrícula abandonada se activó el fin de semana del 24–25 oct (decidido el 14 oct);
  la tarea de Kommo a las 24 h, sin confirmar. Octubre hasta el 25 (Stripe): 103 checkouts de matrícula completados y
  56 caducados; la lectura del efecto se hace con las cestas abiertas desde el 26 oct. Pendiente de Lucia: denominador y
  umbral del CAC (propuesta en el registro de la semana 43).

- **2026-10-22** · Artículo 1: Lucia da por buena la revisión (58/100), que casi todo era falso positivo. Contrastada con la
  web: la versión FR siempre ha sido la traducción de este post (hreflang), en la web no hay imágenes pendientes y la fecha
  es el 18 oct, y el test, el quiz y /trial-sp/ existen. Lo real y menor (7 menciones a Diluu por versión, 5 dominios externos en ES,
  entradillas de los H3 y dos FAQ algo cortas) lo ajusta Lucia sin prisa. `revisiones/a1` pasa a ok (revisora Lucia; el
  comentario de Claude queda en `comentarioClaude`). Revisión de la herramienta corregida: cuenta los idiomas del plan
  (no da por «no pedida» ninguna versión), incluye las páginas de test y de prueba como llamadas a la acción y avisa de los
  10 posts de /fr/blog/ cuya URL dice «français» pero tratan de español.

- **2026-10-22** · Enlaces (Lucia, respuesta a la nota de Bárbara del 20 oct): ActivityHero sigue (la ficha es gratuita); Bárbara
  tiene invitación al Instagram de Diluu (barbara.fuentes.palma@gmail.com) para La Tundra el 4 nov y los accesos de Hoop y Happity
  por Zoho Vault; si Yell pide verificar por teléfono, lo hacen juntas en la reunión. Blog: los cambios sin guardar del 16 oct
  en su carpeta son su intento de cambiar la URL ES del A1 (descartado el 17 oct); los aparta y publica solo su post.

- **2026-10-21** · Herramienta SEO Diluu (Lucia): Bárbara marcó dos pasos sin querer. Se desmarcan en la base los
  pasos l1 y l2 del lunes 19, que había marcado el martes 20, y vuelven a «Pendiente de días anteriores». Nuevo bloque
  plegable en Hoy, «Ya marcados de otros días» (últimos 14 días, sin hoy ni los adelantos abiertos): lista los pasos
  marcados con su fecha y se desmarcan quitando la casilla. Antes, un paso pendiente desaparecía al marcarlo y no
  había forma de corregirlo. Los pasos de hoy se desmarcan volviendo a pulsar la casilla.

- **2026-10-20** · Herramienta SEO Diluu (Lucia): los pasos que cambian el blog (publicar, primera publicación, enlazar,
  enlaces a clases, quitar LOROPEPE y los de `pub`) no se pueden marcar sin pegar la URL publicada en diluu.com. La rutina
  seo-lunes comprueba cada domingo esas URLs con curl y escribe `verificaciones/<día>_<paso>`; si falla, el paso vuelve a
  pendientes con el motivo hasta que Bárbara guarde otra URL. Primera verificación: la «primera publicación» del 13 oct
  (marcada el 19) no está en la web; martes 20, paso propio para revisarla.
- **2026-10-20** · Enlaces (Lucia): CourseHorse descartado (marketplace con comisión, sin enlace); Cathy Duffy sí, con prueba +
  4 semanas gratis para un niño de su equipo; SourceBottle y Qwoted sí, perfiles gratuitos a nombre de Lucia con las dos citas de
  las tarjetas (las nuevas, a Lucia). Los artículos «ya escritos» que ofrecen cinco correos (Le Petit Journal, UFE, Express News,
  homeschool.com, Spanish Mama) no se escriben hasta que respondan. Bárbara contactó 15 sitios el lunes 19 (plan: 5). Su «primera
  publicación» (enlace a la página de clases en /blog/online-spanish-classes-for-kids-usa/) está marcada pero no publicada:
  se le pide en la herramienta que la publique o diga qué la frenó.
- **2026-10-19** · Rutina de los lunes más barata (Lucia, OK a los seis cambios): (1) `scripts/semana-datos.cjs`
  saca todos los datos de la base en una conexión (20 s frente a 8 min); (2) las pruebas pagadas de Stripe van en
  ese script con `STRIPE_API_KEY` en `.env` (pendiente de que Lucia pegue la clave), por listado de cargos en hora de
  Londres, nunca por búsqueda; (3) las consultas de Supermetrics quedan fijadas en la skill (siete, con la regex del
  panel); (4) los datos de los dashboards viven en `dashboard/semana-cmo-data.js` y `dashboard/seo-diluu-data.js`,
  publicados con `files`, y se lee la versión viva antes de publicar; (5) la rutina se parte en cmo-semana-diluu
  (lunes 08:30) y seo-lunes-diluu (domingo 20:00 Bali, skill seo-lunes, registro en docs/registros/seo-semanal.md);
  (6) la rutina deja de usar Chrome y Slack y, de Notion, solo lee la página Q4 2026 de Lucia (nueva ubicación:
  https://app.notion.com/p/Q4-2026-b450218fc6ff822dbda4019e331b3a0d), que es la fuente oficial de fechas; el
  tablero de Marta no se consulta (sus entregas de Black Friday están en la sección 8 de esa página), el panel bi
  no se lee (la cifra oficial es la de la base) y lo que Lucia tiene que decidir va en el bloque "Pendientes para
  Lucia" del registro, no en un DM. Black Friday para familias nuevas ya está en Notion y el presupuesto de
  noviembre vuelve al plan (£9.000 de paid + £4.000; Lucia quitó el ≥ £15k de Notion): los dos pendientes del 17 oct
  quedan resueltos. Artículo 1: completado por Lucia el 19 oct; se quita de la herramienta de Bárbara el paso
  "Compara el artículo 1 con su brief"; quedan la revisión y la indexación del martes 20.
  Herramienta SEO Diluu: las tarjetas "Por contactar" ya no aparecen vencidas; su fecha es el inicio del outreach
  (19 oct) y solo vencen los seguimientos.
- **2026-10-19** · Correcciones de Lucia al registro de la semana 42: el coste de Meta por prueba pagada es £42,2
  (69 pruebas, hora de Londres), no £57 (la búsqueda de Stripe dejó fuera el domingo 18); el email de referidos sí
  salió el 15 oct a toda la base (test A/B, lectura el 29 oct). Las pausas de los tests de Meta con CPA > £80
  estaban aprobadas desde el 14 oct y entran en la rutina diaria: la semanal las menciona, no las vuelve a pedir.

- **2026-10-18** · Botones de prueba del blog según el tema del post (Lucia): español → trial-sp, francés → trial-fr
  (en fr/blog con lang=fr), genérico → home de su idioma («Ver las clases»). Hoy los 9 posts de francés llevan la
  cabecera a trial-sp y los 30 genéricos van a trial-sp. Impacto pequeño (GA4 1 jul–17 oct: unas 40 sesiones de
  entrada en los genéricos y unas 40 en los de francés): va al developer detrás de las páginas de clases. La regla
  queda en el CLAUDE.md del blog junto con la de no publicar posts del plan de SEO sin el «listo» de la revisión.
- **2026-10-18** · Artículo 1: lo completa Lucia desde el proyecto del developer (docs/analisis/encargo-dev-articulo-1-2026-10.md,
  que añade también al CLAUDE.md del blog la regla de no publicar posts del plan de SEO sin el «listo» de la revisión). Bárbara
  lo pasa por «Revisar con Claude» el martes 20 y pide la indexación. Herramienta SEO Diluu: los pasos sin marcar de días
  anteriores siguen en Hoy hasta que se marcan (los que ya no aplican los decide Lucia/Claude en RESUELTOS, con motivo);
  barra de progreso semanal y objetivos en Hoy, animación al marcar cada paso, aviso «sin listo, no publiques» en los pasos de
  publicar y revisión también para las mejoras de posts (libros, 21 oct).
- **2026-10-17** · Artículo 1 (Bárbara): publicado el 15–16 oct en ES, EN y FR, con 1.340 palabras y 4 de las 11 secciones
  del brief, sin pasar la revisión de la herramienta (`revisiones` vacía). Hay que completarlo (semana realista, si no
  hablas español, entiende pero contesta en inglés, recursos, errores y 5 preguntas frecuentes). El A1 lleva FR porque la
  versión francesa tiene tráfico real (2.243 impr. y 30 clics en 12 meses, heredados de /fr/blog/how-to-teach-…, frente a
  27 clics del ES); A2–A4 siguen en dos idiomas. La URL del ES no se cambia (respuesta de Lucia en la herramienta). La
  revisión con Claude compara ahora con el esquema y la longitud del brief, y no se publica sin su «listo». Indexación:
  Bárbara la pide con Claude in Chrome en Search Console (ya tiene acceso). Semana del 19 oct: completar A1, mejorar el
  post de libros, primeros contactos y dos fichas de directorio; el post de series pasa a la semana del 14 dic. Dos fichas
  de directorio cada viernes (23 oct, 6, 13 y 20 nov, 4 dic) para llegar a las 10 antes del 31 dic.

- **2026-10-14** · Lucia corrige su página de Notion "Q4 2026": 700 altas y £27.500 de medios en el trimestre (igual
  que el plan). Trimestral por defecto, bonos de continuidad y ventas adicionales en la página de gracias se ven en
  enero de 2027. Siguen abiertas: marketing de noviembre (Notion ≥ £15k frente a £9.000 de paid + £4.000) y si
  Black Friday para familias nuevas sigue (no está en Notion; Marta tiene 7 entregas).
- **2026-10-14** · Lucia confirma las seis decisiones del plan Q4 (casillas marcadas en el artefacto): presupuesto
  de paid, pausar tests con CPA > £80, bonus nuevo y códigos con prefijo (ya aplicado), curso directo con garantía y
  Black Friday templadas, email de referidos (sale el 15 oct) y los tres tests de Navidad.
- **2026-10-14** · Referidos: objetivo 25 altas referidas en el Q4 (≤ £40 por alta). Sin semana de recompensa doble
  (requiere código): se elimina del plan y la entrega 8 de Marta. Calendario de Lucia: email 15 oct, email automático
  tras la 4.ª clase y texto en el de bienvenida, WhatsApp personal a 150 embajadoras el 26 oct. Todo lo demás agendado.
- **2026-10-14** · Ventas, ya en marcha (Lucia): cadencia día 0/3/10 en Kommo; salvamento de bajas < 90 días por
  operaciones; medición por persona desde Stripe y Kommo; bonus nuevo aplicado. Cesta abandonada: en vez de aviso al
  equipo, WhatsApp automático a la familia a las 2 h y tarea en Kommo a las 24 h con el código del 10 % (objetivo:
  cestas pagadas 68 % → 80 %, BI). Recordatorios de prueba: 12 h y 4 h antes (no "víspera y 1 h").
- **2026-10-14** · Email marketing entero lo hace Lucia (con Claude; Marta escribe textos); Bárbara solo SEO. Lo que
  en los planes de Navidad y referidos figuraba como Bárbara pasa a Lucia.
- **2026-10-14** · La página de Notion "Q4 2026" (DILUU › STRATEGY › GOALS) es el plan resumido de Lucia con fechas;
  la rutina de los lunes la lee y recuerda lo pendiente de la semana. Fechas de Lucia: T1 montado 13 nov y lanzado
  24 nov; pausa larga: email 16 nov, WhatsApp 20 nov, recordatorio 14 dic; tarjeta regalo: creativos 2 nov, campaña
  19 nov; landing de curso directo con garantía como muy tarde el 3 nov (£60/día × 28 ≈ £1.700, solo ES y EE. UU.,
  ≤ £110 por familia matriculada); campaña de enero: creativos pedidos 7 dic, listos 14 dic, encendida 26 dic;
  secuencia de email tras la baja configurada el 23 dic; plantillas del win-back de enero a aprobación el 28 dic.
- **2026-10-14** · No presentados en pruebas (base de producción, v3-trial-results): ago 95/602 (15,8 %), sep 85/571
  (14,9 %), 1–13 oct 28/208 (13,5 %). Sep–oct por antelación de la reserva: < 1 día 6,5 %, 1–3 días 10,5 %, 3–7 días
  23,6 %, > 7 días 4/27. Propuesta pendiente de Lucia: confirmación 48 h antes solo para pruebas reservadas con ≥ 3 días.
- **2026-10-14** · Pendiente de Lucia (17 oct): cuatro diferencias entre Notion y el plan (altas 620/700, medios
  £25.400/£27.500, marketing de noviembre ≥ £15k frente a £9.000 + £4.000, Black Friday para familias nuevas no está
  en Notion aunque Marta tiene 7 entregas) y si trimestral por defecto, bonos de continuidad y ventas adicionales se
  descartan o pasan a enero. Pestaña "Seguimiento Q4: objetivos y fechas" en el artefacto del plan.
- **2026-10-13** · Directorios: solo 10 de los revisados son gratuitos y encajan (6 con enlace directo y follow, 1 nofollow,
  3 sin enlace); ninguno de Australia. En el tablero: Online Homeschool Curriculum Directory (alta), French Morning,
  ActivityHero, KidsActivities.ie, Homeschool Hub Utah (registro), Oxford Brookes Babylab y OFTP Ontario (por correo) y
  Happity (ya existe happity.co.uk/diluu: actualizarla, añadir francés y retirar la de HeySpanish). Descartados por cobrar:
  Expatica, Moving to the UK, Expat Child, Le Petit Journal (packs), Homeschool.com (sin alta gratuita), entre otros.
- **2026-10-13** · Marca antigua HeySpanish: 27 fichas encontradas (docs/analisis/marca-heyspanish-2026-10.md). Urgente
  para Lucia: dirección antigua de un piso publicada (Trustpilot, Yelp, Mum's Guide To, Scoot, pin de Google); enlace
  de reservas de Google a heyspanish.com; 16+ vídeos de YouTube con "HeySpanish" y enlaces a heyspanish.com/based,
  que acaba en 404 (encargo al developer, sección 0.5). Hoop, Happity, Yell y Mum's Guide To, al tablero de Bárbara.
- **2026-10-13** · Ya no hay prueba gratis (Lucia): la clase de prueba cuesta 3 € o 4 $; el código LOROPEPE no vale.
  Quedaba en tres posts (los dos del A1, que se rehacen, y /fr/blog/enseigner-le-francais-a-la-maison-gratuitement/,
  que Bárbara corrige el viernes 16). El A1 lo firma Lucia Marin; el "caso real" se escribe como caso típico presentado
  como tal (sin nombre, citas ni cifras), no como un alumno inventado que se hace pasar por real.
- **2026-10-13** · Artículo 1 se publica esta semana (Lucia): martes 13 arranque, miércoles borrador con el brief,
  jueves revisión y revisión SEO con Claude, viernes 16 publicación (ES y EN). Calendario adelantado: semana del 19 oct
  mejorar los dos posts que casi posicionan (libros 13,5; series 31) y primeros contactos; A2 6 nov, A3 20 nov,
  A4 4 dic, "Diluu en 10 datos" 27 nov; semana del 7 dic, artículo 5 a elegir por Lucia. Lucia contesta antes del
  miércoles las preguntas del brief del A1 (ejemplos de clase, LOROPEPE, firma, fotos).
- **2026-10-13** · Directorios como vía propia dentro de Enlaces (propuesta, pendiente del OK de Lucia al objetivo): tarjetas
  "Registro" sin correo ni seguimientos (formulario + datos de la ficha copiables + comprobación a los 14 días).
  Objetivo propuesto: 10 fichas antes del 31 dic, contadas aparte de los 8 enlaces de medios y asociaciones.
  020.co.uk pasa a registro nuevo como Diluu + aviso para retirar la ficha antigua de HeySpanish (su enlace va por
  redirect: valor SEO bajo).
- **2026-10-13** · Herramienta de Bárbara "a prueba de principiante" (Lucia): los correos de enlaces llegan
  redactados en cada tarjeta (investigación + correo + mensaje por otra vía + 2 seguimientos + hora de envío),
  enviados desde partnerships@diluu.com (Zoho; contraseña en Zoho Vault). Secuencia de 5 toques en 35 días por
  correo y otra vía. Briefs de artículos preparados por Claude con la competencia real. Fuera hojas de cálculo:
  URLs publicadas y preguntas a las IA se registran en la herramienta; resultados por post en Datos. Glosario.
  Unificar growth (CMO + FACEBOOK ADS + GOOGLE ADS) en un solo proyecto el 22–23 dic
  (docs/planes/migracion-growth-2026-12.md; recordatorio programado el 21 dic).
- **2026-10-13** · Enlaces (outreach) en un tablero dentro de la herramienta SEO Diluu (pestaña Enlaces, colección
  `contactos`), no en la pestaña Contactos de la hoja. Seguimiento: primer mensaje → seguimiento 1 a los 7 días →
  seguimiento 2 a los 14 → "Sin respuesta" a los 14 → reintento con otra oferta a los 3 meses. Sembrado con los 6
  sitios de la hoja. Bárbara (barbara.fuentes.palma@gmail.com y heyspanishuk@gmail.com) debe seguir como Editora:
  quien entra invitado por email desde fuera de la organización solo puede escribir con ese nivel, y no hay que
  activar el enlace público (le quitaría la escritura).
- **2026-10-13** · Los cuatro artículos del Q4 ya tienen post en el blog (lista completa de /blog, /es/blog y
  /fr/blog: 123 posts; el sitemap solo lista 47): se rehacen con su URL, no se escriben nuevos. A2 pasa a
  "las mejores apps para aprender español" (el post ES posiciona 8,6) y A4 a ES+EN. Cada artículo lleva
  las búsquedas reales que ya traen el post (Search Console) dentro del texto para Claude. La revisión
  previa a publicar la hace Claude desde la herramienta (capacidad sample); a Lucia solo le llegan los
  datos sobre Diluu que Claude no puede verificar. Bárbara empieza el martes 13 oct (hora de Chile): arranque
  con su primera publicación (M), primeros contactos (X), enlaces a las páginas de clases (J), cierre (V). Botón "Adelantar"
  para hacer el día siguiente si le sobra tiempo (lo marcado se guarda en ese día).
- **2026-10-13** · Bárbara no usa Notion (Lucia): todo va en la herramienta "SEO Diluu". Notas del día y
  respuestas de Lucia, y revisión de los tres primeros artículos (Bárbara los envía el jueves desde su
  paso; Lucia pide cambios o da el OK en la pestaña Semana), en la base del artefacto (`dias`,
  `respuestas`, `revisiones`). El tablero de Notion queda en la papelera.
- **2026-10-13** · Calendario de Bárbara aprobado (Lucia): A1 31 oct, A2 14 nov, A3 28 nov, A4 12 dic
  (A1–A3 rehacen posts existentes) y dos posts mejorados el 19 dic. Preguntas a IA: 8 de la propuesta +
  2 cambiadas por búsquedas reales de Search Console ("cours de français en ligne pour enfants
  expatriés"; "¿cuáles son las mejores aplicaciones para aprender español para niños?", 82 impr.,
  pos. 8,6, abr–oct). Dato: ChatGPT manda 68 sesiones y 38 eventos clave a /french-classes-for-kids
  (jun–12 oct, GA4); es la página que más recomiendan las IA. Aprendizaje de SEO semanal y recursos
  (incl. @peter.lead, recomendado por Lucia) en la herramienta.
- **2026-10-13** · Las páginas de clases (/spanish-classes-for-kids, /es/spanish-classes-for-kids,
  /es/spanish-for-kindergartners) las hace Lucia, no Bárbara (Lucia). Brief de cambios para el proyecto
  de developer en docs/analisis/brief-paginas-clases-2026-10.md. Bárbara lleva blog, enlaces e IA.
  Propuesta de calendario (pendiente de OK de Lucia; Notion aún con las fechas antiguas): un artículo
  cada dos semanas (escribir / publicar), A1 31 oct, A2 14 nov, A3 28 nov, A4 12 dic, y dos posts
  existentes mejorados el 19 dic.
  Hallazgos del brief (13 oct, comprobados con curl): /es/spanish-classes-for-kids/ redirige a un post
  en inglés y /es/spanish-for-kindergartners/ da 404 (las páginas reales son
  /es/clases-de-espanol-para-ninos-online/ y /es/espanol-para-preescolar/); los botones de prueba de
  /spanish-classes-for-kids/ van a /trial-sp/ sin ?lang=en (los de francés sí lo llevan). Tres de los
  cuatro artículos del plan ya tienen post en el blog: se rehacen con su URL, no se duplican.
- **2026-10-13** · Bárbara trabaja el SEO desde una sola herramienta: el artefacto "SEO Diluu" pasa de
  panel a herramienta diaria (qué toca hoy con casillas, datos, semana, plan y guías con animaciones;
  las casillas y la nota del día se guardan en la base del artefacto, Lucia las ve en la pestaña
  Semana y la rutina de los lunes las lee). Publica sola en el blog con Claude Code (/empezar-blog,
  sesión en workspaces/diluu-blog). Hay que compartirle el artefacto como colaboradora. Las 10
  preguntas a IA de la guía son una propuesta pendiente de Lucia.

- **2026-10-12** · Referidos: la acreditación de los 30 $ funciona (Lucia). La alta referida del 6 oct es
  de una familia de Seal Subscriptions y se le acredita a mano. Se levanta el bloqueo: el email propio de
  referidos puede salir el 15 oct. El canal sigue en ARREGLAR por participación (2 invitaciones en 19
  días), no por el circuito.
- **2026-10-12** · Guardrail de CTR de Meta: se mide solo sobre las campañas optimizadas a compra, no
  sobre la cuenta (Lucia): el CTR de cuenta baja cada vez que corre un cribado por reproducciones.
  Semana 41: cuenta 1,02 %, núcleo 1,28 %. Meta se juzga además con el coste por prueba pagada de
  Stripe (sem. 41: £35,5, 76 pruebas), no solo con el píxel. Los informes de anuncios los hace Lucia.
- **2026-10-12** · Tablero de Marta sin tareas recurrentes (Lucia): "Rutina de los lunes" y "Reunión de
  los viernes" se han sacado del tablero (movidas a la página MARKETING de Notion). Quedan solo entregas.
- **2026-10-12** · Panel bi.diluu.com: la rutina lo lee desde Chrome con la sesión de Lucia (12 oct:
  2.881 activas, 2.931 en vigor; la base, 2.933). Brevo: las estadísticas de automatizaciones se leen
  en la web, no por API.
- **2026-10-12** · Referidos se miden en la base de producción (`v3-referral-codes`, `v3-referrals`,
  bookings con `sourceId referral:`; `scripts/referidos.sh`), no en Stripe: la prueba referida es
  gratis y no pasa por el checkout. 23 sep–11 oct: 332 familias con código, 2 referidos reales, 1 alta
  (6 oct) sin acreditar los 30 $. Canal en ARREGLAR hasta que Daniel confirme la acreditación; el
  email de referidos no sale antes (propuesta: 15 oct, lo manda Lucia con Claude). Objetivo propuesto
  pendiente de Lucia: suelo 25, objetivo 40 altas referidas en el Q4, ≤ £40 por alta
  (docs/planes/referidos-2026-10.md).
- **2026-10-08** · Fuente de verdad de altas, bajas y plazas: la base de producción, no Stripe (hay
  familias en Seal Subscriptions que no pasan por Stripe). Stripe queda para ingresos y metadatos.
- **2026-10-08** · SEO entero para Bárbara, con objetivos propios y con Claude; Marta no hace SEO:
  lleva creatividades, Black Friday, email marketing (automatizaciones, Navidad, referidos) y la
  campaña de enero. Bárbara no toca Brevo. Las reseñas de Google las pide todo el equipo de ops.
  Con Bárbara no hay reunión semanal: seguimiento asíncrono en Notion. Nuevo objetivo de canal:
  visibilidad en asistentes de IA (ChatGPT trajo 135 sesiones y 44 conversiones en septiembre).

- **2026-10-08** · Plaza activa = matrícula contratada y no finalizada, con cualquier fecha de inicio,
  incluidas las pausadas (Lucia: "tomaría el que tiene en cuenta a los pausados"). Base de producción,
  8 oct: 2.907; es la definición que más se parece al panel (2.882 frente a 2.829 el 2 oct). El
  objetivo de 3.000/3.100 se mide con ella; el panel se anota como contraste.
- **2026-10-08** · Suelo de altas del Q4 revisado de 640 a ≥ 700 (Lucia, OK): septiembre tuvo 359
  cancelaciones de plaza (≈ 12 % de la base), no el 10,5 % que suponía el plan. Reparto orientativo:
  oct ≥ 320, nov ≥ 240, dic ≥ 140.
- **2026-10-08** · Repo GitHub privado: Lucia950/diluu-cmo.

- **2026-10-08** · Las fechas de entrega de Marta llevan margen: cada entrega tiene una fecha de
  Marta y una fecha límite real posterior (docs/equipo/marta-plan-entregas.md). Marta solo ve sus
  fechas en Notion. Si no llega, Lucia la termina en el margen.
- **2026-10-08** · El objetivo del SEO se mide solo sobre búsquedas y páginas de padres: 150 clics al
  mes de consultas sin marca ni mapas y 10 pruebas al mes desde páginas de clases y artículos
  (GA4 por página de destino) el 31 mar 2027. Las páginas de mapas no se tocan ni cuentan.
- **2026-10-08** · Reparto del SEO (propuesta, pendiente de Lucia y de la revisión de Bárbara del
  13 oct): Marta analiza y propone (diagnóstico, páginas, briefs); Bárbara escribe los artículos,
  consigue enlaces y cuida la ficha de Google; Lucia publica con Claude Code. Lucía F. pide reseñas.
- **2026-10-08** · Black Friday para familias nuevas: Lucia cierra la oferta el 13 oct; el plan en
  una página de Marta es del 24 oct (no del 31); todo probado el 10 nov (límite real, 14 nov).
- **2026-10-08** · Rutinas locales de Claude Code: registro semanal (lunes 08:30 Bali) y revisión
  mensual (día 1, 09:00 Bali). Sustituyen a las tareas del proyecto CMO de claude.ai cuando lleven
  dos ejecuciones correctas.
- **2026-10-07** · Atribución de ventas: cuenta para la vendedora por código (LF-, BA-, VI-, VC-) o
  por enlace de pago con client_reference_id; manda el código. Se cobra aunque no paguen el 2.º mes.
- **2026-10-06** · Descuento de seguimiento en Course Pending: 10 % (antes 20 %), cupón VENTAS10.
- **2026-10-02** · Presupuesto de paid Q4: £14.000 oct (12.500 Meta + 1.500 Google), £9.000 nov,
  £4.500 dic; enero £22.000. Regla a mitad de mes: CAC de medios por familia nueva < £50 → Meta
  +15 %; > £65 → −15 %. Objetivo de plazas: 3.000 suelo, 3.100 objetivo.
- **2026-10-02** · Meta: pausar tests con CPA de píxel > £80; Video1 FR ≤ 30 % del gasto; 6–8
  creativos nuevos. Google: francés hasta £20/día si CPA 14 d < £90; genérica no sube (CPA £100).
- **2026-10-02** · Bonus de ventas nuevo desde el 1 nov, por tramos (16–29 ventas: 7 $; 30–39: 9 $;
  40–49: 11 $; 50+: 13 $), sin tope; equipo 50/100 $ si conversión ≥ 48/52 %. Ningún enlace de pago
  creado en Stripe desde el 1 nov.
- **2026-10-02** · Tests de Navidad: trimestral de Black Friday para familias activas (≥ 80 cambios),
  pausa larga con plaza reservada (≥ 25 % acepta, ≥ 70 % vuelve), tarjeta regalo (≥ 40 vendidas).
  Todo montado y probado el 14 nov. Black Friday para captar solo con audiencias templadas (≥ 60
  altas, ≤ £55, £1.500 en Meta). Curso directo con garantía: test en noviembre.
- **2026-10-02** · Email: parar envíos masivos; pasar a automatizaciones de ciclo de vida. Email
  propio de referidos el 13 oct. Guardar referral_code en la prueba y en la suscripción.
- **2026-09-15** · Bárbara: tres compromisos de ventas con revisión el 13 oct (velocidad ≤ 30 min y
  ≥ 60 % en 1 h; 0 tareas CALL 2/3 vencidas al cerrar; 0 errores críticos).
- **2026-09-03** · Clasificación de canales vigente: Meta MANTENER (sin subir), Google francés
  ESCALAR con control, Google genérica ARREGLAR, SEO ARREGLAR, Email CAMBIAR DE FUNCIÓN, Referidos
  MEDIR, Social orgánico MANTENER, Leads CORTAR.
