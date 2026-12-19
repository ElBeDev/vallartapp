#!/usr/bin/env bash
# Actualiza la copia de la guía que va dentro de la app (la que se lee sin internet recién instalada).
# Correr antes de subir una versión: scripts/contenido.sh
set -euo pipefail
cd "$(dirname "$0")/.."
for l in es en; do
  f="VallartApp/Assets.xcassets/Contenido/guia-$l.dataset/guia-$l.json"
  t="$(mktemp)"
  curl -fsS "https://puertovallartamagico.com/contenido/v1/$l.json" -o "$t"
  python3 -c "import json,sys; d=json.load(open(sys.argv[1])); assert d['version']==1 and d['lang']==sys.argv[2] and d['destinations'] and d['articles']" "$t" "$l"
  mv "$t" "$f"; chmod 644 "$f"
  echo "✓ $f"
done
