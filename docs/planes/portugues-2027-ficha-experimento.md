# Portugués 2027: ficha del experimento de lanzamiento

Aprobada por Lucia el 24 nov 2026 (≈ 22:00 Bali). Contexto y cifras: docs/analisis/nuevas-lineas-2027-2026-11-24.md.
Lo previo de creatividades está en el proyecto FACEBOOK ADS (`informes/portugues-2027-que-replicar.md`, 4 nov).

| Campo | Valor |
| --- | --- |
| Hipótesis | Las familias de la diáspora de lengua portuguesa compran clases en directo para sus hijos a un coste por prueba parecido al de español |
| Periodo | 1 ene – 31 mar 2027 |
| Presupuesto máximo | **Sin tope** (Lucia, 11 dic; antes £3.000 de medios aparte de los £22.000 de enero). El gasto total de todas las campañas se reparte según dónde salga más barata la prueba pagada |
| Métrica de éxito | Coste por prueba pagada ≤ £45 **y** ≥ 25 familias nuevas en el trimestre |
| Fecha de revisión | 6 abr 2027 |
| Variante y mercados | Portugués de Brasil. Dos campañas: EE. UU. y Europa (Lucia, 10 dic) |
| Gasto diario | £20 al día en EE. UU. y £20 al día en Europa, para comparar el coste de adquisición (Lucia, 11 dic) |

## Cómo se mide

- **Coste por prueba pagada** = gasto de las campañas de portugués (Meta, y Google si se abre) ÷ pruebas pagadas de Stripe
  con el utm de portugués. Nunca con el píxel. Referencia en español: £27–42 por prueba (semanas 41–46 de 2026).
- **Familias nuevas** = suscripciones de Stripe creadas entre el 1 ene y el 31 mar con curso de portugués y vivas el 31 mar
  (el mismo criterio que el guardrail de Meta). La base de producción se anota como contraste.
- A £45 por prueba, £3.000 dan ≈ 67 pruebas y, con el 45 % de conversión de español, ≈ 30 familias.
- Ninguna lectura con menos de 14 días de datos.
- **Sin tope desde el 11 dic.** Arranca a £20 + £20 al día y después se mueve con el resto de campañas, dentro de la regla
  de tres tramos (CAC de medios de Stripe ≤ £65 subir, como mucho un 20 % por semana; £65–73 mantener; > £73 bajar un 15 %).
- **Misma vara para comparar campañas:** gasto de la campaña ÷ pruebas pagadas de Stripe con el utm de esa campaña. Con
  esa vara Meta salió en noviembre a ≈ £65 por prueba (£19.169 ÷ 297 pruebas con utm de Meta); los £27–42 del registro
  semanal dividen el gasto de Meta entre todas las pruebas pagadas, también las orgánicas. Portugués no tiene orgánico:
  comparado con los £27–42 parecería caro sin serlo.
- **Prueba barata no es familia barata.** Portugués no tiene dato de conversión de prueba a curso. A £45 por prueba y con
  el 45 % de español, la familia sale a £100 solo de medios (2,3:1 con LTV12 £248 y £10 de ventas); para 3:1 con ese 45 %
  la prueba tendría que costar ≤ £33. Propuesta de Claude, sin aprobar: portugués no pasa de £40 al día hasta tener
  ≥ 30 pruebas con 14 días de antigüedad y su conversión propia; y los £3.000 dejan de ser tope y pasan a ser punto de
  lectura (al llegar a £3.000 gastados o el 6 abr, lo que ocurra antes, se lee la ficha).
- **Comparación EE. UU. frente a Europa:** £1.500 por campaña son ≈ 33 pruebas pagadas a £45 y ≈ 15 familias por lado. Se
  compara el coste por prueba pagada de Stripe por campaña (utm propio) y solo cuenta una diferencia grande (£35 frente a
  £55 serían 43 pruebas frente a 27); el CAC por familia, con ≈ 15 por lado, es orientativo. La campaña de Europa se lee
  por país (`Countryname`): si un país se lleva más del 60 % del gasto, lo que se ha probado es ese país.

## Qué se decide el 6 de abril

- **Cumple las dos:** portugués pasa al presupuesto regular, con los guardrails de Meta, y se abre el test de italiano en el
  tercer trimestre (landing + £1.000).
- **Prueba ≤ £45 pero menos de 25 familias:** el problema está entre la prueba y el curso (horarios, profes, seguimiento de
  ventas); se corrige eso antes de poner más medios.
- **Prueba > £45:** una ronda más de dos semanas con otras creatividades o mercado; si sigue por encima, se para y se deja
  en orgánico.

Aviso: el francés sumó 12, 19 y 34 plazas nuevas en sus tres primeros trimestres y 127 en el cuarto. El 6 de abril se decide
si seguir invirtiendo, no el tamaño final de la línea.

## Pendiente antes del primer anuncio

- ~~Mercados y variante de la lengua~~: Brasil, EE. UU. y Europa (10 dic).
- **Lista de países de la campaña de Europa.** Propuesta de Claude, sin confirmar: Reino Unido, Alemania y España
  (Itamaraty, informe consular de 2025: España 196.990 brasileños, Reino Unido 190.000, Alemania 187.090; Italia 159.200
  y Francia 95.000 para una segunda ronda; Portugal, 628.000, fuera: el niño ya tiene portugués en el colegio). Sin Asia
  ni Australia: en francés las colas de 13 países costaron ≈ £150 por prueba frente a £78–100 en Reino Unido y EE. UU.
  (22 sep–21 oct), Australia no se sirve mezclada con otros países (error 3858810) y Japón pide una franja horaria propia.
- **Email a las familias activas el 7 ene** (Lucia, 11 dic; fecha puesta por Claude): lanzamos portugués, prueba gratis
  **con el código de referido de su panel**, y que lo compartan con las familias amigas. Solo activas (2.016 el 10 dic).
  Preparado el 23 dic: texto, lista y una comprobación: que el código propio valga para la familia que lo tiene (hasta
  ahora se ha usado para familias nuevas) y qué pasa con los 30 $ de recompensa si esa familia se matricula en portugués.
  Se envía con el OK de Lucia.
- Página «Diluu Português» y landing `/trial-pt/`.
- Convención de utm y comprobar que llega a los metadatos del cargo de la prueba en Stripe.
- Repaso de competidores en la biblioteca de anuncios de Meta.
- Profes y temario (fuera de este presupuesto: estimación de 200–300 horas y £5.000–8.000 el primer año con los medios).

Nada se crea ni se edita en Meta, Google Ads, Stripe o Brevo sin el OK explícito de Lucia en la conversación.
