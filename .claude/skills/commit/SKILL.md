---
name: commit
description: Cierre de sesión con commit y push al repo de marketing de Diluu (CMO, con google/ dentro; Meta tiene repo propio en meta/). Úsalo cuando Lucia lance "/commit" o pida explícitamente subir, commitear o guardar en el repo el trabajo de la sesión ("haz commit", "súbelo al repo", "commit y push"). Hace commit y push de lo que esta sesión ha tocado, repasa si algo de lo hecho se va a repetir y merece una skill o un script, y marca el título de la sesión con ✅. No lo lances por iniciativa propia.
allowed-tools:
  - Bash(git status *)
  - Bash(git fetch *)
  - Bash(git diff *)
  - Bash(git log *)
  - Bash(git add *)
  - Bash(git commit *)
  - Bash(git push origin *)
  - Bash(bash .claude/skills/commit/scripts/revisar_staged.sh)
---

# Commit — subir el trabajo de la sesión

El repo privado `Lucia950/diluu-cmo` guarda el trabajo de marketing de Diluu: lo del CMO
(planes, análisis, registros, dashboards, scripts) y, en `google/`, los informes, encargos,
scripts y memoria de Google Ads, para que otras sesiones (y las rutinas que corren fuera de
este Mac) vean el mismo estado. `meta/` es otro repo (`Lucia950/diluu-meta-ads`), ignorado
por este: lo que se toque allí se sube desde `meta/` con su propia skill. Lo que no está subido, para ellas no existe. Esta
skill deja el trabajo de la sesión en GitHub, aprovecha el cierre para ver si algo merece
automatizarse y marca la sesión para que Lucia vea en la barra lateral cuáles ya están
subidas.

Haz los cuatro pasos en orden. El resultado es un mensaje corto, no un informe.

## Paso 1 — Decidir qué entra

Mira el estado con `git status -sb` y `git fetch origin`.

**Solo entra lo que ha tocado esta sesión.** En esta carpeta pueden trabajar varias
sesiones a la vez (el registro semanal, la rutina de Google Ads y una sesión de Lucia), y un
`git add -A` se llevaría el trabajo a medias de otra. Prepara los ficheros uno a uno, por
su ruta (`git add -- <ruta>`), incluyendo los que esta sesión haya borrado. Los cambios
que no sean de esta sesión no se tocan: se listan en el resumen final y Lucia decide. Si
el contexto se ha resumido y no sabes si un fichero es tuyo, trátalo como ajeno.

**La memoria de Google Ads viaja con el commit.** `google/memoria/` es lo que leen de la
cuenta las sesiones que no tienen acceso a este Mac (la rutina diaria en la nube). Si esta
sesión aprendió algo de Google Ads o cambió el estado de la cuenta, déjalo escrito en
`google/memoria/` (y el estado, en `google/CLAUDE.md`) e inclúyelo en el commit. No vuelques
ahí la memoria del CMO: solo lo de Google Ads. Si `google/memoria/MEMORY.md` tiene entradas
que tú no conoces, no pises el índice: añade solo lo nuevo.

**Los datos derivados de producción se suben, pero con cabeza.**
`google/conversiones_offline.csv` y `google/resumen_embudo_google.csv` los regenera
`google/exportar_conversiones_offline.cjs` en el Mac; llevan gclid y fechas, no nombres ni
contactos, y la rutina de Google Ads en la nube los necesita: entran en el commit. Lo que NO entra nunca:
un volcado de producción con nombres, emails o teléfonos de familias (si una sesión lo
generó para analizar, se queda en `data/`, que git ignora), y los ficheros bajo
`~/.claude/.../tool-results/` (no están en la carpeta, no los copies aquí).

**Revisa lo preparado antes de commitear:**

```bash
bash .claude/skills/commit/scripts/revisar_staged.sh
```

Avisa de tokens o claves (incluidas las de Google: `AIza…`, `GOCSPX-…`, `ya29.…`), de
listas de datos personales y de ficheros de más de 5 MB. El repo es privado, pero GitHub
sigue siendo un servicio externo. Si hay un aviso, saca ese fichero del commit
(`git restore --staged -- <ruta>`), propón añadirlo a `.gitignore` y cuéntalo en el
resumen. Un aviso `PERSONAL` sobre un informe que cita un par de emails del equipo puede
ser un falso positivo: míralo antes de decidir.

Si esta sesión no ha tocado nada y no hay commits sin subir, dilo ("nada que subir") y
sigue con el paso 3.

## Paso 2 — Commit y push

**Mensaje**, en español. La primera línea dice qué cambió en menos de ~70 caracteres
("Revisión semanal 9-nov y cambios en keywords EN", no "cambios varios"). Si en la sesión
se cambió algo en la cuenta de Google Ads, dilo en el cuerpo en una línea por cambio (qué
campaña, qué se tocó): el historial de git es la segunda fuente, después del historial de
Google, para saber quién cambió qué y cuándo. Termina con la línea de atribución que
indique la sesión. Un commit por sesión es lo normal; dos si la sesión hizo dos cosas sin
relación.

