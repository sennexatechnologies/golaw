# G.A. Okumu & Co. Advocates

A responsive React and Vite site for a Mombasa legal practice. The production build generates a standalone HTML document for every page. It does not need a Node server or database to run.

## Edit the website

Start in [`src/site-content.ts`](src/site-content.ts). It contains the homepage introduction, office details, main navigation, practice descriptions, advocate records, approach and insights. Other page copy, the privacy notice and the legal notice are in [`src/App.tsx`](src/App.tsx). The design tokens, responsive styles and fonts are in [`src/index.css`](src/index.css).

- **Practices:** Keep each published `slug` stable when changing its title or description. If a slug changes, add a redirect in `src/routes.ts`.
- **People:** Add approved people to the `people` array. Each record needs a unique `slug`, `name`, `designation`, one or more `biography` paragraphs and a `practices` array of existing practice slugs. Optional fields are `qualifications`, `admission` and `portrait` (for example, `/images/name.webp`). Each record adds a directory entry, a dedicated profile page and links from the relevant practice pages.
- **Insights:** Add or edit records in the `insights` array. Use `author` and `publishedAt` (YYYY-MM-DD) only when approved. The initial articles are general preparation guides, not analysis of statutes or cases.
- **Images:** Put optimised images in `public/images/`. The two architectural WebPs are generated illustrations of a coastal setting, not photographs of the firm's premises. Replace them with approved photographs if available. The crest and favicon derive from the artwork displayed on the current site. The self-hosted fonts are licensed under the OFL; the notices are in `src/fonts/`.

This version is edited in source and rebuilt after changes. No CMS account is required or configured.

## Enquiries and privacy

The form validates inputs and offers to open a draft in the visitor’s email app. It does not send messages, collect uploads, save submissions or promise receipt. The phone and email links remain available independently. If the firm wants online delivery, connect a backend and configure an approved delivery mailbox, data handling and retention, verification, rate limiting and spam controls before enabling submission. Do not ask users to include sensitive case information in an initial enquiry.

## Build and handover

1. Run `pnpm install` and `pnpm build`. The `dist/` folder contains the web-ready pages, assets, sitemap, crawler rules, a 404 page and a redirect manifest. No environment variables are required for the review build.
2. Test the files on a staging host. Configure directory index serving (`/practice-areas/family-law/` serves its own `index.html`) and return `404.html` with an HTTP 404 for unknown locations. Translate the `_redirects` manifest into the host’s redirect rules if necessary.
3. Obtain the firm’s sign-off on copy, practice scope, contact details, people, imagery, insight content and legal/privacy wording. Verify the existing URL inventory and search data against an export. The six existing practice URLs are preserved, as are `/about-us/` and `/contact-us/`. The legacy blog index redirects to `/insights/`; individual posts and archives need separate migration decisions.
4. Once the firm approves publication **on golaw.co.ke**, build with `SITE_INDEXABLE=1 pnpm build`. Until then, leave indexing disabled. For a different production domain, update the canonical origin in `scripts/render-pages.mjs` first. Use password protection or private host access for confidential review; crawler rules are not access control.
5. Back up the current WordPress site, media, database, URL export and DNS configuration before changing production. Publish the new `dist/` to the approved HTTPS host, verify canonical URLs and redirects, and submit the sitemap in Search Console. Keep the previous deployment ready for rollback.

No live deployment or DNS changes were made. See [`RESEARCH.md`](RESEARCH.md) for the source audit and outstanding approvals.
