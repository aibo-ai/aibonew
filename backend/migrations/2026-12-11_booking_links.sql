-- SEO PRD (11 Dec 2026), R11: point every booking link in stored blog posts at
-- https://calendly.com/myaibo-info. Older posts used a Google Calendar
-- appointment page (blocked for crawlers), a calendar.app.google short link
-- (302) and an Outlook booking page (302). The site already rewrites these at
-- render time (frontend/src/lib/cleanPostHtml.js); this keeps the CMS in step.
-- Safe to re-run.
--
-- Preview first:
--   SELECT slug FROM blogs
--   WHERE content ~* 'href="https?://(calendar\.app\.google/|calendar\.google\.com/calendar/|outlook\.office365\.com/book/)';
BEGIN;

UPDATE blogs
SET content = regexp_replace(
      content,
      'href="https?://(calendar\.app\.google/|calendar\.google\.com/calendar/[^"]*appointments|outlook\.office365\.com/book/)[^"]*"',
      'href="https://calendly.com/myaibo-info"',
      'gi'),
    updated_at = NOW()
WHERE content ~* 'href="https?://(calendar\.app\.google/|calendar\.google\.com/calendar/[^"]*appointments|outlook\.office365\.com/book/)';

COMMIT;

-- Check: should return no rows.
--   SELECT slug FROM blogs
--   WHERE content ~* '(calendar\.app\.google|calendar\.google\.com/calendar|outlook\.office365\.com/book)';
