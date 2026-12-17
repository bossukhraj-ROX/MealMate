#!/usr/bin/env bash
# Rebuild pdf/mealmate-plan.pdf from pdf/source.
# Photographs must already be in pdf/source/images (see scripts/fetch-cookbook-images.py).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
source="$root/pdf/source"
out="$root/pdf/mealmate-plan.pdf"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

node "$source/render.mjs" | tee "$tmp/pages.txt"

expected="$(awk '/^PAGES / { print $2 }' "$tmp/pages.txt")"
if [[ -z "$expected" ]]; then
  echo "Renderer did not report a page count" >&2
  exit 1
fi

# Chrome writes the PDF and then often stays open, so a timeout is expected.
timeout 90 google-chrome \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --hide-scrollbars \
  --print-to-pdf="$tmp/cookbook.pdf" \
  "file://$source/cookbook.html" || true

if [[ ! -s "$tmp/cookbook.pdf" ]]; then
  echo "Chrome did not write the cookbook PDF" >&2
  exit 1
fi

actual="$(pdfinfo "$tmp/cookbook.pdf" | awk '/Pages:/ { print $2 }')"
if [[ "$actual" != "$expected" ]]; then
  echo "Expected $expected PDF pages, Chrome wrote $actual. A sheet probably overflowed." >&2
  exit 1
fi

mv "$tmp/cookbook.pdf" "$out"
echo "Wrote $actual pages to $out"
