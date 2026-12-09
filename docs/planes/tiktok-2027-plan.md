# TikTok como canal de captación en 2027: plan y fichas de los experimentos

Propuesta de Claude del 3 dic 2026, **pendiente del OK de Lucia**. Datos y fuentes:
docs/analisis/tiktok-estado-2026-12-03.md. Va encima del plan de redes (docs/planes/redes-sociales-2027-plan.md), que ya
prevé publicar en TikTok el mismo fichero que en Instagram; este plan añade lo que es propio de TikTok y la vuelta a los
anuncios.

## La idea en cuatro líneas

1. Hoy TikTok trae 0 pruebas (Stripe, desde el 15 sep) y el test de anuncios de noviembre costó £238 sin ninguna.
2. Falló antes del clic: solo el 9,7 % de las impresiones llegó a 6 segundos y el clic salió a £2,53. Los vídeos de Meta
   no retienen en TikTok, y £20 al día no dejan aprender a la plataforma.
3. Publicar no es un requisito de TikTok para anunciarse. Es la forma barata de saber qué vídeos retienen: se publica
   12 semanas, los 4–6 mejores se convierten en anuncios desde la propia publicación (Spark Ads) y solo entonces se paga.
4. Dos puertas con fecha. Si la primera no se cruza, no se vuelve a gastar en anuncios de TikTok en 2027.

## De dónde se parte y a dónde se quiere llegar

| | Hoy | Puerta 1 · 14 abr | Puerta 2 · 31 may | 4.º trimestre 2027 |
| --- | --- | --- | --- | --- |
| Vídeos publicados a la semana | 0 (último, 10 jul) | ≥ 4 | ≥ 4 | ≥ 4 |
| Mediana de vistas por vídeo | ≈ 900 | ≥ 2.500 | — | — |
| Vídeos con ≥ 10.000 vistas orgánicas | 0 en 2026 | ≥ 4 en 12 semanas | — | — |
| Pruebas pagadas con origen TikTok (Stripe) | 0 | se anota | ≥ 20 en 28 días | ≥ 40 al mes |
| Coste por prueba pagada | sin dato (£238 / 0) | — | ≤ £45 | ≤ £45 |

El objetivo del 4.º trimestre es una propuesta, no una proyección: 40 pruebas al mes serían ≈ 15 familias nuevas (≈ 5 %
de las ≈ 300 que pide el plan de 6.000 plazas) con ≈ £1.800 de medios al mes. TikTok no mueve el objetivo del año; reduce
la dependencia de Meta, que hoy trae el 60 % de las pruebas.

## Fase 0 · del 3 dic al 4 ene · £0

| Qué | Quién |
| --- | --- |
| Aclarar el tráfico `tiktok / paid` de oct 2025–feb 2026 (2.618 sesiones en GA4): desde qué cuenta, cuánto se gastó y qué dio. Si ya se probó con presupuesto serio, cambia la lectura de todo el plan | Lucia |
| Resolver el captcha de TikTok en Chrome (o dejar la sesión iniciada) para completar la tabla de 20 cuentas del nicho: ritmo, mediana de vistas y los cinco vídeos más vistos de cada una. De ahí salen los 10 formatos del calendario | Lucia y Claude |
| Perfil: cuenta de empresa, enlace de la bio con utm (ya lo lleva: `tiktok / bio`), bio con una promesa, tres vídeos fijados (qué es Diluu, una familia, cómo es una clase) | Daniela |
| «¿Cómo nos conociste?» en el pago de la prueba, con TikTok como opción (el mismo encargo al developer de redes y YouTube) | Developer |
| Events API de TikTok junto al píxel (hoy solo navegador), con deduplicación por `event_id` | Developer |
| Cláusula en los acuerdos con creadoras: publicación también en TikTok y código de autorización de Spark Ads de 60 días. En noviembre no se pudo usar el perfil de Andy por no tenerla | Daniela |
| Confirmar la norma de TikTok sobre menores en pantalla antes de usar momentos de clase | Claude |

