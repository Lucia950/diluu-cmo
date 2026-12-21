// Datos del dashboard "Semana CMO Diluu". Los actualiza la rutina registro-semanal cada lunes; se publica junto al HTML como fichero adjunto del artefacto (files).
const D = {
  "periodo": "Semana 51 · 14–20 dic de 2026 · lectura del lunes 21 dic (15:15 Bali)",
  "lede": "Plazas 3.404, 304 por encima del objetivo, y 697 altas en el trimestre (faltan 3 para 700). La semana fue la más floja: 34 altas, 41 bajas de familias y 63 plazas nuevas frente a 58 canceladas. Meta bajó el gasto un 44 % (£2.014) y la prueba pagada costó £29,2; CAC de medios 1–20 dic £64,0 y LTV:CAC 3,3:1. La conversión de prueba a familia nueva cae al 30 % y el WhatsApp de cesta abandonada sigue sin enviar nada. Hoy acaba «Enero al 50 %»; el 22 empieza la pausa.",
  "objetivo": {
    "suelo": 3000,
    "deseable": 3100,
    "plazasDB": 3404,
    "plazasDBFecha": "21 dic",
    "inicio": 2907,
    "inicioFecha": "8 oct",
    "diasRestantes": 11,
    "proyeccion": "Proyección al 31 dic: ≈ 3.350–3.400 (49 cancelaciones programadas y clases paradas del 22 dic al 5 ene). El objetivo de 3.100 está cumplido y 2027 abre por encima de las 3.300 que supone el plan de 8.000.",
    "altasQ4": 700,
    "altasQ4Hechas": 697,
    "altasQ4Nota": "Faltan 3 en 11 días; la semana fue a 4,9 al día.",
    "altasMes": 140,
    "altasMesHechas": 138,
    "altasMesNota": "1–20 dic. Cierra en ≈ 145–155 aunque la pausa deje 1–2 al día.",
    "mes": "diciembre"
  },
  "tiles": [
    {
      "k": "Plazas nuevas 14–20 dic",
      "v": "63",
      "d": "Semana anterior 76 (−17 %) · 9 al día"
    },
    {
      "k": "Plazas canceladas 14–20 dic",
      "v": "58",
      "d": "Semana anterior 51 (+14 %) · 49 ya programadas"
    },
    {
      "k": "Altas 14–20 dic",
      "v": "34",
      "d": "26 familias nuevas (29) y 8 añadidos o vueltas · 41 bajas (37): más bajas que altas"
    },
    {
      "k": "Pruebas pagadas (Stripe)",
      "v": "69",
      "d": "Semana anterior 88 (−22 %) · 37 con origen Meta, 28 orgánico, 1 Google"
    },
    {
      "k": "Coste por prueba pagada (Meta)",
      "v": "£29,2",
      "d": "Semana anterior £40,8 · el gasto bajó un 44 %"
    },
    {
      "k": "Prueba → familia nueva",
      "v": "30 %",
      "d": "26 familias nuevas sobre las 88 pruebas de la semana anterior · objetivo 48 % · no presentados 18,9 %"
    }
  ],
  "canales": [
    {
      "n": "Meta Ads",
      "color": "--s1",
      "cls": "good",
      "clsTxt": "Mantener · no subir en la pausa",
      "inv": 2014,
      "ritmo": 12100,
      "presupuesto": 0,
      "res": "69 pruebas pagadas en Stripe (37 con origen Meta) · 31 compras de píxel",
      "coste": "£29,2 / prueba pagada",
      "ref": "sem. ant.: £3.594 · 88 pruebas · £40,8",
      "nota": "CAC de medios 1–20 dic £64,0 (145 suscripciones nuevas vivas): tramo de subir por 1 £; LTV:CAC 3,3:1. Sin techo fijo desde el 10 dic (regla de tres tramos: ≤ £65 subir, £65–73 mantener, > £73 bajar). Gasto a £288/día desde el 14 dic (antes ≈ £510). Por campaña (CPA píxel): USA TEST £626 / 10 (£63), USA Prospecting £517 / 8 (£65), ES Europa+AU £350 / 9 (£39), FR £310 / 3 (£103, CTR 0,94 %: rotar), Retargeting £162 / 0, Propósito 2027 £42 / 1. CTR 1,25 %; frecuencia máx. 1,75. Atribuyendo por la prueba, cada familia nueva de Meta desde octubre cuesta £165."
    },
    {
      "n": "Google Ads",
      "color": "--s2",
      "cls": "warn",
      "clsTxt": "Mantener · sin marca por rehacer",
      "inv": 102,
      "ritmo": 500,
      "presupuesto": 0,
      "res": "0 conversiones en Google · 1 prueba pagada con origen Google en Stripe",
      "coste": "—",
      "ref": "sem. ant.: £125 · 5 conv. · 6 pruebas",
      "nota": "Cuenta a ≈ £14,5/día: keywords EN £41, Francés idioma inglés £27, Marca £17, keywords FR £16, todas sin conversión. Con este volumen no hay nada que decidir. El 4 ene: juntar las campañas sin marca, arreglar la conversión de Marca y dejar el sin marca en Reino Unido e Irlanda; portugués, £10 al día, preparado el 30 dic."
    },
    {
      "n": "SEO",
      "color": "--s3",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Clics de padres: 17 en la semana (17 la anterior) · 628 clics totales (1.127)",
      "coste": "—",
      "ref": "1–19 dic: 48 clics de padres → ≈ 70–75 en el mes (objetivo 110: no se cumple, es Navidad)",
      "nota": "Orgánico en GA4: 980 sesiones y 105 conversiones (1.380 la anterior). La caída de Search Console del 17 al 20 dic está en las páginas que no son de padres y puede ser dato incompleto. Bárbara: 0 pasos del 14 al 20 dic."
    },
    {
      "n": "Email (Brevo)",
      "color": "--s4",
      "cls": "warn",
      "clsTxt": "Cambiar de función",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "«Enero al 50 %»: 3 familias nuevas y 1 que volvió por el enlace del email (hasta el 20 dic) · GA4: 70 sesiones, 12 conv.",
      "coste": "—",
      "ref": "sem. ant.: 35 sesiones",
      "nota": "Email 1 el 16, 17 y 19 dic; «último día» hoy a las 09:00 Bali para Asia y Oceanía (9 campañas). Falta el WhatsApp del último día. Desde octubre, 59 familias nuevas compraron desde un enlace de email o WhatsApp (carrito 33, Black Friday 23, Enero al 50 % 3)."
    },
    {
      "n": "Referidos",
      "color": "--s5",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Semana: 48 códigos nuevos · 0 amigos invitados · 0 pruebas · 0 altas",
      "coste": "30 $ de crédito por alta",
      "ref": "23 sep–20 dic: 5 altas de 25 · 982 códigos · 13 amigos · 18 pruebas (9 convertidas)",
      "nota": "Nadie invita: 13 amigos de 982 familias con código. En 2027: una familia amiga gratis en cada evento y «un mes gratis por cada familia que traigas» (abril y mayo)."
    },
    {
      "n": "Social orgánico e IA",
      "color": "--s6",
      "cls": "neutral",
      "clsTxt": "Mantener",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Redes: 4 pruebas pagadas desde la bio (8 del 1 al 20 dic, 3 % de 267) · IA: 57 sesiones y 27 conv.",
      "coste": "—",
      "ref": "IA 1–20 dic: 210 sesiones (objetivo 220) · redes 1–15 dic: 5 pruebas",
      "nota": "Sin publicar desde el 14 nov. El gestor tiene 24 piezas listas desde el 5 ene; dos pesan más de 300 MB y hay que comprimirlas (6 y 16 ene). Objetivo de 2027: 50 pruebas pagadas al mes desde redes."
    }
  ],
  "semanas": [
    "12 oct",
    "19 oct",
    "26 oct",
    "2 nov",
    "9 nov",
    "14 dic"
  ],
  "metaCost": [
    2909,
    3600,
    3355,
    3526,
    3986,
    2014
  ],
  "metaPur": [
    50,
    58,
    68,
    75,
    105,
    31
  ],
  "googCost": [
    269,
    264,
    252,
    175,
    370,
    102
  ],
  "googConv": [
    2,
    6,
    3,
    4,
    7,
    0
  ],
  "ga4": {
    "cap": "14 a 20 de diciembre (conversiones). Las conversiones de GA4 son reservas y compras según la web; no son altas. Faltan las semanas del 16 nov al 7 dic en las series: no hubo registro.",
    "rows": [
      [
        "Paid Social",
        270
      ],
      [
        "Organic Search",
        105
      ],
      [
        "Direct",
        99
      ],
      [
        "AI Assistant",
        27
      ],
      [
        "Organic Social",
        23
      ],
      [
        "Unassigned",
        20
      ],
      [
        "Paid Search",
        12
      ],
      [
        "Email",
        12
      ],
      [
        "Referral",
        8
      ]
    ]
  },
  "foco": [
    "<b>Hoy es el último día de «Enero al 50 %».</b> Falta el WhatsApp del último día (09:00 y 15:00 UTC) y la tanda de email para América y Europa. Llevamos 3 familias nuevas y 1 que volvió por el enlace del email; la revisión frente al control es el 23 dic.",
    "<b>La conversión de prueba a familia nueva cae al 30 %</b> (26 sobre 88; objetivo 48 %) y los no presentados suben al 18,9 %. Las ≈ 157 pruebas pagadas del 7 al 20 dic son el público de la ventana del 5–17 ene: segmentos, plantillas y control, el 28 dic.",
    "<b>Meta: no subir en la pausa aunque la regla lo permita por 1 £</b> (CAC £64,0; 3,3:1). La campaña de enero, montada y probada el 23 y encendida el 26; las creatividades de Marta vencen mañana 22.",
    "<b>Portugués, a dos semanas del 5 ene:</b> página y /trial-pt/ con el utm comprobado en Stripe y email a las familias (23 dic); Google (30 dic); plan de orgánico con Evelyn, fechado el 22.",
    "<b>El WhatsApp de cesta abandonada lleva siete semanas sin enviar ni un mensaje</b> (1 ejecución en n8n, descartada). O se arregla o se retira del informe."
  ],
  "martaSub": "Fechas de docs/equipo/marta-plan-entregas.md y del artefacto Plan 2027. Marta ve solo su fecha; el límite real es el margen de Lucia. Estado: lo confirma Lucia.",
  "marta": [
    [
      "Informe de resultados de BF",
      "Black Friday",
      "10 dic",
      "15 dic",
      "5 días",
      "Sin confirmar"
    ],
    [
      "Email 2: su primer mes",
      "Emails",
      "11 dic",
      "15 dic",
      "4 días",
      "Sin confirmar"
    ],
    [
      "Creatividades de la campaña de enero",
      "Campaña de enero",
      "22 dic",
      "26 dic (se enciende)",
      "4 días",
      "Movida por Lucia al 22 dic"
    ],
    [
      "Email 3: baja hace 60 días (win-back)",
      "Emails",
      "12 ene",
      "15 ene",
      "3 días",
      "En 3 semanas"
    ]
  ],
  "barbara": [
    "<b>SEO sem. 51 (seo-lunes, domingo 20):</b> clics de padres 16 (17 la anterior); 1–19 dic 48 (≈ 70–75 en el mes; objetivo 110: no se cumple, es Navidad); 210 sesiones desde IA del 1 al 20 dic (objetivo 220, se cumple). Diluu en 17 de 36 respuestas de las IA (30 nov).",
    "<b>Bárbara:</b> 0 pasos, 0 notas y 0 tarjetas movidas del 14 al 20 dic; propuesta de las 9 vías (18 dic) no entregada; 5 preguntas del 14 dic sin contestar; fichas 10/10 por confirmar (TCKHub); menciones 0 de 3 a 11 días del cierre.",
    "<b>Para Lucia:</b> qué pasó con Bárbara y si trabaja en Navidad; declaraciones para El Ibérico y llamada de SBS; lista de artículos de enero (sin ella no hay brief para el 4 ene)."
  ],
  "avisos": [
    "Semanas 47 a 50 sin registro (la rutina estuvo sin programar del 16 nov al 18 dic); no se rellenan y las series saltan del 9 nov al 14 dic.",
    "Stripe por Sigma (datos hasta el 21 dic, 04:16 UTC): 69 pruebas pagadas del 14 al 20 dic y 88 la semana anterior; 145 suscripciones nuevas vivas del 1 al 20 dic. La consulta cuenta la bio de Instagram como Meta (4 de 37).",
    "Cesta abandonada: 20 familias, 95 % pagan, 1 de 2 recuperada tarde; WhatsApp enviados 0.",
    "Cambios de más del 25 % releídos: gasto de Meta (dos consultas idénticas) y pruebas (base y Stripe, coherentes). Search Console del 17 al 20 dic puede estar incompleto.",
    "Falta la revisión mensual de noviembre: el LTV12 de £248 no se recalcula desde el 4 nov. El bloque mensual de abajo sigue siendo el de octubre."
  ],
  "ltv": {
    "ratio": 3.3,
    "periodo": "1–20 dic",
    "ltv12": 248,
    "ltvNota": "7,3 meses de vida × £34 de contribución al mes (sin recalcular desde el 4 nov)",
    "cacCompleto": 74,
    "cacNota": "£64,0 de medios + £10 de ventas por familia nueva",
    "margen": 8.7,
    "margenNota": "El CAC de medios puede subir de £64,0 a £72,7 antes de bajar de 3:1",
    "lectura": "Cada libra gastada en captar una familia devuelve £3,3 de contribución en su primer año. Regla de tres tramos (10 dic): ≤ £65 se puede subir hasta un 20 % por semana, £65–73 mantener, > £73 bajar un 15 %. Diciembre está en el primer tramo por 1 £.",
    "serie": [
      [
        "Octubre",
        14821,
        239,
        62,
        3.4
      ],
      [
        "Noviembre",
        20296,
        293,
        69.3,
        3.1
      ],
      [
        "1–20 dic",
        9287,
        145,
        64,
        3.3
      ]
    ]
  },
  "pruebasPagadas": [
    69,
    92,
    85,
    108,
    144,
    69
  ],
  "semanasNota": "Sin registro de las semanas del 16 nov al 7 dic: la serie salta del 9 nov al 14 dic.",
  // Bloque mensual: lo escribe la revisión mensual (día 1); la rutina de los lunes lo conserva tal cual.
  mes: {
    titulo: "Cierre de octubre de 2026",
    lede: "261 altas (objetivo 320) y 171 familias nuevas con 348 pruebas pagadas: el embudo se rompe entre la prueba y la matrícula. Paid £14.821 (+5,9 %), CAC de medios £86,7 por familia nueva de la base (£62 por suscripción nueva de Stripe), LTV:CAC 2,6:1 a 12 meses. Stripe: MRR £120,5k, 239 suscripciones nuevas, cestas pagadas 78 %. Plazas 2.973 el 2 nov (+91). Quedan 439 altas en 59 días.",
    tiles: [
      ["Altas", "261", "objetivo 320 · sep 310 · 171 familias nuevas (sep 223)"],
      ["Plazas activas", "2.973", "2 nov · +91 en el mes · 449 nuevas · 236 canceladas netas (se recontarán)"],
      ["Paid", "£14.821", "Meta £13.567 (+8,5 %) · Google £1.254 · presupuesto £14.000"],
      ["CAC de medios (guardrail: Stripe)", "£62,0", "por suscripción nueva viva de Stripe (239) → mantener · £86,7 por familia nueva de la base (contraste) · £56,8 por alta"],
      ["Pruebas pagadas", "348", "Stripe, cargos · £39,0 de Meta por prueba · Meta 52 %, orgánico 29 % · conversión 30 d cohorte sep 45,5 %"],
      ["LTV:CAC 12 m", "2,6:1", "ARPU £68,4 (MRR £120,5k / 1.763) · proyectado 5,1–5,8:1 · payback 2,8 meses · con base Stripe 3,4:1"]
    ],
    canales: [
      ["Meta Ads", "Mantener", "£13.567 · 253 compras píxel · 348 pruebas pagadas · £39,0 / prueba · CAC Stripe £62", "Nov £13.500 (decidido el 4 nov) + BF £2.000: fuera UGC ES, FR ABO a la mitad, Video1 ≤ 30 %"],
      ["Google Ads", "Mantener", "£1.254 · 22 conv. · £57", "£1.500; EEUU exacta cortada; PMax y FR keywords se leen el 6 nov"],
      ["SEO", "Arreglar", "104 clics de padres (obj. 110 dic) · 0 enlaces de medios", "Comparativa FR 3 nov, A2 6 nov, A3 20 nov"],
      ["IA", "Mantener", "164 sesiones / 69 eventos · Diluu en 10 de 36 respuestas", "Página de 10 datos 27 nov"],
      ["Email", "Cambiar de función", "GA4 216 / 95 · Brevo sin dato", "Email 1 prueba sin pago 15 nov"],
      ["Referidos", "Arreglar", "2 altas de 25 · 549 códigos · 6 invitaciones", "Lectura 16 nov"]
    ],
    decisiones: [
      "<b>CAC, decidido el 2 nov:</b> la base del guardrail es Stripe (suscripciones nuevas vivas del mes) con los umbrales del plan (< £50 subir, > £65 bajar). Octubre £62,0 → mantener; la base de producción (£86,7) queda como contraste. Noviembre decidido el 4 nov: Meta £13.500 + BF £2.000 + Google £1.500 = £17.000 (el plan decía £9.000).",
      "<b>5 nov · Black Friday y pausa larga:</b> oferta de BF para familias nuevas (vencida desde el 22 oct) y política de pausa larga (vencida desde el 20 oct).",
      "<b>7 nov · FLAM y precios:</b> respuesta a FLAM Monde sobre /fr/cours-flam-en-ligne y si el schema Course sigue a la API (10,25 $ desde el 1 nov) o se fija en 10 $."
    ],
    enlace: "docs/registros/revision-mensual-2026-10.md"
  },
  fuentes: "Fuentes: base de producción de Diluu (21 dic 2026, 14:35 Bali, scripts/semana-datos.cjs, scripts/cestas.cjs y scripts/canales-datos.cjs); Supermetrics: Meta Ads, Google Ads (4584208097), GA4 (425989233), Search Console (diluu.com), 1–20 dic 2026; Stripe Sigma por el conector (cargos 7–20 dic y suscripciones 1 nov–20 dic, hora de Londres); n8n (API, solo lectura); Brevo (conector); pendientes del artefacto Plan 2027; docs/equipo/marta-plan-entregas.md; docs/registros/seo-semanal.md. LTV12 de contribución £248 (decisión del 4 nov). Noviembre en la serie de LTV: £20.296 de paid entre las 293 suscripciones de noviembre que siguen vivas hoy. Lo escribe la rutina registro-semanal cada lunes."
};
