# Encargo para Daniel: Google Ads API (conversiones offline e informes)

**Fecha:** 12-nov-2026 · **Pide:** Lucia · Cuenta de anuncios 458-420-8097 (GBP) · Cuenta de administrador (MCC) Diluu 102-521-1613, enlazada el 9-nov · Proyecto de Google Cloud ya creado.

## Para qué
Hoy Google Ads sabe qué clics acaban en prueba asistida y en matrícula por una hoja de Google que se rellena cada lunes y Google importa a diario. Queremos que el backend lo suba directamente desde Mongo, a diario, igual que la CAPI de Meta: nosotros leemos Mongo y empujamos; Google no se conecta a nada nuestro. Segunda pieza, después: volcar los informes de Google Ads a nuestra base de datos para no depender de Supermetrics.

## Credenciales (una vez)
1. En el proyecto de Cloud: habilitar "Google Ads API".
2. Token de desarrollador ligado al MCC 102-521-1613; pedir **acceso básico** (el nivel de prueba solo vale con cuentas de test; Google tarda 1–3 días).
3. OAuth client en Cloud y refresh token con una cuenta con acceso al MCC (hoy la de Lucia; mejor una técnica de Diluu añadida como admin del MCC).
4. En cada llamada: `developer-token`, `login-customer-id: 1025211613`, `customer_id: 4584208097`.
5. Secretos en el gestor del backend: `GOOGLE_ADS_DEVELOPER_TOKEN`, `GOOGLE_ADS_CLIENT_ID`, `GOOGLE_ADS_CLIENT_SECRET`, `GOOGLE_ADS_REFRESH_TOKEN`, `GOOGLE_ADS_LOGIN_CUSTOMER_ID`, `GOOGLE_ADS_CUSTOMER_ID`.
Librería: `google-ads` oficial en Python; en Node, `google-ads-api` (Opteo, no oficial, mantenida).

## Pieza 1: subida diaria de conversiones offline
Dos acciones ya creadas (importación por clic, secundarias):

| Acción | Resource name | Significa | Valor |
|---|---|---|---|
| qualified leads | `customers/4584208097/conversionActions/6486822936` | prueba **asistida** | sin valor |
| converted leads | `customers/4584208097/conversionActions/6486823380` | **matrícula** | primer pedido, en su moneda |

Datos (lógica ya resuelta en `exportar_conversiones_offline.cjs` de este repo; portarla):
- `direct_trial_orders` con `status: 'processed'` y `gclid=` en `tracking.sourceUrl`, últimos 90 días.
- Asistida: `v3-trial-results` del `bookingId` con `attended: true`; hora = `lessonStart`.
- Matrícula: primer `enrolment_orders` processed del mismo `clientId` posterior a la prueba; hora = `createdAt`, valor = `quote.total / 100`, moneda = `currency`. Si no hay pedido pero `v3-bookings.convertedEnrolmentIds` no está vacío, matrícula sin valor.

Llamada: `ConversionUploadService.UploadClickConversions`, `partial_failure: true`. Por fila:
```json
{"gclid": "…", "conversionAction": "customers/4584208097/conversionActions/6486823380",
 "conversionDateTime": "2026-11-04 19:07:43+00:00", "conversionValue": 456.0, "currencyCode": "EUR"}
```
Reglas: hora de conversión posterior al clic; clic de menos de ~6 h → `TOO_RECENT_CLICK` (reintentar al día siguiente); más de 90 días → `EXPIRED_CLICK` (descartar); `CLICK_NOT_FOUND` → registrar y descartar. Google ignora duplicados (mismo gclid + acción + hora), así que reenviar los 90 días cada día es seguro (~90 filas). Monedas tal cual. Opcional: `gbraid`/`wbraid` cuando no hay gclid.

Operación: cron diario 06:00 UTC; log por ejecución (enviadas, aceptadas, rechazadas por motivo); alerta si falla o rechaza más del 20 %. Dos semanas en paralelo con la hoja; cuando los recuentos coincidan, Lucia apaga las conexiones del Data Manager. No toca la conversión web "Purchase (diluu.com/thank-you)".

Aceptación: una ejecución con todas las filas aceptadas o rechazadas con motivo conocido; la subida aparece en el diagnóstico de cada acción en Google Ads; recuentos por campaña iguales a los de la hoja; log y alerta funcionando.

## Pieza 2 (después): informes a Mongo
GAQL diario (`GoogleAdsService.SearchStream`), recalculando los últimos 3 días:
- `google_ads_daily`: campaña × grupo × día (coste, impresiones, clics, conversiones, all_conversions, cuota de impresiones y pérdidas por presupuesto y ranking).
- `google_ads_conversions_daily`: por `segments.conversion_action_name`.
- `google_ads_search_terms`: `search_term_view`.
- `google_ads_keywords_qs`: `ad_group_criterion.quality_info` (foto semanal).
- `google_ads_changes`: `change_event` (30 días).
Solo lectura; nada de escritura.

## Referencias
- https://developers.google.com/google-ads/api/docs/conversions/upload-clicks
- https://developers.google.com/google-ads/api/docs/get-started/dev-token
- https://developers.google.com/google-ads/api/docs/oauth/overview
