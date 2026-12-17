---
name: Versalo
description: Painted Mediterranean storefronts with navy serif headlines and cobalt controls.
colors:
  blue: "#1855df"
  deep: "#103fb1"
  ink: "#102644"
  paper: "#fffcf5"
  sky: "#e7f5ff"
  secondary: "#42526a"
  line: "#dedfd9"
  white: "#ffffff"
  error: "#b22424"
  added: "#176444"
typography:
  display:
    fontFamily: Riviera, Georgia, serif
    fontSize: clamp(3rem, 6.1vw, 6rem)
    fontWeight: 580
    lineHeight: 1.03
    letterSpacing: -0.04em
  headline:
    fontFamily: Riviera, Georgia, serif
    fontSize: clamp(2.15rem, 4.2vw, 4rem)
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.035em
  title:
    fontFamily: Riviera, Georgia, serif
    fontSize: clamp(1.6rem, 2.05vw, 2rem)
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.035em
  body:
    fontFamily: Jakarta, sans-serif
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: Jakarta, sans-serif
    fontSize: 0.94rem
    fontWeight: 700
    lineHeight: 1.6
  navigation:
    fontFamily: Jakarta, sans-serif
    fontSize: 0.95rem
    fontWeight: 600
    lineHeight: 1.6
rounded:
  field: 8px
  panel: 16px
  choice: 26px
  action: 100px
  greeting: 2em
spacing:
  xs: 6px
  sm: 12px
  md: 18px
  lg: 24px
  xl: 30px
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.action}"
    padding: 0 27px
  button-primary-hover:
    backgroundColor: "{colors.deep}"
  button-compact:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.action}"
    padding: 0 21px
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: 0 23px
  button-cart:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.field}"
    padding: 13px 24px
  button-cart-added:
    backgroundColor: "{colors.added}"
    textColor: "{colors.white}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: 11px 14px
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.navigation}"
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.choice}"
    padding: 10px 18px
  choice-selected:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
  greeting:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.greeting}"
    padding: 0.68em 1em
  plan:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
---

# Design System: Versalo

## Overview

**Creative North Star: "Mediterranean shopping street"**

Painted storefronts and small shop objects give Versalo a sunny, familiar setting. The cobalt lettering picks up the color of the awnings. Open sky leaves enough space to read the words.

The same palette carries through quieter tasks. Warm paper separates short passages, pale sky groups the interactive example and dark ink draws attention to pricing.

**Key Characteristics:**

- Painterly scenes with room for live text
- Cobalt italics within navy serif headings
- White speech bubbles paired with real language controls

## Colors

### Primary

Cobalt connects the wordmark symbol, emphasized words, keyboard focus, active selections and primary actions. Deep cobalt marks hover on the primary action and colors text selections.

### Secondary

Brick red pairs an invalid border with an explanation. Bottle green marks an item added to the sample cart.

### Neutral

Navy ink anchors the headings, navigation, product action and pricing panel. Slate softens explanatory copy. Pale stone separates adjacent areas on ivory paper. White keeps floating controls legible over the illustration and isolates the signup fields. Pale sky groups the product example.

**The Selection Rule.** Use a solid cobalt fill and white text for the selected language. Keep the other choices transparent at rest.

## Typography

Source Serif 4 loads locally under the name Riviera. Plus Jakarta Sans loads as Jakarta. The serif headings have close spacing and balanced lines. The sans serif keeps controls and short descriptions easy to scan.

- **Display.** The main heading scales with the viewport. The italic line uses weight 550 and scales to 1.08 times the main size, or 1.05 on phones.
- **Headline and title.** Section headings use the larger scale. Short benefit titles sit closer to the copy and reduce to 1.44rem on phones.
- **Body and label.** Descriptions generally fit within 34ch. Labels sit above the fields, with 6px between each label and its input.
- **Prices.** Use lining, tabular figures for the amount and a smaller sans serif for the billing interval.

**The Emphasis Rule.** Set a short phrase in cobalt italic within a serif heading. Keep supporting text upright.

## Layout

Center navigation and benefit groups within 86% of the viewport up to 1240px. The two large panels stop at 900px. The product image occupies 43% of its panel, and the price occupies 44% of its panel. Allow generous space around both panels, starting at 64px vertically.

- At 1050px and below, widen the main container to 92% and bring the greeting links closer to the edges.
- At 760px and below, use 90% for the main container. Shift the painting below the opening copy. Stack panels in one column up to 460px wide. Pair each benefit with its illustration on the left. Let language choices wrap.
- At 365px and below, trim action padding and hide the arrow in the compact navigation action.

## Elevation & Depth

**The Shadow Rule.** Use soft shadows where controls overlap illustrations or an open menu covers content. Separate panels with color and fine borders.

- Opening actions use a light blue shadow (0 4px 10px #123e6b14).
- Greeting links use a drop shadow (0 5px 8px #17315129) that follows the speech tail.
- The mobile menu casts a low shadow (0 12px 12px #16356814).

## Shapes

Primary and secondary actions have fully rounded ends. The product action and fields share smaller corners. Panel corners clip imagery and colored areas to a common outline. Rotated white bubbles have a short tail pointing toward the nearby storefront.

## Components

### Buttons

The main action uses a cobalt fill and an arrow. The compact navigation version has a 44px minimum height on desktop. The secondary action uses navy text and a play icon on white. Opening actions rise 2px on hover and return on press. The sample cart button changes both label and color when pressed.

### Language choices

A row of text buttons uses a 44px minimum height. Unselected choices turn white on hover. The pressed value identifies the language of the active example.

### Panels

The sample pairs a warm yellow image area with ivory copy. The plan pairs a navy price area with a white form inside a thin outline. On phones, use 30px vertical and 7% horizontal padding for text in both panels.

### Fields

Place a visible label above each input. A narrow gray border turns brick red when invalid. Put the correction directly below the field and focus the first error. On success, move focus to the confirmation. The shared keyboard outline measures 3px with 4px of clearance.

### Navigation

The logo, section links and compact primary action share one row. Links turn cobalt on hover. The mobile menu expands beneath the row. Escape closes it and returns focus to the menu control.

### Greetings

Pair a circular flag with a localized greeting. Hover or keyboard focus straightens the bubble and lifts it 5px at 1.07 scale. Selecting the link opens the example in that language. Respect reduced motion by disabling transitions and smooth scrolling.

## Do's and Don'ts

- Do place type over the quiet part of a painting.
- Do pair each language marker with readable text.
- Do keep keyboard focus visible on every control.

- Don't rely on a flag alone to identify a language.
- Don't communicate a field error by color alone.
- Don't constrain translated product text to a fixed height.
