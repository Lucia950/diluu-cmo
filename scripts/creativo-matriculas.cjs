#!/usr/bin/env node
// Matrícula de las familias que reservaron su prueba desde un anuncio concreto (o una creadora), en la base de producción.
// Solo lectura, una conexión. Añadido el 23 dic 2026 (pregunta de Lucia: ¿merece la pena seguir con Yoandy?).
//
//   node scripts/creativo-matriculas.cjs "andy|aleman"                       → familias cuyo pedido de prueba trae ese utm
//   node scripts/creativo-matriculas.cjs "andy" --comparar "britney"         → y un segundo grupo con la misma vara
//   node scripts/creativo-matriculas.cjs "andy" --desde 2026-10-01 --hasta 2026-12-05
//
// Grupo = pedidos de prueba pagados (`direct_trial_orders`, status processed, existe desde el 23 jul 2026) cuya URL
// (`tracking.sourceUrl`, ya decodificada) casa con la expresión, sin mayúsculas. Una familia cuenta una vez, en su primer
// pedido del grupo. Matrícula = primera matrícula de la historia de la familia (`v3-enrolments`); si es anterior a la
// víspera del pedido, la familia «ya era alumna» y no cuenta como conseguida por el anuncio.
// Imprime solo recuentos y una fila por familia con fechas (ningún nombre, email ni teléfono sale del proceso).
// Aviso: la base guarda la URL del momento del pago; Stripe, el primer origen de la visita. Los recuentos difieren un poco.

const fs = require('fs')
const path = require('path')
const os = require('os')

const pluginLib = () => {
	const base = path.join(os.homedir(), '.claude/plugins/cache/diluu/diluu-ops')
	const dirs = fs.readdirSync(base).map((d) => path.join(base, d, 'scripts/lib/mongo.cjs')).filter(fs.existsSync)
	if (!dirs.length) throw new Error('No encuentro lib/mongo.cjs del plugin diluu-ops')
	dirs.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)
	return require(dirs[0])
}

const args = process.argv.slice(2)
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d }
const RE = args[0] && !args[0].startsWith('--') ? args[0] : null
if (!RE) { console.error('Uso: node scripts/creativo-matriculas.cjs "<expresión>" [--comparar "<expresión>"] [--desde AAAA-MM-DD] [--hasta AAAA-MM-DD]'); process.exit(1) }
const CMP = opt('--comparar', null)
const DESDE = opt('--desde', '2026-07-23'), HASTA = opt('--hasta', new Date().toISOString().slice(0, 10))
const HOY = new Date().toISOString().slice(0, 10)
const iso = (d) => new Date(d).toISOString().slice(0, 10)
const dias = (a, b) => Math.round((new Date(b.slice(0, 10)) - new Date(a.slice(0, 10))) / 864e5)
const decod = (u) => { try { return decodeURIComponent(u || '') } catch (e) { return u || '' } }
const param = (u, k) => { try { return new URL(u).searchParams.get(k) || '' } catch (e) { return '' } }

