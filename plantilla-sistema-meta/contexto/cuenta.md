# Cuenta de Meta — identificadores, estructura y cómo consultar

## IDs

| Recurso | Valor |
|---|---|
| Cuenta publicitaria | `{{CUENTA_META}}` — moneda {{MONEDA}}, zona horaria {{ZONA_HORARIA}} |
| Píxel o conjunto de datos | `{{PIXEL_ID}}` |
| Páginas | `{{PAGINAS}}` (una por línea si las hay) |
| Conversión personalizada de entrada, si existe | `{{CONVERSION_ENTRADA_ID}}` y su regla exacta |
| Entidad verificada del portfolio (si se anuncia en países que la exigen) | `{{ENTIDAD_VERIFICADA_ID}}` |
| Cuentas que se ignoran | {{CUENTAS_IGNORADAS}} |
| Quién es el usuario de la conexión | {{USUARIO_CONEXION}} |

## Cómo consultar

El sistema funciona con cualquiera de los dos conectores. Apunta aquí cuál se usa y los nombres de
campo comprobados; la rutina no vuelve a descubrirlos cada día.

### Opción A — MCP oficial de Meta

- Lee informes y recursos, y escribe (lo que crea nace en pausa).
- Antes de depender de él en una rutina programada, comprueba dos cosas en esta cuenta y anótalas
  aquí: que la sesión sigue autenticada sin una persona delante y cuántas llamadas admite por hora.
- No lances bucles de llamadas: agrupa por campaña y por día en una sola consulta.

### Opción B — Supermetrics

- Lectura: `data_query` (y `get_async_query_results` si no devuelve las filas). Los campos se
  descubren una vez con `field_discovery` y se apuntan abajo.
- Recursos y estado real: `campaign_and_resource_get`. El registro de actividad de la cuenta sale
  con `resource_type: history` (cada cambio con hora, valor anterior y nuevo).
- Escritura: `manage_campaign`, solo con aprobación.
- Si el usuario de la conexión recibe un control de seguridad de Facebook tras varias escrituras
  seguidas, la conexión se cae hasta que esa persona entra en Facebook y la renueva.

### Campos que se usan (rellena con los nombres reales del conector)

| Para | Campos |
|---|---|
| Gasto y entrega por día | fecha, campaña, ad set, anuncio, gasto, impresiones, clics en el enlace, visitas a la landing |
| Conversiones del píxel | inicio de pago, compra o lead, y el evento del ingreso si existe |
| **La misma vara** | conversiones a **clic 7 días** y a **visualización 1 día**, por separado, y su valor |
| Ajuste de atribución de cada ad set | `attribution_setting` |
| Thumbstop | reproducciones al 25 % ÷ impresiones (solo comparable dentro del mismo tipo de campaña) |
| País, placement, dispositivo | país; plataforma y posición; dispositivo de impresión |
| Frecuencia y alcance | no son agregables: pide la agrupación y el rango exactos |

Reglas de lectura:

- **Métricas no agregables** (CTR, CPC, coste por conversión, ROAS, frecuencia, alcance) vienen
  preagregadas: no las sumes ni promedies entre filas.
- **El filtro «anuncio activo»** devuelve anuncios que estuvieron activos en algún momento del rango.
- **El estado** de campañas y ad sets en una consulta de datos va con minutos de retraso.
- **Zona horaria:** la cuenta reporta en {{ZONA_HORARIA}}; los pagos suelen ir en UTC. Al cruzar por
  día, agrupa los pagos en la zona de la cuenta. Ojo con el cambio de hora: la rutina tiene que
  correr después del cierre del día de la cuenta también en horario de invierno.
- **Los nombres de campaña mienten.** Desglosa por país antes de afirmar nada sobre un mercado.

## Pagos

