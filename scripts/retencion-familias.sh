#!/usr/bin/env bash
# Retención de FAMILIAS desde la base de producción (solo lectura).
# Uso: scripts/retencion-familias.sh 2025-05 2025-06 ...   → curva por cohorte de primera matrícula
#      scripts/retencion-familias.sh --antiguedad 2026-04-01 → churn por antigüedad desde esa fecha hasta hoy
# Familia viva = alguna matrícula sin fin o con end.lastLesson >= hoy. Incluye pausas y Navidad.
set -euo pipefail
S="${DILUU_SCRIPTS:-$(ls -d /Users/luciamarin/.claude/plugins/cache/diluu/diluu-ops/*/scripts | tail -1)}"
HOY="$(date +%F)"
GROUP='{"$group": {"_id": "$client.id", "first": {"$min": "$createdAt"}, "firstStart": {"$min": {"$ifNull": ["$startDate", "$createdAt"]}}, "anyActive": {"$max": {"$cond": [{"$or": [{"$eq": ["$end", null]}, {"$gte": [{"$ifNull": ["$end.lastLesson", ""]}, "'"$HOY"'"]}]}, 1, 0]}}, "lastLesson": {"$max": {"$ifNull": ["$end.lastLesson", ""]}}}}'
if [ "${1:-}" = "--antiguedad" ]; then
  REF="$2"; A=$(date -j -v-12m -f %Y-%m-%d "$REF" +%F); B=$(date -j -v-3m -f %Y-%m-%d "$REF" +%F)
  node "$S/mongo-read.cjs" aggregate v3-enrolments "[$GROUP,
   {\"\$project\": {\"bucket\": {\"\$switch\": {\"branches\": [{\"case\": {\"\$lt\": [\"\$firstStart\", \"$A\"]}, \"then\": \"A_mas_de_12m\"}, {\"case\": {\"\$lt\": [\"\$firstStart\", \"$B\"]}, \"then\": \"B_entre_3_y_12m\"}, {\"case\": {\"\$lt\": [\"\$firstStart\", \"$REF\"]}, \"then\": \"C_menos_de_3m\"}], \"default\": \"D_posteriores\"}}, \"aliveRef\": {\"\$cond\": [{\"\$or\": [{\"\$eq\": [\"\$anyActive\", 1]}, {\"\$gte\": [\"\$lastLesson\", \"$REF\"]}]}, 1, 0]}, \"aliveNow\": \"\$anyActive\"}},
   {\"\$group\": {\"_id\": \"\$bucket\", \"familias\": {\"\$sum\": 1}, \"vivas_ref\": {\"\$sum\": \"\$aliveRef\"}, \"vivas_hoy\": {\"\$sum\": \"\$aliveNow\"}}}, {\"\$sort\": {\"_id\": 1}}]"
  echo "churn mensual = 1 - (vivas_hoy/vivas_ref)^(1/meses entre $REF y $HOY)"
  exit 0
fi
for C in "$@"; do
  NEXT=$(date -j -v+1m -f %Y-%m "$C" +%Y-%m)
  echo "cohorte $C (familias con primera matrícula creada ese mes):"
  node "$S/mongo-read.cjs" aggregate v3-enrolments "[$GROUP,
   {\"\$match\": {\"first\": {\"\$gte\": \"$C\", \"\$lt\": \"$NEXT\"}}},
   {\"\$project\": {\"days\": {\"\$cond\": [{\"\$or\": [{\"\$eq\": [\"\$anyActive\", 1]}, {\"\$eq\": [\"\$lastLesson\", \"\"]}]}, 9999, {\"\$divide\": [{\"\$subtract\": [{\"\$dateFromString\": {\"dateString\": {\"\$substr\": [\"\$lastLesson\", 0, 10]}}}, {\"\$dateFromString\": {\"dateString\": {\"\$substr\": [\"\$firstStart\", 0, 10]}}}]}, 86400000]}]}}},
   {\"\$group\": {\"_id\": null, \"n\": {\"\$sum\": 1}, \"m1\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 30]}, 1, 0]}}, \"m2\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 60]}, 1, 0]}}, \"m3\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 91]}, 1, 0]}}, \"m6\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 182]}, 1, 0]}}, \"m9\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 273]}, 1, 0]}}, \"m12\": {\"\$sum\": {\"\$cond\": [{\"\$gte\": [\"\$days\", 365]}, 1, 0]}}, \"vivas_hoy\": {\"\$sum\": {\"\$cond\": [{\"\$eq\": [\"\$days\", 9999]}, 1, 0]}}, \"dias_medios_tope365\": {\"\$avg\": {\"\$min\": [\"\$days\", 365]}}}}]"
done
