// Configuración del artefacto «Contenido orgánico de portugués · Diluu» (5a1aad6e-ad42-4775-ba08-957f1dc7b4a7; gestor de contenido de las redes de portugués,
// ligado al plan 2027; Lucia, 23 dic 2026: «otra herramienta como la de Contenido orgánico pero solo para portugués»).
// Se publica junto a index.html (dashboard/contenido-pt-2027.html, que se genera desde la de español con
// scripts/contenido-pt-generar.py). Misma base que la de español: piezas/<id> (la escribe quien pueda editar),
// meses/<AAAA-MM> (lo conseguido cada mes; lo escribe Claude desde Stripe) y metas/<AAAA-MM> (sin uso aquí).
// Fuente: docs/analisis/competidores-redes-portugues-2026-12-22.md y docs/planes/portugues-2027-ficha-experimento.md.
window.CONT = {
  actualizado: '2026-12-23',
  url: 'https://claude.ai/artifact/C8LPGopX65hPPN5FDbzndc',
  plan: { nombre: 'Plan 2027 de Diluu', url: 'https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV' },
  // Línea base: perfil leído el 22 dic 2026 desde Chrome; Stripe, ninguna prueba pagada con landing /trial-pt/ hasta el 22 dic.
  base: 'Las redes de portugués acaban de nacer: @diluu.portugues tenía 27 seguidores, 9 publicaciones y ningún reel el 22 de diciembre de 2026, y hasta ese día no había ninguna prueba pagada de portugués.',
  cuentas: [
    // `desde`: semana en que empiezan las clases de portugués (4 ene 2027). Puesto por Claude, sin confirmar.
    { id: 'pt', n: 'Portugués', perfil: '@diluu.portugues', quien: 'Evelyn', desde: '2027-01-04', prueba: 'https://diluu.com/trial-pt/' }
  ],
  formatos: [
    { id: 'reel', n: 'Reel' }, { id: 'carrusel', n: 'Carrusel' }, { id: 'historia', n: 'Historias' },
    { id: 'colab', n: 'Colaboración' }, { id: 'post', n: 'Publicación' }, { id: 'directo', n: 'Directo' }
  ],
  // Pilares: propuesta de Claude (23 dic 2026) a partir de lo que más se ve en las cuentas de portugués de herencia
  // (análisis del 22 dic). Las cifras son vistas de reels ajenos, no pruebas. Evelyn y Lucia los ajustan.
  pilares: [
    { id: 'madre', n: 'Madres brasileñas en primera persona', s: 'Una madre brasileña que vive fuera cuenta su caso, o una creadora lo cuenta por nosotros. Ahí está la audiencia: cuentas de 1.400 a 5.300 seguidores con reels de 73 mil a 1,6 millones de vistas. «Mãe brasileira que vive fora do Brasil, esse vídeo é pra você» hizo 14 veces la mediana de su cuenta.' },
    { id: 'orgullo', n: 'Orgullo e identidad', s: 'El portugués como algo de lo que presumir y que une con los abuelos y con Brasil: «su superpoder», «mi lengua emocional». 6,7 mil vistas en una cuenta de 337 seguidores. No enseña ni vende: se comparte.' },
    { id: 'cultura', n: 'Cultura infantil brasileña', s: 'Cantigas de roda, parlendas, trabalenguas, Carnaval, Festa Junina. Un reel de cantigas hizo 20 veces la mediana de su cuenta.' },
    { id: 'comunidad', n: 'Eventos de la comunidad', s: 'Lo que más se ve en el nicho: el baile de Carnaval de una escuela de Londres, 12,4 mil vistas. Nuestro evento de Carnaval es el 13 de febrero.' },
    { id: 'leer', n: 'Leer y escribir en portugués', s: '«Mora fora e seu filho fala português, mas ainda não lê?». Es el dolor que vende la cuenta más grande del nicho: la alfabetización, no hablar.' },
    { id: 'problema', n: 'El problema', s: '«Entiende portugués pero contesta en inglés». Sin enseñar el producto.' },
    { id: 'clase', n: 'La profe y cómo es una clase', s: 'Evelyn se presenta, un trozo de clase real o el progreso de un alumno. Es lo que mira quien llega al perfil desde un anuncio.' },
    { id: 'testimonio', n: 'Testimonios', s: 'Lo que cuenta una familia alumna con sus palabras, cuando las haya.' },
    { id: 'producto', n: 'Lanzamiento y ofertas', s: 'El arranque de las clases de portugués, plazas y campañas del plan 2027.' }
  ],
  pilaresNota: 'Punto de partida: salen del análisis de las cuentas de portugués de herencia del 22 de diciembre de 2026 (lo que más se ve en ellas; nadie publica pruebas ni matrículas). No hay pilar de vocabulario a propósito: «una palabra al día» es lo que menos se ve (100–200 vistas). Al escribir, «filhos bilíngues» a secas atrae a familias de Brasil que quieren inglés: mejor «no exterior», «que moram fora», «brasileirinhos» o «língua de herança».',
  estados: [
    { id: 'idea', n: 'Idea', c: 'off' }, { id: 'guion', n: 'Con guion', c: 'info' }, { id: 'grabado', n: 'Grabado', c: 'info' },
    { id: 'listo', n: 'Listo para publicar', c: 'warn' }, { id: 'publicado', n: 'Publicado', c: 'ok' }, { id: 'descartado', n: 'Descartado', c: 'off' }
  ],
  // Portugués no tiene TikTok ni YouTube (y el análisis del 22 dic no encontró nicho en TikTok).
  redes: [{ id: 'ig', n: 'Instagram' }, { id: 'fb', n: 'Facebook' }],
  // Cómo se pide la acción. De aquí sale el enlace medido de la pieza (utm_source). `publicacion` y `grupo` (de Claude,
  // 23 dic) usan `facebook_org`, que los scripts de Stripe ya cuentan como redes; la pieza se distingue por utm_content.
  ctas: [
    { id: 'comentario', n: 'Comenta una palabra y recibe el enlace', src: 'manychat' },
    { id: 'dm', n: 'Escríbeme una palabra por mensaje y recibe el enlace', src: 'manychat' },
    { id: 'historia', n: 'Enlace en la historia', src: 'ig' },
    { id: 'publicacion', n: 'Enlace en la publicación de Facebook', src: 'facebook_org' },
    { id: 'grupo', n: 'Enlace en un grupo de Facebook', src: 'facebook_org' },
    { id: 'bio', n: 'Enlace de la bio', src: '' },
    { id: 'comentar', n: 'Comentar', src: '' },
    { id: 'compartir', n: 'Compartir', src: '' },
    { id: 'ninguna', n: 'Sin enlace', src: '' }
  ],
  // Fijos de cada semana: ninguno decidido para portugués (23 dic 2026).
  fijos: [],
  reutilizar: { dias: 21 },
  origenes: [
    { id: 'anuncio', n: 'Sale de un anuncio', chip: 'De anuncio' }
  ],
  campanas: [
    { id: 'siempre', n: 'Contenido de siempre', f: 'Todo el año' },
    { id: 'lanzamiento', n: 'Lanzamiento de portugués', f: '31 dic–31 mar' },
    { id: 'carnaval', n: 'Evento de Carnaval', f: '13 feb' }
  ],
  // Objetivo (Lucia, 23 dic 2026, ≈ 00:30 Bali: «Sí, vale»): 10 pruebas pagadas desde redes de portugués entre enero y
  // marzo de 2027. Es de un periodo, no de cada mes: `periodo` hace que la página sume los meses y no pida metas mensuales.
  // pruebas = pagos de la clase de prueba de Stripe con landing = /trial-pt/ y utm de una red sin anuncio.
  objetivo: { redes: 'Instagram y Facebook', periodo: { desde: '2027-01', hasta: '2027-03', pruebas: 10 } },
  metas: [],
  metasNota: 'Objetivo de Lucia (23 dic 2026): 10 pruebas pagadas desde las redes de portugués entre enero y marzo de 2027, sumando Instagram y Facebook. El estado lo compara con un ritmo parejo (unas 3 al mes). El objetivo de después se fija el 6 de abril, con lo que haya dado el trimestre.',
  // Avisos que la página enseña en Métricas y en la guía mientras sean verdad.
  avisoMetricas: 'La cuenta de Instagram de portugués todavía no está conectada para leer sus métricas (23 dic 2026): hasta entonces aquí solo salen las pruebas de Stripe.',
  personas: ['Evelyn']
};