## Fase 1 · del 5 ene al 28 mar · publicar para encontrar qué retiene

| Campo | Valor |
| --- | --- |
| Hipótesis | Con 4–5 vídeos a la semana, de los que al menos 2 están pensados para TikTok (familia o profesora en primera persona, gancho en los 3 primeros segundos, 20–35 s), en 12 semanas aparecen ≥ 4 vídeos con ≥ 10.000 vistas orgánicas, frente a 0 en 2026 |
| Presupuesto máximo | £0 de medios. Las creadoras salen del plan de redes (£900 del trimestre y hasta 10 plazas de canje); aquí no se añade dinero |
| Métrica de éxito (puerta 1) | En las 12 semanas: ≥ 48 vídeos publicados **y** mediana ≥ 2.500 vistas **y** ≥ 4 vídeos con ≥ 10.000 vistas orgánicas. Se anotan, sin ser condición, las sesiones `tiktok / bio` y las pruebas con origen TikTok (utm o «¿cómo nos conociste?») |
| Lectura intermedia | 15 feb 2027, con la de redes |
| Fecha de revisión | 14 abr 2027, con la de redes |
| Horas | Daniela ≈ 2 h a la semana además de las 5 del plan de redes; Claude prepara calendario, ganchos, textos en pantalla y la lectura semanal |

Qué se publica, por orden de evidencia:

1. **Familias en primera persona** (2 a la semana). Es lo que domina el nicho y lo único que ha dado alcance a Diluu en
   orgánico (reels de madres en Instagram: 52,6 mil y 18,9 mil vistas). Las seis colaboraciones al mes del plan de redes
   se publican también en TikTok, desde el perfil de la creadora y con código de Spark.
2. **El problema dicho por la profesora o la madre en una frase** (1–2 a la semana): «entiende español pero contesta en
   inglés», «no entiende a su abuela», «nunca le ha hecho falta». Son los ángulos que venden en Meta, rodados de nuevo
   para TikTok y no reexportados.
3. **Momentos reales de clase** (1 a la semana), si la norma de menores lo permite: un niño que contesta por primera vez
   en español. Si no, la profesora contándolo.
4. **Lo que ya se rueda para anuncios** rellena hasta 5 a la semana, sin trabajo extra.

No se hace: contenido para niños (canciones, cuentos: atrae a menores de 4 años, el 0,4 % de las plazas nuevas),
consejo de experta a cámara como formato principal (las cuentas de experta del nicho no pasan de 12 mil seguidores y la
de Diluu lleva tres años en 900 vistas de mediana), ni cuenta en francés antes de la puerta 1.

Texto en pantalla y pie con las búsquedas de padres («clases de español para niños», «niños bilingües», «mi hijo no
habla español»), sin rellenar de palabras clave. Idioma: español y, uno de cada tres, inglés (el vídeo en inglés de
Noelia ya está en el test de Meta).

## Fase 2 · del 19 abr al 16 may · anuncios con lo que haya funcionado (solo si se cruza la puerta 1)

| Campo | Valor |
| --- | --- |
| Hipótesis | Los vídeos que ya han retenido en orgánico, servidos como Spark Ads, traen la visita a ≤ £1,20 y la prueba pagada a ≤ £45 (noviembre: £2,53 por clic y £5,3 por visita con vídeos de Meta) |
| Montaje | Una campaña y un grupo de anuncios: EE. UU., mujeres de 25–44, app en español o inglés, solo TikTok, público similar a clientes (23,9 M). 4–6 Spark Ads (propios y de creadoras con código). Optimización a inicio de pago hasta juntar 25 resultados en 7 días y después a compra de la prueba. Landing `/trial-sp/` con utm |
| Presupuesto máximo | **£2.000**: £70 al día durante 28 días. Sale del presupuesto de paid ya aprobado (se le quita a Meta esas semanas), no se añade. Es 8 veces el test de noviembre porque con menos TikTok no llega a los ≈ 25 resultados por semana que pide |
| Métrica de éxito (puerta 2) | ≥ 20 pruebas pagadas en Stripe con utm de la campaña **y** coste por prueba ≤ £45 (el mismo listón que portugués). Contraste: conversión a familia de esas pruebas a 30 días frente al 38 % general |
| Corte a mitad | 3 may (14 días, ≈ £980): si la visita cuesta más de £1,50 o hay menos de 5 pruebas, se para y se ahorra la otra mitad |
| Fecha de revisión | 31 may 2027 (las últimas pruebas ya tienen 14 días) |

