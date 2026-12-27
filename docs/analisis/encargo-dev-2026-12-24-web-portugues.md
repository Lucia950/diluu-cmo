# Encargo al developer (24 dic 2026): web general con portugués

Para Lucia. Pendiente `t-261229-web-pt-brief` del Plan 2027. Todo lo que dice «hoy» está comprobado con curl el 24 dic
(≈ 13:45 Bali) sobre diluu.com y sobre la API pública de precios. **Segunda versión (24 dic, ≈ 14:30 Bali): con las
respuestas de Lucia y las cuatro versiones de la página de clases para el email del 3 ene.**

## Lo que hay hoy

- **Portadas** (`/`, `/es/`, `/fr/`): no nombran el portugués. Título «Online Spanish & French Classes for Kids», bloque
  «Two languages, one method: play» con dos tarjetas, y la ventana «Which language are we trying?» con dos opciones.
- **Menú**: dos desplegables (Spanish, French). **Selector de idioma**: EN, ES, FR.
- **Páginas de portugués**: ninguna. `/portuguese-classes-for-kids/`, `/pt/` y `/pt-br/` dan 404. Solo existe `/trial-pt/`
  (portugués de Brasil y `?lang=en`), que **sigue con `noindex, nofollow`**; `/trial-sp/` y `/trial-fr/` están en `index, follow`.
- **Sitemap estático**: 184 URL, 50 que no son del blog, todas con sus hreflang (en, es, fr, x-default).
- **Precios**: la API (`updatedAt` 16 dic) no distingue idioma: 17 divisas, sin reales. Grupo «desde» £10,50 / 12,75 € /
  13,75 $; mínimo de grupo £7,50 / 9 € / 9,75 $; individual desde £13,25 / 16 € / 17,25 $. El backend decidió el 30 nov que
  portugués lleva los mismos programas y el mismo precio que francés (nota de la landing `/trial-pt/`).
- **Búsqueda** (Keyword Planner, 24 dic): «aulas de português para crianças» y «português para crianças» tienen 50 y 90
  búsquedas al mes en Brasil y ≈ 10 en EE. UU.; «português como língua de herança», ≈ 10 en EE. UU. y 20 en Brasil. El
  planificador no da cifra para ninguna búsqueda en inglés con «for kids» (tampoco para «spanish classes for kids»), así
  que **no hay dato de demanda en inglés**. Conclusión: esta web no va a traer familias por Google en el primer
  trimestre; sirve para que la familia que llega por el email del 3 ene, por un anuncio o por el menú encuentre el
  portugués y reserve. Por eso el encargo es corto en SEO y largo en coherencia.

## Respuestas de Lucia (24 dic, ≈ 14:20 Bali)

1. **Profes:** de momento, Evelyn y Sylvain. Foto de Sylvain, subida por Lucia: `data/web-portugues/profe-sylvain.png`
   (508 × 498 px, fuera de git). Foto de Evelyn, subida después (≈ 14:50 Bali): `data/web-portugues/profe-evelyn.png`
   (504 × 516 px, fuera de git).
2. **Evelyn y Sylvain son de Brasil.**
3. **Las primeras clases son el lunes 4 ene.**
4. **Eventos de la comunidad, sí; amigos por carta, no.**
5. **Hay lectoescritura en portugués en enero, solo individual.**
6. **Evelyn revisa el portugués cuando la página esté subida** (no antes de publicar).
7. **Las cuatro versiones de la página de clases (inglés, portugués, español y francés) para el email del 3 ene.**

## Decisiones que he tomado yo (sin confirmar)

1. **Si no llega todo el 2 ene**, se cae por este orden: menú y pie de las 50 páginas (A5), después la versión en
   francés. Portadas, página en inglés, en portugués y en español, no. Quedan 5 días laborables contando hoy.
2. **La página en portugués dice desde el H1 que es para niños que crecen fuera de Brasil.** Es la lección de la página de
   español del 9 nov: la búsqueda genérica viene del país donde no vendemos.
3. **hreflang `pt`, no `pt-BR`.** `pt-BR` le dice a Google «hablantes de portugués en Brasil», y nuestras familias viven
   en EE. UU. y Europa. El atributo `lang` de la página sí es `pt-BR`. La landing lleva hoy `pt-BR` en el hreflang: se
   cambia al regenerarla.
4. **Sin portada en portugués (`/pt/`) por ahora.** `/pt/` redirige (302) a la página de clases en portugués.
5. **Sin páginas por edad, de herencia ni de lectoescritura en portugués.** La lectoescritura se nombra en una pregunta
   frecuente como clases individuales (**Lucia, 24 dic: solo individual**, como en español y francés), sin precio
   propio en el texto: el de las clases individuales ya sale en el widget. No se hacen páginas propias hasta la
   lectura del 6 abr.
6. **Nada que suene a historial.** No hay familias, reseñas ni vídeos de portugués: las reseñas son las seis de la landing
   con su aviso, y las cifras (56 países, 300 reseñas) se presentan como de Diluu, no del portugués.
