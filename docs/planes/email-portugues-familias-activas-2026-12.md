# Email de portugués a las familias activas (30 dic) y WhatsApp del 3 de enero

Texto de Claude del 25 dic 2026 (≈ 16:10 Bali, segunda versión), a partir del encargo de Lucia: el portugués es el
protagonista, se recuerda que las clases vuelven el 4 de enero y que 2027 trae más eventos (cocina, manualidades,
cultura) y los cuadernos de leer y escribir. **El email lo monta Lucia con el sistema de diseño: este fichero es el
brief de texto.** Textos sin revisar por Lucia; el francés, sin revisar por Morgane.

## Estado, 25 dic ≈ 16:10 Bali

- **Email, miércoles 30 dic** (Lucia). En Brevo **no hay ningún borrador**: los seis que montó Claude por la tarde
  (campañas 514–519) se borraron a petición de Lucia («voy a hacer el mail con el sistema de diseño»).
- **Las listas de Brevo siguen y son las del envío** (195–200, carpeta `PT_ACTIVAS_30DIC`): **2.008 familias** =
  2.010 con alguna plaza que sigue después del 4 ene, menos 2 profes.

  | Idioma de contacto | Europa y América | Asia y Oceanía |
  | --- | --- | --- |
  | Español | lista 195 · 1.083 | lista 198 · 85 |
  | Inglés | lista 196 · 463 | lista 199 · 31 |
  | Francés | lista 197 · 298 | lista 200 · 48 |

  Se sacan de producción con `~/workspaces/design-system/landings/_email-preview/portugues-activas/programar.py`
  (el `build.mjs` de esa carpeta queda sustituido). Conviene recargarlas el 29 dic por si hay altas o bajas.
- **Cambios de copy de Lucia (≈ 16:00 Bali):** más entusiasmo, y el bloque de invitar deja de decir «una familia que
  hable portugués en casa» y pasa a «que quiera que sus hijos aprendan o mejoren su portugués», porque las clases
  son también para principiantes.
- **El código para las familias activas no existe y un código de Stripe no vale en la prueba.** La reserva
  (`/trial-pt/app.js?v=11`) solo acepta códigos de referido (el propio, rechazado) y códigos de prueba gratis de la
  plataforma, que son solo para familias nuevas. Hace falta que Daniel deje pasar un código para familias que ya son
  alumnas (pendiente `u-261225-pt-codigo-activas`, 28 dic). En el texto va como **[CÓDIGO]**.
- **Falta para programarlo:** el email montado, el código, la reserva de portugués de punta a punta (29 dic) y el OK
  de Lucia. Para el WhatsApp: el OK de Lucia a enviar la plantilla a Meta (28 dic).

## Datos leídos el 25 dic

- **Público:** 2.022 familias con plaza activa (base de producción). EE. UU. 836 (41 %), Reino Unido 492, Alemania
  121, Australia 109, Países Bajos 74, Francia 63, Canadá 32. Ninguna en Brasil ni en Portugal.
- **Brevo no tenía lista de familias activas** ni ninguna campaña clásica a ese público desde el 1 oct: Navidad,
  Papá Noel y Nochevieja son plantillas que envía el panel. No hay tasa de apertura propia. Referencia: exfamilias
  37–39 % de aperturas únicas, pero solo 9 % «rastreables» (el resto son aperturas automáticas de Apple Mail).
- **`diluu.com/trial-pt/?code=DILUU-XXXXXX`** deja el código ya escrito en la reserva. Sin probar una reserva gratis
  de portugués de punta a punta.
- **Referidos, 1 oct–25 dic** (`scripts/referidos.sh`): 996 familias con código (820 activas), 8 familias han
  invitado a alguien, 17 pruebas referidas y 5 familias matriculadas; las 5 con sus 30 acreditados.
- **WhatsApp:** no existe plantilla para este mensaje. `nochevieja_2026_invitacion_{es|en|fr}` figura en la cuenta
  como MARKETING (Lucia: es de utilidad).

## Calendario

