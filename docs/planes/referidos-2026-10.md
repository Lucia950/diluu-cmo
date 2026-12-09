# Referidos: estado, objetivo y plan (12 oct 2026)

> **Actualización del 14 oct (Lucia):** objetivo decidido, 25 altas referidas en el Q4 (≤ £40 por alta). Todo
> agendado: email 15 oct (Lucia), email automático tras la 4.ª clase y texto en el de bienvenida, WhatsApp personal a
> 150 embajadoras el 26 oct. **La semana de recompensa doble (10–16 nov) no se hace: requiere código.** Se elimina
> también la entrega 8 de Marta. Fuente: página de Notion "Q4 2026".

Sustituye al plan del 8 de octubre. Cifras de la base de producción (lectura del 12 oct, 09:00 Bali),
Brevo y Stripe; benchmarks con fuente al final. Decisiones pendientes de Lucia en la sección 7.

**En cinco líneas.** El panel de referidos funciona y ya lo ha abierto el 17 % de las familias
activas sin que nadie lo haya empujado. Pero en 19 días solo 2 familias han invitado a alguien y
la única alta referida (6 oct) no ha acreditado los 30 $ a quien la trajo: el circuito está roto
justo donde se crea el boca a boca. Antes de comunicar hay que arreglar eso. El objetivo que
propongo: suelo de 25 altas referidas en el trimestre, objetivo 40, a ≤ £40 por alta (la mitad del
CAC completo de £79). Y lo que se mide, se mide en la base de producción, no en Stripe.

## 1. Dónde estamos (23 sep – 11 oct)

| Paso del embudo | Cifra | Fuente |
| --- | --- | --- |
| Familias con plaza activa | 1.777 (es 1.148 · en 338 · fr 291) | v3-enrolments, 12 oct |
| Familias que han entrado al panel desde el 1 oct | 1.051 (100–190 sesiones nuevas al día) | client-sessions |
| Familias con código de referido (han abierto "Referidos") | 332, 309 con plaza activa = 17 % de las activas; 10–30 al día desde el 23 sep | v3-referral-codes |
| Amigos invitados que reservaron prueba | 4, de los que 2 son pruebas internas del equipo → **2 reales** (27 sep, francés; 2 oct, español) | v3-referrals |
| Pruebas referidas hechas | 1: la de francés se canceló (NO_EFECTIVO) | v3-bookings |
| Altas referidas | **1**: familia de EE. UU., español 4–6, matrícula creada el 6 oct, empezó el 10 oct | v3-enrolments |
| Recompensa acreditada al referidor | **0**: el registro sigue en TRIAL_SCHEDULED y `earned` vacío seis días después del alta | v3-referrals |
| Coste del canal | £0 de medios; 30 $ pendientes de acreditar | |

**Lo que dicen estas cifras.**
- Conocer la página no es el problema: 332 familias la han abierto con un solo email (26 sep,
  enterrado entre novedades) y el menú del panel. Al ritmo actual, a final de octubre la habrán
  visto unas 600.
- Compartir sí lo es: 2 de 309 familias con código (0,6 %) han traído a alguien. No hay motivo
  para que el amigo se mueva (ahorra 3 €), no se recuerda y no se cierra el bucle: la familia que
  trajo el alta del 6 oct ve "0 US$" en su panel.
- Stripe nunca verá los referidos: la prueba referida es gratis (`freeWithReferral`, importe 0, sin
  PaymentIntent) y el cupón del 100 % que se crea por código (`scope: trial`) tiene 0 canjes. La
  fuente de verdad es la base de producción; está en `scripts/referidos.sh` y en fuentes.md.
- GA4 no mide el panel (students.diluu.com no manda datos). El proxy de visitas a "Referidos" es la
  creación del código (a confirmar con Daniel que se crea al abrir la página).
- Un email a la base no basta: los envíos RTG26 del 25 y 26 sep (5.100–5.200 contactos por tanda)
  abrieron el 33–36 % y pincharon el 0,6–1,4 %. Trasladado a 1.777 familias activas, un email
  lleva a "Referidos" a 20–50 familias. Hace falta WhatsApp, el propio panel y la voz de ventas y
  operaciones.
- Las dos familias que han referido llevan 5 y 11 meses y tienen 3 y 2 plazas activas: el perfil
  "embajadora" que ya suponía el plan. Hay 518 familias con 3 meses o más y 2 plazas o más.

