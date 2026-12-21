# Encargo: landings `/trial-sp/` y `/trial-fr/` (Google Ads)

> Actualizado el 16-oct-2026. Hay un test A/B en marcha en estas landings (A control / B «corta con reseñas arriba») hasta el 5-nov-2026. Para no contaminarlo:
> - **Ya:** puntos 3 (velocidad) y 5 (medición), aplicados igual en A y en B.
> - **Después del 5-nov, sobre la variante ganadora:** puntos 1 (titulares), 2 (botón fijo) y 4 (variante para principiantes).
> - Punto 4 decidido: Diluu **sí** quiere principiantes absolutos → hacer la variante en inglés para principiantes.

Objetivo: mejorar la nota de «experiencia de página de destino» en Google Ads y la conversión de clic a reserva de prueba. Auditoría del 5 de octubre de 2026, en móvil. Ordenado por prioridad.

## 1. Titular y título por idioma y por búsqueda

Hoy el `<title>` es «Spanish trial class for kids · Diluu» y el H1 «When they have fun, they speak it.»; ninguno contiene las palabras que la gente busca («online Spanish classes for kids», «Spanish lessons for kids»…).

| Página | `<title>` | H1 | Subtítulo |
|---|---|---|---|
| `/trial-sp/?lang=en` | Online Spanish Classes for Kids 4–12 · Diluu | Online Spanish classes for kids | When they have fun, they speak it. Live small-group classes with native teachers. |
| `/trial-sp/` | Clases de español online para niños de 4 a 12 años · Diluu | Clases de español online para niños | Cuando se divierten, lo hablan. |
| `/trial-fr/?lang=en` | Online French Classes for Kids 4–12 · Diluu | Online French classes for kids | When they have fun, they speak it. |
| `/trial-fr/` | Cours de français en ligne pour enfants de 4 à 12 ans · Diluu | Cours de français en ligne pour enfants | Quand ils s'amusent, ils le parlent. |

Deseable: un parámetro de URL (p. ej. `?h=online`, `?h=bilingual`, `?h=virtual`) con una lista cerrada de titulares, para que cada grupo de anuncios muestre el suyo. Cualquier valor fuera de la lista cae al titular por defecto.

## 2. Botón de reserva fijo en móvil

La página mide unos 11.850 px en móvil y el botón «Book a trial class · $4» aparece solo tres veces. Añadir una barra inferior fija con el botón y el precio en la moneda del visitante.

## 3. Velocidad: el titular tarda ~3 s en aparecer

El HTML que sirve el servidor viene siempre en español (`<html lang="es">`, título y H1 en español, meta description en español) y `app.js` lo traduce al inglés en el navegador. El visitante lo ve bien en inglés, pero:

- El elemento LCP es el H1 y se pinta a los ~3,0 s (medido en móvil), porque espera a la traducción. DOMContentLoaded está en ~0,35 s, así que el margen de mejora es grande.
- La versión `?lang=en` declara `rel="canonical"` a `/trial-sp/` (la española).

Qué hacer: renderizar en servidor el idioma de `?lang=` (o usar rutas propias, p. ej. `/en/trial-sp/`), con `lang`, `title`, H1, meta description y textos ya en el idioma correcto; canonical de cada versión apuntando a sí misma. Los `hreflang` ya están bien.

## 4. Mensaje para quien no habla español en casa (decisión de negocio, no de código)

Toda la página gira en torno a «el 44 % de los niños bilingües pierde el español». Funciona con las búsquedas en español (3 de 3 pruebas acabaron en matrícula) pero no con «Spanish classes for kids» en inglés (2 de 10). Hay que decidir:

- Si Diluu **no** quiere principiantes absolutos: no cambia nada en la landing; se reduce el gasto en keywords genéricas en inglés.
- Si **sí** los quiere: variante en inglés con mensaje para principiantes y test A/B frente a la actual.

## 5. Medición (comprobaciones)

- La conversión de Google Ads se cuenta al cargar `diluu.com/thank-you/`. Confirmar que solo llegan ahí las compras de prueba y no las matrículas (`course-direct`); si no, se contarían dos veces.
- Las compras ya se envían a Meta desde servidor (`metaConversionReportedAt`). El equivalente para Google sería enviar «prueba asistida» y «matrícula pagada» con el `gclid` que ya se guarda en `tracking.sourceUrl`. Mientras tanto se sube por fichero con `exportar_conversiones_offline.cjs`.
- Formulario de reserva: no lo he recorrido para no crear pedidos. Un 35–40 % de los pedidos se queda en `pending`; conviene medir en qué paso se abandona.
