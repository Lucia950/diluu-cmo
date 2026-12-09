<!-- Prompt para pegar en la sesión del proyecto del developer (2 nov 2026). Sustituye y amplía encargo-dev-flam-2026-11.md. -->
Tres cambios en la web de Diluu (diluu.com). El 1 es urgente: tiene que estar publicado antes del viernes 6 de
noviembre. Hazlos en este orden. Enséñame el diff y las comprobaciones antes de publicar, y no publiques sin mi OK.

═══════════════════════════════════════════════════════════════════════════
1. URGENTE: quitar «FLAM» de toda la web
═══════════════════════════════════════════════════════════════════════════
Por qué: la federación FLAM Monde nos ha escrito. «FLAM» es una marca registrada del Estado francés (EUIPO, desde
agosto de 2023), reservada a asociaciones sin ánimo de lucro con permiso. Diluu deja de usar la palabra en todas
partes y para siempre: textos, títulos, metas, schema (JSON-LD), menús, URL, alt de imágenes y nombres de fichero.
Tampoco se sustituye por «Français Langue Maternelle» ni por otra sigla.

1.1 Página nueva (sustituye a /fr/cours-flam-en-ligne/)
- URL nueva: /fr/francais-pour-enfants-bilingues/ (paralela a /fr/espagnol-pour-enfants-bilingues/ y a
  /es/frances-para-ninos-bilingues/).
- 301 de un solo salto desde /fr/cours-flam-en-ligne/ (con y sin barra final) a la nueva.
- Es la versión francesa de /french-for-heritage-speakers-kids/ (EN) y de /es/frances-para-ninos-bilingues/ (ES).
  Actualiza el hreflang «fr» en las tres páginas, el canonical de la nueva y el sitemap (sitemap-static.xml).
- Title: «Cours de français en ligne pour enfants bilingues et expatriés | Diluu»
- Meta description: «Votre enfant comprend le français sans le parler ? Cours en ligne et en direct pour les 4–12 ans :
  professeures natives, petits groupes par niveau. Essai à 3 €.»
- H1, fil d'Ariane y schema (Course, BreadcrumbList, FAQPage) sin «FLAM». Fil: Accueil › Cours de français › Enfants bilingues.
- Quita enteros los bloques «Le programme FLAM» / «Ce qu'est le programme FLAM» y la pregunta frecuente
  «Qu'est-ce que le programme FLAM ?», incluidas las frases «Diluu n'est pas une association FLAM…» y «S'il existe une
  association FLAM dans votre ville, allez-y…». No se habla de asociaciones ni de dispositivos oficiales. Si una sección
  queda coja, usa: «Nos cours en ligne aident les enfants qui grandissent hors de France à garder leur français et à
  oser le parler.»

1.2 Menús, pie y plantillas (todas las páginas FR)
- Menú «Spécialisés › FLAM / enfants bilingues» → «Spécialisés › Enfants bilingues» → /fr/francais-pour-enfants-bilingues/
- Pie «Cours FLAM en ligne» / «FLAM en ligne» → «Enfants bilingues» → la misma URL
- Menú de las páginas por edad «Enfants bilingues (FLAM)» → «Enfants bilingues»
(El menú del blog FR, en el repo diluu-blog, lo cambia Lucia cuando la URL nueva esté publicada. No lo toques.)

1.3 Textos en otras páginas (frase de hoy → frase nueva)
- /french-classes-for-kids/ (meta description): «For bilingual, expat and FLAM families.» → «For bilingual and expat families.»
- /french-for-heritage-speakers-kids/: quita el párrafo «Do you know the FLAM programme? FLAM (Français LAngue
  Maternelle) supports associations…» y «If there is no FLAM association near you…». Si hace falta: «If the timetables
  of local Saturday schools don't fit, our online groups have the same goal: keeping French alive and getting your
  child to speak it.»
- /es/frances-para-ninos-bilingues/: quita «¿Conoces el programa FLAM? FLAM (Français LAngue Maternelle) apoya…» y
  «Si no tienes una asociación FLAM cerca…». Si hace falta: «Si los horarios de las escuelas de los sábados no te
  cuadran, nuestros grupos online persiguen lo mismo: que el francés siga vivo y que tu hijo se anime a hablarlo.»
- /fr/cours-de-francais-pour-enfants-de-7-a-9-ans/: «nos cours FLAM en ligne» (×2) → «nos cours pour enfants
  bilingues»; botón «Cours FLAM en ligne →» → «Cours pour enfants bilingues →»; schema sin FLAM.
- /fr/cours-de-francais-pour-enfants-de-4-a-6-ans/: botón «Cours FLAM / enfants bilingues →» → «Cours pour enfants bilingues →»
- /fr/cours-de-francais-pour-enfants-de-10-a-12-ans/: «Nos cours FLAM en ligne expliquent comment…» → «Nos cours pour
  enfants bilingues expliquent comment…»
- /fr/cours-de-francais-pour-enfants-en-ligne/: enlace «Cours FLAM en ligne» → «Cours pour enfants bilingues»
- /fr/lire-et-ecrire-en-francais-pour-enfants/: «commencez par nos cours FLAM en ligne pour enfants francophones à
  l'étranger» → «commencez par nos cours pour enfants bilingues»; «Vous êtes une famille française ou FLAM à
  l'étranger» → «Vous êtes une famille française ou francophone à l'étranger»
- /fr/espagnol-pour-enfants-bilingues/: enlace «Cours FLAM en ligne» → «Cours de français pour enfants bilingues»
- /fr/test/mon-enfant-comprend-mais-ne-parle-pas/: «nos cours FLAM en ligne expliquent comment on travaille le français
  langue maternelle» → «nos cours pour enfants bilingues expliquent comment on travaille le français à la maison et en classe»
