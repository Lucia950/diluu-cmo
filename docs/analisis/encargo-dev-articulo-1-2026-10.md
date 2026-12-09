<!-- Encargo para el proyecto de developer (repo del blog ~/workspaces/diluu-blog). Fuente: revisión del artículo 1 del 17 oct 2026 y docs/analisis/brief-articulo-1-2026-10.md. -->
# Encargo: completar el artículo 1 del blog y blindar la publicación

Trabajas en el repo del blog de diluu.com (`~/workspaces/diluu-blog`). Sigue su CLAUDE.md
(publicar = push a master; scripts obligatorios; no tocar slugs ni carpetas). Enséñame los cambios y
el recuento de palabras antes de publicar. No publiques sin mi OK.

## 0. Antes de empezar: el repo local está desincronizado

La copia local tiene un commit sin subir (`19117c5`, zoom de la imagen de los mapas) y va dos commits
por detrás de origin (los dos de Bárbara del 15 y 16 oct). `git pull --ff-only` va a fallar.
Haz `git pull --rebase`. Si hay conflictos, para y enséñamelos. Si no los hay, el commit del mapa se
sube con el push final. Comprueba después que las tres páginas del artículo son las de Bárbara
(title "Cómo enseñar español a niños en casa, por edades - Diluu").

## 1. Completar el artículo 1 en sus tres versiones

Las URLs y los slugs NO cambian:
- ES: `es/blog/how-to-teach-your-child-spanish-at-home-free/index.html`
- EN: `blog/how-to-teach-your-child-spanish-at-home-free/index.html`
- FR: `fr/blog/enseigner-le-francais-a-la-maison-gratuitement/index.html` (habla de enseñar español; se
  queda en francés porque tiene tráfico real: 2.243 impresiones y 30 clics en 12 meses)

Hoy cada versión tiene unas 1.340 palabras y 4 H2. El brief pedía 2.000–2.500 palabras por idioma y
estas secciones. Lo publicado se queda: introducción, "lo que de verdad funciona", "en qué punto está tu
hijo", actividades por edad y cierre. Añade estos H2, en este orden, entre las actividades por edad y
el cierre:

1. **Aprender español desde casa: una semana realista para padres que trabajan.** Empieza con una
   respuesta directa de 40–60 palabras a "¿cuánto tiempo hace falta?". Después, una tabla de lunes a
   domingo con 10–15 minutos en momentos que ya existen (desayuno, coche, baño, cuento), una
   videollamada con la familia con una misión concreta, una actividad larga el sábado y un plan en
   español el domingo. Preséntala como propuesta de Diluu, no como dato de un estudio. El post ya tiene
   estilos de tabla (`table.rg` dentro de `.rg-wrap`).
2. **Si tú no hablas español (o lo hablas poco).** Respuesta directa y 4 ideas: aprender a la vez que
   tu hijo, buscar otros hablantes (familia, amigos, clases), leer en voz alta con audio y no fingir un
   nivel que no tienes. En EN, más largo (unas 300 palabras): es el caso más común en inglés.
   Enlace: ES `/es/blog/how-to-teach-your-kid-a-language-you-dont-know/` · EN
   `/blog/how-to-teach-your-kid-a-language-you-dont-know/`.
3. **Si tu hijo entiende español pero contesta en inglés.** Máximo 200 palabras: el dato de De Houwer
   que ya está en el post, 3 cosas que se pueden hacer hoy y el enlace a ES
   `/es/blog/clases-de-espanol-para-ninos-que-entienden-pero-no-lo-hablan/` · EN
   `/blog/spanish-for-kids-who-understand-but-wont-speak-it/` (y `/spanish-for-heritage-speakers-kids/`)
   · FR `/fr/blog/cours-espagnol-enfants-comprennent-mais-ne-parlent-pas/`. No lo desarrolles más: es
   el tema del artículo 3.
