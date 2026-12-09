# Encargo al developer: ajustes pequeños del artículo 1 (22 oct 2026)

Repo: `diluu-team/diluu-blog` (rama `master`). Los números de línea son los del commit `4f19f4c` (21 oct). Si han
cambiado, busca el texto exacto.

Post: «Cómo enseñar español a niños en casa», en tres versiones:
- ES: `es/blog/how-to-teach-your-child-spanish-at-home-free/index.html` → https://diluu.com/es/blog/how-to-teach-your-child-spanish-at-home-free/
- EN: `blog/how-to-teach-your-child-spanish-at-home-free/index.html` → https://diluu.com/blog/how-to-teach-your-child-spanish-at-home-free/
- FR: `fr/blog/enseigner-le-francais-a-la-maison-gratuitement/index.html` → https://diluu.com/fr/blog/enseigner-le-francais-a-la-maison-gratuitement/
  (la URL dice «français», pero es la versión francesa de este post sobre el español: no la cambies).

Por qué: la regla del blog es una sola mención a Diluu por post (el bloque final «No tienes que hacerlo tú solo», con la
prueba de 3 €). Sobran dos frases que venden «lo que proponemos en Diluu», y en ES sobra un enlace externo: se dejan solo
las fuentes con autoridad (Cambridge/De Houwer y el CAL).

No cambies URLs, títulos, H2 ni el resto del texto. No hace falta tocar la fecha de actualización.

## 1. Frase «Esta es la semana que proponemos en Diluu» (sección de la semana realista)

| Versión | Línea | Ahora | Cambiar por |
| --- | --- | --- | --- |
| ES | 666 | `<p>Esta es la semana que proponemos en Diluu. No sale de un estudio: es una forma de repartir el español en una semana de trabajo y colegio.</p>` | `<p>Esta semana no sale de un estudio: es una forma de repartir el español en una semana de trabajo y colegio.</p>` |
| EN | 662 | `<p>This is the week we suggest at Diluu. It doesn’t come from a study: it’s one way to fit Spanish into a week of work and school.</p>` | `<p>This week doesn’t come from a study: it’s one way to fit Spanish into a week of work and school.</p>` |
| FR | 652 | `<p>C’est la semaine que nous proposons chez Diluu. Elle ne vient pas d’une étude : adaptez-la à vos horaires.</p>` | `<p>Cette semaine ne vient pas d’une étude : adaptez-la à vos horaires.</p>` |

## 2. Frase «En Diluu proponemos sumar…» (pregunta frecuente sobre cuánto tiempo hace falta)

Está **dos veces** en cada archivo: en la pregunta frecuente visible (`<div class="dl-a">`) y en el JSON-LD `FAQPage` de
la cabecera (`"text": "..."`). Cambia las dos para que sigan siendo idénticas (Google lo exige).

| Versión | Líneas | Ahora | Cambiar por |
| --- | --- | --- | --- |
| ES | 111 y 775 | `En Diluu proponemos sumar un rato largo el sábado y un plan en español el domingo.` | `Si puedes, suma un rato largo el sábado y un plan en español el domingo.` |
| FR | 111 y 758 | `Chez Diluu, nous proposons d’y ajouter une activité longue le samedi et une sortie le dimanche.` | `Si vous le pouvez, ajoutez-y une activité longue le samedi et une sortie le dimanche.` |
| EN | — | Ya está sin marca («Add a longer activity on Saturday…»): no se toca. | — |

## 3. Enlace a Colorín Colorado (solo ES, sección de recursos y lectura)

Línea 588:

```html
<p><a href="https://www.colorincolorado.org/es/articulo/desarrollar-el-espa%C3%B1ol-en-casa-recursos-para-las-familias" target="_blank" rel="noopener">Colorín Colorado</a>, el proyecto de lectura bilingüe de la televisión pública WETA, recuerda que leerle a tu hijo en español puede construir una base sólida para aprender a leer en español y en inglés. El cuento de la noche en español no le quita nada al inglés del colegio.</p>
```

Quita solo el enlace y deja el texto igual:

```html
<p>Colorín Colorado, el proyecto de lectura bilingüe de la televisión pública WETA, recuerda que leerle a tu hijo en español puede construir una base sólida para aprender a leer en español y en inglés. El cuento de la noche en español no le quita nada al inglés del colegio.</p>
```

EN y FR no enlazan a Colorín Colorado: no se tocan.

## Al terminar

- Comprueba en las tres URLs publicadas que las frases nuevas salen y que «proponemos en Diluu» / «we suggest at Diluu» /
  «nous proposons chez Diluu» ya no aparecen (salvo en el bloque final de la prueba, que se queda).
- Valida una de las tres páginas en https://search.google.com/test/rich-results (las preguntas frecuentes siguen válidas).
- Commit sugerido: «Artículo 1: una sola mención a Diluu y sin enlace a Colorín Colorado (ES, EN y FR)».
