# «Enero a mitad de precio» · 16–21 dic 2026

Oferta de Lucia (14 dic 2026): enero al 50 % y lo que queda de diciembre gratis para quien se apunte antes del 22 de
diciembre. Para familias que ya hicieron la clase de prueba y, desde el 16 dic, también para las que tuvieron curso y
cancelaron; nada en la web pública ni en anuncios.
**Estado (16 dic, ≈ 18:50 Bali): página en vivo, cortesía y código creados por Lucia y email 1 programado en Brevo
para los dos públicos (25 campañas en cola, etiqueta `enero-50`). La plantilla de WhatsApp no existe.** Plan y seguimiento en la pestaña
Lanzamientos del artefacto «Plan 2027 de Diluu» (`oferta-enero-50`). Las secciones 1 y 2 están al día; el resto es la
ficha del 14 dic, con las diferencias anotadas.

Fuentes: base de producción (lectura del 14 dic), Stripe por el conector (solo lectura, 14 dic), landings en
`~/workspaces/design-system/landings/` (Black Friday y Propósito 2027).

## 1. Ficha del experimento

- **Hipótesis:** quien hizo la prueba en noviembre o diciembre y espera a enero reserva ahora si enero cuesta la mitad
  y no tiene que empezar en diciembre.
- **A quién (recuento del 16 dic; `_email-preview/enero-50/publico.py` y `exfamilias.py`, base de producción y Brevo):**
  - **Probaron y no se apuntaron: 285 familias.** Asistieron a una prueba desde el 1 oct y no tienen matrícula: 503;
    fuera las 218 que ya recibieron por email la oferta de Black Friday (Lucia, 16 dic). 244 tienen la prueba de hace
    7 días o más el 17 dic (212 de 0–30 días y 32 de 31–75) y 41 son más recientes: van el 21, para que no les llegue
    pegado al mensaje de curso directo (Lucia, 16 dic). EE. UU.: 151 de 285 (53 %); Reino Unido 45 y Canadá 31 entre
    las 244.
  - **Cancelaron: 1.749 familias** (Lucia, 16 dic: «las de la ruleta de Black Friday»). Tuvieron matrícula y hoy no
    tienen plaza activa ni reserva futura: 1.757, menos 8 bloqueadas en Brevo. 1.522 recibieron la ruleta. Se fueron
    hace ≤ 90 días 350, de 91 a 365 días 829 y hace más de un año 570. Español 1.499 y francés 250. EE. UU. 576
    (33 %), Reino Unido 409, Australia 148.
  - Fuera de los dos: familias activas, con prueba o reserva futura, profes y bloqueadas en Brevo. En EE. UU. solo
    llega el email y el seguimiento de ventas.
  - En las listas de Brevo (16 dic, 18:41 Bali; `programar.py`): 220 de prueba y 1.712 que cancelaron (fuera además
    profes y correos internos).
- **Control:** 10 % al azar del público de prueba, fijado el 16 dic (28 familias; no se vuelve a sortear).
  **Las familias que cancelaron van todas, sin grupo de control** (Lucia, 16 dic: «No, envía a todas»). No se sabrá
  cuántas habrían vuelto solas; referencia, noviembre: 22 familias que volvieron en el mes (≈ 5 por semana).
- **Éxito:** ≥ 20 familias más que las que da el ritmo del grupo de control, entre el 16 y el 22 dic. Es una
  estimación sin precedente. Punto de equilibrio: ≈ 12 familias adicionales.
- **Coste por familia:** ≈ £43 (medio enero, £34, más la semana de diciembre, ≈ £9). Lo que deja la familia en
  12 meses baja de £248 a ≈ £205.
- **Coste máximo:** 250 usos del código (≈ £10,7k de contribución que se deja de cobrar). El código se corta ahí.
- **Revisión:** 23 dic (altas frente al control) y 15 feb 2027 (pago de febrero frente al 93 % de una cohorte normal).

## 2. Calendario

