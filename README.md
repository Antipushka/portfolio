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
