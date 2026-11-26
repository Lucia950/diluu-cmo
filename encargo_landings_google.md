# Encargo: familia de landings de búsqueda para Google Ads

**Fecha:** 9-nov-2026 · **Pide:** Lucia (Google Ads) · **Para:** desarrollo (Daniel)

## 0. Por qué landings nuevas y no retocar las actuales

`/trial-sp/` y `/trial-fr/` funcionan bien para Facebook y **no se tocan**. En Google el visitante llega habiendo buscado algo concreto ("online Spanish classes for kids", "clases de español para niños"…) y Google puntúa la página por lo bien que responde a esa búsqueda. Hoy el componente "experiencia de la página de destino" del nivel de calidad está en **"por debajo de la media"** en las keywords que más gastan (*Spanish course for kids* nivel 4, *learn Spanish for kids* nivel 2, *español para niños* nivel 5, *french for kids / learn french for kids / french lessons for kids*). Subir de nivel 4 a 7 suele bajar el CPC un 30–40 % con la misma posición.

Queremos **una plantilla, cinco páginas**: misma estructura, mismo flujo de reserva y misma medición que las landings actuales, con el texto de cada una pegado a lo que busca su grupo de anuncios. La landing de principiantes ya encargada (`encargo_landing_principiantes.md`) es la primera de la familia; este documento la enmarca y añade las otras cuatro.

## 1. Las cinco páginas

| # | URL | Idioma de la página | Grupo(s) de anuncios que la usan | Búsqueda típica |
|---|---|---|---|---|
| A | `/trial-sp/beginners/` | inglés | keywords EN / Inglés - Genérico | spanish course for kids, learn spanish for kids |
| B | `/trial-sp/online/` | inglés | keywords EN / Inglés - Online · Inglés - Heritage (con `?h=bilingual`) | online spanish classes for kids, spanish for bilingual children |
| C | `/trial-sp/es/` | español | keywords ES / Español | clases de español online para niños, español para niños |
| D | `/trial-fr/online/` | inglés | Francés - idioma Inglés / Estándar (con `?h=kids`) y Online | french lessons for kids, online french classes for kids |
| E | `/trial-fr/fr/` | francés | Francés - keywords FR / Enfants en ligne | cours de français pour enfants en ligne |

A ya está especificada en `encargo_landing_principiantes.md`; lo de abajo aplica también a ella salvo que ese documento diga otra cosa.

## 2. Técnico (común a las cinco)

- **Renderizado en servidor en el idioma de la página**: `<html lang="…">`, `<title>`, H1, subtítulo y meta description ya en el HTML. Nada de traducir en el navegador (hoy el titular de `/trial-sp/?lang=en` tarda ~3 s en aparecer por eso). Objetivo: titular visible en **< 2,5 s en móvil** (LCP).
- **Fuera del reparto A/B por cookie**: cada URL sirve siempre la misma versión.
- **`<meta name="robots" content="noindex,follow">`** en las cinco: son páginas de pago, no queremos que compitan en SEO con las páginas públicas (`/es/clases-de-espanol-para-ninos-online/`, etc.). A Google Ads no le afecta.
- **Canonical a sí misma**; sin hreflang.
- **Parámetro de titular `?h=`** con lista cerrada por página (tabla del punto 3). Cambia solo H1 y subtítulo; cualquier valor fuera de la lista → titular por defecto. No afecta a la cookie ni a la medición.
- **Mismo flujo de reserva y misma medición** que `/trial-sp/`: Stripe, `/thank-you/`, `gclid`/`gbraid`/`wbraid` y `utm_*` guardados en `tracking.sourceUrl`, CAPI de Meta. En el `metadata` de Stripe, `landing: '<ruta>'` (p. ej. `/trial-sp/online/`) para comparar en producción.
- **Botón de reserva fijo abajo en móvil**: "{CTA} · {precio en la moneda del visitante}".
- **Precio**: siempre el de la prueba en la moneda del visitante (hoy ~$4 / £3 / 3 €). Nunca "€3" fijo.
- Peso: la plantilla actual pesa 80–95 KB de HTML; aceptable, pero sin añadir librerías.

## 3. Textos por página

Reglas: H1 con la búsqueda principal; subtítulo con la promesa (profes nativos, grupos pequeños, en directo); un solo CTA ("Book a trial class" / "Reserva una clase de prueba" / "Réservez un cours d'essai"); nada de frases en otro idioma sin traducir en el hero. Lo marcado **[CONFIRMAR]** lo valida Lucia/Operaciones.

### A · `/trial-sp/beginners/` (inglés, principiantes)
Ver `encargo_landing_principiantes.md`. `?h=`: `beginners` (por defecto) · `course` → H1 *Spanish course for kids — beginners welcome*.

### B · `/trial-sp/online/` (inglés, bilingües y heritage)
- `<title>`: **Online Spanish Classes for Kids 4–12 · Live, Small Groups | Diluu**
- Meta: **Live online Spanish classes for kids aged 4–12. Native teachers, groups of 4, classes 7 days a week in your time zone. Book a trial class.**
- H1 por defecto (`?h=online`): **Online Spanish classes for kids** · Subtítulo: *Live small-group classes with native teachers, 7 days a week, in your time zone.*
- `?h=bilingual`: **Spanish classes for bilingual kids** · *Your child understands Spanish but won't speak it? Our live classes get them talking.*
- `?h=lessons`: **Online Spanish lessons for kids** · mismo subtítulo que `online`.
- Bloque propio: "Why online works for kids" (en directo, cámara encendida, máximo 4 por grupo **[CONFIRMAR]**, el niño habla en cada clase).
- Reseñas: las actuales de familias hispanas sirven aquí.

