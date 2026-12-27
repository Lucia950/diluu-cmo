---
name: redes-mensual
description: Revisión mensual de las redes orgánicas de español de Diluu (día 1 de cada mes, sobre el mes anterior). Métricas de Instagram, Facebook y TikTok, pruebas pagadas desde redes frente al objetivo de 50 al mes, qué contenido funcionó y si hay algún reel que convenga volver a publicar. Úsala cuando la lance la tarea programada «redes-revision-mensual» o cuando Lucia pida «la revisión mensual de redes» o pregunte qué reel se puede republicar.
---

# Revisión mensual de redes orgánicas

Pedida por Lucia el 22 dic 2026. Corre el día 1 sobre el mes anterior completo. Solo lectura en redes: no se publica,
programa ni borra nada. Lo único que se escribe es el registro del repo.

Objetivo del canal (Lucia, 20 dic 2026): **50 pruebas pagadas al mes desde redes**, sumando Instagram, Facebook y
TikTok. Familias y piezas publicadas son dato, no objetivo. Solo las redes de español.

## 1. Datos

1. **Pruebas pagadas desde redes** del mes: `scripts/stripe-redes.sql` por Stripe Sigma (conector de Stripe,
   `stripe_analytics`), con las fechas del mes. Total, por fuente (`bio`, `comentario`, `creadora`, `tiktok`, `youtube`)
   y por pieza (`utm_content` = id de la pieza). Compara con el mes anterior y con el objetivo de 50.
2. **Instagram** (@diluu.espanol): Supermetrics `data_query`, ds_id `IGI`, cuenta `17841414941035664`,
   `settings: {"report_type": "AccountMedia"}`, dos consultas: el mes cerrado y los últimos 12 meses. Campos
   `timestamp, media_product_type, media_permalink, media_caption, media_views, media_reach, interactions, media_saved,
   media_shares, media_follows`. Seguidores al cierre si el informe de cuenta lo da.
3. **Facebook** (página «Diluu español», ds_id `FB`, `703735490069252`) y **TikTok** (ds_id `TIKBA`, `diluu.espanol`):
   publicaciones del mes con vistas e interacciones. Los campos, con `field_discovery`. Si una fuente no responde, se
   dice «sin dato» y por qué; no se sustituye por Chrome.
4. **Gestor «Contenido orgánico de Diluu»** (slug `34ac9750-2098-439c-8276-287c42657f60`): `db_list` de `piezas` con
   `as_file: true`. De cada pieza del mes: `pilar`, `formato`, `cta`, `origen`, `vistas`, `vistasAds`, `pruebas`.

## 2. Qué tiene que decir

1. **El mes en una línea:** pruebas pagadas desde redes frente a 50 y frente al mes anterior.
2. **Por red:** piezas publicadas, mediana de vistas, la mejor y la peor pieza, seguidores. Instagram frente a su
   mediana de 12 meses.
3. **Qué funcionó:** por pilar, formato y llamada a la acción (mediana de vistas, comentarios y pruebas). Con menos de
   4 piezas en un grupo, se dice que la muestra no da para concluir.
4. **Reels para volver a publicar** (lo pide Lucia: cada mes, decir si hay alguno). Candidato = reel de los últimos
   12 meses que cumple todo esto:
   - vistas orgánicas ≥ 3 veces la mediana de los reels de la cuenta en esos 12 meses (si se usó como anuncio, se
     restan las vistas de anuncio; si no se pueden separar, se dice);
   - publicado hace 60 días o más y no republicado en los últimos 6 meses;
   - sin fecha ni promoción caducada en el vídeo o en el texto;
   - si es de una creadora, se avisa de que hace falta su permiso; una colaboración que la creadora publicó
     etiquetando a Diluu no se vuelve a subir (regla de Lucia, 20 dic 2026).
   Como mucho dos al mes, con su enlace, sus vistas, la fecha de la primera publicación y un hueco propuesto en el
   calendario del gestor. Si no hay ninguno, se dice «ninguno este mes» y cuál es el que más cerca está.
   Los umbrales (3 veces, 60 días, 6 meses, dos al mes) los puso Claude el 22 dic 2026, sin dato propio: referencia,
   @bilinguitos repite sus dos guiones ganadores a los 2 y a los 7 meses.
5. **Qué cambiar el mes que empieza:** hasta tres cosas concretas, con la cifra que las justifica.

## 3. Salidas

- `docs/registros/redes-mensual-AAAA-MM.md` (AAAA-MM = el mes revisado), con las cifras, su fuente y su rango de fechas.
- Mensaje final de la sesión para Lucia, de 15 líneas como mucho: la línea del mes, los reels para republicar (o
  «ninguno») y lo que hay que cambiar.
- No se escribe en el gestor ni se crea ninguna pieza: republicar lo decide Lucia. Sin commit: se sube cuando ella lo pida.

Reglas: nunca inventes cifras; español de España; horas en hora de Bali; sin datos personales de clientes en el repo.
