# Memoria — lecciones generales

Índice de lo aprendido que vale para cualquier cuenta. Las lecciones propias del cliente se añaden
debajo, una línea por hecho, con su fichero (`memoria/<nombre>.md`: qué, por qué y cómo aplicarlo).
Una nota que resulte falsa se borra.

## Método

- **El coste por entrada no ordena la cuenta.** La campaña con la entrada más barata puede ser la que
  menos clientes de pago trae. Mide entrada → ingreso por campaña y frente a lo que llega sin anuncio
  antes de repartir dinero.
- **La misma vara.** Para comparar dos entidades: clic 7 días, sin ingresos mezclados, mismos días. El
  coste por defecto de Meta no es comparable entre ad sets.
- **Tres cifras por ventana:** por caja, a clic y por utm. La verdad está entre la primera y la segunda.
- **Con menos de 15 conversiones no se concluye.** Un coste real se lee entre 0,7 × y 1,9 × por azar.
- **Una serie de 3–4 semanas «subiendo» puede ser ruido.** El núcleo se lee a 14 días.
- **Tocar la cuenta todos los días la deja en aprendizaje permanente.** Cuenta los cambios del mes en el
  registro de actividad.
- **El orden por reproducciones no predice la compra.** No cribar por thumbstop; probar en conversión.
- **Un test mal servido parece un creativo malo.** Mira país y placement antes de leerlo.
- **Sin entrega no se desecha**, pero el banquillo caduca: segunda vez sin entrega, cerrado.
- **El ganador se queda donde gana.** Movido al núcleo, a menudo se queda sin entrega.
- **Lectura cumplida no espera a la fecha** para pausar o bajar. Las subidas sí esperan a la ventana.
- **Una subida aprobada días atrás se relee** con el dato del día en que se ejecuta.
- **No dejar para mañana** lo que está aprobado y se puede hacer hoy.
- **Semanas de promoción o de festivo no deciden** presupuesto.
- **Citar cada propuesta por lo que es**, no solo por su código. Dar todo el contexto.
- **Antes de pedir una pieza nueva, mirar la cola.**
- **Al fechar una ventana, comprobar el día de la semana.**
- **Si la rutina corre dos veces, comprobar antes de escribir** en el tracker o en la cuenta.
- **Un día flojo no es una rotura.** Antes de declarar el tracking o el pago rotos: volumen mínimo,
  pagos antes y después de la hora sospechosa, errores reales en el procesador.

## Medición

- **El píxel y los pagos nunca cuadran.** Antes de fiarse de una serie del píxel, lista de roturas con
  fecha: cambios de tracking, de landing, de deduplicación, de evento.
- **Navegador y servidor sin deduplicar** inflan las conversiones.
- **El mismo evento para la entrada y para el ingreso** hace que las campañas con historial parezcan
  mejores que un test joven. Separar por un segundo evento o por valor (con tope por día y ad set).
- **Una conversión personalizada filtrada por URL** puede dejar pasar los eventos de servidor, que
  llegan sin la parte de la URL que se filtraba. Contrastar su recuento con los pagos.
- **Ventanas de atribución:** los ad sets creados por API con una conversión personalizada pueden nacer
  a 1 día clic. Comprobar el ajuste de cada ad set.
- **A 1 día clic un ad set optimiza casi solo a la entrada**; a 7 días con visualización «ve» también
  ingresos posteriores. No cambies el ajuste de un ad set vivo.
- **Clic → visita por dispositivo** es el vigía del tracking. Una caída en un solo dispositivo es una
  rotura de la web, no del creativo.
- **Las visitas a la landing** solo valen desde que el píxel está bien instalado: antes salen a cero.
- **Redes de terceros:** clics falsos sin visitas. Placements manuales.
- **Zona horaria:** la cuenta y los pagos no usan la misma. El día de la cuenta empieza a otra hora en
  UTC y cambia con el horario de verano.
- **Meta reparte el gasto por semana**, no por día: un día por debajo del presupuesto no es una rotura.
- **El estado que devuelve una consulta de datos no es fiable** para alarmas: verifica en el recurso.
- **Atribuir un cliente a una campaña con el utm guardado en su primera entrada**, por identificador de
  cliente, no por fila. Último clic es un techo de coste.
- **El nombre del anuncio recortado en el utm mezcla copias** del mismo creativo en campañas distintas:
  contar por `utm_id` más el nombre entero.
- **Curva de maduración:** la conversión de entrada a ingreso de una cohorte tarda semanas en
  estabilizarse. Compara cohortes con la misma edad.

## Pagos

- **Las búsquedas del procesador** pueden no mezclar AND y OR y dar cifras erróneas con negaciones;
  paginan. Comprueba la última página.
- **Cliente, no fila:** intentos repetidos de la misma persona inflan el abandono. Mide por persona.
- **Antes de culpar a un método de pago, leer el tipo de error real.** Quien no paga casi nunca llegó a
  enviar un método: abandona, no le rechazan.
- **Excluir los pagos de prueba internos** con una regla escrita.
- **Solo agregados** fuera de la sesión. Respuestas largas, a fichero y procesadas con un script.
- **Si el conector de pagos se cae**, la guardia va solo con Meta ese día y se lee después desde la
  última marca de tiempo.

## API y herramientas

- Ver la skill `estructura-cuenta` para los errores al crear y editar.
- **Leer antes de reintentar** cualquier escritura con *timeout*.
- **Las escrituras en ráfaga** pueden bloquear al usuario de la conexión.
- **En la nube** puede no haber acceso a la biblioteca de anuncios ni a las webs de competidores: usar
  búsqueda web acotada sobre la foto guardada en `contexto/negocio.md`.
- **Biblioteca de anuncios:** se lee sin sesión; hay que esperar unos segundos tras cargar. Ordena por
  impresiones y dice desde cuándo corre cada anuncio. El identificador de la biblioteca no es el ID del
  anuncio. Los inactivos solo aparecen si se sirvieron en la Unión Europea.
- **Carpetas compartidas:** para listar su contenido, tienen que estar compartidas por nombre con la
  cuenta del conector; «cualquier persona con el enlace» no basta para listar (sí para descargar).
- **Enlaces de descarga directa** para vídeos grandes; comprobar que devuelven un vídeo y no una página.
- **Vídeos:** H.264 de 8 bits; los exportados desde móvil suelen venir en HEVC.
- **La rutina programada** se edita en su configuración, no en el repositorio: mantener los dos iguales.

## Equipo de contenido

- **Un solo número de resultado** en el tracker: el de los pagos. El del píxel, aparte.
- **«Cerrado sin leer», nunca «No funcionó»**, cuando la pieza no tuvo entrega.
- **Mensajes sin jerga** y sin peticiones que el equipo no pueda cumplir en la semana.
- **No pedir más de lo que la cuenta puede leer.**
- **Las entradas de una creadora pueden pagar muy por debajo de la media:** medir por clientes.
- **Precio en la imagen, por país y moneda.**

## Propias de {{CLIENTE}}

- [{{TITULO}}]({{FICHERO}}.md) — {{RESUMEN}}
