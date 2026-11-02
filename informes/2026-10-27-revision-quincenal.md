# Revisión quincenal Google Ads: keywords y anuncios (27-oct-2026)

Ventana: 30 días (27 sep–26 oct). Cuenta 4584208097, GBP. Conversión = "Purchase (diluu.com/thank-you)" (la primaria). Solo lectura: no he cambiado nada en la cuenta.

## Resumen

Ninguna keyword activa tiene un CPA por encima de £90 con 2 o más conversiones. Hay una sola keyword activa que gasta más de £60 sin convertir: "learn french for kids" (£63, nivel de calidad 1). Antes fue la mejor de Francés, así que propongo pasarla a exacta y darle titulares con su texto, no pausarla. El nivel de calidad no se ha movido en dos semanas (ver la comparación con el 12–14 oct). Sin embargo, **el arreglo de desarrollo ya está publicado**: `/trial-sp/?lang=en` y `/trial-fr/?lang=en` sirven ya el HTML en inglés (`<html lang="en" data-prerender="en">`, título y meta en inglés). Google tarda varias semanas en recalcular la experiencia de página de destino, así que lo vuelvo a mirar el 10-nov. Los anuncios están casi todos en calidad "Good" o "Excellent". Supermetrics devuelve "Not applicable" en el rendimiento por recurso, así que he marcado los titulares flojos por su CTR.

## Keywords problemáticas (30 días)

| Campaña / grupo | Keyword (concordancia) | Gasto | Clics | Conv. | CPA | QS | Qué hacer |
|---|---|---|---|---|---|---|---|
| Francés - idioma Inglés / Estándar | learn french for kids (frase) | £63,03 | 42 | 0 | — | 1 | **Pasar a exacta + titulares con "Learn French"**. No pausar: es la keyword con más conversiones de Francés desde julio (9). Además estuvo borrada del 12 al 19-oct por el incidente |
| keywords ES / Inglés | Spanish course for kids (frase) | £80,92 | 45 | 0 | — | 4 | Nada: el grupo antiguo no tiene impresiones desde hace 14 días (ese gasto es de principios de octubre) |
| EE. UU. exacta / Online - EN | learn spanish online for kids (exacta) | £74,80 | 21 | 0 | — | — | Nada: la campaña está pausada desde el 19-oct |
| *Vigilar:* Francés / Estándar | french lessons for kids (frase) | £95,10 | 50 | 1 | £95,10 | 5 | No llega al criterio (solo 1 conv.). Si a 9-nov sigue con 1 conversión, pasarla a exacta |

No hay ninguna con CPA > £90 y ≥ 2 conversiones. Las que más convierten van bien: "Spanish course for kids" (keywords EN) £214 / 6 conv. = £35,7; "french for kids" £66,8 / 2 = £33,4; "español para niños" £115,6 / 2 = £57,8.

## Nivel de calidad: las 15 keywords con más gasto

CTR esp. = CTR esperado; Relev. = relevancia del anuncio; Landing = experiencia de página de destino. ↑ = por encima de la media, = = en la media, ↓ = por debajo de la media. Cuota = cuota de impresiones de búsqueda.

