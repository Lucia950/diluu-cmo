// Datos del dashboard "Semana CMO Diluu". Los actualiza la rutina registro-semanal cada lunes; se publica junto al HTML como fichero adjunto del artefacto (files).
const D = {
  "periodo": "Semana 52 · 21–27 dic de 2026 · lectura del lunes 28 dic (15:30 Bali)",
  "lede": "Los dos objetivos del trimestre están cumplidos: 3.449 plazas (3.100) y 729 altas (700). Semana de Navidad: 35 altas, 26 familias nuevas, 53 plazas nuevas y 17 canceladas. Meta gastó £1.674 (−17 %) y la prueba pagada costó £34,2 (49 pruebas). El CAC de medios de diciembre sube a £66,1: tramo de mantener; LTV:CAC 3,3:1. «Enero al 50 %» lleva 15 familias nuevas por enlace medido. Portugués arranca mañana con la reserva y el código sin comprobar.",
  "objetivo": {
    "suelo": 3000,
    "deseable": 3100,
    "plazasDB": 3449,
    "plazasDBFecha": "28 dic",
    "inicio": 2907,
    "inicioFecha": "8 oct",
    "diasRestantes": 4,
    "proyeccion": "Proyección al 31 dic: ≈ 3.400–3.450 (46 cancelaciones programadas y clases paradas hasta el 5 ene). Objetivo cumplido; 2027 abre ≈ 100–150 plazas por encima de las 3.300 que supone el plan de 8.000.",
    "altasQ4": 700,
    "altasQ4Hechas": 729,
    "altasQ4Nota": "Objetivo cumplido: 29 por encima de 700 a falta de 4 días.",
    "altasMes": 140,
    "altasMesHechas": 170,
    "altasMesNota": "1–27 dic. Cumplido con 30 de margen; cierre ≈ 175–185.",
    "mes": "diciembre"
  },
  "tiles": [
    {
      "k": "Plazas nuevas 21–27 dic",
      "v": "53",
      "d": "Semana anterior 63 (−16 %) · 35 se crearon el 24 dic, sin explicar"
    },
    {
      "k": "Plazas canceladas 21–27 dic",
      "v": "17",
      "d": "Semana anterior 58 · con las clases paradas casi no se tramitan bajas · 46 programadas"
    },
    {
      "k": "Altas 21–27 dic",
      "v": "35",
      "d": "26 familias nuevas (26) y 9 añadidos o vueltas · 14 bajas (41)"
    },
    {
      "k": "Pruebas pagadas (Stripe)",
      "v": "49",
      "d": "Semana anterior 69 (−29 %) · 28 con origen Meta, 14 orgánico, 4 directo, 2 Facebook, 1 Google"
    },
    {
      "k": "Coste por prueba pagada (Meta)",
      "v": "£34,2",
      "d": "Semana anterior £29,2 · gasto £1.674 (−17 %)"
    },
    {
      "k": "Prueba → familia nueva",
      "v": "38 %",
      "d": "26 familias nuevas sobre las 69 pruebas de la semana anterior · objetivo 48 % · no presentados 13,9 %"
    }
  ],
  "canales": [
    {
      "n": "Meta Ads",
      "color": "--s1",
      "cls": "good",
      "clsTxt": "Mantener · CAC en tramo de mantener",
      "inv": 1674,
      "ritmo": 11900,
      "presupuesto": 0,
      "res": "49 pruebas pagadas en Stripe (28 con origen Meta) · 28 compras de píxel",
      "coste": "£34,2 / prueba pagada",
      "ref": "sem. ant.: £2.014 · 69 pruebas · £29,2",
      "nota": "CAC de medios 1–27 dic £66,1 (166 suscripciones nuevas vivas): tramo de mantener (£65–73); LTV:CAC 3,3:1; diciembre cierra en ≈ £69. La vuelta del 31 dic a £450 comprometidos está aprobada; el +20 % semanal no se usa hasta volver a ≤ £65. Por campaña (CPA píxel): USA TEST £639 / 14 (£46), USA Prospecting £529 / 8 (£66), pool Europa+AU £351 / 3 (£117; £58 en 14 días), Retargeting £144 / 3, FR en pausa. CTR 1,33 %; frecuencia máx. 1,78. Portugués: dos campañas programadas para el 29 dic, £40 al día. Atribuyendo por la prueba, cada familia nueva de Meta desde octubre cuesta £162."
    },
    {
      "n": "Google Ads",
      "color": "--s2",
      "cls": "warn",
      "clsTxt": "Mantener · genéricas en pausa hasta el 2 ene",
      "inv": 15,
      "ritmo": 345,
      "presupuesto": 0,
      "res": "0 conversiones en Google · 1 prueba pagada con origen Google en Stripe (enlace guardado)",
      "coste": "—",
      "ref": "sem. ant.: £102 · 0 conv. · 1 prueba",
      "nota": "Solo Marca desde el 23 dic (£7 y 14 clics en la semana): la regla de pausa navideña se ejecutó; la reactivación está programada para el 2 ene. El 4 ene: juntar las campañas sin marca, arreglar la conversión de Marca y dejar el sin marca en Reino Unido e Irlanda. Portugués, £10 al día, por preparar el 30 dic."
    },
    {
      "n": "SEO",
      "color": "--s3",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Clics de padres: 13 en la semana (19 la anterior) · 251 clics totales (628)",
      "coste": "—",
      "ref": "1–26 dic: 59 clics de padres → ≈ 62–65 en el mes (objetivo 110: no se cumple, es Navidad)",
      "nota": "Orgánico en GA4: 427 sesiones y 54 conversiones (980 la anterior). Bárbara: segunda semana sin actividad (14–27 dic); Lucia le ha pedido retomar esta semana."
    },
    {
      "n": "Email (Brevo)",
      "color": "--s4",
      "cls": "warn",
      "clsTxt": "Cambiar de función",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "«Enero al 50 %»: 15 familias nuevas y 1 que volvió por el enlace de email o WhatsApp (1–27 dic) · GA4: 61 sesiones, 8 conv.",
      "coste": "—",
      "ref": "sem. ant.: 70 sesiones · 3 + 1 familias el 20 dic",
      "nota": "Segunda ronda: 8 campañas el 26 y el 27 dic (37 envíos). Quedan la tanda 3 (28 dic), el email final (30) y el WhatsApp y el SMS del 31; los SMS dependen del número de Brevo, rechazado el 22 dic. El email de portugués a las familias activas (30 dic) está en borrador, sin lista y con el código sin habilitar. Desde octubre, 72 familias nuevas compraron desde un enlace de email o WhatsApp (carrito 34, Black Friday 23, Enero al 50 % 15)."
    },
    {
      "n": "Referidos",
      "color": "--s5",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Semana: 25 códigos nuevos · 0 amigos invitados · 0 pruebas · 0 altas",
      "coste": "30 $ de crédito por alta",
      "ref": "23 sep–27 dic: 5 altas de 25 · 1.006 códigos · 13 amigos · 18 pruebas (9 convertidas)",
      "nota": "Objetivo del trimestre no cumplido (5 de 25). Nadie invita: 13 amigos de 1.006 familias con código. En 2027: una familia amiga gratis en cada evento y «un mes gratis por cada familia que traigas» (abril y mayo)."
    },
    {
      "n": "Social orgánico e IA",
      "color": "--s6",
      "cls": "neutral",
      "clsTxt": "Mantener",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Redes: 5 pruebas pagadas (2 de la bio y 3 de la página de Facebook); 13 del 1 al 27 dic (4 % de 316) · IA: 27 sesiones y 20 conv.",
      "coste": "—",
      "ref": "IA 1–27 dic: 237 sesiones (objetivo 220, cumplido) · redes 1–20 dic: 8 pruebas",
      "nota": "La página de Facebook lleva enlace medido desde el 22 dic y ya trae pruebas. Sin publicar desde el 14 nov; el orgánico arranca el 5 ene con 24 piezas listas. Dos vídeos pesan más de 300 MB y hay que comprimirlos (6 y 16 ene). Objetivo de 2027: 50 pruebas pagadas al mes desde redes."
    }
  ],
  "semanas": [
    "19 oct",
    "26 oct",
    "2 nov",
    "9 nov",
    "14 dic",
    "21 dic"
  ],
  "metaCost": [
    3600,
    3355,
    3526,
    3986,
    2014,
    1674
  ],
  "metaPur": [
    58,
    68,
    75,
    105,
    31,
    28
  ],
  "googCost": [
    264,
    252,
    175,
    370,
    102,
    15
  ],
  "googConv": [
    6,
    3,
    4,
    7,
    0,
    0
  ],
  "ga4": {
    "cap": "21 a 27 de diciembre (conversiones). Las conversiones de GA4 son reservas y compras según la web; no son altas. Faltan las semanas del 16 nov al 7 dic en las series: no hubo registro.",
    "rows": [
      [
        "Paid Social",
        241
      ],
      [
        "Organic Search",
        54
      ],
      [
        "Direct",
        46
      ],
      [
        "Unassigned",
        34
      ],
      [
        "AI Assistant",
        20
      ],
      [
        "Organic Social",
        15
      ],
      [
        "Email",
        8
      ],
      [
        "Paid Search",
        7
      ],
      [
        "Referral",
        4
      ]
    ]
  },
  "foco": [
    "<b>Portugués arranca mañana (29 dic, 08:00 Bali) y el email a las familias sale el 30, con tres cosas sin cerrar:</b> la reserva de punta a punta de /trial-pt/ y la aprobación de los 8 anuncios, el código OLA2027 sin probar, y los borradores del email en Brevo sin lista y con el nombre «CÓDIGO SIN HABILITAR».",
    "<b>CAC de diciembre £66,1: tramo de mantener</b> (cierre ≈ £69; 3,3:1). La vuelta del 31 dic a £450 está aprobada; el +20 % semanal no se usa en enero hasta bajar de £65. Falta aprobar la lectura del 18 ene.",
    "<b>«Enero al 50 %» lleva 15 familias nuevas y 1 que volvió por enlace medido</b> (4 el 20 dic). Quedan la tanda 3 (hoy), el email final (30) y el WhatsApp y el SMS del 31; los SMS dependen del número de Brevo, rechazado el 22 dic: decidir si se sustituyen por email.",
    "<b>Ventana de retargeting del 5 al 17 ene, a 8 días y sin plan aprobado.</b> El plan de quienes cancelaron venció el 27 dic; el de quienes probaron es mañana y el de quienes no llegaron a probar, el 2 ene. Una plantilla nueva de WhatsApp necesita varios días de Meta.",
    "<b>El orgánico de español arranca el 5 ene:</b> reunión hoy con Daniela, el reel del 6 ene pesa 469 MB y no se puede publicar así, y ManyChat sigue sin comprobar (4 ene). El WhatsApp de cesta abandonada lleva ocho semanas sin enviar ni un mensaje."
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
      "Foto del libro en uso y tres carteles",
      "Aprendo a leer",
      "7 ene",
      "—",
      "—",
      "En 10 días"
    ],
    [
      "Email 3: baja hace 60 días (win-back)",
      "Emails",
      "12 ene",
      "15 ene",
      "3 días",
      "En 2 semanas"
    ],
    [
      "Primer experimento propio",
      "Campaña de enero",
      "15 ene",
      "—",
      "—",
      "En 3 semanas"
    ]
  ],
  "barbara": [
    "<b>SEO sem. 52 (seo-lunes, domingo 27):</b> clics de padres 8 (19 la anterior); 1–26 dic 59 (≈ 62–65 en el mes; objetivo 110: no se cumple, es Navidad); 235 sesiones desde IA del 1 al 27 dic (objetivo 220, cumplido). Diluu en 17 de 36 respuestas de las IA (30 nov).",
    "<b>Bárbara:</b> segunda semana seguida sin actividad (14–27 dic): 0 pasos, 0 notas, 0 tarjetas; propuesta de las 9 vías (18 dic) no entregada; 6 preguntas sin contestar; menciones 0 de 3: el objetivo de diciembre no se cumple.",
    "<b>Para Lucia:</b> si Bárbara está de vacaciones y cuándo vuelve (hoy le has pedido retomar esta semana); declaraciones para El Ibérico y llamada de SBS; lista de artículos de enero (sin ella no hay brief para el 4 ene)."
  ],
  "avisos": [
    "Semanas 47 a 50 sin registro (la rutina estuvo sin programar del 16 nov al 18 dic); las series saltan del 9 nov al 14 dic.",
    "Stripe por Sigma (datos hasta el 28 dic, 04:54 UTC): 49 pruebas pagadas del 21 al 27 dic y 69 la semana anterior; 166 suscripciones nuevas vivas del 1 al 27 dic. La consulta cuenta la bio de Instagram como Meta (2 de 28).",
    "Cesta abandonada: 1 familia en la semana, pagó; WhatsApp enviados 0 (ocho semanas a cero).",
    "Cambios de más del 25 % explicados por la pausa: pruebas de la base (37, solo tres días de clase), canceladas, Google (genéricas en pausa) y Search Console.",
    "35 de las 53 plazas nuevas se crearon el 24 dic y el stock sube 9 plazas más que nuevas menos canceladas: sin explicar.",
    "Falta la revisión mensual de noviembre: el LTV12 de £248 no se recalcula desde el 4 nov. El bloque mensual de abajo sigue siendo el de octubre."
  ],
  "ltv": {
    "ratio": 3.3,
    "periodo": "1–27 dic",
    "ltv12": 248,
    "ltvNota": "7,3 meses de vida × £34 de contribución al mes (sin recalcular desde el 4 nov)",
    "cacCompleto": 76,
    "cacNota": "£66,1 de medios + £10 de ventas por familia nueva",
    "margen": 6.6,
    "margenNota": "El CAC de medios puede subir de £66,1 a £72,7 antes de bajar de 3:1",
    "lectura": "Cada libra gastada en captar una familia devuelve £3,3 de contribución en su primer año. Regla de tres tramos (10 dic): ≤ £65 se puede subir hasta un 20 % por semana, £65–73 mantener, > £73 bajar un 15 %. Diciembre ha pasado al tramo de mantener (£66,1) y cerrará en ≈ £69.",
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
        "1–27 dic",
        10976,
        166,
        66.1,
        3.3
      ]
    ]
  },
  "pruebasPagadas": [
    92,
    85,
    108,
    144,
    69,
    49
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
  fuentes: "Fuentes: base de producción de Diluu (28 dic 2026, 14:50 Bali, scripts/semana-datos.cjs, scripts/cestas.cjs y scripts/canales-datos.cjs); Supermetrics: Meta Ads, Google Ads (4584208097), GA4 (425989233), Search Console (diluu.com), 1–27 dic 2026; Stripe Sigma por el conector (cargos 14–27 dic y suscripciones 1–27 dic, hora de Londres); n8n (API, solo lectura); Brevo (conector); pendientes del artefacto Plan 2027; docs/equipo/marta-plan-entregas.md; docs/registros/seo-semanal.md. LTV12 de contribución £248 (decisión del 4 nov). Noviembre en la serie de LTV: £20.296 de paid entre las 293 suscripciones de noviembre que siguen vivas hoy. Lo escribe la rutina registro-semanal cada lunes."
};
