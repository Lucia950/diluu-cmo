#!/usr/bin/env node
// Cesta abandonada de curso directo: efectividad del WhatsApp a las 2 h (activo desde el 4 nov 2026).
//
//   node scripts/cestas.cjs                      → semanas ISO desde el 28 sep hasta hoy (línea base + WhatsApp)
//   node scripts/cestas.cjs --desde 2026-10-26   → desde ese lunes
//   node <plugin>/personal-keys.cjs run -- node scripts/cestas.cjs   → además lee las ejecuciones del workflow
//                                                 «Cestas › 2 h sin pagar» de n8n (necesita N8N_DILUU_API_KEY)
//
// Base de producción, solo lectura (lib/mongo.cjs del plugin diluu-ops, igual que semana-datos.cjs).
// Escribe data/cestas-AAAA-MM-DD.json (data/ no se sube a git) e imprime las tablas.
//
// Definiciones (docs/medicion/fuentes.md):
// - Cesta de curso directo = pedido de `enrolment_orders` abierto desde diluu.com/course-direct (sin campo `cart`).
//   Las cestas del panel de familias (students.diluu.com) se cuentan aparte y solo las de tipo ENROLMENT.
// - Se mide por FAMILIA, no por pedido (una familia abre varias veces): la cesta se abre en su primer pedido de la
//   semana; está pagada si la familia tiene un pedido `processed` (curso directo o ENROLMENT del panel) desde esa
//   apertura hasta hoy, o una matrícula nueva creada después de la apertura (pagada por otra vía: panel, vendedora).
// - Pagada tarde = pagó más de 2 h después de abrir: es donde puede actuar el WhatsApp. La línea base son las
//   semanas 40–44 (sin WhatsApp).
// - n8n: ejecuciones del workflow «Cestas › 2 h sin pagar» con la decisión del nodo «Decidir»: ENVIAR (WhatsApp
//   mandado o programado en la franja de la familia), PAGADA (ya había pagado a las 2 h), DESCARTADA (nos está
//   escribiendo, ya se le mandó hace < 30 días, nada que vender o enlace caducado). De las ENVIAR, cuántas pagaron
//   después (y en 24 h). n8n borra las ejecuciones antiguas: se guardan en data/ cada vez que corre el script.

const fs = require('fs')
const path = require('path')
const os = require('os')

const REPO = path.resolve(__dirname, '..')
const N8N = 'https://n8n.diluu.com/api/v1'
const WF_2H = 'o4o55E7yeIjui0Da' // Cestas › 2 h sin pagar
const WHATSAPP_DESDE = '2026-11-04'

const pluginLib = () => {
	const base = path.join(os.homedir(), '.claude/plugins/cache/diluu/diluu-ops')
	const dirs = fs.readdirSync(base).map((d) => path.join(base, d, 'scripts/lib/mongo.cjs')).filter(fs.existsSync)
	if (!dirs.length) throw new Error('No encuentro lib/mongo.cjs del plugin diluu-ops')
	dirs.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)
	return require(dirs[0])
}

const iso = (d) => d.toISOString().slice(0, 10)
const addDays = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return iso(d) }
const isoWeek = (d) => {
	d = new Date(d); const day = d.getUTCDay() || 7
	d.setUTCDate(d.getUTCDate() + 4 - day)
	const y0 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
	return `${d.getUTCFullYear()}-${String(Math.ceil(((d - y0) / 86400000 + 1) / 7)).padStart(2, '0')}`
}
const lunesDe = (s) => { const d = new Date(s + 'T00:00:00Z'); const day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() - day + 1); return iso(d) }
const pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 : null)
const mediana = (xs) => { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 }
const h1 = (x) => (x == null ? '—' : Math.round(x * 10) / 10)

const args = process.argv.slice(2)
const arg = (k, def) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : def }
const hoy = iso(new Date())
const desde = lunesDe(arg('--desde', '2026-09-28'))
const hasta = arg('--hasta', hoy) // exclusivo: pedidos creados antes de ese día

const esLanding = (o) => !o.cart && !(o.items || []).some((i) => i.kind && i.kind !== 'ENROLMENT')
const esPanelMatricula = (o) => !!o.cart && (o.items || []).every((i) => !i.kind || i.kind === 'ENROLMENT')
const fecha = (x) => (x instanceof Date ? x : new Date(x))

