#!/usr/bin/env bash
# Compile le site et publie le résultat sur la branche « production »
# (déployée par Hostinger dans public_html). Ne touche pas à la branche courante.
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
ROOT=$(git rev-parse --show-toplevel)
SRC=$(git rev-parse --short HEAD)
IDX=$(mktemp)
export GIT_INDEX_FILE="$IDX"
git --work-tree=dist add -A .
TREE=$(git write-tree)
unset GIT_INDEX_FILE; rm -f "$IDX"
PARENT=$(git rev-parse -q --verify refs/heads/production || true)
COMMIT=$(git commit-tree "$TREE" ${PARENT:+-p "$PARENT"} -m "Site compilé depuis $SRC")
git update-ref refs/heads/production "$COMMIT"
git push origin production
echo "✓ production mise à jour ($SRC)"
