# Sistema de captación en Meta con la verdad en el pago — plantilla

Plantilla para instalar en la cuenta de un cliente un «media buyer» operado por Claude: un agente que
lee cada día la cuenta de Meta y los pagos reales, lleva un diario, frena lo que no vende, propone
cambios con criterio y fecha, y dirige al equipo de contenido del cliente con datos. Una persona
aprueba cada cambio en la cuenta.

Todo lo que va entre llaves dobles (`{{ASI}}`) se calibra por cliente en la instalación. La lista
completa de huecos está al final de este fichero.

## Para qué negocio sirve

Sirve cuando **la conversión que ve el píxel no es el ingreso**:

- prueba (gratis o de pago) → suscripción;
- registro o lead → venta cerrada por un equipo comercial;
- primer pedido con descuento → recurrencia;
- solicitud → matrícula.

En esos negocios el ROAS del píxel no dice nada y el coste por conversión del píxel ordena mal las
campañas: la campaña con la entrada más barata puede ser la que menos clientes de pago trae. El
sistema decide con el dato de quién paga de verdad (procesador de pagos o CRM) y usa el píxel solo
para comparar entidades «con la misma vara».

No está pensado para un e-commerce donde la compra del píxel es el ingreso y el catálogo es el
creativo.

Requisitos mínimos del cliente:

1. Gasto en Meta suficiente para leer algo: al menos 15 conversiones de entrada por semana.
2. Un sistema de pagos o CRM que se pueda leer (Stripe u otro) y que guarde de qué anuncio viene cada
   cliente (utm). Si no lo guarda, la primera tarea de la instalación es que lo guarde.
3. Alguien que cree contenido (equipo propio, profesionales en cámara, clientes, creadoras). El
   sistema dice qué hacer y qué funcionó; no produce los vídeos.
4. Una persona del cliente (o el operador) que apruebe los cambios y conteste en el día.

## Qué hay en la carpeta

| Ruta | Qué es |
|---|---|
| `CLAUDE.md` | Rol, mandato y reglas del agente. Se carga en cada sesión. |
| `contexto/negocio.md` | Modelo, embudo, unit economics, definiciones de CAC y LTV, fuente de verdad. |
| `contexto/cuenta.md` | IDs, estructura, nombres, utm, cómo consultar, trampas de medición. |
| `contexto/reglas-optimizacion.md` | Regla de gasto y umbrales: frenos, lecturas, ventanas, tests. |
| `contexto/creativos.md` | Tracker, ángulos, cola, cuándo un creativo gana, bonus opcional. |
| `rutina/prompt-rutina-diaria.md` | El encargo de la rutina programada de cada día. |
| `rutina/cadencias.md` | Lo que pasa cada semana, cada mes y cada trimestre. |
| `plantillas/` | Diario, auditoría, revisión de método, brief, informe de creativos, ficha de experimento, backlog y el diagnóstico inicial. |
| `onboarding/` | Cuestionario del cliente y accesos. |
| `.claude/skills/` | `estructura-cuenta` (antes de escribir en la cuenta), `lectura-entrega` (antes de leer un test), `cierre-sesion`. |
| `scripts/` | Cruce pagos ↔ anuncios, conversión de Stripe a CSV y conversión de vídeo. |
| `memoria/MEMORY.md` | Lecciones generales (API, atribución, método). Se amplía con las del cliente. |
| `datos/`, `informes/` | Salidas: snapshots de cada cambio, diarios, auditorías. |

## Cómo se instala para un cliente

### Semana 0 — accesos y cuestionario (2–3 días)

1. Copia esta carpeta a un repositorio privado nuevo, uno por cliente. Nada de un cliente vive en el
   repositorio de otro.
2. Envía `onboarding/cuestionario-cliente.md` y pide los accesos de `onboarding/accesos.md`,
   **solo lectura** al principio.
3. Conecta las fuentes en Claude: cuenta de Meta (MCP oficial de Meta o Supermetrics), pagos (Stripe
   o exportación del CRM), hoja del tracker de creativos y carpeta de material.
4. Comprueba que lees: una consulta de gasto por campaña de los últimos 7 días y una de pagos del
   mismo periodo. Si los pagos no llevan utm, apúntalo como primera tarea de medición.

### Semanas 1–2 — diagnóstico (entregable de pago)

5. Rellena `contexto/negocio.md` y `contexto/cuenta.md` con lo que dicen los datos, no con lo que
   dice el cliente. Lo que no puedas medir, déjalo como hueco con «sin dato».
6. Ejecuta `scripts/cruce_pagos_anuncios.py` sobre 60–90 días (con Stripe, antes
   `scripts/stripe_a_csv.py`; con otro sistema, una exportación con las columnas que pide la cabecera).
7. Entrega `plantillas/diagnostico-pixel-vs-pagos.md` relleno: coste real por cliente que paga
   frente a lo que dice el píxel, por campaña y por creativo, las trampas de medición encontradas y
   las cinco decisiones que salen.

### Semanas 3–4 — calibración

8. Con el cliente, fija los números de `CLAUDE.md` y `contexto/reglas-optimizacion.md`: `{{LTV12}}`,
   `{{COSTE_VENTAS}}`, `{{RATIO_MIN}}`, de ahí `{{CAC_MAX}}` y `{{CAC_SUBIR}}`; y `{{CPA_OBJ}}`, de
   ahí frenos y presupuestos mínimos. Escribe la fecha y quién lo aprobó.
9. Monta el tracker de creativos (esquema en `contexto/creativos.md`) y vuelca el inventario.
   Copia `plantillas/backlog-propuestas.md` a `informes/backlog-propuestas.md`: es el fichero vivo que
   lee la rutina cada día.