7. **Desde las páginas en español y en francés, el botón de prueba abre la landing en inglés** (`/trial-pt/?lang=en`):
   la landing solo existe en portugués y en inglés. Es lo que ya hace la página de francés en español.
8. **Evelyn es la profe de la tarjeta «en directo»** del hero.

## Lo que queda por contestar

Nada: el encargo no lleva ninguna marca [CONFIRMAR] abierta. Las dos fotos miden unos 500 px de lado: valen para una
ficha, no para una imagen grande.

Fuera del encargo: (a) el menú del blog vive en el repo del blog (`diluu-blog`): lo cambio yo desde allí cuando la
página exista, como con FLAM; (b) cuando las cuatro páginas estén publicadas las añado a `scripts/auditoria-web.py`
(39 → 43 páginas de clases); (c) cuando esté subido, Lucia avisa a Evelyn para que revise el portugués.

## Prompt (pegar tal cual en el proyecto del developer, `~/Downloads/diluu-web`)

```md
# Encargo: web general de Diluu con portugués (24 dic 2026). Publicado el 2 ene 2027

## Contexto
Diluu lanza clases de portugués de Brasil para niños de 4 a 12 años. Los anuncios arrancan el 31 dic y van directos a
https://diluu.com/trial-pt/. El 3 ene sale un email a las familias activas anunciándolo: ese día la web tiene que
nombrar el portugués en la portada y en el menú y tener su página de clases en los cuatro idiomas (inglés, portugués,
español y francés). Hoy no lo nombra en ningún sitio y /portuguese-classes-for-kids/ y /pt/ dan 404.

Portugués lleva los mismos programas (4–6, 7–9, 10–12), el mismo tamaño de grupo (máximo 6; 4 en principiantes) y el
mismo precio que francés. Las primeras clases son la semana del 4 de enero de 2027. Es un idioma nuevo: no tiene todavía
familias, reseñas ni vídeos propios. Profes: Evelyn y Sylvain, de Brasil.

Público: familias brasileñas que viven fuera de Brasil (EE. UU. y Europa) cuyos hijos entienden portugués y contestan en
otro idioma. No vendemos en Brasil ni en Portugal.

## Reglas
- Lee SIEMPRE este fichero en el repo CMO antes de empezar y antes de publicar
  (`~/Documents/Claude/Projects/CMO/docs/analisis/encargo-dev-2026-12-24-web-portugues.md`): lo que Lucia conteste
  después se escribe ahí, al final.
- No cambies slugs, canonical ni redirecciones de las páginas que ya existen. No toques el blog (vive en otro repo).
- Ningún precio a mano: todo sale de `precios_api.py`. No hay precios en reales.
- Textos: cópialos tal cual. Donde pone [CONFIRMAR: …] deja la marca visible (`<mark class="confirmar">`) y no inventes
  el dato. No se publica nada con «CONFIRMAR».
- Portugués de Brasil (`você`, «aula experimental», «grupos pequenos», «professores nativos», «agendar»): el mismo
  vocabulario que `/trial-pt/` (`~/workspaces/design-system/scripts/trial-pt/build.py`). Español de España sin vosotros.
- No se afirma nada sobre familias, reseñas o resultados de portugués. No hay prueba gratis: la prueba cuesta 3 € o 4 $.
  No se usa «FLAM» ni nada equivalente.
- Un solo H1 por página, sin saltos de nivel; `og:title` y `og:description` iguales a `title` y meta; `FAQPage`
  regenerado desde los `<details>` visibles (`rebuild_faq_schema`).
- Scripts idempotentes con copia previa del vivo en `backups/web-portugues-24dic/`, como en los encargos anteriores.
- Enséñame el diff y la verificación antes de publicar. No publiques sin que Lucia lo diga expresamente.
- La página en portugués se publica con las demás. Evelyn la revisa ya publicada y sus correcciones se aplican en una
  segunda pasada: deja los textos en portugués en un solo sitio del script para que corregirlos sea un cambio.

## A1. Página de clases de portugués en inglés
URL: https://diluu.com/portuguese-classes-for-kids/ · `<html lang="en">`
Molde: `/french-classes-for-kids/` (misma maqueta, mismas secciones, mismo CSS). Sustituye «French» por «Portuguese» y
aplica estas diferencias:

| Sección | Qué cambia |
| --- | --- |
| `<title>` (56) | Online Portuguese Classes for Kids (4–12) · Live \| Diluu |
| Meta (151) | Live online Brazilian Portuguese classes for kids aged 4–12 growing up abroad. Native teachers, groups of max 6, learning through play. Trial €3 or $4. |
| Migas | Home › Portuguese classes for kids |
| H1 | Online Portuguese classes for kids |
| Párrafo del hero | Live online Brazilian Portuguese classes for kids aged 4–12 who are growing up outside Brazil: native teachers, small groups and full immersion through play. New at Diluu in January 2027, with the method families in 56 countries already use for Spanish and French. |
| Tarjeta «Live now» | «Portuguese class · one teacher, a small group, zero translation» · «Evelyn · teacher» · burbujas «Oi!», «Minha vez!», «Que legal!» |
| `.steps` | H2 «Portuguese lessons for kids online, in three easy steps». Paso 1: quita la frase «Want the full picture? Read our guide…» (no hay guía). Paso 2: «…to kids who already hear Portuguese at home». Paso 3, texto nuevo: «Class times are shown in your time zone. Portuguese is new at Diluu, so we open groups as families join: if no time suits you, write to us and we will tell you when a compatible group opens.» |
| `.method` | Igual, con «Portuguese»: «Our Portuguese classes are 100% in Portuguese with visual support…». El enlace a la guía de metodología se queda |
| `.ages` | H2 «Portuguese classes for kids by age». Las tres tarjetas SIN enlace (no hay páginas por edad). Línea final: «We also teach Spanish and French: Spanish classes for kids → · French classes for kids →» |
| `.heritage` | H2 «Is Portuguese already spoken at home?» · «Many Diluu families are raising bilingual kids abroad: children who hear Portuguese from mum or dad but answer in English, German or Spanish. In class they speak it with other children in the same situation, so they keep the language and make it their own.» Botón: «Book a trial class · €3» (no hay página de herencia) |
| `.stats` | Mismos contadores (son de Diluu). Añade bajo el H2: «Diluu in numbers, across our Spanish and French classes.» |
| `.benefits` | H2 «Much more than a Portuguese class». Tres tarjetas: «Home activities», «Community events» y «Progress reports». Se quita «Pen pals» |
| `.teachers` | H2 «Native Portuguese teachers who love teaching kids» · «Native teachers from Brazil, specialised in teaching children online and trained in the Diluu method.» · Dos fichas: «Evelyn 🇧🇷 Brazil» y «Sylvain 🇧🇷 Brazil». Fotos en `~/Documents/Claude/Projects/CMO/data/web-portugues/`: `profe-evelyn.png` (504 × 516) y `profe-sylvain.png` (508 × 498). Recórtalas y pásalas al formato y al peso de las demás fichas, sin ampliarlas; `alt` «Evelyn, Portuguese teacher at Diluu» y «Sylvain, Portuguese teacher at Diluu» (en cada versión, en su idioma). Sin el enlace «Meet all our teachers» |
| `.vtestis` | Se quita entera (los vídeos son de familias de francés). Quita también el `VideoObject` del schema |
| `.testis` | Las seis reseñas de `/trial-pt/?lang=en` (`index-en.html` de `landings/clase-de-prueba-pt`), con su aviso encima, el de esa landing: «Portuguese is brand new at Diluu: these reviews are from families in our Spanish and French classes.» |
| `.pricing` | Mismo widget y misma línea `.dlp-static` generada por `precios_api.py`. Añade al final de la línea: «Same prices for Spanish, French and Portuguese.» |
| `.final` | «One €3 class. No commitment. A world of Portuguese waiting for them.» Quita «Not sure yet? Read our guide…» |
| Botones de prueba | Todos a https://diluu.com/trial-pt/?lang=en, y la ventana incrustada con `?book=1&embed=1&lang=en` |

FAQ (visibles y en el schema, en este orden):
1. Is it Brazilian or European Portuguese? → Brazilian Portuguese: vocabulary, pronunciation and culture. Our teachers are from Brazil.
2. My child understands Portuguese but answers in English. Can they join? → Yes, it is the most common situation in families living abroad. We place them in a group of their age and real speaking level, and the class is 100% in Portuguese, with other children like them.
3. How many students are there in each class? → (el texto de la página de francés, tal cual)
4. My child is starting Portuguese from scratch. Will the teacher speak in their language? → (el de francés, con «Portuguese»)
5. When do classes start, and what about time zones? → The first Portuguese groups start the week of 4 January 2027. Times are shown in your time zone and we open new groups as families join. If no schedule suits you, write to info@diluu.com and we will let you know as soon as a compatible group opens.
6. Do you teach reading and writing in Portuguese? → Yes. Besides the conversation classes, we teach literacy in Portuguese in one-to-one classes, for children who speak it but have not yet learned to read and write it. Tell us in the trial class and we will recommend the right programme.
7. Can my child learn Portuguese and Spanish or French at the same time? → Yes. Each language has its own groups, so a child can join more than one. (resto, como el de francés)
8. Is there any commitment? → (el de francés, tal cual)

Schema: `Course` («Online Portuguese Classes for Kids (4–12)», descripción = meta, `offers` generado como en las
páginas de grupo: mínimo de grupo en USD desde la API), `FAQPage` y `BreadcrumbList`. Sin `VideoObject`.

## A2. La misma página en portugués, español y francés
Las tres son A1 en su idioma, con las mismas secciones, las mismas diferencias y las mismas ocho preguntas. Molde de
cada una: la página de clases de francés de su idioma (`/es/clases-de-frances-para-ninos-online/`,
`/fr/cours-de-francais-pour-enfants-en-ligne/`); la portuguesa se traduce desde A1. Textos propios:

### Portugués · https://diluu.com/pt/aulas-de-portugues-para-criancas-online/ · `<html lang="pt-BR">`
- `<title>` (59): Aulas de português online para crianças no exterior | Diluu
- Meta (153): Aulas de português ao vivo para crianças de 4 a 12 anos que crescem fora do Brasil. Professores nativos e grupos pequenos. Aula experimental: 3 € ou 4 $.
- Migas: Início › Aulas de português para crianças
- H1: Aulas de português online para crianças que crescem fora do Brasil
- Hero: Para famílias brasileiras que vivem nos Estados Unidos, na Europa ou em qualquer outro país: aulas de português ao
  vivo, em grupos pequenos por idade e nível, com professores nativos do Brasil. Seu filho fala português com outras
  crianças que também ouvem a língua em casa e quase nunca fora dela. Novidade na Diluu: as primeiras aulas começam na
  semana de 4 de janeiro de 2027.
- `.heritage`, H2: Português como língua de herança: ele entende, mas responde em outro idioma
  P: Acontece em quase todas as famílias que moram fora: a escola e os amigos falam outra língua, e o português fica em
  casa, com cada vez menos uso. Não é falta de interesse, é falta de ocasiões em que falar português seja necessário.
  Na aula ninguém traduz e o grupo só fala português: com outras crianças na mesma situação, falar deixa de dar vergonha.
- `.teachers`, H2: Professores nativos que adoram ensinar crianças · «Professores nativos do Brasil, especializados em
  ensinar crianças online e formados na metodologia Diluu.» · Fichas «Evelyn 🇧🇷 Brasil» y «Sylvain 🇧🇷 Brasil».
- FAQ 1: É português do Brasil ou de Portugal? → Português do Brasil: vocabulário, pronúncia e cultura. Nossos
  professores são do Brasil.
- FAQ 2: Meu filho entende português, mas responde em inglês. Ele pode participar? → Sim, é a situação mais comum nas
  famílias que vivem no exterior. Ele entra em um grupo da idade dele e do nível real de fala, e a aula é 100% em
  português, com outras crianças como ele.
- FAQ 5: Quando começam as aulas? E os fusos horários? → Os primeiros grupos de português começam na semana de 4 de
  janeiro de 2027. Os horários aparecem no seu fuso e abrimos novos grupos conforme as famílias chegam. Se nenhum
  horário servir, escreva para info@diluu.com e avisamos assim que abrir um grupo compatível.
- FAQ 6: Vocês ensinam a ler e escrever em português? → Sim. Além das aulas de conversação, temos alfabetização em
  português em aulas individuais, para crianças que já falam, mas ainda não leem nem escrevem na língua. Conte para a gente na aula
  experimental e indicamos o programa certo.
- Aviso de las reseñas: el de `/trial-pt/` («O português acaba de chegar à Diluu: estas avaliações são de famílias das
  nossas aulas de espanhol e francês.») con las seis reseñas ya traducidas de esa landing.
- Botones de prueba: https://diluu.com/trial-pt/ («Agendar aula experimental · 3 €»); la ventana incrustada, con `lang=pt`.
- Línea de precios `.dlp-static` y textos del widget: añade `pt` a `precios_api.py` (hoy genera en, es, fr) y a las
  traducciones del widget (las ventajas de cada plan se traducen por su `id`, no se imprime el inglés de la API).
  Orden de divisas en la línea: $ / € / £. Formato pt-BR (coma decimal).
- Menú, pie y textos comunes: en portugués. Enlaces del menú a español y francés → las páginas en inglés.

### Español · https://diluu.com/es/clases-de-portugues-para-ninos-online/ · `<html lang="es">`
- `<title>` (55): Clases de Portugués para Niños Online · En Vivo | Diluu
- Meta (153): Clases de portugués de Brasil online para niños de 4 a 12 años que crecen fuera. Profesores nativos, grupos de máximo 6 e inmersión jugando. Prueba: 3 €.
- Migas: Inicio › Clases de portugués para niños
- H1: Clases de portugués para niños online
- Hero: Clases de portugués de Brasil online y en vivo para niños de 4 a 12 años que crecen fuera de Brasil: profesores
  nativos, grupos pequeños e inmersión total jugando. Nuevo en Diluu en enero de 2027, con el método que ya usan
  familias de 56 países en español y francés.
- `.heritage`, H2: ¿El portugués ya se habla en casa? · Muchas familias de Diluu crían hijos bilingües fuera de su
  país: niños que oyen portugués de mamá o papá pero contestan en otro idioma. En clase lo hablan con otros niños en
  su misma situación, y así lo conservan y lo hacen suyo.
- `.teachers`, H2: Profesores nativos de portugués que adoran enseñar a niños · «Profesores nativos de Brasil,
  especializados en enseñar a niños online y formados en el método Diluu.» · Fichas «Evelyn 🇧🇷 Brasil» y «Sylvain 🇧🇷 Brasil».
- FAQ 1: ¿Es portugués de Brasil o de Portugal? → Portugués de Brasil: vocabulario, pronunciación y cultura. Nuestros
  profesores son de Brasil.
- FAQ 2: Mi hijo entiende portugués pero contesta en otro idioma, ¿puede empezar? → Sí, es lo más habitual en las
  familias que viven fuera. Lo colocamos en un grupo de su edad y de su nivel real de habla, y la clase es 100 % en
  portugués, con otros niños como él.
- FAQ 5: ¿Cuándo empiezan las clases y qué pasa con los horarios? → Los primeros grupos de portugués empiezan la semana
  del 4 de enero de 2027. Los horarios se muestran en tu zona horaria y abrimos grupos nuevos según se apuntan las
  familias. Si ninguno te encaja, escríbenos a info@diluu.com y te avisamos en cuanto abra uno compatible.
- FAQ 6: ¿Hay clases para aprender a leer y escribir en portugués? → Sí. Además de las clases de conversación, hay
  lectoescritura en portugués, en clases individuales, para niños que lo hablan pero todavía no lo leen ni lo escriben. Cuéntanoslo en la clase
  de prueba y te recomendamos el programa.
- Aviso de las reseñas: «El portugués acaba de llegar a Diluu: estas reseñas son de familias de nuestras clases de
  español y francés.» Las seis reseñas, con el texto en español que ya tienen en `/trial-sp/`.
- Frase de precios: «El mismo precio en español, francés y portugués.»
- Botones de prueba: https://diluu.com/trial-pt/?lang=en (la landing no existe en español; es lo que ya hace la página
  de francés en español con `/trial-fr/?lang=en`).

### Francés · https://diluu.com/fr/cours-de-portugais-pour-enfants-en-ligne/ · `<html lang="fr">`
- `<title>` (55): Cours de Portugais pour Enfants en Ligne (4–12) | Diluu
- Meta (143): Cours de portugais du Brésil en ligne pour enfants de 4 à 12 ans qui grandissent à l'étranger. Professeurs natifs, petits groupes. Essai à 3 €.
- Migas: Accueil › Cours de portugais pour enfants
- H1: Cours de portugais pour enfants en ligne
- Hero: Des cours de portugais du Brésil en direct pour les enfants de 4 à 12 ans qui grandissent hors du Brésil :
  professeurs natifs, petits groupes et immersion totale par le jeu. Nouveau chez Diluu en janvier 2027, avec la
  méthode que des familles de 56 pays utilisent déjà pour l'espagnol et le français.
- `.heritage`, H2: Le portugais est déjà la langue de la maison ? · De nombreuses familles Diluu élèvent des enfants
  bilingues à l'étranger : des enfants qui entendent le portugais avec maman ou papa mais répondent dans une autre
  langue. En cours, ils le parlent avec d'autres enfants dans la même situation : ils le gardent et se l'approprient.
- `.teachers`, H2: Des professeurs natifs du Brésil qui adorent enseigner aux enfants · «Des professeurs natifs du
  Brésil, spécialisés dans l'enseignement en ligne aux enfants et formés à la méthode Diluu.» · Fichas «Evelyn 🇧🇷
  Brésil» y «Sylvain 🇧🇷 Brésil».
- FAQ 1: Portugais du Brésil ou du Portugal ? → Portugais du Brésil : vocabulaire, prononciation et culture. Nos
  professeurs viennent du Brésil.
- FAQ 2: Mon enfant comprend le portugais mais répond dans une autre langue. Peut-il s'inscrire ? → Oui, c'est la
  situation la plus fréquente dans les familles qui vivent à l'étranger. Nous le plaçons dans un groupe de son âge et
  de son niveau réel à l'oral, et le cours est 100 % en portugais, avec d'autres enfants comme lui.
- FAQ 5: Quand les cours commencent-ils, et pour les horaires ? → Les premiers groupes de portugais commencent la
  semaine du 4 janvier 2027. Les horaires s'affichent dans votre fuseau et nous ouvrons de nouveaux groupes au fil des
  inscriptions. Si aucun ne vous convient, écrivez-nous à info@diluu.com et nous vous prévenons dès qu'un groupe
  compatible ouvre.
- FAQ 6: Y a-t-il des cours pour apprendre à lire et écrire en portugais ? → Oui. En plus des cours de conversation,
  nous proposons la lecture et l'écriture en portugais, en cours individuels, pour les enfants qui le parlent sans
  encore le lire ni l'écrire. Dites-le-nous lors du cours d'essai et nous vous recommandons le programme adapté.
- Aviso de las reseñas: «Le portugais vient d'arriver chez Diluu : ces avis sont ceux de familles de nos cours
  d'espagnol et de français.» Las seis reseñas, con el texto en francés que ya tienen en `/trial-fr/`.
- Frase de precios: «Les mêmes tarifs en espagnol, en français et en portugais.»
- Botones de prueba: https://diluu.com/trial-pt/?lang=en.

Todo lo que no esté en estas listas (pasos, método, edades, ventajas, cierre, resto de preguntas) se traduce desde A1
con las mismas diferencias de la tabla. Schema de cada una como en A1, en su idioma.

## A3. Portadas (/, /es/, /fr/): tres idiomas
En las tres, mismos cambios en su idioma:

| Dónde | EN | ES | FR |
| --- | --- | --- | --- |
| `<title>` | Diluu · Online Spanish, French & Portuguese Classes for Kids (60) | Diluu · Clases de Español, Francés y Portugués para Niños (57) | Diluu · Cours d'Espagnol, Français et Portugais pour Enfants (60) |
| Meta | Live online Spanish, French and Portuguese classes for kids aged 4–12. Native teachers, small groups, immersion through play. €3 trial class. | Clases de español, francés y portugués online para niños de 4 a 12 años, en vivo. Profesores nativos, grupos reducidos e inmersión jugando. Prueba por 3 €. | Cours d'espagnol, de français et de portugais en ligne pour enfants de 4 à 12 ans. Professeurs natifs, petits groupes, immersion par le jeu. Essai à 3 €. |
| Párrafo del hero | «Spanish and French» → «Spanish, French and Portuguese» | «español y francés en vivo» → «español, francés y portugués en vivo» | «espagnol et français en direct» → «espagnol, français et portugais en direct» |
| H2 del bloque de idiomas | Three languages, one method: play | Tres idiomas, un método: jugar | Trois langues, une méthode: le jeu |
| Párrafo del bloque | «…in Spanish, French and, from January 2027, Brazilian Portuguese.» | «…en español, en francés y, desde enero de 2027, en portugués de Brasil.» | «…en espagnol, en français et, depuis janvier 2027, en portugais du Brésil.» |
| «Spanish or French» (2 sitios: familias bilingües e «Immersion, with gestures») | Spanish, French or Portuguese | español, francés o portugués | l'espagnol, le français ou le portugais |
| Párrafo del pie («Live online Spanish & French classes…») | Spanish, French & Portuguese | español, francés y portugués | d'espagnol, de français et de portugais |

Tarjeta nueva, la tercera (`lang-card l-pt`, bandera 🇧🇷, con una etiqueta «New» / «Nuevo» / «Nouveau»):
- EN: **Portuguese** · H3 «Online Portuguese classes for kids» · «The same games, songs and missions, in Brazilian
  Portuguese, with native teachers from Brazil. For Brazilian families abroad whose children understand Portuguese and
  need the confidence to speak it, and for kids starting from scratch.» · «Discover online Portuguese classes for
  kids →» → /portuguese-classes-for-kids/
- ES: **Portugués** · «Clases de portugués para niños online» · «Los mismos juegos, canciones y misiones, en portugués
  de Brasil, con profesores nativos de Brasil. Para familias brasileñas que viven fuera y cuyos hijos lo entienden
  pero no se lanzan a hablarlo, y para niños que empiezan de cero.» · «Ver las clases de portugués para niños
  online →» → /es/clases-de-portugues-para-ninos-online/
- FR: **Portugais** · «Cours de portugais en ligne pour enfants» · «Les mêmes jeux, chansons et missions, en portugais
  du Brésil, avec des professeurs natifs du Brésil. Pour les familles brésiliennes à l'étranger dont les enfants le
  comprennent sans oser le parler, et pour ceux qui partent de zéro.» · «Voir les cours de portugais en ligne pour
  enfants →» → /fr/cours-de-portugais-pour-enfants-en-ligne/
- La rejilla pasa de 2 a 3 columnas en escritorio y sigue en una columna en móvil. Comprueba 1280 y 375 px sin desbordes.

Ventana «Which language are we trying?» (y su respaldo sin JavaScript): tercera opción.
- EN «Portuguese · native teachers from Brazil · Trial · €3»; ES «Portugués · profesores nativos de Brasil · Prueba ·
  3 €»; FR «Portugais · professeurs natifs du Brésil · Essai · 3 €».
- La ventana carga la landing en un `iframe` (`data-src` para español, `data-src-fr` para francés): añade
  `data-src-pt="https://diluu.com/trial-pt/?book=1&embed=1&lang=en"` y la lógica que lo elige. En las tres portadas va
  con `lang=en` (la landing solo existe en portugués y en inglés). Comprueba antes que `/trial-pt/` responde bien a
  `?book=1&embed=1` (se genera desde la de francés, que sí lo hace) y prueba la reserva hasta el paso de pago.

No se toca: el H2 final «One day they'll thank you in two languages» (habla del niño bilingüe, no de nuestros idiomas),
el bloque del blog, las FAQ y el widget de precios. Añade a la línea `.dlp-static` la misma frase de precios de A1 y A2.

Schema `Organization` de las portadas: descripción «Online Spanish, French and Portuguese school for kids aged 4 to
12…» y `knowsLanguage` con «Portuguese». Añade a `sameAs` el Instagram https://www.instagram.com/diluu.portugues/ y la
página de Facebook https://www.facebook.com/profile.php?id=61597931756165.

De paso, en `/es/`: «decides si seguís» (visible y en el `FAQPage`) → «decides si sigues».

## A4. Selector de idioma, /pt/ y hreflang
- En las cuatro páginas de portugués el selector ofrece los cuatro idiomas: «EN English», «ES Español», «FR Français»
  y «PT Português», cada uno a su versión.
- En el resto del sitio el selector no cambia (EN, ES, FR): no hay portada ni otras páginas en portugués.
- https://diluu.com/pt/ → 302 a /pt/aulas-de-portugues-para-criancas-online/ (302 y no 301: más adelante habrá portada).
- hreflang de las cuatro, recíproco y con autorreferencia, idéntico en las cuatro:
  `en` → /portuguese-classes-for-kids/ · `es` → /es/clases-de-portugues-para-ninos-online/ ·
  `fr` → /fr/cours-de-portugais-pour-enfants-en-ligne/ · `pt` → /pt/aulas-de-portugues-para-criancas-online/ ·
  `x-default` → la inglesa.
  Es `pt`, no `pt-BR`: el público habla portugués y vive fuera de Brasil. El `lang` del HTML sí es `pt-BR`.
- Canonical de cada una, a sí misma. `og:locale` solo si el molde lo lleva (la portada lleva `en_GB`; la página de
  francés, ninguno); si va, `pt_BR` en la portuguesa.
- `sitemap-static.xml`: las cuatro URL nuevas con sus `xhtml:link` y `lastmod` del día (184 → 188); `lastmod` nuevo en
  las tres portadas.
- `llms.txt`: primera línea con los tres idiomas y sección nueva «Portuguese classes for kids» con las cuatro URL y la
  landing.
- Landing (`~/workspaces/design-system`, `python3 scripts/trial-pt/build.py --index`): pasa a `index, follow` y su
  hreflang `pt-BR` pasa a `pt`. Sube `APP_VERSION`. Se publica con el resto, no antes.

## A5. Menú y pie de las páginas que ya existen
Las 50 páginas estáticas que no son del blog (portadas, clases, profes, reseñas, test, metodología):
- Menú: entrada nueva después de French, enlace simple sin desplegable. EN «Portuguese» → /portuguese-classes-for-kids/;
  ES «Portugués» → /es/clases-de-portugues-para-ninos-online/; FR «Portugais» → /fr/cours-de-portugais-pour-enfants-en-ligne/.
- Pie: «Portuguese for kids» / «Portugués para niños» / «Portugais pour enfants», después del de francés, mismo destino.
- Comprueba el menú en 1280 px (que no parta en dos líneas con el botón de prueba) y el menú móvil.

## A6. Medición
Las cuatro páginas nuevas llevan las mismas etiquetas que el resto (`add-tracking.py`): GA4, píxel de Meta, Clarity. Sin
eventos nuevos. Los botones de prueba no llevan utm.

## Si no llega todo el 2 ene
Se deja para la semana siguiente, por este orden: A5 (menú y pie de las 50 páginas) y después la versión en francés.
Portadas, página en inglés, en portugués y en español, `/pt/`, hreflang y landing en `index` no se dejan. Si se
publica sin la francesa, el hreflang y el selector llevan solo las versiones que existen y la tarjeta de `/fr/` enlaza
la inglesa hasta que esté.

## Verificación (deja la salida en WEB-PORTUGUES-VERIFICACION.md; `--live` tras publicar)
1. `curl -s -o /dev/null -w '%{http_code}'` → 200 en las cuatro; /pt/ → 302 a la portuguesa; ninguna URL del sitemap
   deja de dar 200.
2. En las cuatro: un solo H1 con el texto de arriba; `title` ≤ 60 y meta ≤ 155; og = title y meta; canonical a sí
   misma; cinco hreflang (`en`, `es`, `fr`, `pt`, `x-default`) idénticos en las cuatro; `lang` correcto.
3. `grep -ciE 'french|français|francês|francés|france|morgane|bonjour'` en las cuatro → solo las menciones previstas
   (la línea «We also teach Spanish and French», la frase de precios, las reseñas y su aviso). Lista cada coincidencia.
4. `grep -c CONFIRMAR` → 0 en todo lo publicado.
   `grep -ciE 'vosotros|seguís|enseñáis|free trial|prueba gratis|aula grátis|pen pals|amigos por carta'` → 0.
5. `FAQPage`: número de `Question` = número de `<details>` visibles (8). validator.schema.org sin errores en las
   cuatro y en `/`.
6. `check-precios.py --local` y `--live`: 46 páginas (42 + 4), 0 problemas; la línea en portugués lleva los tres
   importes de la API en $, € y £ y ningún «R$».
7. Portadas: `grep -c` de «Portuguese» / «portugués» / «portugais» > 0 en cada una; tres `lang-card`, cada una a la
   página de su idioma; tres opciones en la ventana de idioma; la de portugués abre /trial-pt/ con `lang=en` y llega
   al paso de pago (sin pagar).
8. Todos los `href` a `/trial-pt/` responden 200; desde la portuguesa, sin `?lang`; desde las otras tres y las
   portadas, con `?lang=en`.
9. `/trial-pt/`: `<meta name="robots" content="index, follow">` y hreflang `pt`.
10. Capturas de las cuatro y de la portada EN en 1280 y 375 px; en las cuatro, el bloque de profes con las dos fichas.
11. Tras publicar: Rich Results Test de las cuatro, y «Request indexing» en Search Console para las cuatro y las tres
    portadas.

## Después (no empieces sin que Lucia lo pida)
- Portada en portugués en `/pt/` y «PT Português» en el selector de las páginas que tengan versión.
- Fichas de Evelyn y Sylvain en `/our-teachers/` (tres idiomas).
- Vídeos y reseñas propias de portugués cuando existan, en lugar de las prestadas.
- Landing `/trial-pt/` en español y en francés.
- No previsto: páginas por edad, de herencia y de lectoescritura en portugués.
```

