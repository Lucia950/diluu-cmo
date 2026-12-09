<!-- Encargo para el proyecto del developer (3 nov 2026). Amplía la sección 0.8 de encargo-developer-paginas-clases-2026-10.md. -->
# Encargo: precios de las páginas de clases sacados de la API, no escritos a mano

## Por qué
El 1 de noviembre la API pública de precios cambió los importes en EUR y USD. Las 39 páginas de clases llevan los precios
escritos a mano en el HTML, así que desde ese día:
- el schema `Course` (JSON-LD) dice 10 USD en 33 páginas y 15.75 EUR en las 6 de lectoescritura;
- la línea visible de precios de las 11 páginas principales sigue con los importes de octubre.

Un precio en el schema que no coincide con el de la página o el del checkout puede llevar a Google a marcar el marcado
como engañoso y quitar los resultados enriquecidos. Y cada vez que la API cambie (euros y dólares se recalculan cada
15 días con el tipo de cambio) volverá a pasar.

## Fuente única
`https://platform.diluu.com/api/public/class-prices` (pública, sin clave). Hoy: `updatedAt` 2026-11-01T04:00:00Z.
Cada moneda de `currencies[]` trae `prices[]` con `visibility` (PUBLIC = grupo, PRIVATE = individual), `weeklyClasses`,
`plan` (FOUR_WEEKS, QUARTERLY, ANNUAL) y `pricePerClassDecimal`. Lee el campo `usage` de la propia respuesta.

Valores de hoy (para comprobar el resultado, no para escribirlos a mano):

| | GBP | EUR | USD |
|---|---|---|---|
| Grupo, plan de 4 semanas, 1 clase/semana («desde» visible) | 10,50 | 12,75 | 14,25 |
| Grupo, precio por clase más bajo (anual, 3 clases/semana) | 7,50 | 9 | 10,25 |
| Individual, precio por clase más bajo | 13,25 | 16 | 17,75 |

## Qué hay que hacer
1. **Al generar las páginas (build), leer la API y escribir los precios en el HTML.** Nada de importes a mano. Si la API
   no responde en el build, usar el último `SNAPSHOT` guardado y avisar en el log; no publicar con precios vacíos.
2. **Schema `Course` → `offers`**, en las 39 páginas:
   - Páginas de clases en grupo: `"price"` = grupo, precio por clase más bajo en USD (hoy **10.25**), `"priceCurrency": "USD"`,
     con `"description"` en el idioma de la página: «Desde 10,25 $ por clase: plan anual, 3 clases a la semana, en grupo».
   - Páginas de lectoescritura (solo individual): `"price"` = individual, precio por clase más bajo en EUR (hoy **16**),
     `"priceCurrency": "EUR"`, con su descripción («desde 16 € por clase, plan anual, 3 clases a la semana, clases individuales»).
   - El mismo número tiene que aparecer en el texto visible de la página (Google pide que el precio del marcado esté en la página).
3. **Línea visible de precios** (`.dlp-static`, en las 11 páginas principales y en el idioma de cada una): generada con los
   valores de la API. Mismo texto que la sección 2.2 de docs/analisis/encargo-dev-contadores-precios-2026-10.md, con las
   cifras de la API en vez de las fijas.
4. **`SNAPSHOT`** del script del widget: actualízalo con la respuesta de hoy y que se regenere en cada build.
5. **Actualización automática**: que el build (o una tarea programada) se ejecute al menos cada 15 días, o cuando cambie
   `updatedAt` de la API, para que la web no vuelva a quedarse atrás.

## Comprobación (antes de decir «hecho»)
- `curl -sL https://diluu.com/spanish-classes-for-kids/ | grep -o '"price": *"[^"]*"'` → `10.25` (y lo mismo en las 33 de grupo).
- Las 6 de lectoescritura → `16` y `EUR`.
- `curl -sL <página> | sed 's/<[^>]*>/ /g' | grep -E '(£|€|\$) ?[0-9]'` encuentra los precios de la tabla de arriba en las 11 principales.
- Rich Results Test de Google sin errores en 3 páginas al azar (Course, FAQPage, BreadcrumbList).
- Lucia lo comprueba después con `python3 scripts/auditoria-web.py` en el repo CMO: el apartado de páginas de clases debe salir 0 de 39 con problemas.

Enséñame el diff y las comprobaciones antes de publicar, y no publiques sin mi OK.
