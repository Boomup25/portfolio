---
name: Colin Harrison Portfolio
description: A glass circuit H introduces Colin's engineering portfolio on a cool white page.
colors:
  ink: "#10141e"
  muted: "#4b586e"
  line: "#d6dfec"
  paper: "#f7f9fc"
  accent: "#164ee8"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(4.2rem, 7.55vw, 6.8rem)"
    fontWeight: 770
    lineHeight: 0.99
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2.125rem, 4vw, 3.625rem)"
    fontWeight: 740
    lineHeight: 1.13
    letterSpacing: "-.04em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.75rem)"
    fontWeight: 720
    lineHeight: 1.24
    letterSpacing: "-.03em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(1rem, 1.25vw, 1.125rem)"
    lineHeight: 1.68
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: ".925rem"
    fontWeight: 650
    letterSpacing: "-.015em"
rounded:
  preview: "16px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(22px, 6.25vw, 96px)"
  section-space: "clamp(68px, 8vw, 116px)"
components:
  button-work:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "100px"
    padding: "0 25px"
  button-touch:
    textColor: "{colors.ink}"
  button-talk:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 21px"
  button-email:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
  motion-control:
    rounded: "{rounded.circle}"
    size: "44px"
  navigation:
    typography: "{typography.label}"
  glass-fallback:
    rounded: "{rounded.circle}"
---

# Design System: Colin Harrison Portfolio

## Overview

**Creative North Star: "Folded optical glass"**

The Harrison Software circuit H turns beside Colin’s name. Visitors can switch to the folded glass C. Moving the pointer changes how both forms catch the light.

Clients can see what each application does. Hiring teams can scan the technology list directly beneath that description. Both can open the software or reach Colin by email.

**Key Characteristics**

- A two-line name with a sapphire full stop
- Five project previews and a working demonstration of Agent Command Center
- One glass monogram at a time, each with a still alternative

## Colors

### Primary

Sapphire marks the work action, links and focus rings. The contact section expands that accent into a blue gradient and switches to white for its heading and focus rings.

### Neutral

Use ink for names and headings, muted slate for supporting text and fine blue-gray lines between sections. Cool paper keeps white highlights visible.

## Typography

Manrope variable supplies the entire hierarchy. The name uses the tightest leading. At 1050px and below it scales to 7.8vw, then at 760px and below to `clamp(3.5rem, 15vw, 5rem)` with 1.02 leading. Use balanced headings, a 56ch limit for project descriptions and 68ch for services and biography copy.

## Layout

Center sections within 1240px. The hero splits 46/54, evens out at 1050px and places the glass below the actions at 760px. Services, skills and biography share a 36% first column until 800px. The two-column gallery stacks at 700px. At 600px and below, keep 22px gutters.

## Elevation & Depth

**The Glass Rule.** Keep the sculpture in the hero and let its blue light reappear in the translucent header and numbered steps.

The header uses a 22px backdrop blur where supported. A blurred ellipse grounds the sculpture. Give screenshots a long blue shadow and a short contact shadow. Leave descriptions on the page.

## Shapes

Use pills for filled actions and circles for the portrait, step numbers and playback control. Clip each project background to a 16px radius. The screenshot inside has smaller corners and stays aligned to the top of its crop.

## Components

- **Navigation** pairs the Harrison circuit mark with centered links and an ink contact action. At 800px the sticky header shrinks from 80px to 68px. Escape closes the menu and returns focus to the toggle.
- **Hero** pairs a filled work link with a plain contact link. The WebGL scene starts paused for reduced motion. Show the play or pause button only when the scene is ready. Default to the circuit H. Preserve playback preferences when switching to the C. Both marks have static fallbacks.
- **AI workflow** shows a sample task. Visitors can change the code to see why a new commit requires fresh QA and review. The demo never connects to production.
- **Projects** use a single action per screenshot and title. An outward arrow opens a verified live app. An expand icon opens the original screenshot in a native dialog with zoom, Escape and focus return. Hover shifts the title to sapphire. With motion enabled the screenshot also lifts and enlarges slightly over 620ms.
- **Contact** pairs a white email action with a visible address. Keep both usable from the keyboard.

## Do's and Don'ts

### Do:

- **Do** preserve the 3px focus outline and 4px offset.
- **Do** retain the original portrait and four project screenshots from `d78a0f2` when restyling their frames.

### Don't:

- **Don't** require motion or a mouse to explore the work.
- **Don't** replace the software previews with generated imagery.
