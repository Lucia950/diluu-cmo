// Configuración del artefacto «Contenido orgánico de Diluu» (34ac9750-2098-439c-8276-287c42657f60; gestor de contenido de
// redes, ligado al plan 2027). Reglas de la base: piezas las escribe quien pueda editar; meses y metas, solo la propietaria.
// Se publica junto a index.html (dashboard/contenido-2027.html). Aquí va lo que no cambia cada semana: cuentas, formatos,
// pilares, campañas del plan 2027 y metas mensuales. Lo que cambia vive en la base del artefacto:
//   piezas/<id>   una pieza de contenido (la escribe Daniela, en la página o hablando con su Claude)
//   meses/<AAAA-MM>  lo conseguido cada mes (lo escribe Claude: Stripe por utm y base de producción)
//   metas/<AAAA-MM>  cambios de Lucia sobre el objetivo mensual de este fichero (mandan sobre `metas`)
// Fuentes: docs/analisis/redes-sociales-estado-2026-12-03.md, docs/planes/redes-sociales-2027-plan.md y
// docs/planes/plan-2027-objetivo-8000.md (sección 7.3). Consulta de Stripe: scripts/stripe-redes.sql.
window.CONT = {
  actualizado: '2026-12-21',
  url: 'https://claude.ai/artifact/7WFutaxwR4GPgnjjNKf1jm',
  plan: { nombre: 'Plan 2027 de Diluu', url: 'https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV' },
  // Línea base y regla de medición, para la cabecera y la guía.
  base: 'Hoy las redes traen 14–15 pruebas pagadas al mes desde el enlace de la bio de Instagram y unas 7 familias nuevas, casi sin publicar (Stripe, octubre y noviembre de 2026).',
  cuentas: [
    // Solo español (Lucia, 20 dic 2026): esta herramienta es para las redes de español. Francés y portugués, fuera.
    { id: 'es', n: 'Español', perfil: '@diluu.espanol', quien: 'Daniela', desde: '2027-01-05', prueba: 'https://diluu.com/trial-sp/' }
  ],
  formatos: [
    { id: 'reel', n: 'Reel' }, { id: 'carrusel', n: 'Carrusel' }, { id: 'historia', n: 'Historias' },
    { id: 'colab', n: 'Colaboración' }, { id: 'post', n: 'Publicación' }, { id: 'directo', n: 'Directo' }
  ],
  // Pilares: propuesta de Claude a partir de lo que ha funcionado (los dos reels con más alcance del trimestre son de madres
  // en primera persona). Daniela los ajusta al ver el plan.
  pilares: [
    { id: 'madre', n: 'Familias en primera persona', s: 'Una madre o una creadora cuenta su caso. Es lo que más alcance ha tenido: 52,6 mil y 18,9 mil vistas frente a 800–2.800 de los reels propios.' },
    { id: 'testimonio', n: 'Testimonios', s: 'Lo que cuenta una familia alumna con sus palabras: una reseña de Google o de Trustpilot, un mensaje o un vídeo corto. Es el fijo semanal de las historias (Lucia, 18 dic).' },
    { id: 'problema', n: 'El problema', s: '«Entiende español pero contesta en inglés», «lo habla, ¿y leerlo?». Sin enseñar el producto.' },
    { id: 'clase', n: 'Cómo es una clase', s: 'Un trozo de clase real o el progreso de un alumno.' },
    { id: 'pregunta', n: 'Preguntas de las familias', s: 'Lo que más preguntan a ventas: a qué edad empezar a leer, si esperar al otro idioma, si hacen falta clases, cómo ayudar en casa. Respuesta corta y honesta (Lucia, 16 dic).' },
    { id: 'consejo', n: 'Consejos para casa', s: 'Ideas concretas para criar bilingüe. Se guardan y se comparten.' },
    { id: 'producto', n: 'Lanzamientos y ofertas', s: 'Libros, eventos, idiomas nuevos y campañas del plan 2027.' },
    { id: 'cultura', n: 'Cultura y fechas', s: 'Reyes, Carnaval, Día de Muertos, Herencia Hispana.' },
    // Orgullo e identidad (Lucia, 22 dic 2026: «mételas en el gestor»; pilar y descripción, de Claude). Sale del análisis de
    // competidores del 20 dic: es lo que más se ve fuera («el español es un superpoder», 586 mil y 249 mil vistas) y no había ninguna pieza.
    { id: 'orgullo', n: 'Orgullo e identidad', s: 'El español como algo que une a la familia y de lo que presumir: los abuelos, las raíces, «su superpoder». No enseña ni vende: se comparte.' },
    // Trends, Educativo y Humor: añadidos por Lucia el 18 dic 2026. Las descripciones son de Claude.
    { id: 'trends', n: 'Trends', s: 'Audios, formatos y retos que están de moda, llevados al español en casa.' },
    { id: 'educativo', n: 'Educativo', s: 'Vocabulario, expresiones y curiosidades del idioma: quien lo ve aprende algo.' },
    { id: 'humor', n: 'Humor', s: 'Situaciones de familias bilingües y de las clases, contadas con gracia.' }
  ],
  estados: [
    { id: 'idea', n: 'Idea', c: 'off' }, { id: 'guion', n: 'Con guion', c: 'info' }, { id: 'grabado', n: 'Grabado', c: 'info' },
    { id: 'listo', n: 'Listo para publicar', c: 'warn' }, { id: 'publicado', n: 'Publicado', c: 'ok' }, { id: 'descartado', n: 'Descartado', c: 'off' }
  ],
  redes: [{ id: 'ig', n: 'Instagram' }, { id: 'fb', n: 'Facebook' }, { id: 'tt', n: 'TikTok' }, { id: 'yt', n: 'YouTube Shorts' }],
  // Cómo se pide la acción. De aquí sale el enlace medido de la pieza.
  ctas: [
    { id: 'comentario', n: 'Comenta una palabra y recibe el enlace', src: 'manychat' },
    // «Escríbeme» (Lucia, 20 dic 2026): la historia o el reel pide escribir una palabra por mensaje y la respuesta automática manda el enlace.
    { id: 'dm', n: 'Escríbeme una palabra por mensaje y recibe el enlace', src: 'manychat' },
    { id: 'historia', n: 'Enlace en la historia', src: 'ig' },
    { id: 'bio', n: 'Enlace de la bio', src: '' },
    // Comentar y Compartir (Lucia, 18 dic 2026): piden una interacción, no llevan enlace. Se juzgan por comentarios y compartidos.
    { id: 'comentar', n: 'Comentar', src: '' },
    { id: 'compartir', n: 'Compartir', src: '' },
    { id: 'ninguna', n: 'Sin enlace', src: '' }
  ],
  // Fijos de cada semana (Lucia, 18 dic 2026): lo que se publica todas las semanas además de las piezas sueltas. Un fijo
  // está cubierto la semana (de lunes a domingo) en que hay una pieza no descartada de esa cuenta con su formato y su
  // pilar. Cada cuenta empieza en su fecha `desde`. No cuenta para la meta de piezas del mes (las historias no cuentan).
  // De Lucia: una vez por semana, testimonios en historias. De Claude, sin confirmar: que valga para cada cuenta desde que
  // arranca, que la historia lleve el enlace medido a la clase de prueba y que no tenga día fijo.
  // Tres historias a la semana y un carrusel (Lucia, 20 dic 2026; el testimonio semanal es del 18 dic). Lucia pide alternar
  // «escríbeme» y enlace directo. Reparto propuesto por Claude y confirmado por Lucia el 20 dic («Vale el reparto»): tres días
  // distintos con tres papeles (martes enlace, jueves «Escríbeme PRUEBA», sábado pregunta sin vender). De Claude, sin
  // confirmar: que el carrusel vaya el domingo. `dia`: 0 lunes … 6 domingo. `manual`: lleva una pegatina
  // (enlace, encuesta) que no se puede poner al programar: se sube desde el móvil.
  // `alterna` (Lucia, 22 dic 2026: «Sí, martes alterno»): variantes del fijo que se turnan por semanas, contando desde la
  // semana en que arranca la cuenta (4 ene: reel de la semana; 11 ene: un anuncio subido tal cual como historia; y así).
  // Cada variante pisa los campos del fijo que trae (n, t, nota, origen); `de: true` pide decir de qué pieza sale.
  // El id del fijo no cambia. De Claude, sin confirmar: que empiece por el reel de la semana.
  fijos: [
    { id: 'historia-reel', dia: 1, n: 'Historia del martes, con enlace: una semana el reel, otra un anuncio', t: 'Historia: el reel de la semana, con enlace a la prueba',
      formato: 'historia', cta: 'historia', redes: ['ig', 'fb'], cuentas: ['es'], manual: true,
      nota: 'Se sube desde el móvil: se comparte el reel de la semana en historias y se le pone la pegatina de enlace con el enlace medido de esta ficha. La pegatina no se puede poner al programar.',
      s: 'Una historia con la pegatina de enlace a la clase de prueba, que alterna: una semana se comparte el reel de la semana y la siguiente se sube un anuncio ya rodado, tal cual (los anuncios ya están en vertical). Es la única historia con un enlace que se pulsa, y la sube Daniela desde el móvil: al programar una historia no se puede poner la pegatina. El hueco del calendario dice cuál toca cada semana.',
      alterna: [
        { n: 'Historia del martes: el reel de la semana, con enlace', t: 'Historia: el reel de la semana, con enlace a la prueba' },
        { n: 'Historia del martes: un anuncio en historia, con enlace', t: 'Historia: un anuncio, con enlace a la prueba', origen: 'anuncio', de: true,
          nota: 'Se sube desde el móvil: el vídeo de un anuncio ya rodado, tal cual (está en vertical; si dura más de un minuto, Instagram lo parte en varias pantallas), con la pegatina de enlace con el enlace medido de esta ficha. La pegatina no se puede poner al programar. En «Reutiliza el contenido de» di de qué anuncio sale, para que no se publique pegada a su reel.' }
      ] },
    { id: 'testimonio', dia: 3, n: 'Historia del jueves: testimonio de una familia, «Escríbeme PRUEBA»', t: 'Testimonio de una familia',
      formato: 'historia', pilar: 'testimonio', cta: 'dm', palabra: 'PRUEBA', redes: ['ig', 'fb'], cuentas: ['es'],
      s: 'Lo que cuenta una familia alumna (una reseña de Google o de Trustpilot, un mensaje a ventas o a la profe; con permiso si sale su nombre o el niño) y, escrito en la propia imagen, «Escríbeme PRUEBA y te mando el enlace». La respuesta automática manda el enlace medido. Se puede programar: no lleva pegatinas.' },
    { id: 'historia-pregunta', dia: 5, n: 'Historia del sábado: una pregunta a las familias', t: 'Historia: pregunta a las familias',
      formato: 'historia', cta: 'ninguna', redes: ['ig'], cuentas: ['es'], manual: true,
      nota: 'Se sube desde el móvil, con la pegatina de encuesta o de preguntas. No vende: lo que contesten las familias sale en una historia o en un reel de la semana siguiente.',
      s: 'Una encuesta o una caja de preguntas («¿En qué idioma te contesta tu hijo?»). No vende: sirve para que las familias contesten y para saber de qué hablar la semana siguiente. La sube Daniela desde el móvil.' },
    { id: 'carrusel', dia: 6, suelto: true, n: 'Carrusel del domingo, sacado de un anuncio', t: 'Carrusel: ',
      formato: 'carrusel', cta: 'comentario', palabra: 'PRUEBA', redes: ['ig', 'fb'], cuentas: ['es'], origen: 'anuncio',
      s: 'La idea de un anuncio ya rodado, en cinco a siete diapositivas, con «Comenta PRUEBA» al final. Las monta Claude con los fotogramas y el guion del anuncio. En la ficha se dice de qué anuncio sale, para que entre el vídeo y su carrusel pasen al menos tres semanas. No hay todavía ningún carrusel medido: se revisa el 15 de febrero.' }
  ],
  // Días que tienen que pasar entre una pieza y otra que reutiliza su contenido en otro formato (de Claude, sin dato propio).
  reutilizar: { dias: 21 },
  // De dónde sale el contenido de una pieza (campo `origen`; Lucia, 21 dic 2026: un distintivo para saber si salió de un
  // anuncio). Vacío = contenido nuevo, hecho para orgánico. Una pieza que reutiliza otra (`de`) hereda el origen de esa.
  // `chip` es el texto del distintivo en el calendario, el feed y Métricas.
  origenes: [
    { id: 'anuncio', n: 'Sale de un anuncio', chip: 'De anuncio' }
  ],
  // Campañas y lanzamientos del plan 2027. El id de un lanzamiento es el mismo que en la pestaña Lanzamientos del plan.
  campanas: [
    { id: 'siempre', n: 'Contenido de siempre', f: 'Todo el año' },
    { id: 'enero', n: 'Campaña de enero', f: '26 dic–31 ene' },
    { id: 'libro-leer-es', n: 'Libro: Aprendo a leer y escribir en español', f: 'Lanzamiento el 19 ene' },
    { id: 'carnaval', n: 'Evento de Carnaval', f: '13 feb' },
    { id: 'pepe', n: 'Libro: Learn Spanish with Pepe', f: 'Febrero' },
    { id: 'verano', n: 'Plan de verano y fin de curso', f: 'Abril–junio' },
    { id: 'vuelta-cole', n: 'Vuelta al cole', f: 'Agosto–septiembre' },
    { id: 'herencia', n: 'Mes de la Herencia Hispana', f: '15 sep–15 oct' },
    { id: 'black-friday', n: 'Black Friday', f: 'Noviembre' }
  ],
  // Objetivo (Lucia, 20 dic 2026): 50 pruebas pagadas al mes desde redes, sumando Instagram, Facebook y TikTok. Una sola
  // cifra: sustituye a la rampa de pruebas, familias, piezas y colaboraciones que Claude propuso el 16 dic (20 pruebas en
  // enero hasta 80 en otoño; 645 pruebas y 258 familias en el año), que Lucia vio enrevesada. pruebas = pruebas pagadas de
  // Stripe con origen en esas redes sin anuncio. Familias y piezas publicadas se siguen enseñando como dato, sin objetivo.
  objetivo: { pruebas: 50, redes: 'Instagram, Facebook y TikTok' },
  // Rampa del primer trimestre (Lucia, 28 dic 2026): 25 en enero, 30 en febrero y 40 en marzo; 50 al mes desde abril, como
  // reto para junio. Pasar de 13–15 a 50 en diez semanas no tiene precedente; 40 era el listón del plan de redes del 3 dic.
  metas: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(m => ({ id: '2027-' + m, pruebas: { '01': 25, '02': 30, '03': 40 }[m] || 50 })),
  metasNota: 'Objetivo del primer trimestre (Lucia, 28 dic 2026): 25 pruebas pagadas desde redes en enero, 30 en febrero y 40 en marzo, sumando Instagram, Facebook y TikTok. Las 50 al mes quedan como reto para junio. Hoy son 13–15 al mes, casi todas desde la bio de Instagram.',
  // Personas del desplegable «Quién la hace» del calendario (Lucia, 20 dic 2026): solo quien hace contenido de español. Se suman solas quien lleva la cuenta y
  // quien figure en el campo `quien` de alguna pieza.
  personas: ['Daniela', 'Laura']
};
