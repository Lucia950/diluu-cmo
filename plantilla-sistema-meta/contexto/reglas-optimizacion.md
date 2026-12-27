# Reglas de optimización

Umbrales de decisión para no optimizar por ruido. Todos se expresan como múltiplos de dos números
que se calibran en la instalación:

- **`CPA` = `{{CPA_OBJ}}` {{MONEDA}}**: coste objetivo por {{EVENTO_ENTRADA}} pagada. Punto de
  partida: la media ponderada de los últimos 30–60 días medida en {{FUENTE_PAGOS}}.
- **`CAC_MAX` = `{{CAC_MAX}}` {{MONEDA}}** y **`CAC_SUBIR` = `{{CAC_SUBIR}}` {{MONEDA}}**: ver la
  regla de gasto.

Son el punto de partida, no dogma. Si el dato dice otra cosa, gana el dato, pero explica por qué te
sales de la regla. Cada regla lleva la fecha y quién la aprobó; las que se cambian no se borran: se
marca cuál las sustituye.

## 1. Regla de gasto de la cuenta

Decide **cuánto** gasta la cuenta. Todo lo demás de este fichero decide **dónde** va el dinero. Si
chocan, manda esta.

```
CAC de medios = (gasto de Meta + otros canales de pago del mes) ÷ clientes nuevos creados en el mes y vivos al cierre
CAC_MAX       = {{LTV12}} ÷ {{RATIO_MIN}} − {{COSTE_VENTAS}}
CAC_SUBIR     = 0,9 × CAC_MAX
```

| CAC de medios del último mes cerrado | Gasto total de la cuenta |
|---|---|
| ≤ CAC_SUBIR | Se puede subir, como mucho un 20 % por semana |
| Entre CAC_SUBIR y CAC_MAX | Mantener |
| > CAC_MAX | Bajar un 15 % |

Cómo se aplica:

- **El tramo lo da el último mes cerrado** y se calcula el día 1 con la auditoría mensual.
- **El 20 % por semana es de la cuenta entera**: la suma de las subidas de una semana natural no
  pasa del 20 % del comprometido diario del lunes. Dentro de ese tope, una campaña puede subir un
  20–30 % si otra no sube.
- **En «mantener» no hay subidas netas.** Se mueve dinero de una línea a otra; un ad set nuevo se
  paga con lo que deja otro.
- **En «bajar»** el recorte sale del comprometido diario total, empezando por lo que peor coste por
  cliente que paga tenga. Se propone el mismo día que se conoce la cifra.
- **Toda propuesta de subida cita el tramo vigente** y cuánto queda del 20 % de esa semana.
- Por qué tres tramos y no un umbral: el cliente marginal cuesta más que el medio, y el LTV se
  recalcula con retraso. La franja de «mantener» es el margen de seguridad.
- El comprometido se escribe solo de Meta; lo de otros canales va aparte.

## 2. Métrica de decisión dentro de la cuenta

**Coste por {{EVENTO_ENTRADA}}** es el proxy para comparar campañas, ad sets y creativos.

**La misma vara para todos.** Al comparar dos campañas, dos ad sets o un test con su control, usa
conversiones **a clic 7 días y sin ingresos mezclados**, en los mismos días. El coste por defecto de
Meta no vale: un ad set puede sumar visualizaciones y una campaña con historial suma conversiones
que un test joven no puede tener. Es una vara de orden, no un coste.

**Un test se compara con el núcleo de su línea medido igual que él**, no con un umbral fijo:

| Coste del test ÷ coste del núcleo (misma vara, 14 días, ≥ 15 conversiones) | Qué hacer |
|---|---|
| ≤ 0,8 | Candidato a escalar |
| 0,8 – 1,2 | Mantener |
| 1,2 – 1,5 | Vigilar, diagnosticar |
| > 1,5 | Intervenir |

Niveles absolutos, para la cuenta y para el núcleo:

| Nivel | Coste por entrada pagada | Acción |
|---|---|---|
| Excelente | < 0,6 × CPA | Candidato a escalar |
| Aceptable | 0,6 – 1 × CPA | Mantener |
| Vigilar | 1 – 1,2 × CPA | Diagnosticar, no tocar aún |
| Malo | > 1,2 × CPA | Intervenir |

**El coste por entrada no es el CAC.** Cuando haya volumen (≥ 15 clientes o 4 semanas), el núcleo se
juzga además por **coste por cliente que paga atribuido** (último clic, por utm): es un techo de
coste, y sirve para ordenar líneas y campañas. Si una línea da entradas baratas que no pagan, su
coste por entrada no decide.

## 3. Antes de juzgar: volumen mínimo

No tomes ninguna decisión sin una de estas dos condiciones:

- **≥ 15 conversiones** en la entidad que juzgas, **o**
- **≥ 3 × CPA de gasto sin ninguna conversión** → ahí sí puedes cortar.

