#!/usr/bin/env node
// Cruce de las colaboraciones (creadoras y familias del programa de contenidos) con la base de producción.
// Solo lectura, una conexión. Añadido el 24 dic 2026 para la herramienta «Colaboraciones de Diluu».
//
//   node scripts/colaboraciones-datos.cjs <entrada.json> [--semanas 8] [--salida data/colaboraciones-prod-AAAA-MM-DD.json]
//
// Entrada: lista de fichas de la herramienta, [{ id, email, tel }] (un db_list de la colección `colabs` guardado en
// data/, o la semilla). Salida: un objeto { <id>: prod } listo para escribir en el campo `prod` de cada ficha, y
// { sinFicha: [...] } con los descuentos por contenido del panel que no tienen ficha en la herramienta.
//
// Para cada ficha busca la familia por email y, si no, por teléfono (solo dígitos, últimas 9 cifras). De cada familia:
//   - plazas activas (alumno, idioma, profe, día) y si tiene una pausa abierta;
//   - asistencia de las últimas N semanas (lunes a domingo, hora UTC) de `v3-student-attendances`:
//     vino (PRESENT), faltó sin avisar (ABSENT) y faltó avisando (ausencia avisada o pausa). Las clases que canceló la
//     profe o Diluu no cuentan. `seguidas` = faltas sin avisar consecutivas hasta hoy;
//   - acuerdo del panel (Acuerdos de las familias): los aplicados (`v3-family-billings.agreements`) y los pendientes
//     (`v3-pending-family-agreements`), con tipo (FREE = gratis, PERCENT = % de descuento), valor, motivo y fecha;
//   - próximo cobro previsto (importe y moneda), para saber qué se deja de cobrar; `cobros: 'sin-ficha'` si la familia
//     no está en el cobro automático del panel (`v3-family-billings`).
// En la salida van nombres de pila de los alumnos y de las profes (ya los ve el equipo en el panel); no van emails ni
// teléfonos. El fichero de salida queda en data/, fuera de git. Junto a la salida deja la carpeta `escribir/`: un fichero
// por ficha con su campo `prod` y `_escribir.json`, la lista para db_write_files (en tandas de 50; `ajustes/prod` pide
// su ifVersion a mano).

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
const ENTRADA = args[0] && !args[0].startsWith('--') ? args[0] : null
if (!ENTRADA) { console.error('Uso: node scripts/colaboraciones-datos.cjs <entrada.json> [--semanas 8] [--salida <fichero>]'); process.exit(1) }
const SEMANAS = Number(opt('--semanas', 8))
const HOY = new Date().toISOString().slice(0, 10)
const SALIDA = opt('--salida', path.join(__dirname, '..', 'data', `colaboraciones-prod-${HOY}.json`))

const lunes = (iso) => { const d = new Date(iso.slice(0, 10) + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10) }
const masDias = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) }
const digitos = (t) => String(t || '').replace(/\D/g, '')
const cola = (t) => { const d = digitos(t); return d.length >= 8 ? d.slice(-9) : '' }
const IDIOMA = { SPANISH: 'es', FRENCH: 'fr', PORTUGUESE: 'pt' }
const DIA = { Monday: 'lun', Tuesday: 'mar', Wednesday: 'mié', Thursday: 'jue', Friday: 'vie', Saturday: 'sáb', Sunday: 'dom' }
const AVISADA = new Set(['ABSENT_BY_STUDENT_ABSENCE', 'ABSENT_BY_PAUSE', 'ABSENT_BY_LONG_PAUSE'])
// Motivos del panel que son un acuerdo de contenido (los demás descuentos no son de esta herramienta)
const ES_CONTENIDO = /ugc|contenido|creador|influ|colab/i

const leerEntrada = () => {
	const crudo = fs.readFileSync(ENTRADA, 'utf8').trim()
	let filas
	try { const j = JSON.parse(crudo); filas = Array.isArray(j) ? j : j.colabs ? Object.entries(j.colabs).map(([id, d]) => ({ id, ...d })) : Object.entries(j).map(([id, d]) => ({ id, ...d })) }
	catch { filas = crudo.split('\n').filter(Boolean).map((l) => JSON.parse(l)) }                 // un documento por línea (db_list as_file)
	return filas.map((f) => ({ id: f.id, version: f.version || null, email: String((f.data || f).email || '').trim().toLowerCase(), tel: (f.data || f).tel || '' })).filter((f) => f.id)
}

