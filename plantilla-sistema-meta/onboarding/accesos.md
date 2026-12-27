# Accesos

Regla: **solo lectura primero**. La escritura en la cuenta se pide cuando el cliente ha aprobado el primer
cambio, no antes. Nunca se pide escritura en el sistema de pagos.

## Fase 1 — diagnóstico (solo lectura)

| Sistema | Permiso | Para qué | Cómo se concede |
|---|---|---|---|
| Cuenta publicitaria de Meta | Ver rendimiento (analista) | Gasto, entrega, conversiones, registro de actividad | Desde el portfolio empresarial del cliente, a la persona que opera |
| Conjunto de datos del píxel | Ver | Qué eventos llegan, por dónde y con qué calidad | Mismo portfolio |
| Sistema de pagos | Solo lectura (clave restringida o usuario de solo lectura) | Entradas pagadas, clientes nuevos, utm guardados | Clave o conector del cliente; nunca la clave completa |
| CRM o base operativa (si existe) | Exportación o solo lectura | Paso intermedio del embudo, bajas | Exportación periódica sin datos de contacto, si es posible |
| Analítica web | Lector | Embudo de la landing, origen de las visitas | |
| Carpeta de material | Lector | Inventario de creativos | Compartida por nombre con la cuenta que opera |
| Biblioteca de anuncios | Pública | Competidores y anuncios propios | — |

Comprobación: una consulta real de cada fuente antes de dar la fase por cerrada.

## Fase 2 — operación

| Sistema | Permiso | Cuándo |
|---|---|---|
| Cuenta publicitaria de Meta | Gestionar campañas (anunciante) | Tras la primera aprobación de un cambio |
| Página o páginas | Anunciar desde la página | Con lo anterior |
| Tracker de creativos | Editor | Al montarlo |
| Carpeta de material | Lector (los ficheros finales, «cualquier persona con el enlace») | Al montar el tracker |
| Canal del diario y de las aprobaciones | El que use el cliente | Primera semana |
| Repositorio del cliente | Privado, propio, solo para quien opera | Semana 0 |

## Lo que no se pide

- Escritura en pagos, facturación o base de clientes.
- Contraseñas. Todo acceso es nominal y revocable.
- Administración del portfolio empresarial.
- Datos de contacto de clientes: los informes van solo con agregados.

## Riesgos que conviene decir al cliente

- Las escrituras por API en ráfaga pueden provocar un control de seguridad sobre el usuario que conecta: las
  escrituras se agrupan y se espacian.
- Todo lo que el agente crea nace en pausa o entra en un ad set ya aprobado; nada cambia el gasto sin un sí.
- Cada cambio queda en un snapshot fechado y en el registro de actividad de la cuenta.
- Al terminar la relación: se revocan los accesos y el repositorio (reglas, diarios, tracker) se queda con el
  cliente.
