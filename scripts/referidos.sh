#!/usr/bin/env bash
# Embudo de referidos desde la base de producción (solo lectura).
# Uso: scripts/referidos.sh AAAA-MM-DD AAAA-MM-DD   (rango por fecha de creación, fin inclusivo)
# Fuentes: v3-referral-codes (código de cada familia; se crea al abrir "Referidos" en el panel),
# v3-referrals (cada amigo que reserva una prueba con código: status y earned), v3-bookings con
# sourceId "referral:<código>" (la prueba referida y su matrícula) y v3-enrolments (altas).
# Stripe no ve los referidos: la prueba referida es gratis y no pasa por el checkout.
# Ojo: $regex y $nin sobre el mismo campo van en un $and separado; en el mismo objeto Mongo ignora el $nin.
set -euo pipefail
S="${DILUU_SCRIPTS:-$(ls -d /Users/luciamarin/.claude/plugins/cache/diluu/diluu-ops/*/scripts | tail -1)}"
INI="$1"; FIN="$2"; HOY="$(date +%F)"; FINX="${FIN}T23:59:59"
# Cuentas internas del equipo (ids de cliente y códigos, no datos personales): sus referidos son pruebas del panel.
INTERNOS='["8edb003f-28cb-4731-ae9f-327e8419dad0","448d23fe-3305-44a6-88c1-8c72d1f6c5e5"]'
CODIGOS_INTERNOS='["referral:DILUU-P7WE8Q","referral:DILUU-UUYRUZ"]'
ACTIVA='{"$or":[{"end":null},{"end.lastLesson":{"$gte":"__HOY__"}}]}'

Q() { # Q comando colección json  (sustituye __INI__ __FIN__ __HOY__ __INTERNOS__ __CODINT__ __ACTIVA__)
  local json="$3"
  json="${json//__ACTIVA__/$ACTIVA}"; json="${json//__INI__/$INI}"; json="${json//__FIN__/$FINX}"
  json="${json//__HOY__/$HOY}"; json="${json//__INTERNOS__/$INTERNOS}"; json="${json//__CODINT__/$CODIGOS_INTERNOS}"
  node "$S/mongo-read.cjs" "$1" "$2" "$json"
}

echo "# Referidos · rango $INI – $FIN · lectura $HOY"
echo "familias_con_plaza_activa:"
Q aggregate v3-enrolments '[{"$match":__ACTIVA__},{"$group":{"_id":"$client.id"}},{"$count":"n"}]'
echo "familias_con_codigo_total:"
Q count v3-referral-codes '{}'
echo "familias_con_codigo_y_plaza_activa:"
Q aggregate v3-referral-codes '[{"$lookup":{"from":"v3-enrolments","let":{"cid":"$clientId"},"pipeline":[{"$match":{"$expr":{"$eq":["$client.id","$$cid"]},"$or":[{"end":null},{"end.lastLesson":{"$gte":"__HOY__"}}]}},{"$limit":1}],"as":"act"}},{"$match":{"act.0":{"$exists":true}}},{"$count":"n"}]'
echo "codigos_creados_en_el_rango (familias que abrieron Referidos por primera vez):"
Q count v3-referral-codes '{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"}}'
echo "referidos_en_el_rango (amigos que reservaron prueba con código; sin cuentas internas):"
Q count v3-referrals '{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"},"referrerClientId":{"$nin":__INTERNOS__}}'
echo "referidos_por_estado (n y recompensas acreditadas = earned no nulo):"
Q aggregate v3-referrals '[{"$match":{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"},"referrerClientId":{"$nin":__INTERNOS__}}},{"$group":{"_id":"$status","n":{"$sum":1},"acreditados":{"$sum":{"$cond":[{"$ne":["$earned",null]},1,0]}}}}]'
echo "familias_que_refirieron (distintas):"
Q aggregate v3-referrals '[{"$match":{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"},"referrerClientId":{"$nin":__INTERNOS__}}},{"$group":{"_id":"$referrerClientId"}},{"$count":"n"}]'
echo "pruebas_referidas (reserva creada en el rango: total, canceladas, convertidas en matrícula):"
Q aggregate v3-bookings '[{"$match":{"$and":[{"type":"TRIAL"},{"sourceId":{"$regex":"^referral:"}},{"sourceId":{"$nin":__CODINT__}},{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"}}]}},{"$group":{"_id":null,"total":{"$sum":1},"canceladas":{"$sum":{"$cond":[{"$ne":["$cancelled",null]},1,0]}},"convertidas":{"$sum":{"$cond":[{"$gt":[{"$size":{"$ifNull":["$convertedEnrolmentIds",[]]}},0]},1,0]}}}},{"$project":{"_id":0}}]'
echo "altas_referidas (matrículas nuevas creadas en el rango desde una prueba referida: plazas y familias):"
Q aggregate v3-enrolments '[{"$match":{"createdAt":{"$gte":"__INI__","$lte":"__FIN__"},"previousEnrolmentId":null,"trialBookingId":{"$ne":null}}},{"$lookup":{"from":"v3-bookings","localField":"trialBookingId","foreignField":"id","as":"b"}},{"$match":{"$and":[{"b.sourceId":{"$regex":"^referral:"}},{"b.sourceId":{"$nin":__CODINT__}}]}},{"$group":{"_id":null,"plazas":{"$sum":1},"familias":{"$addToSet":"$client.id"}}},{"$project":{"_id":0,"plazas":1,"familias":{"$size":"$familias"}}}]'
