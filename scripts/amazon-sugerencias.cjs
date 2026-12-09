#!/usr/bin/env node
// Sugerencias del buscador de Amazon (autocompletar) por tienda, como indicador de demanda.
// Uso: node scripts/amazon-sugerencias.cjs [fichero-de-semillas.json] > data/amazon-sugerencias-AAAA-MM-DD.json
// Departamento «todos» (alias=aps): con «stripbooks» y sin sesión la API solo devuelve una sugerencia.
// El orden de las sugerencias es el que da Amazon (de más a menos buscada, aproximado). No da volúmenes.
// Fichero de semillas: { "us": ["spanish workbook for kids", ...], "uk": [...], ... }
const fs = require('fs');

const TIENDAS = {
  us: { host: 'completion.amazon.com', mid: 'ATVPDKIKX0DER' },
  uk: { host: 'completion.amazon.co.uk', mid: 'A1F83G8C2ARO7P' },
  ca: { host: 'completion.amazon.ca', mid: 'A2EUQ1WTGCTBG2' },
  au: { host: 'completion.amazon.com.au', mid: 'A39IBJ37TRP1C6' },
  fr: { host: 'completion.amazon.fr', mid: 'A13V1IB3VIYZZH' },
  es: { host: 'completion.amazon.es', mid: 'A1RKKUPIHCS9HS' },
  br: { host: 'completion.amazon.com.br', mid: 'A2Q3Y263D00KWC' },
};
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

async function sugerencias(tienda, prefijo) {
  const t = TIENDAS[tienda];
  const url = `https://${t.host}/api/2017/suggestions?mid=${t.mid}&alias=aps&limit=11&client-info=amazon-search-ui&site-variant=desktop&version=3&prefix=${encodeURIComponent(prefijo)}`;
  for (let intento = 0; intento < 3; intento++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.ok) {
        const j = await r.json();
        return (j.suggestions || []).map((s) => s.value);
      }
    } catch (e) { /* reintenta */ }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return null;
}

(async () => {
  const semillas = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const salida = [];
  for (const [tienda, lista] of Object.entries(semillas)) {
    for (const prefijo of lista) {
      // Con y sin espacio final: el espacio fuerza las continuaciones de la frase.
      const a = (await sugerencias(tienda, prefijo)) || [];
      await new Promise((r) => setTimeout(r, 200));
      const b = (await sugerencias(tienda, prefijo + ' ')) || [];
      salida.push({ tienda, prefijo, sugerencias: [...new Set([...a, ...b])] });
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  process.stdout.write(JSON.stringify(salida, null, 1));
})();