| Qué | Cómo se consulta |
|---|---|
| Entradas pagadas | {{CONSULTA_ENTRADAS}} |
| Intentos no pagados | {{CONSULTA_INTENTOS}} |
| Clientes nuevos (ingreso) | {{CONSULTA_INGRESOS}} |
| Campos de atribución guardados | `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, landing, identificador de clic de otros canales |

- Las búsquedas de un procesador de pagos pueden no mezclar AND y OR, paginar a 100 y devolver
  cifras erróneas con negaciones: comprueba la última página y contrasta el total con un listado.
- El cruce entrada → ingreso se hace por identificador de cliente, con `scripts/cruce_pagos_anuncios.py`.
- Solo agregados fuera de la sesión: ningún nombre, email, teléfono ni identificador de cliente en
  ficheros, diarios o mensajes.

## UTM

Plantilla obligatoria en todo anuncio nuevo:

```
utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{adset.name}}&utm_term={{ad.name}}&utm_id={{campaign.id}}
```

- `utm_id={{campaign.id}}` es lo que permite atribuir un pago a una campaña aunque cambie el nombre.
- La landing tiene que leer los utm y guardarlos en el pago o en el lead. Compruébalo con un pago de
  prueba antes de gastar.
- Nombres de anuncio sin «+», tildes ni emojis, y sin recortar: las copias de un creativo se
  distinguen por el final del nombre.
- En un anuncio hecho sobre una publicación existente (colaboraciones), los utm dinámicos pueden no
  resolverse: escríbelos fijos.

## Estructura objetivo

Por cada línea de `{{LINEAS}}`:

| Campaña | Función | Presupuesto de partida | Lectura |
|---|---|---|---|
| `{LÍNEA} — Prospecting — {evento}` | **Núcleo.** Los creativos que han ganado. | El que se quiere, fijado al crearla | 14 días |
| `{LÍNEA} — TEST Conversión` | **Test.** Un ad set, 3–4 anuncios nuevos. | 2–3 × `{{CPA_OBJ}}` al día | 7 y 14 días |
| `{LÍNEA} — Retargeting — {público}` | Público templado (visitantes, lista). Opcional. | Pequeño | 14 días |

Y además: exclusión de clientes actuales en todo lo frío, placements manuales (feed, stories y reels
de Facebook e Instagram) y un solo evento de optimización por línea.

### Convención de nombres

```
{MERCADO o LÍNEA} — {FUNCIÓN} — {VARIABLE}
```

Sin fecha de creación. La fecha solo en un test con ventana cerrada, y al final
(`{LÍNEA} — TEST Landing — mes-año`). Anuncios: `{concepto} (fila N) - {formato} - {mercado}`, donde
N es la fila del tracker.

### Foto actual

| Campaña | ID | Presupuesto diario | Evento y atribución | Estado y notas |
|---|---|---|---|---|
| {{CAMPANA}} | | | | |

Comprometido diario total (solo Meta): {{COMPROMETIDO_DIA}}.

## Cómo llegan las conversiones a Meta

| Evento | Cuándo se dispara | Por dónde llega (navegador, servidor o los dos) | Ojo |
|---|---|---|---|
| Visita | | | |
| Inicio de pago | | | |
| {{EVENTO_ENTRADA}} | | | |
| {{EVENTO_INGRESO}} | | | |

Comprobaciones de la instalación:

- [ ] El dominio de la landing está en la lista de dominios permitidos del conjunto de datos.
- [ ] Navegador y servidor deduplican (mismo identificador de evento). Si no, hasta una de cada
      cuatro compras puede estar duplicada.
- [ ] El evento de entrada solo se dispara con cobro o envío confirmado.
- [ ] Clic → visita por dispositivo (Android y iPhone) por encima del 70 %.
- [ ] Se sabe si el evento de entrada y el del ingreso son el mismo evento del píxel.

## Trampas de medición de esta cuenta

Escribe aquí cada trampa con su fecha, cómo se comprobó y qué hacer. Las más frecuentes:

1. **Ventanas de atribución distintas entre ad sets** (clic 7 días, clic 1 día, con o sin
   visualización). Compara siempre a clic 7 días.
2. **El mismo evento cuenta la entrada y el ingreso.** Sepáralos por un segundo evento o por valor.
3. **La conversión personalizada no filtra lo que dice.** Contrasta su recuento con el de los pagos
   la primera semana.
4. **Roturas de la serie:** cada cambio de tracking, de landing o de deduplicación hace que el antes
   y el después no sean comparables. Lleva la lista con fechas. Para la tendencia entre meses mandan
   los pagos.
5. **Tráfico falso de una ubicación** (clics sin visitas en redes de terceros). Placements manuales.

## Landings

| Landing | Línea | URL | Qué guarda en el pago | Notas |
|---|---|---|---|---|
| {{LANDING}} | | | | |

Los cambios de landing se anotan con fecha: son roturas de la serie.

## Otros canales conectados

| Canal | Conector y cuenta | Para qué se lee |
|---|---|---|
| {{CANAL}} | | |
