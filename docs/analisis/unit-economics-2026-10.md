# Unit economics · lectura de octubre de 2026 (11 oct)

Pregunta de Lucia: cómo va el LTV mirando Stripe, si el dato del BI (≈ £800 por familia) está bien y
qué pedirle al BI para que descuente ventas, soporte y profesores. Fuentes: método v4.1 (ago 2026,
Stripe), panel CFO (hoja P&L, ene 2025–sep 2026), panel BI de Bajas (foto del 27 sep 2026), base de
producción a 11 oct 2026 (scripts/retencion-familias.sh). No se ha podido recalcular la cohorte en
Stripe: ver "Limitaciones".

## Resumen

- El LTV de **ingresos** por familia está entre £800 y £1.000 según el método; el de **contribución**,
  que es el que se compara con el CAC, es de **£230 a 12 meses y £450–510 proyectado**.
- **LTV:CAC 2,9:1 a 12 meses y 5,7–6,5:1 proyectado**, con CAC completo de £79 (1–10 oct). Payback
  2,5 meses. El 5:1 para escalar solo se cumple en proyectado: Meta sigue en MANTENER.
- La palanca del LTV es el churn de los meses 2 a 6, no más gasto: un punto menos de churn mensual
  sube el LTV un 11 %.
- Corrige la lectura del 11 oct en conversación, que usó £50 por suscripción (cohorte 2025) y daba
  2,2:1 y 4,3:1. Con el ingreso por familia de hoy (£63) salen las cifras de arriba.

## 1. Lo que dice Stripe hoy

| Medida | Valor | Fuente y periodo |
| --- | --- | --- |
| LTV12 por suscripción | £199 de ingresos; £340 proyectado | Método v4.1, cohorte 2025, calculado en ago 2026 |
| ARPU y vida media v4.1 | £50/mes; 4,2 meses facturados en el primer año | v4.1, por suscripción |
| Margen de contribución v4.1 | £24,2 por suscripción y mes | ARPU £50 × 55 % tras profes, menos £3,45 de soporte |
| LTV:CAC v4.1 | 1,5:1 a 12 meses; 2,5:1 proyectado; payback 2,7 meses | CAC completo £65,6 |
| LTV por fórmula, 12 meses | £360 | Panel CFO: ARPU £50,1 × margen bruto 58,9 % ÷ churn 8,2 % (oct 2025–sep 2026) |
| LTV por fórmula, jul–sep 2026 | £334 | ARPU £50,0 y churn 8,8 % |
| LTV por fórmula, jul–sep 2025 | £213 | ARPU £42,6 y churn 11,8 % |
| Ingreso por familia y mes | £62–65 | Stripe 2 oct: MRR £105–110k ÷ 1.688 familias. Confirma los £63,35 del BI (dato de ago) |

Tendencia: el LTV por fórmula sube un 57 % interanual (churn de 11,8 % a 8,8 %, ARPU de £43 a £50)
y baja un 7 % en los últimos tres meses frente a la media de doce, porque agosto y septiembre
tuvieron un churn de 10,0 % y 9,4 %. Septiembre solo da £357 por el ARPU de £57 de la subida de
precio en libras. El 5,1× del panel CFO no es comparable con el guardrail: usa margen bruto y CAC por
alumno, no por familia.

## 2. Lo que Stripe no ve: retención por familia (base de producción)

Stripe mide por suscripción y una familia pasa por varias (enlaces de pago, cambios de grupo,
reenganches): la vida media v4.1 es de 4,2 meses facturados por suscripción, pero por familia es
mucho más larga. Curva de familias por cohorte de primera matrícula; una familia está viva si tiene
alguna matrícula sin fin o con fin posterior a hoy. Incluye pausas y la pausa de Navidad.

| Cohorte | Familias | 1 mes | 2 meses | 3 meses | 6 meses | 9 meses | 12 meses | Vivas el 11 oct |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| may-25 | 119 | 92 % | 84 % | 78 % | 59 % | 54 % | 44 % | 34 % |
| jun-25 | 114 | 90 % | 78 % | 68 % | 54 % | 45 % | 43 % | 32 % |
| jul-25 | 96 | 88 % | 74 % | 67 % | 54 % | 47 % | 39 % | 34 % |
| oct-25 | 155 | 90 % | 87 % | 81 % | 63 % | 46 % | 39 %* | 39 % |
| ene-26 | 160 | 93 % | 79 % | 72 % | 58 % | 44 %* | | 44 % |
| abr-26 | 119 | 93 % | 84 % | 82 % | 58 %* | | | 58 % |
| jul-26 | 209 | 89 % | 81 % | 77 %* | | | | 77 % |

Asterisco: la cohorte acaba de cumplir ese mes; cifra provisional.

- **Vida en el primer año: 7,4 meses por familia** (cohortes may–jul 2025, tope 365 días: 236, 216 y
  217 días).
- **Churn por antigüedad** (familias vivas el 1 abr 2026 y el 11 oct, 6,3 meses): más de 12 meses,
  350 → 262, **4,5 %/mes**; de 3 a 12 meses, 516 → 347, **6,1 %/mes**; menos de 3 meses, 446 → 246,
  **9,0 %/mes** (las curvas dan 8–12 % mes a mes). El 7,7–8,0 % del BI es la mezcla de los tres tramos.
- **Vida esperada total: 14,5–16,5 meses** (7,4 el primer año + 42 % de supervivientes con cola de
  4,5–6 % al mes). El BI da 13.