| Cuándo | Qué | A quién |
| --- | --- | --- |
| Mié 16 dic, 15:00 UTC (23:00 Bali) | Email 1, tanda de América, Europa y África | 1.514 que cancelaron y 210 de prueba |
| Jue 17 dic, 05:00 UTC (13:00 Bali) | Email 1, tanda de Asia y Oceanía | 198 que cancelaron y 10 de prueba |
| Jue 17 dic | Plantillas de WhatsApp del último día enviadas a aprobación de Meta | — |
| 16–21 dic | Mensaje de ventas en el seguimiento | Pruebas de esa semana y conversaciones abiertas |
| Lun 21 dic | Email a las 41 familias con la prueba reciente | 41 |
| Lun 21 dic, 09:00 y 15:00 UTC (17:00 y 23:00 Bali) | WhatsApp del último día, en dos tandas por zona como en Black Friday | Fuera de EE. UU. y sin reserva: ≈ 121 de prueba y 713–1.173 de las que cancelaron |

Calendario de Lucia del 16 dic: emails hoy y mañana y un WhatsApp «la semana que viene». Los dos públicos salen
en las dos tandas, repartidos por zona horaria como el email 3 de Black Friday; media hora antes de cada una
(`limpiar_antes.sh`) se quita de las listas a quien ya se haya matriculado o tenga reserva. El WhatsApp solo puede ir el
lunes 21: la oferta se cierra esa noche, la página redirige el 22 y el 23 empieza la pausa. Sustituye al WhatsApp
del 17 y al email 2 del 21 de la ficha del 14 dic.

Tope por familia: un email y, fuera de EE. UU., un WhatsApp. Estas familias entran después en la ventana del
5–17 ene (hasta 3 emails y 1 WhatsApp más).

**Sin decidir (Lucia):** si el WhatsApp va a todas las familias que cancelaron de fuera de EE. UU. (1.173) o solo a las que se fueron en los últimos 12 meses (713, propuesta de Claude: 570 llevan más de un
año fuera y un WhatsApp de marketing a quien no nos espera sube los bloqueos); y un email de «último día» el 21
solo a EE. UU., donde no llega el WhatsApp (53 % de las de prueba y 33 % de las que cancelaron).

## 3. Cupón (para crearlo en el panel de Stripe)

| Campo | Valor |
| --- | --- |
| Cupón, nombre (lo ve la familia en el recibo) | Enero a mitad de precio |
| Tipo | 50 % de descuento |
| Duración | Una vez (`once`): solo el primer cobro; la renovación sale a precio normal |
| Canjeable hasta | 22 dic 2026, 12:00 UTC (cubre el 21 dic hasta medianoche en toda América) |
| Metadatos | `campaign = enero-50` |
| Código promocional | `ENERO50` |
| Caducidad del código | 22 dic 2026, 12:00 UTC |
| Máximo de usos | 250 |
| «Solo primer pedido» | **Sin marcar** |

**Creado por Lucia el 16 dic, con tres diferencias respecto a esta ficha:** cupón y código caducan el 23 dic a las
23:59 UTC, sin máximo de usos y sin el metadato `campaign` (la página redirige igualmente el 22 dic).

Tres avisos, vistos el 14 dic en Stripe:

- **«Solo primer pedido» dejaría fuera a estas familias:** ya pagaron la clase de prueba (3 € o 4 $), así que para
  Stripe no es su primer pedido. El código `PRIMERMES` (10 %, creado el 12 dic, caduca el 15 dic a las 23:59 UTC)
  tiene esa casilla marcada y lleva 0 usos.
- **Los cupones actuales no están limitados a un plan.** Ni el del 10 % ni los de Propósito llevan restricción de
  producto. Un 50 % tecleado en un pago trimestral o anual descontaría la mitad de ese cobro entero. Hay que
  preguntarle a Daniel si el backend puede aceptar `ENERO50` solo con el plan mensual; si no, el freno es que la
  página de la oferta solo ofrece el mensual y que el código no se escribe en ningún texto.
- **No se suma con otros:** el pago admite un solo código. Esa semana ventas no da el 10 % a quien recibe esta oferta.

## 4. Enlace

**Página generada el 14 dic, sin subir:** `diluu.com/enero-50/` (español) y `diluu.com/enero-50-fr/` (francés), cada
una en español, inglés y francés. Generador y notas en `~/workspaces/design-system/landings/enero-mitad-precio/`
(`build.py`, `NOTES.md`); sale del generador de Black Friday con el calendario del parón de Propósito 2027.

