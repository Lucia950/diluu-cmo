# Referidos: textos listos (email, WhatsApp, panel, ventas)

Para enviar cuando Daniel confirme que la recompensa se acredita (plan: docs/planes/referidos-2026-10.md).
El email lo manda Lucia con Claude desde Brevo con OK explícito en la conversación. Remitente: Lucia.
Importe: el panel debe mostrarlo en la moneda de la familia; en el email se dice "30 € (o 30 $ / £30
según tu moneda)". Enlace del botón: https://students.diluu.com/referrals (entra con su acceso habitual).

## Email · ES (familias con language = es)

**Asunto:** ¿Conoces a otra familia como la vuestra? Ellos prueban gratis y tú te llevas 30 €
**Preheader:** Tu código está en el panel, en "Referidos". Se acumula por cada alumno.

Hola {{ contact.PRIMER_NOMBRE | default: 'familia' }},

Muchas familias llegaron a Diluu porque otra familia se lo contó. Ahora es más fácil: en vuestro
panel tenéis un código propio.

- Vuestro amigo hace la clase de prueba **gratis**.
- Si se apunta, te llevas **30 €** (o 30 $ / £30, según tu moneda) de descuento en tu siguiente
  factura. Por cada alumno que se apunte, sin límite.

[Ver mi código y compartirlo por WhatsApp]

¿A quién se lo mandarías hoy? Una familia del cole, unos primos, el grupo de padres...

Lucia

PD: en el panel ves en qué punto está cada amigo: reservó, hizo la prueba, se apuntó.

## Email · EN (language = en)

**Subject:** Know another family like yours? They try for free and you get $30
**Preheader:** Your code is in your dashboard under "Referrals". It adds up for every child.

Hi {{ contact.PRIMER_NOMBRE | default: 'there' }},

Many families found Diluu because another family told them. Now it's easy: you have your own code
in your dashboard.

- Your friend gets the trial class **free**.
- If they sign up, you get **$30** (or £30 / €30, in your currency) off your next invoice. For
  every child who signs up, no limit.

[See my code and share it on WhatsApp]

Who would you send it to today? A family from school, cousins, the parents' group chat...

Lucia

PS: your dashboard shows where each friend is: booked, tried, signed up.

## Email · FR (language = fr)

**Objet :** Vous connaissez une famille comme la vôtre ? Elle essaie gratuitement et vous gagnez 30 €
**Préheader :** Votre code est dans votre espace, rubrique « Parrainage ». Il se cumule pour chaque enfant.

Bonjour {{ contact.PRIMER_NOMBRE | default: '' }},

Beaucoup de familles ont connu Diluu grâce à une autre famille. C'est maintenant plus simple :
vous avez votre propre code dans votre espace.

- Votre ami(e) fait le cours d'essai **gratuitement**.
- S'il s'inscrit, vous recevez **30 €** (ou 30 $ / £30, selon votre devise) de réduction sur votre
  prochaine facture. Pour chaque enfant inscrit, sans limite.

[Voir mon code et le partager sur WhatsApp]

À qui l'enverriez-vous aujourd'hui ? Une famille de l'école, des cousins, le groupe de parents...

Lucia

PS : dans votre espace, vous voyez où en est chaque ami : réservé, essai fait, inscrit.

## Mensaje prellenado del botón "Compartir por WhatsApp" (propuesta para Daniel)

- ES: "¡Hola! Mis hijos dan clases de español online con Diluu (en directo, grupos pequeños, para
  niños de 4 a 12) y están encantados. Con mi código tenéis la clase de prueba gratis:
  diluu.com/trial-sp/?ref=DILUU-XXXXXX"
- EN: "Hi! My kids take live online Spanish classes with Diluu (small groups, ages 4–12) and they
  love it. With my code your trial class is free: diluu.com/trial-sp/?ref=DILUU-XXXXXX"
- FR: "Salut ! Mes enfants suivent des cours de français en ligne avec Diluu (en direct, petits
  groupes, 4–12 ans) et ils adorent. Avec mon code, le cours d'essai est gratuit :
  diluu.com/trial-fr/?ref=DILUU-XXXXXX"

## Tarjeta en Inicio del panel (propuesta)
"Invita a una familia · Tu código DILUU-XXXXXX · Ellos prueban gratis, tú te llevas 30 € por cada
alumno que se apunte · [Compartir por WhatsApp] [Copiar]". Debajo, el estado: "1 amigo invitado ·
0 apuntados · has ganado 0 €".

## Plantilla WABA (WhatsApp a toda la base, 22 oct, si Lucia da el OK; categoría marketing)
- ES: "Hola {{1}}, soy Lucia, de Diluu. Si conocéis a otra familia que quiera que sus hijos hablen
  español, ahora tenéis un código propio: ellos prueban gratis y tú te llevas 30 € por cada alumno
  que se apunte. Está en vuestro panel, en Referidos. [Ver mi código]"
- EN y FR: misma estructura. Crearla con la skill waba-plantilla-nueva.

## WhatsApp personal a las 150 familias embajadoras (Lucía F. y Virginia, 10 al día)
"Hola {{nombre}}, soy {{vendedora}}, de Diluu. {{alumno}} lleva ya {{meses}} meses con {{profesor}} y
da gusto verlo. Te escribo por una cosa concreta: si conoces a otra familia que quiera que sus hijos
hablen español, con tu código hacen la prueba gratis y tú te llevas 30 € por cada alumno que se
apunte. Está en tu panel, en Referidos (students.diluu.com/referrals). ¿Se te ocurre alguien?"

## Frase para ventas y operaciones (Kommo: llamada del primer mes; cierre de incidencias; reseñas)
"Una última cosa: en el panel, en Referidos, tenéis un código. Si otra familia se apunta con él,
ellos prueban gratis y a vosotros os descontamos 30 € de la siguiente factura."
