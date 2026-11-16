// Datos del dashboard "Semana CMO Diluu". Los actualiza la rutina registro-semanal cada lunes; se publica junto al HTML como fichero adjunto del artefacto (files).
const D = {
  "periodo": "Semana 46 · 9–15 nov de 2026 · lectura del lunes 16 nov (12:00 Bali; Stripe y dashboard actualizados a las 13:30)",
  "lede": "Plazas 3.126 (+109), por encima del objetivo de 3.100. 75 altas, 63 familias nuevas y 144 pruebas pagadas a £27,7, el mejor coste del trimestre. CAC de medios 1–15 nov £57,8 y LTV:CAC 3,7:1: Meta es rentable y no hay motivo de rendimiento para frenarla. Dos cosas por arreglar: el WhatsApp de cesta abandonada no ha salido nunca (0 ejecuciones desde el 4 nov) y Francés idioma inglés en Google lleva £207 sin conversiones.",
  "objetivo": {
    "suelo": 3000,
    "deseable": 3100,
    "plazasDB": 3126,
    "plazasDBFecha": "16 nov",
    "inicio": 2907,
    "inicioFecha": "8 oct",
    "diasRestantes": 46,
    "proyeccion": "Proyección al 31 dic: ≈ 3.045–3.090 si la pérdida vuelve al 9,5–10,5 % mensual del plan y ≈ 3.210 si sigue como en el trimestre (7 plazas al día). El suelo aguanta en los dos casos; el objetivo depende de las cancelaciones de final de mes y de Navidad.",
    "altasQ4": 700,
    "altasQ4Hechas": 393,
    "altasQ4Nota": "Faltan 307 en 46 días: 6,7 al día (la semana fue a 10,7).",
    "altasMes": 240,
    "altasMesHechas": 132,
    "altasMesNota": "1–15 nov. Al ritmo actual cierra en ≈ 264 (+24).",
    "mes": "noviembre"
  },
  "tiles": [
    {
      "k": "Plazas nuevas 9–15 nov",
      "v": "141",
      "d": "Semana anterior 94 (+50 %) · 20 al día"
    },
    {
      "k": "Plazas canceladas 9–15 nov",
      "v": "31",
      "d": "Semana anterior 50 (−38 %) · 66 ya programadas"
    },
    {
      "k": "Altas 9–15 nov",
      "v": "75",
      "d": "63 familias nuevas (45) y 12 añadidos o vueltas · 23 bajas (37)"
    },
    {
      "k": "Pruebas pagadas (Stripe)",
      "v": "144",
      "d": "Semana anterior 108 (+33 %) · 96 con origen Meta, 34 orgánico, 7 Google"
    },
    {
      "k": "Coste por prueba pagada (Meta)",
      "v": "£27,7",
      "d": "Semana anterior £32,6 (−15 %) · banda £33–42 · freno £46"
    },
    {
      "k": "Prueba → familia nueva",
      "v": "58 %",
      "d": "63 familias nuevas sobre las 108 pruebas de la semana anterior · objetivo 48 %"
    }
  ],
  "canales": [
    {
      "n": "Meta Ads",
      "color": "--s1",
      "cls": "good",
      "clsTxt": "Mantener · rentable (3,7:1)",
      "inv": 3986,
      "ritmo": 16191,
      "presupuesto": 15400,
      "res": "144 pruebas pagadas en Stripe (96 con origen Meta) · 105 compras de píxel",
      "coste": "£27,7 / prueba pagada (−15 %)",
      "ref": "sem. ant.: £3.526 · 108 pruebas · £32,6",
      "nota": "CAC de medios 1–15 nov £57,8 (en banda £50–65). Ritmo £16.191, un 5 % sobre los ≈ £15.400 aceptados el 9 nov; BF (£2.000) aparte. CPM £15,9–18,0 (+13 %). Por campaña (CPA píxel): USA Prospecting £1.262 / 23 (£55), FR Compra de prueba £699 / 15 (£47), USA TEST Conversión £575 / 11 (£52), FR ABO £440 / 15 (£29), FR AU+CA £345 / 10 (£35), ES Europa+AU £276 / 16 (£17), ES Canadá £249 / 13 (£19, nueva), Retargeting £140 / 2 (£70). Ningún test > £80. CTR 1,24 %; frecuencia máx. 2,46."
    },
    {
      "n": "Google Ads",
      "color": "--s2",
      "cls": "warn",
      "clsTxt": "Mantener · puja nueva en aprendizaje",
      "inv": 370,
      "ritmo": 1140,
      "presupuesto": 1500,
      "res": "7 pruebas pagadas con origen Google en Stripe · 7 conversiones en Google (marca 4, keywords FR 2, keywords EN 1)",
      "coste": "£53 / conv.",
      "ref": "sem. ant.: £175 · 4 · £44",
      "nota": "El 12 nov, en el proyecto de Google Ads y con el OK de Lucia, tres campañas pasaron de CPA objetivo £65 a Maximizar conversiones (presupuestos sin tocar: £15, £10 y £22 al día). Desde entonces la cuenta gasta ≈ £80/día y cerraría noviembre en ≈ £1.770 (presupuesto £1.500). Francés idioma inglés: £164 / 0 en la semana y £207 / 0 en 14 días, a £43/día (Google puede gastar el doble del presupuesto diario). Keywords FR £36 / 2: lo único que convierte fuera de marca. Su revisión del 16 nov ya lo marca como alerta."
    },
    {
      "n": "SEO",
      "color": "--s3",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Clics de padres: 37 en la semana (38 la anterior) · 1.138 clics totales",
      "coste": "—",
      "ref": "1–15 nov: 77 clics de padres → ritmo ≈ 154 al mes (objetivo 110 en diciembre; octubre 104)",
      "nota": "Métrica por página, menos marca (84 − 47). Orgánico en GA4: 1.457 sesiones y 113 conversiones (1.456 / 81). seo-lunes corrió solo en la nube el domingo 15 (leyó 35 y 75 con datos menos completos)."
    },
    {
      "n": "Email (Brevo)",
      "color": "--s4",
      "cls": "warn",
      "clsTxt": "Cambiar de función",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "GA4: 50 sesiones · 16 conv. · 3 pruebas pagadas con origen email",
      "coste": "—",
      "ref": "sem. ant.: 22 / 3",
      "nota": "Black Friday montado (Lucia, 16 nov); en Brevo están los borradores «BF26». La API solo lista campañas clásicas: los envíos A/B y las automatizaciones no salen."
    },
    {
      "n": "Referidos",
      "color": "--s5",
      "cls": "serious",
      "clsTxt": "Arreglar",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Semana: 70 códigos nuevos · 0 amigos invitados · 0 pruebas · 1 alta (6 plazas según el script, por comprobar)",
      "coste": "30 $ de crédito por alta",
      "ref": "23 sep–15 nov: 4 altas de 25 · 686 códigos · 7 amigos · 11 pruebas (7 convertidas)",
      "nota": "El circuito convierte (7 de 11 pruebas referidas acaban en curso); lo que falla es que casi nadie invita: 7 amigos de 686 familias con código. Segunda semana con 0 invitaciones."
    },
    {
      "n": "Social orgánico e IA",
      "color": "--s6",
      "cls": "neutral",
      "clsTxt": "Mantener",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Social GA4: 151 sesiones · 35 conv. · IA 70 / 30 · 2 pruebas pagadas desde ChatGPT",
      "coste": "—",
      "ref": "IA sem. ant.: 58 / 17 · 1–15 nov 125 sesiones (ritmo ≈ 250/mes; objetivo 220)",
      "nota": "Social: 85 sesiones el jueves 12 (pico). IA casi dobla conversiones (30 frente a 17). Página «Diluu en 10 datos» el 27 nov."
    }
  ],
  "semanas": [
    "5 oct",
    "12 oct",
    "19 oct",
    "26 oct",
    "2 nov",
    "9 nov"
  ],
  "metaCost": [
    2701,
    2909,
    3600,
    3355,
    3526,
    3986
  ],
  "metaPur": [
    55,
    50,
    58,
    68,
    75,
    105
  ],
  "googCost": [
    386,
    269,
    264,
    252,
    175,
    370
  ],
  "googConv": [
    6,
    2,
    6,
    3,
    4,
    7
  ],
  "ga4": {
    "cap": "9 a 15 de noviembre. Las conversiones de GA4 son reservas y compras según la web; no son altas. Unassigned: 118 sesiones y 34 conversiones entre el sábado 14 y el domingo 15 (pico por mirar).",
    "rows": [
      [
        "Paid Social",
        736
      ],
      [
        "Organic Search",
        113
      ],
      [
        "Direct",
        109
      ],
      [
        "Paid Search",
        58
      ],
      [
        "Unassigned",
        37
      ],
      [
        "Organic Social",
        35
      ],
      [
        "AI Assistant",
        30
      ],
      [
        "Referral",
        27
      ],
      [
        "Email",
        16
      ]
    ]
  },
  "foco": [
    "<b>Meta: no hay motivo de rendimiento para limitarla.</b> 144 pruebas pagadas a £27,7 (el mejor coste del trimestre), CAC de medios 1–15 nov £57,8 y LTV:CAC 3,7:1. Propuesta: dejar de usar los £15.400 como tope y regirse solo por la regla (CAC ≤ £65 y coste por prueba ≤ £42); subir un 15 % si la semana 47 repite. Decisión de Lucia.",
    "<b>El WhatsApp de cesta abandonada no ha salido nunca.</b> El workflow «Cestas › 2 h sin pagar» está activo pero tiene 0 ejecuciones desde el 4 nov, y «Cestas › abierta» falla en 100 de 196 ejecuciones con el error INVALID_CARD («Cestas» takes no card type). Hay que arreglarlo en el CRM/n8n; hasta entonces no hay nada que medir.",
    "<b>Google: francés idioma inglés lleva £207 y 0 conversiones en 14 días</b> y gasta £43/día desde el cambio de puja del 12 nov. Lo decide el proyecto de Google Ads; desde el CMO: si el 19 nov sigue sin conversiones, volver a CPA objetivo o bajar el presupuesto a £10/día.",
    "<b>Noviembre va a ≈ 264 altas (+24)</b> y las plazas están en 3.126. El riesgo del trimestre ya no es captar, es diciembre: cancelaciones de final de mes y Navidad. La pausa larga y el trimestral de BF son la defensa.",
    "<b>Black Friday (24 nov–1 dic): todo montado; faltan los anuncios.</b> Esta semana: email de pausa larga (16), aviso de BF (17), campaña de tarjeta regalo montada (19), WhatsApp de pausa larga (20)."
  ],
  "martaSub": "Fechas de docs/equipo/marta-plan-entregas.md. Marta ve solo su fecha; el límite real es el margen de Lucia. Estado: lo confirma Lucia (16 nov: Black Friday montado, faltan los anuncios).",
  "marta": [
    [
      "5 emails de BF en Brevo",
      "Black Friday",
      "5 nov",
      "10 nov",
      "3 días",
      "Hecha"
    ],
    [
      "Todo montado y probado",
      "Black Friday",
      "10 nov",
      "14 nov",
      "4 días",
      "Hecha · faltan los anuncios"
    ],
    [
      "Emails de pausa navideña y trimestral",
      "Emails",
      "10 nov",
      "14 nov",
      "4 días",
      "Sin confirmar"
    ],
    [
      "Email 1: hizo la prueba y no pagó",
      "Emails",
      "12 nov",
      "15 nov",
      "3 días",
      "Sin confirmar"
    ],
    [
      "Emails de tarjeta regalo y referidos de Navidad",
      "Emails",
      "27 nov",
      "30 nov",
      "3 días",
      "En 2 semanas"
    ],
    [
      "Brief de la campaña de enero",
      "Campaña de enero",
      "28 nov",
      "1 dic",
      "3 días",
      "En 2 semanas"
    ]
  ],
  "barbara": [
    "<b>SEO sem. 46 (seo-lunes en la nube, domingo 15):</b> clics de padres 35 (38 la anterior; hoy, con datos más completos, 37); 1–15 nov 75–77 frente a 110 de objetivo mensual (ritmo ≈ 150, el mejor desde enero); sesiones desde IA 1–15 nov 125 (44 eventos clave), ritmo ≈ 250/mes, por encima del objetivo de 220.",
    "<b>Bárbara:</b> 16 pasos; borradores del artículo 3 hechos (se publica 16–20 nov); 11 primeros mensajes y 10 seguimientos; fichas 6 de 10 (+ Enrichment.kids); El Ibérico acepta el reportaje sin tarifas (faltan declaraciones y fecha de Lucia); Devenir Bilingue: ficha gratis sí, 900 € no; artículo 2 dado por bueno por Claude (Lucia marca el ok).",
    "<b>Semana 47:</b> publicar e indexar el artículo 3, 13 seguimientos 2, 5 correos nuevos, re-registro de 3 directorios. <b>Bloqueo: acceso de Bárbara a Claude desde el 13 nov.</b> Brief del artículo 4 ya en la herramienta."
  ],
  "avisos": [
    "Stripe leído a las 13:00 Bali con Sigma por el conector (datos hasta el 16 nov, 02:56 UTC): 144 pruebas pagadas del 9 al 15 nov y 150 suscripciones nuevas vivas del 1 al 15 nov. La misma consulta da 108 para la semana 45, igual que el listado de cargos de la semana pasada.",
    "Cesta abandonada: 53 familias, 92,5 % pagan, 3 de 7 recuperadas tarde (línea base 64,1 %). Como el WhatsApp no ha salido, las semanas 45 y 46 son en realidad más línea base, no efecto del mensaje.",
    "Cifras con cambio > 25 % releídas (segunda ejecución del script y segunda consulta de Google, idénticas). Altas de noviembre = 393 del trimestre − 261 de octubre.",
    "Fechas: del plan guardado en el repo (docs/planes/q4-seguimiento-objetivos-fechas-2026-10-14.md, decisiones.md y el plan de Marta). La página de Notion Q4 2026 ya no se usa (Lucia, 16 nov).",
    "Search Console: los dos últimos días pueden subir. El alta referida de la semana figura con 6 plazas para 1 familia (por comprobar). El píxel cuenta matrículas como compras desde agosto."
  ],
  "ltv": {
    "ratio": 3.7,
    "periodo": "1–15 nov",
    "ltv12": 248,
    "ltvNota": "7,3 meses de vida × £34 de contribución al mes",
    "cacCompleto": 67.8,
    "cacNota": "£57,8 de medios + £10 de ventas por familia nueva",
    "margen": 14.9,
    "margenNota": "El CAC de medios puede subir de £57,8 a £72,7 antes de bajar de 3:1",
    "lectura": "Cada libra gastada en captar una familia devuelve £3,7 de contribución en su primer año. Está por encima del mínimo y mejora frente a octubre (3,4:1) gastando más. Regla de mitad de mes: CAC de medios entre £50 y £65 → mantener.",
    "serie": [
      [
        "Octubre",
        14821,
        239,
        62,
        3.4
      ],
      [
        "1–8 nov",
        4310,
        75,
        57.5,
        3.7
      ],
      [
        "9–15 nov",
        4356,
        75,
        58.1,
        3.6
      ],
      [
        "1–15 nov",
        8666,
        150,
        57.8,
        3.7
      ]
    ]
  },
  "pruebasPagadas": [
    76,
    69,
    92,
    85,
    108,
    144
  ],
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
  fuentes: "Fuentes: base de producción de Diluu (16 nov 2026, 12:00 Bali, scripts/semana-datos.cjs y scripts/cestas.cjs); Supermetrics: Meta Ads, Google Ads (4584208097), GA4 (425989233), Search Console (diluu.com), 1–15 nov 2026; Stripe Sigma por el conector (cargos 2–15 nov y suscripciones 1–15 nov, hora de Londres); n8n (API, solo lectura); Brevo (conector); plan Q4 del repo (docs/planes); docs/equipo/marta-plan-entregas.md; docs/registros/seo-semanal.md. LTV12 de contribución £248 (decisión del 4 nov). Lo escribe la rutina registro-semanal cada lunes."
};
