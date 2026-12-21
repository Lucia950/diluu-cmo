# Unificar growth en un solo proyecto · semana de Navidad 2026

> **Ejecutado el 21 dic 2026 de otra forma** (decisión de Lucia): la raíz es `Projects/CMO`, no una carpeta
> `growth/` nueva; Google Ads entra como `google/` con su historial y Meta queda en `meta/` con su repo propio.
> Lo vigente está en docs/contexto/decisiones.md (21 dic) y en docs/contexto/mapa-proyectos.md. Lo que sigue es el
> plan original del 13 oct, como referencia.

Decidido el 13 oct 2026 (Lucia): se hace cuando paran las clases (22 dic – 5 ene). Fecha propuesta:
martes 22 y miércoles 23 de diciembre, por la mañana en Bali (UTC+8). Recordatorio programado en
Claude Code (tarea `migracion-growth-navidad`, lunes 21 dic, 09:00 Bali).

## Por qué
- Hoy growth está en tres carpetas: Projects/CMO (git), Projects/FACEBOOK ADS (git) y
  Projects/GOOGLE ADS (sin git ni CLAUDE.md). Cada una tiene su memoria y su contexto.
- El CMO tiene que leer las otras para decidir presupuesto, y los encargos al developer
  (instrucciones-claude-code-*.md, encargo_landings.md) están repartidos.
- Las decisiones de canal se duplican (decisiones.md del CMO y notas de cada proyecto).

## Estructura propuesta (repo Lucia950/diluu-cmo, renombrable a diluu-growth)
```
growth/
  CLAUDE.md                 ← lo común: negocio, objetivos, definiciones, fuentes, guardrails
  docs/contexto/            ← decisiones.md (una sola), negocio, enlaces, fuentes
  cmo/      CLAUDE.md       ← consolidación, presupuesto, rutinas semanal y mensual
  meta/     CLAUDE.md       ← lo que hoy es FACEBOOK ADS (creativos, informes, scripts)
  google/   CLAUDE.md       ← lo que hoy es GOOGLE ADS
  seo/      CLAUDE.md       ← herramienta SEO Diluu, briefs, Search Console
  developer/                ← todos los encargos para la web en un sitio
  .claude/skills/           ← skills compartidas
```
Claude carga el CLAUDE.md de la raíz y el de la carpeta en la que se trabaja.

Fuera de este proyecto se quedan VENTAS, CFO, B2B y Tutorías francés: son otros equipos.

## Pasos
1. Antes: commit en CMO y FACEBOOK ADS; copia de seguridad de las tres carpetas.
2. Crear la estructura y mover con `git mv` lo de CMO; importar FACEBOOK ADS con su historial
   (`git subtree add` o, si complica, copia + nota de procedencia). GOOGLE ADS se copia (no tiene git).
3. Unir los CLAUDE.md: lo común sube a la raíz; lo de cada canal queda en su carpeta. Eliminar repeticiones.
4. Unir las memorias de las tres carpetas de ~/.claude/projects/ en la del proyecto nuevo (sin duplicados).
5. Actualizar rutas de las rutinas programadas: cmo-semana-diluu, cmo-mes-diluu,
   diluu-analisis-diario-meta, diluu-auditoria-mensual-meta, google-ads-revision-semanal/quincenal/mensual,
   diluu-atribucion-ventas-diaria (comprobar cuáles leen ficheros de estas carpetas).
6. Actualizar dashboard/semana-cmo.html y dashboard/seo-diluu.html (rutas de las rutinas, no los artefactos:
   las URLs de los artefactos no cambian).
7. Probar: una ejecución manual de cada rutina; abrir una sesión en cada subcarpeta y comprobar que
   Claude ve el contexto común y el del canal.
8. Dejar las carpetas antiguas en un archivo (no borrar) hasta el 15 ene.

## Riesgos
- Rutinas que fallan por rutas: se prueban todas el mismo día (paso 7).
- Archivos grandes en FACEBOOK ADS (vídeos .mp4, zips, _to_delete_chunks): no se suben a git;
  van a data/ o a Drive antes de importar.
- Ninguna rutina se ejecuta del 22 al 23 dic salvo las diarias: pausarlas durante la migración.