4. **Recursos gratis que ayudan (y lo que no hacen).** Corto:
   - libros (ES `/es/blog/spanish-books-for-kids/` · EN `/blog/spanish-books-for-kids/`);
   - apps, en dos líneas (ES `/es/blog/best-spanish-learning-app-for-kids/` · EN
     `/blog/best-spanish-learning-app-for-kids/`);
   - el canal de YouTube de Diluu español;
   - solo en ES, ALCE bien descrito: clases gratuitas para hijos de residentes españoles de 7 a 17
     años en Reino Unido e Irlanda (https://www.educacionfpydeportes.gob.es/reinounido/alce/portada.html).

   Cierra con una frase con el dato del Center for Applied Linguistics (ya citado en el post): las
   pantallas acompañan, no enseñan solas.
5. **Errores que hacen que el niño deje de hablar español:** corregir cada error, traducirlo todo,
   convertir el español en deberes o reservarlo para regañar, dejarlo todo a las pantallas y pasarse al
   inglés en cuanto contesta en inglés. Enlace ES `/es/blog/my-child-doesnt-want-to-speak-spanish/`.
6. **En el cierre ("No tienes que hacerlo tú solo"),** antes de los datos de Diluu, tres señales de que
   conviene buscar ayuda fuera: no tiene con quién hablarlo, contesta siempre en inglés y quieres que lea
   y escriba. El enlace a la página de clases, con texto descriptivo:
   - ES "clases de español online para niños de 4 a 12 años con profesoras nativas" →
     `/es/clases-de-espanol-para-ninos-online/`;
   - EN "live online Spanish classes for kids aged 4–12 with native teachers" → `/spanish-classes-for-kids/`;
   - FR → `/fr/cours-despagnol-pour-enfants-en-ligne/`.
7. **Preguntas frecuentes,** al final: 5 preguntas con respuestas de 40–60 palabras, y su `FAQPage`
   en el JSON-LD con el mismo texto.
   - ES: ¿Cuál es la mejor forma de enseñar español a un niño en casa? · ¿Puedo enseñar español a mis
     hijos si yo no lo hablo? · ¿Qué juegos puedo hacer para que mi hijo aprenda español? · Mi hijo
     entiende español pero me contesta en inglés, ¿qué hago? · ¿Cuánto tiempo al día hace falta?
   - EN: What is the best way to teach Spanish to kids? · What age should I start teaching my child
     Spanish? (desde los 4 años un niño aguanta una clase de 30 minutos por pantalla) · Can I teach my
     child Spanish if I don't speak it? · How long does it take a 7-year-old to learn Spanish? (sin
     inventar plazos: depende de las horas de español real a la semana y de si tiene con quién hablarlo)
     · What is the best app to teach kids Spanish? (dos líneas y enlace al post de apps).
   - FR: las mismas que en ES, adaptadas a familias francófonas que quieren que sus hijos aprendan español.

**FR:** lo mismo, adaptado. Enlaces internos solo a posts de `/fr/blog/` que existan, estén en francés
y hablen de español (búscalos, comprueba que responden 200 y dime cuáles usas; si no hay, sin enlace).
Sin ALCE.

**Reglas:**
- Tú o ustedes, nunca vosotros. Frases cortas.
- No inventes datos ni testimonios: lo que falte, entre corchetes, y me lo enseñas.
- Solo enlaces a URLs que respondan 200 (compruébalas con curl).
- Actualiza `dateModified` en el JSON-LD y el tiempo de lectura visible.
- No toques hreflang, canonical ni slugs.
- Ejecuta los scripts obligatorios del CLAUDE.md.

**Comprobación final (enséñamela):**
- palabras del cuerpo del artículo por versión (objetivo: 2.000–2.500);
- lista de H2 por versión (deben ser 10);
- enlaces internos por versión, con su código HTTP;
- que el JSON-LD es válido (FAQPage incluido);
- `git diff --stat` solo con estos tres `index.html`.

## 2. Que no vuelva a pasar: regla de publicación en el CLAUDE.md del blog

Añade esta sección al CLAUDE.md del repo, antes de "Publicar", y publícala en el mismo push:

```markdown
## Posts del plan de SEO: revisión antes de publicar

Si el post forma parte del plan de SEO (lo dice la persona, o viene de un brief o de la herramienta
"SEO Diluu"), antes de pedir el OK para publicar:

1. Cuenta las palabras del cuerpo de cada versión y lista sus H2. Si la persona te pasó un brief,
   compáralo: dile qué secciones del brief faltan y si la longitud queda por debajo del mínimo.
2. Pregúntale si ha pasado el texto por "Revisar con Claude" en la herramienta SEO Diluu y si ha dicho
   «listo». Si no lo ha hecho, o faltan secciones del brief, no publiques: dale el texto completo en
   Markdown (título SEO, meta descripción, URL, enlaces y alt de las imágenes) para que lo pegue en
   la herramienta, y espera.
3. Publica solo cuando confirme que la revisión dice «listo» (o que Lucia ha dado el OK).
```

## 3. Publicar

Con mi OK, publica todo en un push (los tres posts, el CLAUDE.md y el commit pendiente del mapa).
Después comprueba con curl que las tres URLs responden 200 y que el title y el número de H2 son los
nuevos. Dime cuándo está en directo: Bárbara pasa el artículo por la revisión el martes 20 (su bloque,
20:00 de Chile = miércoles 21, 07:00 de Bali) y pide la indexación.

