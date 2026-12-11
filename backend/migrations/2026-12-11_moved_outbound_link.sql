-- SEO PRD (11 Dec 2026), R11: the Mondaq article linked from the "hire a full
-- stack development company" post now 301s to Legal500. Link to the new
-- address directly. The site already rewrites it at render time
-- (frontend/src/lib/cleanPostHtml.js). Safe to re-run.
BEGIN;

UPDATE blogs
SET content = replace(
      content,
      'https://www.mondaq.com/why-should-founders-assign-ip-to-the-company-before-raising-a-funding-round/1838034',
      'https://www.legal500.com/intelligence/india/intellectual-property/why-should-founders-assign-ip-to-the-company-before-raising-a-funding-round'),
    updated_at = NOW()
WHERE content LIKE '%mondaq.com/why-should-founders-assign-ip-to-the-company-before-raising-a-funding-round/1838034%';

COMMIT;

-- Check: should return no rows.
--   SELECT slug FROM blogs WHERE content LIKE '%mondaq.com%';