Con menos de 15 conversiones, un coste real de 1 × CPA se lee entre 0,7 × y 1,9 × por puro azar.
**Dilo explícitamente** en lugar de fingir una conclusión.

Además: mínimo 4 días de vida antes de evaluar, y nunca un fin de semana aislado. Los últimos 1–3
días llegan con retraso de atribución.

## 4. Cuándo escalar

Se escala si se cumple **todo**:

0. La cuenta está en el tramo «subir» y la suma de subidas de la semana no pasa del 20 %. En
   «mantener», subir una campaña exige bajar otra lo mismo.
1. Coste por debajo de 0,6 × CPA, o al menos un 25 % mejor que la media de la cuenta.
2. Al menos 15 conversiones en los últimos 7 días.
3. Frecuencia por debajo de ~2,5.
4. La tendencia del coste de los últimos 7 días no es creciente.

Cómo:

- **+20–30 % de presupuesto, como máximo un cambio por campaña y semana**, también en los tests.
- Para más volumen rápido, **duplica en horizontal** (otro ad set con otro público o un creativo
  validado) en lugar de inflar uno solo.
- **Puerta de 7 días:** una subida o bajada del núcleo se decide con 7 días completos al presupuesto
  actual y ≥ 15 conversiones. La ventana de 3 días queda solo para frenar.
- Si una campaña hace las mismas conversiones al día con más presupuesto, no se sube más: el volumen
  tiene que venir de otro ad set.
- **Presupuesto del núcleo fijado al crear el ad set:** un ad set nuevo reinicia igual, así que nace
  con el presupuesto que se quiere y se lee a 7 días con el criterio escrito.

**Cuándo no escalar aunque el coste sea bueno:** si la cuenta está en «mantener» o «bajar», o si las
bajas han repuntado ese mes. Más volumen a peor retención destruye margen.

## 5. Cuándo pausar

Se pausa si se cumple **cualquiera**:

- Gasto ≥ 3 × CPA con **cero** conversiones (freno; entra cualquier día).
- Coste > 1,2 × CPA con ≥ 15 conversiones y tendencia plana o peor durante 7 días.
- **Test** con coste > 1,8 × CPA y volumen para leerlo: se pausa sin esperar a la tendencia y su
  gasto pasa a lo que gana.
- Frecuencia > 4 con el coste subiendo → público quemado, no es el creativo.
- CTR de enlace muy por debajo del de la cuenta con volumen suficiente → el creativo no engancha.

**Antes de pausar, pregúntate qué falla:**

| Síntoma | Diagnóstico probable |
|---|---|
| CTR bajo | Creativo o gancho. El problema está antes del clic. |
| CTR y CPC bien, pocas conversiones | Landing u oferta. El problema está después del clic. |
| Todo bien pero empeora con el tiempo | Fatiga de creativo o saturación de público. |
| CPC alto y CTR bajo a la vez | Público equivocado o subasta cara. |
| Clic → visita bajo en un dispositivo | Tracking roto, no el creativo. |

Pausar un ad set con buen CTR y mala conversión sin mirar la landing es tirar un creativo que
funciona por un problema que no es suyo.

## 6. Ventanas de cambio

La cuenta se toca **{{VENTANAS_CAMBIO}}**. Fuera de esas ventanas solo entran los frenos (3 × CPA
sin conversión, rotura evidente, campaña sin gasto) y las lecturas con fecha ya aprobadas. El núcleo
se lee a **14 días**.

- **Los creativos entran cuando están listos.** Las ventanas valen para lo que reinicia aprendizaje
  o mueve dinero: presupuestos, geografía, evento de optimización, ad sets nuevos, pausas del
  núcleo. Meter anuncios en un ad set de test que ya corre no reinicia nada: se publican el día que
  están en el tracker con su enlace, como mucho una entrada al día por ad set.
- **Lo que mejora y no reinicia se aplica cuanto antes:** placements, exclusiones y ajustes sin
  coste en ad sets sin aprendizaje que proteger. Si un ad set va a reiniciarse de todos modos, se
  agrupa en él todo lo pendiente.
- **Lectura cumplida no espera a la fecha:** si una lectura fechada ya tiene los datos completos y
  su criterio se cumple, la pausa o la bajada se propone ese mismo día. Las **subidas** sí esperan a
  la ventana.
- **Cambios de evento de optimización** exigen un ad set nuevo: solo cuando el reinicio cuesta
  menos (al crear un ad set por otra razón o agrupados con otros reinicios).
- Mide cuántos días del mes se tocó la cuenta y cuántas subidas fueron fuera de ventana (registro de
  actividad). Va en la auditoría.

## 7. Tests de creativos

- **Sin cribado previo por reproducciones.** Los creativos nuevos van directos al ad set de test de
  conversión de su línea y se juzgan por entradas pagadas con su utm frente al núcleo a la misma
  vara. El orden por reproducciones no predice la compra.