Se lee en Stripe por utm, nunca en el píxel de TikTok; el gasto, en Supermetrics (TIK). Montar, encender y cambiar la
campaña, solo con el OK explícito de Lucia en la conversación.

## Qué se decide en cada puerta

**14 abr (puerta 1):**
- Cumple las tres condiciones → fase 2.
- Ritmo cumplido pero menos de 4 vídeos con 10.000 vistas → TikTok se queda como espejo de Instagram (mismo fichero,
  sin las 2 horas extra) y **no hay anuncios**. Si alguna creadora sí tiene vídeos por encima de ese listón en su perfil,
  se puede hacer la fase 2 solo con sus Spark Ads y tope de £1.000, con OK nuevo.
- Ritmo no cumplido → no hay nada que leer; se decide si se repite en el 3.er trimestre o se cierra.

**31 may (puerta 2):**
- ≥ 20 pruebas a ≤ £45 → TikTok entra en la clasificación de canales como ESCALAR con control: +15 % cada dos semanas
  mientras el coste por prueba siga ≤ £45 y la conversión a familia no baje de 30 %, con tope de £3.000 al mes hasta la
  revisión de septiembre. Pide OK nuevo. Entonces sí, test en francés (Reino Unido, Irlanda, Australia) y en portugués.
- Entre £45 y £65 por prueba → una segunda tanda de £1.000 con vídeos nuevos antes de decidir.
- Más de £65 o menos de 10 pruebas → CORTAR los anuncios de TikTok en 2027. El orgánico sigue como espejo.

## Riesgos y supuestos

- **Carga del primer trimestre.** Ya hay seis pruebas abiertas (portugués, guía, YouTube fase 0, cuadernos, redes,
  Threads). Por eso aquí no hay dinero hasta el 19 abr, después de las revisiones de portugués (6 abr) y redes (14 abr),
  y lo único que se añade antes son 2 horas semanales de Daniela. Si esas horas quitan piezas al cribado de Meta, manda
  Meta.
- **Sin precedente.** No hay ningún caso publicado de clases en directo para niños que funcione en TikTok, ni una escuela
  entre las 50 cuentas con más presencia en las etiquetas del nicho. Puede ser un hueco o puede ser que no venda.
- **Alcance no es venta.** The Dunn Fam tiene alcance orgánico y su vídeo dio £143 y 0 pruebas en Meta. La puerta 1 mide
  atención; la venta solo se sabe en la fase 2.
- **Umbrales sin referencia externa.** 2.500 y 10.000 vistas salen de los datos de Diluu (mediana de 900; reels de
  madres de 19–53 mil), no de un estándar del sector. La visita a £1,20 sale de £45 por prueba con un 2,5–3 % de
  conversión en la landing: supuesto.
- **Plataforma.** En EE. UU. opera la empresa conjunta desde enero de 2026 y la compra de anuncios no ha cambiado; no he
  podido verificar cómo ha quedado el algoritmo tras el reentrenamiento.
- Lo que falta por saber y cambia el plan: el resultado del tráfico de pago de 2025–2026 y la lectura cuenta a cuenta
  del nicho (pendiente del captcha).
