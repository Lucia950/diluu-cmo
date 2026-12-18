// Configuración del artefacto «Contenido orgánico de Diluu» (34ac9750-2098-439c-8276-287c42657f60; gestor de contenido de
// redes, ligado al plan 2027). Reglas de la base: piezas las escribe quien pueda editar; meses y metas, solo la propietaria.
// Se publica junto a index.html (dashboard/contenido-2027.html). Aquí va lo que no cambia cada semana: cuentas, formatos,
// pilares, campañas del plan 2027 y metas mensuales. Lo que cambia vive en la base del artefacto:
//   piezas/<id>   una pieza de contenido (la escribe Daniela, en la página o hablando con su Claude)
//   meses/<AAAA-MM>  lo conseguido cada mes (lo escribe Claude: Stripe por utm y base de producción)
//   metas/<AAAA-MM>  cambios de Lucia sobre las metas de este fichero (mandan sobre `metas`)
// Fuentes: docs/analisis/redes-sociales-estado-2026-12-03.md, docs/planes/redes-sociales-2027-plan.md y
// docs/planes/plan-2027-objetivo-8000.md (sección 7.3). Consulta de Stripe: scripts/stripe-redes.sql.
window.CONT = {
  actualizado: '2026-12-18',
  url: 'https://claude.ai/artifact/7WFutaxwR4GPgnjjNKf1jm',
  plan: { nombre: 'Plan 2027 de Diluu', url: 'https://claude.ai/artifact/WnkhGiP9J3zB6TcRMLnKVV' },
  // Línea base y regla de medición, para la cabecera y la guía.
  base: 'Hoy las redes traen 14–15 pruebas pagadas al mes desde el enlace de la bio de Instagram y unas 7 familias nuevas, casi sin publicar (Stripe, octubre y noviembre de 2026).',
  cuentas: [
    { id: 'es', n: 'Español', perfil: '@diluu.espanol', quien: 'Daniela', desde: '2027-01-05', prueba: 'https://diluu.com/trial-sp/' },
    { id: 'fr', n: 'Francés', perfil: '@diluu.francais', quien: 'Por confirmar', desde: '2027-03-01', prueba: 'https://diluu.com/trial-fr/' },
    { id: 'pt', n: 'Portugués', perfil: 'En las cuentas de español', quien: 'Evelyn', desde: '2027-01-05', prueba: 'https://diluu.com/trial-pt/' }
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
    { id: 'cultura', n: 'Cultura y fechas', s: 'Reyes, Carnaval, Herencia Hispana, Francofonía.' },
    // Trends, Educativo y Humor: añadidos por Lucia el 18 dic 2026. Las descripciones son de Claude.
    { id: 'trends', n: 'Trends', s: 'Audios, formatos y retos que están de moda, llevados al español o al francés en casa.' },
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
  fijos: [
    { id: 'testimonio', n: 'Testimonio de una familia en historias', corto: 'testimonio en historias', t: 'Testimonio de una familia',
      formato: 'historia', pilar: 'testimonio', cta: 'historia', redes: ['ig', 'fb'], cuentas: ['es', 'fr'],
      s: 'Una vez por semana, una historia con lo que cuenta una familia alumna y el enlace a la clase de prueba. Material: las reseñas de Google (108) y de Trustpilot (94), contadas el 2 de noviembre de 2026, y los mensajes que reciben ventas y las profes; con permiso de la familia si sale su nombre o el niño. Con su enlace medido se sabe cuántas pruebas trae cada una. Referencia: una historia tiene hoy 147 vistas de media.' }
  ],
  // Campañas y lanzamientos del plan 2027. El id de un lanzamiento es el mismo que en la pestaña Lanzamientos del plan.
  campanas: [
    { id: 'siempre', n: 'Contenido de siempre', f: 'Todo el año' },
    { id: 'enero', n: 'Campaña de enero', f: '26 dic–31 ene' },
    { id: 'portugues', n: 'Lanzamiento de portugués', f: 'Enero' },
    { id: 'libro-leer-es', n: 'Libro: Aprendo a leer y escribir en español', f: 'Lanzamiento el 19 ene' },
    { id: 'libro-leer-fr', n: 'Libro: aprender a leer en francés', f: 'Lanzamiento el 26 ene' },
    { id: 'carnaval', n: 'Evento de Carnaval', f: '13 feb' },
    { id: 'pepe', n: 'Libro: Learn Spanish with Pepe', f: 'Febrero' },
    { id: 'francofonia', n: 'Fiesta de la Francofonía', f: '20 mar' },
    { id: 'verano', n: 'Plan de verano y fin de curso', f: 'Abril–junio' },
    { id: 'vuelta-cole', n: 'Vuelta al cole', f: 'Agosto–septiembre' },
    { id: 'herencia', n: 'Mes de la Herencia Hispana', f: '15 sep–15 oct' },
    { id: 'black-friday', n: 'Black Friday', f: 'Noviembre' }
  ],
  // Metas mensuales. PROPUESTA de Claude del 16 dic 2026, sin aprobar: solo marzo (≥ 40 pruebas) sale de la ficha del plan de
  // redes y el objetivo del 4.º trimestre (≥ 30 familias nuevas al mes) es la propuesta del 3 dic; el resto es una rampa
  // entre los dos puntos. pruebas = pruebas pagadas de Stripe con origen en redes sin pago; familias = familias nuevas con
  // matrícula entre las que hicieron esas pruebas (40 %); piezas = reels publicados (5 a la semana en español desde el 5 ene
  // y 3 en francés desde el 1 mar; portugués no tiene ritmo fijado); colabs = colaboraciones con creadoras.
  metas: [
    { id: '2027-01', pruebas: 20, familias: 8, piezas: 19, colabs: 4 },
    { id: '2027-02', pruebas: 30, familias: 12, piezas: 20, colabs: 4 },
    { id: '2027-03', pruebas: 40, familias: 16, piezas: 34, colabs: 6 },
    { id: '2027-04', pruebas: 45, familias: 18, piezas: 34, colabs: 6 },
    { id: '2027-05', pruebas: 50, familias: 20, piezas: 34, colabs: 6 },
    { id: '2027-06', pruebas: 50, familias: 20, piezas: 34, colabs: 6 },
    { id: '2027-07', pruebas: 55, familias: 22, piezas: 34, colabs: 6 },
    { id: '2027-08', pruebas: 70, familias: 28, piezas: 34, colabs: 6 },
    { id: '2027-09', pruebas: 80, familias: 32, piezas: 34, colabs: 6 },
    { id: '2027-10', pruebas: 80, familias: 32, piezas: 34, colabs: 6 },
    { id: '2027-11', pruebas: 80, familias: 32, piezas: 34, colabs: 6 },
    { id: '2027-12', pruebas: 45, familias: 18, piezas: 22, colabs: 3 }
  ],
  metasNota: 'Las metas son una propuesta de Claude del 16 dic 2026 y están sin aprobar. Solo marzo (40 pruebas) sale del plan de redes; el resto es una rampa hasta 30 familias nuevas al mes en el cuarto trimestre. Lucia puede cambiarlas aquí.'
};