- /french-literacy-for-kids/: «You are a French or FLAM family abroad» → «You are a French-speaking family abroad»
- /es/lectoescritura-en-frances-para-ninos/: «Tu familia es francófona o FLAM fuera de Francia» → «Tu familia es
  francófona y vive fuera de Francia»
Revisa también og:title, og:description, alt de imágenes y componentes compartidos: puede haber menciones que no salen
en esta lista.

1.4 Comprobación
- curl -sI https://diluu.com/fr/cours-flam-en-ligne/ → 301 a /fr/francais-pour-enfants-bilingues/, y la nueva da 200.
- Ninguna página de los sitemaps contiene «FLAM» (hoy: 15 páginas, 61 menciones, y el menú de todas las páginas FR).
  Lucia lo comprueba después con Claude.

═══════════════════════════════════════════════════════════════════════════
2. llms.txt: quitar el que genera el plugin y poner uno real
═══════════════════════════════════════════════════════════════════════════
Hoy https://diluu.com/llms.txt lo genera el plugin «Hostinger Tools» de WordPress y solo lista «Hello world!» y
/landing/, que dan 404. Desactiva la generación del llms.txt en el plugin (Hostinger › Tools) y sirve este fichero
estático en la raíz (text/plain; charset=utf-8). Si añades la página nueva de FLAM antes, usa ya su URL nueva.

# Diluu
> Clases de español y de francés online y en directo para niños de 4 a 12 años que crecen fuera, en grupos pequeños
> por edad y nivel (6 niños como máximo, 4 en principiantes), con profesoras nativas. Niños de 56 países; clases de lunes
> a domingo en todos los husos horarios. Clase de prueba: 3 € o 4 $. Live online Spanish and French classes for kids aged 4–12.

## Spanish classes for kids (English)
- [Online Spanish classes for kids](https://diluu.com/spanish-classes-for-kids/): live small-group classes with native teachers, ages 4–12
- [Ages 4–6](https://diluu.com/spanish-classes-for-kids-4-6/) · [Ages 7–9](https://diluu.com/spanish-classes-for-kids-7-9/) · [Ages 10–12](https://diluu.com/spanish-classes-for-kids-10-12/)
- [Spanish for heritage speakers](https://diluu.com/spanish-for-heritage-speakers-kids/): kids who understand Spanish but answer in English
- [Spanish literacy for kids](https://diluu.com/spanish-literacy-for-kids/) · [Spanish for kindergartners](https://diluu.com/spanish-for-kindergartners/)

## French classes for kids (English)
- [Online French classes for kids](https://diluu.com/french-classes-for-kids/): live small-group classes with native teachers from France, ages 4–12
- [Ages 4–6](https://diluu.com/french-classes-for-kids-4-6/) · [Ages 7–9](https://diluu.com/french-classes-for-kids-7-9/) · [Ages 10–12](https://diluu.com/french-classes-for-kids-10-12/)
- [French for heritage speakers](https://diluu.com/french-for-heritage-speakers-kids/) · [French literacy for kids](https://diluu.com/french-literacy-for-kids/)

## Español
- [Clases de español online para niños](https://diluu.com/es/clases-de-espanol-para-ninos-online/) · [Español para niños bilingües](https://diluu.com/es/espanol-para-ninos-bilingues/) · [Español para preescolar](https://diluu.com/es/espanol-para-preescolar/) · [Lectoescritura](https://diluu.com/es/lectoescritura-en-espanol-para-ninos/)
- [Clases de francés online para niños](https://diluu.com/es/clases-de-frances-para-ninos-online/) · [Francés para niños bilingües](https://diluu.com/es/frances-para-ninos-bilingues/)

## Français
- [Cours de français en ligne pour enfants](https://diluu.com/fr/cours-de-francais-pour-enfants-en-ligne/) · [Enfants bilingues](https://diluu.com/fr/francais-pour-enfants-bilingues/)
- [Cours d'espagnol en ligne pour enfants](https://diluu.com/fr/cours-despagnol-pour-enfants-en-ligne/) · [Espagnol pour enfants bilingues](https://diluu.com/fr/espagnol-pour-enfants-bilingues/)

## Trial class, teachers and reviews
- [Spanish trial class](https://diluu.com/trial-sp/) · [French trial class](https://diluu.com/trial-fr/)
- [Our teachers](https://diluu.com/our-teachers/) · [Reviews](https://diluu.com/reviews/)
- [How much do online Spanish classes for kids cost?](https://diluu.com/blog/how-much-do-online-spanish-classes-for-kids-cost/)

Comprobación: todas las URLs del fichero dan 200 (curl) y https://diluu.com/llms.txt ya no dice «Hostinger».

═══════════════════════════════════════════════════════════════════════════
3. Schema Organization: perfiles de la marca (sameAs)
═══════════════════════════════════════════════════════════════════════════
Hoy el JSON-LD Organization de las páginas solo tiene "sameAs": ["https://www.youtube.com/@diluu_esp"]. Déjalo así en
todas las páginas (la home y las de clases, en los tres idiomas):

"sameAs": [
  "https://www.youtube.com/@diluu_esp",
  "https://www.trustpilot.com/review/diluu.com",
  "https://www.google.com/maps?cid=8289210333795493370",
  "https://www.yelp.co.uk/biz/diluu-london",
  "[INSTAGRAM]",
  "[FACEBOOK]",
  "[LINKEDIN]"
]

Lucia sustituye los tres corchetes por las URLs oficiales antes de pasarte este texto. Si alguno sigue entre corchetes,
quítalo de la lista: no publiques corchetes. Si hay otros canales de YouTube de Diluu (francés), añádelos.
Comprobación: el JSON-LD sigue siendo válido (Rich Results Test o validator.schema.org) y aparece igual en todas las páginas.
