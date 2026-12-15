# AD² portfolio prototype

Astro static prototype for the home page and one sample case. The case uses the address in `input/content.html` to test navigation and theme changes. It is reference material for the prototype, with no authorship claim.

Use Node.js 22 or later.

```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 npm run dev
ASTRO_TELEMETRY_DISABLED=1 npm run check
ASTRO_TELEMETRY_DISABLED=1 npm run build
```

Open `/` or `/works/hakea-street/`. Astro's client router uses View Transitions when available. Direct routes and the link back to selected work are also available without client JavaScript. The palette, typography and motion are provisional for design review.

The canonical host is `ad2.design`. Its `robots.txt` links to the generated `sitemap.xml`, which lists published pages, cases and articles. Vercel adds `X-Robots-Tag: noindex` on other hosts. The custom 404 page carries its own `noindex` directive.

Interface icons use the Round Medium Outline style from [UIcons Free](https://www.uicons.com/legal/free-license). Supply the SVG strings in a private build environment variable named `AD2_UICONS_SVG` as a JSON object keyed by `arrow-right-up`, `arrow-right`, `arrow-left`, `close`, `chevron-right`, `grid-2x2` and `fullscreen`. Keep the SVG originals out of the public repository. A build without the variable uses the available fallback labels or symbols.

The Sports sector uses an [illustrative photograph](https://images.unsplash.com/photo-1552674605-db6ffd4facb5) under the [Unsplash License](https://unsplash.com/license).
