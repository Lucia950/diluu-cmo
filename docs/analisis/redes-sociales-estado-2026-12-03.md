# Redes sociales como canal de captación: qué hay hoy

Fecha: 3 dic 2026 · Petición de Lucia: convertir las redes sociales en un canal de adquisición en 2027.
Plan y ficha del experimento: docs/planes/redes-sociales-2027-plan.md. Consulta repetible: scripts/stripe-redes.sql.

## Veredicto

Las redes orgánicas ya traen familias, pero por inercia: **14–15 pruebas pagadas al mes desde el enlace de la bio de
Instagram (3–4 % de las pruebas) y ≈ 7 familias nuevas al mes, con £0 de medios**. Es la mitad de lo que trae Google Ads
(29 pruebas en noviembre con £1.500) y más que el email (9). Y se consigue casi sin publicar: 8 reels en 90 días en español,
ninguno en francés desde el 6 de agosto y ninguno en TikTok desde el 10 de julio.

No es un canal todavía porque le faltan las tres cosas que definen uno: medición propia, un ritmo de publicación y una
palanca que se pueda escalar. La palanca con evidencia son las creadoras (los dos reels con más alcance orgánico del
trimestre son de madres en primera persona: 52,6 mil y 18,9 mil vistas frente a 800–2.800 de los propios), no los seguidores:
17.153 seguidores dan 147 vistas por historia.

## 1. Lo que traen hoy (Stripe y base de producción)

Pruebas pagadas por origen, Stripe (Sigma), hora de Londres. Los metadatos de origen existen desde el 15 sep 2026.

| Origen (noviembre 2026) | Pruebas pagadas | % |
| --- | --- | --- |
| Meta Ads | 297 | 60 % |
| Orgánico (búsqueda, marca, asistentes) | 117 | 24 % |
| Google Ads | 29 | 6 % |
| Directo | 25 | 5 % |
| **Instagram, enlace de la bio** (`utm_source=ig`, `utm_content=link_in_bio`) | **15** | **3,0 %** |
| Email (Brevo) | 9 | 2 % |
| ChatGPT (utm) y WhatsApp | 3 | 1 % |
| Total | 495 | |

- Octubre: 14 de 348 (4,0 %). 15–30 sep: 3 (2 de la bio y 1 de ManyChat, el «comenta PRUEBA» del 8 sep).
- Países de las 32 pruebas (15 sep–30 nov): EE. UU. 19, Reino Unido 4, Alemania 3, y una en Dinamarca, Australia, Francia,
  Países Bajos, Suecia y Arabia Saudí. **34 de las 35 reservas son de español**; francés, 1.
- **Conversión a matrícula** (reserva de la base con `sourceId` = pago de Stripe; pruebas hasta el 15 nov, ≥ 18 días de
  margen): **11 de 26 familias (42 %)**; por reserva 13 de 29 (45 %), frente al 38 % de todas las pruebas de checkout directo
  del mismo periodo (384 de 1.013). Familias nuevas: 5 de las pruebas de octubre y 9 de las de noviembre (aún abiertas).
  Muestra pequeña: con 26 familias el 42 % tiene un margen de ± 19 puntos; no se puede afirmar que convierta mejor.
- Quien pulsa la bio compra: 74 sesiones y 14 pruebas en octubre (19 %), 112 y 15 en noviembre (13 %), frente al ≈ 2 % del
  tráfico de anuncios. Es gente que ya ha decidido y pasa por el perfil a comprobar: **el perfil es un escaparate del
  embudo de pago**, no solo un canal propio.

Lo que esta cifra no ve:
- **Linktree (probable fuga):** en julio el Linktree llevaba utm y GA4 contó 154 sesiones y 29 eventos clave; desde agosto
  su primer enlace es `diluu.com/trial-sp` sin utm y GA4 no ve ninguna sesión de Linktree en ningún canal. Es el primer
  enlace de la bio de @diluu.espanol. Lo más probable es que esas visitas caigan hoy en «Directo» (25–30 pruebas al mes).
  No está comprobado: se sabrá al poner el utm.
- Quien ve un reel y luego busca «Diluu» o entra directo cuenta como orgánico o directo. No hay «¿cómo nos conociste?».
- Parte de los clics de la bio vienen de gente que vio un anuncio y entró al perfil. La relación con el gasto de Meta es
  débil (correlación semanal 0,36 y diaria 0,09, sep–nov) y con los días de publicación también (3,9 sesiones al día en
  los tres días tras publicar frente a 3,2 el resto): es un goteo estable de ≈ 3,3 sesiones al día.