- Solo plan mensual, 1 o 2 clases a la semana. Precio normal tachado y la mitad al lado, leídos de `class-prices`.
- `source` fijo `enero-50`; la cortesía `enero-50=2027-01-03` en `sales.courtesyCampaigns` la da de alta Lucia.
- El código `ENERO50` lo pone la página; la familia no teclea nada.
- **«¿Cuándo empieza?»** al elegir horario: «Esta semana» (clases gratis hasta el 22 dic) o «El 4 de enero».
- Si el servidor no confirma la mitad del precio, o rechaza el código, el pago no se abre y sale el WhatsApp.
- Desde el 22 dic (hora de la familia, o las 12:00 UTC) redirige a `/reserva/` o `/reserva-fr/`. Sin indexar.
- UTM: `utm_source=brevo&utm_medium=email&utm_campaign=enero_50&utm_content=prueba_0_30` (o `prueba_31_75`,
  `ultimo_dia`); en WhatsApp, `utm_source=whatsapp&utm_medium=waba&utm_campaign=enero_50`.

Probado en local con el pago simulado (16, 17 y 18 dic; euros, libras y dólares; móvil): 51 € → 25,50 €,
42 £ → 21 £, 56 $ → 28 $; primera clase el 5 de enero al elegir «El 4 de enero»; el 22 dic redirige.

**Orden para ponerla en marcha:** (1) cortesía, (2) cupón y código en Stripe, (3) subir la página, (4) recorrido en
vivo hasta la pantalla de pago, sin pagar. La cortesía va antes que el código: con código y sin cortesía, las
4 semanas pagadas empezarían a contar en diciembre.

## 5. Emails

Se montan con el generador de los emails de Black Friday (`_email-preview/black-friday/build.mjs`): misma plantilla,
reseñas y pie. `{idioma}` es «español» o «francés» según la prueba que hizo la familia. Sin precios en el texto: los
pinta la página. Tratamiento de tú, como en Black Friday.

### Email 1 · español

- **Asunto:** Enero a mitad de precio para quien ya hizo la prueba
- **Texto previo:** Reserva antes del lunes 21: pagas la mitad de enero y las clases que quedan de diciembre son gratis.
- **Antetítulo:** SOLO PARA FAMILIAS QUE YA HICIERON LA PRUEBA · HASTA EL 21 DE DICIEMBRE
- **Titular:** Enero, a mitad de precio
- **Entrada:** Tu hijo ya ha probado su clase de {idioma}. Reserva su plaza antes del lunes 21 de diciembre y pagas
  la mitad de enero. Las clases que quedan de diciembre son gratis.
- **Botón:** Reservar su plaza de enero
- **Bajo el botón:** Sin permanencia · Desde febrero, precio normal

**¿Prefieres que empiece en enero?**
Muchas familias nos dicen que prefieren empezar después de las vacaciones. Perfecto: hoy eliges grupo y horario y tu
hijo empieza el 4 de enero. El descuento es el mismo. Y si quiere empezar ya, las clases hasta el 22 de diciembre no
se pagan.

**Así funciona**

1. **Reserva antes del lunes 21.** Eliges 1 o 2 clases a la semana y el horario. Hoy pagas enero a mitad de precio.
2. **Empieza cuando quieras.** Esta semana, con las clases hasta el 22 de diciembre gratis, o directamente el 4 de enero.
3. **Desde el 4 de enero, sus 4 semanas.** Mismo grupo y mismo profe. En febrero el plan sigue a precio normal y lo
   cancelas cuando quieras.

**Franja de fechas:** Hasta el 22 dic · Clases gratis | 23 dic → 3 ene · Vacaciones de Diluu | Desde el 4 ene · Enero
al 50 %

- **Cierre:** Su plaza de enero, a mitad de precio
- **Botón:** Reservar su plaza de enero
- **Letra pequeña:** Oferta para familias que ya han hecho la clase de prueba y no tienen curso, válida hasta el
  lunes 21 de diciembre de 2026. Hoy pagas el plan mensual de enero (4 semanas, desde el 4 de enero) con un 50 % de
  descuento; las clases hasta el 22 de diciembre son gratis. Del 23 de diciembre al 3 de enero no hay clases. El
  descuento se aplica una vez, al primer pago; la renovación es a precio normal y la cancelas cuando quieras. El pago
  de enero no es reembolsable.

### Email 1 · inglés

- **Subject:** January at half price, for families who've done the trial
- **Preheader:** Book by Monday 21 December: pay half for January, and the classes left in December are free.
- **Kicker:** ONLY FOR FAMILIES WHO'VE DONE THE TRIAL · UNTIL 21 DECEMBER
- **Headline:** January, half price
- **Intro:** Your child has already tried their {language} class. Book their place by Monday 21 December and pay
  half for January. The classes left in December are free.
