# AD² Typography v1.0

## Font

Inter Tight Variable is the site family. The official Fontsource package supplies self-hosted WOFF2 files. The Latin normal subset is preloaded and other subsets are downloaded as needed. The CSS variable `--font-family` controls the family throughout the site. Font synthesis is disabled. The original SIL Open Font License 1.1 ships with the site at `/licenses/inter-tight-OFL.txt`.

## Semantic text styles

| Figma style | CSS class | Desktop 1440 px | Tablet 768 px | Mobile 390 px | Line height | Tracking | Weight |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Display / Hero | `.type-display-hero` | 84 | 64 | 48 | 0.8 | −0.04em | 400 |
| Heading / H1 | `.type-h1` | 60 | 48 | 40 | 1 | −0.04em | 400 |
| Heading / H2 | `.type-h2` | 40 | 36 | 32 | 1 | −0.03em | 400 |
| Heading / H3 | `.type-h3` | 24 | 20 | 20 | 1.2 | −0.03em | 700 |
| Body / Regular | `.type-body` | 16 | 16 | 16 | 1.5 | 0 | 400 |
| Label / Regular | `.type-label` | 12 | 12 | 12 | 1.65 | 0 | 400 |
| Label / Overline | `.type-overline` | 12 | 12 | 12 | 1.3 | +0.03em | 700 |

Font sizes are in CSS pixels. Label / Overline uses uppercase. The other styles preserve source casing. Size tokens interpolate linearly between adjacent control widths and hold the end sizes outside the range. The controls use the project's established QA widths and the existing layout breakpoints apply independently.

## Code

- `src/styles/tokens/fonts.css` imports and defines the font family.
- `src/styles/tokens/typography.css` is the single source of size tokens.
- `src/styles/typography.css` defines the seven roles. Body / Regular supplies inherited text and form defaults. Markdown block quotes use Heading / H2.
- Templates apply visual roles independently of HTML heading rank. Use an existing class for new text and keep weights, tracking and line height in the shared stylesheet.

Source of truth [AD² Typography in Figma](https://www.figma.com/design/esfyN76ZzY52xo8oshWCYl/AD%C2%B2-Typography?node-id=0-1).
