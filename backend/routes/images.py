"""Resize blog cover images (SEO PRD R12).

Covers are uploaded to Vercel Blob as full-size PNGs of 0.8 to 2.2 MB. This
endpoint fetches one, scales it down and returns WebP. The response is cached
for a year at the CDN, so each image/width pair is converted once.
If anything goes wrong it redirects to the original file, so a cover never breaks.
"""
import io
import re

import httpx
from fastapi import APIRouter, Query
from fastapi.responses import RedirectResponse, Response

router = APIRouter()

ALLOWED_SRC = re.compile(r"^https://[a-z0-9]+\.public\.blob\.vercel-storage\.com/blog-images/[^\s]+$", re.I)
WIDTHS = (640, 960, 1280, 1600)
MAX_SOURCE_BYTES = 15 * 1024 * 1024
CACHE = "public, max-age=31536000, s-maxage=31536000, immutable"


def to_webp(data: bytes, width: int, quality: int = 72) -> bytes:
    from PIL import Image  # imported lazily so the rest of the API never depends on Pillow

    img = Image.open(io.BytesIO(data))
    img.load()
    if img.mode not in ("RGB", "RGBA"):
        img = img.convert("RGBA" if "transparency" in img.info or img.mode in ("LA", "P") else "RGB")
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    out = io.BytesIO()
    img.save(out, "WEBP", quality=quality, method=4)
    return out.getvalue()


@router.get("/img")
async def resized_image(src: str = Query(..., max_length=1024), w: int = Query(1280)):
    if not ALLOWED_SRC.match(src):
        return Response(status_code=400, content="Unsupported image source")
    width = min(WIDTHS, key=lambda x: abs(x - w))
    try:
        async with httpx.AsyncClient(timeout=15, follow_redirects=True) as client:
            res = await client.get(src)
        if res.status_code != 200 or len(res.content) > MAX_SOURCE_BYTES:
            raise ValueError(f"source returned {res.status_code}, {len(res.content)} bytes")
        body = to_webp(res.content, width)
    except Exception:
        return RedirectResponse(src, status_code=302)
    return Response(content=body, media_type="image/webp", headers={"Cache-Control": CACHE})