**Push** de la rama actual: `git push origin <rama>`.

- Si GitHub lo rechaza porque el remoto va por delante (otra sesión subió antes), trae
  esos cambios con `git pull --rebase --autostash origin <rama>` y vuelve a subir.
- Nunca `--force`: reescribir el historial borra el trabajo de otras sesiones. Si parece
  necesario, para y pregúntale a Lucia.
- Si la rama no es `main` (las sesiones cloud trabajan en ramas `claude/…`), sube esa
  rama y dile a Lucia cómo se llama: hasta que no se fusione en `main`, el Mac y las
  demás sesiones no ven esos cambios.

Comprueba que quedó subido: `git status -sb` no debe decir `ahead`, y
`git log origin/<rama> -1 --oneline` debe mostrar tu commit.

## Paso 3 — Repaso: ¿algo de esto se va a repetir?

Repasa lo que se hizo en la sesión y busca acciones que merezcan una skill o un script.
Una acción es candidata solo si cumple las dos condiciones:

- **Recurrente**: ya se hizo en otras sesiones (mira la memoria) o va a repetirse con una
  cadencia clara.
- **Determinista**: los mismos pasos con otros datos. Recoger y dar formato a datos sí;
  decidir si se pausa una campaña, se sube un CPA objetivo o se quita una keyword no se
  automatiza nunca, porque eso es juicio de quien lleva la cuenta.

Antes de proponer, comprueba que no exista ya: `.claude/skills/`, `.claude/commands/`,
`scripts/`, los `.cjs` de `google/`, las rutinas programadas (registro semanal, revisión
mensual, seo-lunes y la diaria de Google Ads) y las propuestas rechazadas que consten en la
memoria. Estima el
ahorro con honestidad; si es marginal o la acción es rara, descártala tú.

Lo normal es que no salga nada, y entonces basta una línea. Si hay candidatas, como mucho
tres, cada una con nombre, qué haría y qué ahorra. **No crees ninguna sin un sí de
Lucia**: van como propuesta en el resumen final. Si aprueba alguna, créala (skills en
`.claude/skills/<nombre>/SKILL.md`, scripts en `scripts/` o en `google/` con cabecera de uso y parámetros
explícitos), sube ese trabajo con un segundo commit y deja constancia en la memoria de lo
aprobado y lo rechazado, para no volver a proponerlo.

Si en esta sesión ya se hizo el repaso con `/finalizar`, no lo repitas.

## Paso 4 — Marcar la sesión

Solo si el push salió bien y no queda trabajo de esta sesión sin subir; si algo falló, el
✅ mentiría, así que no lo pongas y explica qué falta.

En la app de escritorio, lee el título con `mcp__ccd_session_mgmt__get_session`
(`session_id: "self"`) y, si no empieza ya por `✅ `, cámbialo con
`mcp__ccd_session_mgmt__set_session_title` a `✅ <título actual>`. Si las herramientas
están diferidas, cárgalas antes con ToolSearch. Donde no existan (sesión cloud o
terminal), dilo en una línea en vez de buscar otra vía.

Si después de marcar se vuelven a tocar ficheros del repo en esta misma sesión, quita el
✅ del título: vuelve a ponerse con el siguiente `/commit`.

## Resumen final

Usa esta forma, sin añadir secciones:

```
Subido: <hash corto> — <primera línea del commit> (<n> ficheros) → origin/<rama>
Sin subir, no son de esta sesión: <rutas, o "nada">
Fuera del commit por aviso: <rutas y motivo, o se omite la línea>
Repaso: <"nada que merezca skill o script" | propuestas numeradas>
Título: marcado con ✅ | sin marcar (<motivo>)
```

## Cosas que ya sabemos de este repo

- El Mac sube por SSH (`origin` = `Lucia950/diluu-cmo`); `gh` no está instalado, así que
  no cuentes con él. Las rutinas en la nube (seo-lunes, Google Ads) suben a `main` por su
  cuenta: antes de subir, `git fetch origin`.
- `.gitignore` deja fuera `data/`, `.env`, `CLAUDE.local.md`, `.DS_Store` y `meta/` (repo
  propio). No los fuerces con `git add -f`.
- Nunca entran datos personales de clientes (nombres, emails, teléfonos): regla del
  `CLAUDE.md` de la raíz.
- Google Ads: los informes van en `google/informes/` con fecha en el nombre
  (`AAAA-MM-DD-…md`) y los encargos a desarrollo en `google/encargo_*.md`.
- El plugin `diluu-ops` bloquea los comandos que tocan sus credenciales. Si bloquea algo
  durante el commit, no lo rodees: cuéntaselo a Lucia.