## 2. GA4: el canal «Organic Social» no mide redes

Supermetrics GAWA, propiedad 425989233. Sesiones / eventos clave (fiables desde julio de 2026).

| Mes 2026 | Organic Social (GA4) | De ello, bio de Instagram | Linktree | WhatsApp y Trustpilot (mal clasificados) | Pinterest |
| --- | --- | --- | --- | --- | --- |
| Julio | 555 / 87 | 143 / 27 | 154 / 29 | 10 / 0 | 7 / 0 |
| Agosto | 388 / 89 | 86 / 29 | 1 / 0 | 0 | 79 / 0 |
| Septiembre | 498 / 71 | 113 / 36 | 0 | 15 / 5 | 151 / 0 |
| Octubre | 246 / 110 | 74 / 57 | 0 | 29 / 8 | 46 / 0 |
| Noviembre | 497 / 153 | 112 / 78 | 0 | 123 / 5 | 16 / 0 |

- En noviembre, 116 de las 497 sesiones son plantillas y campañas de WhatsApp (`whatsapp / template` y Black Friday) y 7 de
  Trustpilot: la línea «Social orgánico» del registro semanal mezcla cosas que no son redes.
- Pinterest: 299 sesiones en cinco meses, todas a las páginas de mapas, 0 eventos clave. No es captación.
- Facebook orgánico (facebook.com, m., l.): 70–190 sesiones al mes, sobre todo a /spanish-classes-for-kids y /trial-fr, con
  eventos clave (noviembre 41). Sin utm no se distingue lo orgánico de los clics de anuncios sin etiquetar.
- TikTok: 4 sesiones desde la bio en noviembre. En febrero de 2026 hubo 295 en un mes (sin conversiones medibles entonces).
- YouTube: 12 sesiones entre julio y noviembre (análisis del 24 nov).

## 3. Los perfiles (leídos el 3 dic 2026)

| Perfil | Seguidores | Actividad | Lectura |
| --- | --- | --- | --- |
| Instagram @diluu.espanol | 17.153 | 626 publicaciones. Últimos 90 días (4 sep–2 dic): **8 reels y 44 historias**. Reels por mes: jul 7, ago 1, sep 4, oct 3, nov 1 | Audiencia correcta: EE. UU. 30,7 %, Reino Unido 13,7 %, España 6,4 %, Francia 5,3 %, Australia 4,9 %, Alemania 4,7 %; 82 % mujeres, la mitad mujeres de 35–44 |
| Instagram @diluu.francais | 2.914 | 71 publicaciones. **Último reel: 6 ago 2026.** 8 reels en jul–ago, 8 en feb–abr | Funciona como identidad de anuncios: 519 mil vistas en 90 días, 95,2 % de no seguidores; el contenido orgánico más visto tiene 275 vistas |
| Facebook Diluu español | 4.385 | Lo mismo que Instagram, publicado en cruzado | EE. UU. 22,8 %, Reino Unido 17,4 %, Francia 7,3 %; 86 % mujeres |
| TikTok @diluu.espanol | 6.727 (420 mil «me gusta») | 200 vídeos. **Último: 10 jul 2026**; 6 en todo 2026, con 300–2.200 vistas | Un vídeo de enero de 2024 tiene 2,9 M de vistas y otro de enero de 2025, 193 mil: el formato viaja, pero no hay ritmo |
| YouTube Diluu Español | 1,51 mil | 63 vídeos (24 nov) | Tiene su propia prueba aprobada (fase 1 en jun–ago 2027) |
| Pinterest, LinkedIn, X | — | — | Sin papel en la captación |

**Alcance orgánico de @diluu.espanol, 90 días** (Meta Business Suite, pestaña Contenido; orgánico = vistas totales menos
las «from ads»):

