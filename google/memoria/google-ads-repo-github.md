---
name: google-ads-repo-github
description: Dónde vive Google Ads desde el 21 dic 2026 (carpeta google/ del repo Lucia950/diluu-cmo) y cómo se sube
metadata:
  type: reference
---

- Desde el 2026-12-21 Google Ads vive en `google/` dentro del repo del CMO (`git@github.com:Lucia950/diluu-cmo.git`, rama `main`), con el historial del antiguo `Lucia950/diluu-google-ads` (7 commits, hasta e39ddfe). El repo antiguo y la carpeta `Projects/GOOGLE ADS` quedan como copia hasta que Lucia diga que se archivan.
- La skill `/commit` está en la raíz (`.claude/skills/commit/`): solo sube lo que tocó la sesión, pasa `revisar_staged.sh` (secretos incl. claves de Google, datos personales, > 5 MB) y marca la sesión con ✅. `gh` no está instalado.
- Los CSV de conversiones offline (solo gclid y fechas) sí se suben; volcados con datos de familias, nunca.
- La rutina es la skill `google-ads-diaria` de la raíz; el estado vigente de la cuenta, `google/CLAUDE.md`.

Ver [[google-ads-diluu-contexto]].
