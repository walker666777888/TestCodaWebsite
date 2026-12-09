---
name: CODA
description: Citizen Of Digital Age. A software studio drawn as a transit network.
colors:
  signal: "#c8f031"
  signal-ink: "#0c1120"
  line-cobalt: "#2b59ff"
  line-vermilion: "#ff4b2b"
  line-violet: "#7b5cff"
  line-magenta: "#ff4fa0"
  line-amber: "#ffb21e"
  line-jade: "#12b886"
  on-line-light: "#ffffff"
  on-line-dark: "#0c1120"
  danger: "#c92a0e"
  ground: "#eef1f5"
  ground-2: "#e2e7ee"
  card: "#ffffff"
  station: "#ffffff"
  ink: "#0c1120"
  ink-2: "#474f62"
  ink-3: "#5d6579"
  rule: "rgb(12 17 32 / 0.12)"
  rule-strong: "rgb(12 17 32 / 0.22)"
  ground-dark: "#090c17"
  ground-2-dark: "#111628"
  card-dark: "#141a2e"
  station-dark: "#090c17"
  ink-dark: "#eef1f7"
  ink-2-dark: "#a6adc0"
  ink-3-dark: "#7d859b"
  rule-dark: "rgb(238 241 247 / 0.1)"
  rule-strong-dark: "rgb(238 241 247 / 0.2)"
  danger-dark: "#ff7a5c"
typography:
  display:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 8.4vw, 9.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8vw, 7rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.6vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body-lead:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Noto Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  tile: "3px"
  stamp: "6px"
  row: "12px"
  field: "16px"
  pass: "24px"
  panel: "28px"
  form-card: "32px"
  panel-lg: "36px"
  pill: "9999px"
spacing:
  gutter: "clamp(1rem, 4vw, 3.5rem)"
  section: "clamp(5rem, 10vw, 9rem)"
  section-lg: "clamp(6rem, 14vw, 12rem)"
  nav-height: "4.5rem"
  touch: "44px"
  control: "48px"
  control-lg: "56px"
  map-grid: "56px"
components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-signal-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.line-cobalt}"
    textColor: "{colors.on-line-light}"
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  line-badge:
    typography: "{typography.code}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
    height: "24px"
  line-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "24px 16px 12px"
  line-panel:
    textColor: "{colors.on-line-light}"
    rounded: "{rounded.panel-lg}"
    padding: "48px"
  work-card:
    backgroundColor: "{colors.ground-2}"
    rounded: "{rounded.panel}"
  form-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.form-card}"
    padding: "32px"
  citizen-pass:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pass}"
  departures-board:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.panel}"
    padding: "24px"
---

# Design System: CODA

## Overview

**Creative North Star: "The Network Map"**

CODA is drawn as a transit network for a business. Every service is a coloured line; the lines run on a cool map ground, interchange at one station (CODA.), and carry the visitor from the hero to the terminus at Contact and the departures board in the footer. The system is a wayfinding system first: thick rounded strokes, white-ringed station dots joined dot to dot, pill-shaped line badges, and one reserved signal colour that only ever marks the way forward.

Density is generous at the type level (monumental, heavy display headlines against small, calm body text) and loud at the colour level: the six line colours do not tint things, they own whole panels and bands. Everything that is not a line is ink on paper (or paper on ink in dark mode, and in the inverted People band). Motion is part of the material and is allowed to be playful: lines draw themselves, stations pop with a back-out overshoot, buttons lean on an elastic, trains run, and the scroll lights a route rail. All of it stops for reduced motion.

Light and dark are equal citizens. Light is cool paper with navy ink; dark is deep ink-navy with near-white ink. The six line colours hold the same values in both themes.

**Key Characteristics:**
- Map ground plus six saturated line colours that fill full panels and bands, never pastel tints.
- Chartreuse signal reserved for primary-action controls and text selection.
- Strokes and connectors routed at 0, 45 and 90 degrees with rounded joins; rails run dot to dot.
- Station dots: heavy ink ring, station fill, line colour arriving when "lit".
- Pills everywhere controls live; large soft radii on surfaces.
- Noto Sans Black (800 resolves to 900) for display, Noto Sans for reading, Geist Mono for codes. Noto Sans stands in for Segoe UI so every platform matches the Windows look.
- Flat by default; shadows only on things that float or can be picked up.

## Colors

A cool, nearly colourless map carrying six full-strength transit lines and one fluorescent signal.

