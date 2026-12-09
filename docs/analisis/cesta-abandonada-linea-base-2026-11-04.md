# Cesta abandonada de curso directo: línea base antes del WhatsApp a las 2 h

Fecha: 4 nov 2026. Fuente: base de producción, `enrolment_orders` y `v3-enrolments`, `scripts/cestas.cjs`
(`data/cestas-2026-11-04.json`). Pagos leídos hasta el 4 nov. El WhatsApp a las 2 h funciona desde el 4 nov (Lucia);
los workflows de n8n se publicaron ese día a las 12:18 Bali y no tenían ejecuciones al escribir esto.

## Qué se mide y por qué por familia

El "68 % de cestas pagadas" de Stripe (octubre: 144 pagadas y 68 caducadas en la landing) cuenta suscripciones, y una
familia que abre la cesta tres veces y paga a la tercera aparece como dos cestas caducadas y una pagada. Para juzgar un
mensaje que va a la familia hay que mirar a la familia: ¿acaba pagando o no? Definición completa en
docs/medicion/fuentes.md.

## Línea base sin WhatsApp (semanas ISO 40–44, 28 sep – 1 nov)

| Semana | Familias que abren | Pedidos | Pagan (%) | Pagan ≤ 2 h | Siguen abiertas a las 2 h | Pagan tarde (% de las abiertas) | De ellas en 24 h | Mediana h del pago tarde |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 40 | 31 | 49 | 29 (93,5 %) | 22 | 9 | 7 (77,8 %) | 3 | 71 |
| 41 | 37 | 59 | 33 (89,2 %) | 31 | 6 | 2 (33,3 %) | 2 | 10 |
| 42 | 32 | 39 | 30 (93,8 %) | 27 | 5 | 3 (60 %) | 1 | 164 |
| 43 | 26 | 36 | 22 (84,6 %) | 18 | 8 | 4 (50 %) | 2 | 27 |
| 44 | 31 | 51 | 28 (90,3 %) | 20 | 11 | 8 (72,7 %) | 6 | 8 |
| **40–44** | **157** | **234** | **142 (90,4 %)** | **118** | **39** | **24 (61,5 %)** | **14** | |

Cestas de matrícula del panel de familias (students.diluu.com), aparte: 22 familias en las semanas 43–44, 18 pagan
(82 %), 7 abiertas a las 2 h y 4 recuperadas. El WhatsApp de n8n es solo para curso directo.

## Lo que cambia respecto a lo que creíamos

1. **Nueve de cada diez familias que abren una cesta de curso directo acaban pagando.** La "fuga" real son 15 familias
   en cinco semanas (3 por semana), no una de cada tres.
2. **De las que siguen sin pagar a las 2 h, el 61,5 % paga sola después**, la mitad en las 24 h siguientes. El WhatsApp
   no puede apuntarse esas: solo cuenta lo que supere ese 61,5 %.
3. **Techo del test:** si el WhatsApp recuperase a todas las que hoy se pierden, serían ≈ 3 matrículas por semana
   (≈ 13 al mes), ≈ £68 de ARPU × 7,3 meses ≈ £500 de ingresos por familia. Un resultado realista (una de cada tres
   perdidas) es ≈ 1 matrícula por semana. Es un test barato que merece seguir, pero no mueve el objetivo de 700 altas.
4. **Donde sí hay volumen es antes de la cesta:** 85 pruebas pagadas y 43 familias nuevas en la semana 44. La conversión
   prueba → curso (42–47 %) sigue siendo la palanca grande.

## Cómo se lee a partir de ahora

- **Semanal (registro-semanal):** la fila de la semana de la tabla de arriba, el recuento de n8n (ENVIAR / PAGADA /
  DESCARTADA, pagaron después y en 24 h) y matrículas atribuibles = pagan tarde − 61,5 % × abiertas a las 2 h. Con
  5–11 familias abiertas a las 2 h por semana, una semana no dice nada: se acumula.
- **Mensual (revision-mensual del 1 dic):** cuatro semanas con WhatsApp (45–48) frente a la base. Umbral orientativo
  para dar el test por bueno: recuperación tras 2 h ≥ 75 % (frente a 61,5 %) sobre ≥ 30 familias abiertas a las 2 h.
  Si no llega, cambiar el mensaje o añadir la tarea de Kommo a las 24 h (hoy no existe en n8n) antes de descartarlo.
- Las ejecuciones de n8n se borran con el tiempo: cada lectura se guarda en `data/cestas-AAAA-MM-DD.json`.
