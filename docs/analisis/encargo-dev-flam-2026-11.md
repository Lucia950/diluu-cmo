<!-- Encargo para el proyecto de developer. Auditoría del 2 nov 2026 (curl de las 204 URLs de los sitemaps). Prioridad: hoy. -->
# Encargo urgente: quitar «FLAM» de toda la web de Diluu

**Por qué.** La federación FLAM Monde nos ha escrito: «FLAM» es una marca registrada del Estado francés (EUIPO, desde
agosto de 2023), reservada a asociaciones sin ánimo de lucro con permiso. Nos pide retirarla y, si no, avisará al
Ministerio de Exteriores francés y a la AEFE. Diluu deja de usar la palabra **en todas partes y para siempre**: textos,
títulos, metas, schema, menús, URL y texto alternativo. No se sustituye por «Français Langue Maternelle» ni por otra sigla.

**Cuánto pesa la página.** /fr/cours-flam-en-ligne/ trajo 4 clics y 57 impresiones en 6 meses (Search Console, mayo–oct
2026). Las búsquedas con «flam» sumaron 6 impresiones. En Google Ads no hay ninguna palabra clave con FLAM (ago–oct). Se
puede cambiar hoy sin coste de posicionamiento.

## 1. La página nueva (sustituye a /fr/cours-flam-en-ligne/)

- **URL nueva:** `/fr/francais-pour-enfants-bilingues/` (paralela a `/fr/espagnol-pour-enfants-bilingues/` y a
  `/es/frances-para-ninos-bilingues/`).
- **301 de un salto** desde `/fr/cours-flam-en-ligne/` (con y sin barra) a la nueva.
- Es la versión francesa de `/french-for-heritage-speakers-kids/` (EN) y de `/es/frances-para-ninos-bilingues/` (ES).
  Actualiza el hreflang `fr` en las tres páginas, el canonical de la nueva y el sitemap (`sitemap-static.xml`).
- **Title:** `Cours de français en ligne pour enfants bilingues et expatriés | Diluu` (≈ 68).
- **Meta:** `Votre enfant comprend le français sans le parler ? Cours en ligne et en direct pour les 4–12 ans : professeures natives, petits groupes par niveau. Essai à 3 €.` (≈ 150)
- **H1, fil d'Ariane y schema** (Course, BreadcrumbList, FAQPage): sin «FLAM». Fil: `Accueil › Cours de français › Enfants bilingues`.
- **Quitar enteros** los bloques «Le programme FLAM» / «Ce qu'est le programme FLAM» y la pregunta frecuente
  «Qu'est-ce que le programme FLAM ?», incluidas las frases «Diluu n'est pas une association FLAM…» y «S'il existe une
  association FLAM dans votre ville, allez-y…». No se habla de asociaciones ni de dispositivos oficiales.
  Donde haga falta una frase de enlace entre secciones, usa: «Nos cours en ligne aident les enfants qui grandissent
  hors de France à garder leur français et à oser le parler.»

## 2. Menús, pie y plantillas (todas las páginas FR)

| Hoy | Debe decir | Enlace |
| --- | --- | --- |
| Menú «Spécialisés › FLAM / enfants bilingues» | «Spécialisés › Enfants bilingues» | /fr/francais-pour-enfants-bilingues/ |
| Pie «Cours FLAM en ligne» / «FLAM en ligne» | «Enfants bilingues» | ídem |
| Menú de las páginas por edad «Enfants bilingues (FLAM)» | «Enfants bilingues» | ídem |

El menú del blog FR (74 ficheros del repo diluu-blog) lo cambia Lucia con Claude desde el repo del blog cuando la URL
nueva esté en la web. No hace falta que lo toques.

## 3. Textos en otras páginas (frase actual → frase nueva)

