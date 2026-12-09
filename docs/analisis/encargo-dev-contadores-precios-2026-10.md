<!-- Encargo para el proyecto de developer. Origen: apuesta de visibilidad en asistentes de IA (26 oct 2026),
     docs/analisis/brief-comparativa-frances-2026-10.md. Comprobado con curl el 26 oct 2026. -->
# Encargo: contadores y precios legibles sin JavaScript (páginas de clases)

Objetivo: que quien lea el HTML sin ejecutar JavaScript (buscadores y asistentes de IA como ChatGPT)
vea las mismas cifras y precios que ve una familia en el navegador. Hoy, en el HTML servido:

- Los cuatro contadores dicen **0**: `<div class="num" data-count="56">0</div>`. El número real solo
  aparece cuando corre `countUp()` al hacer scroll.
- Las tarjetas de precios son esqueletos vacíos (`dlp-card--skeleton`): los precios los pinta el
  script de `#diluu-pricing` después de llamar a la API.
- Los textos del bloque de precios están en español en las páginas EN y FR («En grupo», «Clases por
  semana», «Cuenta todas las clases de la familia…», «Ver precios en», `aria-label="Tipo de clase"`):
  el script los traduce al cargar.

En el navegador todo se ve bien: no hay que cambiar nada de lo que ve la familia. Son páginas HTML
estáticas (LiteSpeed, Hostinger); si en tu repo se generan con plantillas, aplícalo en la fuente.

## 1. Contadores: el número real en el HTML

Páginas con contadores (busca `data-count=` en el repo; hay más que estas): /, /es/, /fr/,
/french-classes-for-kids/ y sus tres páginas por edad, /fr/cours-de-francais-pour-enfants-en-ligne/,
/spanish-classes-for-kids/, /es/clases-de-espanol-para-ninos-online/,
/fr/cours-despagnol-pour-enfants-en-ligne/, /spanish-for-heritage-speakers-kids/,
/es/espanol-para-preescolar/ y /spanish-for-kindergartners/.

1. Escribe dentro de cada `.num[data-count]` el valor final con el mismo formato con el que termina
   la animación (`toLocaleString("en-US")` + sufijo):

   ```html
   <div class="num" data-count="56">56</div>
   <div class="num" data-count="150000" data-format="thousands">150,000</div>
   <div class="num" data-count="2954" data-format="thousands">2,954</div>
   <div class="num" data-count="300" data-suffix="+">300+</div>
   ```

2. En el script, justo antes de `document.querySelectorAll(".num[data-count]").forEach(el=>io.observe(el))`,
   pon cada contador a 0 para que la animación siga empezando desde cero. Si el usuario tiene
   `prefers-reduced-motion: reduce`, no lo pongas a 0 ni lo observes: se queda el valor final.

   ```js
   const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   document.querySelectorAll(".num[data-count]").forEach(el => {
     if (reduce) return;
     el.textContent = "0" + (el.dataset.suffix || "");
     io.observe(el);
   });
   ```

3. No cambies los valores de `data-count`: son los mismos que hoy.

## 2. Precios: un resumen en texto dentro del HTML

Páginas con el bloque `#diluu-pricing` (busca `id="diluu-pricing"`): /, /es/, /fr/,
/french-classes-for-kids/, /fr/cours-de-francais-pour-enfants-en-ligne/, /spanish-classes-for-kids/,
/es/clases-de-espanol-para-ninos-online/ y /fr/cours-despagnol-pour-enfants-en-ligne/.

1. **Textos fijos del bloque en el idioma de la página.** Escribe en el HTML los mismos textos que
   pone el script desde `T.en` / `T.fr` / `T.es` (botones de grupo e individual, «clases por semana»,
   la pista, la etiqueta de divisa y el `aria-label`). El script los puede seguir sobrescribiendo.

