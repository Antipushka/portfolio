# AD² — agent instructions

**Mandatory visual authority:** read docs/VISUAL_IMPLEMENTATION_SPEC.md first. Its visual fidelity requirements and current correction workflow override earlier generic reference-inspiration language and initial audit-only sequencing. No unsolicited redesign. Start with evidence and existing-code inventory; correct the Home + Case prototype and stop at visual approval. Do not claim exact matching without comparison.

Read docs/PROJECT_BRIEF.md, docs/TECHNICAL_SPEC.md, docs/ROADMAP.md and docs/REFERENCE_AUDIT.md before changing code. Dmitriy is product owner and art director. Confirm material visual, structural or stack changes through review; do not invent approved decisions. User-facing site is English only; documentation may be English or Russian.

## Typography
- AD² Typography v1.0 is the approved design system. [Figma](https://www.figma.com/design/esfyN76ZzY52xo8oshWCYl/AD%C2%B2-Typography?node-id=0-1) is the source of truth. The implementation is documented in [Typography v1.0](docs/design-system/typography.md).
- Use Inter Tight Variable, the seven semantic text styles and the centralized adaptive size tokens.
- Any component-specific typographic setting requires an agreed and documented exception.
- Keep Figma, code and documentation in sync. Get approval before changing the approved scale or styles.

## Workflow
- Start by inventorying the existing repository and checking environment, branch and git status. Preserve unrelated legacy files; never delete or overwrite them without approval.
- Before implementation, verify reference measurements and current deviations. Inspect https://monica-ellis.framer.website/ using a browser at desktop and mobile sizes; document observed behavior and unknowns. Do not claim unavailable observations.
- Current correction scope is a limited prototype: home, one sample case, seamless navigation and project-specific theme, responsive. No full site until prototype approval.
- Use independent implementation; do not extract proprietary source, assets or paid fonts from the reference. Use original or authorized content only.
- Use the existing `main` branch for approved work. Create additional GitHub branches only when the owner requests one. Keep commits focused and report checks, evidence, and limitations. Production deployment follows the configured `main` workflow.
- Preserve motion quality, accessibility and shared design tokens. Avoid unnecessary dependencies, paid services, backend or platform lock-in.
- Never commit credentials, private customer materials or unlicensed fonts. Do not invent project metrics, client claims or biography.
- Run applicable build, type checks and browser tests; report actual results and failures. Update documentation when approved decisions change.