// Agrupa los pedidos por familia y semana de la primera apertura; decide si pagó y cuándo.
const porFamilia = (pedidos, pagosPorFamilia, matriculasPorFamilia) => {
	const fam = new Map()
	for (const o of pedidos) {
		const t = fecha(o.createdAt)
		const f = fam.get(o.clientId) || { clientId: o.clientId, abre: t, pedidos: 0 }
		f.pedidos++
		if (t < f.abre) f.abre = t
		fam.set(o.clientId, f)
	}
	const semanas = new Map()
	for (const f of fam.values()) {
		const pagos = (pagosPorFamilia.get(f.clientId) || []).filter((t) => t >= f.abre)
		const matriculas = (matriculasPorFamilia.get(f.clientId) || []).filter((t) => t >= f.abre)
		const primerPago = pagos.length ? new Date(Math.min(...pagos)) : null
		const primeraMatricula = matriculas.length ? new Date(Math.min(...matriculas)) : null
		f.pagoEn = primerPago || primeraMatricula
		f.porOtraVia = !primerPago && !!primeraMatricula
		f.horas = f.pagoEn ? (f.pagoEn - f.abre) / 3600000 : null
		const w = isoWeek(f.abre)
		const s = semanas.get(w) || { semana: w, familias: 0, pedidos: 0, pagadas: 0, por_otra_via: 0, pagadas_2h: 0, pagadas_tarde: 0, pagadas_tarde_24h: 0, sin_pagar: 0, horas: [] }
		s.familias++; s.pedidos += f.pedidos
		if (f.pagoEn) {
			s.pagadas++; s.horas.push(f.horas)
			if (f.porOtraVia) s.por_otra_via++
			if (f.horas <= 2) s.pagadas_2h++
			else { s.pagadas_tarde++; if (f.horas <= 26) s.pagadas_tarde_24h++ }
		} else s.sin_pagar++
		semanas.set(w, s)
	}
	return { familias: fam, semanas: [...semanas.values()].sort((a, b) => a.semana.localeCompare(b.semana)).map((s) => ({
		...s, pct_pagadas: pct(s.pagadas, s.familias),
		abiertas_a_las_2h: s.familias - s.pagadas_2h,
		pct_recuperadas_tras_2h: pct(s.pagadas_tarde, s.familias - s.pagadas_2h),
		mediana_horas_pago_tarde: mediana(s.horas.filter((h) => h > 2)), horas: undefined,
	})) }
}

const n8nFetch = async (url) => {
	const r = await fetch(url, { headers: { 'X-N8N-API-KEY': process.env.N8N_DILUU_API_KEY } })
	if (!r.ok) throw new Error(`n8n ${r.status} ${url.replace(N8N, '')}`)
	return r.json()
}

const salidaNodo = (ex, nombre) => {
	const runs = ex.data?.resultData?.runData?.[nombre] || []
	return runs.flatMap((r) => (r.data?.main || []).flat()).map((i) => i?.json).filter(Boolean)
}

// Ejecuciones del workflow de 2 h en el rango, con la decisión y el pedido.
const ejecucionesN8n = async () => {
	if (!process.env.N8N_DILUU_API_KEY) return { disponible: false, motivo: 'sin N8N_DILUU_API_KEY: ejecuta con personal-keys.cjs run -- node scripts/cestas.cjs' }
	const lista = []
	let cursor
	do {
		const j = await n8nFetch(`${N8N}/executions?workflowId=${WF_2H}&limit=100${cursor ? `&cursor=${cursor}` : ''}`)
		for (const e of j.data || []) lista.push(e)
		cursor = j.nextCursor
		if (lista.length && lista[lista.length - 1].startedAt < desde + 'T00:00:00') break
	} while (cursor)
	const enRango = lista.filter((e) => e.startedAt >= desde + 'T00:00:00' && e.startedAt < hasta + 'T00:00:00')
	const out = []
	for (const e of enRango) {
		const ex = await n8nFetch(`${N8N}/executions/${e.id}?includeData=true`)
		const aviso = salidaNodo(ex, 'Cestas: 2 h en Abierta')[0] || {}
		const decision = salidaNodo(ex, 'Decidir')[0] || {}
		const envio = salidaNodo(ex, 'Mandar el WhatsApp')[0] || null
		out.push({
			id: e.id, startedAt: e.startedAt, status: e.status,
			orderId: aviso.card?.key || decision.orderId || null,
			contactId: aviso.contact?.id || decision.contactId || null,
			idioma: decision.idioma || aviso.contact?.language || null,
			decision: decision.decision || (e.status === 'success' ? 'SIN_DECISION' : e.status.toUpperCase()),
			motivo: decision.motivo || decision.reason || null,
			enviado: envio ? envio.sent !== false || envio.queued === true : false,
		})
	}
	return { disponible: true, total_listadas: lista.length, ejecuciones: out }
}

