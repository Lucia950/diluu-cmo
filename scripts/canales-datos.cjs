#!/usr/bin/env node
// Familias nuevas por canal de origen, para el bloque «Por canal» del artefacto «Plan 2027 de Diluu»
// (dashboard/plan-2027-data.js, `canales`). Base de producción, solo lectura, una conexión.
//
//   node scripts/canales-datos.cjs                      → mes en curso y año en curso, hasta ayer
//   node scripts/canales-datos.cjs 2026-12-16           → hasta ese día incluido
//   node scripts/canales-datos.cjs 2027-01-31 --desde 2027-01-01
//
// Familia nueva = su primera matrícula de la historia cae en el periodo (docs/medicion/fuentes.md). Su canal es el de su
// prueba: (1) prueba referida (reserva con sourceId «referral:») → referidos; (2) el pedido de prueba de pago más antiguo
// de la familia (`direct_trial_orders`, existe desde el 23 jul 2026) → canal de la URL del pedido (`tracking.sourceUrl`);
// (3) si no hay pedido de prueba, el pedido de matrícula (`enrolment_orders`, curso directo); (4) si nada lleva origen,
// «otros» (pruebas anteriores a julio, reservas hechas por ventas, Seal).
// Canal de una URL: redes orgánicas (utm_source ig, manychat, tiktok… sin medium paid) → Meta (utm_id, fbclid, utm_source
// facebook, o la cookie `fbc` de un clic en un anuncio) → Google Ads (gclid, utm_source google) → email y WhatsApp →
// orgánico y directo (sin utm, o utm de un asistente de IA).
// Aviso: Stripe guarda el primer origen de la visita y la base la URL del momento del pago. Contraste oct–dic 2026 sobre
// las pruebas pagadas: Meta 180 / 314 / 146 aquí frente a 166 / 297 / 133 en Stripe (≈ 6–10 % de más); orgánico y directo
// 130 / 138 / 68 frente a 130 / 144 / 75. Las PRUEBAS por canal del artefacto salen de Stripe (scripts/stripe-semana.sql,
// consulta 3); este script solo pone las FAMILIAS y deja sus pruebas como contraste.
// CIERRE (bloque `cierre`): el canal de arriba es el de la prueba, así que un email que convence a una familia que probó
// por un anuncio no suma en «email». Para verlo se cuentan aparte las familias con un pedido de matrícula pagado cuyo
// enlace venía de un email o de un WhatsApp (utm_source brevo o whatsapp, o utm_medium email), por campaña (utm_campaign)
// y separando las nuevas (no tenían ninguna matrícula antes de ese pedido) de las que ya habían sido alumnas. Una familia
// cuenta una vez por periodo, en su primer pedido de ese tipo; si tiene uno de campaña y otro de carrito, en la campaña.
// No es incremental: no dice cuántas habrían comprado igual (carrito, línea base del 4 nov 2026: 61,5 % pagaba sola).
// Escribe data/canales-AAAA-MM-DD.json (fuera de git) e imprime solo recuentos: ningún dato personal sale del proceso.

const fs = require('fs')
const path = require('path')
const os = require('os')

const REPO = path.resolve(__dirname, '..')
const ORIGEN_DESDE = '2026-10-01' // antes, un tercio de las pruebas no llevaba origen (15–30 sep: 61 de 181)
const CODIGOS_INTERNOS = ['referral:DILUU-P7WE8Q', 'referral:DILUU-UUYRUZ']
const REDES = ['ig', 'instagram', 'manychat', 'tiktok', 'linktree', 'youtube', 'facebook_org', 'creadora']
const IA = /chatgpt|openai|perplexity|gemini|copilot|claude/
const CANALES = ['meta', 'google', 'organico', 'redes', 'email', 'referidos', 'otros']

const pluginLib = () => {
	const base = path.join(os.homedir(), '.claude/plugins/cache/diluu/diluu-ops')
	const dirs = fs.readdirSync(base).map((d) => path.join(base, d, 'scripts/lib/mongo.cjs')).filter(fs.existsSync)
	if (!dirs.length) throw new Error('No encuentro lib/mongo.cjs del plugin diluu-ops')
	dirs.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)
	return require(dirs[0])
}