| Fecha | Reel | Vistas orgánicas | De anuncios | Interacciones | Seguidores nuevos |
| --- | --- | --- | --- | --- | --- |
| 27 sep | «Que mi hija sea la que…» | 52.567 | 0 | 3.524 | 42 |
| 22 oct | «Hasta regañada salí yo…» | 18.915 | 10.815 | 1.426 | 26 |
| 14 nov | «Siendo mamá latina en Estados Unidos…» | 6.922 | 6.278 | 383 | 6 |
| 27 oct | «A veces esperamos a que sean mayores…» | 2.826 | 0 | 62 | 3 |
| 3 oct | «Definitivamente las clases de español con @diluu…» | 2.150 | 0 | 68 | 1 |
| 9 sep | «Hazte una pregunta clave…» | 1.031 | 19.233 | 283 | 3 |
| 10 sep | «Septiembre tiene una t…» | 940 | 827 | 21 | 0 |
| 8 sep | «Comenta PRUEBA y…» | 801 | 1.877 | 32 | 3 |

- Total: 86 mil vistas orgánicas en 90 días; **el 83 % son dos reels**. Los cinco con más alcance están escritos por una
  madre en primera persona (por el texto parecen colaboraciones con creadoras; no lo he verificado una a una con Daniela).
- Historias: 147 vistas de media (0,9 % de los seguidores) y 2 clics en 44 historias. La base de seguidores está dormida.
- La cuenta en conjunto (con anuncios) tuvo 775,8 mil vistas y 229,3 mil cuentas alcanzadas en Instagram en 90 días: el
  orgánico (86 mil de reels y ≈ 6,5 mil de historias) es ≈ 12 % de lo que se ve de Diluu en Instagram.
- En el mismo periodo, Daniela y Morgane tienen como ritmo 6–8 piezas en español y 3–4 en francés a la semana para
  anuncios (reunión del 29 sep, proyecto FACEBOOK ADS). **La fábrica de vídeo existe; no publica en orgánico.**

## 4. Qué dice esto para 2027

1. **El tamaño realista.** Para ser «un canal» comparable a Google Ads hacen falta ≈ 30 pruebas al mes; para justificar
   una persona dedicada (£1.500–2.000 al mes, hoja de ruta del 2 oct), ≈ 27–30 familias nuevas al mes, es decir ≈ 65–70
   pruebas. 30 familias al mes serían ≈ 10 % de las ≈ 300 familias nuevas mensuales que pide el plan de 6.000 plazas y
   equivalen a ≈ £1.950 al mes de medios a £65. No sustituye a Meta (297 pruebas al mes): diversifica y abarata.
2. **La palanca con evidencia son las creadoras**, y hoy no se pueden medir: sus reels no llevan enlace ni código propio.
   Tras el reel de 52,6 mil vistas hubo 5 pruebas desde la bio en una semana frente a ≈ 3 de media: algo mueve, poco se ve.
3. **Publicar lo que ya se rueda** cuesta minutos por pieza y mantiene el escaparate; por los datos (800–2.800 vistas por
   reel propio) no cabe esperar que por sí solo multiplique las pruebas.
4. **Francés no tiene orgánico.** 1 prueba en dos meses y medio y cuatro meses sin reels, cuando el francés es el 29 % de
   las plazas y Morgane pasa al 70 % de contenido en enero.
5. **La medición es el primer trabajo**: utm en Linktree y en cada bio, enlace por creadora, «¿cómo nos conociste?» en la
   prueba y una definición del canal que no incluya WhatsApp ni Trustpilot.

## Fuentes y límites

- Stripe Sigma (`charges` + `charges_metadata`, cuenta acct_1Om8TdS8nQmVtctK), 1 jul–30 nov 2026, mismos filtros que
  scripts/stripe-semana.sql. Base de producción (`v3-bookings`, solo lectura), leída el 3 dic.
- GA4 por Supermetrics (GAWA), 1 jul 2025–30 nov 2026. Gasto de Meta por día (FA, dos cuentas), 1 sep–30 nov.
- Instagram y Facebook: perfiles públicos, panel profesional de @diluu.francais y Meta Business Suite (activo
  703735490069252) con la sesión de Lucia en Chrome. Instagram Insights sigue fuera de la licencia de Supermetrics.
- TikTok: perfil público; fechas calculadas a partir del id de cada vídeo. Las fechas de los reels de Instagram, igual.
- No medido: visitas al perfil y clics en el enlace de @diluu.espanol (el panel solo estaba abierto en la cuenta francesa:
  2.075 visitas y 249 clics en 90 días), resultado de cada creadora, coste del canje, y el efecto de las redes sobre las
  pruebas que entran como «orgánico» o «directo».
