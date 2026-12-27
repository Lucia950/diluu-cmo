---
name: estructura-cuenta
description: Reglas de estructura y errores conocidos de la API antes de crear o modificar campañas, ad sets o anuncios en la cuenta de Meta del cliente. Úsalo SIEMPRE antes de cualquier escritura en la cuenta y antes de proponer cómo montar un test de creativos, un test de landing o un escalado. Cubre cuántos ad sets, cuánto presupuesto mínimo, cómo evitar la autocompetencia y los errores de la API que ya han costado tiempo.
---

# Antes de tocar la estructura de la cuenta

## La regla principal

**Un ad set con varios anuncios. Nunca un ad set por creativo.**

Un ad set por creativo falla por tres motivos a la vez:

1. **Ninguno puede aprender.** Con un presupuesto diario muy por debajo del coste de una conversión, cada ad set
   hace una conversión cada varios días. Meta necesita del orden de 50 a la semana por ad set para optimizar.
2. **Compiten entre sí.** Todos apuntan al mismo público: pujan unos contra otros y encarecen la subasta.
3. **No se puede leer.** Ninguno llega al volumen mínimo.

Lo correcto: un ad set, varios anuncios, y que Meta reparta impresiones.

**Copiar la estructura que ya existe no es justificación.** Si está mal, replicarla multiplica el error.

## Lista de comprobación antes de crear cualquier cosa

- [ ] **¿Cuántos ad sets?** El mínimo que separe cosas realmente distintas (mercado, función, público).
      Creativos distintos no son ad sets distintos: son anuncios.
- [ ] **¿Presupuesto suficiente?** Cada ad set necesita ≥ 3 × `{{CPA_OBJ}}` para concluir algo. Si el total no
      llega para todos, prueba menos cosas mejor.
- [ ] **¿Solape?** ¿Algo nuevo apunta al mismo público que algo que ya corre? Consolidar o segmentar de verdad.
- [ ] **¿Nombre estable?** `{MERCADO} — {FUNCIÓN} — {VARIABLE}`, sin fecha de creación.
- [ ] **¿Cambia el gasto diario?** Calcula el total antes y después y dilo al pedir la aprobación.
- [ ] **¿Está la cuenta en un tramo que permite subir?** Si no, lo nuevo se paga con lo que deja otra cosa.
- [ ] **¿Se puede leer el resultado?** Una variable por test, con fecha de lectura y umbral escritos.
- [ ] **¿Lleva `utm_id`?** Todo anuncio nuevo, con la plantilla de `contexto/cuenta.md`.
- [ ] **¿Clientes excluidos y placements manuales?**
- [ ] **¿Estamos en ventana?** Presupuestos, geografía, evento y ad sets nuevos, solo en {{VENTANAS_CAMBIO}}.
      Los anuncios nuevos en un ad set de test que ya corre entran el día que están.

## Reglas de oficio

- Ninguna subida de presupuesto de más del 20–30 % de golpe, y una por campaña y semana.
- Editar un ad set (segmentación, edad, geografía, placements, puja, evento) puede reiniciar el aprendizaje:
  dilo y ponlo en la balanza.
- Antes de subir presupuesto, comprueba que está limitado por presupuesto. Si gasta por debajo del tope, más
  presupuesto no hace nada.
- Con público automático, Meta solo respeta ubicación y edad mínima: un recorte demográfico puede no aplicarse.
- Antes de reutilizar un ad set en pausa, comprueba que no quedan anuncios activos dentro: al reactivarlo
  saldrían solos.
- Mover un anuncio de ad set no existe: se recrea en el destino y se pausa el original.

## Errores conocidos al escribir por API

Cada uno costó al menos un intento fallido. Los nombres de parámetros son los del conector de Supermetrics; con
el MCP oficial de Meta los conceptos son los mismos. **Anota aquí los que aparezcan en esta cuenta, con fecha.**

