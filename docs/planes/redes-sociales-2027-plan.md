# Redes sociales como canal de captación en 2027: plan y ficha del experimento

Propuesta de Claude del 3 dic 2026, **pendiente del OK de Lucia**. Datos y fuentes:
docs/analisis/redes-sociales-estado-2026-12-03.md. Consulta de medición: scripts/stripe-redes.sql.
Sustituye a la idea de «90 días de vídeo diario con código en la bio» de la hoja de ruta del 2 oct.
Lo propio de TikTok (formatos, puerta y vuelta a los anuncios) está en docs/planes/tiktok-2027-plan.md.

## De dónde se parte y a dónde se quiere llegar

| | Hoy (oct–nov 2026) | Puerta, marzo 2027 | Objetivo, 4.º trimestre 2027 |
| --- | --- | --- | --- |
| Pruebas pagadas de redes orgánicas al mes (Stripe) | 14–15 | ≥ 40 | ≥ 70 |
| Familias nuevas al mes | ≈ 7 | ≥ 15 | ≥ 30 (≈ 10 % de las familias nuevas) |
| Reels a la semana, español / francés | 0,6 / 0 | 5 / 3 | 5 / 3 |
| Creadoras con enlace propio al mes | 0 medibles | 6 | 10–12 |
| Coste | £0 | ≤ £40 por prueba | ≤ £40 por prueba |

El objetivo de fin de año es una propuesta, no una proyección: no hay ningún dato de Diluu que demuestre que las redes
escalen de 15 a 70 pruebas. Por eso el plan es una prueba de 12 semanas con puerta, y lo de después pide OK nuevo.
30 familias al mes equivalen a ≈ £1.950 de medios al mes a £65; no sustituyen a Meta (297 pruebas en noviembre).

## Ficha del experimento (fase 1)

| Campo | Valor |
| --- | --- |
| Hipótesis | Publicar con ritmo lo que ya se rueda para anuncios y trabajar con creadoras de la diáspora que llevan enlace propio multiplica por 2,5 las pruebas pagadas que llegan desde redes sin pago, a un coste por prueba ≤ £40 |
| Periodo | 5 ene – 28 mar 2027 (12 semanas). Fase 0 de medición y perfiles: del 3 dic al 4 ene, £0 |
| Presupuesto máximo | £1.500 en el trimestre: £900 de creadoras (hasta 6 colaboraciones pagadas, ≤ £150 cada una; el resto en canje), £150 de herramientas (ManyChat y programador de publicaciones) y £450 de reserva. Más el canje: hasta 10 plazas gratis durante el trimestre. Importes sin cotizar |
| Métrica de éxito | En marzo: **≥ 40 pruebas pagadas de redes orgánicas** (Stripe, scripts/stripe-redes.sql) **y** conversión a familia ≥ 38 % (la de todas las pruebas) **y** coste por prueba ≤ £40 (pagos a creadoras + herramientas + £40 por plaza y mes de canje, entre las pruebas de enero a marzo) |
| Lectura intermedia | 15 feb 2027 (seis semanas) |
| Fecha de revisión | 14 abr 2027 (las pruebas de marzo ya tienen ≥ 14 días) |
| Horas estimadas | Daniela ≈ 5 h a la semana, Morgane ≈ 3 h, Lucia ≈ 1 h; Claude prepara calendario, textos y medición |

Si en enero, con el Linktree ya medido, la línea base sale por encima de 30 pruebas al mes, la puerta pasa a ser
«línea base de enero + 20».

## Las cuatro piezas, por orden de evidencia

**1. Medir (fase 0, diciembre).** Sin esto no hay canal que juzgar.
- utm en el enlace de prueba del Linktree y en la bio de cada perfil (`utm_source` = ig, tiktok, youtube o facebook_org;
  `utm_medium=social`; `utm_campaign` = cuenta). TikTok ya lo lleva. Revisar a dónde apunta la bio de @diluu.francais:
  249 clics en 90 días y 1 prueba de francés.
- Enlace propio por creadora: `diluu.com/trial-sp/?utm_source=creadora&utm_medium=social&utm_campaign=<nombre>`.
- «¿Cómo nos conociste?» en el pago de la prueba, guardado en los metadatos de Stripe (ya previsto en la fase 0 de
  YouTube; es el mismo encargo al developer).
- La línea «Social orgánico» del registro semanal pasa a contar pruebas pagadas de Stripe por utm, no sesiones del canal
  «Organic Social» de GA4 (que incluye WhatsApp y Trustpilot). Se anotan también reels publicados por cuenta.
- Lectura mensual de Instagram Insights por Chrome (visitas al perfil, clics en el enlace, vistas orgánicas): Supermetrics
  no lo incluye.

**2. Creadoras con enlace (la palanca).** Los dos reels con más alcance orgánico del trimestre son de madres en primera
persona (52,6 mil y 18,9 mil vistas; los propios, 800–2.800).
- Daniela trae en diciembre la lista de las creadoras ya en canje (Laura Woodard, Andy, Noelia y las demás) con lo que
  publicó cada una; se cruza con las pruebas de la semana siguiente para elegir con quién repetir.
- Enero–marzo: 4 colaboraciones al mes en español (EE. UU. y Reino Unido) y 2 en francés (Reino Unido, Irlanda,
  Australia), como publicación conjunta con la cuenta de Diluu y con su enlace en la bio o en historias.