## 2. Lo que hacen otros y lo que funciona

| Programa | El amigo recibe | El que invita recibe | Cuándo cobra |
| --- | --- | --- | --- |
| Outschool | 20 $ para su primera clase | 20 $ de crédito | Cuando el amigo hace la clase; bonos válidos 90 días, tope 2.000 $ |
| Preply | 30 % de descuento en la prueba | 25 $ | Cuando el amigo se suscribe y confirma la primera clase |
| Novakid (según webs de cupones, no verificado en su web) | 30 $ tras la prueba | 30 $ al suscribirse, en saldo para pagar clases | Al suscribirse |
| **Diluu hoy** | Prueba gratis (ahorra 3 €) | 30 $ por alumno en la siguiente factura | Al apuntarse (hoy no se acredita) |

Benchmarks de programas de referidos (fuentes al final): participan el 2,3–5,2 % de los clientes en
un programa medio y el 14,2 % en marcas de suscripción (frente al 5,8 % sin suscripción); entre el
10 % y el 35 % de los clientes nuevos llegan por referidos cuando el programa está maduro; el
incentivo doble (amigo e invitador) multiplica por 2–3 la participación; el cliente espera una
recompensa de unos 21 $ u 11 % del precio.

Lo que se repite en los programas que funcionan: (1) recompensa doble y tangible para el amigo,
no solo para quien invita; (2) estado visible en todo momento ("tu amigo reservó", "hizo la prueba",
"se apuntó: 30 $ en tu próxima factura") y aviso en cada paso; (3) pedirlo en los momentos de
satisfacción (tras una prueba bien, tras la 4.ª clase, tras una reseña), no en frío; (4) compartir
en un toque por WhatsApp con el mensaje escrito y el código dentro del enlace; (5) picos con fecha
(recompensa doble, Navidad); (6) tramos para las embajadoras (3 amigos = un mes gratis).

## 3. Objetivo (propuesta; Lucia decide el 13 oct)

| | Q4 2026 (hasta el 31 dic) | 30 jun 2027 |
| --- | --- | --- |
| Altas referidas (familias) | **suelo 25 · objetivo 40** | ≥ 10 % de las familias nuevas (≈ 25 al mes) |
| Pruebas referidas reservadas | ≥ 60 | |
| Familias que invitan al menos a una | ≥ 90 (5 % de las activas) | ≥ 10 % de las activas al año |
| Coste por alta referida | ≤ £40 (30 de crédito + incentivo al amigo + prueba gratis) | ≤ £40 |
| Retención de las referidas | se mide desde febrero (suele ser mejor) | ≥ la media |

Por qué 25 y 40: con 1.777 familias, si el 5 % invita a 1,3 amigos de media, el 70 % de esas
pruebas se hace y el 50 % se apunta, salen 40 altas. Con la participación típica del 2,3 % salen
19. Desde el 13 oct quedan 11 semanas: 25 altas son 2,3 por semana; 40 son 3,6. Hoy el ritmo es
0,4 por semana. El 40 solo llega con los arreglos del producto y el empujón por WhatsApp.

Por qué ≤ £40: 30 $ son £22, 30 € £26 y £30, más 3 € de prueba no cobrada y el incentivo al amigo.
Con un LTV12 de contribución de £230 (unit economics de octubre), un referido a £40 da 5,7:1 a
doce meses, frente al 2,9:1 del canal pagado. En la semana de recompensa doble (60) el coste sube
a £44–63 por alta y sigue por debajo del CAC completo de £79.

## 4. Plan: qué hacemos para darlo a conocer

### 4.1 Arreglar antes de empujar (Daniel, 12–15 oct)
1. **Acreditar la recompensa al apuntarse el amigo** y avisar al referidor por email y WhatsApp
   ("tu amigo se apuntó: 30 $ en tu próxima factura"). El caso del 2–6 oct sirve de prueba.
2. **Estado visible en "Tus amigos"**: Invitado → Reservó prueba → Hizo la prueba → Se apuntó, con
   fecha; hoy solo se ve "No siguió".
3. **Tarjeta de referidos en Inicio del panel** (hoy está solo en el menú "Tu cuenta"), con el código,
   el importe y el botón de WhatsApp. Es donde entran 1.000 familias cada diez días.
