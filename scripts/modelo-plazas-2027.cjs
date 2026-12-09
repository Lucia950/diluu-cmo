#!/usr/bin/env node
// Modelo de plazas 2027 (24 nov 2026). Sin conexiones: todos los datos de entrada están aquí, con su fuente.
// Uso: node scripts/modelo-plazas-2027.cjs [--objetivo 6000] [--inicio 3100]
// Calcula cuántas plazas hay que vender en 2027 para cerrar el 31 dic en el objetivo, según la pérdida mensual,
// los hitos por trimestre y el presupuesto de paid. Escribe data/modelo-plazas-2027.json.
// Mecánica de cada mes: cierre = apertura × (1 − pérdida) + ventas × (1 − pérdida / 2).
const fs = require('fs'), path = require('path')
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i >= 0 ? Number(process.argv[i + 1]) : d }

const OBJETIVO = arg('objetivo', 6000)
// Apertura del 1 ene 2027 (supuesto): 3.195 activas el 24 nov (base de producción) + ≈ 35 hasta el 30 nov
// + diciembre (≈ 240 plazas nuevas con las 140 altas del plan − ≈ 12 % de pérdida) ≈ 3.100. Es el objetivo del Q4.
const INICIO = arg('inicio', 3100)

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
// Reparto de las ventas en el año: altas de Stripe de 2026 por mes (Sigma, 24 nov). Noviembre llevado a mes
// completo (235 en 24 días → 290) y diciembre con las 140 del plan. Ojo: 2026 refleja también cuándo se gastó.
const ALTAS_2026 = [259, 258, 247, 262, 259, 203, 278, 345, 358, 255, 290, 140]
// Forma de la pérdida (supuesto, media 1): más en junio (fin de curso: 217 bajas de Stripe, el peor mes de 2026),
// agosto–septiembre (362 y 321 plazas canceladas, base), noviembre y diciembre (Navidad; 2025: 132 y 114 bajas).
const FORMA_PERDIDA = [1.0, 0.9, 0.9, 0.95, 0.95, 1.25, 0.9, 1.15, 1.1, 0.9, 1.1, 1.25]
// Plazas nuevas reales por mes, meses limpios de la base de producción (may–oct 2026; nov = 385 en 24 días → 480).
const PLAZAS_2026 = { may: 471, jun: 427, jul: 549, ago: 649, sep: 519, oct: 448, nov: 480 }
// De plazas a dinero: plazas ÷ 1,72 = altas (oct 2026: 449 / 261); × 0,92 = suscripciones nuevas vivas (239 / 261);
// × CAC de medios del guardrail (Stripe): £57,8 del 1–15 nov, £62,0 en octubre, £65 = límite de la regla, £72,7 = tope 3:1.
const PLAZAS_POR_ALTA = 1.72, VIVAS_POR_ALTA = 0.92
const CACS = [58, 65, 73]
// Ingreso por plaza activa y mes: MRR £120,5k ÷ 2.980 plazas (2 nov 2026) ≈ £40.
const INGRESO_PLAZA = 40

const sum = (a) => a.reduce((s, x) => s + x, 0)
const W = ALTAS_2026.map((x) => x / sum(ALTAS_2026))
const F = FORMA_PERDIDA.map((x) => x / (sum(FORMA_PERDIDA) / 12))

function simula(ventasAnio, perdida, inicio = INICIO) {
	let stock = inicio; const filas = []
	for (let m = 0; m < 12; m++) {
		const l = perdida * F[m], ventas = ventasAnio * W[m], apertura = stock
		stock = apertura * (1 - l) + ventas * (1 - l / 2)
		filas.push({ mes: MESES[m], apertura: Math.round(apertura), ventas: Math.round(ventas), perdidas: Math.round(apertura + ventas - stock), cierre: Math.round(stock), perdida_pct: +(100 * l).toFixed(1) })
	}
	return filas
}
function ventasPara(objetivo, perdida, inicio = INICIO) {
	let lo = 0, hi = 30000
	for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; (simula(mid, perdida, inicio)[11].cierre < objetivo) ? (lo = mid) : (hi = mid) }
	return hi
}
const r = (x, n = 0) => Number(x.toFixed(n))
const mediaLimpia = sum(Object.values(PLAZAS_2026)) / Object.keys(PLAZAS_2026).length