- **La retención temprana mejora**: al tercer mes, jul-26 retiene el 77 % frente al 67 % de jul-25 y
  abr-26 el 82 % frente al 78 % de may-25. A los seis meses todavía no se nota (abr-26 58 %, igual que
  may-25). Si la mejora del mes 3 llega al mes 6, el LTV sube un 10–15 %.
- **El grueso de las bajas está en los meses 2 a 6**: de cada 100 familias se van 10 el primer mes,
  22 más hasta el tercero y 20 más hasta el sexto. Es el tramo de los bonos de continuidad y de la
  pausa larga.

## 3. LTV de contribución y ratio con el CAC

| Medida | Valor | Base |
| --- | --- | --- |
| Contribución por familia y mes | £31 | £63 × 55 % tras profes, menos £3,45 de soporte (v4.1). Con el 58,9 % del CFO: £34 |
| LTV12 de contribución | £230 | 7,4 meses pagados en el primer año |
| LTV proyectado de contribución | £450–510 | 14,5–16,5 meses de vida |
| LTV por fórmula del BI, en contribución | £400 | 13 meses × £31 |
| CAC completo | £79 | £69 de medios por familia nueva (1–10 oct, base de producción) + £10 de ventas. Sep: £73 + £10 = £83; con las familias nuevas de Stripe, £60 + £10 = £70 |
| LTV:CAC | 2,9:1 a 12 meses; 5,7–6,5:1 proyectado | |
| Payback | 2,5 meses | £79 ÷ £31 |

Lectura: la captación se paga en un trimestre y la familia media vale unas seis veces lo que cuesta si
la cola aguanta. Guardrails: por encima del 3:1 solo en proyectado; el 5:1 para escalar, solo en
proyectado. Meta sigue en MANTENER.

## 4. El dato del BI (£792–823) y qué pedirle

Es un LTV de ingresos en régimen estable de toda la cartera: ingreso por familia y mes (£63,35,
dato manual de ago 2026) ÷ churn mezclado (7,7–8,0 %). El nivel es defendible; el método no sirve
para el ratio por tres razones: es ingreso y no contribución (infla el ratio un 80 %); el churn
mezclado se mueve con el ritmo de captación aunque las cohortes no cambien; y mide la cartera
cuando el CAC es por familia nueva. Diciembre sale disparado (£1.200) porque en vacaciones no se
registran bajas: ninguna lectura de un mes suelto.

Reparto de costes para el ratio (es el estándar sobre el que se definen 3:1 mínimo y 5:1 para escalar):

- **Dentro del LTV, restando al ingreso:** profesores, comisiones de Stripe, devoluciones y el coste
  variable de soporte y operaciones por familia activa.
- **Dentro del CAC, no del LTV:** salarios y bonus de ventas, medios y herramientas de captación,
  entre las familias nuevas del periodo.
- **En ninguno:** estructura, dirección, software general.

Especificación para el BI:

1. Entradas mensuales desde la hoja P&L: ingresos, coste de profesores, comisiones de pago, coste de
   soporte y familias activas → margen tras profes (55–59 %) y soporte por familia y mes (£3,45 en
   ago). Hasta automatizarlo, se cargan a mano el día 5 con la revisión del CFO.
2. Ingreso por familia y mes desde Stripe y Seal cada mes (MRR ÷ familias activas), no un dato fijo.
3. Churn por antigüedad (1–3, 3–12, más de 12 meses) y curva de supervivencia por cohorte de primera
   matrícula en lugar del churn mezclado.
4. Salidas: LTV12 real de contribución, LTV proyectado con la cola medida, payback y CAC completo en
   la misma vista. Familias nuevas frente a cartera; por idioma y mercado cuando Stripe lleve los
   metadatos (Q1 2027).
5. Devolver la vista de Bajas al dashboard con estas definiciones y excluir diciembre de cualquier
   lectura mensual.

## 5. Limitaciones y cómo obtener el dato exacto

- Stripe no tiene Sigma contratado. El conector MCP funciona pero devuelve cada suscripción entera
  (≈ 3.000 tokens): paginar una cohorte no es viable.
- Supermetrics tiene el conector de Stripe (ds ST) autenticado desde el 11 oct, pero la licencia
  1847450 no lo incluye (`LICENSE_DATA_SOURCE_NOT_AVAILABLE`).
- Vía recomendada: clave restringida de solo lectura de Stripe (clientes, suscripciones, facturas,
  cargos, transacciones de balance) en `.env` como `STRIPE_API_KEY` (`.env` está en .gitignore).
  La pega Lucia. Con ella, script de unit economics v4.1 **por cliente**, no por suscripción, que
  cierra el hueco entre 4,2 y 7,4 meses.
- Stripe no ve a las familias de Seal Subscriptions. La vida de la base de producción incluye pausas.

## 6. Decisiones y próximos pasos

- [ ] Lucia: clave restringida de solo lectura en `.env` → Claude escribe `scripts/stripe_unit_economics.py`.
- [ ] Lucia: pasar la especificación del punto 4 al proyecto del BI.
- [ ] 15 oct: elegir la definición del CAC para los umbrales de Meta (£50/£65 nacieron con las familias
  nuevas de Stripe; con la base de producción equivalen a ≈ £60/£79).
- [ ] 1 nov: releer con la revisión mensual (skill unit-economics) y comparar con esta nota.
