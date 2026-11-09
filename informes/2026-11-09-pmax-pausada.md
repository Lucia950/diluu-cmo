# Constancia: PMax pausada · Diluu Google Ads — 9-nov-2026

Cuenta 458-420-8097 («2 - Hey Spanish», GBP). Fuente de datos y estados: Supermetrics (ds AW), lecturas del 9-nov-2026 a las 21:38 (Bali, UTC+8).

## Qué se ha pausado

| Campo | Valor |
|---|---|
| Campaña | **PMax - Español - EN (prueba)** |
| Id | 24381629181 |
| Tipo | Performance Max, Maximizar conversiones con tCPA £60 |
| Presupuesto diario liberado | **£10/día** (presupuesto propio 15970253445, no compartido) |
| Estado anterior → nuevo | ENABLED → **PAUSED** (no eliminada; grupo de recursos y anuncios intactos) |
| Cuándo | **9-nov-2026, 11:07 en Bali** (03:07:14 UTC), desde lumafamik95@gmail.com vía Claude (registro de cambios de Supermetrics, id 936197) |
| Decisión | Lucia, 9-nov-2026, en la sesión del CMO («sí, lo cortamos»); anotada en el repo CMO, `docs/contexto/decisiones.md`, entrada 2026-11-09 «Google Ads: PMax se corta» |

## Motivo (datos de Google, campaña 24381629181)

| Rango | Gasto | Conversiones | Clics |
|---|---|---|---|
| 23-oct – 8-nov (17 días, semana 45 incluida) | £175,24 | 1,26 | 333 |
| 23-oct – 9-nov (hasta la pausa; el 9-nov solo gastó £0,39) | £175,62 | 1,26 | 334 |

En producción: 1 prueba comprada (Japón, 3-nov), 0 asistidas, 0 matrículas (`resumen_embudo_google.csv`, utm `pmax-spanish-en`). Perdía el 83 % de las impresiones por presupuesto: con más dinero habría gastado unas cinco veces más sin señal de que convirtiera.

Nota sobre la cifra anotada por Lucia (£186 y 1,3 conversiones en 17 días): Google da £175 y 1,26 para esos mismos 17 días. La diferencia (~£11) no cambia la decisión; probablemente viene de un redondeo o de otra fuente en el repo CMO. Si hace falta, la cifra de referencia es la de la tabla.

## Qué pasa con los £10/día

**Quedan sin reasignar.** No se mueven a la genérica ni al francés hasta la lectura prevista de PMax y de la campaña «Búsqueda - Francés - keywords FR» (quincenal del 16-nov). Reglas vigentes del CMO: la genérica no sube mientras su CPA > £90; el francés puede subir hasta £20/día. En cualquier caso las genéricas no gastan su presupuesto actual (el límite es la puja, no el dinero), así que mover el presupuesto hoy no cambiaría nada.

## Comprobación posterior (lectura del 9-nov, 21:38 Bali)

| Campaña | Id | Estado | Presupuesto/día | Puja |
|---|---|---|---|---|
| PMax - Español - EN (prueba) | 24381629181 | **PAUSED** (primary_status PAUSED, motivo CAMPAIGN_PAUSED) | £10 | tCPA £60 (sin efecto, pausada) |
| Búsqueda - Español - keywords EN (genérica) | 24326178199 | ENABLED | £10 | Cartera tCPA £65 |
| Búsqueda - Francés - idioma Inglés | 21661725808 | ENABLED | £22 | Cartera tCPA £65 |
| Búsqueda - Francés - keywords FR | 24381597804 | ENABLED | £10 | tCPA £50 |
| Búsqueda - Español - keywords ES | 22127501234 | ENABLED | £15 | Cartera tCPA £65 |
| Marca - Diluu | 24004901402 | ENABLED | £6 | CPC manual |

Ninguna otra campaña, presupuesto ni puja se ha tocado en esta sesión. Los £22/día de Francés - idioma Inglés y la cartera a £65 son los valores que ya constaban antes de hoy (23-oct y primera tanda del 9-nov respectivamente).

## Cosas raras vistas

- La campaña ya estaba pausada cuando esta sesión fue a hacerlo: la pausa se ejecutó en la primera tanda de cambios del 9-nov (informes/2026-11-09-revision-semanal.md, «Cambios aplicados el 9-nov-2026», punto 1). Esta sesión no ha enviado ninguna escritura a Google Ads; solo ha verificado y dejado constancia.
- `primary_status_reasons` de la PMax sigue listando BUDGET_CONSTRAINED junto a CAMPAIGN_PAUSED: es el estado heredado de cuando servía (pérdida del 83 % por presupuesto), no un problema nuevo.
- Marca - Diluu muestra `bidding_strategy_system_status` UNAVAILABLE y motivo UNKNOWN: es lo normal en una campaña con CPC manual; no indica nada.