| Síntoma | Causa | Solución |
|---|---|---|
| «Multiple pages available» | El ID de página va en el **ad set**, no en el anuncio | Pasarlo en los ajustes del ad set. También puede hacer falta al pausar o activar |
| «Add at least one location» | Los ad sets nuevos **no heredan** la segmentación de la campaña | Pasar la segmentación completa al crear |
| El ad set nuevo sale con placements automáticos | No se pasaron plataformas y posiciones | Pasarlas explícitamente |
| Un ad set de creatividad dinámica no admite más anuncios | Solo permite un anuncio activo | Los creativos van como recursos dentro de ese anuncio, o se usa otro ad set |
| «The video is still being processed» | Meta tarda minutos en procesar el vídeo | **No reintentes con la URL**: cada intento sube el vídeo otra vez. Busca el ID del recurso ya subido y reintenta con él |
| «Video failed to process» | Dos causas: fichero en HEVC o 10 bits, o enlace no público (Meta descarga una página de inicio de sesión) | Convertir a H.264 de 8 bits; compartir como «cualquier persona con el enlace». Si falla dos veces desde fuentes distintas, el fichero está mal: pedir otra exportación |
| La respuesta dice que se aplicó pero no cambió nada | El error real viene en las notas de la respuesta | Leer siempre notas y fallos, no solo el estado |
| *Timeout* al crear un anuncio con un vídeo grande | El cliente corta, pero Meta suele completar la llamada | **Leer la campaña antes de reintentar.** Si se reintenta a ciegas se duplican anuncios y vídeos. Por encima de ~65 MB, de uno en uno |
| No se puede cambiar el evento de optimización de un ad set publicado | Meta exige un ad set nuevo | Ad set nuevo con el evento al crearlo, anuncios recreados dentro y el viejo en pausa. Reinicio completo: en ventana |
| El presupuesto a nivel de campaña se rechaza y la llamada entera falla | La campaña lleva el presupuesto en los ad sets | Mirar el nivel de presupuesto de la campaña antes de tocarlo |
| Un ad set creado con una conversión personalizada nace con atribución a 1 día clic | Valor por defecto distinto según el tipo de evento | Mandar la atribución a 7 días clic de forma explícita y comprobarla al día siguiente |
| Rechazo al segmentar un país que exige anunciante verificado | Hace falta la identidad verificada del portfolio (no el ID de la página) como beneficiario y pagador | Usar el ID de la entidad verificada; si no se conoce, crear o duplicar el ad set en el gestor de anuncios y leerlo después |
| Ad sets antiguos que incluyen ese país no gastan en él | Se crearon antes de la exigencia | Mirar los avisos del ad set y el gasto por país antes de leer una geografía |
| Las exclusiones de público enviadas en una actualización se suman a las que había | No sustituyen | Para quitar una, vaciar y volver a enviar la lista, o hacerlo en el gestor |
| El gasto mínimo de un ad set dentro de una campaña con presupuesto de campaña no se cumple o se guarda en otra unidad | Unidades distintas entre herramienta y Meta | Comprobar al día siguiente el gasto real |
| Reutilizar una imagen o un vídeo por su ID falla en un ad set recién creado | El recurso no está disponible para ese ad set todavía | En un ad set nuevo, vídeo por ID a nivel del creativo e imagen por URL; reutilizar por ID solo en ad sets que ya existen |
| Un anuncio rechazado tumba los demás de la llamada | Depende del tipo de error | Leer el resultado por anuncio y reintentar los buenos de uno en uno |
| Los utm dinámicos no se resuelven en un anuncio hecho sobre una publicación existente | La plantilla dinámica no aplica | Escribir los utm fijos |
| Los públicos de visitantes de la web no se pueden crear por API | Limitación | Crearlos en el gestor |
| Al duplicar un ad set en el gestor pasa a placements automáticos y la atribución sale vacía | Comportamiento del editor | Publicar el duplicado apagado, fijar placements y atribución, y solo entonces activar |
| La conexión se cae tras varias escrituras seguidas | Control de seguridad sobre el usuario que conecta | Agrupar escrituras; si pasa, esa persona entra en Facebook y renueva la conexión |

## Errores conocidos al leer

- **Gestor de eventos:** el rango por defecto excluye hoy. Pon «hoy» antes de concluir nada sobre eventos
  recientes.
- **Dominios nuevos:** hay que añadirlos a la lista de dominios permitidos del conjunto de datos. Verificar el
  dominio en el portfolio no es lo mismo.
- **El estado en una consulta de datos va con retraso** de minutos; el filtro «activo» incluye lo que estuvo
  activo en el rango. El estado real se lee en el recurso.
- **Tras pausar, un anuncio puede salir «en revisión»**: no afecta.
- **Lotes grandes:** la respuesta puede ser muy larga. Lee el estado de escritura, las notas y los fallos antes
  de darla por buena.
- **Para saber si un anuncio nuevo existe**, lee el ad set con el nivel de detalle completo: con el detalle de
  ad set los anuncios pueden salir vacíos.

## Crear anuncios de vídeo — receta

1. Fichero H.264 de 8 bits, por debajo de 100 MB (imagen por debajo de 10 MB), compartido como «cualquier
   persona con el enlace». Compruébalo en el diálogo de compartir, no lo supongas.
2. Enlace de descarga directa del fichero, no el de la vista previa.
3. ID de página en los ajustes del ad set.
4. Los anuncios pueden nacer en pausa: actívalos después y mira el estado del anuncio en la respuesta.
5. El vídeo procesa en unos minutos. Señal de que ha procesado: la miniatura del creativo pasa de la foto de la
   página a un fotograma del vídeo. Hasta entonces, no lo actives.
6. Texto principal = columna «Texto del anuncio» del tracker; titular corto; plantilla de utm con `utm_id`.

## Al terminar

Deja constancia en `datos/snapshot-AAAA-MM-DD.md`: qué se tocó, con qué IDs, qué impacto en gasto y qué hay que
vigilar (con fecha y criterio). Si algo quedó a medias, escribe por qué.

Y deja actualizados `contexto/` y el tracker en el mismo turno, sin preguntar: si un cambio altera la
estructura, una regla o el estado de un creativo, se refleja.
