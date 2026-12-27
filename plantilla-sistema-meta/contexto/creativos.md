# Creativos

## Fuente de verdad: el tracker

Una hoja de cálculo compartida con {{EQUIPO_CONTENIDO}}: {{TRACKER_URL}}. Una fila por pieza. El
número de fila es el identificador de la pieza en toda la operación (nombre del anuncio, diario,
mensajes).

**Se actualiza todos los días** con el rendimiento real, para que quien crea sepa qué funciona.

### Esquema

| Col. | Campo | Quién lo rellena |
|---|---|---|
| A | Fecha de entrega | Contenido |
| B | Línea o idioma | Contenido |
| C | Formato (vídeo, imagen, carrusel, colaboración) | Contenido |
| D | Tipo (ver «Mix») | Contenido |
| E | Ángulo | Contenido |
| F | Gancho (primera frase o titular) | Contenido |
| G | Texto del anuncio | Contenido |
| H | Enlace al fichero final | Contenido |
| I | Peso (MB) | Automático |
| J | Quién lo hizo | Contenido |
| K | Notas de producción | Contenido |
| L | Estado (ver abajo) | Agente |
| M | Fecha de publicación, campaña y nombre del anuncio | Agente |
| N | **Entradas pagadas con su utm** (un solo número, de {{FUENTE_PAGOS}}) | Agente |
| O | Coste por entrada = P ÷ N | Agente |
| P | Gastado (acumulado de vida del concepto) | Agente |
| Q | Thumbstop (solo vídeo) | Agente |
| R | Veredicto | Agente |
| S | Notas con fecha (`DD/MM: …`, se añade sin borrar lo anterior) | Agente |
| T | Conversiones según el píxel (uso interno, nunca mezclado en N) | Agente |

Reglas del tracker:

- **Un creativo está «listo»** cuando su fila tiene fecha, texto y un enlace que el conector puede
  abrir. Entra ese mismo día en el test de su línea si hay hueco; si no, a la cola con fecha.
- **Fichero:** vídeo vertical 9:16 en H.264 de 8 bits, por debajo de 100 MB, con subtítulos
  incrustados; imagen 4:5 por debajo de 10 MB. Compartido como «cualquier persona con el enlace».
  Lo que venga en otro códec se convierte con `scripts/convertir_video_meta.sh`.
- **Nombre del anuncio:** `{concepto} (fila N) - {formato} - {mercado}`.
- **Estados:** Sin publicar · En cola · En test · En núcleo · Banquillo · Cerrado sin leer ·
  Perdedor · Ganador.
- **Veredictos, literales:** «Ganador (N a X)», «Perdedor (3 × CPA / 0)», «Sin entrega → banquillo»,
  «No concluyente», «Cerrado sin leer».
- Se anota lo que cambia una decisión (entra, sale, lectura, compra), no el gasto de cada día.
- Antes de pedir una pieza nueva, mira la cola: puede haber una sin publicar que ya lo cubre.

## Mix objetivo

Depender de dos o tres piezas del mismo formato es el riesgo principal: cuando fatigan, el coste se
dispara. El mix se fija por trimestre y se mide por gasto.

| Tipo | Objetivo | Real |
|---|---|---|
| Persona a cámara, problema → solución | {{MIX_1}} | |
| Testimonio de cliente | {{MIX_2}} | |
| Colaboración con creadora | {{MIX_3}} | |
| Demostración del producto | {{MIX_4}} | |
| Cartel o imagen con oferta | {{MIX_5}} | |
| Experimental | {{MIX_6}} | |

## Ángulos

| Ángulo | Qué dice | Piezas que lo han probado | Resultado |
|---|---|---|---|
| {{ANGULO}} | | | |

Qué se ha aprendido en esta cuenta (con el dato): {{APRENDIZAJES_CREATIVOS}}.

Preguntas que conviene contestar pronto con datos propios:

