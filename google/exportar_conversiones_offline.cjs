#!/usr/bin/env node
// Genera el CSV de conversiones offline para Google Ads a partir de producción (solo lectura).
// Uso (desde la raíz del repo): node google/exportar_conversiones_offline.cjs [dias=85]
// Salida, en esta carpeta: conversiones_offline.csv (formato de subida de Google Ads), resumen_embudo_google.csv,
// pruebas_google_por_dia.csv (pruebas compradas por día y utm_campaign, para contrastar una semana con Google)
// y embudo_generado.json (cuándo se generó: la nube lo usa para saber si los CSV están al día).
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const CONV_PRUEBA = 'Auto-created conversion action for qualified leads'; // prueba asistida
const CONV_MATRICULA = 'Auto-created conversion action for converted leads'; // matrícula pagada

function mongoRead() {
  const base = path.join(os.homedir(), '.claude/plugins/cache/diluu/diluu-ops');
  const versions = fs.readdirSync(base)
    .map((v) => ({ v, t: fs.statSync(path.join(base, v)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  for (const { v } of versions) {
    const p = path.join(base, v, 'scripts/mongo-read.cjs');
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No encuentro mongo-read.cjs del plugin diluu-ops');
}

const dias = Number(process.argv[2] || 85); // Google solo acepta clics de los últimos 90 días
const desde = new Date(Date.now() - dias * 86400000).toISOString();

const pipeline = [
  { $match: { status: 'processed', createdAt: { $gte: { $date: desde } },
      'tracking.sourceUrl': { $regex: 'gclid=|gbraid=|wbraid=|utm_source=google' } } },
  { $project: { createdAt: 1, clientId: 1, country: '$customer.country', url: '$tracking.sourceUrl',
      bids: '$result.created.bookingId' } },
  { $lookup: { from: 'v3-bookings', localField: 'bids', foreignField: 'id', as: 'bk' } },
  { $lookup: { from: 'v3-trial-results', localField: 'bids', foreignField: 'bookingId', as: 'tr' } },
  { $lookup: { from: 'v3-enrolments', localField: 'bids', foreignField: 'trialBookingId', as: 'en' } },
  { $lookup: { from: 'enrolment_orders', let: { c: '$clientId', t: '$createdAt' },
      pipeline: [
        { $match: { $expr: { $and: [{ $eq: ['$clientId', '$$c'] }, { $eq: ['$status', 'processed'] }, { $gte: ['$createdAt', '$$t'] }] } } },
        { $sort: { createdAt: 1 } }, { $limit: 1 },
        { $project: { _id: 0, createdAt: 1, currency: 1, total: '$quote.total' } }],
      as: 'eo' } },
  { $project: { _id: 0, createdAt: 1, country: 1, url: 1,
      asistio: { $filter: { input: '$tr', cond: { $eq: ['$$this.attended', true] } } },
      convertidos: { $sum: { $map: { input: '$bk', in: { $size: { $ifNull: ['$$this.convertedEnrolmentIds', []] } } } } },
      enCreated: { $min: '$en.createdAt' }, eo: 1 } },
  { $sort: { createdAt: 1 } },
];

const raw = execFileSync('node', [mongoRead(), 'aggregate', 'direct_trial_orders', JSON.stringify(pipeline), '--limit', '500'],
  { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const orders = JSON.parse(raw);
if (orders.length >= 500) console.error('AVISO: 500 pedidos o más; reduce el número de días.');

const param = (url, k) => { const m = url.match(new RegExp('[?&]' + k + '=([^&#]+)')); return m ? decodeURIComponent(m[1]) : ''; };
const iso = (d) => (typeof d === 'string' ? d : d && d.$date ? d.$date : null);
const fmt = (d) => new Date(d).toISOString().slice(0, 19).replace('T', ' ') + '+0000';

const rows = [];
const embudo = {};
const porDia = {};
for (const o of orders) {
  const gclid = param(o.url, 'gclid');
  const camp = param(o.url, 'utm_campaign') || '(sin utm)';
  const dia = String(iso(o.createdAt) || '').slice(0, 10);
  const d = (porDia[dia + ',' + camp] = porDia[dia + ',' + camp] || { pruebas: 0, conGclid: 0 });
  d.pruebas++;
  if (gclid) d.conGclid++;
  const e = (embudo[camp] = embudo[camp] || { pruebas: 0, asistidas: 0, matriculas: 0, sinGclid: 0 });
  e.pruebas++;
  if (!gclid) e.sinGclid++;

  const asistida = o.asistio.map((t) => t.lessonStart).sort()[0];
  if (asistida) {
    e.asistidas++;
    if (gclid) rows.push([gclid, CONV_PRUEBA, fmt(asistida), '', '']);
  }
  const eo = o.eo[0];
  const matriculaAt = (eo && iso(eo.createdAt)) || (o.convertidos > 0 || o.enCreated ? o.enCreated : null);
  if (eo || o.convertidos > 0) {
    e.matriculas++;
    const t = matriculaAt || asistida || iso(o.createdAt);
    if (gclid) rows.push([gclid, CONV_MATRICULA, fmt(t), eo ? (eo.total / 100).toFixed(2) : '', eo ? eo.currency : '']);
  }
}

const csv = ['Parameters:TimeZone=+0000', 'Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency']
  .concat(rows.map((r) => r.join(','))).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'conversiones_offline.csv'), csv);

const res = ['campaña (utm),pruebas compradas,pruebas asistidas,matrículas,sin gclid']
  .concat(Object.entries(embudo).map(([c, v]) => [c, v.pruebas, v.asistidas, v.matriculas, v.sinGclid].join(','))).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'resumen_embudo_google.csv'), res);

// Pruebas compradas por día (fecha UTC del pedido) y campaña: solo recuentos, sin datos de clientes
const dias_csv = ['fecha (UTC),campaña (utm),pruebas compradas,con gclid']
  .concat(Object.keys(porDia).sort().map((k) => [k, porDia[k].pruebas, porDia[k].conGclid].join(','))).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'pruebas_google_por_dia.csv'), dias_csv);
fs.writeFileSync(path.join(__dirname, 'embudo_generado.json'), JSON.stringify(
  { generado: new Date().toISOString(), dias, desde: desde.slice(0, 10), pedidos: orders.length, filas: rows.length }, null, 2) + '\n');

console.log(`Pedidos de prueba desde Google (${dias} días): ${orders.length}`);
console.log(`Filas para subir a Google Ads: ${rows.length}`);
console.log(res);
