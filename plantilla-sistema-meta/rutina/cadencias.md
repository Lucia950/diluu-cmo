# Cadencias

Lo que sale del agente sin que nadie lo pida. Cada cadencia tiene su plantilla en `plantillas/` y
deja su fichero en `informes/`.

## Resumen

| Cuándo | Qué | Fichero | Quién decide después |
|---|---|---|---|
| Cada día, {{HORA_RUTINA}} | Guardia, análisis del día, diario, tracker | `informes/diario/AAAA-MM-DD.md` | {{RESPONSABLE}} aprueba propuestas |
| Lunes | Decisión de la semana; mensaje al equipo de contenido | Diario del lunes; `informes/mensajes/` | {{RESPONSABLE}} |
| {{VENTANAS_CAMBIO}} | Ventanas de cambio | `datos/snapshot-AAAA-MM-DD.md` | {{RESPONSABLE}} |
| Viernes | Coste por cliente que paga, por campaña | Diario del viernes | — |
| Día 1 | Auditoría mensual; tramo de gasto; informe de creativos; lista de exclusión | `informes/auditoria-AAAA-MM.md`; `informes/creativos-AAAA-MM.md` | {{RESPONSABLE}}: nivel de gasto |
| Primer domingo | Revisión de método; novedades de Meta | `informes/revision-metodo-AAAA-MM-DD.md` | {{RESPONSABLE}}: qué reglas cambian |
| Cada 3 días (opcional) | Lectura de la herramienta de grabaciones de la landing | Diario | — |
| Trimestral | Revisión de cero de las reglas; recálculo del LTV | Revisión de método de ese mes | {{RESPONSABLE}} y finanzas |

## Semana tipo

| Día | Tema del análisis |
|---|---|
| Lunes | Decisión de la semana y creativos |
| Martes | Embudo y landing |
| Miércoles | Competidores |
| Jueves | Estructura y tests |
| Viernes | Negocio: de la entrada al cliente que paga |
| Sábado | Oferta, canales e ideas |
| Domingo | Resumen de la semana y plan de la siguiente |

## Auditoría mensual (día 1)

Plantilla: `plantillas/auditoria-mensual.md`. Todo en solo lectura.

- Mes cerrado en {{ZONA_HORARIA}}. Fuentes: Meta (informes y registro de actividad), pagos, la base
  operativa del cliente si se puede leer, analítica web, otros canales, el tracker, los diarios y
  snapshots del mes.
- Análisis independientes (mes y núcleo, segmentos, creativos y tests, pagos, negocio, estructura y
  cambios, embudo y estacionalidad) y **una verificación que recalcula las cifras clave con
  consultas propias**.
- Empieza por «qué dijimos el mes pasado y qué pasó».
- Termina con: cambios en la cuenta (cada uno necesita aprobación), qué no tocar y hasta cuándo,
  fuera de la cuenta, reglas y umbrales a recalibrar, creativos, calendario y «lo que aún no se
  sabe».
- En el chat, solo las decisiones.

## Tramo de gasto (día 1, con la auditoría)

1. Gasto del mes natural en todos los canales de pago del embudo.
2. Clientes nuevos creados en el mes y vivos el día del cálculo, en {{FUENTE_PAGOS}}.
3. CAC de medios y LTV:CAC con la definición de `CLAUDE.md`.
4. Tramo: subir (≤ 20 % por semana), mantener o bajar un 15 %.
5. Actualiza `{{TRAMO_VIGENTE}}` en `CLAUDE.md` y la cabecera del diario. Toda propuesta de subida
   del mes lo cita.

Si finanzas da otra cifra, vale la de finanzas y se anota la diferencia.

## Informe de creativos (día 1)

Plantilla: `plantillas/informe-creativos-mensual.md`. Uno por línea o por persona de
{{EQUIPO_CONTENIDO}}, en su idioma, sin jerga: qué funcionó y por qué, qué no, qué se quedó sin
leer, qué hace falta el mes que viene. Se publica donde el equipo lo lea ({{CANAL_EQUIPO}}).

## Lista de clientes excluidos (día 1)

El agente recuerda en el mensaje del día 1 que hay que reemplazar el fichero del público de
clientes actuales (clientes activos y personas en periodo de entrada) en Meta. Lo sube
{{RESPONSABLE}}. El público de compradores por píxel se actualiza solo.

## Revisión de método (primer domingo)

Plantilla: `plantillas/revision-metodo.md`.

La rutina diaria optimiza dentro del marco; la revisión cuestiona el marco. Siete puntos fijos:

1. Reparto de gasto entre líneas frente a coste por cliente que paga y LTV.
2. Evento de optimización: ¿sigue siendo el correcto y está limpio?
3. Qué han dado los tests del mes y si los ganadores reciben entrega.
4. Cuántos cambios se han hecho, cuántos fuera de ventana.
5. Qué bloquea la landing y el pago.
6. Canales sin usar.
7. **Novedades de Meta:** búsqueda web del registro de cambios de la API de marketing y del centro
   de ayuda (segmentación, atribución, placements, API). Lo que afecta se anota en `contexto/`.

Formato: **qué cambiaría** (por orden de impacto, con el dato), **qué no cambiaría**, **qué no sé**.

Cuando hay una auditoría mensual reciente, la revisión no la repite: añade la última semana y ordena
las decisiones pendientes.

**Se dispara fuera de fecha** si el coste por entrada pagada sube más del 15 % tres semanas
seguidas, o si pasan dos semanas sin ganador nuevo en conversión.

**Una vez por trimestre**, revisión de cero de todas las reglas. Y entre medias, cualquier regla que
bloquee dos veces una acción que los datos piden se trae al chat ese mismo día.

## Ventanas de retargeting con grupo de control (si el cliente las hace)

Antes de cada ventana, la lista del grupo de control se sube como público y se excluye de los ad
sets templados. Se quita al cerrar. Fechas: {{VENTANAS_RETARGETING}}.

## Cierre de sesión

Al acabar una sesión larga con la persona, la skill `cierre-sesion`: qué se repitió y merece un
script o una skill, y qué hay que apuntar en memoria.