## Respuestas posteriores

(Lo que Lucia conteste después del 24 dic se escribe aquí.)

## Auditoría de lo publicado (Claude, proyecto CMO, 24 dic ≈ 17:50–18:00 Bali)

Publicado el 24 dic por orden de Lucia (no el 2 ene). Releído en vivo con curl y en Chrome, sin mirar el informe del
developer hasta tener los datos propios. **Todo lo del encargo está y coincide:** las cuatro páginas en 200 con su
`lang`, título, meta, og, canonical, un H1, 8 preguntas = 8 `Question`, cinco hreflang idénticos (`pt`, no `pt-BR`);
`/pt/` → 302 conservando los parámetros; sitemap 188 URL, las 188 en 200 (205 con el de Yoast, `auditoria-web.py
--rapido`: 0 rotas); `llms.txt` con su sección; landing en `index, follow`; portadas con título, meta, tercera tarjeta,
ventana con tres opciones (la de portugués abre `/trial-pt/?book=1&embed=1&lang=en`, paso 1 de 4 visto en Chrome),
schema con `knowsLanguage` y los dos `sameAs`, y «decides si sigues»; menú en 49 páginas; precios iguales a la API del
16 dic (£10,50 / 12,75 € / 13,75 $; mínimo £7,50 / 9 € / 9,75 $; individual £13,25 / 16 € / 17,25 $), sin reales;
0 palabras vetadas y 0 «CONFIRMAR»; GA4, píxel y Clarity en las cuatro; 80 enlaces internos de las siete páginas, todos
200. Diferencia con el texto del encargo: dice «56 countries» y la web dice 71, que es el contador vivo (correcto).