| # | Campaña / grupo | Keyword | Gasto | QS | CTR esp. | Relev. | Landing | CPC | Cuota | 12–14 oct |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | keywords EN / Genérico | Spanish course for kids | £214,24 | 4 | = | = | ↓ | £1,80 | 39,3 % | 4 (igual) |
| 2 | keywords ES / Español | español para niños | £115,60 | 5 | = | ↑ | ↓ | £2,10 | 56,7 % | 5 (igual) |
| 3 | Francés / Estándar | french lessons for kids | £95,10 | 5 | = | ↑ | ↓ | £1,90 | 40,1 % | 5 (igual) |
| 4 | keywords ES / Inglés (sin servir) | Spanish course for kids | £80,92 | 4 | = | = | ↓ | £1,80 | 38,9 % | — |
| 5 | EE. UU. / Online - EN (pausada) | learn spanish online for kids | £74,80 | — | | | | £3,56 | 13,7 % | — |
| 6 | Francés / Estándar | french for kids | £66,83 | 5 | = | ↑ | ↓ | £1,97 | 34,2 % | 5 (igual) |
| 7 | Francés / Estándar | learn french for kids | £63,03 | **1** | ↓ | ↓ | ↓ | £1,50 | 32,0 % | 1 (igual; también el 23-oct) |
| 8 | EE. UU. / Online - EN (pausada) | spanish classes for kids online | £37,63 | 5 | = | ↓ | = | £3,42 | 19,6 % | 3 |
| 9 | Francés / Online | online french lessons for children | £36,96 | 5 | ↓ | ↑ | = | £1,76 | 47,5 % | sin nota → 5 |
| 10 | keywords EN / Online | online spanish classes for kids | £25,12 | 4 | ↓ | = | = | £3,14 | 57,8 % | — |
| 11 | Francés / Online | french classes online for kids (exacta) | £24,58 | 7 | = | ↑ | = | £3,51 | 41,2 % | — |
| 12 | Francés FR / Enfants en ligne | cours de français pour enfants | £23,83 | — | | | | £1,70 | 41,0 % | nueva |
| 13 | EE. UU. (keyword eliminada) | online spanish lessons for kids | £23,19 | — | | | | £2,90 | 15,2 % | — |
| 14 | keywords EN / Genérico | learn Spanish for kids | £19,66 | **2** | ↓ | = | ↓ | £0,89 | 23,0 % | 2 (igual) |
| 15 | keywords EN / Online | online spanish lessons for kids | £19,51 | 6 | = | = | = | £3,25 | 36,3 % | 6 (igual) |

Comparación: no hay revisión quincenal anterior. He comparado con la nota histórica de Google del 12–14 oct y con el análisis del 23-oct. En dos semanas no ha mejorado ninguna nota. Hay un cambio menor a peor: "online french lessons for kids" (Francés/Online) baja de 5 a 4, aunque su componente de landing pasa de "por encima de la media" a "en la media".

**Experiencia de página de destino: todavía no se nota mejora.** Hay dos datos que importan:
1. El arreglo ya está en producción: las URL con `?lang=en` devuelven el HTML prerenderizado en inglés. Google suele tardar 2–4 semanas en recalcular este componente. Conviene preguntar a Daniel qué día lo publicó para saber desde cuándo contar.
2. La landing en inglés no lo explica todo. Las keywords de los grupos **Online** van a la misma URL (`/trial-sp/?lang=en`, `/trial-fr/?lang=en`) y sacan landing "en la media". En cambio, las de Genérico y Estándar ("course", "learn", "lessons") sacan "por debajo de la media". Y "español para niños", que va a la landing en español sin `lang`, también sale "por debajo de la media". Una parte es, por tanto, que la página encaje con lo que se busca: la página habla de "trial class" y "online classes", no de "course" ni de "learn". Si a 10-nov no ha mejorado, el siguiente paso es la variante de landing para principiantes que ya está encargada, cuando termine el test A/B el 5-nov.

## Anuncios (RSA, 30 días)

| Campaña / grupo | Impr. | CTR | Conv. | Calidad del anuncio |
|---|---|---|---|---|
| keywords EN / Genérico | 3.097 | 4,6 % | 6 | Excellent |
| Francés / Estándar | 2.231 | 6,1 % | 3 | Good |
| Francés / Online | 1.437 | 4,0 % | 1 | Good |
| keywords ES / Inglés (sin servir) | 897 | 6,1 % | 0 | Excellent |
| keywords EN / Online | 811 | 4,6 % | 1 | Excellent |
| keywords ES / Español | 692 | 10,3 % | 2 | Excellent |
| EE. UU. / Online - EN (pausada) | 433 | 9,7 % | 0 | Excellent |
| Marca / Marca | 320 | 38,4 % | 8 | Average |
| Francés FR / Enfants en ligne | 81 | 17,3 % | 0 | Average |
| keywords EN / Heritage | 78 | 6,4 % | 0 | Excellent |
| Marca / Marca - Francés | 66 | 36,4 % | 2,74 | Average |