- **Button:** Book their January place
- **Under the button:** No commitment · Regular price from February

**Would you rather start in January?**
Many families tell us they'd prefer to start after the holidays. That's fine: choose the group and time today and
your child starts on 4 January. The discount is the same. And if they'd like to start now, the classes until
22 December are on us.

**How it works**

1. **Book by Monday 21 December.** Choose 1 or 2 classes a week and the time. Today you pay January at half price.
2. **Start whenever you like.** This week, with the classes until 22 December free, or straight on 4 January.
3. **From 4 January, their 4 weeks.** Same group, same teacher. In February the plan continues at the regular price
   and you can cancel whenever you want.

**Date strip:** Until 22 Dec · Free classes | 23 Dec → 3 Jan · Diluu holidays | From 4 Jan · January at 50% off

- **Closing:** Their January place, at half price
- **Button:** Book their January place
- **Small print:** Offer for families who have done the trial class and are not enrolled, valid until Monday
  21 December 2026. Today you pay the monthly plan for January (4 weeks, from 4 January) with 50% off; the classes
  until 22 December are free. There are no classes from 23 December to 3 January. The discount applies once, to the
  first payment; the plan renews at the regular price and you can cancel whenever you want. The January payment is
  non-refundable.

### Email 1 · francés

- **Objet :** Janvier à moitié prix pour les familles qui ont fait l'essai
- **Pré-en-tête :** Réservez avant le lundi 21 décembre : janvier à moitié prix, et les cours qui restent en décembre
  sont offerts.
- **Surtitre :** RÉSERVÉ AUX FAMILLES QUI ONT FAIT L'ESSAI · JUSQU'AU 21 DÉCEMBRE
- **Titre :** Janvier, à moitié prix
- **Introduction :** Votre enfant a déjà essayé son cours de {langue}. Réservez sa place avant le lundi 21 décembre
  et payez janvier à moitié prix. Les cours qui restent en décembre sont offerts.
- **Bouton :** Réserver sa place de janvier
- **Sous le bouton :** Sans engagement · Prix normal à partir de février

**Vous préférez commencer en janvier ?**
Beaucoup de familles nous disent qu'elles préfèrent commencer après les vacances. Aucun problème : vous choisissez
aujourd'hui le groupe et l'horaire, et votre enfant commence le 4 janvier. La réduction est la même. Et s'il veut
commencer tout de suite, les cours jusqu'au 22 décembre sont offerts.

**Comment ça marche**

1. **Réservez avant le lundi 21 décembre.** Vous choisissez 1 ou 2 cours par semaine et l'horaire. Aujourd'hui, vous
   payez janvier à moitié prix.
2. **Commencez quand vous voulez.** Cette semaine, avec les cours jusqu'au 22 décembre offerts, ou directement le
   4 janvier.
3. **À partir du 4 janvier, ses 4 semaines.** Même groupe, même professeur. En février, l'abonnement continue au prix
   normal et vous pouvez l'annuler quand vous voulez.

**Bandeau de dates :** Jusqu'au 22 déc. · Cours offerts | 23 déc. → 3 janv. · Vacances de Diluu | Dès le 4 janv. ·
Janvier à −50 %

- **Conclusion :** Sa place de janvier, à moitié prix
- **Bouton :** Réserver sa place de janvier
- **Mentions :** Offre réservée aux familles qui ont déjà fait le cours d'essai et ne sont pas inscrites, valable
  jusqu'au lundi 21 décembre 2026. Vous payez aujourd'hui l'abonnement mensuel de janvier (4 semaines, à partir du
  4 janvier) avec 50 % de réduction ; les cours jusqu'au 22 décembre sont offerts. Il n'y a pas de cours du
  23 décembre au 3 janvier. La réduction s'applique une seule fois, au premier paiement ; le renouvellement se fait
  au prix normal et vous pouvez l'annuler quand vous voulez. Le paiement de janvier n'est pas remboursable.

### Email 2 · último día (lunes 21 dic)

Misma plantilla y misma letra pequeña que el email 1; cambian estas piezas.