- Regla: canje por defecto; pago ≤ £150 solo a quien ya haya traído pruebas. Una creadora con 0 pruebas a los 14 días no
  repite. Las que traigan ≥ 5 pruebas pasan a anuncio de colaboración desde su perfil (proceso del 15 oct en el proyecto
  FACEBOOK ADS), con el presupuesto y las reglas de Meta, no con el de este plan.

**3. Publicar lo que ya se rueda.** Daniela y Morgane producen 6–8 piezas en español y 3–4 en francés a la semana para
anuncios y en orgánico salen 0,6 y 0.
- Español: 5 reels a la semana, el mismo fichero en Instagram, Facebook, TikTok y YouTube Shorts. Francés: 3 a la semana
  en Instagram y Facebook. No se produce nada nuevo para orgánico: sale del tracker de creatividades, incluidas las
  piezas que no pasaron el cribado de anuncios.
- Cada reel con llamada a comentar una palabra y respuesta automática por mensaje con el enlace (ManyChat): la prueba
  del 8 sep dio 10 sesiones, 7 eventos clave y 1 prueba pagada con 801 vistas orgánicas. Muestra mínima; se mide.
- Historias con enlace dos veces por semana (plazas libres, testimonio de la semana).
  **18 dic (Lucia):** el testimonio en historias es fijo, una vez por semana; se sigue en el gestor de contenido
  (fijo de cada semana, pilar «Testimonios», con enlace medido a la prueba).
- Expectativa honesta: por sí solo esto no multiplica las pruebas; mantiene vivo el escaparate por el que pasa quien
  viene de un anuncio (el 13–19 % de quien pulsa la bio paga la prueba) y da de comer a las colaboraciones.

**4. El perfil como página de venta.** Bio con una sola promesa y un enlace medido, tres publicaciones fijadas (qué es
Diluu, un testimonio con progreso concreto, cómo es una clase), destacados al día (hoy «Música» enlaza a un perfil de
Spotify con la marca HeySpanish) y Linktree reducido a prueba, comunidad de WhatsApp y web. En francés, quitar «FLE» de
la bio si Lucia lo confirma: Diluu vende francés para hijos de familias francófonas, no francés como lengua extranjera.

## Qué no se hace

- No se persiguen seguidores: 17.153 dan 147 vistas por historia.
- Ni Pinterest (299 sesiones en cinco meses, 0 eventos clave), ni X, ni LinkedIn.
- No se abren cuentas de portugués hasta su revisión del 6 abr; en enero portugués usa las cuentas de español.
- No se contrata a nadie en el primer semestre: una persona de £1.500–2.000 al mes pide ≈ 27–30 familias al mes, cuatro
  veces lo de hoy.
- No se pagan vídeos sueltos a creadoras sin enlace propio ni se paga por alcance.

## Calendario

| Cuándo | Qué | Quién |
| --- | --- | --- |
| 3–19 dic | utm en Linktree y bios; enlace por creadora; encargo de «¿cómo nos conociste?»; lista de creadoras con resultados; perfiles (bio, fijados, destacados); elegir programador y ManyChat | Lucia y Claude; Daniela; developer |
| 22 dic–4 ene | Pausa de clases. Calendario de las 12 semanas sacado del tracker; primeras 6 colaboraciones cerradas | Claude; Daniela y Morgane |
| 5 ene | Arranca la fase 1, con la campaña de enero | Daniela y Morgane |
| Cada lunes | Pruebas pagadas de redes, reels publicados y colaboraciones, en el registro semanal | Claude |
| 1 feb | Línea base de enero ya con Linktree medido; se confirma o se ajusta la puerta | Claude |
| 15 feb | Lectura intermedia. Si van menos de 20 pruebas al mes y las vistas orgánicas no doblan las del 4.º trimestre de 2026 (86 mil en 90 días): 3 reels a la semana y el tiempo, a creadoras | Lucia |
| 14 abr | Revisión de la puerta | Lucia |

## Qué se decide el 14 de abril

- **Cumple las tres condiciones:** fase 2 de abril a septiembre, con OK nuevo: 10–12 creadoras al mes, hasta £1.500 al mes,
  historias y plantillas para que las familias compartan su código de referidos, y test de grupos de Facebook de familias
  de diáspora. Contratar se mira solo si en junio hay ≥ 60 pruebas al mes.
- **≥ 40 pruebas pero a más de £40:** se queda lo que salga gratis (publicación y canje) y se cortan los pagos.
- **Entre 25 y 40 pruebas:** las redes se quedan como escaparate y cantera de creatividades (MANTENER), con 3 reels a la
  semana y sin presupuesto.
- **Menos de 25:** se vuelve al mínimo y el tiempo de Daniela y Morgane vuelve entero a los anuncios.

## Riesgos y supuestos

- El tiempo de Daniela: en anuncios el cuello de botella son los ganadores, no el volumen. Si las 5 horas semanales
  quitan piezas al cribado de Meta, manda Meta.
- Atribución: una parte de los clics de la bio la provocan los anuncios, y una parte de lo que provocan las redes entra
  como orgánico o directo. El «¿cómo nos conociste?» es lo único que lo acota.
- Supuestos sin dato: tarifa de las creadoras, precio de las herramientas, coste real del canje (se valora a £40 por plaza
  y mes, el ingreso medio; el coste marginal es menor si el grupo tiene hueco) y que las creadoras acepten enlace propio.
- Ninguna lectura con menos de 14 días de datos. Publicar en las cuentas, escribir a creadoras o instalar ManyChat se
  hace solo con el OK explícito de Lucia.
