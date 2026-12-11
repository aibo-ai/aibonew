import SLUG_RENAMES from '@/data/blogSlugRenames.json';

// Old internal paths that now redirect. Rewriting them here means crawlers see
// the final URL instead of following a 3XX hop (SEO PRD, R3 and R7).
const PATH_REWRITES = [
  [/^\/solutions\/ai-ml(\/.*)?$/, '/solutions/ai-automations'],
  [/^\/#case-studies$/, '/case-studies'],
];

function internalPath(href) {
  // "myaibo.in/blog/x" (no protocol), "www.myaibo.in/x", "//myaibo.in/x" and
  // "https://www.myaibo.in/x" all point at this site. Browsers resolve the
  // protocol-less forms as relative paths (/blog/myaibo.in/blog/x), which is
  // the malformed-link bug from the audit (R1).
  const m = href.match(/^(?:https?:)?(?:\/\/)?(?:www\.)?myaibo\.in(\/[^\s]*)?$/i);
  if (!m) return null;
  return m[1] || '/';
}

// Every booking link goes to the one Calendly page. Older posts used Google
// Calendar, a calendar.app.google short link and an Outlook booking page,
// which redirect or are blocked for crawlers (SEO PRD, R11).
const BOOKING_URL = 'https://calendly.com/myaibo-info';
const BOOKING_LINK = /^https?:\/\/(?:calendar\.app\.google\/|calendar\.google\.com\/calendar\/[^\s]*appointments|outlook\.office365\.com\/book\/|(?:www\.)?calendly\.com\/)/i;

// Outbound links whose pages have moved. Point straight at the new address
// so readers and crawlers skip the 301 (SEO PRD, R11).
const MOVED_LINKS = {
  'https://www.mondaq.com/why-should-founders-assign-ip-to-the-company-before-raising-a-funding-round/1838034':
    'https://www.legal500.com/intelligence/india/intellectual-property/why-should-founders-assign-ip-to-the-company-before-raising-a-funding-round',
};

function fixHref(href) {
  let out = href.trim();
  if (BOOKING_LINK.test(out)) return BOOKING_URL;
  if (MOVED_LINKS[out]) return MOVED_LINKS[out];
  const local = internalPath(out);
  if (local !== null) out = local;
  if (!out.startsWith('/')) return out;
  for (const [re, to] of PATH_REWRITES) {
    if (re.test(out)) return to;
  }
  const blog = out.match(/^\/blog\/([^/?#]+)(.*)$/);
  if (blog && SLUG_RENAMES[blog[1]]) return `/blog/${SLUG_RENAMES[blog[1]]}${blog[2]}`;
  return out;
}

// A link whose content is only whitespace or empty tags has no anchor text
// (R10). Drop the <a> wrapper and keep whatever was inside it.
function unwrapEmptyLinks(html) {
  return html.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, (all, inner) => {
    const text = inner.replace(/<[^>]*>/g, '').replace(/&nbsp;|\s/g, '');
    const hasImage = /<img\b/i.test(inner);
    return text || hasImage ? all : inner;
  });
}

// The CMS editor leaves blank headings (<h2><br></h2>) where an author pressed
// Enter. Crawlers read the first one as the page's H2 and report it as
// missing, so drop headings with no text.
function dropEmptyHeadings(html) {
  return html.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (all, level, inner) => {
    const text = inner.replace(/<[^>]*>/g, '').replace(/&nbsp;|\s/g, '');
    return text ? all : '';
  });
}

/** Normalises internal links and tidies headings inside CMS-authored post HTML. */
export default function cleanPostHtml(html) {
  if (!html) return html;
  const fixed = html.replace(/href=(["'])(.*?)\1/gi, (all, q, href) => `href=${q}${fixHref(href)}${q}`);
  return dropEmptyHeadings(unwrapEmptyLinks(fixed));
}
