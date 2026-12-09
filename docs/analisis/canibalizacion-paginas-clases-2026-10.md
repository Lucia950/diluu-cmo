# Una página por búsqueda: posts del blog que compiten con las páginas de clases (26 oct 2026)

Fuente: Search Console (sc-domain:diluu.com) vía Supermetrics, 26 abr–25 oct 2026 (6 meses), búsquedas sin marca
con clases, cursos, lessons, tutor, cours, clases… Clics e impresiones por página incluyen las búsquedas que Google
oculta; las posiciones por búsqueda son las visibles. Comprobado con curl el 26 oct.

## Conclusión

- **Español en inglés: sí hay canibalización.** Para «online spanish classes for kids», «kids spanish lessons
  online», «online spanish for kids» y «spanish classes for kids online», Google enseña antes posts del blog
  (posición 48–58) que /spanish-classes-for-kids/ (79–90). Ninguno da clics: el problema de fondo es que en esas
  búsquedas no tenemos autoridad (competimos con Outschool, Preply, Novakid…). Unificar ayuda, pero no nos pone
  en la primera página por sí solo.
- **Francés: no hay canibalización que arreglar.** /french-classes-for-kids/ está en el 53–69 para «french classes
  for kids», y el único post que sale por esas búsquedas (/blog/how-teach-kids-french-at-home/, 13 impresiones)
  ya enlaza a la página de clases con «online French classes for kids». Ahí falta autoridad (enlaces), no
  limpieza. El post /blog/online-french-classes-for-kids/ pasa a ser la comparativa (decisión del 26 oct).
- **Impacto esperado, honesto:** los tres posts que propongo redirigir suman 1.270 impresiones y 4 clics en 6
  meses. Es limpieza barata (10 minutos del developer) que concentra señales en una URL, no una palanca grande.

## Recomendación por post

| Post | 6 meses (impr. / clics / pos. media) | Compite en | Propuesta |
| --- | --- | --- | --- |
| /blog/online-spanish-classes-for-kids/ | 89 / 0 / 30 | «online spanish classes for kids» (70) | **301 → /spanish-classes-for-kids/** |
| /blog/online-spanish-lessons-for-kids/ | 42 / 1 / 12,6 | misma intención | **301 → /spanish-classes-for-kids/** |
| /blog/online-spanish-classes-for-kids-usa/ | 1.139 / 3 / 12,5 | «online spanish classes for kids» (55,8), «spanish classes for kids online» (57,8) | **301 → /spanish-classes-for-kids/**. Es el post de la «primera publicación» de Bárbara (enlace a la página de clases): con el 301 ese enlace deja de importar |
| /blog/best-online-spanish-courses-for-kids/ (+ /es/ y /fr/) | 1.436 (por la URL -2, que ya redirige) / 0 / 47; ES 237 / 0 / 19 | «online spanish classes for kids» (48), «kids spanish lessons online» (52); ES «clases de español online para niños» (37,5) | **No redirigir: rehacer como comparativa de español** (como la de francés), cuando la de francés dé datos (lectura 7 dic). La intención «best… courses» es de comparación y es lo que citan los asistentes |
| /blog/spanish-classes-for-kids-near-me/ | 1.787 / 6 / 5,8 | «spanish classes near me» (63,9, la página de clases está en 7,2) | **Mantener** por ahora: da clics por otras búsquedas. Deja de ser destino de redirecciones (ver encargo, sección 0.6) |
| /blog/trial-spanish-class-for-kids/ | 1.005 / 9 / 9,6 | «trial class in spanish» (9,6; /trial-sp/ en 33) | **Mantener**: rankea mejor que la página de prueba |
| /blog/how-much-do-online-spanish-classes-for-kids-cost/ y /es/…cuanto-cuestan… | 108 / 6 / 5,1 y 31 / 3 / 5,5 | precio | **Mantener** |
| /blog/can-kids-learn-spanish-online/ (+ -2) | 436 / 0 | informativa | **Mantener** |
| /es/blog/how-to-teach-your-child-spanish-at-home-free/ (A1) | 185 / 1 / 40 | «clases de español para niños» (38,6; la página ES de clases no sale) | **Mantener** (artículo 1); ya enlaza a /es/clases-de-espanol-para-ninos-online/ |
| /fr/blog/meilleurs-cours-de-francais-en-ligne-pour-enfants/ | 178 / 1 / 18,6 | trata de español; «quelles sont les meilleures classes d'espagnol…» (6,2) | **Mantener** (decisión del 26 oct) |

**Aprobado por Lucia el 26 oct.** Las tres redirecciones van al encargo del developer (sección 0.6 de
docs/analisis/encargo-developer-paginas-clases-2026-10.md) y se quitan del sitemap. Las versiones /es/ y /fr/ de
esos tres posts ya redirigen a la versión en inglés: deben ir a la página de clases de su idioma
(/es/clases-de-espanol-para-ninos-online/ y /fr/cours-despagnol-pour-enfants-en-ligne/), sin cadenas.

## Lo que mueve más que esto

1. Las redirecciones de URLs antiguas con tráfico (encargo, sección 0.6): 404 con 100–775 clics históricos.
2. Enlaces internos del blog que apuntan a páginas muertas: /fr/blog/elever-enfants-bilingues-langue-dominante/,
   el post al que llevan 6 de las tarjetas francesas del tablero de enlaces, enlaza a cuatro URLs que dan 404
   (/fr/online-language-classes-4-6|7-9|10-12-year-olds/ y /fr/literacy-from-scratch-course/). Tarea de Bárbara.
3. Enlaces externos a contenidos en francés y por edad, que es donde ya estamos en posición 4–8:
   «cours de français pour enfants de 7 ans» (4,3), «cours de français en ligne pour enfants» (6,3), «español
   preescolar» (9,9), «spanish classes london» (5,9) y las búsquedas del modo IA en francés (3–6).