| Pieza | Español | Inglés | Francés |
| --- | --- | --- | --- |
| Asunto | Hoy se acaba: enero a mitad de precio | Ends today: January at half price | Dernier jour : janvier à moitié prix |
| Texto previo | Última oportunidad de reservar su plaza de enero pagando la mitad. Empieza el 4 de enero. | Last chance to book their January place for half the price. They start on 4 January. | Dernière occasion de réserver sa place de janvier à moitié prix. Début le 4 janvier. |
| Antetítulo | ÚLTIMO DÍA · SE ACABA ESTA NOCHE | LAST DAY · ENDS TONIGHT | DERNIER JOUR · L'OFFRE SE TERMINE CE SOIR |
| Titular | Último día: enero a mitad de precio | Last day: January at half price | Dernier jour : janvier à moitié prix |
| Entrada | Esta noche se cierra la oferta para las familias que ya hicieron la prueba. Reserva hoy la plaza de tu hijo y empieza el 4 de enero, a la vuelta de vacaciones, pagando la mitad de enero. | The offer for families who've done the trial closes tonight. Book your child's place today and they start on 4 January, after the holidays, with January at half price. | L'offre réservée aux familles qui ont fait l'essai se termine ce soir. Réservez aujourd'hui la place de votre enfant : il commence le 4 janvier, après les vacances, avec janvier à moitié prix. |
| Botón | Reservar antes de esta noche | Book before tonight | Réserver avant ce soir |
| Bajo el botón | Desde mañana, precio normal | Regular price from tomorrow | Prix normal dès demain |

## 6. WhatsApp

Plantilla de marketing nueva, un hueco (`nombre_familia`), un botón con enlace y dos de respuesta rápida. Se da de
alta con la skill `waba-plantilla-nueva` cuando Lucia dé el OK; Meta tarda en aprobarla, así que conviene enviarla a
aprobación el martes 15. No se entrega a números de EE. UU. La respuesta «Prefiero enero» abre la conversación para
que ventas mande el enlace.