10. Ordena la cuenta lo imprescindible, con aprobación: un núcleo y un test de conversión por línea,
    nombres estables, utm con el ID de campaña en todos los anuncios, clientes excluidos.
11. Pide escritura en la cuenta solo cuando el cliente haya aprobado el primer cambio.

### Semana 5 — primera semana de operación

12. Programa la rutina diaria con `rutina/prompt-rutina-diaria.md` (hora: después del cierre del día
    en la zona horaria de la cuenta).
13. Los tres primeros días lee tú el diario entero y corrige el contexto donde el agente se equivoque.
14. El primer lunes: primera decisión de la semana y primer mensaje al equipo de contenido.
15. A los 30 días: primera auditoría mensual y primera revisión de método.

## Quién hace qué

| Cuándo | El agente | La persona (operador o cliente) |
|---|---|---|
| Cada día | Guardia (roturas, frenos, lecturas con fecha), análisis del día, diario, tracker, propuestas (máximo 3). Ejecuta lo ya aprobado y los frenos con criterio escrito. | Lee el diario (5 min). Aprueba o rechaza. Sube el material nuevo al tracker. |
| Lunes | Decisión de la semana con tres números a 7 y 14 días. Mensaje para el equipo de contenido. | Decide. Reenvía el mensaje. |
| Jueves | Segunda ventana de cambios. | Aprueba. |
| Día 1 | Auditoría del mes, tramo de gasto, informe de creativos, aviso de la lista de exclusión. | Sube la lista de clientes a excluir. Decide el nivel de gasto. |
| Primer domingo | Revisión de método: qué cambiaría, qué no, qué no sé. Novedades de Meta. | Decide qué reglas cambian. |
| Cada trimestre | Revisión de cero de todas las reglas. | Recalcula el LTV con finanzas. |

Lo que la persona no delega nunca: aprobar cambios en la cuenta, fijar el LTV y el nivel de gasto,
hablar con el equipo de contenido, dar accesos.

## Lista de comprobación de la instalación

- [ ] Repositorio privado propio del cliente, sin datos de otros.
- [ ] Cuenta de Meta leída con una consulta real. Zona horaria y moneda anotadas.
- [ ] Pagos leídos con una consulta real. Se distingue la conversión de entrada del ingreso.
- [ ] Cada pago de entrada guarda `utm_id` (ID de campaña) y el nombre del anuncio.
- [ ] `contexto/negocio.md`: embudo, precios, LTV y su fecha, coste de ventas, estacionalidad.
- [ ] `contexto/cuenta.md`: IDs, campañas vivas, eventos y qué dispara cada uno, trampas encontradas.
- [ ] `{{CAC_MAX}}`, `{{CAC_SUBIR}}` y `{{CPA_OBJ}}` calculados, fechados y aprobados.
- [ ] Tracker de creativos montado y con el inventario dentro.
- [ ] Un núcleo y un test de conversión por línea; nombres estables; clientes excluidos.
- [ ] Diagnóstico entregado y cinco decisiones contestadas.
- [ ] Rutina diaria programada y probada a mano una vez.
- [ ] El cliente sabe qué se le va a pedir cada día y cada lunes.
- [ ] Escritura en la cuenta concedida solo después del primer cambio aprobado.
- [ ] Búsqueda de `{{` en `CLAUDE.md` y `contexto/`: no queda ningún hueco sin rellenar o sin «sin dato».

## Huecos que se calibran

| Hueco | Qué es |
|---|---|
| `{{CLIENTE}}` | Nombre del negocio. |
| `{{RESPONSABLE}}` | Quién aprueba los cambios. |
| `{{EQUIPO_CONTENIDO}}` | Quién produce los creativos (una o varias personas). |
| `{{IDIOMA_ENTREGABLES}}` | Idioma de diarios, informes y mensajes al cliente. |
| `{{MONEDA}}` | Moneda de la cuenta publicitaria. |
| `{{ZONA_HORARIA}}` | Zona horaria en la que reporta la cuenta. |
| `{{HORA_RUTINA}}` | Hora de la rutina diaria (después del cierre del día de la cuenta). |
| `{{EVENTO_ENTRADA}}` | La conversión que ve el píxel: prueba, registro, lead, primer pedido. |
| `{{EVENTO_INGRESO}}` | El ingreso real: suscripción, matrícula, venta cerrada. |
| `{{FUENTE_PAGOS}}` | De dónde sale la verdad: Stripe, CRM, base de datos. |
| `{{CONECTOR_META}}` | MCP oficial de Meta o Supermetrics. |
| `{{LTV12}}` | Contribución de un cliente en sus primeros 12 meses. |
| `{{COSTE_VENTAS}}` | Coste comercial por cliente nuevo (0 si no hay equipo de ventas). |
| `{{RATIO_MIN}}` | LTV:CAC mínimo aceptado. Por defecto, 3. |
| `{{CAC_MAX}}` | `{{LTV12}} ÷ {{RATIO_MIN}} − {{COSTE_VENTAS}}`. Por encima, se baja gasto. |
| `{{CAC_SUBIR}}` | Por debajo, se puede subir gasto. Por defecto, 0,9 × `{{CAC_MAX}}`. |
| `{{CPA_OBJ}}` | Coste objetivo por conversión de entrada pagada. |
| `{{LINEAS}}` | Líneas de producto o mercados que se gestionan por separado. |
| `{{VENTANAS_CAMBIO}}` | Días de la semana en que se toca la cuenta. Por defecto, lunes y jueves. |
| `{{TRACKER_URL}}` | Hoja del tracker de creativos. |

Los demás huecos (IDs, precios, campos del conector, países que compran, umbral de pago, fechas) se
rellenan dentro de cada fichero de `contexto/` durante el diagnóstico.
