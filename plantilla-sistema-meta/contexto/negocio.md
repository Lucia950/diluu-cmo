# {{CLIENTE}} — Modelo de negocio y unit economics

> Rellena con datos leídos, con su fuente y su fecha. Lo que no se haya medido se deja como
> «sin dato» y se apunta en «Preguntas abiertas». Nunca una cifra de memoria.

## Qué se vende

- **Producto:** {{PRODUCTO}}.
- **Quién compra y para quién:** {{COMPRADOR}}.
- **Cómo se cobra:** {{MODELO_COBRO}} (suscripción mensual, cuota, pago único, plazos).
- **Precios públicos:** {{PRECIOS}} (fuente y fecha).
- **Líneas o mercados que se gestionan por separado:** {{LINEAS}}. Un creativo de una línea no sirve
  para otra: comprobarlo siempre antes de mover nada.

## Embudo

```
anuncio → landing → {{EVENTO_ENTRADA}} → [{{PASO_INTERMEDIO}}] → {{EVENTO_INGRESO}} → renovaciones
```

| Paso | Qué es | Dónde se mide | Lo ve el píxel |
|---|---|---|---|
| Visita | Carga de la landing | Meta (`landing_page_views`), analítica web | Sí |
| Inicio de pago o formulario | {{PASO_CHECKOUT}} | Píxel y {{FUENTE_PAGOS}} (intentos) | Sí |
| **{{EVENTO_ENTRADA}}** | {{DESCRIPCION_ENTRADA}} (precio: {{PRECIO_ENTRADA}}) | **{{FUENTE_PAGOS}}** | Sí |
| {{PASO_INTERMEDIO}} | Asistencia, llamada, uso, segundo pedido… | {{FUENTE_OPERATIVA}} | No |
| **{{EVENTO_INGRESO}}** | {{DESCRIPCION_INGRESO}} | **{{FUENTE_PAGOS}}** | {{PIXEL_VE_INGRESO}} |
| Renovación | Cobros siguientes | {{FUENTE_PAGOS}} | No |

Quién interviene entre la entrada y el ingreso (ventas, soporte, automatizaciones) y en qué plazo:
{{PROCESO_COMERCIAL}}.

## Fuente de verdad

| Qué | Fuente | Cómo se identifica |
|---|---|---|
| Conversiones de entrada pagadas | {{FUENTE_PAGOS}} | {{FILTRO_ENTRADA}} (p. ej. un metadato del pago) |
| Clientes nuevos | {{FUENTE_PAGOS}} | {{FILTRO_INGRESO}} (p. ej. primera suscripción completada del cliente) |
| De qué anuncio viene | Metadatos del pago | `utm_id` = ID de campaña, `utm_term` o `utm_content` = anuncio |
| Gasto | Meta y los demás canales de pago | Por campaña y día, en {{ZONA_HORARIA}} |

- **Cliente = el identificador de cliente del sistema de pagos**, no la fila. Una misma persona
  puede tener varios intentos, varias entradas y varios productos.
- Los pagos de prueba internos se excluyen con una regla escrita: {{REGLA_PAGOS_INTERNOS}}.
- Si la cifra de finanzas y la tuya difieren, vale la de finanzas y se anota la diferencia.

## Unit economics

| Métrica | Valor | Fecha y fuente |
|---|---|---|
| Ingreso medio mensual por cliente | {{ARPU}} | |
| Margen de contribución (tras el coste de servir) | {{MARGEN}} | |
| Contribución mensual por cliente | {{CONTRIBUCION_MES}} | |
| Meses pagados en el primer año (cohortes con 12 meses cumplidos) | {{MESES_12}} | |
| **LTV12 de contribución** = contribución mensual × meses pagados | **{{LTV12}}** | |
| Coste de ventas por cliente nuevo | {{COSTE_VENTAS}} | |
| LTV:CAC mínimo | {{RATIO_MIN}} | |
| **CAC de medios máximo** = LTV12 ÷ ratio − coste de ventas | **{{CAC_MAX}}** | |
| Bajas mensuales (clientes) | {{CHURN}} | |
| Entrada → ingreso a 14 y 30 días | {{CONV_14}} / {{CONV_30}} | |

Avisos al calcular el LTV:

- Usa **meses facturados**, no meses de calendario: las pausas no se cobran.
- Usa cohortes que ya han cumplido 12 meses. Para saber si mejora, mira la supervivencia a 1, 3 y 6
  meses de las cohortes nuevas frente a la base.
- El LTV de vida completa queda como referencia; las decisiones de gasto se toman con LTV12.

## Las dos métricas de coste — no confundirlas

| | Qué mide | Fuente | Para qué sirve |
|---|---|---|---|
| **Coste por conversión de entrada** | Gasto ÷ {{EVENTO_ENTRADA}} pagadas | {{FUENTE_PAGOS}} (y Meta «con la misma vara» para comparar entidades) | Repartir el dinero **dentro** de la cuenta |
| **CAC de medios** | Gasto ÷ clientes nuevos vivos al cierre del mes | {{FUENTE_PAGOS}} | Decidir **cuánto** gasta la cuenta |
| Coste por cliente atribuido a una campaña | Gasto de la campaña ÷ clientes que llegaron por su utm | Cruce pagos ↔ anuncios | Comprobar que el reparto es bueno |

El CAC siempre es mayor que el coste por conversión de entrada: solo una parte de las entradas
acaba pagando. Y **la entrada barata no garantiza el cliente barato**: mide la conversión de
entrada a ingreso por campaña, por línea y frente a lo que llega sin anuncio.

Tres cifras por ventana cuando informes del coste de la cuenta:

1. **Por caja:** gasto de Meta ÷ entradas pagadas que no vienen de otro canal de pago. Halaga a
   Meta, porque incluye lo que habría llegado solo.
2. **Meta a clic:** lo que Meta puede demostrar por clic, sin ingresos mezclados.
3. **Por utm:** entradas pagadas con el utm de la campaña.

El coste real está entre la primera y la segunda. La tendencia entre meses se lee en la primera.

## Por qué el píxel engaña aquí

- El valor que envía el píxel es {{VALOR_PIXEL}}, no el ingreso de vida: el ROAS sale ridículo.
- {{TRAMPAS_PROPIAS}} (p. ej. el mismo evento se dispara en la entrada y en el ingreso; un ad set
  cuenta conversiones por visualización y los demás no).

## Estacionalidad y calendario

| Periodo | Qué pasa | Qué se hace con el gasto |
|---|---|---|
| {{PERIODO}} | {{EFECTO}} | {{ACCION}} |

Semanas que no deciden (promociones, festivos, cierres): {{SEMANAS_QUE_NO_DECIDEN}}.

## Ofertas vigentes y pasadas

| Oferta | Fechas | Público | Resultado medido |
|---|---|---|---|
| {{OFERTA}} | | | |

## Competidores en Meta

Foto de la biblioteca de anuncios (fecha): quién anuncia, qué mantiene activo semanas, formatos,
ofertas, ganchos y a dónde manda el clic. Se actualiza el día de competidores de la rutina.

| Competidor | Búsqueda en la biblioteca | Qué mantiene | Qué podemos probar |
|---|---|---|---|
| {{COMPETIDOR}} | | | |

## Preguntas abiertas

- {{PREGUNTA}} — cómo se resuelve y quién.
