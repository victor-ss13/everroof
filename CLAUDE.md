@AGENTS.md

# EverRoof: notes for Claude Code

Demo one-page site for a fictional roofing company in Boca Raton, FL. Static export (`output: "export"`), SCSS Modules, no Tailwind.

## Rules
- All site copy in English. Anything that looks like a testimonial, rating, license, insurance or warranty must be visibly marked as an example.
- Never commit or print the WhatsApp number from `.env.local`.
- Reuse the existing tokens in `src/app/globals.scss` and the folder pattern in `src/components/<section>/`.

## Visual refactor (future, after the MVP)
- The visual direction lives in `DESIGN.md` (repo root). Read it before any UI work. Where it names a value, use that value.
- Victor writes all site code by hand. Claude Code does not edit `src/`, styles, components or Next config unless explicitly asked; it handles git, build, checks and docs.
- Commit messages must not include `Co-Authored-By` or `Claude-Session` lines.
- Design skills come from the `frontend-stack` marketplace (see `.claude/settings.json`). The `frontend-stack` router decides which skill leads; follow its rulings when they disagree.
- Motion: CSS first. `motion` (Motion for React) for entrances, hover/press and layout transitions. `gsap` + `@gsap/react` only for a scroll-driven scene, never in the same component as Motion. No Three.js unless a specific scene justifies the weight.
- Every animation respects `prefers-reduced-motion` and must not hurt LCP or cause layout shift.
- Tailwind-only kits (Aceternity UI, Magic UI, React Bits TW variants) are references, not dependencies: port what we use to SCSS Modules + Motion. React Bits components use the TS-CSS variant.
- Review UI changes with `/web-interface-guidelines <files>` before committing.