async function grupo(db, expr, pedidos) {
	const re = new RegExp(expr, 'i')
	const E = db.collection('v3-enrolments'), B = db.collection('v3-bookings'), R = db.collection('v3-trial-results'), M = db.collection('enrolment_orders')
	const porFam = new Map()
	for (const o of pedidos) if (re.test(decod(o.tracking && o.tracking.sourceUrl)) && !porFam.has(o.clientId)) porFam.set(o.clientId, o)
	const ids = [...porFam.keys()]
	const mats = await E.find({ 'client.id': { $in: ids } }, { projection: { 'client.id': 1, createdAt: 1, end: 1 } }).toArray()
	const pruebas = await B.find({ 'client.id': { $in: ids }, type: 'TRIAL' }, { projection: { id: 1, 'client.id': 1, cancelled: 1 } }).toArray()
	const res = new Map((await R.find({ bookingId: { $in: pruebas.map((p) => p.id) } }, { projection: { bookingId: 1, attended: 1 } }).toArray()).map((r) => [r.bookingId, r.attended]))
	const compras = await M.find({ clientId: { $in: ids }, status: 'processed' }, { projection: { clientId: 1, createdAt: 1, 'tracking.sourceUrl': 1 } }).sort({ createdAt: 1 }).toArray()
	const filas = []
	for (const [id, o] of porFam) {
		const f = iso(o.createdAt), vispera = iso(new Date(f + 'T00:00:00Z').getTime() - 864e5)
		const m = mats.filter((x) => x.client.id === id).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)))
		const primera = m.length ? String(m[0].createdAt).slice(0, 10) : null
		const asist = pruebas.filter((p) => p.client.id === id).map((p) => res.get(p.id))
		const compra = compras.find((c) => c.clientId === id)
		const src = compra ? decod(compra.tracking && compra.tracking.sourceUrl) : ''
		filas.push({
			pedido: f, pais: (o.customer && o.customer.country) || '?', anuncio: (param(decod(o.tracking.sourceUrl), 'utm_term') || '(sin utm_term)').slice(0, 60),
			asistio: asist.includes(true) ? 'sí' : asist.includes(false) ? 'no' : 'sin dato',
			ya_alumna: !!primera && primera < vispera, matricula: primera && primera >= vispera ? primera : null,
			dias: primera && primera >= vispera ? dias(f, primera) : null,
			plazas_activas: m.filter((x) => !x.end || !x.end.lastLesson || String(x.end.lastLesson).slice(0, 10) >= HOY).length,
			cierre: compra ? [param(src, 'utm_source'), param(src, 'utm_campaign')].filter(Boolean).join(' / ') || new URL(src || 'https://x/').pathname : '',
		})
	}
	filas.sort((a, b) => a.pedido.localeCompare(b.pedido))
	const nuevas = filas.filter((x) => !x.ya_alumna), mat = nuevas.filter((x) => x.matricula)
	const madura = (n) => nuevas.filter((x) => dias(x.pedido, HOY) >= n)
	const pct = (a, b) => (b ? `${a} de ${b} (${Math.round((100 * a) / b)} %)` : '—')
	return {
		filas,
		resumen: {
			familias: filas.length, ya_alumnas: filas.length - nuevas.length, sin_alumnas: nuevas.length,
			asistieron: nuevas.filter((x) => x.asistio === 'sí').length, no_asistieron: nuevas.filter((x) => x.asistio === 'no').length,
			matricula_14d: pct(madura(14).filter((x) => x.dias !== null && x.dias <= 14).length, madura(14).length),
			matricula_30d: pct(madura(30).filter((x) => x.dias !== null && x.dias <= 30).length, madura(30).length),
			matricula_hasta_hoy: pct(mat.length, nuevas.length),
			siguen_activas: mat.filter((x) => x.plazas_activas > 0).length,
			plazas_activas: mat.reduce((s, x) => s + x.plazas_activas, 0),
		},
	}
}

pluginLib().withDb(async (db) => {
	const pedidos = (await db.collection('direct_trial_orders').find(
		{ status: 'processed', createdAt: { $gte: new Date(DESDE + 'T00:00:00Z'), $lt: new Date(new Date(HASTA + 'T00:00:00Z').getTime() + 864e5) } },
		{ projection: { clientId: 1, createdAt: 1, 'customer.name': 1, 'customer.phone': 1, 'customer.country': 1, 'tracking.sourceUrl': 1 } },
	).sort({ createdAt: 1 }).toArray()).filter((o) => {
		const k = o.customer || {}
		return !(/lucia|lily|lilita/i.test(k.name || '') || String(k.phone || '').startsWith('+34') || k.country === 'ID')
	})
	const out = { pedidos: pedidos.length, a: await grupo(db, RE, pedidos) }
	if (CMP) out.b = await grupo(db, CMP, pedidos)
	return out
}).then((out) => {
	console.log(`Pedidos de prueba pagados del ${DESDE} al ${HASTA}: ${out.pedidos} (base de producción; hoy ${HOY})`)
	for (const [k, expr] of [['a', RE], ['b', CMP]]) {
		if (!out[k]) continue
		console.log(`\n== /${expr}/i ==`)
		console.log(JSON.stringify(out[k].resumen, null, 1))
		if (k === 'a' || out[k].filas.length <= 40) for (const x of out[k].filas) console.log([x.pedido, x.pais, x.anuncio, `asistió ${x.asistio}`, x.ya_alumna ? 'ya era alumna' : x.matricula ? `matrícula ${x.matricula} (${x.dias} d)` : 'sin matrícula', `activas ${x.plazas_activas}`, x.cierre].join(' | '))
	}
	process.exit(0)
}).catch((e) => { console.error('ERROR', String(e.message).replace(/mongodb(\+srv)?:\/\/\S+/g, '[oculto]')); process.exit(1) })