- ¿Vende el gancho o la historia? (thumbstop alto sin conversiones = solo gancho).
- ¿Vídeo o imagen, por línea?
- ¿El creativo que trae entradas baratas trae también clientes que pagan?
- ¿Funciona mejor desde la página propia o como anuncio de colaboración desde la cuenta de la
  creadora?
- ¿El idioma del anuncio es un ángulo en esta audiencia?

## Pipeline

```
idea → brief → producción → fila en el tracker (listo) → cola → test de conversión
     → ganador (se queda en el test o pasa al núcleo) / perdedor / banquillo → cerrado
```

- **Ritmo de pedido:** lo que la cuenta puede leer. Con un ad set de test por línea y lecturas a
  7 días, son 3–4 piezas por línea y semana. Pedir más solo alarga la cola.
- **Cada lunes** sale un mensaje para {{EQUIPO_CONTENIDO}}: cómo fue la semana, qué piezas
  funcionaron y cuáles no (una cifra por pieza), qué hay en test y qué hace falta con fechas. Sin
  jerga de medición.
- **Cada mes**, el informe de creativos (`plantillas/informe-creativos-mensual.md`).
- **Versiona por mercado:** moneda, precio en la imagen, referencias, idioma.
- **Cuando un ángulo gana**, primero variaciones (otra primera frase, otro formato, otra duración).
- Los ganchos nuevos sobre un vídeo que ya ganó suelen fallar: lo que funciona es persona, tema y
  montaje a la vez.

## Cuándo es ganador

Ver «Tests de creativos» en `reglas-optimizacion.md`. En resumen: ≥ 5 entradas pagadas con su utm a
un coste ≤ el del núcleo a los 7 días (anticipado), ≥ 15 a los 14 días (confirmado). El dato que
cuenta es el de {{FUENTE_PAGOS}}, no el del píxel.

## Colaboraciones con creadoras

- El anuncio de colaboración (desde la cuenta de la creadora, con la marca como socia) se crea sobre
  la publicación existente. Hace falta su permiso en la plataforma y saber hasta cuándo dura.
- Acordar antes: fichero original, uso en anuncios, plazo, y si el pago es fijo, variable por
  cliente o las dos cosas.
- Medir por clientes que pagan, no por vistas ni por entradas: las entradas de una creadora pueden
  convertir a ingreso muy por debajo de la media.
- Si la publicación lleva un código o una fecha, comprueba que sigue vigente.

## Bonus para quien crea (opcional)

Solo si el cliente quiere ligar parte del pago del equipo de contenido al resultado.

- **Una sola métrica**, la misma del tracker: entradas pagadas con el utm de la pieza (o clientes
  que pagan, si hay volumen).
- **Ventana fija por pieza** (por ejemplo, sus primeros 14 días con entrega) y **umbral escrito**
  (por ejemplo, ≥ N entradas a ≤ el coste del núcleo). Importe por pieza ganadora: {{BONUS_PIEZA}}.
- **Cierre a mes vencido**, con los valores congelados en una pestaña aparte y firmado por
  {{RESPONSABLE}}. Un cierre aprobado no se reabre.
- La regla se aplica tal cual, también cuando la pieza se queda a un paso del umbral.
- Si el bonus paga cero dos meses seguidos, se revisa el umbral, no se improvisa una excepción.
- El agente calcula y propone; decide y comunica {{RESPONSABLE}}.

## Inventario y ficheros

| Carpeta | Qué hay |
|---|---|
| {{CARPETA_MATERIAL}} | Originales del equipo |
| {{CARPETA_LISTO}} | Ficheros ya convertidos y listos para Meta |

## Enlaces en la biblioteca de anuncios

El identificador de la biblioteca no es el ID del anuncio. Para localizar un anuncio propio, compara
el texto y la duración con el tracker. Los inactivos solo aparecen si se sirvieron en la Unión
Europea.
