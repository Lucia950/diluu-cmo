---
name: cierre-sesion
description: Post-procesado de fin de sesión. Úsalo cuando la persona pida cerrar o finalizar la sesión. Repasa lo hecho, detecta acciones recurrentes que podrían resolverse con un script o una skill, apunta en memoria lo que valga para otras sesiones y lo propone. Nunca crea scripts ni skills sin aprobación explícita.
---

# Cierre de sesión

Objetivo: que cada sesión deje la siguiente más barata. Salidas cortas y accionables.

## 1. ¿Script o skill?

1. **Inventario** de lo ejecutado, por tipo: consultas de datos, análisis, escrituras en la cuenta, tracker,
   informes, memoria.
2. **Candidata** solo si es **recurrente** (ya se hizo antes o tiene cadencia clara) y **determinista** (mismos
   pasos con distintos datos). Recoger y formatear datos, sí. Decidir pausar, escalar o dar un veredicto no se
   automatiza nunca.
3. **Comprueba lo que ya existe**: `.claude/skills/`, `scripts/`, tareas programadas, propuestas ya rechazadas.
4. **Estima el ahorro con honestidad.** Si es marginal o la acción es rara, descártala tú.
5. **Pregunta** qué candidatas se aprueban, con nombre, qué haría cada una y el ahorro estimado.
6. **Solo tras aprobación**, crea el script (con cabecera de uso) o la skill.

## 2. Memoria y contexto

- Hechos nuevos de la cuenta → `contexto/`.
- Lecciones que valen para otras sesiones → `memoria/` (un fichero por hecho, con por qué y cómo aplicarlo) y su
  línea en `memoria/MEMORY.md`.
- Decisiones de {{RESPONSABLE}} → con su fecha, donde aplique (reglas, backlog).

## 3. Pendientes

Lista de lo aprobado y no ejecutado, y de las lecturas con fecha, en el backlog y en «Qué vigilar».

## 4. Commit

Solo si la persona lo pide: los ficheros tocados en la sesión, uno a uno, sin datos personales.