## 4. Segunda tanda (revisión del 18 oct)

El artículo está bien publicado: 10 H2, unas 2.500 palabras por versión, 5 preguntas frecuentes en el texto
y en el JSON-LD, y todos los enlaces internos responden 200.

1. **Regla en el CLAUDE.md del blog.** Hecho: subida por Claude el 18 oct (commit `28fab31`, solo CLAUDE.md).
2. **Botones de prueba según el tema del post** (decisión de Lucia, 18 oct). Cada post tiene dos botones: el
   azul de la cabecera (`a.btn.btn-blue`) y el del texto (`a.dl-btn`). Además, un script abre la reserva en
   una ventana emergente (`data-src=".../trial-xx/?book=1&embed=1&lang=xx"` y
   `querySelectorAll('a[href^="https://diluu.com/trial-xx/"]')`).
   - **Posts sobre francés** (9): la cabecera va hoy a trial-sp; tiene que ir a `https://diluu.com/trial-fr/`.
     En `fr/blog`, la ventana emergente va con `lang=fr` (hoy `lang=en`).
     - `blog/`: french-childrens-books, how-teach-kids-french-at-home, what-do-french-people-eat.
     - `es/blog/`: french-childrens-books, how-teach-kids-french-at-home, what-do-french-people-eat. Hoy la
       ventana emergente va con `lang=es`, pero trial-fr solo tiene EN y FR: comprueba qué enseña y, si no
       funciona, usa `lang=en`.
     - `fr/blog/`: cuisine-francaise-plats-typiques, enseigner-le-francais-aux-enfants-a-la-maison,
       livres-francais-pour-enfants.
   - **Posts genéricos** (30): los dos botones van a la home de su idioma (`https://diluu.com/`,
     `https://diluu.com/es/`, `https://diluu.com/fr/`), con el texto «See our classes», «Ver las clases» o
     «Voir nos cours». Revisa el párrafo del CTA del texto: hoy habla de clases de español y tiene que hablar
     de las clases en general.
     - `blog/` y `es/blog/` (mismos slugs): are-language-learning-apps-safe-for-kids,
       benefits-learning-second-language-kids, gamification-in-language-learning,
       how-to-teach-your-kid-a-language-you-dont-know, impact-early-language-learning-for-kids,
       music-learn-language-benefits, pros-and-cons-of-homeschooling, several-languages-at-home,
       should-i-speak-english-to-my-kids-if-im-not-fluent, spanish-vs-french-for-kids.
     - `fr/blog/`: applications-langues-sont-elles-sures-pour-enfants, avantages-deuxieme-langue-enfants,
       avantages-et-inconvenients-ecole-a-la-maison, enseigner-une-langue-que-vous-ne-parlez-pas,
       francais-vs-espagnol-pour-enfants, gamification-apprentissage-langues,
       impact-apprentissage-precoce-langues-enfants, musique-pour-apprendre-une-langue,
       parler-anglais-enfants-si-pas-natif, plusieurs-langues-a-la-maison.
   - **Posts sobre español:** se quedan como están (trial-sp). Incluye los de chistes, «Sana sana», Am stram
     gram, blagues y chanteuses, que hablan de español aunque el slug no lo diga.
   - Cambia también los generadores para que los posts nuevos sigan la regla: en `scripts/gen-blog-tanda2.py`,
     `TRIAL["neutro"]` va hoy a /trial-sp/. Comprueba además que `apply-ui-15sep.py` no devuelve la cabecera
     a trial-sp. Enséñame cuántos archivos y enlaces cambian, y comprueba con curl un post de cada tipo.
   - Prioridad baja: según GA4 (1 jul–17 oct), los 30 posts genéricos sumaron unas 40 sesiones de entrada y
     1 evento clave, y los 9 de francés, unas 40. Hazlo después del encargo de las páginas de clases.
3. **Cambios sin subir en la copia local:** `blog/index.html` (+90 líneas: tarjetas de 10 posts EN),
   `scripts/gen-blog-index.py` (vacía EXCLUDE_EN_SLUGS, con un comentario del 13 oct sobre gen-blog-tanda4.py)
   y carpetas nuevas sin seguimiento en `blog/` (benefits-group-language-learning-for-children,
   best-languages-to-teach-kids-based-on-their-age…). No son de este encargo. Averigua de dónde vienen
   (¿sesión de Daniel?) y pregúntame antes de subirlos o descartarlos. Que no se cuelen en los commits de
   los puntos 1 y 2.

Corrección: en la primera versión de esta sección decía que los posts en inglés llevan a la prueba en
español. No es así: el script intercepta el clic y abre la reserva con `lang=en`. No hace falta añadir
`?lang=en` a los enlaces.