### C · `/trial-sp/es/` (español, familias hispanohablantes fuera de un país de habla hispana)
- `<title>`: **Clases de español online para niños de 4 a 12 años · En vivo | Diluu**
- Meta: **Clases de español online para niños de 4 a 12 años que crecen fuera de un entorno hispanohablante. Profesores nativos, grupos pequeños, horarios en tu zona horaria. Reserva una clase de prueba.**
- H1 por defecto (`?h=clases`): **Clases de español online para niños** · Subtítulo: *Cuando se divierten, lo hablan. Clases en vivo, en grupos pequeños y con profesores nativos.*
- `?h=bilingue`: **Español para niños bilingües** · *¿Tu hijo entiende español pero no lo habla? Nuestras clases lo sueltan a hablar.*
- `?h=curso`: **Curso de español online para niños** · mismo subtítulo que `clases`.
- Es la que más se parece a `/trial-sp/` actual; puede partir de su contenido en español, pero renderizado en servidor y con los titulares de arriba.

### D · `/trial-fr/online/` (inglés, francés para niños)
- `<title>`: **Online French Classes for Kids 4–12 · Live, Native Teachers | Diluu**
- Meta: **Live online French classes for kids aged 4–12. Native French teachers, small groups, lessons 7 days a week. Book a trial class.**
- H1 por defecto (`?h=online`): **Online French classes for kids** · Subtítulo: *Live small-group lessons with native French teachers, 7 days a week.*
- `?h=kids`: **French lessons for kids** · *Live, small groups, native teachers. Your child speaks from the first class.*
- `?h=learn`: **Learn French for kids — live online lessons** · mismo subtítulo que `kids`.
- Público mayoritariamente principiante o con un progenitor francófono: dos variantes de bloque 2 ("No French at home? That's fine" / "Keeping French alive at home"). **[CONFIRMAR cuál por defecto]**
- Reseñas: hacen falta 3–4 de familias de francés, en inglés **[CONFIRMAR]**; mientras, solo la nota global.

### E · `/trial-fr/fr/` (francés, familias francófonas en el extranjero)
- `<title>`: **Cours de français en ligne pour enfants de 4 à 12 ans · En direct | Diluu**
- Meta: **Cours de français en ligne pour enfants de 4 à 12 ans qui grandissent hors d'un pays francophone. Professeurs natifs, petits groupes, horaires dans votre fuseau. Réservez un cours d'essai.**
- H1 por defecto (`?h=cours`): **Cours de français en ligne pour enfants** · Subtítulo: *Quand ils s'amusent, ils le parlent. Cours en direct, petits groupes, professeurs natifs.*
- `?h=bilingue`: **Français pour enfants bilingues** · *Votre enfant comprend le français mais ne le parle pas ? Nos cours le font parler.*
- Reseñas en francés **[CONFIRMAR si hay]**; si no, nota global.

## 4. Estructura común (misma plantilla)

1. **Hero**: etiqueta pequeña (*Live online · Ages 4–12*), H1, subtítulo, botón CTA con precio, ★ nota y nº de familias, imagen de un niño en clase (sin texto encima).
2. **Tres puntos de confianza** con icono (profesores nativos · grupos de máx. 4 **[CONFIRMAR]** · 7 días a la semana en tu zona horaria).
3. **Cómo funciona la prueba** (3 pasos) + línea *una clase de prueba · {precio} · sin compromiso*.
4. **Bloque de objeción** según público (principiantes: "no hablamos español en casa"; bilingües: "entiende pero no habla").
5. **Qué aprenden las primeras semanas** (tarjetas) **[CONFIRMAR con temario]**.
6. **Por qué les gusta** (4 tarjetas actuales).
7. **Reseñas** (por público; si no hay, solo nota global).
8. **Profesores** (como ahora).
9. **FAQ** (6 preguntas; las del encargo de principiantes como base, adaptadas por página).
10. **Cierre** con CTA.

## 5. Cómo lo medimos (lo hace Lucia en Google Ads)

- **Experimento de Google Ads por grupo de anuncios**: 50 % del tráfico a la landing nueva, 50 % a la actual, 6–8 semanas (unos 80 clics/semana por grupo).
- Métricas: compra de prueba por clic, **% de pruebas que acaban en matrícula** (llega como conversión offline), nivel de calidad del componente de landing (de "por debajo de la media" a "media"/"por encima").
- Producción: `metadata.landing` en Stripe y `tracking.sourceUrl` permiten comparar por landing sin tocar Google.
- Si una página gana, pasa a ser la URL final de su grupo y se retira la actual **solo para Google**; Facebook sigue en `/trial-sp/` y `/trial-fr/`.

## 6. Orden y entrega

1. **A** (ya en marcha) → 2. **B** y **C** (español, donde está el gasto) → 3. **D** → 4. **E**.
Entrega por página: URL en staging para revisar en móvil, y un pedido de prueba desde esa URL que llegue a Mongo con `tracking.sourceUrl` completo y `metadata.landing`.
