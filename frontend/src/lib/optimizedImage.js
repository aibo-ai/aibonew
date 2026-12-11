// Blog cover images are uploaded to Vercel Blob as full-size PNGs (0.8 to 2.2 MB
// each, SEO PRD R12). Vercel's image optimizer resizes them and serves WebP.
// Allowed hosts, widths and qualities are set under "images" in vercel.json.
const BLOB_HOST = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//i;

export default function optimizedImage(url, width = 1280, quality = 70) {
  if (!url || !BLOB_HOST.test(url)) return url;
  return `/_vercel/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`;
}
