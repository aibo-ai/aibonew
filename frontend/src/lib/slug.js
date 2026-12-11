import SLUG_RENAMES from '@/data/blogSlugRenames.json';

/**
 * URL-safe slug: lowercase, alphanumerics joined by single hyphens.
 * Mirrors slugify() in backend/routes/admin_api.py so a post's link, its
 * canonical URL and the API lookup always agree — even for legacy rows whose
 * stored slug has stray spaces or pasted text (e.g. "…-question Meta title ").
 */
export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * The public slug for a post. A few posts were renamed for SEO (see
 * blogSlugRenames.json, matched by a 301 in vercel.json); this maps the old
 * stored slug to the new one, whether or not the CMS row has been updated yet.
 */
export function canonicalSlug(value) {
  const s = slugify(value);
  return SLUG_RENAMES[s] || s;
}

export const blogPath = (blog) => `/blog/${canonicalSlug(blog.slug) || blog.id}`;
