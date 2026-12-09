# Brief: reescritura de las tres páginas de clases de español (13 oct 2026)

Para Lucia (las publica ella). Encargo listo para el proyecto de developer en la sección 4.
Datos tomados el 13 oct 2026, 10:20 hora de Bali (UTC+8). Fuentes y fechas, en la sección 6.

**Aviso previo: dos de las tres URLs del encargo ya no existen.** Las páginas en español se
migraron entre abril y mayo de 2026 a slugs en español, y las URLs antiguas no apuntan a ellas:

| URL del encargo | Estado hoy | Página real que hay que trabajar |
| --- | --- | --- |
| /spanish-classes-for-kids/ (EN) | 200 | la misma |
| /es/spanish-classes-for-kids/ | **301 a /blog/spanish-classes-for-kids-near-me/** (un post del blog en inglés) | /es/clases-de-espanol-para-ninos-online/ |
| /es/spanish-for-kindergartners/ | **404** | /es/espanol-para-preescolar/ |

El brief trabaja sobre las URLs reales. No cambiamos sus slugs. Las URLs antiguas se redirigen (cambio 0.1).
Hay que corregir las referencias antiguas en el panel SEO Diluu (`D.objetivos` y la semana 3), en el
diagnóstico SEO y en la hoja de búsquedas.

---

## 1. Resumen

1. **EN /spanish-classes-for-kids/** recibió unos 1.000 clics en 12 meses, pero vive de la marca. Las consultas que Search Console atribuye a la página son de marca en un 99 % ("diluu", "diluu login"…). Las genéricas ("online spanish for kids", "online spanish classes for kids"…) están en las posiciones 47–65, con 0 clics. Las impresiones sin marca han caído de ~750 al mes (oct 2025) a 39 (sep 2026).
2. **Para esas búsquedas, Google muestra hoy posts del blog**, no la página de clases: /blog/best-online-spanish-courses-for-kids-2/, /blog/online-spanish-classes-for-kids-usa/ y, en español, /es/blog/how-to-teach-your-child-spanish-at-home-free/. Dos de esos posts en inglés no enlazan a la página de clases. Además, ninguna de las tres páginas está en el sitemap.
3. **ES /es/clases-de-espanol-para-ninos-online/** tiene 3 impresiones sin marca al mes y 8 sesiones orgánicas en 3,5 meses. La URL anterior tenía ~490 impresiones al mes, y su 301 manda a un post en inglés. **ES /es/espanol-para-preescolar/** tiene 114 impresiones en 2,5 meses, 1 clic y 0 sesiones en GA4. La URL anterior (ahora un 404) tenía ~680 impresiones al mes, aunque sobre todo con búsquedas de profesores ("actividades de español preescolar").
4. **En conversión, el fallo más caro no es de SEO.** Los botones de prueba de las páginas en inglés de español enlazan a /trial-sp/ sin `?lang=en`, y esa página arranca en español. La página de francés sí pasa `?lang=en`. Con tráfico orgánico de jul a oct, abren el formulario el 3,9 % de las sesiones en español (10 de 258) frente al 15,7 % en francés (77 de 489). No está probado que la causa sea esta, pero es la primera sospecha y arreglarlo cuesta 10 minutos.
5. **Qué esperamos ganar.** Es una propuesta, pendiente de Lucia; no hay planificador de palabras clave, así que el volumen real no se conoce. Primero, más pruebas con el tráfico que ya llega (arreglo del idioma, medible en 2 semanas). Después, que en 12 semanas las páginas de clases sustituyan a los posts como URL que posiciona para sus búsquedas, con la página EN por encima de 300 impresiones sin marca al mes (hoy 39) y ≥ 2 genéricas en el top 20. Reescribir solo el texto no basta: sin redirecciones, sitemap y enlaces desde los posts, el texto nuevo no mueve las posiciones.

---

## 2. Por página

### Hallazgos que afectan a las tres páginas

| # | Hallazgo | Dato |
| --- | --- | --- |
| T1 | Las tres páginas no están en el sitemap | `sitemap_index.xml` (Yoast) solo lista 47 posts y 21 páginas antiguas; `page-sitemap.xml` no contiene ninguna de las tres. Estaba diagnosticado el 23 sep (instrucciones SEO-IA, tarea 2) y sigue sin hacerse. `/llms.txt` sigue siendo el de "Hello world!" |
| T2 | Redirecciones rotas tras la migración ES/FR | /es/spanish-classes-for-kids/ y /fr/spanish-classes-for-kids/ → 301 a un post del blog en inglés. /es/spanish-for-kindergartners/ y /fr/spanish-for-kindergartners/ → 404. Entre oct 2025 y abr 2026 sumaban 10.575 impresiones y 185 clics (ES 8.192 / 100; FR 2.383 / 85) |
| T3 | Canibalización por el blog | Últimos 3 meses: para "online spanish classes for kids", Google muestra el post best-online-spanish-courses-for-kids-2 (69 impresiones, posición 47) y no la página de clases (3 impresiones, posición 70). Para "clases de español para niños" muestra how-to-teach-your-child-spanish-at-home-free (43 impresiones, posición 37). Los posts /blog/spanish-classes-for-kids-near-me/ y /blog/online-spanish-classes-for-kids-usa/ no enlazan a /spanish-classes-for-kids/ |
| T4 | Los precios no están en el HTML | El bloque de precios carga con JavaScript desde `platform.diluu.com/api/public/class-prices`. En el HTML que sirve el servidor solo hay esqueletos vacíos, y en la página EN los botones vienen en español ("En grupo", "Clases por semana") hasta que se traducen en el navegador. Ni Google sin renderizar ni los asistentes de IA ven un solo precio |
| T5 | El precio del schema no existe en la tarifa | `Course.offers.price` = 47,80 EUR en las tres. La API (1 oct 2026) da 50 € (1 clase/semana, cada 4 semanas) u 86 € (2/semana). Precio por clase en grupo: GBP 10,50 → 7,50; USD 14 → 10; EUR 12,50 → 9 |
| T6 | Imágenes sin `alt` | EN 18 de 25 imágenes de contenido; ES 17 de 24; preescolar ES 17 de 28 (mascotas y fotos de alumnos). Sin contar el píxel de Meta |
| T7 | Rendimiento | El primer byte llega en 0,62–0,80 s y la descarga entera en 0,8–1,1 s (LiteSpeed, 3 mediciones por página desde curl). El HTML pesa 40 KB comprimido (EN y ES) y 20 KB (preescolar). 17 de 26 imágenes con `loading="lazy"` en EN. No es el cuello de botella. Para el LCP real hace falta PageSpeed, que no he medido (sección 6) |
| T8 | Lo que ya está bien (no rehacer) | Los title y las meta tienen la búsqueda y la longitud correcta. H1 con la búsqueda en EN y ES. Hay `FAQPage` (8 preguntas EN/ES, 5 preescolar), `Course` y `BreadcrumbList`. El canonical apunta a la propia URL. Los hreflang en/es/fr/x-default son recíprocos entre EN y ES, tanto en la página principal como en la de preescolar |

### 2.1 EN · https://diluu.com/spanish-classes-for-kids/

**Datos actuales**

Search Console, página entera, por mes (impresiones / clics / posición media):
oct 25 2.612 / 58 / 18,9 · ene 26 2.733 / 107 / 18,5 · abr 2.064 / 91 / 6,7 · jul 2.147 / 140 / 3,1 ·
ago 1.907 / 110 / 4,8 · **sep 2.324 / 67 / 4,4** · 1–12 oct 813 / 15 / 4,3. Total del 1 oct 2025 al 12 oct 2026: 27.184 impresiones y 1.027 clics.
La posición "mejora" porque la página ya solo aparece para la marca.

Sin marca, sin login y sin mapas (consultas atribuidas): oct 25 752 imp. (pos. 52) · ene 680 (56) · abr 130 (47) ·
jul 54 (10) · ago 57 (16) · **sep 39 (28)** · 1–12 oct 37 (24). Un clic al mes como mucho.

Consultas principales, 12 meses (13 oct 2025 – 12 oct 2026):

| Consulta | Impr. | Clics | CTR | Posición | Últimos 3 m (imp. / pos.) |
| --- | --- | --- | --- | --- | --- |
| diluu (marca, referencia) | 8.443 | 483 | 5,7 % | 2,1 | 2.508 / 2,2 |
| diluu login (marca) | 1.078 | 72 | 6,7 % | 1,3 | 347 / 1,7 |
| diluu reviews (marca) | 558 | 10 | 1,8 % | 7,2 | 223 / 9,0 |
| online spanish for kids | 378 | 0 | 0 % | 54,8 | 0 en esta URL (sale el blog) |
| online spanish lessons for kids | 335 | 0 | 0 % | 59,4 | 0 (blog) |
| learn spanish online for kids | 200 | 0 | 0 % | 56,2 | 0 |
| online spanish classes for kids | 166 | 0 | 0 % | 47,6 | 3 / 70,3 |
| children spanish classes | 120 | 0 | 0 % | 50,9 | 0 |
| learn spanish with native teachers | 121 | 0 | 0 % | 89,0 | 0 |
| online spanish programs for elementary students | 118 | 0 | 0 % | 71,5 | 0 |
| spanish classes near me | 38 | 1 | 2,6 % | 7,2 | 14 / 6,7 |
| spanish classes london | 22 | 1 | 4,5 % | 5,5 | 8 / 7,0 |
| spanish classes for children | — | — | — | — | 7 / 1,0 |

Las mismas búsquedas en todo el sitio, 12 meses: online spanish for kids 611 imp. (pos. 56), online spanish lessons for kids 486 (60),
learn spanish online for kids 457 (65), online spanish classes for kids 378 (51), children spanish
classes 133 (49), spanish classes for kids online 124 (56). Suman ≈ 2.190 impresiones y 0 clics.

GA4, 1 jul – 12 oct 2026, página de destino /spanish-classes-for-kids:

| Canal | Sesiones | Comprometidas | Eventos clave |
| --- | --- | --- | --- |
| Orgánico | 258 (jul 141, ago 43, sep 51, oct 23) | 180 | 18 (10 open_booking_form, 4 begin_checkout, 4 purchase) |
| Social orgánico | 187 | 152 | 2 |
| Directo | 126 | 75 | 23 |
| Resto (pago, referral, vídeo, IA, email) | 43 | 20 | 3 |

Los eventos clave de esta página empiezan en septiembre: 0 en julio y agosto, 14 en sep y 4 en oct. En la de francés pasa lo mismo (0 / 3 / 62 / 47).
La línea base de conversión sale, por tanto, de septiembre.
Contraste: la página EN de francés, con tráfico orgánico en el mismo periodo, tiene 489 sesiones, 77 open_booking_form y 17 purchase.

**Diagnóstico.** La página está bien construida en lo técnico (title, H1, FAQPage, Course, hreflang),
pero Google no la asocia a las búsquedas genéricas: para ellas posiciona los posts del blog. El
clic orgánico es casi todo de marca y la gente que busca "diluu login" o "diluu reviews" aterriza
aquí. Comparada con la competencia, le faltan precio visible, requisitos técnicos, cómo se mide el progreso,
cifra de reseñas y una respuesta a "near me / London", que es donde ya posiciona (posición 5–7).
En conversión, sus botones de prueba llevan a la página de prueba en español.

**Cambios**

| # | Qué cambiar | Por qué | Prioridad |
| --- | --- | --- | --- |
| EN-1 | Los 3 botones de prueba de la página a `https://diluu.com/trial-sp/?lang=en`. Lo mismo en /spanish-for-kindergartners/ (4 botones), /spanish-classes-for-kids-4-6/ (3) y la home EN (7) | /trial-sp/ elige el idioma así: `?lang`, si no lo guardado, y si no "es". El idioma del navegador se ignora (`app.js?v=72`). La página de francés ya pasa `?lang=en`: 15,7 % de las sesiones abren el formulario, frente al 3,9 % aquí | **Alta** |
| EN-2 | Que los posts del blog que hoy posicionan para las genéricas enlacen a esta página con anclas exactas ("online Spanish classes for kids", "Spanish lessons for kids online"), en el primer tercio del texto: best-online-spanish-courses-for-kids(-2), online-spanish-classes-for-kids-usa, spanish-classes-for-kids-near-me y how-to-teach-your-child-spanish-at-home-free | T3: Google elige el post. Dos de esos posts no enlazan a la página de clases. Es la señal más barata para decirle a Google cuál es la página comercial | **Alta** (lo hace quien publica en el blog, no el developer) |
| EN-3 | Incluir la página en el sitemap con `lastmod` real y hreflang | T1 | **Alta** |
| EN-4 | Bloque de precio en HTML del servidor, encima del widget: "Group classes from [£7.50] a class · [£42] every 4 weeks for 1 class a week · cancel anytime", con la moneda por defecto que decida Lucia. Corregir `Course.offers` con la tarifa real (`AggregateOffer` con `lowPrice` y moneda) y quitar el 47,80 | T4 y T5. Homeschool Spanish Academy compara precios de 7 proveedores en su artículo de 2.247 palabras. Un padre y un asistente de IA necesitan ver el precio sin ejecutar JavaScript | **Alta** |
| EN-5 | Reordenar los bloques según las preguntas del padre (ver orden abajo). Los de "Much more than a Spanish class" y los 7 profesores van más abajo | Hoy, tras el H1 vienen 3 pasos y luego un H3 "Why does he understand Spanish but won't speak it?" dentro de los pasos. Precio y FAQ quedan al final. El padre que llega desde una búsqueda genérica pregunta primero qué es, para qué edad, cuánto cuesta y si funciona online | Media |
| EN-6 | Bloque nuevo, "Online from anywhere: London, New York, Dublin, Sydney…": por qué online en vez de una academia cercana, con horarios en su zona horaria | Es donde ya está cerca del top: "spanish classes near me" en posición 7,2, "spanish classes london" en 5,5, "learn spanish in london" en 1,5. Hay un artículo de Londres previsto para enero | Media |
| EN-7 | Bloque nuevo, "What your child needs": dispositivo, conexión, si hace falta un adulto según la edad y duración de la clase | SpanishVIP lo pone en su FAQ ("What equipment is needed?"). Nosotros no lo explicamos en ningún sitio | Media |
| EN-8 | Bloque nuevo, "How you'll see progress": informe de progreso (ya existe como H3 en "Much more…"), qué recibe la familia y cada cuánto | SpanishVIP lo trata en su FAQ ("How will I know my child is making progress?"). Es la duda del que compara clases con apps | Media |
| EN-9 | Prueba social con cifra: número de reseñas y nota con su fuente (Google/Trustpilot) junto al H1 y en el bloque de testimonios. Ojo: el ES dice "300 reseñas" y el EN no da cifra | SpanishVIP muestra "600+ five-star reviews" y Trustpilot. `aggregateRating` en el schema solo si las reseñas se ven en la página y la cifra es verificable (decide Lucia) | Media |
| EN-10 | FAQ: añadir 4 preguntas al bloque visible y al `FAQPage` (texto idéntico en ambos): "How much do online Spanish classes for kids cost?", "What do we need for an online class?", "How do I know my child is progressing?", "Is online as good as in-person classes near me?" | Son las preguntas de la competencia y de las búsquedas que ya tenemos ("diluu cost" 60 imp., "near me"). Las 8 actuales se mantienen | Media |
| EN-11 | Title: mantener la estructura. Opcional: cambiar "Trial €3" por la moneda del mercado principal ("$4 trial" o "£3 trial", decide Lucia). Longitud ≤ 60 | Hoy tiene 57 caracteres y la búsqueda, así que no es el problema. EEUU y Reino Unido son los mercados principales y el euro puede restar CTR. Meta description (151) bien: añadir el "from [£X] a class" de EN-4 | Baja |
| EN-12 | Enlaces internos nuevos en el cuerpo: /blog/how-much-do-online-spanish-classes-for-kids-cost/ (en el bloque de precios), /blog/spanish-for-kids-who-understand-but-wont-speak-it/ (en el bloque heritage), /reviews/ (ya está) | Reparte autoridad hacia y desde el blog sin que el post compita por la misma búsqueda | Baja |
| EN-13 | `alt` descriptivo en las fotos de alumnos y `alt=""` en las mascotas decorativas | T6 | Baja |

Orden de bloques propuesto (EN y ES, el mismo):
1. H1 + una frase con qué es (online, en directo, 4–12, grupos de hasta 6, profesoras nativas) + botón de prueba + reseñas con cifra.
2. ¿Para qué edad? Las tres franjas con enlace a su página, más preescolar, heritage y lectoescritura.
3. ¿Cuánto cuesta? Precio en HTML + widget + enlace al artículo de precios.
4. ¿Cómo funciona? Los 3 pasos y qué pasa en la clase de prueba.
5. ¿Funciona online? Inmersión, metodología y qué necesitáis en casa (EN-7).
6. ¿Y si ya entiende español en casa? El bloque heritage con el quiz.
7. ¿Cómo veo el progreso? (EN-8) Más lo de "Much more than a class".
8. Profesoras: 3 visibles y "ver todas".
9. Online desde cualquier ciudad (EN-6).
10. Testimonios.
11. FAQ.
12. CTA final.

### 2.2 ES · https://diluu.com/es/clases-de-espanol-para-ninos-online/

**Datos actuales**

Search Console, por mes:

| URL | Periodo | Impresiones | Clics | Posición |
| --- | --- | --- | --- | --- |
| /es/spanish-classes-for-kids/ (antigua) | oct 25 – abr 26 | 3.442 (≈ 490/mes) | 45 | 6,4–16,0 |
| /es/clases-de-espanol-para-ninos-online/ (nueva) | abr 26 – 12 oct 26 | 442 (sep 148, 1–12 oct 108) | 10 | 2,3–16,1 |

Sin marca, la antigua tenía 368 impresiones atribuidas en 7 meses y 1 clic. La nueva tiene ≈ 21 impresiones sin marca en 6 meses y 0 clics.
Casi todo lo que recibe la nueva es "diluu español" (127 de 184 impresiones en los últimos 3 meses).

Consultas objetivo, 12 meses (todo el sitio, porque la página nueva casi no aparece):

| Consulta | Impr. 12 m | Clics | Posición | Página que sale (últimos 3 m) |
| --- | --- | --- | --- | --- |
| clases de español para niños | 386 | 2 | 18,2 | 45 imp., pos. 37,4: /es/blog/how-to-teach-your-child-spanish-at-home-free/ |
| español para niños | 279 | 2 | 53,7 | 34 imp., pos. 48: el mismo post |
| clases de idiomas para niños | 125 | 0 | 27,3 | (en 12 m sobre todo las URLs antiguas, pos. 11) |
| curso de español para niños | 99 | 0 | 45,5 | 15 imp., pos. 38: el mismo post |
| clases de español online para niños | 70 | 0 | 35,3 | 30 imp., pos. 50; la página nueva, pos. 62 |
| clases de espanol para ninos | 48 | 1 | 33,0 | — |
| clases de español para niños cerca de mi | 19 | 0 | 8,7 | 1 imp., pos. 1: la página EN |
| clases de español para niños online | 17 | 0 | 30,1 | 14 imp., pos. 33 |

En 12 meses, la URL antigua recogía "clases de español para niños" (85 imp., pos. 34), "curso de español para niños" (43 imp., pos. 76) y "clases de español para niños cerca de mi" (17 imp., pos. 9,6).

GA4, 1 jul – 12 oct 2026, /es/clases-de-espanol-para-ninos-online: 16 sesiones en total. Orgánico 8 (jul 2, sep 3, oct 3), directo 3, pago 2, referral 2, email 1.
Eventos clave: 3 (1 purchase desde orgánico). La muestra es demasiado pequeña para medir conversión.

**Diagnóstico.** Es una traducción fiel de la página EN (mismos bloques y 1.487 palabras visibles) y
técnicamente está bien. El problema es que es una URL sin historia: la migración tiró la autoridad
de la antigua al mandarla a un post en inglés, no está en el sitemap y para su búsqueda principal
Google prefiere un post del blog. Además enlaza a contenido en inglés cuando existe la versión en español,
y la prueba social manda al usuario a una búsqueda de Google.

**Cambios**

| # | Qué cambiar | Por qué | Prioridad |
| --- | --- | --- | --- |
| ES-1 | 301 de /es/spanish-classes-for-kids/ a /es/clases-de-espanol-para-ninos-online/ (hoy va a /blog/spanish-classes-for-kids-near-me/) | T2: la antigua acumulaba ≈ 490 impresiones al mes y sus enlaces externos alimentan hoy un post en otro idioma | **Alta** |
| ES-2 | Incluir en el sitemap (T1) | — | **Alta** |
| ES-3 | Que /es/blog/how-to-teach-your-child-spanish-at-home-free/ y /es/blog/best-online-spanish-courses-for-kids/ enlacen a esta página con el ancla "clases de español para niños" en el primer tercio. Ya la enlazan, pero hay que revisar el ancla y la posición del enlace | T3: el post de "cómo enseñar en casa" es el que Google muestra para "clases de español para niños" y "español para niños". Su intención es informativa; la comercial es esta página | **Alta** (blog) |
| ES-4 | Enlaces en el idioma correcto: "qué pasa en la clase de prueba" → /es/blog/clase-de-prueba-de-espanol-para-ninos/ (hoy va a /blog/trial-spanish-class-for-kids/, en inglés) | Mandar a un padre hispanohablante a un post en inglés corta la lectura, y el enlace no refuerza el clúster en español | **Alta** |
| ES-5 | "Leer más en Google" (hoy enlaza a `google.com/search?q=diluu+reviews`): cambiarlo por Trustpilot, como en preescolar, o por una página de reseñas propia. /es/reviews/ da 404 | Saca al usuario de la web hacia una búsqueda en la que aparece la competencia | Media |
| ES-6 | Precio en HTML del servidor y `offers` corregido (como EN-4, en euros y con la moneda que decida Lucia) + enlace a /es/blog/cuanto-cuestan-clases-de-espanol-online-para-ninos/ | T4 y T5 | **Alta** |
| ES-7 | Mismo orden de bloques que EN (sección 2.1) y los mismos tres bloques nuevos: online desde cualquier ciudad, qué necesitáis en casa y cómo se ve el progreso | Mismos huecos frente a la competencia. Berlitz, que domina la búsqueda en español con una página por país, fija una edad mínima de 9 años online (sus cursos de 4–7 son solo presenciales). Diluu cubre de 4 a 12 en directo, y eso debe decirse arriba | Media |
| ES-8 | FAQ: añadir "¿Cuánto cuestan las clases?", "¿Qué necesitamos para la clase online?", "¿Cómo sé si avanza?" y "¿Es igual de bueno online que una academia cerca de casa?" (visible y en `FAQPage`, con texto idéntico) | Igual que EN-10 | Media |
| ES-9 | Title: mantener "Clases de español para niños online (4–12) \| Diluu" (50 caracteres) o pasar a "Clases de español para niños online y en directo \| Diluu" (55). H1 bien. Meta (142): añadir "desde [X €] la clase" | Ya tiene la búsqueda; el cambio es menor | Baja |
| ES-10 | Enlazar /es/blog/clases-de-espanol-para-ninos-que-entienden-pero-no-lo-hablan/ desde el bloque "¿Tu hijo ya entiende el español en casa?" | Ese post tiene 18–41 impresiones al mes y posición 17–40, y su búsqueda es la del público heritage | Baja |
| ES-11 | `alt` en imágenes (T6) | — | Baja |

### 2.3 ES · https://diluu.com/es/espanol-para-preescolar/

**Datos actuales**

| URL | Periodo | Impresiones | Clics | Posición |
| --- | --- | --- | --- | --- |
| /es/spanish-for-kindergartners/ (antigua, hoy 404) | oct 25 – abr 26 | 4.750 (≈ 680/mes) | 55 (oct 25: 24) | 3,9–10,6 |
| /es/clases-de-espanol-para-preescolar-el-mejor-programa-para-ninos-de-kinder/ (post antiguo, hoy 301 a la nueva) | may – oct 26 | 65 | 0 | 6–11 |
| /es/espanol-para-preescolar/ (nueva) | ago – 12 oct 26 | 114 (ago 34, sep 49, oct 31) | 1 | 6,4–13,6 |

Consultas de la URL antigua, 12 meses: clases de español para niños 53 imp. (pos. 34) · español para preescolar 40 (9,4) ·
actividades de español preescolar 37 (14) · actividades de español para preescolar 28 (14,5) · español preescolar 22 (7,9; 1 clic) ·
español kinder 16 (6,5) · **clases de español para niños de 3 a 5 años 13 (8,3; 1 clic)** · kinder español 13 (11,4).
El resto es de profesores y escuela dominical ("temas para escuela dominical…", "como enseñar español a extranjeros"), sin valor de captación.

URL nueva, 12 meses: diluu 19, diluu español 18. Sin marca: clases de español online para niños 3 (pos. 74),
español para preescolar 1 (5), español preescolar 1 (11), español kinder 1 (11).

En todo el sitio, 12 meses: español para preescolar 46 (12,6) · clases de español para niños de 3 a 5 años 31 (6,4; 1 clic) ·
español preescolar 24 (9,8; 1 clic) · español kinder 17 (6,8). En los últimos 3 meses, las cuatro juntas suman 5 impresiones.

GA4, 1 jul – 12 oct 2026, /es/espanol-para-preescolar: **0 sesiones en todos los canales**. La etiqueta G-XDQKDLM2VL está en la página: no llega nadie.

**Diagnóstico.** Es la mejor página de las tres en contenido: contesta las preguntas del padre de un
niño pequeño ("¿Es muy pequeño?", "¿Cómo va a aprender si no sabe leer?", "Qué pasa en una clase").
Pero no tiene tráfico porque la URL antigua da 404 y la página no está en el sitemap. Tiene
incoherencias de edad: el title dice "Preescolar y Kinder", el schema 4–6 años, la búsqueda es "3 a
5 años" y la FAQ dice que lo ideal es empezar a los 4. También enlaza tres veces a páginas en inglés.

**Cambios**

| # | Qué cambiar | Por qué | Prioridad |
| --- | --- | --- | --- |
| KG-1 | 301 de /es/spanish-for-kindergartners/ (404) a /es/espanol-para-preescolar/ | T2: ≈ 680 impresiones al mes y 55 clics en 7 meses que hoy se pierden en un 404 | **Alta** |
| KG-2 | Sitemap (T1) | — | **Alta** |
| KG-3 | Corregir los enlaces a páginas en inglés. "Hablantes de herencia" (menú y pie) y "Español para hablantes de herencia →" (cuerpo) apuntan a /spanish-for-heritage-speakers-kids/ y deben ir a /es/espanol-para-ninos-bilingues/. "Blog" apunta a /blog/ y debe ir a /es/blog/. "cómo es una clase de prueba de español de 3 €" apunta a /blog/trial-spanish-class-for-kids/ y debe ir a /es/blog/clase-de-prueba-de-espanol-para-ninos/. "Cómo funciona" y "Precios" del menú apuntan a la página principal sin ancla y deben llevar `#how-it-works` y `#prices` | Contenido y autoridad en el idioma equivocado; la página principal ES ya enlaza bien a /es/espanol-para-ninos-bilingues/ | **Alta** |
| KG-4 | Decidir y unificar la edad. Propuesta: "de 4 a 6 años (preescolar)" en el title, el H1, la meta y `Course.name`, con una pregunta visible "¿Y si tiene 3 años?" que responda lo que Diluu hace de verdad (hoy la FAQ manda a los menores de 4 al canal de YouTube) | La búsqueda con intención de compra es "clases de español para niños de 3 a 5 años" (31 imp., pos. 6,4). Prometer clases a niños de 3 años sin ofrecerlas genera pruebas que no convierten. Decide Lucia | **Alta** (decisión) / media (cambio) |
| KG-5 | Title: "Clases de español para preescolar (4 a 6 años) \| Diluu" (54 caracteres; hoy "Español para Preescolar y Kinder: Clases Online \| Diluu", 55). H1: mantener la parte emocional como subtítulo y poner la búsqueda en el H1: "Clases de español online para preescolar" (40). Meta (149): "Clases de español online para niños de 4 a 6 años: 30 minutos de canciones, cuentos y juego con una profe nativa, máximo 4 por grupo. Prueba por 3 €." | Hoy el H1 ("Español para preescolar: su primera aventura en un nuevo idioma") no contiene "clases". Las búsquedas con intención de compra de esta franja llevan "clases" | Media |
| KG-6 | Precio en HTML del servidor (no tiene bloque de precios: solo la FAQ "¿La suscripción tiene permanencia?") y `offers` corregido. `Course` sin `url` ni `inLanguage`: añadirlos | T4 y T5 | Media |
| KG-7 | Añadir a la FAQ (visible y `FAQPage`): "¿Cuánto cuesta?", "¿Aguanta un niño de 4 años 30 minutos delante de la pantalla?" y "¿Qué hago si mi hijo no quiere hablar en la clase?" | Son las dudas del padre de un niño pequeño. Ningún competidor que aparece para esta búsqueda tiene clases en directo online de 4 a 5 años: Berlitz pone el mínimo online en 9 años. Esta página puede ganar esa búsqueda | Media |
| KG-8 | Enlace a la página principal ES con el ancla "clases de español para niños" (ya existe) y desde ella a esta con "clases de español para preescolar" (hoy el ancla es "Español para preescolar") | Refuerza qué página va con qué búsqueda | Baja |
| KG-9 | `alt` en las 17 mascotas, o `alt=""` si son decorativas | T6 | Baja |

---

## 3. Lo que NO se toca

- **Los slugs actuales**: /spanish-classes-for-kids/, /es/clases-de-espanol-para-ninos-online/ y /es/espanol-para-preescolar/. Solo se añaden 301 desde las URLs antiguas.
- **Las páginas de mapas** (/blog/spanish-countries-map/ y sus versiones ES y FR): no se tocan, no se enlazan desde estas páginas y no cuentan como resultado.
- **/trial-sp/ y /trial-fr/**: ni el `<head>` ni los scripts de atribución y A/B. Solo cambia el enlace que llega a ellas (`?lang=en`).
- **El widget de precios y su API**: se mantiene. El precio en HTML es un añadido estático encima del widget, no lo sustituye.
- **Píxel de Meta y gtag**: no se tocan.
- **Las páginas de francés y las de edades 4–6, 7–9 y 10–12**: fuera de este encargo, salvo las dos redirecciones antiguas en FR (cambio 0.1) y el `?lang=en` de /spanish-classes-for-kids-4-6/ y la home, que son el mismo arreglo.
- **El blog**: los enlaces desde los posts (EN-2, ES-3) los pone quien publica en el blog, no el developer de las páginas.

---

## 4. Encargo para el proyecto de developer (pegar tal cual)

```md
# Encargo: páginas de clases de español EN/ES (SEO + conversión)

Objetivo: que Google asocie estas tres páginas a sus búsquedas comerciales (hoy posiciona posts del
blog en su lugar) y que el tráfico en inglés llegue a la clase de prueba en inglés. Auditoría del
13 oct 2026 (HTML servido, Search Console y GA4). Ordenado por prioridad. Lucia escribe los textos;
donde pone [TEXTO-LUCIA: …], deja el hueco marcado y no inventes contenido, cifras, reseñas ni precios.

Páginas (no cambiar sus slugs):
- EN: https://diluu.com/spanish-classes-for-kids/
- ES: https://diluu.com/es/clases-de-espanol-para-ninos-online/
- ES preescolar: https://diluu.com/es/espanol-para-preescolar/
Son HTML estático servido por LiteSpeed (Hostinger); el blog va aparte (WordPress + Yoast). Si en
tu repo estas páginas se generan de otra forma (plantillas, Next.js), aplica lo mismo en la fuente.

## 0. Redirecciones, sitemap e idioma del botón (hacer primero; no dependen del texto)

### 0.1 Redirecciones 301 (hoy están mal)

| Desde | Hoy | Debe ir a |
|---|---|---|
| /es/spanish-classes-for-kids/ (con y sin barra) | 301 → /blog/spanish-classes-for-kids-near-me/ | /es/clases-de-espanol-para-ninos-online/ |
| /es/spanish-for-kindergartners/ (con y sin barra) | 404 | /es/espanol-para-preescolar/ |
| /fr/spanish-classes-for-kids/ | 301 → /blog/spanish-classes-for-kids-near-me/ | /fr/cours-despagnol-pour-enfants-en-ligne/ |
| /fr/spanish-for-kindergartners/ | 404 | /fr/espagnol-pour-la-maternelle/ |

Una sola redirección, sin cadenas. Busca la regla actual que manda /es/ y /fr/spanish-classes-for-kids/
al post (en .htaccess o en el plugin de redirecciones de WordPress) y sustitúyela.

### 0.2 Botón de prueba en inglés
/trial-sp/ elige el idioma así: `?lang=`, si no localStorage, y si no "es" (el idioma del navegador no
se usa). Por eso, en las páginas en inglés, todos los enlaces a la prueba de español deben llevar
`?lang=en`:
- /spanish-classes-for-kids/ (3 enlaces `https://diluu.com/trial-sp/`)
- /spanish-for-kindergartners/ (4), /spanish-classes-for-kids-4-6/ (3) y la home / (7)
- Revisa también /spanish-classes-for-kids-7-9/, /spanish-classes-for-kids-10-12/,
  /spanish-for-heritage-speakers-kids/ y /spanish-literacy-for-kids/.
Las páginas ES no cambian (`/trial-sp/` sin parámetro = español). Las de francés ya lo hacen bien
(`/trial-fr/?lang=en`).

### 0.3 Sitemap
Ninguna de las tres páginas está en `sitemap_index.xml` (Yoast solo conoce WordPress). Si ya está
hecha la tarea del sitemap propio (`sitemap-pages.xml` + índice), comprueba que incluye las tres
con `lastmod` y `xhtml:link` hreflang en/es/fr/x-default. Si no, haz al menos un `sitemap-pages.xml`
con las páginas estáticas de clases (EN, ES y FR, edades, heritage, preescolar, lectoescritura) y
añádelo a `robots.txt`. Excluye /trial-sp-b/, /trial-fr-b/, /thank-you/ y /landing/.

## 1. Enlaces internos en el idioma correcto

| Página | Enlace | Hoy | Debe ir a |
|---|---|---|---|
| ES y ES preescolar | "qué pasa en la clase de prueba" / "cómo es una clase de prueba de español de 3 €" | /blog/trial-spanish-class-for-kids/ | /es/blog/clase-de-prueba-de-espanol-para-ninos/ |
| ES preescolar | "Hablantes de herencia" (menú, pie y cuerpo) | /spanish-for-heritage-speakers-kids/ | /es/espanol-para-ninos-bilingues/ |
| ES preescolar | "Blog" (menú) | /blog/ | /es/blog/ |
| ES preescolar | "Cómo funciona" / "Precios" (menú) | /es/clases-de-espanol-para-ninos-online/ | la misma URL + `#how-it-works` / `#prices` |
| ES | "Leer más en Google" | https://www.google.com/search?q=diluu+reviews | [TEXTO-LUCIA: Trustpilot o página de reseñas] |

Enlaces nuevos en el cuerpo (anclas exactas):
- EN, en el bloque de precio → /blog/how-much-do-online-spanish-classes-for-kids-cost/ ("how much online Spanish classes for kids cost")
- EN, en el bloque heritage → /blog/spanish-for-kids-who-understand-but-wont-speak-it/
- ES, en el bloque de precio → /es/blog/cuanto-cuestan-clases-de-espanol-online-para-ninos/
- ES, en el bloque "¿Tu hijo ya entiende el español en casa?" → /es/blog/clases-de-espanol-para-ninos-que-entienden-pero-no-lo-hablan/
- ES → ES preescolar con el ancla "clases de español para preescolar"; ES preescolar → ES con "clases de español para niños" (ya existe).

## 2. Title, meta, H1 y schema

| Página | `<title>` | H1 | Meta description |
|---|---|---|---|
| EN | Se mantiene ("Online Spanish Classes for Kids (4–12) · Trial €3 \| Diluu"), salvo [TEXTO-LUCIA: moneda de la prueba en el title] | Se mantiene ("Online Spanish classes for kids") | Añadir el precio "from [TEXTO-LUCIA: £X] a class"; ≤ 155 caracteres |
| ES | Se mantiene ("Clases de español para niños online (4–12) \| Diluu") | Se mantiene | Añadir "desde [TEXTO-LUCIA: X €] la clase"; ≤ 155 |
| ES preescolar | Clases de español para preescolar (4 a 6 años) \| Diluu | Clases de español online para preescolar (la frase actual "su primera aventura en un nuevo idioma" pasa a subtítulo `<p>`) | Clases de español online para niños de 4 a 6 años: 30 minutos de canciones, cuentos y juego con una profe nativa, máximo 4 por grupo. Prueba por 3 €. |

La edad de preescolar (4–6 o 3–5) la confirma Lucia antes de publicar: [TEXTO-LUCIA: edad].
`og:title` y `og:description` iguales a `title` y meta. Un solo H1 por página. Sin saltos de nivel (no H3 sin H2 padre).

Schema (JSON-LD):
- `Course.offers`: quitar `price: 47.80 EUR`, que no corresponde a ninguna tarifa. Usar `AggregateOffer`
  con `lowPrice` y `highPrice` por clase en la moneda principal de la página, tomados de
  https://platform.diluu.com/api/public/class-prices (grupo, `visibility: PUBLIC`). Precio por clase
  a 1 oct 2026: GBP 7,50–10,50 · EUR 9,00–12,50 · USD 10,00–14,00. Añadir un `Offer` para la clase
  de prueba con [TEXTO-LUCIA: precio y moneda de la prueba].
- `Course` en ES preescolar: añadir `url` e `inLanguage: "es"`, y `name` con la edad confirmada.
- `FAQPage`: debe contener exactamente las preguntas y respuestas visibles en la página (mismo
  texto). Se añaden las nuevas de la sección 3.
- `aggregateRating`: solo si Lucia confirma la cifra y la fuente, y las reseñas se muestran en la página.

## 3. Estructura de bloques (EN y ES con el mismo orden; preescolar mantiene el suyo y añade 3.b)

Reordenar los bloques existentes y crear los nuevos con huecos para el texto:

1. Hero: H1, una frase [TEXTO-LUCIA: qué es, en 25 palabras], botón de prueba, reseñas con cifra [TEXTO-LUCIA: nº y fuente].
2. Por edades (ya existe): tres franjas, preescolar, heritage y lectoescritura.
3. Precio (ya existe como widget): **nuevo párrafo estático en el HTML, encima del widget**, que se
   vea sin JavaScript: [TEXTO-LUCIA: "Clases en grupo desde X la clase · Y cada 4 semanas con 1 clase a la semana · sin permanencia"].
   El widget sigue igual. Arreglar que los textos del servidor salgan en el idioma de la página
   ("En grupo", "Individual", "Clases por semana", "Ver precios en" aparecen en español en la página EN
   antes de que cargue el JS).
4. Cómo funciona (ya existe: 3 pasos). Sacar de aquí el H3 "Why does he understand Spanish but won't speak it?" y llevarlo al bloque 6.
5. Metodología (ya existe) + **nuevo "Qué necesitáis en casa"**: [TEXTO-LUCIA: dispositivo, conexión, adulto presente sí/no por edad, duración].
6. Heritage (ya existe) con el quiz.
7. **Nuevo "Cómo veréis el progreso"**: [TEXTO-LUCIA: informes, cada cuánto, qué incluyen] + el bloque "Mucho más que una clase" (ya existe).
8. Profesoras: 3 visibles y enlace "ver todas" a /our-teachers/ o /es/nuestros-profesores/.
9. **Nuevo "Online desde cualquier ciudad"** (EN: "Online from anywhere"): [TEXTO-LUCIA: online frente a una academia cercana, horarios por zona horaria; ciudades: Londres, Nueva York, Dublín, Sídney…].
10. Testimonios (ya existe).
11. FAQ (ya existe) + nuevas: [TEXTO-LUCIA: precio, equipo necesario, progreso, online frente a presencial]. En preescolar: [TEXTO-LUCIA: precio, 30 minutos de pantalla con 4 años, si no quiere hablar, y si tiene 3 años].
12. CTA final (ya existe).

3.b Preescolar: añadir el bloque de precio estático (como el punto 3) y la FAQ "¿Y si tiene 3 años?".

## 4. Imágenes
`alt` descriptivo en las fotos de alumnos (/spanish-for-heritage-speakers-kids/assets/*.jpg) y
`alt=""` en las mascotas decorativas (/trial-sp/assets/*-felices.png). Hoy faltan en 18 (EN), 17 (ES) y 17 (preescolar).

## 5. Criterios de aceptación y cómo comprobarlo

1. Redirecciones (deben devolver un solo 301 al destino y luego 200):
   `for u in es/spanish-classes-for-kids es/spanish-classes-for-kids/ es/spanish-for-kindergartners es/spanish-for-kindergartners/ fr/spanish-classes-for-kids/ fr/spanish-for-kindergartners/; do curl -sIL -o /dev/null -w "%{http_code} %{num_redirects} %{url_effective}\n" https://diluu.com/$u; done`
2. Botones EN: `curl -sL https://diluu.com/spanish-classes-for-kids/ | grep -oE 'href="[^"]*trial-sp/[^"]*"' | sort | uniq -c`
   devuelve solo `trial-sp/?lang=en`. Lo mismo en /spanish-for-kindergartners/, /spanish-classes-for-kids-4-6/ y /.
   Abrir /trial-sp/?lang=en en una ventana privada: la página sale en inglés.
3. Sitemap: `curl -s https://diluu.com/sitemap-pages.xml | grep -cE 'spanish-classes-for-kids/|clases-de-espanol-para-ninos-online/|espanol-para-preescolar/'` ≥ 3, y el sitemap figura en robots.txt.
4. Precio sin JS: `curl -sL <página> | sed 's/<[^>]*>/ /g' | grep -iE '(£|€|\$)[0-9]'` encuentra el precio por clase en las tres páginas.
5. Schema: las tres pasan el Rich Results Test de Google sin errores (`Course`, `FAQPage`, `BreadcrumbList`). Ninguna lleva `47.80`.
   El número de preguntas de `FAQPage` coincide con las visibles.
6. Enlaces: en las dos páginas ES no queda ningún `href` a `/blog/` (inglés) ni a `/spanish-for-heritage-speakers-kids/`:
   `curl -sL <url> | grep -oE 'href="https://diluu.com/(blog/|spanish-for-heritage)[^"]*"'` sin resultados.
7. Un `<h1>` por página; `title` ≤ 60 caracteres y meta ≤ 155; canonical a sí misma; hreflang en/es/fr/x-default recíprocos (sin cambios respecto a hoy).
8. Ningún hueco [TEXTO-LUCIA] publicado: `grep -c "TEXTO-LUCIA"` = 0 en el HTML publicado.
9. Nada roto en /trial-sp/ ni en el widget de precios (se ve en EN y ES, con moneda y CTA).
10. Deja un `PAGINAS-CLASES-VERIFICACION.md` con la salida de cada comprobación.
```

---

## 5. Medición

Se mide desde el día de publicación (objetivo: ≤ 7 nov, fecha de las 3 páginas en el plan SEO). La parte 0 del encargo
(redirecciones, sitemap y `?lang=en`) puede salir antes y conviene: no depende del texto.
Ojo con las semanas 7–9: las clases se pausan del 22 dic al 5 ene, y la conversión de esas semanas no es comparable.

**Línea base (13 oct 2026)**

| Métrica | Fuente | EN /spanish-classes-for-kids/ | ES /es/clases-de-espanol-para-ninos-online/ | ES /es/espanol-para-preescolar/ |
| --- | --- | --- | --- | --- |
| Impresiones sin marca/mes (sep 2026) | Search Console, consultas sin diluu, hey spanish, login, student ni map | 39 (pos. 28) | ≈ 3 | ≈ 1 |
| Clics sin marca/mes (sep) | ídem | 1 | 0 | 0 |
| Impresiones de la página/mes (sep, con marca) | Search Console | 2.324 | 148 | 49 |
| URL que sale para la búsqueda principal (últimos 3 m) | Search Console, consulta + página | "online spanish classes for kids" → post best-online-spanish-courses-for-kids-2 (pos. 47) | "clases de español para niños" → post how-to-teach… (pos. 37) | "español para preescolar" → esta (pos. 5, 1 imp.) |
| Sesiones orgánicas/mes (sep) | GA4 | 51 | 3 | 0 |
| Eventos clave orgánicos/mes (sep) | GA4 | 14 | 0 | 0 |
| open_booking_form / sesión orgánica (jul–oct) | GA4 | 3,9 % (10/258) | n. s. (8 sesiones) | — |

Referencia interna: la página EN de francés hace 15,7 % de open_booking_form por sesión orgánica (77/489) en el mismo periodo.

**Qué mirar y qué esperar** (propuesta; las cifras objetivo están pendientes de Lucia)

| Cuándo | Search Console | GA4 | Señal de que va bien | Si no |
| --- | --- | --- | --- | --- |
| 2 semanas tras el `?lang=en` | — | open_booking_form / sesión en la página EN, todos los canales y orgánico | Sube claramente sobre el 3,9 % orgánico (con 2 semanas habrá ~30 sesiones orgánicas: mirar también social y directo, 300+) | Si no se mueve, el idioma no era la causa: revisar el formulario de /trial-sp/ |
| 4 semanas (≈ 5 dic) | Las URLs antiguas dejan de recibir impresiones y las nuevas las heredan. Páginas indexadas (Lucia, con Inspección de URLs) | Sesiones orgánicas por página | ES ≥ 100 impresiones sin marca al mes; preescolar ≥ 100; EN ≥ 80 sin marca | Revisar la cobertura en Search Console y que el 301 sea único |
| 8 semanas (≈ 2 ene) | Informe consulta + página: ¿qué URL sale para las 6 genéricas EN y las 4 ES? | Eventos clave orgánicos por página (pausa de Navidad: comparar con cuidado) | La página de clases sustituye al post en ≥ 3 de las 6 EN y ≥ 2 de las 4 ES | Reforzar los enlaces desde los posts; valorar desoptimizar el título del post que compite |
| 12 semanas (≈ 30 ene) | Impresiones, clics y posición sin marca por página | Sesiones y eventos clave orgánicos por página; pruebas (purchase) | EN ≥ 300 impresiones sin marca al mes y ≥ 2 genéricas en el top 20; ES ≥ 200; preescolar ≥ 150; ≥ 10 clics sin marca al mes entre las tres | Pasar el canal a ARREGLAR con un plan de enlaces externos (Bárbara) |

Las consultas de la rutina del lunes (Search Console vía Supermetrics) deben filtrar por página con
`pagepath ==` y no con regex: un filtro regex de páginas devolvió un subconjunto recortado de
consultas (sección 6).

---

## 6. Fuentes

- **HTML servido** (curl, 13 oct 2026 ~10:10 Bali): /spanish-classes-for-kids/, /es/clases-de-espanol-para-ninos-online/,
  /es/espanol-para-preescolar/, /spanish-for-kindergartners/, /trial-sp/ y `app.js?v=72`; redirecciones de las URLs antiguas;
  robots.txt, sitemap_index.xml (Yoast) y llms.txt; posts del blog que canibalizan. Las páginas se sirven completas desde
  el servidor (no hay renderizado en cliente), salvo el bloque de precios.
- **API de precios**: platform.diluu.com/api/public/class-prices, `updatedAt` 2026-10-01.
- **Search Console** (Supermetrics, ds GW, sc-domain:diluu.com, STANDARD): por página y mes del 1 oct 2025 al 12 oct 2026;
  consultas por página de 12 meses (13 oct 2025 – 12 oct 2026) y de 3 meses (13 jul – 12 oct 2026); búsquedas objetivo
  en todo el sitio, 12 y 3 meses. Search Console va 2–3 días por detrás: octubre está incompleto. Las consultas
  anónimas no se atribuyen: en la página EN, de 1.027 clics solo ~683 tienen consulta (99 % de marca).
- **GA4** (Supermetrics, ds GAWA, propiedad 425989233): página de destino × canal, mes y nombre de evento,
  1 jul – 12 oct 2026. Eventos clave = `conversions` (open_booking_form, begin_checkout, purchase).
- **Competencia** (WebSearch, resultados de EEUU, 13 oct 2026):
  "spanish online classes for kids" → [Outschool, artículo comparativo](https://outschool.com/articles/best-online-spanish-classes-for-kids)
  (~2.000 palabras, autor y fecha jun 2026, 5 plataformas, edades 3–18, grupos ≤ 5, sin FAQ),
  [Outschool blog](https://outschool.com/blog/onlinespanishclasses),
  [Homeschool Spanish Academy, 7 clases con prueba gratis](https://www.spanish.academy/blog/7-online-spanish-classes-for-kids-offering-free-trials/)
  (2.247 palabras, precios de 7 proveedores, p. ej. Kids' Club Spanish 18 $/clase),
  [SpanishVIP](https://spanishvip.com/spanish-for-kids/) (~2.500 palabras, 3–18 años, prueba gratis sin tarjeta,
  "600+" reseñas de cinco estrellas y Trustpilot, FAQ de 6 preguntas: edad, cómo mantienen la atención, cualificación de profesores, progreso,
  grupo o individual, equipo; sin precios), CourseHorse, Udemy.
  "clases de español para niños" y "… de 3 a 5 años" → solo [Berlitz](https://www.berlitz.com/es-us/idiomas/espanol/clases-online-ninos),
  con una página por país (es-us, es-mx, es-co, es-cl…): grupo e individual, prueba, FAQ y testimonios; online desde 9 años
  (4–7 solo presencial). Qué cubren y nosotros no: precio visible (HSA), qué equipo hace falta, cómo se mide el progreso,
  cualificación de profesores explicada, cifra de reseñas con fuente, comparativas firmadas y fechadas, y una longitud de
  2.000–2.500 palabras frente a nuestras ~1.200–1.500 (contando menú y pie). Nuestro hueco a favor: clases en directo
  online para 4–6 años, que Berlitz no ofrece online.

**Datos que no he podido obtener**
- Volumen real de búsqueda: no hay planificador de palabras clave. Las impresiones en posiciones 40–60 subestiman mucho la demanda.
- Core Web Vitals y LCP (PageSpeed o CrUX): no medidos. Solo el tiempo de respuesta del servidor con curl.
- Si las URLs nuevas están indexadas y qué canonical eligió Google (Inspección de URLs): lo tiene que mirar Lucia en Search Console.
- Resultados de Google desde Reino Unido, Irlanda o Australia: WebSearch solo da resultados de EEUU.
- Enlaces externos que apuntan a las URLs antiguas: no hay herramienta de backlinks.
- Por qué los eventos clave de estas páginas son 0 en julio y agosto: parece que el marcado empezó en septiembre; hay que confirmarlo con quien lo montó.
- El filtro de Supermetrics por regex de página devolvió un subconjunto recortado de consultas. Repetí cada página con `pagepath ==` y las cifras de este brief salen de esas consultas.

**Fuera de este encargo, pero visto**
- Posts duplicados con "-2" (/blog/best-online-spanish-courses-for-kids-2/, /blog/best-spanish-learning-app-for-kids-2/):
  declaran canonical a la versión sin "-2", pero Search Console atribuye las impresiones al "-2". Revisar en el blog (301 del -2 al original).
- /blog/online-language-classes-vs-apps-for-kids/ (EN) hace 301 a la versión ES: falta el post en inglés, o la redirección está mal.
- La home EN también enlaza 7 veces a /trial-sp/ sin `?lang=en` (incluido en el encargo, 0.2).
- "diluu login" (1.078 imp.) y "diluu reviews" (558, pos. 7,2) aterrizan en la página de clases EN, no en la home ni en /reviews/.


## Anexo (13 oct): comprobaciones del blog
- Las URLs "-2" (best-spanish-learning-app-for-kids-2, spanish-books-for-kids-2, how-to-teach-your-child-spanish-at-home-free-2,
  how-teach-kids-french-at-home-2) ya redirigen con 301 a su original (comprobado con curl el 13 oct). Las impresiones que
  Search Console les atribuye son de antes de la redirección. No hay que hacer nada.
- El blog es WordPress (wp-content). Los índices /blog, /es/blog y /fr/blog enlazan 123 posts distintos y el post-sitemap
  de Yoast lista 47. Está en el encargo (0.4) para que el developer compruebe por qué faltan.
