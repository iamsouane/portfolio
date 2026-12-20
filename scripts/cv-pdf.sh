#!/bin/sh
# Produit les PDF du CV à partir de la page /cv (feuille de style d'impression).
# Usage : serveur lancé (pnpm dev ou pnpm start), puis
#   CHROME=/chemin/vers/chrome BASE=http://localhost:3000 sh scripts/cv-pdf.sh
set -eu
: "${CHROME:?Indiquer le binaire Chrome ou Chromium dans CHROME}"
BASE="${BASE:-http://localhost:3000}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/cv"
mkdir -p "$OUT"
"$CHROME" --headless --no-pdf-header-footer --print-to-pdf="$OUT/CV_Serigne_Ismaila_SOUANE_FR.pdf" "$BASE/cv"
"$CHROME" --headless --no-pdf-header-footer --print-to-pdf="$OUT/CV_Serigne_Ismaila_SOUANE_EN.pdf" "$BASE/en/cv"