### Primary
- **Wayfinding Chartreuse** (signal): primary-action controls only: "Start a project" (hero), "Start a build" (mobile menu), "Send to CODA", and the departures board's "Reserve your seat on the next build". Also the `::selection` highlight. Always paired with Signal Ink text.

### Secondary (the six lines)
- **Cobalt** (line-cobalt, L1 Web Platforms): also the global focus ring and the hover fill of the ink button.
- **Vermilion** (line-vermilion, L2 AI & LLM): the full stop in the CODA. wordmark, the input caret and the SAMPLE stamp border.
- **Violet** (line-violet, L3 Design Systems): fills the first marquee band.
- **Magenta** (line-magenta, L4 Brand Identity).
- **Amber** (line-amber, L5 SEO & Growth): fills the second marquee band.
- **Jade** (line-jade, L6 Full-Stack): also the "live" pulse dot, the "Boarding" status and the form success check.

Each line declares the text colour that sits on it: white (on-line-light) on cobalt and violet; Signal Ink (on-line-dark) on vermilion, magenta, amber and jade. Line badges invert this pair on a line surface (on-colour fill, line-colour text).

### Neutral
- **Map Paper** (ground) / **Night Map** (ground-dark): page ground, nav when scrolled, mobile menu, loader, citizen-pass fronts, route-rail pill.
- **Paper Recess** (ground-2): work media wells and portrait wells.
- **Card White** (card) / card-dark: the contact form card.
- **Station White** (station) / station-dark: the fill inside every station dot and train; matches ground in dark so dots read as rings.
- **Navy Ink** (ink), **Slate** (ink-2), **Muted Slate** (ink-3): primary, secondary and tertiary text. Ink also grounds the inverted People band and the departures board.
- **Rule** / **Rule Strong**: hairline borders, unlit rail segments, hatch and map-grid lines (rule); field and outline-control borders and the unlit route-rail track (rule-strong).
- **Danger** (danger / danger-dark): field error text and invalid borders only.

### Named Rules
**The Signal Rule.** Chartreuse marks the primary action. It never fills a panel, a badge, a chart or a decoration. If two things on screen are chartreuse, one of them is wrong.

**The Whole-Panel Rule.** A line colour is used at full strength across a whole surface (panel, marquee band, pass header, pass back, badge, selected chip) or as a stroke or dot. Never tint, fade or gradient-blend a line colour.

**The Declared On-Colour Rule.** Text on a line colour uses that line's declared on-colour, and the pair must pass WCAG AA at the size used, in both themes.

## Typography

