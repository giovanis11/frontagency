---
name: Front
colors:
  blue: "#203eee"
  cobalt: "#244cff"
  sky: "#94b4ff"
  ink: "#101117"
  muted: "#555b69"
  paper: "#edf1ff"
  line: "#dce0ea"
  white: "#ffffff"
  field: "#21232c"
  portfolio: "#080c18"
  planner: "#1b39e5"
typography:
  display:
    fontFamily: "Noto Display, Impact, sans-serif"
    fontSize: "min(7.9vw, 120px)"
    fontWeight: 900
    lineHeight: 0.91
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  field: "8px"
  preview: "18px"
  action: "4px"
spacing:
  field: "12px"
  section: "clamp(62px, 7vw, 118px)"
components:
  quote:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.action}"
    padding: "0 25px"
  contact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.action}"
    padding: "0 21px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.white}"
    rounded: "{rounded.field}"
    padding: "{spacing.field}"
  navigation:
    textColor: "{colors.ink}"
  service:
    textColor: "{colors.ink}"
    padding: "22px 0"
---

## Overview

**Front in blue glass**

Front gives Greek businesses a starting price and a direct way to ask for a quote. A single blue glass initial balances the offer.

Client screenshots carry the portfolio. The dark footer groups the contact details and email form.

- Slanted strokes in the mark
- Large Greek headings
- Blue pricing and quote actions

## Typography

Noto Sans Display sets condensed uppercase headlines. Inter handles long text. Both are served locally with Greek and Latin subsets. Keep the starting price together on the final line.

## Layout

Center content up to 1320px. The hero splits 54% and 46%. The navigation collapses at 950px. The portfolio pairs a large preview with its project summary. Below 951px the summary moves under the preview. The hero stacks at 760px.

## Elevation & Depth

Drag the WebGL mark to rotate it. Layers and mesh expose the geometry. The arrow keys rotate it, Enter separates the plates and Home resets it. Devices without WebGL use the static image. A soft shadow lifts each project screenshot above its tinted backdrop.

## Components

The quote action selects the relevant service in the footer. Three illustrated cards compare websites, apps and e-commerce. Additional services expand on the business page. The form prepares a draft for the visitor to send.

The Athens illustration in `assets/athens.webp` is original ImageGen artwork. WebP previews are scaled copies of the supplied JPEGs. The glass initial in `assets/front.webp` and the three illustrations in `assets/services.webp` are original ImageGen artwork. The three JPEG screenshots in `assets/projects/` come from the original Front repository at `a2c57af`.

## Do's and Don'ts

- Check both languages at phone widths.
- Use blues, navy and white throughout. Avoid green accents.
- Avoid adding unconfirmed package prices.