**Correcciones propuestas por Claude, sin aprobar (no aplicar hasta que Lucia lo diga):**
1. **Párrafo del pie de las otras 46 páginas**: sigue diciendo «Spanish & French» / «español y francés» / «d'espagnol
   et de français». Pasarlo a los tres idiomas, como en las portadas. El encargo no lo pedía.
2. **Pregunta 4 de las cuatro páginas** (heredada del molde de francés, que la tiene igual): «¿La profesora hablará su
   idioma?» se contesta «Sí» y a continuación dice que la clase es íntegramente en portugués. Empezar por «No, y no
   hace falta: …» / «No, and they won't need it: …» / «Non, et ce n'est pas nécessaire : …» / «Não, e nem precisa: …»
   y dejar el resto. Lo mismo en las páginas de francés y de español que lleven esa pregunta.
3. **Fichas de Evelyn y Sylvain en `/our-teachers/`** (tres idiomas): estaba en «Después»; el menú «Teachers» de las
   páginas de portugués lleva a una página donde no salen.
4. **Para la revisión de Evelyn**: en la línea de precios en portugués, «13,75 $ / 12,75 € / 10,50 £» frente al formato
   de Brasil del widget («US$ 13,75»).

**Fuera del developer:** menú del blog (repo `diluu-blog`; hoy `/blog/` no nombra el portugués y es donde entra casi
todo el tráfico de Google); Rich Results Test y «Request indexing» de las cuatro páginas y las tres portadas; reserva
de portugués hasta el paso de pago (30 dic, `t-261230-pt-comprobar`); revisión de Evelyn; bio del Instagram de
portugués, que sigue en un formulario de Google. Hecho: las cuatro páginas ya entran en `scripts/auditoria-web.py`
(39 → 43 páginas de clases; las cuatro pasan sin problemas).
