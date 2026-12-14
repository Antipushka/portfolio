# Technical specification — provisional
No framework or motion implementation is final until reference audit and prototype.

Proposed: Astro static output, TypeScript, CSS semantic tokens, Astro Content Collections; evaluate Astro client navigation / View Transitions and GSAP only if needed. GitHub + Codex Cloud; Cloudflare Pages candidate for preview and production (confirm limits, terms and media needs). No Framer runtime, paid CMS, database or separate backend initially. Use build-time content, portable assets, responsive image delivery and progressive enhancement. Domain connection only after approval.

## Content model (logical, not final schema)
Projects: slug, title, summary, year, role/scope, cover, structured case content, publication status/order, theme (background, foreground, muted, border, accent), optional Behance URL, Dprofile URL, live URL. Validate theme contrast and URL fields.
Shots: id/slug, title, image or video, alt text or accessible description, aspect ratio, poster if video, optional project reference, date/order, status. Missing project link must not render; ensure invalid references fail validation.
For new case imports, use the supplied Cover as the cover and keep the numbered gallery frames in order, starting after frame 01. Add interface frames to Space and link each preview to its case. Keep logo, identity, type, palette and other presentation frames in the case gallery.
Journal: slug, title, description, date, cover/alt, body, status, metadata.
Routes proposed: /, /works, /works/[slug], /space, /about, /journal, /journal/[slug], /contact, /privacy, 404. The previous /shots route redirects to /space/.

## Quality
Keyboard and touch navigation; meaningful focus and back/forward behavior; reduced-motion fallback; no broken transitions, horizontal overflow or layout shifts; accessible gallery dialog with escape/focus restoration; theme contrast WCAG AA where applicable; responsive images, video posters, lazy loading below fold; avoid autoplay with sound. SEO: unique titles/descriptions, canonical, sitemap, robots, social metadata, semantic HTML, structured data only when accurate. Test build, types, links, desktop/mobile and browser navigation with Playwright when feasible. No invented content or analytics/tracking by default.
