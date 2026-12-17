#!/usr/bin/env python3
"""Download licensed food photos for the cookbook and write credits.json.

Sources are Openverse results whose licences are CC0, public domain, CC BY, or
CC BY-SA. Images are resized and saved as JPEGs under pdf/source/images.
"""

from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "pdf" / "source"
MANIFEST = ROOT / "image-manifest.json"
CREDITS = ROOT / "credits.json"
IMAGE_DIR = ROOT / "images"
UA = "MealMateCookbook/1.0 (student cookbook; local educational build)"
ALLOWED = {"cc0", "pdm", "by", "by-sa"}
SKIP = ("logo", "icon", "cartoon", "illustration", "drawing", "vector", "package", "raw chicken", "selfie", "portrait", "menu", "advert")


def get_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=40) as response:
        return json.loads(response.read().decode())


STOP = {
    "a", "of", "with", "and", "the", "in", "on", "for", "to", "from", "or",
    "bowl", "home", "cooked", "table", "overhead", "colorful", "fresh", "dinner",
    "plate", "style", "homemade",
}


def search(query: str):
    params = urllib.parse.urlencode(
        {
            "q": query,
            "page_size": 20,
            "license": "cc0,pdm,by,by-sa",
        }
    )
    data = get_json(f"https://api.openverse.org/v1/images/?{params}")
    return data.get("results") or []


def relevance(item: dict, query: str) -> int:
    title = f"{item.get('title') or ''}".lower()
    if any(token in title for token in (" aud", "$", "menu", "price", "recipe card")):
        return -1
    words = [word for word in query.lower().split() if word not in STOP and len(word) > 2]
    hits = sum(1 for word in words if word in title)
    if hits == 0:
        return -1
    return hits * 100 + min(item.get("width") or 0, 2000) // 20


def usable(item: dict) -> bool:
    if (item.get("license") or "").lower() not in ALLOWED:
        return False
    title = f"{item.get('title') or ''} {item.get('url') or ''}".lower()
    if any(word in title for word in SKIP):
        return False
    width = item.get("width") or 0
    height = item.get("height") or 0
    if width and width < 700:
        return False
    if height and width and height > width * 2.2:
        return False
    url = item.get("url") or ""
    if not url.startswith("http"):
        return False
    return True


def download(url: str) -> Image.Image:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as response:
        data = response.read()
    image = Image.open(BytesIO(data))
    image = image.convert("RGB")
    image.thumbnail((1400, 1400))
    if min(image.size) < 500:
        raise ValueError(f"too small {image.size}")
    return image


def credit_for(item: dict, slot: dict) -> dict:
    license_name = (item.get("license") or "").upper()
    version = item.get("license_version") or ""
    if license_name == "CC0":
        label = "CC0"
    elif license_name == "PDM":
        label = "Public domain"
    else:
        label = f"CC {license_name} {version}".strip()
    return {
        "file": slot["file"],
        "alt": slot["alt"],
        "query": slot["query"],
        "title": item.get("title") or slot["alt"],
        "creator": item.get("creator") or "Photographer unnamed",
        "license": label,
        "source": item.get("foreign_landing_url") or item.get("url") or "",
    }


def fetch_slot(slot: dict) -> dict:
    words = slot["query"].split()
    queries = [" ".join(words[:cut]) for cut in range(len(words), 1, -1)]
    last_error = "no results"
    for query in queries:
        try:
            results = [item for item in search(query) if usable(item)]
        except Exception as error:  # noqa: BLE001
            last_error = str(error)
            time.sleep(0.4)
            continue
        results.sort(key=lambda item: relevance(item, query), reverse=True)
        for item in results[:8]:
            if relevance(item, query) < 0:
                continue
            try:
                image = download(item["url"])
                dest = IMAGE_DIR / slot["file"]
                image.save(dest, "JPEG", quality=82, optimize=True)
                print(f"OK  {slot['file']}  <=  {(item.get('title') or '')[:70]}")
                return credit_for(item, slot)
            except Exception as error:  # noqa: BLE001
                last_error = str(error)
                continue
        time.sleep(0.2)
    raise RuntimeError(f"{slot['file']} ({slot['query']}): {last_error}")


def main():
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST.read_text())
    existing = {}
    if CREDITS.exists():
        for credit in json.loads(CREDITS.read_text()):
            existing[credit["file"]] = credit
    credits = []
    failed = []
    for slot in manifest:
        dest = IMAGE_DIR / slot["file"]
        if dest.exists() and slot["file"] in existing and dest.stat().st_size > 8000:
            print(f"KEEP {slot['file']}")
            credits.append(existing[slot["file"]])
            continue
        try:
            credits.append(fetch_slot(slot))
        except Exception as error:  # noqa: BLE001
            print(f"FAILED {error}")
            failed.append(slot["file"])
        time.sleep(0.3)
    CREDITS.write_text(json.dumps(credits, indent=2))
    print(f"Wrote {len(credits)} credits, {len(failed)} failed")
    if failed:
        raise SystemExit("Missing images: " + ", ".join(failed))


if __name__ == "__main__":
    main()
