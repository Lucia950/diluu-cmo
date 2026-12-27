---
name: lectura-entrega
description: Reparto de entrega de un ad set o campaña de Meta por país, placement y dispositivo antes de leer sus conversiones o sus reproducciones. Úsalo en la guardia diaria para cada ad set de test activo y una vez por semana para el núcleo. Avisa cuando más del 40 % del gasto va a países que no compran: entonces la lectura del test no vale.
---

# Lectura de entrega — a quién se está sirviendo un test

**Por qué existe.** Con poco presupuesto y muchos países, Meta compra el CPM más barato y el test se sirve en un
público que no es el que compra. Un test mal servido parece un creativo malo.

## Cuándo

- **Guardia diaria:** cada ad set de test activo, últimos 2–3 días.
- **Núcleo:** una vez por semana, 7 y 14 días, con conversiones.
- Antes de proponer un cambio de geografía, placement o presupuesto en cualquier ad set.

## Qué lanzar

Dos consultas en paralelo, filtradas por el ad set (o por el anuncio), con las fechas del test. El último día de
la cuenta está incompleto a primera hora.

1. **País:** anuncio, país, gasto, impresiones, clics en el enlace, reproducciones al 25 % (y conversiones en el
   núcleo).
2. **Placement y dispositivo:** ad set, plataforma, posición, dispositivo, gasto, impresiones, clics,
   reproducciones al 25 %.

Y la **referencia**: el creativo principal del núcleo de esa línea, en los mismos días y países, con los mismos
campos. Sin referencia, el dato de un país no dice nada.

País y dispositivo no se cruzan con edad ni género. El thumbstop se calcula por fila (reproducciones al 25 % ÷
impresiones), nunca sumando porcentajes.

## Cómo leerlo

| Señal | Qué significa | Qué hacer |
|---|---|---|
| Más del 40 % del gasto del ad set en países fuera de {{PAISES_QUE_COMPRAN}} | Meta compra CPM barato; el test no mide lo que compra | La lectura no vale. Proponer la geografía que compra (cambio de ventana, con aprobación) y reiniciar el reloj |
| Un creativo iguala a la referencia en el mismo país, aunque el total sea bajo | Engancha donde se compra | No descartar por el agregado |
| Feed con retención muy baja y reels alta en el mismo anuncio | El gancho vive en reels y muere en feed | Pedir versión con el titular en el primer fotograma; no tocar placements con menos de 15 conversiones |
| Un dispositivo con clic → visita por debajo del 60 % y el otro normal | Tracking roto, no el creativo | Ver `contexto/cuenta.md`, trampas de medición |
| Un país con más del 60 % del gasto del núcleo y conversiones a más de 1,5 × el resto a 14 y 30 días | Mercado caro | Ad set propio con presupuesto, no exclusión |
| Clics muy por encima de las visitas en una red de terceros | Clics falsos | Placements manuales |

Con menos de 1.000 impresiones por país y anuncio, no concluir: «sin muestra».

## Salida

Una tabla por ad set en el diario y la frase de aviso si aplica. Si el aviso salta, va en «Frenos y lecturas» y
en el mensaje final.