| Fecha | Qué | Estado |
| --- | --- | --- |
| Lun 28 dic | Código para las familias activas (Daniel). Plantilla de WhatsApp a Meta | Pendiente |
| Mar 29 dic | Reserva de portugués de punta a punta. Recargar listas. Email de prueba | Pendiente |
| Mié 30 dic | Email: 05:00 UTC (13:00 Bali) Asia y Oceanía; 15:00 UTC (23:00 Bali) Europa y América | Fecha de Lucia; horas de Claude |
| Dom 3 ene | WhatsApp a quien no abrió, fuera de EE. UU. y Canadá: 05:00 UTC Asia y Oceanía; 09:00 UTC (17:00 Bali) Europa | Idea de Lucia; horas de Claude |
| Lun 4 ene | EE. UU.: SMS si Brevo ha aprobado el número; si no, segundo email a quien no abrió | Lucia |

Regla de los 5 días: del 30 dic al email del libro (no antes del 7 ene) hay 8 días. Si EE. UU. recibe un segundo
email el 4 ene, el del libro no sale antes del 9 ene para esas familias.

## Enlaces del email

- Botón 1, página de clases según el idioma, con `?utm_source=brevo&utm_medium=email&utm_campaign=pt-lanzamiento-activas`:
  ES `https://diluu.com/es/clases-de-portugues-para-ninos-online/` · EN `https://diluu.com/portuguese-classes-for-kids/`
  · FR `https://diluu.com/fr/cours-de-portugais-pour-enfants-en-ligne/`
- Botón 2: `https://students.diluu.com/referrals`
- En el texto: `diluu.com/trial-pt` → `https://diluu.com/trial-pt/` con el mismo utm
- Pie: enlace de baja (`{{ unsubscribe }}`) y «ver en navegador» (`{{ mirror }}`), por ser campaña clásica

## Email · ES (de tú, nunca vosotros)

**Asunto:** ¡Diluu ya habla portugués! 🇧🇷
**Preheader:** Y el lunes 4 de enero vuelven las clases. ¡Tenemos muchas ganas de verlos!

**Cabecera:** Novedad 2027 · ¡Diluu ya habla portugués! · Primeras clases: lunes 4 de enero

¡Hola!

Empezamos 2027 con una noticia que llevábamos semanas deseando contarte: **¡Diluu ya tiene clases de portugués!** 🎉

Son clases en directo de portugués de Brasil para niños de 4 a 12 años, con profes nativos, en grupos pequeños y
con el mismo método de juego que ya conoces de las clases de tus hijos. Para los que ya lo hablan en casa y para
los que empiezan de cero. ¡Las primeras clases arrancan el lunes 4 de enero!

[Botón: Ver las clases de portugués]

**¿Conoces a alguna familia que quiera que sus hijos aprendan o mejoren su portugués?**

¡Invítala! Con tu código de referido:

- 🎁 **Su clase de prueba es gratis.** Solo tiene que escribir tu código al reservar.
- 💙 **Y tú recibes 30 €** (o 30 $ / £30, según tu moneda) de descuento en tu siguiente factura si esa familia se
  apunta.

Tu código te espera en tu panel, en «Referidos». Envíaselo junto con este enlace: **diluu.com/trial-pt**

[Botón: Ver mi código]

**¿Y tus hijos? ¡También pueden probarlo gratis!**

Si te apetece que se animen con un idioma más, reserva su clase de prueba de portugués en **diluu.com/trial-pt**
con el código **[CÓDIGO]**.

**¡El lunes 4 de enero vuelven las clases!**

Tus hijos retoman sus clases esa semana, en su día y hora de siempre. ¡Tenemos muchas ganas de volver a verlos!

**Y 2027 viene cargado de planes**

- 🎨 **Más eventos y más variados:** cocina, manualidades, cultura… Gratis para tus hijos.
- 📚 **Cuadernos para aprender a leer y escribir en casa:** el de español llega en enero y el de francés, en
  febrero. ¡Muy pronto te los enseñamos!