**Rendimiento por recurso:** Supermetrics devuelve `assetPerformanceLabel` = "Not applicable" en todos los recursos, así que no puedo listar los "Low" de Google. Puedes verlos en la interfaz (Anuncios > el anuncio > Ver detalles de recursos). Como sustituto, he comparado el CTR de cada titular con el CTR del anuncio. Ojo: es una aproximación, porque Google reparte cada clic entre todos los titulares que se mostraron juntos.

| Grupo | Titular flojo (impr. / CTR) | CTR del anuncio | Sustituto propuesto (≤ 30 caracteres) |
|---|---|---|---|
| Francés / Estándar | Rated 5 Stars by 200+ Families (79 / 3,8 %) | 6,1 % | **Learn French for Kids** (21) |
| Francés / Estándar | Keep French Alive at Home (473 / 4,0 %) | 6,1 % | **French for Kids, Ages 4-12** (26) |
| Francés / Online | Keep French Alive at Home (732 / 2,6 %) | 4,0 % | **Learn French Online for Kids** (28) |
| Francés / Online | For Bilingual & Expat Kids (99 / 3,0 %) | 4,0 % | **Online French Lessons for Kids** (30) |
| keywords EN / Online | Virtual Spanish Classes (41 / 0 %) | 4,6 % | **Learn Spanish Online for Kids** (29) |
| keywords EN / Online | Your Child Learns Spanish (53 / 3,8 %) | 4,6 % | **Online Spanish Course for Kids** (30) |
| keywords EN / Genérico | Your Child Learns Spanish (102 / 1,0 %) | 4,6 % | **Spanish Course for Kids** (23) |
| keywords EN / Genérico | Native Spanish Teachers (108 / 1,9 %) | 4,6 % | **Learn Spanish for Kids 4-12** (27) |

Por qué: en el grupo Estándar de Francés ningún titular dice "Learn French". Por eso "learn french for kids" tiene la relevancia del anuncio "por debajo de la media". "Spanish course for kids", la keyword que más gasta, tampoco tiene un titular con "course". En Genérico, el titular "Learn Spanish for Kids" ya tiene el mejor CTR del grupo (7,7 %): repetir la keyword funciona.

## Recomendaciones de Google

- **"Improve responsive search ad", en Búsqueda - Francés - idioma Inglés: tiene sentido.** Coincide con los titulares de arriba (los dos grupos de Francés están en "Good"). Mejor aplicarla con nuestros titulares que con los que sugiere Google.
- **"Switch to Target CPA bidding", en Marca - Diluu: ignorar.** Marca va a CPC manual £0,65 con la regla de cuota (< 80 % → £0,75). Con unas 9 conversiones al mes, un CPA objetivo subiría el CPC sin ganar volumen, porque la marca está limitada por la demanda.

## Acciones propuestas (pendientes de tu aprobación)

1. **"learn french for kids": añadirla en exacta en Francés/Estándar y pausar la versión en frase.** Dato: £63, 42 clics, 0 conversiones en 30 días; nivel de calidad 1 con los tres componentes por debajo de la media; 9 conversiones desde julio. La alta se hace con `add_keywords` y después se revisa el grupo (regla del incidente del 12-oct).
2. **Francés/Estándar y Francés/Online: cambiar 2 titulares en cada anuncio por los de la tabla.** Así también queda resuelta la recomendación de Google. Dato: ningún titular con "Learn French"; los titulares sustituidos tienen entre 2,6 % y 4,0 % de CTR, frente a 4,0–6,1 % del anuncio.
3. **keywords EN/Genérico y /Online: cambiar 2 titulares en cada uno** ("Spanish Course for Kids", "Learn Spanish for Kids 4-12", "Learn Spanish Online for Kids", "Online Spanish Course for Kids"). Dato: "Spanish course for kids" gasta £214 con relevancia solo en la media; "online spanish course for kids" tiene QS 2; "Virtual Spanish Classes" tiene 0 clics.
4. **Preguntar a Daniel qué día publicó el HTML en inglés de las landings y volver a mirar la experiencia de página de destino el 10-nov.** Dato: el arreglo ya está en producción, pero las notas son iguales que el 12-oct; los grupos Online, con la misma URL, ya sacan "en la media".
5. **"french lessons for kids": vigilarla y pasarla a exacta el 9-nov si sigue con 1 conversión.** Dato: £95,10 y 50 clics por 1 conversión.
6. **Ignorar el CPA objetivo que Google recomienda para Marca.** Dato: CPC manual con regla de cuota; la marca está limitada por la demanda, no por la puja.

