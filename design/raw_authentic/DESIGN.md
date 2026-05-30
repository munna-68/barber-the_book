---
name: Raw & Authentic
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#444748'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#705a4c'
  on-secondary: '#ffffff'
  secondary-container: '#f8dac8'
  on-secondary-container: '#755e50'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#171c24'
  on-tertiary-container: '#80848e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#fbddca'
  secondary-fixed-dim: '#dec1af'
  on-secondary-fixed: '#28180d'
  on-secondary-fixed-variant: '#574335'
  tertiary-fixed: '#dfe2ee'
  tertiary-fixed-dim: '#c2c6d2'
  on-tertiary-fixed: '#171c24'
  on-tertiary-fixed-variant: '#424750'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: Chivo
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Chivo
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Chivo
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Chivo
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  label-small:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.0'
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is rooted in the "Raw & Authentic" movement—a rejection of sterile, over-polished digital interfaces in favor of the tactile, grit-filled atmosphere of a neighborhood barbershop. The brand personality is grounded, honest, and communal. It prioritizes the "craft" over the "commodity," celebrating the hand-tooled nature of the trade.

The visual direction leans into **Brutalism** tempered by **Vintage Editorial** sensibilities. It utilizes heavy whitespace to create a sense of focus, allowing high-contrast, grain-heavy photography to do the storytelling. The UI is intentionally unrefined: expect visible grid lines, sharp edges, and textures that mimic vintage paper and industrial steel. It should evoke the smell of talcum powder and leather, the sound of shears, and the weight of a heavy barber chair.

## Colors

The palette is derived from the essential materials of the trade. The background is an off-white **Vintage Paper**, providing a warmer, more human foundation than pure digital white. 

- **Charcoal (#1A1A1A):** Used for primary typography and heavy structural borders.
- **Deep Tobacco (#3D2B1F):** Used for accents, specialized highlights, and secondary containers, evoking aged leather and wood.
- **Razor Silver (#A5A9B4):** A cold, sharp neutral used for dividers, icons, and subtle industrial details.
- **Vintage Paper (#F9F7F2):** The primary canvas, designed to reduce eye strain and provide a tactile, physical presence.

Success and warning states should avoid neon hues, opting instead for deep oxblood reds or muted forest greens to maintain the "Raw" aesthetic.

## Typography

The typographic hierarchy mimics the bold, hand-painted signage of historic storefronts and the technical clarity of service manuals.

- **Headings (Chivo):** Set in bold or extra-bold weights. For a "weathered" look, use tight letter-spacing and occasional all-caps styling. This font represents the "Signage" of the shop.
- **Body Text (Public Sans):** A neutral, institutional sans-serif that remains highly legible against grit-textured backgrounds. It provides the "grounded" voice of the community.
- **Technical/Labels (Space Mono):** Used for metadata, prices, timestamps, and UI labels. The monospaced nature evokes old receipts and service logs, reinforcing the "craft" aspect of the brand.

## Layout & Spacing

The layout philosophy is built on a **Fixed Grid** with high contrast between content and whitespace. The 8px baseline grid ensures a sturdy, mathematical feel, but the high margins prevent the UI from feeling "cramped" or "tech-heavy."

- **Desktop:** A 12-column grid with 24px gutters. Large 64px outer margins create a "framed" look, similar to an editorial spread.
- **Mobile:** A 4-column grid with 16px margins.
- **Rhythm:** Elements are separated by generous "stacks" (48px+) to emphasize the premium nature of the service. Layouts should favor asymmetrical alignments to avoid looking like a generic template.

## Elevation & Depth

This design system eschews shadows and blurs. Depth is achieved through **Tonal Layering** and **High-Contrast Outlines**.

- **Flat Depth:** Use solid Charcoal (#1A1A1A) borders (1px or 2px) to define containers.
- **Z-Axis:** Instead of shadows, use offset backgrounds (a "drop-block" effect) where a container has a solid Charcoal block behind it, offset by 4px or 8px.
- **Textures:** Background surfaces should incorporate a subtle noise/film grain texture to break the digital perfection and add a sense of physical age.

## Shapes

The shape language is **Sharp (0)**. There are no rounded corners in this design system. Every button, card, and input field is a hard-edged rectangle. This reinforces the "Sturdy & Functional" requirement, nodding to the precision of a straight razor and the industrial hardware found in a barbershop. 

Vertical and horizontal rules should be used frequently to "box in" content, creating a structural, blueprint-like aesthetic.

## Components

Components are designed to feel like physical tools—heavy, durable, and clear.

- **Buttons:** Rectangular with 2px Charcoal borders. The "Primary" state is solid Charcoal with Off-white text. The "Secondary" state is an outline button. On hover, use a solid color shift (no gradients) or an offset "drop-block" shadow.
- **Input Fields:** Thick bottom borders only, or full 1px Charcoal boxes. Labels must be in **Space Mono** (Label-mono) and placed outside the input area.
- **Cards:** Simple 1px bordered containers. Photography within cards should be full-bleed or framed with a heavy internal margin.
- **Chips/Badges:** Small, monospaced text within a solid Razor Silver or Tobacco block. No rounded corners.
- **Service Lists:** Use a classic "menu" style with dotted leaders connecting the service name (Chivo) to the price (Space Mono).
- **Checkboxes/Radios:** Custom-styled as square boxes. When selected, they fill with a solid "X" or a Charcoal block, avoiding the standard "check" mark for a more industrial feel.
- **Imagery:** All photos must be high-contrast, black and white or desaturated with warm highlights, focusing on the texture of hair, the gleam of steel, and the expressions of the community.