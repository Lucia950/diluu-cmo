# Auditoría de optimización y pendientes — 11-nov-2026

Solo lectura. Datos: Google Ads 30 y 90 días (Supermetrics) y producción desde el 1-ago.

## Hallazgos (por impacto)
1. **Francés FR es hoy la mejor genérica**: 30 d £62, 40 clics, 2 pruebas (£31/prueba); va fuera de la cartera con tCPA £50 y pierde 55–80 % por ranking. Propuesta: tCPA £65 (o meterla en la cartera) y quitar Canadá (£23 / 0).
2. **Canadá no matricula**: producción 16 pruebas → 1 matrícula (6 %) desde agosto; keywords ES gastó allí £198 / 2 pruebas en 90 d. Propuesta: quitar CA de keywords ES.
3. **Países con demanda propia no cubiertos** en keywords ES/EN: IT 13 pruebas/5 matrículas, DK 12/5, GR 10/5, AT 8/5, NO 8/3, CH 5/2 (producción, todas las fuentes). Propuesta: añadirlos a keywords ES y EN.
4. **Keywords que faltan**: "spanish classes for kids" y "spanish lessons for kids" entran solo como variantes y se reparten entre Genérico (CPC £0,1–2) y Online (CPC £4–5). Propuesta: añadirlas en frase a Genérico. En Francés/Estándar: "french for children", "french lessons for children".
5. **Negativas nuevas para las listas**: melolingo, "language together", "mia academy" (Competidores); exercises, camps, "year 5", "year 6" (No comercial EN).
6. **Horario de Francés (corrección)**: 00–06 h de Londres son las 11–17 h de Sídney, no su tarde-noche (esa cae a las 06–10 h, que ya se servía). En 90 d, antes de la exclusión, esa franja gastó £77 con 0 pruebas en Francés. Revisar el 23-nov y volver a excluir si sigue a 0.
7. **Anuncios**: un solo RSA por grupo; Francés FR y Marca ES en "Average"; Francés/Estándar £121 / 0 pruebas en 30 d con recomendación de Google de mejorar el RSA. Propuesta: segundo RSA en Estándar y completar a 15 titulares en Francés FR.
8. **Heritage**: 121 impresiones en 30 d. Fundir sus keywords en Online y pausar el grupo.
9. **Dispositivos (90 d)**: keywords ES móvil £49/prueba, ordenador £116; tablets del conjunto £67 / 1 prueba. Con CPA objetivo no hay ajuste manual por dispositivo; solo anotar.
10. **Contexto**: Google trae 72 de las 1.291 pruebas desde agosto (5,6 %). EE. UU. es el 48 % de las pruebas (616, 30 % matrícula) y Google casi no está allí (campaña pausada a £366/matrícula). Reintentarlo solo con las landings nuevas.
11. tCPA £65: dos días (9 y 10-nov: £39 y £22 de gasto); demasiado pronto.

## Pendientes de la semana
De Lucia: decidir D2 (7 exactas genéricas, "nursery", "summer camp", "club"); quitar administradores antiguos (Mavance, Van Pilapil, Merchant Marketing, Shopify) si procede; pasar a Daniel el ticket de la API (no guardado en el repo) y el token de Google Cloud; pasar al dev encargo_landings_google.md (B–E); resultado del A/B de /trial-sp/ (terminó el 5-nov); commit.
De la rutina: 16-nov quincenal (tCPA £65, landing de principiantes, keywords ES, Francés FR, Marca); 23-nov franja 00–06 h de Francés; 30-nov decisión puja por valor; comprobar `metadata.landing` en el primer pedido de /trial-sp/beginners/.

## Aplicado el 11-nov-2026 (propuestas 1–5, aprobadas por Lucia: «Sí, las cinco»)
| # | Cambio | Verificación |
|---|---|---|
| 1 | Francés FR (24381597804): tCPA £50 → **£65**; Canadá fuera (quedan AU, BE, DE, IE, NL, CH, GB) | Respuesta: target_cpa 65; "1 removed, 7 unchanged" |
| 2 | keywords ES (22127501234): Canadá fuera | "1 removed" |
| 3 | keywords ES y keywords EN: añadidos IT, DK, GR, AT, NO, CH | ES 15 países; EN 14 países ("6 added" en cada una) |
| 4 | Genérico (201239298656): +"spanish classes for kids" y +"spanish lessons for kids" en frase (10 keywords). Francés/Estándar (169884148547): +"french for children" y +"french lessons for children" en frase (7 keywords) | "added 2 keyword(s)" en cada grupo; add_keywords no toca lo existente |
| 5 | Listas: Competidores +melolingo, +"language together", +"mia academy" (164); No comercial EN +exercises, +camps, +"year 5", +"year 6" (167) | "3 added, 0 removed" y "4 added, 0 removed" |
No aplicado (6–8): segundo RSA en Francés/Estándar, titulares de Francés FR, fundir Heritage en Online.