2. **Una línea de resumen de precios, visible y en texto**, debajo de las tarjetas (encima de
   `.dlp-foot`), con clase `dlp-static`. El script no la toca ni la oculta: la ven la familia y los
   lectores sin JavaScript. Cifras de la API pública (platform.diluu.com/api/public/class-prices,
   `updatedAt` 2026-10-16):

   - EN: «Group classes from £10.50 / €12.50 / $14 per class with one class a week, billed every
     4 weeks (£42 / €50 / $56). Quarterly and annual plans cost less per class, and so do more classes
     a week: from £7.50 / €9 / $10 per class on the annual plan with three classes a week. Private classes from £18.75 / €22.25 / $25 per class. Trial class: €3 or $4. No
     commitment: cancel the renewal whenever you like.»
   - FR: «Cours en groupe à partir de 10,50 £ / 12,50 € / 14 $ le cours, avec un cours par semaine,
     facturé toutes les 4 semaines (42 £ / 50 € / 56 $). Les formules trimestrielle et annuelle
     reviennent moins cher par cours, comme plusieurs cours par semaine : à partir de 7,50 £ / 9 € / 10 $
     le cours avec la formule annuelle et trois cours par semaine. Cours individuels à partir
     de 18,75 £ / 22,25 € / 25 $ le cours. Cours d'essai : 3 € ou 4 $. Sans engagement : vous pouvez
     annuler le renouvellement quand vous voulez.»
   - ES: «Clases en grupo desde 10,50 £ / 12,50 € / 14 $ por clase con una clase a la semana, cobradas
     cada 4 semanas (42 £ / 50 € / 56 $). Los planes trimestral y anual salen más baratos por clase,
     y también tener más clases a la semana: desde 7,50 £ / 9 € / 10 $ por clase con el plan anual y tres
     clases a la semana. Clases individuales desde 18,75 £ / 22,25 € / 25 $ por clase.
     Clase de prueba: 3 € o 4 $. Sin permanencia: cancelas la renovación cuando quieras.»

   El primer «desde» = plan de 4 semanas con 1 clase a la semana (`referenceRow()` del script); el
   segundo = plan anual con 3 clases a la semana (el precio por clase más bajo de la tarifa en grupo). Las libras no se
   mueven; euros y dólares se recalculan cada 15 días con el tipo de cambio: actualiza esta línea
   cuando actualices `SNAPSHOT`.

3. **Actualiza `SNAPSHOT`** (el respaldo del script) con la respuesta actual de la API: hoy es la
   tarifa del 16 de agosto y la API es del 16 de octubre.

4. Opcional, si es sencillo: en vez de las tarjetas esqueleto, pinta en el HTML las tres tarjetas en
   libras con 2 clases a la semana, que es la opción por defecto del widget (mensual £9 la clase, £72;
   trimestral £8,25, £198; anual £7,75, £806). El script las sustituye al cargar.

## 3. Schema del curso: «desde 10 $ por clase» (decidido por Lucia el 26 oct)

Hoy el `Offer` del JSON-LD `Course` lleva precios que no son ninguna tarifa publicada, y distintos
según la página (curl, 26 oct):

| Páginas | Hoy |
| --- | --- |
| /french-classes-for-kids/, /french-classes-for-kids-7-9/, /french-classes-for-kids-10-12/, /fr/cours-de-francais-pour-enfants-en-ligne/ | `"price": "11", "priceCurrency": "EUR"` |
| /french-classes-for-kids-4-6/ | `"price": "44", "priceCurrency": "EUR"` |
| /spanish-classes-for-kids/, /es/clases-de-espanol-para-ninos-online/, /fr/cours-despagnol-pour-enfants-en-ligne/, /spanish-for-heritage-speakers-kids/, /es/espanol-para-preescolar/, /spanish-for-kindergartners/ | `"price": "47.80", "priceCurrency": "EUR"` |

Busca `"@type": "Offer"` en el repo por si hay más páginas. En todas, deja el `Offer` así (misma
`url` y `availability` que ya tiene cada página):

```json
"offers": {
  "@type": "Offer",
  "category": "Paid",
  "price": "10",
  "priceCurrency": "USD",
  "description": "From $10 per class: group classes, annual plan with three classes a week.",
  "url": "https://diluu.com/french-classes-for-kids/",
  "availability": "https://schema.org/InStock"
}
```

`description` en el idioma de la página: FR «À partir de 10 $ le cours : cours en groupe, formule
annuelle avec trois cours par semaine.»; ES «Desde 10 $ por clase: clases en grupo, plan anual con tres
clases a la semana.». 10 $ es el precio por clase del plan anual con 3 clases a la semana en grupo
(API, 16 oct). Ese mismo «desde» aparece en la línea visible del punto 2, porque Google pide que el
precio del schema esté en la página. No pongas 10 en otra divisa.

## 4. Criterios de aceptación

Con `curl -s <URL>` (sin navegador):

- `curl -s https://diluu.com/french-classes-for-kids/ | grep 'data-count='` → ningún `>0<`;
  se ven 56, 150,000, 2,954 y 300+. Lo mismo en todas las páginas del punto 1.
