---
name: google-ads-cmo-marco
description: "Cómo sigue el CMO de Diluu la inversión en Google Ads (presupuesto, métrica, celda F24) y qué peso tiene Google en el total de pruebas"
metadata:
  node_type: memory
  type: project
  originSessionId: 71a38695-bc74-4b47-8379-9fe808fffe83
  modified: 2026-10-15T02:16:27.723Z
---

- El CMO resume Google Ads como "£1.700/mes y 5-10 pruebas/semana" y pregunta por el coste por prueba (lo llama "F24", seguramente una celda de su modelo). Lucia le responde con los datos de la cuenta (preguntado el 2026-10-15).
- Septiembre 2026: £1.709 de gasto, 36 pruebas según Google (31 según producción), ~£48 por prueba. Sin la campaña de Marca sale a ~£67-73.
- Google aporta solo 6-9 pruebas/semana de las 75-95 semanales totales de `direct_trial_orders` (Meta trae 30-45/semana; el resto orgánico/directo).
- Embudo de Google desde el 1-sep-2026 (producción): ~80 % de las pruebas asisten y ~50 % acaban en matrícula; en campañas sin marca la matrícula ronda el 47 %.

**Why:** el CMO piensa en coste por prueba mensual y en el reparto por canal; los informes para él deben llevar ese cálculo (gasto / pruebas, con y sin Marca) y no solo el CPA de Google.
**How to apply:** al preparar respuestas o informes para el CMO, dar gasto mensual, pruebas/semana, coste por prueba con y sin Marca, y coste por matrícula; ver [[google-ads-diluu-contexto]] para ids y rutinas. El script `mongo-read.cjs` del plugin corta en 500 filas: filtrar por Google en el `$match` o agrupar en servidor.
