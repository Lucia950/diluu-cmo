#!/bin/bash
# Revisa lo que está preparado (staged) antes de un commit.
#
# USO (desde cualquier carpeta del repo, después de `git add`):
#   bash .claude/skills/commit/scripts/revisar_staged.sh
#
# Avisa de tres cosas que no deben llegar a GitHub aunque el repo sea privado:
#   SECRETO   el fichero parece contener un token o una clave (incluye claves y tokens de Google)
#   PERSONAL  el fichero trae más de 10 emails o teléfonos distintos (listas de clientes)
#   GRANDE    el fichero pesa más de 5 MB (vídeos, exportaciones)
#
# Solo imprime el nombre del fichero y el motivo, nunca el contenido.
# Sale con 0 si no hay avisos y con 1 si hay alguno.

cd "$(git rev-parse --show-toplevel)" || exit 2

SECRETOS='EAA[A-Za-z0-9]{30,}|AIza[0-9A-Za-z_-]{35}|GOCSPX-[A-Za-z0-9_-]{20,}|ya29\.[A-Za-z0-9_-]{30,}|1//0[A-Za-z0-9_-]{30,}|sk_live_[A-Za-z0-9]{10,}|rk_live_[A-Za-z0-9]{10,}|whsec_[A-Za-z0-9]{10,}|AKIA[A-Z0-9]{16}|xox[bp]-[A-Za-z0-9-]{10,}|shpat_[a-f0-9]{20,}|gh[po]_[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY|mongodb(\+srv)?://[^ /]+:[^ /]+@'

ficheros=0
avisos=0
while IFS= read -r -d '' f; do
  ficheros=$((ficheros + 1))
  [ -f "$f" ] || continue

  kb=$(du -k "$f" | cut -f1)
  if [ "$kb" -gt 5120 ]; then
    echo "GRANDE    $f ($((kb / 1024)) MB)"
    avisos=$((avisos + 1))
  fi

  # Los binarios no se pueden leer: solo cuenta el tamaño
  grep -Iq . "$f" 2>/dev/null || continue

  if grep -qE -e "$SECRETOS" "$f"; then
    echo "SECRETO   $f (parece contener un token o una clave)"
    avisos=$((avisos + 1))
  fi

  emails=$(grep -oE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' "$f" | sort -u | wc -l | tr -d ' ')
  telefonos=$(grep -oE '\+[0-9]{10,13}' "$f" | sort -u | wc -l | tr -d ' ')
  if [ "$emails" -gt 10 ] || [ "$telefonos" -gt 10 ]; then
    echo "PERSONAL  $f ($emails emails y $telefonos teléfonos distintos)"
    avisos=$((avisos + 1))
  fi
done < <(git diff --cached --name-only -z --diff-filter=ACMR)

echo "$ficheros ficheros preparados, $avisos avisos"
[ "$avisos" -eq 0 ]
