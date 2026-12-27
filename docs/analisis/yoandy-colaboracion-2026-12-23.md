# Colaboración con Yoandy en 2026: ¿se renueva a 700 € por vídeo?

23 dic 2026 (≈ 16:40 Bali). Pregunta de Lucia. En la cuenta de Meta y en el repo `meta/` Yoandy (@yoandy_official)
figura como «Andy».

**Veredicto de Claude: no a 700 € por vídeo en las condiciones de 2026.** El fijo casi dobla el coste de una línea que,
solo en medios, ya traía familias más caras que el resto de la cuenta. Decisión de Lucia, pendiente.

## Qué se ha hecho con ella en 2026

Tres vídeos, todos en español, de septiembre a noviembre (no hay ningún anuncio suyo de enero a agosto). **Supuesto de
Claude: 3 vídeos × 700 € = 2.100 € (≈ £1.796 a 0,855)**; Lucia no ha confirmado cuántos se han pagado.

| Vídeo | Qué es | Gasto en anuncios | Reservas con su utm | Familias matriculadas | Vistas orgánicas del reel |
| --- | --- | --- | --- | --- | --- |
| 1 · «Mis hijas y el alemañol» | Subido desde nuestra página (sep), más un remontaje | £382 | 2 (base) · 5 de píxel | 1 (2 plazas) | sin dato |
| 2 · «Que mi hija sea la que…» (escuela en Alemania) | Subido desde nuestra página (oct), más un remontaje | £182 | 1 · 3 de píxel | 0 | 52.567 (27 sep) |
| 3 · «Hasta regañada salí yo…» (videollamada con la abuela) | Anuncio de colaboración desde su cuenta (30 oct–30 nov), subida propia, un remontaje y TikTok | £1.549 (colaboración £1.300) | 25 (Stripe) + 2 probables | 4 + 2 probables | 18.915 (22 oct) |
| **Total** | | **£2.113** | **≈ 30** | **5 seguras + 2 probables** | **≈ 71,5 mil** |

Fuentes: gasto, Supermetrics (Facebook Ads, anuncios con «Andy» en el nombre, 1 ene–22 dic 2026; TikTok £45, test del
14–29 nov). Reservas y matrículas del vídeo 3, Stripe Sigma (primera prueba de cada cliente con `utm_term` de Andy,
leído el 23 dic); del vídeo 1, base de producción (`scripts/creativo-matriculas.cjs "andy|aleman"`), porque Stripe no
guardaba el origen antes del 14 sep. Vistas orgánicas, Meta Business Suite, lectura del 2 dic (docs/analisis/
redes-sociales-estado-2026-12-03.md). Las «2 probables» son las dos pruebas de `/trial-sp/` del 6 y el 17 nov con el utm
sin resolver (`{{campaign.id}}`), que es el fallo del anuncio de colaboración recreado por API el 6 nov; no se puede
demostrar que sean suyas.

## Las cuentas

| | Con 7 familias | Con las 5 seguras |
| --- | --- | --- |
| Medios por familia matriculada | £302 | £423 |
| Medios + 2.100 € de vídeos (£3.909) | **£558** | **£782** |

- Referencias con la misma vara (familia atribuida al anuncio): Meta entero, £164 por familia (1 oct–16 dic, base);
  Britney V1, ≈ £165–185 (£54 por prueba ÷ 30–33 % de matrícula). El mejor vídeo de Yoandy (el 3, en colaboración)
  queda en £217–325 solo de medios.
- LTV12 de contribución £248 por familia: las 7 familias valen ≈ £1.736 a doce meses frente a £3.909 gastados
  (0,44:1). Para 1:1 harían falta 16 familias; para 3:1, 47.
- Cobrado hasta hoy a 6 de las 7 familias (Stripe, facturas pagadas): ≈ 1.678 $ (≈ £1.234), con una que pagó 982,80 $
  de una vez. Las 7 siguen activas, con ≥ 13 plazas (1,9 por familia): las pocas que entran son buenas.

## Por qué sale caro

1. **Reserva barata, familia cara.** Coste por reserva del vídeo 3 en colaboración: £46–54, entre los mejores de
   noviembre. Pero matriculan **4 de 25 familias (16 %)**, frente a 46 de 140 de Britney (33 %), 7 de 13 de Noelia
   (54 %) y 32 de 81 del resto de Meta en español (40 %) (Stripe, primera prueba del 18 oct al 5 dic, leído el 23 dic).
   En la base: no se presentan a la prueba 8 de 28 (29 %), frente a 36 de 219 de Britney (16 %).