const out = { fecha: '2026-11-24', objetivo: OBJETIVO, inicio: INICIO, media_plazas_mes_may_nov_2026: r(mediaLimpia), escenarios: [] }
console.log(`# Modelo de plazas 2027 · objetivo ${OBJETIVO} el 31 dic · apertura ${INICIO} el 1 ene`)
console.log(`Referencia 2026 (base, may–nov): ${r(mediaLimpia)} plazas nuevas al mes; mejor mes 649 (ago).\n`)
for (const perdida of [0.085, 0.095, 0.105]) {
	const V = ventasPara(OBJETIVO, perdida), filas = simula(V, perdida)
	const q = (a, b) => sum(filas.slice(a, b).map((f) => f.ventas))
	const hitos = { '31 mar': filas[2].cierre, '30 jun': filas[5].cierre, '30 sep': filas[8].cierre, '30 nov': filas[10].cierre, '31 dic': filas[11].cierre }
	const ingresos = sum(filas.map((f) => (f.apertura + f.cierre) / 2 * INGRESO_PLAZA))
	const presupuesto = Object.fromEntries(CACS.map((c) => [c, r(V / PLAZAS_POR_ALTA * VIVAS_POR_ALTA * c)]))
	const e = { perdida_mensual_pct: r(perdida * 100, 1), plazas_a_vender: r(V), media_mes: r(V / 12), frente_a_2026_pct: r(100 * (V / 12 / mediaLimpia - 1)),
		altas: r(V / PLAZAS_POR_ALTA), ventas_por_trimestre: [q(0, 3), q(3, 6), q(6, 9), q(9, 12)], hitos, ingresos_2027: r(ingresos), presupuesto_paid_por_cac: presupuesto,
		paid_pct_ingresos: Object.fromEntries(CACS.map((c) => [c, r(100 * presupuesto[c] / ingresos, 1)])), meses: filas }
	out.escenarios.push(e)
	console.log(`## Pérdida ${e.perdida_mensual_pct} % al mes`)
	console.log(`plazas a vender ${e.plazas_a_vender} (${e.media_mes}/mes; ${e.frente_a_2026_pct >= 0 ? '+' : ''}${e.frente_a_2026_pct} % sobre may–nov 2026) · altas ≈ ${e.altas}`)
	console.log(`ventas por trimestre: ${e.ventas_por_trimestre.join(' / ')} · hitos: ${Object.entries(hitos).map(([k, v]) => `${k} ${v}`).join(' · ')}`)
	console.log(`ventas por mes: ${filas.map((f) => `${f.mes} ${f.ventas}`).join(' · ')}`)
	console.log(`ingresos 2027 ≈ £${r(ingresos / 1000)}k · paid: ${CACS.map((c) => `CAC £${c} → £${r(presupuesto[c] / 1000)}k (${e.paid_pct_ingresos[c]} %)`).join(' · ')}`)
	console.log(`paid por trimestre a CAC £65: ${e.ventas_por_trimestre.map((v) => `£${r(v / PLAZAS_POR_ALTA * VIVAS_POR_ALTA * 65 / 1000, 1)}k`).join(' / ')}\n`)
}
// Contrastes: qué pasa si no cambia nada, y cuánto pesa el punto de partida.
const ritmo = mediaLimpia * 12
out.contrastes = {
	sin_cambios_95: simula(ritmo, 0.095)[11].cierre, sin_cambios_85: simula(ritmo, 0.085)[11].cierre,
	mas40_85: simula(ritmo * 1.4, 0.085)[11].cierre, mas40_95: simula(ritmo * 1.4, 0.095)[11].cierre,
	inicio_3000_85: r(ventasPara(OBJETIVO, 0.085, 3000)), inicio_3200_85: r(ventasPara(OBJETIVO, 0.085, 3200)),
	objetivo_5800_30nov_85: (() => { let lo = 0, hi = 30000; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; (simula(mid, 0.085)[10].cierre < 5800) ? (lo = mid) : (hi = mid) } return r(hi) })(),
}
console.log('## Contrastes')
console.log(`vendiendo al ritmo de may–nov 2026 (${r(ritmo)}/año): 31 dic = ${out.contrastes.sin_cambios_95} con pérdida 9,5 % · ${out.contrastes.sin_cambios_85} con 8,5 %`)
console.log(`vendiendo un 40 % más (${r(ritmo * 1.4)}): ${out.contrastes.mas40_95} con 9,5 % · ${out.contrastes.mas40_85} con 8,5 %`)
console.log(`apertura 3.000 → ${out.contrastes.inicio_3000_85} plazas a vender; 3.200 → ${out.contrastes.inicio_3200_85} (pérdida 8,5 %)`)
console.log(`objetivo anterior (5.800 el 30 nov, 8,5 %): ${out.contrastes.objetivo_5800_30nov_85} plazas en el año`)
const file = path.join(__dirname, '..', 'data', 'modelo-plazas-2027.json')
fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(out, null, 2))
console.log(`\n→ ${path.relative(path.join(__dirname, '..'), file)}`)