const main = async () => {
	const { withDb } = pluginLib()
	const out = { generado: new Date().toISOString(), desde, hasta, whatsapp_desde: WHATSAPP_DESDE }
	let pedidos, pagosPorFamilia, matriculasPorFamilia, pedidosPorId
	await withDb(async (db) => {
		const O = db.collection('enrolment_orders'), E = db.collection('v3-enrolments')
		const todos = await O.find({ createdAt: { $gte: new Date(desde + 'T00:00:00Z') } }).project({ orderId: 1, clientId: 1, createdAt: 1, status: 1, cart: 1, 'items.kind': 1, subscriptionId: 1, processedAt: 1 }).toArray()
		pedidos = todos.filter((o) => fecha(o.createdAt) < new Date(hasta + 'T00:00:00Z'))
		pedidosPorId = new Map(todos.map((o) => [o.orderId, o]))
		pagosPorFamilia = new Map()
		for (const o of todos) {
			if (o.status !== 'processed' || !(esLanding(o) || esPanelMatricula(o))) continue
			const t = fecha(o.processedAt || o.createdAt)
			pagosPorFamilia.set(o.clientId, [...(pagosPorFamilia.get(o.clientId) || []), t])
		}
		const familias = [...new Set(pedidos.map((o) => o.clientId))]
		matriculasPorFamilia = new Map()
		const ms = await E.find({ 'client.id': { $in: familias }, createdAt: { $gte: new Date(desde + 'T00:00:00Z') }, previousEnrolmentId: null }).project({ 'client.id': 1, createdAt: 1 }).toArray()
		for (const m of ms) matriculasPorFamilia.set(m.client.id, [...(matriculasPorFamilia.get(m.client.id) || []), fecha(m.createdAt)])
	})

	const landing = porFamilia(pedidos.filter(esLanding), pagosPorFamilia, matriculasPorFamilia)
	const panel = porFamilia(pedidos.filter(esPanelMatricula), pagosPorFamilia, matriculasPorFamilia)
	out.curso_directo = landing.semanas
	out.panel_matricula = panel.semanas

	// Línea base (semanas completas antes del WhatsApp) frente a semanas con WhatsApp.
	const agrega = (ss) => {
		const t = ss.reduce((a, s) => { for (const k of ['familias', 'pedidos', 'pagadas', 'por_otra_via', 'pagadas_2h', 'pagadas_tarde', 'pagadas_tarde_24h', 'sin_pagar']) a[k] = (a[k] || 0) + s[k]; return a }, {})
		return { ...t, pct_pagadas: pct(t.pagadas, t.familias), pct_recuperadas_tras_2h: pct(t.pagadas_tarde, t.familias - t.pagadas_2h), semanas: ss.map((s) => s.semana) }
	}
	const wWA = isoWeek(new Date(WHATSAPP_DESDE + 'T00:00:00Z'))
	out.linea_base = agrega(landing.semanas.filter((s) => s.semana < wWA))
	out.con_whatsapp = agrega(landing.semanas.filter((s) => s.semana >= wWA))

	// n8n
	try {
		out.n8n = await ejecucionesN8n()
	} catch (e) { out.n8n = { disponible: false, motivo: e.message } }
	if (out.n8n.disponible) {
		const res = { por_decision: {}, enviados: 0, enviados_pagaron: 0, enviados_pagaron_24h: 0, enviados_sin_pagar: 0, por_idioma: {} }
		for (const x of out.n8n.ejecuciones) {
			res.por_decision[x.decision] = (res.por_decision[x.decision] || 0) + 1
			if (x.decision !== 'ENVIAR') continue
			res.enviados++
			res.por_idioma[x.idioma || '?'] = (res.por_idioma[x.idioma || '?'] || 0) + 1
			const o = x.orderId ? pedidosPorId.get(x.orderId) : null
			const clientId = o?.clientId
			const t0 = new Date(x.startedAt)
			const pagos = clientId ? [...(pagosPorFamilia.get(clientId) || []), ...(matriculasPorFamilia.get(clientId) || [])].filter((t) => t >= t0) : []
			x.pagoTras = pagos.length ? new Date(Math.min(...pagos)).toISOString() : null
			if (x.pagoTras) { res.enviados_pagaron++; if (new Date(x.pagoTras) - t0 <= 24 * 3600000) res.enviados_pagaron_24h++ } else res.enviados_sin_pagar++
		}
		res.pct_enviados_pagaron = pct(res.enviados_pagaron, res.enviados)
		out.n8n.resumen = res
	}

	fs.mkdirSync(path.join(REPO, 'data'), { recursive: true })
	const f = path.join(REPO, 'data', `cestas-${hoy}.json`)
	fs.writeFileSync(f, JSON.stringify(out, null, 1))

	// Resumen
	const fila = (s) => `${s.semana} | ${s.familias} | ${s.pedidos} | ${s.pagadas} (${h1(s.pct_pagadas)} %) | ${s.por_otra_via} | ${s.pagadas_2h} | ${s.abiertas_a_las_2h} | ${s.pagadas_tarde} (${h1(s.pct_recuperadas_tras_2h)} %) | ${s.pagadas_tarde_24h} | ${h1(s.mediana_horas_pago_tarde)}`
	console.log(`Cestas de curso directo por familia, semanas ISO ${desde} → ${hasta} (pagos leídos hasta hoy, ${hoy}). WhatsApp a las 2 h desde el ${WHATSAPP_DESDE} (semana ${wWA}).`)
	console.log('semana | familias | pedidos | pagadas (%) | por otra vía | pagadas ≤ 2 h | abiertas a las 2 h | pagadas tarde (% de las abiertas a las 2 h) | de ellas ≤ 24 h | mediana h del pago tarde')
	for (const s of landing.semanas) console.log(fila(s))
	const lb = out.linea_base, cw = out.con_whatsapp
	console.log(`línea base (sem. ${lb.semanas.join(', ')}): ${lb.familias} familias, pagadas ${lb.pct_pagadas} %, recuperadas tras 2 h ${lb.pagadas_tarde} de ${lb.familias - lb.pagadas_2h} (${lb.pct_recuperadas_tras_2h} %)`)
	console.log(`con WhatsApp (sem. ${cw.semanas.join(', ') || '—'}): ${cw.familias || 0} familias, pagadas ${cw.pct_pagadas ?? '—'} %, recuperadas tras 2 h ${cw.pagadas_tarde || 0} de ${(cw.familias || 0) - (cw.pagadas_2h || 0)} (${cw.pct_recuperadas_tras_2h ?? '—'} %)`)
	if (panel.semanas.length) {
		console.log('\nCestas de matrícula del panel de familias (students.diluu.com), mismas columnas:')
		for (const s of panel.semanas) console.log(fila(s))
	}
	console.log('')
	if (!out.n8n.disponible) console.log(`n8n: sin dato (${out.n8n.motivo})`)
	else {
		const r = out.n8n.resumen
		console.log(`n8n «Cestas › 2 h sin pagar», ejecuciones en el rango: ${out.n8n.ejecuciones.length} · decisiones ${JSON.stringify(r.por_decision)}`)
		console.log(`WhatsApp enviados ${r.enviados} (${JSON.stringify(r.por_idioma)}) · pagaron después ${r.enviados_pagaron} (${r.pct_enviados_pagaron ?? '—'} %), en 24 h ${r.enviados_pagaron_24h} · sin pagar ${r.enviados_sin_pagar}`)
		if (out.n8n.ejecuciones.length && !out.n8n.ejecuciones.some((x) => x.decision !== 'SIN_DECISION')) console.log('aviso: ninguna ejecución trae el nodo «Decidir»: comprueba los nombres de los nodos en n8n')
	}
	console.log(`\nescrito ${path.relative(REPO, f)}`)
}

main().catch((e) => { console.error(e.message); process.exit(1) })
