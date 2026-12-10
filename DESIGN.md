---
name: EverRoof
description: Modern, trustworthy local roofing service in Boca Raton, FL (fictional demo).
colors:
  graphite: "#2b2d31"
  brick: "#9e3d2b"
  brick-dark: "#7f3022"
  brick-light: "#e8896f"
  off-white: "#faf8f5"
  sand: "#efeae4"
  gray: "#5c5f66"
typography:
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(40px, 6vw, 64px)"
    fontWeight: 500
    lineHeight: 1.1
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: "Source Sans 3, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "4px"
  md: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "48px"
  4xl: "64px"
  5xl: "96px"
  6xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.sm}"
  button-primary-hover:
    backgroundColor: "{colors.brick-dark}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.sm}"
---

# Design System: EverRoof

> **Status: implemented and reviewed (phase 6).** The redesign is in the code on `redesign/explore` and this file is the source of truth for it. Still pending: the review on the Vercel Preview.

## Overview

**Creative North Star: "The Calm Roofline"** _(recommendation; the name was not part of the approved direction)_

EverRoof should read as a local crew that shows up on time and explains the work plainly. The page is photo-led: split sections let the roofs carry the story while the copy stays short. Not every section has a photo column (Services, Testimonials and Contact do not). Layout is quiet and hairline-based. Depth comes from 1px rules and tonal surfaces, not from shadows or cards. Motion confirms an action or reveals content and never decorates.

Trust is carried by honesty rather than decoration. A demo banner, a gallery notice and the "Example customer · AI-generated portrait" labels stay visible from the first paint. Phone and contact appear early and repeat through the page.

**Key Characteristics:**

- Photo-led split layouts where a section has a photo.
- One accent (brick), reserved for actions, links and step numbers (two exceptions: the demo banner border and the How we work progress line).
- 1px hairlines instead of shadows and cards.
- Restrained, purposeful motion that respects reduced-motion preferences.
- Visible labels for demo content and illustrative imagery.

## Colors

A warm neutral base with graphite text and a single brick accent. The palette is the existing one, kept as is, and every value below is defined in `src/app/globals.scss`.

### Primary

- **Brick** (`#9e3d2b`): the only accent. Used for primary buttons, links and step numbers. Never for decorative fills.
- **Brick Dark** (`#7f3022`): hover and pressed state for brick actions.

### Secondary

- **Brick Light** (`#e8896f`): accent for use only on graphite backgrounds.

### Neutral

- **Graphite** (`#2b2d31`): body text and headings on light surfaces.
- **Off-White** (`#faf8f5`): page background.
- **Sand** (`#efeae4`): alternate section background and card-free tonal blocks.
- **Gray** (`#5c5f66`): secondary text, captions and labels.

### Contrast _(WCAG ratios computed from the front matter values, 2026-12-09)_

- Graphite on off-white: 13.0. Gray on off-white: 6.0. Gray on sand: 5.4.
- Brick on off-white: 6.3. Brick on sand: 5.6.
- Off-white on brick: 6.3. Off-white on brick dark: 8.4.
- Brick light on graphite: 5.4.

### Named Rules

**The One Accent Rule.** Brick appears only on actions, links and step numbers. If a screen has more brick than that, something is decorative and should become neutral. _Exceptions:_ the DemoBanner has a brick bottom border, because it makes the demo notice stand out; the How we work progress line (`StepsLine`) is brick, because it marks progress through the numbered steps.

**The Brick-On-Graphite Ban.** Brick on graphite measures 2.1 and is forbidden. On graphite, use brick light.

## Typography

**Headline Font:** Newsreader, replacing Merriweather, with Georgia and serif fallback.
**Body Font:** Source Sans 3, with Arial and sans-serif fallback.

**Character:** A text serif for headings that feels editorial and steady, paired with a plain humanist sans for body copy that reads clearly on phones.

### Hierarchy

- **Hero h1** (500, `clamp(40px, 6vw, 64px)`, line-height 1.1): the first line of the page only.
- **Headline** (500, 44px, line-height 1.25, scale step 5 of 1.25): section headings.
- **Title** (500, 28px, line-height 1.25, scale step 3): card and step titles.
- **Subtitle** (400, 22px, line-height 1.4, scale step 2): intro lines under headings.
- **Body** (400, 18px, line-height 1.6): running text. Keep line length at 65–75ch.
- **Label** (600, 14px, letter-spacing 0.04em): form labels and captions. _(recommendation; not in the approved direction)_

