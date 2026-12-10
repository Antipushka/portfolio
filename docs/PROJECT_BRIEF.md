# AD² — Project brief
Status: agreed requirements, 2026-12-07. Visual details pending audit and approval.

AD² is Dmitriy Antipin's personal professional portfolio, not a studio website. Target domain: ad2.design. English only; no Russian localization in initial scope. Build independently of Framer to avoid recurring platform costs. Reference: https://monica-ellis.framer.website/ — visual and interaction inspiration, not a source of proprietary code or assets.

## Site
- Home: introduction and selected work.
- Works: curated complete cases; deliberately limited quantity.
- Case study: individual color theme based on each specific project, not industry. Shared layout, type, navigation and motion; theme-aware text, borders and footer. Links to project publications on Behance and Dprofile are standard; Live Website optional. Hide missing links; external links open in new tabs.
- Shots: visual feed exclusively of owner's work; images, details, concepts, unused work and motion. A shot need not have a full case. If it does, provide View project; support multiple shots per case and optional related shots on case pages. No inspiration/third-party gallery, no initial filters. Preview interaction and grid to be designed.
- About, Contact, Journal, individual Article, Privacy and 404 retained.
- Remove Archive and Careers; Shots replaces Archive.
- Works = experience; Shots = visual craft; Journal = expertise.

## Visual direction
Keep the reference's neutral global palette as direction, with individual project background palettes. Exact colors must be measured and approved. AD² brand mark, final typeface and art direction remain open. Manrope rejected as too generic; choose expressive fonts with free commercial web embedding license, verify license, prefer WOFF2 and variable fonts. Cyrillic not required. Shared responsive typography across breakpoints and optical adjustment by font metrics.

Use a 4 px base unit for margins, padding and gaps. Round responsive spacing to the nearest 4 px. Gutters are 16 px below 1200 px and 20 px from 1200 px. Grid alignment, media geometry and device safe areas follow their own measurements. [Spacing in Figma](https://www.figma.com/design/esfyN76ZzY52xo8oshWCYl/AD%C2%B2-Typography?node-id=54-2)
Seamless page transitions are mandatory; reproduce the perceived continuity through original implementation. Integrate Shots and case color transitions into the same motion language. Reduced motion support and responsive testing required.
