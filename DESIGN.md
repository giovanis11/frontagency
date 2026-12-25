---
name: Front
colors:
  blue: "#2049f5"
  ink: "#101117"
  muted: "#555b69"
  paper: "#f5f6fa"
  line: "#dce0ea"
  white: "#ffffff"
  field: "#21232c"
  portfolio: "#0e1426"
  planner: "#173dde"
typography:
  display:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "clamp(54px, 6.35vw, 96px)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  field: "8px"
  preview: "18px"
  action: "100px"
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

Inter uses local Greek and Latin files. Keep the starting price together on the final line.

## Layout

Center content up to 1320px. The hero splits 54% and 46%. The navigation collapses at 950px. The portfolio pairs a large preview with its project summary. Below 951px the summary moves under the preview. The hero stacks at 760px.

## Elevation & Depth

The mark follows the pointer on hover-capable devices with motion enabled. A soft shadow lifts each project screenshot above its tinted backdrop.

## Components

The quote action selects the relevant service in the footer. Three illustrated cards compare websites, apps and e-commerce. Additional services expand on the business page. The form prepares a draft for the visitor to send.

The Athens illustration in `assets/athens.webp` is original ImageGen artwork. WebP previews are scaled copies of the supplied JPEGs. The glass initial in `assets/front.webp` and the three illustrations in `assets/services.webp` are original ImageGen artwork. The three JPEG screenshots in `assets/projects/` come from the original Front repository at `a2c57af`.

## Do's and Don'ts

- Check both languages at phone widths.
- Avoid adding unconfirmed package prices.
