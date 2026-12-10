#!/usr/bin/env node
// Tamaño de las audiencias de retargeting por email y WhatsApp (10 dic 2026). Solo lectura, base de producción.
// Uso: node scripts/audiencias-retargeting.cjs  → imprime y escribe data/audiencias-retargeting-AAAA-MM-DD.json
// Familias (client.id), nunca datos personales. Segmentos:
//  A. Probaron: asistieron a alguna clase de prueba y nunca han tenido matrícula.
//  B. No llegaron a probar: reservaron prueba, no asistieron a ninguna (no presentado o cancelada) y sin matrícula.
//  C. Exalumnos: tuvieron matrícula y hoy no tienen ninguna plaza activa.
// Cada uno por antigüedad del último contacto (≤ 90 días, 91–365, > 365) y por idioma.
const fs = require('fs'), path = require('path'), os = require('os')
const base = path.join(os.homedir(), '.claude/plugins/cache/diluu/diluu-ops')
const lib = fs.readdirSync(base).map((d) => path.join(base, d, 'scripts/lib/mongo.cjs')).filter(fs.existsSync).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0]
const { withDb } = require(lib)
const HOY = new Date().toISOString().slice(0, 10)
const dias = (a) => (new Date(HOY) - new Date(String(a).slice(0, 10))) / 86400000
const tramo = (d) => (d <= 90 ? '0-90' : d <= 365 ? '91-365' : '>365')
const str = (x) => (x instanceof Date ? x.toISOString() : String(x || ''))
withDb(async (db) => {
	const B = db.collection('v3-bookings'), E = db.collection('v3-enrolments'), R = db.collection('v3-trial-results')
	const mats = await E.find({}, { projection: { 'client.id': 1, end: 1, createdAt: 1, 'course.subject': 1 } }).toArray()
	const fam = new Map()
	for (const m of mats) {
		const id = m.client && m.client.id; if (!id) continue
		const f = fam.get(id) || { activa: false, ultima: '', subj: new Set() }
		const fin = m.end && m.end.lastLesson ? str(m.end.lastLesson) : null
		if (!m.end || (fin && fin.slice(0, 10) >= HOY)) f.activa = true
		if (fin && fin > f.ultima) f.ultima = fin
		if (m.course && m.course.subject) f.subj.add(m.course.subject)
		fam.set(id, f)
	}
	const pruebas = await B.find({ type: 'TRIAL' }, { projection: { id: 1, lessonStart: 1, cancelled: 1, 'client.id': 1, 'course.subject': 1 } }).toArray()
	const res = await R.find({}, { projection: { bookingId: 1, attended: 1 } }).toArray()
	const att = new Map(res.map((r) => [r.bookingId, r.attended]))
	const tr = new Map()
	for (const p of pruebas) {
		const id = p.client && p.client.id; if (!id) continue
		const t = tr.get(id) || { asistio: false, ultima: '', subj: new Set(), n: 0 }
		const ls = str(p.lessonStart); t.n++
		if (att.get(p.id) === true) t.asistio = true
		if (ls > t.ultima) t.ultima = ls
		if (p.course && p.course.subject) t.subj.add(p.course.subject)
		tr.set(id, t)
	}
	const seg = () => ({ total: 0, '0-90': 0, '91-365': 0, '>365': 0, SPANISH: 0, FRENCH: 0, futura: 0 })
	const out = { fecha: HOY, familias_con_prueba: tr.size, familias_con_matricula: fam.size, probaron: seg(), no_llegaron: seg(), exalumnos: seg(), exalumnos_con_prueba_registrada: 0 }
	const suma = (s, d, subj) => { s.total++; if (d < 0) s.futura++; else s[tramo(d)]++; for (const x of subj) if (s[x] !== undefined) s[x]++ }
	for (const [id, t] of tr) {
		if (fam.has(id)) continue
		suma(t.asistio ? out.probaron : out.no_llegaron, dias(t.ultima), t.subj)
	}
	for (const [id, f] of fam) {
		if (f.activa) continue
		suma(out.exalumnos, f.ultima ? dias(f.ultima) : 9999, f.subj)
		if (tr.has(id)) out.exalumnos_con_prueba_registrada++
	}
	out.familias_activas = [...fam.values()].filter((f) => f.activa).length
	out.primera_prueba_registrada = pruebas.map((p) => str(p.lessonStart)).filter(Boolean).sort()[0]
	out.resultados_de_prueba_registrados = res.length
	console.log(JSON.stringify(out, null, 1))
	const file = path.join(__dirname, '..', 'data', `audiencias-retargeting-${HOY}.json`)
	fs.writeFileSync(file, JSON.stringify(out, null, 2))
}).then(() => process.exit(0)).catch((e) => { console.error('ERROR', String(e.message).replace(/mongodb(\+srv)?:\/\/\S+/g, '[oculto]')); process.exit(1) })
