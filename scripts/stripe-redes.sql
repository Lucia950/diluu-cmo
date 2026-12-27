-- Redes orgánicas como canal (desde el 3 dic 2026). Stripe Sigma por el conector (stripe_analytics, execute_query_run y
-- retrieve_query_run; cuenta acct_1Om8TdS8nQmVtctK, livemode). Mismos filtros que scripts/stripe-semana.sql.
-- Devuelve las pruebas pagadas cuyo origen es una red social sin pago: enlace de la bio (Instagram añade solo
-- utm_source=ig, utm_medium=social, utm_content=link_in_bio), Linktree, TikTok, YouTube, ManyChat y enlaces de creadoras
-- (utm_source=creadora, utm_campaign=<nombre>, desde enero de 2027). Los metadatos de origen existen desde el 15 sep 2026.
-- Línea base: 15–30 sep 3, octubre 14 (de 348), noviembre 15 (de 495), 1–15 dic 5 (de 223).
-- Desde el 16 dic 2026 cada pieza del gestor «Contenido orgánico de Diluu» lleva su id en utm_content (respuesta por
-- comentario: utm_source=manychat; historia: utm_source=ig; creadora: utm_source=creadora y utm_campaign=<nombre>):
-- las pruebas de una pieza son las filas con ucont = id de la pieza. La bio sigue siendo ucont = link_in_bio.

-- Desde el 23 dic 2026 hay dos gestores: las filas con lp = '/trial-pt/' son del de portugués («Contenido orgánico de
-- portugués · Diluu», objetivo: 10 pruebas entre enero y marzo de 2027) y no cuentan en el de español; el resto, español.
-- La columna lp (metadato `landing` del pago) está sin probar en Sigma: si sale vacía, sepáralas por uc (empieza por pt).

-- 1. Pruebas pagadas de redes orgánicas, una fila por pago (para cruzar con la base).
with m as (
  select charge_id,
    max(case when key = 'direct_trial' then value end) dt,
    max(case when key = 'customer_name' then value end) nm,
    max(case when key = 'customer_phone' then value end) ph,
    max(case when key = 'customer_country' then value end) co,
    max(case when key = 'utm_source' then value end) us,
    max(case when key = 'utm_medium' then value end) um,
    max(case when key = 'utm_campaign' then value end) uc,
    max(case when key = 'utm_content' then value end) ucont,
    max(case when key = 'landing' then value end) lp
  from charges_metadata group by 1)
select c.payment_intent pi, cast(date(c.created) as varchar) d, m.us, m.um, m.uc, m.ucont, m.lp, m.co, c.currency
from charges c join m on m.charge_id = c.id
where c.created >= timestamp '2026-09-01 00:00:00' and c.created < timestamp '2026-12-01 00:00:00'
  and c.status = 'succeeded' and c.refunded = false and m.dt = 'true'
  and m.us in ('ig', 'instagram', 'manychat', 'tiktok', 'linktree', 'youtube', 'facebook_org', 'creadora')
  and coalesce(m.um, '') <> 'paid'
  and not regexp_like(lower(coalesce(c.description, '') || ' ' || coalesce(m.nm, '')), 'lucia|lily|lilita')
  and coalesce(m.ph, '') not like '+34%' and coalesce(m.co, '') <> 'ID'
order by 2;

-- 2. Conversión a matrícula: con los `pi` de la consulta 1, en la base de producción (solo lectura):
--    node "$S/mongo-read.cjs" aggregate v3-bookings '[{"$match":{"sourceId":{"$in":["pi_...","pi_..."]}}},
--      {"$project":{"_id":0,"d":{"$substr":["$createdAt",0,10]},"subj":"$course.subject","co":"$client.country",
--       "conv":{"$size":{"$ifNull":["$convertedEnrolmentIds",[]]}},"motivo":"$nonConversionReason"}}]' --limit 200
--    Un pago puede tener dos reservas (dos hermanos): la familia cuenta una vez. Mide solo pruebas con ≥ 14 días.
--    Referencia de todas las pruebas de checkout directo (sourceId ^pi_), 15 sep–15 nov 2026: 384 de 1.013 (38 %).