const iso = (d) => d.toISOString().slice(0, 10)
const ayer = () => { const d = new Date(); d.setUTCDate(d.getUTCDate() - 1); return iso(d) }
const args = process.argv.slice(2)
const FIN = args.find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a)) || ayer()
const iDesde = args.indexOf('--desde')
const enero = `${FIN.slice(0, 4)}-01-01`
const DESDE = iDesde >= 0 ? args[iDesde + 1] : (enero < ORIGEN_DESDE ? ORIGEN_DESDE : enero)
const MES_INI = `${FIN.slice(0, 7)}-01`
const finExcl = (() => { const d = new Date(FIN + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return iso(d) })()

const params = (u) => { try { return new URL(u).searchParams } catch (e) { return new URLSearchParams() } }
// Devuelve el canal, o null si la URL no dice nada (sin utm ni cookie de anuncio).
function canalDe(tracking) {
	const p = params((tracking && tracking.sourceUrl) || ''), us = (p.get('utm_source') || '').toLowerCase(), um = (p.get('utm_medium') || '').toLowerCase()
	if (REDES.includes(us) && um !== 'paid') return 'redes'
	if (p.get('utm_id') || p.get('fbclid') || ['facebook', 'fb', 'meta'].includes(us) || (REDES.includes(us) && um === 'paid')) return 'meta'
	if (p.get('gclid') || p.get('gbraid') || p.get('wbraid') || us === 'google') return 'google'
	if (us === 'brevo' || um === 'email' || us === 'whatsapp') return 'email'
	if (IA.test(us)) return 'organico'
	if (us) return 'otros'
	if (tracking && tracking.fbc) return 'meta'
	return null
}
const vacio = () => Object.fromEntries(CANALES.map((c) => [c, 0]))

async function main(db) {
	const E = db.collection('v3-enrolments'), B = db.collection('v3-bookings'), T = db.collection('direct_trial_orders'), M = db.collection('enrolment_orders')
	// 1. Familias nuevas desde DESDE: primera matrícula de la historia y la prueba de esa matrícula.
	const nuevas = await E.aggregate([
		{ $sort: { createdAt: 1 } },
		{ $group: { _id: '$client.id', first: { $first: '$createdAt' }, trial: { $first: '$trialBookingId' } } },
		{ $match: { first: { $gte: DESDE, $lt: finExcl } } },
	]).toArray()
	const ids = nuevas.map((f) => f._id)
	// 2. Pruebas referidas de esas familias (por la reserva de la matrícula o por cualquier reserva referida de la familia).
	const referidas = new Set((await B.find({ 'client.id': { $in: ids }, type: 'TRIAL', sourceId: { $regex: '^referral:', $nin: CODIGOS_INTERNOS } }, { projection: { 'client.id': 1 } }).toArray()).map((b) => b.client.id))
	// 3. Pedido de prueba de pago más antiguo de cada familia, y pedido de matrícula más antiguo.
	const masAntiguo = async (col) => {
		const m = new Map()
		for (const o of await col.find({ clientId: { $in: ids }, status: 'processed' }, { projection: { clientId: 1, createdAt: 1, 'tracking.sourceUrl': 1, 'tracking.fbc': 1 } }).sort({ createdAt: 1 }).toArray()) if (!m.has(o.clientId)) m.set(o.clientId, o)
		return m
	}
	const prueba = await masAntiguo(T), matricula = await masAntiguo(M)
	const fam = { mes: vacio(), acum: vacio() }, via = { referida: 0, pedido_prueba: 0, pedido_matricula: 0, sin_origen: 0 }
	for (const f of nuevas) {
		let c
		if (referidas.has(f._id)) { c = 'referidos'; via.referida++ }
		else if (prueba.has(f._id)) { c = canalDe(prueba.get(f._id).tracking) || 'organico'; via.pedido_prueba++ }
		else if (matricula.has(f._id) && canalDe(matricula.get(f._id).tracking)) { c = canalDe(matricula.get(f._id).tracking); via.pedido_matricula++ }
		else { c = 'otros'; via.sin_origen++ }
		fam.acum[c]++
		if (f.first >= MES_INI) fam.mes[c]++
	}
	// 4. Contraste: pruebas pagadas por canal con la misma clasificación (la cifra oficial es la de Stripe) y pruebas referidas.
	const pru = { mes: vacio(), acum: vacio() }
	const pedidos = await T.find({ status: 'processed', createdAt: { $gte: new Date(DESDE + 'T00:00:00Z'), $lt: new Date(finExcl + 'T00:00:00Z') } }, { projection: { createdAt: 1, 'customer.name': 1, 'customer.phone': 1, 'customer.country': 1, 'tracking.sourceUrl': 1, 'tracking.fbc': 1 } }).toArray()
	for (const o of pedidos) {
		const k = o.customer || {}
		if (/lucia|lily|lilita/i.test(k.name || '') || String(k.phone || '').startsWith('+34') || k.country === 'ID') continue
		const c = canalDe(o.tracking) || 'organico'
		pru.acum[c]++
		if (iso(o.createdAt) >= MES_INI) pru.mes[c]++
	}
	const refs = await B.find({ type: 'TRIAL', sourceId: { $regex: '^referral:', $nin: CODIGOS_INTERNOS }, cancelled: null, createdAt: { $gte: DESDE, $lt: finExcl } }, { projection: { createdAt: 1 } }).toArray()
	pru.acum.referidos = refs.length
	pru.mes.referidos = refs.filter((b) => b.createdAt >= MES_INI).length
	// 5. Cierre: familias cuya compra llegó por un enlace de email o WhatsApp, por campaña.
	const dia = (d) => iso(new Date(d))
	const pedidosMat = await M.find({ status: 'processed', createdAt: { $gte: new Date(DESDE + 'T00:00:00Z'), $lt: new Date(finExcl + 'T00:00:00Z') } }, { projection: { clientId: 1, createdAt: 1, 'tracking.sourceUrl': 1 } }).sort({ createdAt: 1 }).toArray()
	const propios = []
	for (const o of pedidosMat) {
		const p = params((o.tracking && o.tracking.sourceUrl) || ''), us = (p.get('utm_source') || '').toLowerCase(), um = (p.get('utm_medium') || '').toLowerCase()
		const via = us === 'whatsapp' || um === 'whatsapp' ? 'whatsapp' : (us === 'brevo' || um === 'email') ? 'email' : null
		if (via) propios.push({ fam: o.clientId, fecha: dia(o.createdAt), via, camp: (p.get('utm_campaign') || '(sin campaña)').toLowerCase() })
	}
	const primeras = new Map((await E.aggregate([{ $match: { 'client.id': { $in: [...new Set(propios.map((o) => o.fam))] } } }, { $group: { _id: '$client.id', first: { $min: '$createdAt' } } }]).toArray()).map((f) => [f._id, String(f.first).slice(0, 10)]))
	const esCarrito = (o) => /carrito|cesta|cart/.test(o.camp)
	const cierreDe = (desde) => {
		const porFam = new Map()
		for (const o of propios) { if (o.fecha < desde) continue; const a = porFam.get(o.fam); if (!a || (esCarrito(a) && !esCarrito(o))) porFam.set(o.fam, o) }
		const filas = {}
		for (const [fam, o] of porFam) {
			const k = `${o.via} · ${o.camp}`, f = (filas[k] = filas[k] || { via: o.via, campana: o.camp, nuevas: 0, ya_alumnas: 0 })
			// Nueva: su primera matrícula de la historia no es anterior a la víspera de este pedido (el pedido crea la matrícula).
			const prim = primeras.get(fam), vispera = dia(new Date(o.fecha + 'T00:00:00Z').getTime() - 864e5)
			if (!prim || prim >= vispera) f.nuevas++; else f.ya_alumnas++
		}
		return Object.values(filas).sort((a, b) => b.nuevas + b.ya_alumnas - a.nuevas - a.ya_alumnas)
	}
	const cierre = { mes: cierreDe(MES_INI), acum: cierreDe(DESDE) }
	const suma = (o) => Object.values(o).reduce((s, n) => s + n, 0)
	return {
		hasta: FIN, mes: { desde: MES_INI, familias_nuevas: fam.mes, total: suma(fam.mes), pruebas_base: pru.mes },
		acum: { desde: DESDE, familias_nuevas: fam.acum, total: suma(fam.acum), pruebas_base: pru.acum }, atribuidas_por: via, cierre,
	}
}

pluginLib().withDb(main).then((out) => {
	const dir = path.join(REPO, 'data')
	fs.mkdirSync(dir, { recursive: true })
	fs.writeFileSync(path.join(dir, `canales-${FIN}.json`), JSON.stringify(out, null, 2))
	const fila = (o) => CANALES.map((c) => `${c} ${o[c]}`).join(' · ')
	console.log(`Familias nuevas por canal, hasta el ${FIN} (base de producción)`)
	console.log(`mes (desde ${out.mes.desde}): ${out.mes.total} → ${fila(out.mes.familias_nuevas)}`)
	console.log(`acumulado (desde ${out.acum.desde}): ${out.acum.total} → ${fila(out.acum.familias_nuevas)}`)
	console.log(`atribuidas por: ${JSON.stringify(out.atribuidas_por)}`)
	console.log(`contraste, pruebas en la base · mes: ${fila(out.mes.pruebas_base)}`)
	console.log(`contraste, pruebas en la base · acumulado: ${fila(out.acum.pruebas_base)}`)
	for (const k of ['mes', 'acum']) {
		const l = out.cierre[k], n = l.reduce((s, f) => s + f.nuevas, 0), y = l.reduce((s, f) => s + f.ya_alumnas, 0)
		console.log(`cierre por email o WhatsApp · ${k}: ${n} nuevas y ${y} que ya habían sido alumnas → ${l.map((f) => `${f.via} ${f.campana} ${f.nuevas}+${f.ya_alumnas}`).join(' · ')}`)
	}
	process.exit(0)
}).catch((e) => { console.error('ERROR', String(e.message).replace(/mongodb(\+srv)?:\/\/\S+/g, '[oculto]')); process.exit(1) })
