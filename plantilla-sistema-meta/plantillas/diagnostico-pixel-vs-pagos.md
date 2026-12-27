# Diagnóstico: lo que dice el píxel frente a lo que dicen los pagos — {{CLIENTE}}

**Periodo analizado:** {{DESDE}} → {{HASTA}} ({{N_DIAS}} días). **Fuentes:** cuenta de Meta `{{CUENTA_META}}` y
{{FUENTE_PAGOS}}, las dos en solo lectura. **Fecha:** {{FECHA}}.

Entregable del diagnóstico de dos semanas. Como mucho seis páginas. Cada cifra, con su fuente y su periodo. Lo
que no se ha podido medir se dice.

## 1. En una página

- **Lo que cree la cuenta:** coste por {{EVENTO_ENTRADA}} según Meta: … ; ROAS de píxel: …
- **Lo que dicen los pagos:** gasto ÷ entradas pagadas: … ; gasto ÷ clientes que pagan: … ; LTV:CAC: …
- **La diferencia, en una frase.**
- **Las tres campañas donde el píxel y los pagos ordenan distinto.**
- **Cuánto dinero está mal repartido** (gasto en entidades por encima de 1,5 × el coste por cliente de la
  cuenta), como rango.

## 2. Cómo está la medición

| Comprobación | Resultado | Consecuencia |
|---|---|---|
| ¿El pago guarda de qué anuncio viene? (% de pagos con utm) | | |
| ¿Navegador y servidor deduplican? | | |
| ¿El evento de entrada y el del ingreso son eventos distintos? | | |
| Ventana de atribución de cada ad set grande | | |
| Clic → visita por dispositivo | | |
| Conversiones del píxel frente a pagos reales del mismo periodo | | |
| Roturas de la serie en el periodo (fechas) | | |

## 3. El embudo real

| Paso | Número | % del paso anterior | Fuente |
|---|---|---|---|
| Clics | | | Meta |
| Visitas | | | Meta |
| Inicios de pago o de formulario | | | |
| {{EVENTO_ENTRADA}} pagadas | | | {{FUENTE_PAGOS}} |
| {{EVENTO_INGRESO}} a 14 días | | | {{FUENTE_PAGOS}} |
| {{EVENTO_INGRESO}} a 30 días | | | {{FUENTE_PAGOS}} |

Entrada → ingreso, **anuncios frente a lo que llega sin anuncio**: … % frente a … %.

## 4. Por campaña

Salida de `scripts/cruce_pagos_anuncios.py` (cohorte {{COHORTE}}; solo agregados).

| Campaña | Gasto | Entradas según Meta (clic 7 d) | Entradas pagadas con su utm | Clientes que pagan | Coste por entrada | **Coste por cliente** | Entrada → cliente |
|---|---|---|---|---|---|---|---|

Con menos de 15 entradas o 5 clientes, la fila se marca «ruido».

## 5. Por creativo

| Creativo | Gasto | Entradas pagadas | Clientes | Coste por cliente | Qué es (formato, ángulo) |
|---|---|---|---|---|---|

Qué tienen en común los que traen clientes y los que solo traen entradas.

## 6. Unit economics

| | Valor | Fuente |
|---|---|---|
| LTV12 de contribución | | |
| Coste de ventas por cliente | | |
| CAC de medios del periodo | | |
| LTV:CAC | | |
| CAC máximo para un mínimo de {{RATIO_MIN}}:1 | | |
| Tramo en el que está la cuenta | subir / mantener / bajar | |

## 7. Estructura de la cuenta

Campañas vivas, campañas sin gasto, ad sets por debajo del presupuesto mínimo para aprender, solapes de
público, nombres, exclusión de clientes, cuántos días del periodo se tocó la cuenta.

## 8. Creativos y equipo de contenido

Cuántas piezas nuevas al mes, cuántas se leyeron, de cuántas depende el gasto, mix de formatos, cómo se le
dice hoy al equipo qué funciona.

## 9. Cinco decisiones

Cada una: qué, por qué (dato), impacto en gasto, cómo se mide, cuándo se lee.

1. …
2. …
3. …
4. …
5. …

## 10. Lo que no se ha podido medir

Y qué haría falta para medirlo.

## 11. Si seguimos

Qué se instala (reglas calibradas, rutina diaria, tracker, briefs), en cuánto tiempo y qué necesita el
cliente poner de su parte.