- `curl -s https://diluu.com/french-classes-for-kids/ | grep 'dlp-static'` → la línea en inglés con
  £10.50. En /fr/cours-de-francais-pour-enfants-en-ligne/, en francés; en /es/…, en español.
- `curl -s https://diluu.com/fr/cours-de-francais-pour-enfants-en-ligne/ | grep -c 'Clases por semana'` → 0.
- `curl -s https://diluu.com/french-classes-for-kids-4-6/ | grep -o '"price": *"[^"]*", *"priceCurrency": *"[A-Z]*"'`
  → `"price": "10", "priceCurrency": "USD"`. Lo mismo en todas las páginas de la tabla del punto 3, y
  ninguna con 11, 44 ni 47.80. El JSON-LD pasa la prueba de resultados enriquecidos de Google sin errores.
- En el navegador: los contadores siguen animándose desde 0 al hacer scroll, las tarjetas de precios
  se ven como hoy y la divisa se sigue eligiendo por IP. Con «reducir movimiento» activado, los
  contadores salen ya con su valor.
- PageSpeed (móvil) de /french-classes-for-kids/ no empeora.

## 5. Lectoescritura: solo clases individuales (añadido el 26 oct, decisión de Lucia)

La lectoescritura solo se vende en clases individuales; el plan más barato sale a 15,75 € la clase (individual,
plan anual, 3 clases a la semana: 13,25 £ / 15,75 € / 17,75 $ según la API del 16 oct). Hoy, en producción (curl):

| Página | Widget hoy | Schema hoy |
|---|---|---|
| /spanish-literacy-for-kids/, /es/lectoescritura-en-espanol-para-ninos/, /fr/lire-et-ecrire-en-espagnol-pour-enfants/ | `data-default-visibility="PUBLIC"` (enseña precios de **grupo**) y botón grupo/individual visible | 15 EUR |
| /french-literacy-for-kids/, /es/lectoescritura-en-frances-para-ninos/, /fr/lire-et-ecrire-en-francais-pour-enfants/ | `PRIVATE`, 3 clases/semana, pero el botón para pasar a grupo sigue visible | 15.25 EUR |

En las 6 páginas:
1. Widget: `data-default-visibility="PRIVATE"`, `data-default-weekly="3"`, `data-recommended-weekly="3"` y
   `data-show-visibility="false"` (que no se pueda cambiar a grupo). Si el script no respeta `false`, que oculte el
   selector cuando la página es de lectoescritura.
2. Línea `dlp-static`: sin precios de grupo. Texto:
   - EN: «Literacy classes are one-to-one. From £13.25 / €15.75 / $17.75 per class on the annual plan with three
     classes a week; plans of 4 weeks and 12 weeks are also available. Trial class: €3 or $4. No commitment: cancel the
     renewal whenever you like.»
   - ES: «Las clases de lectoescritura son individuales. Desde 13,25 £ / 15,75 € / 17,75 $ por clase con el plan anual
     y tres clases a la semana; también hay planes de 4 y de 12 semanas. Clase de prueba: 3 € o 4 $. Sin permanencia:
     cancelas la renovación cuando quieras.»
   - FR: «Les cours de lecture et d'écriture sont individuels. À partir de 13,25 £ / 15,75 € / 17,75 $ le cours avec
     la formule annuelle et trois cours par semaine ; il existe aussi des formules de 4 et de 12 semaines. Cours
     d'essai : 3 € ou 4 $. Sans engagement : vous pouvez annuler le renouvellement quand vous voulez.»
3. Schema: `"price": "15.75", "priceCurrency": "EUR"`, con `description` en el idioma de la página («From €15.75 per
   class: one-to-one classes, annual plan with three classes a week» / «Desde 15,75 € por clase: clases individuales,
   plan anual con tres clases a la semana» / «À partir de 15,75 € le cours : cours individuels, formule annuelle avec
   trois cours par semaine»).
4. Revisa el botón de prueba de /es/lectoescritura-en-frances-para-ninos/: hoy va a /trial-fr/?lang=en, en inglés en
   una página en español. Que lleve a la prueba de francés en español (comprueba qué parámetro usa /trial-fr/).

Comprobación: en las 6, `curl -s <URL> | grep -o '"price": *"[^"]*"'` → `"price": "15.75"`; la línea `dlp-static`
no contiene «grupo», «group» ni «groupe»; en el navegador el widget abre en individual sin selector de grupo.
