// Datos del dashboard "Semana CMO Diluu". Los actualiza la rutina registro-semanal cada lunes; se publica junto al HTML como fichero adjunto del artefacto (files).
const D = {
  "periodo": "Semana 46 · 9–15 nov de 2026 · lectura del lunes 16 nov (12:00 Bali)",
  "lede": "Plazas 3.126 (+109): por primera vez por encima del objetivo de 3.100. 75 altas (63 familias nuevas, conversión 58 %), 201 pruebas (+31 %) y solo 31 canceladas; noviembre va a ≈ 264 altas (+24 sobre 240). Dos problemas: Stripe está desconectado (sin pruebas pagadas ni CAC del 1–15 nov: la regla de mitad de mes de Meta no se puede aplicar) y Google se ha salido de regla desde el 12–13 nov (francés idioma inglés a £42–44/día con £207 y 0 conversiones en 14 días).",
  "objetivo": {
    "suelo": 3000,
    "deseable": 3100,
    "plazasDB": 3126,
    "plazasDBFecha": "16 nov, contratadas y no finalizadas, con pausadas",
    "plazasPanel": 2881,
    "plazasPanelFecha": "12 oct, sin lectura nueva",
    "diasRestantes": 46,
    "altasQ4": 700,
    "altasMes": 240,
    "mes": "noviembre"
  },
  "tiles": [
    {
      "k": "Plazas nuevas 9–15 nov",
      "v": "141",
      "d": "20,1 al día · semana anterior 94 (+50 %, releído) · trimestre 694",
      "cls": "good"
    },
    {
      "k": "Plazas canceladas 9–15 nov",
      "v": "31",
      "d": "4,4 al día (netas) · semana anterior 50 (−38 %, releído) · 66 ya programadas · trimestre 7,0 al día",
      "cls": "good"
    },
    {
      "k": "Plazas activas",
      "v": "3.126",
      "d": "+109 frente al 9 nov (flujos +110) · objetivo 3.100 superado · proyección 31 dic ≈ 3.045–3.090 con la pérdida del plan, ≈ 3.210 con la observada",
      "cls": "good"
    },
    {
      "k": "Pruebas 9–15 nov",
      "v": "201",
      "d": "Semana anterior 154 (+31 %, releído) · pagadas en Stripe: sin dato (conector desconectado) · no presentados 13,4 % (14,4 %) · sábado 14: 53, récord",
      "cls": "good"
    },
    {
      "k": "Altas 9–15 nov (familias con matrícula nueva)",
      "v": "75",
      "d": "63 familias nuevas (45) y 12 añadidos/vueltas (11; oct ≈ 20) · conversión prueba→familia 58 % · nov 1–15: 132 → ≈ 264 al cierre (+24) · 23 bajas (37)",
      "cls": "good"
    },
    {
      "k": "CAC de medios 1–15 nov (guardrail Stripe)",
      "v": "sin dato",
      "d": "Stripe desconectado: la regla de mitad de mes (< £50 +15 %, > £65 −15 %) no se puede aplicar; 1–8 nov iba en £57,5 · contraste base: £76,0 por familia nueva en noviembre y £69,1 en la semana (£82,2)",
      "cls": "critical"
    }
  ],
  "canales": [
    {
      "n": "Meta Ads",
      "color": "--s1",
      "cls": "warn",
      "clsTxt": "Mantener (sin lectura del guardrail)",
      "inv": 3986,
      "ritmo": 16191,
      "presupuesto": 15400,
      "res": "Pruebas pagadas (Stripe): sin dato · 105 compras píxel (incluye matrículas; 75 la anterior)",
      "coste": "Coste por prueba pagada: sin dato · £38,0 / compra píxel (no es vara)",
      "ref": "sem. ant.: £3.526 · 108 pruebas · £32,6",
      "nota": "Ritmo = 1–15 nov (£8.096) a 30 días: +5 % sobre los ≈ £15.400 aceptados el 9 nov; £2.000 de BF aparte; la semana fue a £569/día. CPM £15,9–18,0 (+13 %, sube desde el 12 nov). Ningún test > £80: USA Prospecting £1.262 / 23 (£55, era £76), FR Compra de prueba £699 / 15 (£47), USA TEST Conversión £575 / 11 (£52), FR ABO £440 / 15 (£29; frecuencia 2,46), FR AU+CA £345 / 10 (£35, era £71), ES Europa+AU £276 / 16 (£17), ES Canadá £249 / 13 (£19, nueva, CTR 2,13 %), Retargeting landing £140 / 2 (£70). Video1 FR ya no gasta. CTR 1,24 %."
    },
    {
      "n": "Google Ads",
      "color": "--s2",
      "cls": "serious",
      "clsTxt": "Mantener · francés fuera de regla",
      "inv": 370,
      "ritmo": 1140,
      "presupuesto": 1500,
      "res": "7 conversiones (marca 4; keywords FR 2; keywords EN 1)",
      "coste": "£53 / conv.",
      "ref": "sem. ant.: £175 · 4 · £44",
      "nota": "El gasto diario se dobla desde el 12–13 nov (≈ £80/día; a ese nivel noviembre acaba en ≈ £1.770): francés idioma inglés £164 / 0 en la semana, a £42–44/día (tope £20) y £207 / 0 conversiones en 14 días (regla: solo sube con CPA 14 d < £90); keywords EN £107 / 1 (≈ £20/día); genérica ES, congelada, £40 / 0 (era £7). No consta quién subió los presupuestos. Keywords FR £36 / 2 (£89 / 3 desde el 23 oct): lo único que convierte fuera de marca. PMax pausada el 9 nov."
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
      "res": "GA4: 50 sesiones · 16 conv.",
      "coste": "—",
      "ref": "sem. ant.: 22 / 3",
      "nota": "Brevo (conector): los 10 últimos son borradores «BF26 · EMAIL 3» en EN y FR (12 nov), sin lista ni test; nada enviado nuevo en la API (A/B y automatizaciones no salen). Email de pausa de Navidad (15 nov) y email de pausa larga (16 nov): no aparecen en la API; lo confirma Lucia."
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
      "nota": "Segunda semana con 0 invitaciones. Lectura prevista hoy 16 nov: el circuito funciona, la participación no (7 amigos invitados de 686 familias con código)."
    },
    {
      "n": "Social orgánico e IA",
      "color": "--s6",
      "cls": "neutral",
      "clsTxt": "Mantener",
      "inv": 0,
      "ritmo": 0,
      "presupuesto": 0,
      "res": "Social GA4: 151 sesiones · 35 conv. · IA 70 / 30",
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
    "<b>Reconectar Stripe hoy:</b> el conector devuelve «conexión invalidada». Sin él no hay coste por prueba pagada ni CAC del 1–15 nov, la lectura que decide la regla de mitad de mes de Meta (< £50 +15 %; > £65 −15 %; 1–8 nov iba en £57,5). Meta gasta £569/día (ritmo £16.191, +5 % sobre lo aceptado) y el CPM sube un 13 %.",
    "<b>Google fuera de regla desde el 12–13 nov:</b> francés idioma inglés a £42–44/día (tope £20) con £207 y 0 conversiones en 14 días; genérica ES de £7 a £40. Confirmar quién subió los presupuestos; si no fue decisión de Lucia, francés a ≤ £20/día y genérica como estaba. A este nivel Google cierra en ≈ £1.770 (presupuesto £1.500).",
    "<b>Noviembre va a ≈ 264 altas (+24):</b> 132 del 1 al 15 (8,8/día); bastan 7,2/día. 75 altas, 63 familias nuevas (58 % de las 108 pruebas de la semana anterior) y 201 pruebas (+31 %). Plazas 3.126, por encima del 3.100: el riesgo pasa a ser diciembre (cancelaciones de final de mes y Navidad), no la captación.",
    "<b>Black Friday en 8 días (24 nov–1 dic):</b> «T1 montado» (13 nov), «todo probado» (14 nov, fecha fija) y pausa larga activa (15 nov) sin confirmar. En Brevo hay borradores «BF26 · EMAIL 3» (12 nov) sin lista ni test. Esta semana: email de pausa larga (hoy), aviso de BF (17), tarjeta regalo montada (19), WhatsApp de pausa larga (20).",
    "<b>Lo que más cambió:</b> plazas +109 (141 nuevas, +50 %; 31 canceladas, −38 %); altas 75 (+34 %); pruebas 201 (+31 %); bajas 23 (−38 %); Google £370 (+111 %); conversiones de IA 30 (17) y de email 16 (3); referidos, segunda semana con 0 invitaciones."
  ],
  "martaSub": "Fechas de docs/equipo/marta-plan-entregas.md (Notion devolvió 404); su tablero no se consulta. Marta ve solo su fecha; el límite real es el margen de Lucia. Estado: lo confirma Lucia.",
  "marta": [
    [
      "5 emails de BF en Brevo",
      "Black Friday",
      "5 nov",
      "10 nov",
      "3 días",
      "Sin confirmar · borradores «BF26 · EMAIL 3» en Brevo (12 nov)"
    ],
    [
      "Todo montado y probado",
      "Black Friday",
      "10 nov",
      "14 nov",
      "4 días",
      "Sin confirmar · límite pasado"
    ],
    [
      "Emails de pausa navideña y trimestral",
      "Emails",
      "10 nov",
      "14 nov",
      "4 días",
      "Sin confirmar · límite pasado"
    ],
    [
      "Email 1: hizo la prueba y no pagó",
      "Emails",
      "12 nov",
      "15 nov",
      "3 días",
      "Sin confirmar · límite pasado"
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
    "Stripe: sin dato. El script no tiene clave y el conector devolvió «connection invalidated» en dos intentos: no hay pruebas pagadas, coste por prueba ni CAC del guardrail, y Meta no se juzga con el píxel. Hay que reconectarlo en los ajustes de conectores.",
    "Cifras con cambio > 25 % releídas: plazas nuevas 141, canceladas 31, pruebas 201, altas 75, familias nuevas 63 y bajas 23 (segunda ejecución del script, idénticas) y Google £370 (segunda consulta por campaña, idéntica). Altas de noviembre = 393 del trimestre − 261 de octubre.",
    "Cesta abandonada: 53 familias, 92,5 % pagan, 3 de 7 recuperadas tarde (base 64,1 %); con WhatsApp (sem. 45–46) 7 de 15 (46,7 %). n8n devuelve 0 ejecuciones de «Cestas › 2 h sin pagar» por segunda semana: no sabemos si los mensajes salen. Nada que concluir antes del 1 dic.",
    "Notion: la página Q4 2026 devuelve 404 a la integración por cuarta semana; fechas de la copia del 14 oct, decisiones.md y el plan de Marta. Brevo: solo lista campañas clásicas; las 10 últimas son borradores de BF.",
    "Search Console: los dos últimos días pueden subir. El alta referida de la semana figura con 6 plazas para 1 familia (por comprobar). Supermetrics devuelve cost sin moneda (GBP). El píxel cuenta matrículas como compras desde agosto. Rutina de las 08:30 interrumpida en un permiso; ejecutada a las 12:00 Bali."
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
  fuentes: "Fuentes: base de producción de Diluu (16 nov 2026, 12:00 Bali, scripts/semana-datos.cjs y scripts/cestas.cjs); Supermetrics: Meta Ads (act_2456974117647730 y act_911299640142242), Google Ads (4584208097), GA4 (425989233), Search Console (diluu.com), 1–15 nov 2026; Stripe: sin dato (conector desconectado); Brevo (conector); docs/planes/q4-seguimiento-objetivos-fechas-2026-10-14.md (Notion en 404); docs/equipo/marta-plan-entregas.md; docs/registros/seo-semanal.md (origin/main). Lo escribe la rutina registro-semanal cada lunes."
};