## Cambios aplicados el 29-oct-2026 (aprobados por Lucia)

Todo con `manage_campaign`; grupo Estándar de Francés releído después de escribir (5 keywords positivas y 52 negativas intactas). Los cuatro anuncios se actualizaron en sitio: conservan id e historial.

1. Francés / Estándar (169884148547): añadida `[learn french for kids]` exacta con `add_keywords`; quitada la versión en frase con `remove_keywords` (la API no pausa keywords, solo las quita). La exacta puja con la cartera (tCPA £55), sin puja propia.
2. Francés / Estándar, anuncio 825414114943: "Rated 5 Stars by 200+ Families" → **Learn French for Kids**; "Keep French Alive at Home" → **French for Kids, Ages 4-12**.
3. Francés / Online, anuncio 827021173394: "Keep French Alive at Home" → **Learn French Online for Kids**; "For Bilingual & Expat Kids" → **Online French Lessons for Kids**.
4. keywords EN / Genérico, anuncio 827020836701: "Your Child Learns Spanish" → **Spanish Course for Kids**; "Native Spanish Teachers" → **Learn Spanish for Kids 4-12**.
5. keywords EN / Online, anuncio 827020857284: "Virtual Spanish Classes" → **Learn Spanish Online for Kids**; "Your Child Learns Spanish" → **Online Spanish Course for Kids**.

Sin cambios: "french lessons for kids" (vigilar hasta el 9-nov) y Marca (se ignora el CPA objetivo que recomienda Google).

**Hallazgo:** el grupo keywords EN / "Inglés - Genérico" (201239298656) está en PAUSED a 29-oct (el 27-oct servía). No se ha tocado su estado desde aquí; sus titulares se han cambiado igualmente para que esté listo si se reactiva.

## Grupo keywords EN / "Inglés - Genérico": qué pasó (30-oct)

- El 29-oct el grupo apareció en pausa y Lucia dijo que no lo había pausado. El historial de Google muestra el cambio el 27-oct a las 02:39 UTC con la identidad del conector (evento 760985).
- Revisada la transcripción de la sesión del 27-oct: **la pausa sí la aprobó Lucia**. Tras pedir que se le explicara mejor el punto 5 del informe semanal, respondió «vale entonces mejor pausamos hoy» (1 matrícula de 7 pruebas en 90 días; ~£350 por matrícula frente a ~£180 en keywords ES). La sesión la aplicó y lo anotó en el contexto de la tarea semanal.
- Error del 30-oct: antes de comprobar la transcripción, el grupo se **reactivó** por la mañana dando por hecho que la pausa no estaba autorizada. Estuvo activo unas horas con el presupuesto de £10/día de la campaña. Lucia confirmó volver a pausarlo: **pausado de nuevo el 30-oct** (verificado en la respuesta). Queda como el 27-oct, con los titulares nuevos guardados por si se reactiva.
- Regla que queda: antes de revertir cualquier cambio «desconocido», buscar primero en el historial de Google y en las transcripciones de sesiones quién lo hizo y con qué aprobación. Y el contexto de la tarea semanal ahora dice que la ejecución automática no usa manage_campaign y comprueba el historial de cambios de la semana.