### Named Rules

**The Plain Body Rule.** Body copy stays in Source Sans 3 at 18px. Serif appears only in headings, never in buttons or form fields.

## Layout

Single-column on mobile with 24px inline padding. Container max width 1200px on desktop. Split sections (text | image) switch to stacked on mobile, image second.

Spacing uses a 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section vertical rhythm is `clamp(72px, 10vw, 128px)`.

## Elevation & Depth

Flat. No shadows. Depth comes from 1px hairlines in graphite at low opacity and from tonal changes between off-white and sand. Shadows are not used at rest or on hover.

## Shapes

Small, not soft. Cards and image frames use an 8px radius. Buttons, badges and inputs use 4px. Images may be cropped with the same radius so the frame stays consistent.

## Components

### Buttons

- **Shape:** 4px radius.
- **Primary:** brick background, off-white text.
- **Hover / Press:** brick dark background. 150ms, `cubic-bezier(0.4, 0, 0.2, 1)`. No transform.
- **Focus:** the global 3px brick outline with 2px offset (already in `globals.scss`).

### Links

- Header menu links are graphite and turn brick on hover.
- Other links and actions use brick (brick light on graphite). The hero's secondary link keeps graphite text with a brick underline.
- Same focus outline as buttons (brick light in the footer).

### Cards / Containers

- **Corner:** 8px.
- **Background:** off-white or sand.
- **Border:** 1px hairline, graphite at low opacity.
- **Shadow:** none.

### Step Markers (How we work)

- Step numbers in brick. The connecting line draws on scroll over the static hairline rail: Motion `useScroll` bound directly to `scaleY`, with no spring (small client component). The line is decorative only; the step text must read correctly with the line absent.
- The How we work photo is not sticky.

### Footer

- Compact: brand with tagline, contact channels and the demo line. No navigation column.

### Badges and Notices

- **Demo banner, gallery notice, testimonial labels:** static. Never animated, hidden or delayed. Mark each one clearly as an example.
- Testimonial labels ("Example customer · AI-generated portrait") are neutral gray text, not brick.

### Imagery

- Residential roofs: clay tile and metal. Warm natural light.
- No identifiable people or brands. _Exception:_ AI-generated portraits in Testimonials, always labeled as such on each item.
- Photos are marked as illustrative: the hero and How we work photos have an "Illustrative photo" caption, the Gallery grid has one notice for the whole set, and the Gallery lightbox captions each photo "Illustrative photo · …". Image licenses go in `CREDITS.md`.

## Motion

Motion confirms and reveals. It never decorates. Library: Motion (Motion for React) only. GSAP was considered and will not be used.

- **Hover and press:** 150ms, `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Mobile menu and lightbox:** 250ms, same curve.
- **Section entrance (`Reveal`):** fade plus `translateY(16px)`, 500ms, stagger 60ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Used on: Services, How we work (steps and photo), the Gallery grid and the Contact form panel.
  - Never used on: the hero, DemoBanner, demo notices, Testimonials, the Contact intro or the footer.
- **Signature moment:** scroll-drawn line through the "How we work" steps.
- **Hero image:** never starts at opacity 0. It must be visible on first paint (protects LCP).
- **Reduced motion:** with `prefers-reduced-motion: reduce`, `Reveal` only fades (no movement), the How we work line is hidden and smooth scrolling is off.

### Named Rules

**The Confirm-Don't-Decorate Rule.** An animation must answer a user action or reveal new content. If removing it changes nothing the visitor needs, remove it.

## Do's and Don'ts

### Do:

- **Do** pair a photo column with a short text column where a section has a photo; not every section needs one.
- **Do** keep brick to actions, links and step numbers.
- **Do** show phone and contact early and again near the end of the page.
- **Do** mark photos as illustrative (captions on the hero, How we work and lightbox photos; one notice for the Gallery grid) and list each license in `CREDITS.md`.
- **Do** keep demo banners and example badges visible and unanimated.

### Don't:

- **Don't** use brick on graphite (contrast 2.1).
- **Don't** add shadows or drop cards to create depth.
- **Don't** use the "centered title + three cards" pattern for sections.
- **Don't** invent testimonials, ratings, licenses, insurance, warranties, prices or lead times.
- **Don't** add looping or autoplaying motion; motion only responds to the visitor (hover, tap, scroll) or reveals content.
- **Don't** start the hero image at opacity 0; it must be visible on first paint (LCP).