4. **Importe en la moneda de la familia** (£30, 30 € o 30 $): el panel lo muestra en US$ a todas.
5. **Compartir por WhatsApp con el código dentro del enlace** (diluu.com/trial-sp/?ref=CÓDIGO) y el
   mensaje en el idioma de la familia (textos en referidos-email-2026-10-13.md), para que el amigo
   no tenga que teclear nada.
6. **Guardar el evento de copiar o compartir** para medir cuántas familias comparten, no solo
   cuántas abren la página.

### 4.2 Comunicar (15–31 oct)
1. **Email propio en ES, EN y FR a las 1.777 familias activas** el 15 oct, o el día que Daniel
   confirme el punto 1 (nunca antes: las primeras familias que inviten verían "0 US$"). Lo manda
   Lucia con Claude desde Brevo: Bárbara no toca Brevo y Marta empieza el 13. Texto listo.
2. **WhatsApp a toda la base con plantilla oficial (WABA)** una semana después del email (22 oct),
   si Lucia da el OK: el WhatsApp se abre y se lee; el email, no. Plantilla de marketing en tres
   idiomas con la skill waba-plantilla-nueva (aprobación de Meta: 1–2 días). Coste: una
   conversación de marketing por familia (confirmar la tarifa de Wazzup antes de enviar).
3. **WhatsApp personal a 150 familias embajadoras** (15–31 oct, Lucía F. y Virginia, 10 al día):
   las de más antigüedad entre las 518 con 3 meses o más y 2 plazas o más. Mensaje personal, no
   plantilla. Lista desde la base de producción con nombre, idioma y profesor.
4. **Ventas y operaciones lo dicen siempre**: en la llamada del primer mes (semana 3, Kommo), al
   cerrar bien una incidencia y al pedir una reseña de Google. Una frase, no un discurso.
5. **Redes**: una historia y un post en Instagram ES y FR (Daniela y Morgane) la semana del email.

### 4.3 Momentos automáticos (antes del 15 nov; Marta escribe, Lucia monta en Brevo, Daniel dispara)
- Tras la 4.ª clase asistida: "¿Os está gustando? Invita a otra familia". Necesita que Brevo reciba
  las clases asistidas (atributo o webhook).
- Al referidor, en cada paso del amigo (reservó, hizo la prueba, se apuntó): email y WhatsApp.
- En el email de bienvenida al curso y en el pie del email de factura: "Tu código: DILUU-XXXX".
- Tras una reseña de Google pedida por operaciones: "Gracias; ¿conoces a otra familia?".

### 4.4 Picos con fecha
- ~~10–16 nov: recompensa doble (60) a toda la base~~ Cancelada el 14 oct: requiere código.
- 1–20 dic: "Regala una clase de prueba a otra familia esta Navidad" (Marta, entrega 14), junto a la
  tarjeta regalo.
- Enero: "vuelta al cole" con el código en la campaña de enero.

### 4.5 Incentivo (propuesta para el 13 oct)
Hoy el amigo ahorra 3 €. Propongo **"Dale 10, llévate 30"**: el amigo hace la prueba gratis y tiene
10 (£, € o $) de descuento en su primera cuota si se apunta con el código; quien invita sigue
cobrando 30 por alumno, y al tercer amigo apuntado recibe 30 más (≈ un mes de clase gratis). Coste
por alta: 40 unidades ≈ £32–43 según moneda. Alternativa más barata si Lucia no quiere tocar el
precio: mantener la prueba gratis y probar el descuento al amigo solo en la semana de recompensa
doble.

## 5. Calendario y responsables

| Fecha (Bali) | Qué | Quién |
| --- | --- | --- |
| 12 oct | Preguntas a Daniel (sección 8) y lista de 150 embajadoras | Lucia con Claude |
| 13 oct | Decisiones de la sección 7 | Lucia |
| 13–15 oct | Acreditación, aviso al referidor, moneda, tarjeta en Inicio, enlace con código | Daniel |
| 15 oct | Email ES/EN/FR a familias activas (cuando el punto 4.1.1 esté confirmado) | Lucia con Claude (Brevo, con OK en la conversación) |
| 15–31 oct | WhatsApp personal a 150 embajadoras, 10 al día | Lucía F. y Virginia |
| 15 oct | Frase de referidos en el guion del primer mes y de reseñas (Kommo) | Lucia → ventas y ops |
| 16–17 oct | Historia y post en Instagram ES y FR | Daniela y Morgane |
| 20 oct | Plantilla WABA de referidos enviada a aprobar | Lucia con Claude |
| 22 oct | WhatsApp a toda la base (si Lucia da el OK) | Lucia con Claude (Wazzup) |
| 2 nov | Primera lectura con 14 días: participación, pruebas, altas, coste | registro-semanal |
| 5 nov (límite 8 nov) | Textos: email 4.ª clase y aviso al referidor (sin recompensa doble) | Marta |
| Antes del 15 nov | Automatizaciones activas en Brevo y disparadores en el panel | Lucia con Claude · Daniel |
| 16 nov y 15 dic | Lecturas: ¿pesa el incentivo? ¿llegamos a 25/40? | revision-mensual |

