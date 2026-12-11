-- SEO PRD (11 Dec 2026), R1, R3 and R7: fix internal links and two slugs in
-- stored blog posts. The site already corrects these at render time
-- (frontend/src/lib/cleanPostHtml.js and blogSlugRenames.json), so this script
-- only makes the CMS data match. Safe to re-run.
--
-- Preview first:
--   SELECT slug FROM blogs WHERE content ~* 'href="(https?:)?(//)?(www\.)?myaibo\.in'
--      OR content ~ 'href="/solutions/ai-ml' OR content ~ 'href="/#case-studies"';
BEGIN;

-- R1: protocol-less and absolute links to this site become relative paths.
UPDATE blogs
SET content = regexp_replace(content, 'href="(?:https?:)?(?://)?(?:www\.)?myaibo\.in(/[^"]*)"', 'href="\1"', 'gi'),
    updated_at = NOW()
WHERE content ~* 'href="(?:https?:)?(?://)?(?:www\.)?myaibo\.in/';

UPDATE blogs
SET content = regexp_replace(content, 'href="(?:https?:)?(?://)?(?:www\.)?myaibo\.in"', 'href="/"', 'gi'),
    updated_at = NOW()
WHERE content ~* 'href="(?:https?:)?(?://)?(?:www\.)?myaibo\.in"';

-- R3: links to redirecting URLs point at the final destination.
UPDATE blogs
SET content = regexp_replace(content, 'href="/solutions/ai-ml(/[^"]*)?"', 'href="/solutions/ai-automations"', 'g'),
    updated_at = NOW()
WHERE content ~ 'href="/solutions/ai-ml';

UPDATE blogs
SET content = replace(content, 'href="/#case-studies"', 'href="/case-studies"'),
    updated_at = NOW()
WHERE content LIKE '%href="/#case-studies"%';

-- R7: rename two mistyped slugs (vercel.json 301s the old URLs) and update
-- any post that links to them.
UPDATE blogs SET slug = 'faq-pages-dead-structured-answers', updated_at = NOW()
WHERE trim(both '-' from regexp_replace(lower(slug), '[^a-z0-9]+', '-', 'g')) = 'aq-pages-dead-structured-answers';

UPDATE blogs SET slug = 'five-ai-engines-same-question', updated_at = NOW()
WHERE trim(both '-' from regexp_replace(lower(slug), '[^a-z0-9]+', '-', 'g')) = 'five-ai-engines-same-question-meta-title';

UPDATE blogs
SET content = replace(replace(content,
      'href="/blog/aq-pages-dead-structured-answers', 'href="/blog/faq-pages-dead-structured-answers'),
      'href="/blog/five-ai-engines-same-question-meta-title', 'href="/blog/five-ai-engines-same-question'),
    updated_at = NOW()
WHERE content LIKE '%/blog/aq-pages-dead-structured-answers%'
   OR content LIKE '%/blog/five-ai-engines-same-question-meta-title%';

COMMIT;
