# Encargo: landing en inglés para principiantes (español, 4–12 años)

**Para quién:** familias de habla inglesa **sin español en casa** que buscan en Google «Spanish classes for kids», «online Spanish for kids», etc.
**Problema:** hoy esas búsquedas llegan a `/trial-sp/?lang=en`, que entera habla de niños bilingües que pierden el español («44 % of bilingual kids…», «why does my child understand Spanish but not speak it?», reseñas de familias hispanas). Esas familias compran la prueba, pero solo 3 de cada 13 se matriculan, frente a 3 de cada 5 en las búsquedas en español.
**Objetivo:** que una familia sin español en casa entienda en 5 segundos que la clase es para su hijo y que no necesita saber español.

Los textos de la página van en inglés porque es lo que verá la familia. Lo marcado **[CONFIRMAR]** es un dato que Lucia o Diluu tienen que validar antes de publicar.

---

## 1. Técnico (lo primero)

- **URL propia:** `diluu.com/trial-sp/beginners/`. Google Ads mandará ahí los grupos de keywords genéricas en inglés.
- **Fuera del reparto A/B por cookie:** que esta URL sirva siempre la misma versión.
- **Solo inglés y renderizada en servidor:** `<html lang="en">`, title, H1 y meta description ya en inglés en el HTML. Sin traducción en el navegador; es lo que hoy retrasa el titular unos 3 s.
- `<title>`: **Spanish Classes for Kids – Beginners Welcome · Ages 4–12 · Diluu**
- Meta description: **Live online Spanish classes for kids aged 4–12. No Spanish at home needed: native teachers, small groups, learning through games. Book a trial class.**
- **Canonical a sí misma.** Hreflang no hace falta (solo hay versión en inglés).
- **El mismo flujo de reserva y la misma medición que `/trial-sp/`:** Stripe, `/thank-you/`, `gclid` y `utm_*` guardados en `tracking.sourceUrl`, y CAPI de Meta. En el `metadata` de Stripe, `landing: '/trial-sp/beginners/'`, para poder comparar.
- **En el formulario de reserva,** el nivel de español viene preseleccionado como «Beginner (no Spanish yet)», pero se puede cambiar.
- **Botón fijo abajo en móvil:** «Book a trial class · {precio en la moneda del visitante}».
- **Objetivo de velocidad:** el titular visible en menos de 2,5 s en móvil.

## 2. Estructura y textos

### Hero
- Etiqueta pequeña: **Live online · Ages 4–12 · Beginners welcome**
- **H1: Spanish for kids — no Spanish at home needed**
- Subtítulo: **Live small-group classes with native teachers. Your child learns through games and songs, and starts speaking from the very first class.**
- Botón: **Book a trial class · $4** (precio en su moneda)
- Debajo del botón: ★★★★★ **Rated 5.0 by 300+ families** · **No commitment**
- Imagen: un niño riéndose delante de la pantalla en plena clase. Mejor una foto que el collage de frases en español del hero actual, porque esas frases no las entiende quien no habla español.

### Bloque 2 — La objeción principal
**H2: "But we don't speak Spanish at home." That's fine.**
Tres puntos con icono:
- **You don't need to speak Spanish.** The teacher does the teaching. You just log your child in.
- **Kids understand from day one.** Teachers use gestures, pictures, songs and games, the same way your child learned their first language.
- **Grouped by age and level.** Your child joins other beginners of the same age, so nobody feels behind. **[CONFIRMAR que hay grupos de principiantes por edad]**

### Bloque 3 — Cómo funciona la prueba
**H2: How the trial class works**
1. **Pick a time** — Monday to Sunday, in your time zone.
2. **Join a live class** — {X} minutes with a native teacher and a small group. **[CONFIRMAR duración y tamaño máximo de grupo]**
3. **Get feedback** — the teacher tells you your child's level and the right group for them. **[CONFIRMAR que se da este feedback]**

Línea final: **One trial class · $4 · no commitment**

### Bloque 4 — Qué aprenden primero
**H2: What your child will learn in the first weeks**
Fila de tarjetas: Greetings & introductions · Numbers & colours · Animals & food · Family & friends · Simple sentences to talk about themselves. **[CONFIRMAR con el temario de principiantes]**
No prometer plazos de fluidez.

### Bloque 5 — Por qué funciona
**H2: Why kids actually enjoy it**
Reutilizar las tarjetas actuales, cambiando el texto «para niños bilingües» por el de principiantes:
- Native teachers from Spain and Latin America, trained to teach kids
- Small groups: every child speaks in every class
- Games, songs and stories: Spanish feels like play, not homework
- Classes 7 days a week, any time zone

### Bloque 6 — Reseñas
**H2: Families who started from zero**
**Hacen falta 3 o 4 reseñas de familias SIN español en casa,** en inglés. Las actuales son todas de familias hispanas y a este público no le sirven. **[CONFIRMAR: Lucia/Operaciones las consiguen; mejor si son reseñas de Google con nombre y ciudad]**
Mientras no las haya, el bloque se queda con la nota global (★ 5.0, 300+ families) y ninguna cita.

### Bloque 7 — Profesores
Igual que ahora (fotos y países), con el texto en inglés.

### Bloque 8 — Preguntas frecuentes
- **My child has never heard Spanish. Is that OK?** Yes. Beginner groups start from zero.
- **Is 4 too young for an online class?** Classes are short, active and built around games. **[CONFIRMAR duración por edad]**
- **What if my child is shy?** Small groups and a patient teacher; nobody is put on the spot.
- **What do we need?** A laptop or tablet with a camera and internet. **[CONFIRMAR plataforma]**
- **Can siblings join together?** **[CONFIRMAR]**
- **What happens after the trial?** You get the teacher's feedback and choose a plan if you want to continue. No commitment.

### Cierre
**H2: Give them a fun start in Spanish**
Botón: **Book a trial class · $4**

## 3. Lo que hay que quitar respecto a `/trial-sp/`
- El dato del «44 % of bilingual kids» y el bloque «Why does my child understand Spanish but not speak it?».
- Las frases sobre raíces, abuelos y familias hispanas en el extranjero.
- Las frases en español sin traducir del hero.

## 4. Cómo se mide (lo hace Lucia en Google Ads, no el desarrollo)
- **Experimento en Google Ads:** la mitad del tráfico del grupo «Inglés - Genérico» va a la nueva landing y la otra mitad a la actual.
- **Comparar:** compra de la prueba por clic y, sobre todo, el % de pruebas que acaban en matrícula. Este dato ya llega a Google Ads como conversión offline.
- **Volumen y duración:** unos 80 clics por semana, así que harán falta de 6 a 8 semanas para tener una lectura.
- **Si gana,** se replica para francés: en inglés, casi todo el público de francés es principiante.