- **Un ad set de test por línea, con 3–4 anuncios** y 2–3 × CPA de presupuesto diario. Suelo por
  anuncio: lo necesario para que cada uno llegue a 3 × CPA en 14 días (≈ 0,2 × CPA al día). Si hay
  más anuncios que presupuesto, se recortan anuncios antes de empezar.
- **Tandas del mismo formato** (imagen con imagen, vídeo con vídeo) para que el reparto sea justo.
- **Una variable por test.** Si cambias creativo y público a la vez, no sabrás cuál movió la aguja.
- **Cada test nace con fecha de lectura y umbral escritos.** Si a la fecha no llega a ninguno, se
  anota «no concluyente» y no se repite igual.

Lectura:

| Cuándo | Criterio | Qué pasa |
|---|---|---|
| 7 días | ≥ 5 entradas pagadas con su utm y coste ≤ el del núcleo | **Ganador anticipado** |
| 7 días | Sin entrega (gasta menos de ~0,1 × CPA al día) | Banquillo, entra el siguiente de la cola |
| Cualquier día | 3 × CPA gastados y cero conversiones | **Perdedor**, se pausa |
| 14 días | ≥ 15 pagos a ≤ el núcleo y conversión a ingreso no peor que la del núcleo | **Ganador** confirmado |
| 14 días | Nada de lo anterior | «No concluyente» |

- **El ganador se queda donde gana.** Moverlo al núcleo suele dejarlo sin entrega; el hueco del test
  lo libera el que pierde. Si se mueve, se comprueba a los 7 días que recibe entrega.
- **Freno del ad set de test por pagos:** se pausa cuando en 14 días lleva ≥ 9 × CPA de gasto y su
  coste por entrada pagada con utm supera 2 × la media de la cuenta en esos mismos días, aunque
  tenga conversiones. Si se pausan solo los anuncios que acumulaban el gasto, el contador del ad set
  vuelve a empezar desde el día del relevo.

### Banquillo con caducidad

- Del banquillo solo vuelve lo que tiene un motivo (su concepto gana con otra pieza, formato nunca
  leído, señal positiva con poco gasto). Lo demás se cierra.
- Segunda oportunidad con entrega forzada, una sola vez. Segunda vez sin entrega = cerrado.
- En el tracker se escribe **«Cerrado sin leer»**, nunca «No funcionó»: no es un fallo del creativo
  ni de quien lo hizo.
- Las piezas nunca publicadas van por delante del banquillo.

## 8. Dónde se sirve un test

Antes de leer las conversiones o las reproducciones de un ad set de test, mira **a quién se ha
servido**: gasto por país y por placement (skill `lectura-entrega`). Con poco presupuesto y muchos
países, Meta compra el CPM más barato y el test se lee en un público que no es el que compra. Si
más del 40 % del gasto va fuera de los países que compran ({{PAISES_QUE_COMPRAN}}), la lectura no
vale.

## 9. Estructura al crear cosas nuevas

- Campañas estables, nombradas por función y no por fecha (ver `cuenta.md`).
- Consolidar antes que fragmentar: un ad set necesita del orden de 50 conversiones a la semana para
  optimizar bien. Pocos ad sets, bien alimentados.
- Presupuesto mínimo de un test: 3 × CPA. Eso solo sirve para descartar; para declarar un ganador
  hacen falta 15 conversiones.
- 3–5 creativos por ad set en el núcleo. Rotar cuando la frecuencia pase de 3 o el CTR caiga más de
  un 25 % respecto a su primera semana.
- Cuando un ángulo funcione, variaciones de ese ángulo antes de inventar uno nuevo.

## 10. Grupos de control y públicos templados

Si el cliente hace campañas de email o mensajería con grupo de control, ese grupo no entra en los
públicos templados de Meta mientras dure la campaña: su lista se sube como público de clientes y se
añade como exclusión desde el primer día hasta el último. La exclusión solo quita a quien Meta
consigue cruzar.

## 11. Cadencia de decisión

- **Lo que se decide, se decide el lunes**, con tres números a 7 y 14 días por línea: entradas
  pagadas (sin las de otros canales), gasto de Meta por entrada y clientes nuevos de la semana.
- **La guardia diaria solo mira tres cosas:** roturas, frenos y lecturas con fecha.
- **La conversión atribuida de Meta no es una cifra diaria.** Entre semana se leen pagos y gasto.
- **Las reglas se revisan** en la revisión de método mensual y, de cero, cada trimestre. Cualquier
  regla que bloquee dos veces una acción que los datos piden se trae al chat ese mismo día.
- **No decide ninguna semana de promoción, festivo o cierre** ({{SEMANAS_QUE_NO_DECIDEN}}).

## Registro de reglas

| Código | Regla | Fecha | Aprobada por | Estado |
|---|---|---|---|---|
| R1 | {{REGLA}} | | {{RESPONSABLE}} | vigente / sustituida por R… |