| | Texto | Botones |
| --- | --- | --- |
| Español | Hola, {nombre_familia}. Como tu hijo ya hizo la clase de prueba, tenemos una oferta para ti que no está en la web: enero a mitad de precio si reservas antes del lunes 21 de diciembre. Puede empezar esta semana (las clases hasta el 22 son gratis) o el 4 de enero, a la vuelta de vacaciones. | Ver la oferta · Prefiero enero · Ahora no |
| Inglés | Hi {nombre_familia}. As your child has already done the trial class, we have an offer for you that isn't on the website: January at half price if you book by Monday 21 December. They can start this week (classes until the 22nd are free) or on 4 January, after the holidays. | See the offer · I'd rather January · Not now |
| Francés | Bonjour {nombre_familia}. Comme votre enfant a déjà fait le cours d'essai, nous avons une offre pour vous qui n'est pas sur le site : janvier à moitié prix si vous réservez avant le lundi 21 décembre. Il peut commencer cette semaine (les cours jusqu'au 22 sont offerts) ou le 4 janvier, après les vacances. | Voir l'offre · Plutôt en janvier · Pas maintenant |

### WhatsApp del último día (lunes 21 dic) · propuesta de Claude, sin aprobar

Sustituye a la plantilla de arriba, que estaba escrita para el jueves 17. Dos plantillas de marketing (prueba y
exfamilias), cada una en tres idiomas, con un hueco (`nombre_familia`), botón con enlace («Ver la oferta») y dos de
respuesta rápida («Tengo una duda» · «Ahora no»). Hoy no existe ninguna en la cuenta (comprobado el 16 dic con
`waba-templates.cjs list`): hay que enviarlas a Meta el jueves 17 con la skill `waba-plantilla-nueva`. Enlace:
`utm_source=whatsapp&utm_medium=waba&utm_campaign=enero_50&utm_content=ultimo_dia_prueba` (o `ultimo_dia_ex`, con
`aud=ex`).

| | Prueba sin curso | Familias que cancelaron |
| --- | --- | --- |
| Español | Hola, {nombre_familia}. Hoy es el último día de la oferta para las familias que ya hicieron la clase de prueba: enero a mitad de precio si reservas antes de esta noche. Eliges grupo y horario hoy y tu hijo empieza el 4 de enero, a la vuelta de vacaciones. | Hola, {nombre_familia}. Hoy es el último día para volver a Diluu con enero a mitad de precio. Eliges grupo y horario hoy y tu hijo empieza el 4 de enero, a la vuelta de vacaciones. |
| Inglés | Hi {nombre_familia}. Today is the last day of our offer for families who've done the trial class: January at half price if you book before tonight. Choose the group and time today and your child starts on 4 January, after the holidays. | Hi {nombre_familia}. Today is the last day to come back to Diluu with January at half price. Choose the group and time today and your child starts on 4 January, after the holidays. |
| Francés | Bonjour {nombre_familia}. C'est le dernier jour de l'offre réservée aux familles qui ont fait le cours d'essai : janvier à moitié prix si vous réservez avant ce soir. Vous choisissez le groupe et l'horaire aujourd'hui et votre enfant commence le 4 janvier, après les vacances. | Bonjour {nombre_familia}. C'est le dernier jour pour revenir chez Diluu avec janvier à moitié prix. Vous choisissez le groupe et l'horaire aujourd'hui et votre enfant commence le 4 janvier, après les vacances. |

Coste: $0,06–0,08 por mensaje; ≈ $50–105 según a cuántas familias que cancelaron vaya.

**Mensaje de ventas** (seguimiento persona a persona, también en EE. UU.):

> Te cuento una cosa que solo damos a las familias que ya hicieron la prueba: si reservas antes del lunes 21, pagas
> la mitad de enero. Si prefieres que empiece después de las vacaciones, eliges ahora el horario y empieza el 4 de
> enero con el mismo descuento. Te dejo el enlace: {enlace}

## 7. Sin comprobar

- Comprobado el 16 dic en vivo, sin pagar (dólares, euros y libras): el pago mensual cobra la mitad con el código y
  la cortesía juntos, y deja elegir la primera clase el 4 de enero. Falta un cobro real y el pago en dólares
  canadienses.
- Si el backend puede limitar `ENERO50` al plan mensual.
- La letra pequeña copia las condiciones de Black Friday («el pago de enero no es reembolsable»): la confirma Lucia.
- Las traducciones al inglés y al francés son de Claude, sin revisión nativa.

## 8. Ampliación hasta el 31 de diciembre (Lucia, 22 dic, ≈ 00:30 Bali)

La oferta pasa de cerrar el lunes 21 a cerrar el **jueves 31 de diciembre**. Desde el 23 dic no hay clases, así que
deja de regalar las clases de diciembre: es **enero a mitad de precio, empezando la semana del 4 de enero**.

- **Landing:** regenerada en local el 22 dic (`app.js?v=3`), **sin subir**. Cierra el 1 ene, fechas al 31 dic y sin
  «clases de diciembre gratis»; detalle y pruebas en `~/workspaces/design-system/landings/enero-mitad-precio/NOTES.md`.
  La versión en vivo (v=2) se cierra sola el 22 dic.
- **Stripe (Lucia):** el cupón actual caduca el 23 dic a las 23:59 UTC y no se puede alargar; hace falta cupón y
  código nuevos (mismo texto `ENERO50`, desactivando antes el actual) que lleguen al 1 ene a las 12:00 UTC.
- **Dato:** el código lleva 23 usos (Stripe, 22 dic ≈ 00:45 Bali).

**Mensaje de ventas, propuesto por Claude (sustituye al de la sección 6):**

> Te cuento una cosa que solo damos a las familias que ya hicieron la prueba: si reservas antes del jueves 31 de
> diciembre, pagas la mitad de enero. Eliges ahora el grupo y el horario y empieza la semana del 4 de enero, a la
> vuelta de vacaciones. Te dejo el enlace: {enlace}

**Qué contar a ventas:** la oferta sigue hasta el 31 dic; ya no hay clases gratis en diciembre (del 23 dic al 3 ene
no hay clases) y todo el mundo empieza la semana del 4 ene; el enlace y el código son los mismos; no mandar el enlace
hasta que la landing nueva esté subida.

Sin decidir: si se vuelve a escribir a las familias de los emails y del WhatsApp del 16–21 dic (se les dijo «hasta el
21») y la fecha de la revisión de altas (hoy, 23 dic).

**WhatsApp, decidido (Lucia, 25 dic):** a las 102 familias que recibieron «Hoy es el último día» el 21 dic no se les
vuelve a escribir por WhatsApp; no se crea plantilla «sigue hasta el 31». El 31 dic sale la misma plantilla
(`enero50_ultimo_dia_prueba_{esp|fra}_v2`) solo a las familias de fuera de EE. UU. y Canadá que no la recibieron el 21
(36 según el plan del 22 dic; se recuenta ese día). El script del envío ya excluye por teléfono a quien figura en
`whatsapp_enero50_enviados.json`.