## 6. Cómo se mide
- `scripts/referidos.sh INI FIN` (base de producción): familias con código, amigos invitados por
  estado y recompensas acreditadas, familias que invitan, pruebas referidas (hechas, canceladas,
  convertidas) y altas referidas. La rutina de los lunes lo corre para la semana y el trimestre y
  lo lleva a la fila Referidos del dashboard; la revisión mensual añade el coste por alta y, desde
  febrero, la retención de las familias referidas frente al resto.
- Definiciones en docs/medicion/fuentes.md. Stripe solo sirve para comprobar que el crédito de 30
  se aplicó en la factura del referidor.
- Clasificación hoy: ARREGLAR (defecto de acreditación). Pasa a MEDIR el día que Daniel confirme el
  arreglo y a ESCALAR o CORTAR con 14 días de datos tras el email (2 nov).

## 7. Decisiones para Lucia (13 oct)
1. Email de referidos: el 15 oct condicionado al arreglo de la acreditación (propuesta), o el 13 tal
   como estaba.
2. Incentivo del amigo: "Dale 10, llévate 30" con tramo al tercer amigo, o seguir con prueba gratis.
3. Objetivo del trimestre: suelo 25, objetivo 40 altas referidas, ≤ £40 por alta.
4. WhatsApp masivo por WABA el 22 oct: sí o no (es el canal con más alcance y tiene coste y riesgo
   de saturar; en diciembre hay otro envío previsto).
5. Quién hace los 150 WhatsApp personales: Lucía F. y Virginia (propuesta) o Genesis.

## 8. Preguntas para Daniel (12 oct)
1. ¿Cuándo pasa un referido a convertido y cómo se acredita el importe (saldo de cliente en Stripe,
   cupón en la siguiente factura)? El referido del 2 oct tiene matrícula desde el 6 oct y sigue en
   TRIAL_SCHEDULED con `earned` vacío.
2. ¿El código se crea al abrir "Referidos"? Si es así, lo uso como medida de visitas.
3. ¿Qué texto y enlace manda "Compartir por WhatsApp"? ¿Puede el enlace llevar el código
   (`?ref=`) para que la reserva lo rellene sola?
4. ¿Se puede mostrar el importe en la moneda de la familia y guardar el evento de copiar/compartir?
5. Avisos al referidor en cada paso del amigo (email y plantilla WABA) y tarjeta en Inicio.
6. Para la automatización de la 4.ª clase: atributo "clases asistidas" en Brevo o webhook.
7. Descuento al amigo en la primera cuota: ¿se puede aplicar en el checkout de curso directo con
   el código, como los códigos de ventas?

## Fuentes externas
- ReferralCandy, "Why subscription brands have the highest referral rates" y "Referral program
  benchmarks 2025": https://www.referralcandy.com/blog/why-subscription-brands-have-the-highest-referral-rates-25-data-points-that-explain-the-gap ·
  https://www.referralcandy.com/blog/referral-program-benchmarks-whats-a-good-conversion-rate-in-2025
- Extole, "Referral stats to know in 2026": https://extole.com/blog/referral-stats-to-know-in-2026
- GrowSurf, estadísticas de referidos: https://growsurf.com/statistics/customer-referral-statistics/
- Outschool, programa de referidos de padres: https://support.outschool.com/en/articles/2087332-parent-referral-program
- Preply, programa de referidos para alumnos: https://help.preply.com/en/articles/16818877-referral-reward-for-students-where-is-it-and-how-do-i-use-it
- Novakid (cupones y bonus, sin verificar en su web): https://www.promocodes.com/novakid-coupons