¡Feliz año nuevo! Nos vemos el 4 de enero.

Con mucho cariño,
Lucia y todo el equipo de Diluu

PD: tu código también sirve para invitar a familias a las clases de español y de francés.

*Pie:* Recibes este email porque tu familia tiene clases con Diluu.

## Email · EN

**Subject:** Diluu now speaks Portuguese! 🇧🇷
**Preheader:** And classes are back on Monday 4 January. We can't wait to see them!

**Header:** New for 2027 · Diluu now speaks Portuguese! · First classes: Monday 4 January

Hi there!

We're starting 2027 with news we've been dying to share for weeks: **Diluu now has Portuguese classes!** 🎉

They are live Brazilian Portuguese classes for children aged 4 to 12, with native teachers, small groups and the
same play-based method you already know from your children's classes. For kids who already speak it at home and
for those starting from scratch. The first classes kick off on Monday 4 January!

[Button: See the Portuguese classes]

**Do you know a family who'd love their children to learn or improve their Portuguese?**

Invite them! With your referral code:

- 🎁 **Their trial class is free.** They only need to enter your code when they book.
- 💙 **And you get $30** (or £30 / €30, in your currency) off your next invoice if that family signs up.

Your code is waiting for you in your dashboard, under "Referrals". Send it to them with this link:
**diluu.com/trial-pt**

[Button: See my code]

**And your children? They can try it for free too!**

If you'd like them to have a go at one more language, book their Portuguese trial class at **diluu.com/trial-pt**
with the code **[CODE]**.

**Classes are back on Monday 4 January!**

Your children pick up their classes that week, on their usual day and time. We can't wait to see them again!

**And 2027 is packed with plans**

- 🎨 **More events, and more variety:** cooking, crafts, culture… Free for your children.
- 📚 **Workbooks for learning to read and write at home:** the Spanish one arrives in January and the French one
  in February. We'll show them to you very soon!

Happy New Year! See you on 4 January.

With love,
Lucia and the whole Diluu team

PS: your code also works for inviting families to our Spanish and French classes.

*Footer:* You're receiving this email because your family has classes with Diluu.

## Email · FR (en vous)

**Objet :** Diluu parle maintenant portugais ! 🇧🇷
**Préheader :** Et les cours reprennent le lundi 4 janvier. Nous avons hâte de les retrouver !

**En-tête :** Nouveauté 2027 · Diluu parle maintenant portugais ! · Premiers cours : lundi 4 janvier

Bonjour !

Nous commençons 2027 avec une nouvelle que nous avions hâte de vous annoncer : **Diluu propose désormais des cours
de portugais !** 🎉

Ce sont des cours en direct de portugais du Brésil pour les enfants de 4 à 12 ans, avec des professeurs natifs, en
petits groupes et avec la même méthode par le jeu que vous connaissez déjà des cours de vos enfants. Pour ceux qui
le parlent déjà à la maison comme pour ceux qui partent de zéro. Les premiers cours démarrent le lundi 4 janvier !

[Bouton : Voir les cours de portugais]

**Vous connaissez une famille qui aimerait que ses enfants apprennent ou améliorent leur portugais ?**

Invitez-la ! Avec votre code de parrainage :

- 🎁 **Son cours d'essai est gratuit.** Il lui suffit de saisir votre code au moment de réserver.
- 💙 **Et vous recevez 30 €** (ou 30 $ / £30, selon votre devise) de réduction sur votre prochaine facture si
  cette famille s'inscrit.

Votre code vous attend dans votre espace, rubrique « Parrainage ». Envoyez-le-lui avec ce lien :
**diluu.com/trial-pt**

[Bouton : Voir mon code]

**Et vos enfants ? Ils peuvent essayer gratuitement, eux aussi !**

Si vous avez envie qu'ils se lancent dans une langue de plus, réservez leur cours d'essai de portugais sur
**diluu.com/trial-pt** avec le code **[CODE]**.

**Les cours reprennent le lundi 4 janvier !**