pluginLib().withDb(async (db) => {
	const fichas = leerEntrada()
	const C = db.collection('v3-clients'), E = db.collection('v3-enrolments'), A = db.collection('v3-student-attendances')
	const B = db.collection('v3-family-billings'), P = db.collection('v3-pending-family-agreements'), PA = db.collection('v3-students-pauses')

	// 1. Familia de cada ficha
	const emails = fichas.map((f) => f.email).filter(Boolean)
	const porEmail = new Map()
	for (const c of await C.find({ email: { $in: emails.flatMap((e) => [e, e.toUpperCase()]) } }, { projection: { id: 1, email: 1, phone: 1, country: 1, language: 1 } }).toArray()) porEmail.set(String(c.email).toLowerCase(), c)
	const faltan = fichas.filter((f) => !porEmail.has(f.email))
	for (const f of faltan) {                                                                     // sin distinguir mayúsculas, y por teléfono
		let c = f.email ? await C.findOne({ email: { $regex: '^' + f.email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', $options: 'i' } }, { projection: { id: 1, email: 1, phone: 1, country: 1, language: 1 } }) : null
		if (!c && cola(f.tel)) c = await C.findOne({ phone: { $regex: cola(f.tel) + '$' } }, { projection: { id: 1, email: 1, phone: 1, country: 1, language: 1 } })
		if (c) { f.cliente = c; f.por = f.email && String(c.email).toLowerCase() === f.email ? 'email' : 'teléfono' }
	}
	for (const f of fichas) if (!f.cliente && porEmail.has(f.email)) { f.cliente = porEmail.get(f.email); f.por = 'email' }
	const ids = [...new Set(fichas.filter((f) => f.cliente).map((f) => f.cliente.id))]

	// 2. Matrículas, asistencia, acuerdos y cobros de esas familias
	const desde = masDias(lunes(HOY), -7 * (SEMANAS - 1))
	const matriculas = await E.find({ 'client.id': { $in: ids } }, { projection: { 'client.id': 1, 'student.id': 1, 'student.name': 1, 'course.subject': 1, 'course.teacher.name': 1, 'course.weekday': 1, 'course.ref': 1, startDate: 1, end: 1 } }).toArray()
	const alumnos = [...new Set(matriculas.map((m) => m.student && m.student.id).filter(Boolean))]
	const asist = await A.find({ studentId: { $in: alumnos }, lessonDate: { $gte: desde, $lte: HOY + 'T23:59:59' } }, { projection: { studentId: 1, lessonDate: 1, status: 1 } }).toArray()
	const pausas = await PA.find({ $or: [{ studentId: { $in: alumnos } }, { 'student.id': { $in: alumnos } }] }).toArray().catch(() => [])
	const cobros = await B.find({ clientId: { $in: ids } }, { projection: { clientId: 1, agreements: 1, charges: 1, currency: 1, plan: 1, cancelledSubscription: 1 } }).toArray()
	const pendientes = await P.find({ clientId: { $in: ids } }).toArray()

	const salida = {}
	for (const f of fichas) {
		if (!f.cliente) { salida[f.id] = { encontrada: false, actualizado: HOY }; continue }
		const cid = f.cliente.id
		const mias = matriculas.filter((m) => m.client.id === cid)
		const viva = (m) => !m.end || (m.end.lastLesson && m.end.lastLesson.slice(0, 10) >= HOY)
		const plazas = mias.filter(viva).map((m) => ({ alumno: (m.student.name || '').split(' ')[0], idioma: IDIOMA[m.course.subject] || m.course.subject, profe: (m.course.teacher && m.course.teacher.name || '').split(' ')[0], dia: DIA[m.course.weekday] || m.course.weekday, desde: (m.startDate || '').slice(0, 10), hasta: m.end && m.end.lastLesson ? m.end.lastLesson.slice(0, 10) : null }))
		const sus = new Set(mias.map((m) => m.student.id))
		const filas = asist.filter((a) => sus.has(a.studentId)).sort((a, b) => a.lessonDate.localeCompare(b.lessonDate))
		const semanas = []
		for (let i = 0; i < SEMANAS; i++) semanas.push({ lunes: masDias(desde, 7 * i), vino: 0, falto: 0, aviso: 0 })
		let ultima = null, seguidas = 0
		for (const a of filas) {
			const s = semanas.find((x) => x.lunes === lunes(a.lessonDate)); if (!s) continue
			if (a.status === 'PRESENT') { s.vino++; ultima = a.lessonDate.slice(0, 10); seguidas = 0 }
			else if (a.status === 'ABSENT') { s.falto++; seguidas++ }
			else if (AVISADA.has(a.status)) s.aviso++
		}
		const tot = semanas.reduce((t, s) => ({ vino: t.vino + s.vino, falto: t.falto + s.falto, aviso: t.aviso + s.aviso }), { vino: 0, falto: 0, aviso: 0 })
		const bill = cobros.find((b) => b.clientId === cid)
		const acuerdos = [
			...((bill && bill.agreements) || []).map((g) => ({ estado: 'aplicado', tipo: g.kind, valor: g.value, motivo: String(g.reason || '').slice(0, 90), desde: (g.since || '').slice(0, 10), por: g.by && g.by.name || '' })),
			...pendientes.filter((p) => p.clientId === cid && p.status === 'PENDING').map((g) => ({ estado: 'pendiente', tipo: g.kind, valor: g.value, motivo: String(g.reason || '').slice(0, 90), desde: (g.createdAt || '').slice(0, 10), por: g.by && g.by.name || '', plazasMax: g.maxEnrolments })),
		]
		const prox = bill && (bill.charges || []).filter((c) => c.status === 'SCHEDULED').sort((a, b) => a.chargeAt.localeCompare(b.chargeAt))[0]
		const enPausa = pausas.some((p) => sus.has(p.studentId || (p.student && p.student.id)) && (!p.end || String(p.end).slice(0, 10) >= HOY) && String(p.start || p.startDate || '').slice(0, 10) <= HOY)
		salida[f.id] = {
			encontrada: true, por: f.por, clienteId: cid, pais: f.cliente.country || '', idiomaContacto: f.cliente.language || '', actualizado: HOY,
			plazas, plazasPasadas: mias.filter((m) => !viva(m)).length,
			ultimaBaja: mias.filter((m) => !viva(m)).map((m) => m.end.lastLesson ? m.end.lastLesson.slice(0, 10) : '').sort().pop() || null,
			asistencia: { desde, semanas, ...tot, ultima, seguidas }, enPausa,
			acuerdos,
			cobro: prox ? { fecha: prox.chargeAt.slice(0, 10), importe: prox.amount / 100, moneda: prox.currency } : null,
			cobros: bill ? 'automatico' : 'sin-ficha',          // sin-ficha = la familia no está en el cobro automático del panel
			cancelada: !!(bill && bill.cancelledSubscription),
		}
	}

	// 3. Descuentos por contenido del panel que no tienen ficha en la herramienta
	const conFicha = new Set(ids)
	const todos = await B.find({ 'agreements.0': { $exists: true } }, { projection: { clientId: 1, agreements: 1 } }).toArray()
	const pend = await P.find({ status: 'PENDING' }).toArray()
	const sinFicha = []
	for (const b of todos) for (const g of b.agreements) if (ES_CONTENIDO.test(g.reason || '') && !conFicha.has(b.clientId)) sinFicha.push({ clienteId: b.clientId, estado: 'aplicado', tipo: g.kind, valor: g.value, motivo: String(g.reason).slice(0, 90), desde: (g.since || '').slice(0, 10) })
	for (const g of pend) if (ES_CONTENIDO.test(g.reason || '') && !conFicha.has(g.clientId)) sinFicha.push({ clienteId: g.clientId, estado: 'pendiente', tipo: g.kind, valor: g.value, motivo: String(g.reason).slice(0, 90), desde: (g.createdAt || '').slice(0, 10) })
	for (const s of sinFicha) { const c = await C.findOne({ id: s.clienteId }, { projection: { name: 1, surname: 1 } }); s.nombre = c ? `${c.name || ''} ${c.surname || ''}`.trim() : '' }

	fs.mkdirSync(path.dirname(SALIDA), { recursive: true })
	fs.writeFileSync(SALIDA, JSON.stringify({ hoy: HOY, semanas: SEMANAS, prod: salida, sinFicha }, null, 1))

	// 4. Ficheros para escribir en la base del artefacto con db_write_files (un fichero por ficha, op merge)
	const dir = path.join(path.dirname(SALIDA), 'escribir'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true })
	const lista = []
	for (const f of fichas) {
		const fp = path.join(dir, f.id + '.json')
		fs.writeFileSync(fp, JSON.stringify({ prod: salida[f.id].encontrada ? salida[f.id] : null }))
		lista.push({ op: 'merge', path: 'colabs/' + f.id, file_path: path.resolve(fp), ...(f.version ? { ifVersion: f.version } : {}) })
	}
	const fa = path.join(dir, '_ajustes-prod.json'); fs.writeFileSync(fa, JSON.stringify({ hoy: HOY, sinFicha }))
	lista.push({ op: 'merge', path: 'ajustes/prod', file_path: path.resolve(fa) })
	fs.writeFileSync(path.join(dir, '_escribir.json'), JSON.stringify(lista))
	const v = Object.values(salida)
	console.log(`Fichas: ${fichas.length} · con familia en producción: ${v.filter((x) => x.encontrada).length} · con plaza activa: ${v.filter((x) => x.encontrada && x.plazas.length).length} · con acuerdo en el panel: ${v.filter((x) => x.encontrada && x.acuerdos.length).length}`)
	console.log(`Descuentos por contenido del panel sin ficha: ${sinFicha.length}`)
	console.log(`Salida: ${SALIDA}`)
}).catch((e) => { console.error(e.message); process.exit(1) })
