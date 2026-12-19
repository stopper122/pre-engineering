#!/usr/bin/env bash
# Rebuild Classroom CAD (private repo stopper122/classroom-cad) into cad/ on this site,
# so students use https://stopper122.github.io/pre-engineering/cad/ (school filters block pages.dev).
# Usage: tools/update-cad.sh /path/to/classroom-cad      (builds whatever that checkout has; use main)
# Then commit cad/ here. Run it again after every Classroom CAD change that should go live.
set -euo pipefail
SRC="${1:?give the path to a classroom-cad checkout}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$SITE/cad"
GUARD_V="$(grep -ho 'guard\.js?v=[0-9]*' "$SITE/index.html" | head -1 | sed 's/.*v=//')"

(cd "$SRC" && npm ci --silent && npx vite build --emptyOutDir --outDir "$SRC/dist" >/dev/null)

rm -rf "$OUT"
mkdir -p "$OUT"
cp -R "$SRC/dist/." "$OUT/"
rm -f "$OUT/_headers"   # Cloudflare-only file; GitHub Pages ignores it

# Load the access switch from this same site (and the current version of it).
for f in "$OUT"/*.html; do
  sed -i -E "s#https://stopper122\.github\.io/pre-engineering/access/guard\.js(\?v=[0-9]+)?#../access/guard.js?v=$GUARD_V#" "$f"
done

# GitHub Pages runs Jekyll unless .nojekyll exists, and Jekyll drops files that start with "_"
# (Vite makes one: assets/__vite-browser-external-*.js).
[ -f "$SITE/.nojekyll" ] || { echo "Missing $SITE/.nojekyll" >&2; exit 1; }

COMMIT="$(git -C "$SRC" rev-parse --short HEAD 2>/dev/null || echo unknown)"
printf 'Built from stopper122/classroom-cad @ %s on %s by tools/update-cad.sh. Do not edit these files by hand.\n' \
  "$COMMIT" "$(date -u +%Y-%m-%dT%H:%MZ)" > "$OUT/BUILD.txt"
echo "cad/ updated from classroom-cad $COMMIT"
