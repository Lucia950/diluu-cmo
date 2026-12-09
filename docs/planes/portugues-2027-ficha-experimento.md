# Portugués 2027: ficha del experimento de lanzamiento

Aprobada por Lucia el 24 nov 2026 (≈ 22:00 Bali). Contexto y cifras: docs/analisis/nuevas-lineas-2027-2026-11-24.md.
Lo previo de creatividades está en el proyecto FACEBOOK ADS (`informes/portugues-2027-que-replicar.md`, 4 nov).

| Campo | Valor |
| --- | --- |
| Hipótesis | Las familias de la diáspora de lengua portuguesa compran clases en directo para sus hijos a un coste por prueba parecido al de español |
| Periodo | 1 ene – 31 mar 2027 |
| Presupuesto máximo | £3.000 de medios, aparte de los £22.000 de enero |
| Métrica de éxito | Coste por prueba pagada ≤ £45 **y** ≥ 25 familias nuevas en el trimestre |
| Fecha de revisión | 6 abr 2027 |

## Cómo se mide

- **Coste por prueba pagada** = gasto de las campañas de portugués (Meta, y Google si se abre) ÷ pruebas pagadas de Stripe
  con el utm de portugués. Nunca con el píxel. Referencia en español: £27–42 por prueba (semanas 41–46 de 2026).
- **Familias nuevas** = suscripciones de Stripe creadas entre el 1 ene y el 31 mar con curso de portugués y vivas el 31 mar
  (el mismo criterio que el guardrail de Meta). La base de producción se anota como contraste.
- A £45 por prueba, £3.000 dan ≈ 67 pruebas y, con el 45 % de conversión de español, ≈ 30 familias.
- Ninguna lectura con menos de 14 días de datos.

## Qué se decide el 6 de abril

- **Cumple las dos:** portugués pasa al presupuesto regular, con los guardrails de Meta, y se abre el test de italiano en el
  tercer trimestre (landing + £1.000).
- **Prueba ≤ £45 pero menos de 25 familias:** el problema está entre la prueba y el curso (horarios, profes, seguimiento de
  ventas); se corrige eso antes de poner más medios.
- **Prueba > £45:** una ronda más de dos semanas con otras creatividades o mercado, dentro del tope; si sigue por encima, se
  para y se deja en orgánico.

Aviso: el francés sumó 12, 19 y 34 plazas nuevas en sus tres primeros trimestres y 127 en el cuarto. El 6 de abril se decide
si seguir invirtiendo, no el tamaño final de la línea.

## Pendiente antes del primer anuncio

- Mercados y variante de la lengua (Portugal o Brasil).
- Página «Diluu Português» y landing `/trial-pt/`.
- Convención de utm y comprobar que llega a los metadatos del cargo de la prueba en Stripe.
- Repaso de competidores en la biblioteca de anuncios de Meta.
- Profes y temario (fuera de este presupuesto: estimación de 200–300 horas y £5.000–8.000 el primer año con los medios).

Nada se crea ni se edita en Meta, Google Ads, Stripe o Brevo sin el OK explícito de Lucia en la conversación.
