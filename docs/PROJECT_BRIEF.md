# AD² — Project brief
Status: agreed requirements, 2026-12-07. Visual details pending audit and approval.

AD² is Dmitriy Antipin's personal professional portfolio, not a studio website. Target domain: ad2.design. English only; no Russian localization in initial scope. Build independently of Framer to avoid recurring platform costs. Reference: https://monica-ellis.framer.website/ — visual and interaction inspiration, not a source of proprietary code or assets.

## Site
- Home: introduction and selected work.
- Works: staggered cards by default. The header holds the view switcher on the right on desktop and centered on mobile. Full screen displays the same project sequence as the homepage and hides the Works heading.
- Case study: individual color theme based on each specific project, not industry. Shared layout, type, navigation and motion; theme-aware text, borders and footer. Links to project publications on Behance and Dprofile are standard; Live Website optional. Hide missing links; external links open in new tabs.
- Space: a gallery of the owner's interface work on a sphere. It opens on a wide view with the Space heading and a drag hint in the desktop header or beside the heading on mobile. The sphere slows to a gentle rotation until the visitor interacts. Drag or swipe to pull back and rotate in any direction, or use the arrow keys. After the gesture, the sphere slows down and frames one image at the center. The centered frame is the enlarged view, with the project name and direct link aligned to the page gutters.
- About, Contact, Journal, individual Article, Privacy and 404 retained.
- Remove Archive and Careers. Space includes a redirect from the previous gallery URL.
- Works = experience; Space = visual craft; Journal = expertise.

## Visual direction
Keep the reference's neutral global palette as direction, with individual project background palettes. Exact colors must be measured and approved. AD² brand mark, final typeface and art direction remain open. Manrope rejected as too generic; choose expressive fonts with free commercial web embedding license, verify license, prefer WOFF2 and variable fonts. Cyrillic not required. Shared responsive typography across breakpoints and optical adjustment by font metrics.

Use 4 px for compact spacing and an 8 px step for responsive section spacing. The spacing reference lists values used as fixed gaps or responsive bounds. Gutters are 16 px below 1200 px and 20 px from 1200 px. Grid alignment, media geometry and device safe areas follow their own measurements. [Spacing in Figma](https://www.figma.com/design/esfyN76ZzY52xo8oshWCYl/AD%C2%B2-Typography?node-id=54-2)
Seamless page transitions are mandatory; reproduce the perceived continuity through original implementation. Integrate Space and case color transitions into the same motion language. Reduced motion support and responsive testing required. A circular cursor blends over the page using Exclusion for mouse input with motion enabled.
