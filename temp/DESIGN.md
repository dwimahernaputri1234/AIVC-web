---
name: Gourmet Neo-Brutalist System
colors:
  surface: '#fff8ef'
  surface-dim: '#e1d9c9'
  surface-bright: '#fff8ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf3e2'
  surface-container: '#f5eddd'
  surface-container-high: '#efe7d7'
  surface-container-highest: '#eae2d2'
  on-surface: '#1f1b12'
  on-surface-variant: '#4d4633'
  inverse-surface: '#343025'
  inverse-on-surface: '#f8f0df'
  outline: '#7e7761'
  outline-variant: '#d0c6ad'
  surface-tint: '#705d00'
  primary: '#705d00'
  on-primary: '#ffffff'
  primary-container: '#ffd93d'
  on-primary-container: '#725e00'
  inverse-primary: '#e8c426'
  secondary: '#ae2f34'
  on-secondary: '#ffffff'
  secondary-container: '#ff6b6b'
  on-secondary-container: '#6d0010'
  tertiary: '#00696f'
  on-tertiary: '#ffffff'
  tertiary-container: '#16f3ff'
  on-tertiary-container: '#006b71'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe173'
  primary-fixed-dim: '#e8c426'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#554500'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b0'
  on-secondary-fixed: '#410006'
  on-secondary-fixed-variant: '#8c1520'
  tertiary-fixed: '#70f6ff'
  tertiary-fixed-dim: '#00dce7'
  on-tertiary-fixed: '#002022'
  on-tertiary-fixed-variant: '#004f53'
  background: '#fff8ef'
  on-background: '#1f1b12'
  surface-variant: '#eae2d2'
typography:
  headline-xl:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
  headline-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 24px
    fontWeight: '800'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Bricolage Grotesque
    fontSize: 16px
    fontWeight: '500'
    lineHeight: '1.6'
  label-md:
    fontFamily: Bricolage Grotesque
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  container-max: 1280px
---

## Brand & Style

The design system is built for a vibrant, high-energy gourmet snack experience. It fuses the raw, unfiltered energy of Modern Neubrutalism with the artisanal warmth of a premium food brand. The goal is to evoke a sense of "unapologetic flavor" through high-contrast elements, thick strokes, and a playful disregard for traditional soft UI conventions.

The personality is energetic, confident, and tactile. By using heavy black borders and hard-edged shadows, the UI mimics physical packaging and pop-art posters, creating a distinctive shelf-presence in a digital space. This style appeals to a modern audience that values authenticity and bold aesthetic choices over corporate minimalism.

## Colors

The palette is designed to trigger appetite and excitement. 
- **Sun Yellow (#FFD93D)** serves as the primary driver, representing sweetness and sunshine. 
- **Sweet Coral (#FF6B6B)** is reserved for high-impact highlights, such as "Limited Edition" tags or "Buy Now" triggers. 
- **Savory Blue (#4D96FF)** acts as a functional counterpoint, identifying savory product lines or interactive secondary elements.
- **Warm Cream (#F9FAEF)** provides a soft, organic backdrop that prevents the high-contrast black elements from feeling overly clinical or harsh.

All interactive elements must maintain a **2px solid black border** to preserve the neubrutalist character.

## Typography

This design system exclusively utilizes **Bricolage Grotesque** to maintain a cohesive, idiosyncratic voice. 

Headings use the **Extra-Bold (800)** weight to anchor the page with a "loud" visual hierarchy. They should often be paired with a slight negative letter spacing to increase the density and impact of the snack titles. 

Body copy utilizes the **Medium (500)** weight to ensure legibility remains high despite the font's expressive character. Labels and small metadata should be set in **700 weight** and frequently use uppercase styling to mimic the instructional text found on food nutrition labels.

## Layout & Spacing

The layout is governed by a **Bento Grid** philosophy. Content is organized into modular rectangular and square "cells" of varying sizes that snap together to create a structured yet organic mosaic.

- **Desktop:** A 12-column fluid grid with 24px gutters. Bento cards should span 3, 4, 6, or 12 columns.
- **Mobile:** A single-column stack with 20px side margins. 
- **Rhythm:** Spacing follows an 8px base unit. Because of the heavy 6px offset shadows, gutters must be large enough (minimum 24px) to prevent shadows from overlapping adjacent cards, ensuring each "cell" feels like a distinct physical object.

## Elevation & Depth

Depth in this design system is purely graphic, rejecting soft blurs and realistic lighting. 

1.  **The Offset Shadow:** All primary containers and buttons use a **6px x 6px** offset shadow with **0px blur**. The color is always pure black (#000000).
2.  **Interaction States:** When a user hovers over an element, the shadow should decrease to 2px x 2px while the element "pushes" down (translates +4px, +4px). On click/active state, the shadow disappears (0px) and the element sits flush against the background, simulating a physical button press.
3.  **Tonal Layers:** Deep layering is avoided. All cards sit on the same virtual plane above the Warm Cream background.

## Shapes

The shape language is a deliberate mix of extreme roundedness and rigid line work.

- **Cards & Containers:** Utilize a **24px (rounded-3xl)** corner radius. This softens the aggressive nature of neubrutalism and makes the product photography feel more integrated and friendly.
- **Interactive Elements:** Buttons, chips, and tags are strictly **Pill-shaped (rounded-full)**. 
- **Icons:** Should use a heavy stroke weight (2px minimum) with rounded caps to match the typography and border system.

## Components

### Buttons
Primary buttons use the Sun Yellow background with a 2px black border and the 6px hard shadow. Text is centered and bold. On hover, the button "sinks" slightly toward the shadow. Secondary buttons use the Savory Blue or a transparent background with a heavy border.

### Bento Cards
Cards serve as the primary container for product showcases. They must have a 2px black border and the 24px rounded corner. Images inside cards should either be full-bleed or sit within a secondary inset border to create a "picture-in-picture" effect.

### Input Fields
Inputs are rectangular with the same 24px corner radius as cards. They use the Warm Cream background but turn Sun Yellow on focus. The 6px shadow is present even on form fields to maintain the style's consistency.

### Chips & Tags
Used for snack categories (e.g., "Spicy," "Crunchy"). These are pill-shaped, small, and use the Savory Blue accent color to differentiate from primary call-to-actions.

### Lists
Lists are presented as a series of stacked, pill-shaped rows or mini-bento cells, each with its own hard shadow. No dividers; only physical separation via spacing.