**Display Font:** Noto Sans (with ui-sans-serif, system-ui), static weights 300/400/600/700/900 mirroring Segoe UI; no width axis, so font-stretch has no effect
**Body Font:** Noto Sans (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono (with ui-monospace)

**Character:** A heavy, rounded humanist sans at Black weight does the shouting; the same family at Regular reads quietly underneath. The drama comes from the contrast in scale, not from adding weights.

### Hierarchy
- **Display** (800, clamp(4.5rem, 8.4vw, 9.5rem) at 1024px and up / clamp(3.1rem, 11.5vw, 5.6rem) below, 0.92, width 85%): the hero headline only, max 9.5ch on desktop. Wordmark settings (loader, footer CODA up to 29rem at width 80%, -0.065em) use the same face.
- **Headline** (800, clamp(3rem, 8vw, 7rem), 0.88 to 0.95, -0.04em, width 85%): section titles, usually two short lines. Contact runs larger (clamp(3.2rem, 9vw, 8.5rem)); line-panel names clamp(2.6rem, 7vw, 6rem); Philosophy subheads clamp(2.2rem, 4.6vw, 4rem).
- **Statement** (700, clamp(2.1rem, 5.6vw, 5.4rem), 1.02, width 90%): the philosophy manifesto, max 22ch. Marquee words use the same register (700, clamp(2.2rem, 6vw, 5.2rem)).
- **Title** (700, clamp(1.7rem, 3.2vw, 2.6rem), 1.05): principle titles; **Title small** (700, 1.5rem): work captions, route stops, pass names (1.65rem).
- **Body lead** (400, 1.125rem, 1.625, ink-2): section intros, 34 to 38ch.
- **Body** (400, 1rem, 1.6): running text, at most 48ch.
- **Label** (600, 0.95rem, -0.01em): buttons; nav links 500 / 0.92rem.
- **Code** (600, 0.7rem, 0.12em): line codes (L1 to L6), station codes, departure times, the loader counter.

### Named Rules
**The Codes-Only Mono Rule.** Geist Mono is for codes and measurements: line codes, station codes, departure times, the loader counter. It is not a voice for headings, body or section labels.

**The Heavy Display Rule.** Every display and headline setting uses Noto Sans at 700 to 800 (rendering as Bold or Black), negative tracking (-0.025em to -0.065em) and leading under 1.05. The font-stretch values in the markup are inert with this font.

## Layout

Single long page, full-bleed sections with a fluid side gutter (spacing.gutter) instead of a fixed container; reading measures are set with ch caps on each text block. Section rhythm is spacing.section top and bottom, spacing.section-lg for Philosophy. The nav is a fixed 4.5rem bar that gains a hairline rule and ground fill once scrolled.

Breakpoints are Tailwind's: 640 (route stops go horizontal), 768 (nav links, 12-column work grid, draggable People spread), 1024 (full-bleed hero map, horizontal pinned line-panel ride, route-rail pill), 1280 (hero line legend). Below 1024 the hero stacks copy above a map block and the line panels become sticky stacked cards offset by 0.9rem each.

Work uses an asymmetric 12-column grid (7/5, 5/7) with staggered vertical offsets. Philosophy is a 5fr/7fr split with a sticky left column. The People band inverts to an ink ground. The footer pairs a closing line and links with the departures board (5fr/6fr), above a full-width wordmark. Touch targets are at least 44px; primary controls 48px, full-width CTAs 56px. The hero map sits on a 56px map grid with a radial fade.

## Elevation & Depth

Flat and tonal. Depth comes from colour (full line panels and bands over paper), hairline rules, the ground-2 recess, the inverted ink band, and a 95%-opacity ground behind overlays on busy maps (legend, work captions). There is no blur and no glass.

### Shadow Vocabulary
- **Held object** (`box-shadow: 0 24px 50px -20px rgb(0 0 0 / 0.55)`): the draggable citizen passes, both faces.
- **Floating rail** (`box-shadow: 0 10px 30px -12px rgb(0 0 0 / 0.35)`): the route-rail pill fixed to the left edge.

### Named Rules
**The Float-Only Shadow Rule.** A shadow means the object is detached from the page: draggable passes and the fixed route-rail pill. Panels, cards, buttons, the board and the nav stay flat.

## Shapes

Two families: pills for anything you press, toggle, read as a code, or ride (buttons, chips, badges, theme toggle, route-rail pill, tooltips, stations, trains), and large soft rectangles for surfaces (field 16px, pass 24px, panel and board 28px, form card 32px, desktop line panel 36px). Small inner pieces: 12px board rows and board CTA, 3px split-flap tiles, and the 6px SAMPLE stamp rotated 14 degrees like a rubber stamp.

Lines are thick, round-capped strokes routed at 0, 45 and 90 degrees with rounded corners (14-unit hero lines with corner radius 44 on a 1600-unit map; 16-unit work placeholder routes; 9-unit terminus lines). In content, rails run dot to dot: each segment spans one station centre to the next (6px wide, 4px in the route rail) over an unlit rule track, and lights in its station's line colour. Stations are circles with a heavy ink ring (5 to 6px on 24 to 32px dots, 3px on the 16px route-rail dots) around station fill. Dotted strokes mean "planned"; a dashed ring is an unbuilt station; the 45-degree hatch marks unbuilt media. Off-grid angles at rest are limited to the marquee bands (-3 and +2 degrees) and the loose -3 to +3 degree tilt of draggable passes, which straighten when touched.

## Components

### Buttons
Tactile, magnetic pills.
- **Shape:** full pill, 48px tall, 24px horizontal padding; 44px in the nav, 56px full-width in the form and mobile menu.
- **Signal:** chartreuse with Signal Ink; primary actions only.
- **Ink:** ink fill with ground text; secondary CTA (nav "Start a build").
- **Outline:** rule-strong border with ink text; hover border goes ink.
- **Hover / Focus:** a fill wipes up from below over 500ms on the expo ease (ink for signal and outline, cobalt for ink) while the label crossfades (signal text on ink, ground on ink, white on cobalt). On fine pointers the pill leans toward the cursor on elastic.out(1, 0.4) over 0.6s (25% x / 35% y of the offset; label 10% / 12%). Active scales to 0.97. Focus is the global 2px cobalt ring at 3px offset.
- **Text link:** ink label plus an arrow icon that nudges diagonally on hover.

### Chips
- **Style:** line chips in the contact form: 44px pill, rule-strong border, a 10px line-colour dot, 0.875rem medium text.
- **State:** selected fills with the line colour, border matches, text and dot switch to the line's on-colour; `aria-pressed` carries the state.

### Line Badges
Pills carrying a line code in Geist Mono semibold: line-colour fill with on-colour text (hero legend, work captions, departures board), or inverted on a line surface (on-colour fill, line-colour text) on panels and pass headers.

### Cards / Containers
- **Line panel:** a full line-colour surface (28px, 36px on desktop), 24/36/48px padding, the huge line code as a 14%-opacity ghost bottom-right, and four stops joined dot to dot by 6px on-colour rails with 24px ring stations at the foot.
- **Work card:** ground-2 well with hatch and rule border, 28px radius; caption on a 95% ground chip; a 48px ink circle with an arrow turns 45 degrees on hover. Placeholder routes draw a built (solid) then planned (dotted) segment to a dashed station.
- **Form card:** card surface, rule border, 32px radius, 20/32px padding.
- **Citizen pass:** 5:7 card on ground, 24px radius, full line-colour header strip with "Citizen pass" and an inverted badge, portrait well with hatch and initials, rotated SAMPLE stamp, mono MRZ footer. Flips in 3D to a full line-colour back. Draggable with spring return (stiffness 300, damping 22). Carries the held-object shadow.

### Inputs / Fields
- **Style:** transparent field, 1px rule-strong border, 16px radius, floating label inside (24px top padding), vermilion caret.
- **Focus:** border goes to ink; hover goes to ink-3.
- **Error:** border and message in danger, message below the field with `role="alert"`.

### Navigation
CODA. wordmark (Noto Sans 800, 1.65rem, width 85%, vermilion full stop) left; Noto Sans 500 links in ink-2 that turn ink on hover while a 6px line-coloured dot grows in beneath the label (ease-out); 44px outline theme toggle and ink "Start a build" right. Mobile: a 44px ink circle opens a full-screen ground sheet that wipes down, listing Noto Sans 2.6rem links with line dots, and the signal CTA at the foot.

### Route Rail (signature)
At 1024px and up, a small floating pill (32px wide, ground fill, rule border, floating-rail shadow) fixed to the left edge holds one 16px station per section on a 4px rule-strong track. Each segment fills in the next section's line colour as you scroll, the current station scales to 1.25, and an ink pill tooltip names it. It doubles as section navigation.

### Network Map (signature)
The hero map: thick line strokes that draw in on load (power3.inOut), ink-ringed stations and the CODA. interchange pill that pop in on back.out, and capsule trains (station fill, ink outline) running the lines until the hero leaves the screen. The Contact terminus repeats the six lines arriving at an ink buffer bar that springs up on back.out.

### Marquee
Two full-bleed bands, violet tilted -3 degrees and amber tilted +2 degrees, crossing each other. Each carries a row of Noto Sans 700 words separated by hollow ring stations; speed follows scroll velocity and direction follows scroll direction.

### Departures Board (signature)
In the footer, a dark board (ink ground, near-white text, 28px radius, 10% white ring) lists the next three "departures": time, line badge, split-flap destination (3px tiles that riffle and land on back.out), and status ("Boarding" in jade). It flips over every 4.2s while in view and holds still for reduced motion. Its CTA is a full-width 12px-radius signal row. Below the board, the CODA wordmark's letters stretch toward the pointer and settle on an elastic, and the full stop is a station you can click to switch line colour.

## Do's and Don'ts

### Do:
- **Do** give every service its line colour at full strength, as a panel, band, stroke, badge or dot, and keep the L1 to L6 mapping fixed in both themes.
- **Do** reserve chartreuse (signal) for the single primary action on screen.
- **Do** route new connectors at 0, 45 and 90 degrees with round caps and joins, run rails dot to dot, and mark stations with a heavy ink ring around station fill.
- **Do** use pills for every pressable control and line code; use 16 to 36px radii for surfaces.
- **Do** set headlines in Noto Sans 800 with tight negative tracking and leading under 1.
- **Do** define both themes for any new colour, and verify each line-colour and on-colour pair passes WCAG AA at the size used.
- **Do** keep touch targets at 44px or more and ship a reduced-motion path for every animation.

### Don't:
- **Don't** use chartreuse for decoration, badges, charts or a line.
- **Don't** tint, fade or gradient a line colour.
- **Don't** add shadows to panels, cards, buttons, the board or the nav; shadow is for floating or draggable objects.
- **Don't** use Geist Mono for headings, body or section labels; it is for codes and measurements.
- **Don't** tilt elements off the 0/45/90 grid at rest beyond the marquee bands and the loose citizen passes.
- **Don't** add blur, glass or translucency beyond the 95% ground behind overlays on busy maps.
