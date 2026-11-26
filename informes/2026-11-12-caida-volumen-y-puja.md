# Días sin reservas de Google: diagnóstico y cambio de puja — 12-nov-2026

## Diagnóstico
No hay avería: web y checkout bien (23–26 pruebas pagadas/día de todas las fuentes), anuncios aprobados, keywords aptas, pedidos con gclid y utm correctos.
Semana del 9-nov en producción: lunes 2 pruebas pagadas (marca-es US, Francés FR BE), martes 0, miércoles 0 (un pedido de marca-es sin pagar).

La causa es el volumen:

| Semana | Gasto | Clics sin marca | Pruebas de Google (producción) |
|---|---|---|---|
| 7–13 sep | £477 | 288 | 8 |
| 5–11 oct | £383 | 169 | 6 |
| 19–25 oct | £263 | 229 (104 PMax) | 7 |
| 2–8 nov | £175 | 139 (89 PMax) | 4 |
| 9–11 nov (3 días) | £74 | 32 | 2 |

- keywords EN y Francés-EN sin conversiones en Google desde la semana del 19-oct; keywords ES con 36 impresiones en 3 días (≈950/semana a finales de septiembre).
- Tasa de conversión genérica estable (3 pruebas / 120 clics en 14 días).
- La cartera de CPA objetivo figuraba "Limited (budget constrained)": Google avisa de conflicto cuando el CPA objetivo (£65) supera el presupuesto diario (£10–22).

## Aplicado (aprobado por Lucia)
keywords ES, keywords EN y Francés - idioma Inglés: de la cartera "CPA objetivo - genéricas" (£65) a **Maximizar conversiones estándar, sin CPA objetivo**. Presupuestos sin tocar (£15, £10, £22). Verificado por API: las tres en MAXIMIZE_CONVERSIONS, sin target, estado "aprendizaje". La cartera queda vacía.
Sin cambios: Francés FR (tCPA £65 de campaña) y Marca (CPC manual).

## Seguimiento
Gasto máximo posible: £63/día (≈£1.900/mes) si todas agotan presupuesto. Revisar el 16-nov: gasto diario, CPA y pruebas en producción. Si el CPA se dispara, volver a CPA objetivo con presupuesto diario ≥ objetivo.
