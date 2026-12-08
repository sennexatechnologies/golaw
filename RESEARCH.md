# G.A. Okumu & Co. Advocates — discovery notes

## Existing site

- The public homepage, about and contact pages, robots file, and WordPress sitemap were accessible. The source advertises WordPress and Elementor, and has separate desktop and mobile navigation markup. A visual desktop/mobile audit of the live site was not completed. Responses identified Cloudflare at the edge; the origin host, administrator settings, and analytics were not verified.
- The index lists the home, about, contact, blog, practice directory, six practice pages, six posts, five category archives, and an author archive. The practice details, blog and archives did not return usable content during the audit. Some post slugs resemble starter content; review the originals before deciding to migrate or retire them.
- The homepage names Family Law, Immigration Law, Property Law, Banking & Finance, Civil Law and Corporate Law. It also describes reviewing documents and commercial agreements. Employment, succession, notarial and oath services require clarification before adding separate service pages.
- The contact page lists the 5th floor, TSS Building, Mombasa, +254 722 829168, +254 735 515291 and graceokumu2@gmail.com, with opening hours Monday–Friday, 8am–5pm. The about page places TSS Tower on Nkrumah Road. These are publicly listed details, not independent verification. The contact page has a maps embed; no working form, social profile or WhatsApp number was confirmed.
- The live site uses a burgundy and black GA crest, as well as a separate template SVG in its markup. Retain the crest with an editorial wordmark treatment, subject to approval. Keep the useful service and contact information; remove inert menu links, template client logos, absolute assurances of confidentiality or results, and unsupported experience figures. The homepage title misspells the name.
- The legacy site exposes XML sitemaps and crawler rules. Preserve its main and six practice URLs. Compare the final URL set against a WordPress export and Search Console before choosing what to redirect or return as 410. Do not bulk redirect unrelated articles to the homepage.

## Benchmark principles

| Source reviewed | Principle to carry forward |
| --- | --- |
| Hogan Lovells, now redirecting to HLC | Lead with one clear idea; separate capability discovery from the institutional story. |
| Latham & Watkins | Give insight categories, headlines and editorial content clear visual roles. |
| Zuckerman Spaeder | Keep expertise and people easy to reach without burying them in corporate navigation. |
| Oraro & Company | Put Kenyan context, contact details and actual professionals up front. |
| ALN Kenya | Distinguish local office information from the service taxonomy. |
| DLA Piper Africa / IKM | Make the office location and directions easy to find. |
| Farrer & Co.; Dentons Hamilton Harrison & Mathews | Returned HTTP 403; no visual conclusions recorded. |

Observations are from the public page source. The redesign is not a reproduction of any reference layout.

## Direction and architecture

- An editorial contrast of midnight ink, warm paper and muted champagne; Cormorant Garamond for display, Manrope for reading; asymmetrical coastal architecture and thin typographic rules. Architectural images are illustrative, not photographs of the firm's office. Only use approved, authentic advocate portraits.
- Sitemap: home, firm, people and approved profile routes, practice directory and six named specialisations, insights and article routes, contact, privacy and legal notice.
- WordPress/Elementor remains a viable option if the firm wants to maintain the existing host and editing workflow. This iteration uses the existing React/Vite project with build-time HTML, shared editable content, no database and no website-side collection of enquiry data. It favours reliable brochure-page delivery and does not provide a browser-based CMS. For a managed CMS and server-side enquiry delivery, connect a backend and agree on a data controller, retention period and abuse controls.

## Outstanding approvals

Confirm the approved name and mark, advocate list and professional details, image rights, practice scope, firm approach copy, contacts and hours, service geography, editorial bylines, and legal/privacy language. Obtain a legacy export, Search Console and Google Business Profile details before migration. No unverified people, case outcomes, awards, credentials, endorsements, statistics or legal commentary are carried over. No analytics, WhatsApp integration, live deployment or collection of personal information has been enabled.