2. **Dos de tres vídeos no vendieron** (£564 entre los dos y una familia). El tercero solo funcionó publicado desde su
   cuenta: el mismo fichero subido desde la nuestra hizo £189 y una reserva.
3. **El fijo no se amortiza.** 700 € (£599) repartidos entre 4–6 familias son £100–150 más por familia. Para que el fijo
   pese menos de un 10 % haría falta un vídeo que aguante ≈ £6.000 de gasto al coste de Britney (≈ 33 familias); el
   mejor suyo aguantó £1.300 en cinco semanas.
4. **El alcance orgánico no se convierte en pruebas medibles.** «Que mi hija sea la que…» es el reel más visto del año
   en nuestra cuenta (52,6 mil vistas orgánicas, 42 seguidores nuevos), pero las pruebas de español sin anuncio del 27 sep
   al 2 oct fueron 16 en seis días (2,7 al día) frente a 2,3 al día del 14 al 26 sep (base de producción), y las de la
   bio de Instagram, 5 esa semana frente a 2 y 2 las anteriores (Stripe): **≈ 2–3 pruebas de más**, varias desde Europa
   el 1 oct (Alemania, Dinamarca, Grecia, Reino Unido). El pico del 29 sep que se atribuyó a su
   publicación (11 pruebas de español) lleva, en la base, el utm de anuncios en 8 de las 11 (6 de Britney V1 en el
   núcleo): **probablemente no fue ella** (inferencia de Claude; en septiembre Stripe perdía el origen de un tercio de
   las pruebas).

## Corrección al «0 de 13»

La auditoría de Meta del 3 dic decía que ninguna de las 13 familias de Andy había matriculado a 14 días, y por eso se
pausó la colaboración el 30 nov y se cerraron sus remontajes. Leído hoy, con todas las pruebas con ≥ 18 días: **4 de 25
(16 %), o 6 de 27 (22 %) con las dos probables.** Las matrículas llegaron justo en el día 14 o en la cohorte de finales
de noviembre. No cambia la decisión de pausarla (sigue matriculando la mitad que el resto), pero «no matricula nadie» ya
no es cierto. `meta/contexto/creativos.md` y `meta/informes/plan-creativos-enero-2027.md` siguen con la cifra antigua.

## Qué haría

1. **No encargar más vídeos a 700 € fijos.** Con el dato de 2026 (1 de 3 vende, 16 % de matrícula) cada vídeo nuevo
   tiene un coste esperado por familia 3–5 veces el de la cuenta.
2. **Si se quiere mantener la relación, cambiar el trato:** fijo bajo más variable por familia matriculada (por ejemplo
   200 € + 40 € por familia matriculada a 30 días con su utm, que con el resultado del vídeo 3 habrían sido 360–440 € en
   vez de 700 €), y siempre con lo que este año faltó: reel publicado desde su cuenta con etiqueta de colaboración,
   permiso de anuncio de 60–90 días, fichero original y código de Spark Ads para TikTok. Las cifras del trato son de
   Claude, sin contrastar con ella.
3. **Los 2.100 € rinden más en creadoras de canje que ya matriculan:** el remontaje de Noelia V5 hizo 11 reservas a £28
   y 7 de 13 familias matriculadas, sin fijo. El plan de enero ya pide tres colaboraciones nuevas elegidas por matrícula
   (F66).
4. **Aprovechar lo ya pagado a coste cero:** pedirle permiso para republicar «Que mi hija sea la que…» en enero (es la
   propuesta de «repetir ganador» del análisis de competidores) y, si Lucia quiere una última lectura, el vídeo 2 como
   anuncio de colaboración desde su cuenta (nunca se probó así; desde la nuestra hizo £153 y una reserva).

## Límites

- Muestra pequeña: 25–30 reservas y 5–7 familias. La dirección es clara (matricula la mitad); la cifra exacta, no.
- La atribución es por utm: una familia que vio su reel y reservó días después sin utm no cuenta. El contraste de las
  pruebas sin origen dice que ese efecto es de pocas pruebas, no de decenas.
- Sin leer: sus seguidores y el país de su audiencia (vive en Alemania; el anuncio se sirvió en EE. UU.), las vistas
  actuales de sus reels y el alcance del vídeo 1. Supermetrics no da datos públicos de Instagram con la licencia actual.
- Stripe y la base no cuentan igual (primer origen de la visita frente a la URL del pago): 24 reservas de la
  colaboración en Stripe, 22 en la base; 4 y 3 matrículas.
