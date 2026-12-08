# Local project images — 2026-12-08

Updated the existing `content/ad2-figma-portfolio` site from the owner's Portfolio PNGs. No routes, page templates, typography, project copy, motion or card dimensions were redesigned.

## Assets and ordering

| Project | PNGs imported | Cover |
| --- | ---: | --- |
| Kestrel Residence | 25 | Mockup — Laptop, home.png |
| Alcove | 19 | Studio-Display-Mockup-Void-Series.png |
| Fara | 19 | 5.png (laptop mockup) |
| Morant | 20 | Morant_D02_8K 1.png |

All 83 images were visually reviewed in contact sheets. The Kestrel laptop/home composition introduces the architectural identity; the other projects each have one supplied standalone cover mockup. The remaining 79 frames populate the existing case chapters, ordered by the numbered source frames within their relevant chapter. Additional Kestrel mockups follow the interface/identity material in those chapters. No generated artwork or external templates were used.

`src/data/local-project-images.json` records each source filename, destination, chapter, English alt text and source SHA-256. The import script reads PNGs and writes only WebP files under `src/assets/projects/`. Original dimensions, aspect ratios and embedded ICC profiles are retained; WebP quality is 93, method 6. Total source size: 112,593,203 bytes; optimized master size: 16,561,326 bytes (85.3% reduction).

Astro generates responsive WebP derivatives at build time: 480/800/1200/1920 px for home and case images; 480/800/1200 px for Work/related cards. Existing smaller sizes remain available for Shots and other previews. Home/case/card derivatives explicitly use quality 93. The cover containers retain their existing dimensions and use `object-fit: contain` to show the complete original composition. On narrow screens this leaves background space within the existing viewport-height home cards.

Removed superseded `fara/photography.webp` and `morant/positioning.webp`. Fara references in Shots, the floating strip and Journal now use the current development-page image. The unrelated Hakea sample and its assets remain intact. The previous Figma import manifest remains historical; this refresh uses the local manifest.

## Reproduce

With Pillow installed:

```sh
python3 scripts/import-local-images.py /path/to/Portfolio
npm ci
npm run check
npm run build
```

The importer checks source SHA-256 values before and after conversion and verifies decoded WebP dimensions. To intentionally replace the source set again, review and update the manifest first.

## Verification

- Astro check: 0 errors, 0 warnings, 0 hints.
- Production build: 11 pages; 459 optimized image transformations.
- Chrome at 1440×900 and 390×900: home, Work, all four cases, Shots and Journal return 200, with no broken sourced images, horizontal overflow or JavaScript errors.
- Verified responsive `srcset` and `contain` on home, Work and related-project covers.
- Verified home → Kestrel → browser Back, and Shots preview open/Escape close.
- Inspected desktop/mobile screenshots of Work, home and the Alcove case. Original source checksums and all 83 optimized master dimensions verified.
