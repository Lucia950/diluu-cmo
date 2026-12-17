-- Stripe semanal por Sigma (conector de Stripe: stripe_analytics, execute_query_run y retrieve_query_run; cuenta
-- acct_1Om8TdS8nQmVtctK, livemode). Lo usa la skill registro-semanal. Cambia las fechas; en invierno Londres = UTC
-- (en horario de verano resta una hora a los límites). Validado el 16 nov 2026: da 108 para la semana 45, igual que el
-- listado de cargos. Comprueba `frescura`: tiene que ser posterior al final del periodo.

-- 1. Pruebas pagadas por día y origen (dos semanas: la que se informa y la anterior). Mismo filtro que
--    scripts/semana-datos.cjs: cargo con éxito, metadata.direct_trial = true, sin reembolso ni pruebas internas.
with m as (
  select charge_id,
    max(case when key = 'direct_trial' then value end) dt,
    max(case when key = 'customer_name' then value end) nm,
    max(case when key = 'customer_phone' then value end) ph,
    max(case when key = 'customer_country' then value end) co,
    max(case when key = 'utm_source' then value end) us,
    max(case when key = 'utm_id' then value end) uid,
    max(case when key = 'fbclid' then value end) fb,
    max(case when key = 'gclid' then value end) gc,
    max(case when key = 'src' then value end) src
  from charges_metadata group by 1),
f as (select max(created) mx from charges)
select cast(date(c.created) as varchar) d,
  case when m.uid is not null or m.fb is not null or m.us in ('facebook', 'ig') then 'meta'
       when m.gc is not null or m.us = 'google' then 'google_ads'
       else coalesce(m.src, m.us, 'sin_origen') end origen,
  count(*) n, cast(max(f.mx) as varchar) frescura
from charges c join m on m.charge_id = c.id cross join f
where c.created >= timestamp '2026-11-02 00:00:00' and c.created < timestamp '2026-11-16 00:00:00'
  and c.status = 'succeeded' and c.refunded = false and m.dt = 'true'
  and not regexp_like(lower(coalesce(c.description, '') || ' ' || coalesce(m.nm, '')), 'lucia|lily|lilita')
  and coalesce(m.ph, '') not like '+34%' and coalesce(m.co, '') <> 'ID'
group by 1, 2 order by 1, 2;

-- 2. Suscripciones creadas en el mes por estado (guardrail del CAC: vivas = trialing + active + past_due, una por familia).
select status, count(*) subs, count(distinct customer_id) familias, cast(max(created) as varchar) ultima
from subscriptions
where created >= timestamp '2026-11-01 00:00:00' and created < timestamp '2026-11-16 00:00:00'
group by 1 order by 1;

-- 3. Pruebas pagadas por canal, mes en curso y acumulado del año (bloque `canales` de dashboard/plan-2027-data.js, desde
--    el 17 dic 2026). Tres fechas: inicio del acumulado (en 2026, 1 oct; desde 2027, 1 ene), inicio del mes y el día
--    siguiente al último incluido. Redes antes que Meta: el enlace de la bio lleva fbclid. Validado el 17 dic 2026:
--    1 oct–16 dic, Meta 596, orgánico y directo 349, Google 68, redes 36, email 25 (1.074, como la suma de los meses).
with m as (
  select charge_id,
    max(case when key = 'direct_trial' then value end) dt,
    max(case when key = 'customer_name' then value end) nm,
    max(case when key = 'customer_phone' then value end) ph,
    max(case when key = 'customer_country' then value end) co,
    max(case when key = 'utm_source' then value end) us,
    max(case when key = 'utm_medium' then value end) um,
    max(case when key = 'utm_id' then value end) uid,
    max(case when key = 'fbclid' then value end) fb,
    max(case when key = 'gclid' then value end) gc,
    max(case when key = 'src' then value end) src
  from charges_metadata group by 1),
f as (select max(created) mx from charges)
select case when m.us in ('ig', 'instagram', 'manychat', 'tiktok', 'linktree', 'youtube', 'facebook_org', 'creadora') and coalesce(m.um, '') <> 'paid' then 'redes'
       when m.uid is not null or m.fb is not null or m.us in ('facebook', 'ig', 'instagram') then 'meta'
       when m.gc is not null or m.us = 'google' then 'google'
       when m.us in ('brevo', 'whatsapp') or m.um = 'email' or m.src in ('email', 'wa') then 'email'
       else 'organico' end canal,
  count_if(c.created >= timestamp '2026-12-01 00:00:00') mes, count(*) acum, cast(max(f.mx) as varchar) frescura
from charges c join m on m.charge_id = c.id cross join f
where c.created >= timestamp '2026-10-01 00:00:00' and c.created < timestamp '2026-12-17 00:00:00'
  and c.status = 'succeeded' and c.refunded = false and m.dt = 'true'
  and not regexp_like(lower(coalesce(c.description, '') || ' ' || coalesce(m.nm, '')), 'lucia|lily|lilita')
  and coalesce(m.ph, '') not like '+34%' and coalesce(m.co, '') <> 'ID'
group by 1 order by 3 desc;