Vos enfants retrouvent leurs cours cette semaine-là, au jour et à l'heure habituels. Nous avons hâte de les revoir !

**Et 2027 s'annonce plein de projets**

- 🎨 **Plus d'événements, plus variés :** cuisine, activités manuelles, culture… Gratuits pour vos enfants.
- 📚 **Des cahiers pour apprendre à lire et à écrire à la maison :** celui d'espagnol arrive en janvier et celui
  de français en février. Nous vous les présenterons très bientôt !

Bonne année ! Rendez-vous le 4 janvier.

Avec toute notre affection,
Lucia et toute l'équipe Diluu

PS : votre code permet aussi d'inviter des familles aux cours d'espagnol et de français.

*Pied :* Vous recevez cet email parce que votre famille suit des cours chez Diluu.

## WhatsApp del 3 de enero (plantilla nueva; sin enviar a Meta)

- **Nombre:** `vuelta_clases_portugues_2027_es`, `_en`, `_fr`. **Categoría:** marketing (habla de un producto nuevo
  y de invitar; Meta no la aceptaría como utilidad).
- **Variable:** `{{1}}` = nombre de quien paga. **Botón de enlace:** «Ver mi código» →
  `https://students.diluu.com/referrals` (EN «See my code», FR «Voir mon code»).
- **A quién:** familias de las listas 195–200 que no abrieron el email, fuera de EE. UU. y Canadá.

**ES:**

¡Hola, {{1}}! ¡Feliz año nuevo de parte de todo el equipo de Diluu! 💙

El lunes 4 de enero vuelven las clases 🎉 Tus hijos retoman en su día y hora de siempre, ¡y tenemos muchas ganas
de verlos!

Además, empezamos 2027 con novedad: *¡ya tenemos clases de portugués!* 🇧🇷 Para niños de 4 a 12 años, tanto si ya
lo hablan como si empiezan de cero.

¿Conoces a alguna familia que quiera que sus hijos aprendan o mejoren su portugués? Con tu código de referido, su
clase de prueba es gratis. Lo tienes en tu panel, en «Referidos».

Si tienes cualquier duda, responde a este mensaje.

**EN:**

Hi {{1}}! Happy New Year from everyone at Diluu! 💙

Classes are back on Monday 4 January 🎉 Your children pick up on their usual day and time, and we can't wait to see
them!

We're also starting 2027 with news: *we now have Portuguese classes!* 🇧🇷 For children aged 4 to 12, whether they
already speak it or are starting from scratch.

Do you know a family who'd love their children to learn or improve their Portuguese? With your referral code,
their trial class is free. You'll find it in your dashboard, under "Referrals".

If you have any questions, just reply to this message.

**FR :**

Bonjour {{1}} ! Toute l'équipe Diluu vous souhaite une très bonne année ! 💙

Les cours reprennent le lundi 4 janvier 🎉 Vos enfants retrouvent leur jour et leur heure habituels, et nous avons
hâte de les revoir !

Nous commençons aussi 2027 avec une nouveauté : *nous proposons désormais des cours de portugais !* 🇧🇷 Pour les
enfants de 4 à 12 ans, qu'ils le parlent déjà ou qu'ils partent de zéro.

Vous connaissez une famille qui aimerait que ses enfants apprennent ou améliorent leur portugais ? Avec votre code
de parrainage, son cours d'essai est gratuit. Vous le trouverez dans votre espace, rubrique « Parrainage ».

Si vous avez la moindre question, répondez à ce message.

## Supuestos de Claude, sin confirmar

1. **«En su día y hora de siempre»:** sin comprobar con operaciones.
2. **Los 30 de recompensa** se dan igual si la familia invitada se apunta a portugués.
3. **«El mismo método de juego»** y «para los que empiezan de cero»: lo segundo lo dice Lucia (25 dic); las páginas
   de clases publicadas el 24 dic hablan de niños que crecen fuera de Brasil.
4. **El botón «Compartir» del panel:** sin mirar a qué landing lleva; el email pide entrar por `diluu.com/trial-pt`
   y escribir el código.
