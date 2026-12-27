#!/bin/bash
# convertir_video_meta.sh — Convierte un vídeo a H.264 de 8 bits listo para Meta
#
# USO
#   bash scripts/convertir_video_meta.sh "entrada.mov" "salida (fila N).mp4" [MB_OBJETIVO]
#
#   MB_OBJETIVO (opcional): tamaño aproximado de salida. Por defecto 45, que para un
#   vídeo de 60-90 s da unos 4 Mbps y queda por debajo de los 100 MB que admite Meta al
#   subir por URL. Baja el objetivo si el entorno donde trabajas limita el tamaño de
#   fichero. Requiere ffmpeg y ffprobe.
#
# Variables de entorno (opcionales)
#   PRESET      preset de x264 (por defecto medium)
#   LIMITE_MB   tamaño máximo aceptado para la salida (por defecto 100)
#
# Qué hace
#   1. ffprobe: códec, formato de píxel y duración del origen (detecta HEVC o 10 bits,
#      que es como suelen exportar los móviles y que Meta no procesa bien).
#   2. Calcula el bitrate de vídeo para que el fichero quede en torno a MB_OBJETIVO
#      según la duración (con audio a 128k), con techo de 4500k y suelo de 900k.
#   3. Convierte a H.264 High yuv420p 30 fps con +faststart.
#   4. Verifica códec y tamaño final.
#
# Después
#   Sube el fichero a la carpeta compartida y ponlo como «cualquier persona con el
#   enlace» ANTES de crear el anuncio (ver la skill estructura-cuenta).
#   Las conversiones largas, en segundo plano.
set -euo pipefail
IN="$1"; OUT="$2"; TARGET_MB="${3:-45}"; LIMITE_MB="${LIMITE_MB:-100}"
DUR=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$IN" | cut -d. -f1)
[ -z "$DUR" ] || [ "$DUR" -lt 1 ] && DUR=1
CODEC=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 "$IN")
echo "Origen: codec=$CODEC dur=${DUR}s objetivo=${TARGET_MB}MB"
# bitrate objetivo: (MB*8192 kbit / dur) - 128k de audio, acotado a [900, 4500]
BV=$(( TARGET_MB*8192/DUR - 128 )); [ $BV -gt 4500 ] && BV=4500; [ $BV -lt 900 ] && BV=900
echo "Bitrate de vídeo: ${BV}k"
ffmpeg -y -loglevel error -i "$IN" -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -preset "${PRESET:-medium}" -b:v ${BV}k -maxrate $((BV+500))k -bufsize 9M -r 30 \
  -c:a aac -b:a 128k -movflags +faststart "$OUT"
SIZE=$(stat -f%z "$OUT" 2>/dev/null || stat -c%s "$OUT")
CODEC_OUT=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 "$OUT")
echo "Salida: $CODEC_OUT $((SIZE/1024/1024))MB"
if [ "$SIZE" -ge $((LIMITE_MB*1000000)) ]; then
  echo "AVISO: supera el límite (${LIMITE_MB} MB). Repite con menos MB objetivo."; exit 1
fi
echo "Listo para Meta (H.264 de 8 bits, menos de ${LIMITE_MB} MB)"