| Página | Hoy | Cambiar por |
| --- | --- | --- |
| /french-classes-for-kids/ (meta description) | «For bilingual, expat and FLAM families.» | «For bilingual and expat families.» |
| /french-for-heritage-speakers-kids/ | párrafo «Do you know the FLAM programme? FLAM (Français LAngue Maternelle) supports associations…» y «If there is no FLAM association near you, or the timetables don't fit, our online groups…» | quitar el párrafo entero; si la sección queda coja: «If the timetables of local Saturday schools don't fit, our online groups have the same goal: keeping French alive and getting your child to speak it.» |
| /es/frances-para-ninos-bilingues/ | «¿Conoces el programa FLAM? FLAM (Français LAngue Maternelle) apoya…» y «Si no tienes una asociación FLAM cerca…» | quitar el párrafo; si hace falta: «Si los horarios de las escuelas de los sábados no te cuadran, nuestros grupos online persiguen lo mismo: que el francés siga vivo y que tu hijo se anime a hablarlo.» |
| /fr/cours-de-francais-pour-enfants-de-7-a-9-ans/ | «nos cours FLAM en ligne» (×2), botón «Cours FLAM en ligne →», schema (1 mención) | «nos cours pour enfants bilingues» · botón «Cours pour enfants bilingues →» · schema sin FLAM |
| /fr/cours-de-francais-pour-enfants-de-4-a-6-ans/ | botón «Cours FLAM / enfants bilingues →» | «Cours pour enfants bilingues →» |
| /fr/cours-de-francais-pour-enfants-de-10-a-12-ans/ | «Nos cours FLAM en ligne expliquent comment…» | «Nos cours pour enfants bilingues expliquent comment…» |
| /fr/cours-de-francais-pour-enfants-en-ligne/ | enlace «Cours FLAM en ligne» | «Cours pour enfants bilingues» |
| /fr/lire-et-ecrire-en-francais-pour-enfants/ | «commencez par nos cours FLAM en ligne pour enfants francophones à l'étranger» · «Vous êtes une famille française ou FLAM à l'étranger» | «commencez par nos cours pour enfants bilingues» · «Vous êtes une famille française ou francophone à l'étranger» |
| /fr/espagnol-pour-enfants-bilingues/ | enlace «Cours FLAM en ligne» | «Cours de français pour enfants bilingues» |
| /fr/test/mon-enfant-comprend-mais-ne-parle-pas/ | «nos cours FLAM en ligne expliquent comment on travaille le français langue maternelle» | «nos cours pour enfants bilingues expliquent comment on travaille le français à la maison et en classe» |
| /french-literacy-for-kids/ | «You are a French or FLAM family abroad» | «You are a French-speaking family abroad» |
| /es/lectoescritura-en-frances-para-ninos/ | «Tu familia es francófona o FLAM fuera de Francia» | «Tu familia es francófona y vive fuera de Francia» |
| /fr/french/ (WordPress) | 2 menciones + 2 enlaces | ya va a borrador por la sección 0.7 c del encargo de páginas de clases; si sigue publicada, quítale las menciones |

Revisa también imágenes (`alt`, nombres de fichero con «flam»), el `og:title`/`og:description` y el JSON-LD de cada
página: la búsqueda de arriba es sobre el HTML servido, pero un componente compartido puede repetirlo en otras.

## 4. Comprobación (antes de decir «hecho»)

1. `curl -sI https://diluu.com/fr/cours-flam-en-ligne/` → `301` a `/fr/francais-pour-enfants-bilingues/`, y esta da `200`.
2. Ninguna URL de los sitemaps contiene la palabra: Lucia lo comprueba con Claude en el repo CMO (búsqueda de «FLAM» en las
   204 URLs; hoy salen 15 páginas con 61 menciones y todas las páginas FR enlazan a la URL vieja desde el menú).
3. Avisar a Lucia en cuanto esté en la web: ese mismo día Bárbara confirma el cambio a FLAM Dublin.

Fuera de la web (lo lleva Lucia): anuncios de Meta, publicaciones y bio de Instagram/Facebook, plantillas de WhatsApp y
de email y materiales de clase. Ninguno debe decir «FLAM».
