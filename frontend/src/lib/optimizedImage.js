// Blog cover images are uploaded to Vercel Blob as full-size PNGs (0.8 to 2.2 MB
// each, SEO PRD R12). /api/img (backend/routes/images.py) scales them down and
// serves WebP, cached at the CDN for a year.
const BLOB_HOST = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/blog-images\//i;

export default function optimizedImage(url, width = 1280) {
  if (!url || !BLOB_HOST.test(url)) return url;
  return `/api/img?src=${encodeURIComponent(url)}&w=${width}`;
}

// Swap to the original file if the resized one fails to load. Skipped while the
// prerender script (an automated browser) runs, so the saved HTML keeps the
// resized URL even if the API isn't reachable at build time.
export function fallbackToOriginal(original) {
  return (e) => {
    if (typeof navigator !== 'undefined' && navigator.webdriver) return;
    if (e.currentTarget.src !== original) e.currentTarget.src = original;
  };
}
