#!/usr/bin/env bash
# Rebuild pdf/mealmate-plan.pdf: the existing 30-page plan plus the Christmas section.
# The buyer file is static. This script reprints the Christmas pages and appends them.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

original_url='https://2bqxodslsd5zqjpf.public.blob.vercel-storage.com/MEAL%20MATE%20OFFICIAL%20PLAN%20.pdf'

# Chrome writes the PDF and then often stays open, so a timeout is expected.
timeout 25 google-chrome \
  --headless \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --print-to-pdf="$tmp/christmas.pdf" \
  "file://$root/pdf/source/christmas.html" || true

if [[ ! -s "$tmp/christmas.pdf" ]]; then
  echo "Chrome did not write the Christmas PDF" >&2
  exit 1
fi

curl -fsSL -o "$tmp/original.pdf" "$original_url"

python3 - "$tmp/original.pdf" "$tmp/christmas.pdf" "$root/pdf/mealmate-plan.pdf" <<'PY'
import sys
from pypdf import PdfReader, PdfWriter

original, christmas, dest = sys.argv[1:]
writer = PdfWriter()
base = PdfReader(original)
extra = PdfReader(christmas)
if len(base.pages) != 30:
    raise SystemExit(f"Expected 30 pages in the original plan, found {len(base.pages)}")
if len(extra.pages) != 14:
    raise SystemExit(f"Expected 14 Christmas pages, found {len(extra.pages)}")
writer.append(base)
writer.append(extra)
with open(dest, "wb") as handle:
    writer.write(handle)
print(f"Wrote {len(writer.pages)} pages to {dest}")
PY
