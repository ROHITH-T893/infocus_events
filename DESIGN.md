---
name: Cinematic Noir Lux
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#d0cdcd'
  on-tertiary: '#303030'
  tertiary-container: '#b4b2b2'
  on-tertiary-container: '#454545'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-xl:
    fontFamily: notoSerif
    fontSize: 84px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: notoSerif
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: notoSerif
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: manrope
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.2em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  section-padding: 120px
  element-gap: 24px
---

## Brand & Style

The design system is engineered to evoke the atmosphere of a high-end art gallery or a private cinema screening. It targets a discerning clientele seeking emotional storytelling and unparalleled professionalism for their wedding documentation.

The design style is a hybrid of **Minimalism** and **Tactile Luxury**. By utilizing vast amounts of "negative space" (rendered in deep charcoal rather than white), the design system allows photography to breathe and command attention. It avoids ephemeral trends in favor of a timeless, editorial aesthetic. Visual hierarchy is established through extreme typographic contrast and the precise application of gold accents, which serve as "jewelry" for the interface.

## Colors

The palette is anchored in a "True Dark" philosophy. The base background is nearly black to minimize light bleed and maximize the vibrancy of the photography. 

- **Primary (Gold #D4AF37):** Reserved for high-value interactions, iconography, and decorative dividers. It should be used sparingly to maintain its "precious" feel.
- **Surface Tiers:** Backgrounds transition from `#0A0A0A` (Deepest) to `#1A1A1A` (Elevation 1) and `#2C2C2C` (Elevation 2) to create subtle structural depth without relying on heavy shadows.
- **Typography:** Pure white is used for headlines to ensure maximum legibility against dark backgrounds, while a muted grey is used for body copy to reduce visual fatigue.

## Typography

This design system utilizes a high-contrast typographic pairing to balance tradition with modernity. 

**Noto Serif** provides the editorial authority required for a luxury studio. Large display headings should use tighter letter spacing to feel like a fashion magazine masthead. **Manrope** is used for all functional text; its geometric but refined nature ensures the interface feels contemporary and professional. For metadata and small labels, always use uppercase with generous letter spacing to evoke a sense of premium branding.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to ensure a curated, cinematic frame, while transitioning to a fluid model for mobile devices. 

A 12-column grid is utilized with wide gutters (32px) to prevent the interface from feeling "cramped." Section vertical padding is intentionally oversized (120px+) to force the user to slow down and appreciate one story (or photograph) at a time. Elements should be aligned to a strict 8px baseline rhythm to maintain professional rigor.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layers** and **Low-contrast Outlines**. 

Instead of traditional drop shadows which can look "muddy" on dark backgrounds, this design system uses 1px solid borders in `#2C2C2C` or `#D4AF37` (for active states). When depth is required for modals or dropdowns, a subtle 15% opacity white inner-glow is applied to the top edge to simulate a "beveled glass" effect. Backdrop blurs (20px+) are used on navigation bars to maintain the cinematic feel as the user scrolls over imagery.

## Shapes

The design system adopts a **Sharp (0)** roundedness philosophy. Square corners communicate precision, architectural strength, and a high-end "art print" feel. All image containers, buttons, and input fields must feature 0px border radii. This sharp geometry contrasts beautifully with the organic, soft nature of wedding photography.

## Components

### Buttons
Primary buttons are styled as "Outline Gold": a 1px `#D4AF37` border, white uppercase text, and no background fill. On hover, the button fills with a gold gradient, and text shifts to black. Secondary buttons are text-only with a gold underline that expands from the center on hover.

### Image Containers
Images are the hero. Use "Letterbox" aspect ratios (21:9 or 16:9) for wide cinematic shots. Every image container should have a subtle 1px inner border of `#FFFFFF` at 10% opacity to "frame" the photo.

### Input Fields
Forms should feel like a luxury guestbook. Inputs consist only of a bottom border (1px gold). Labels sit above the line in small-caps. Focus states animate the bottom border from charcoal to a vibrant gold.

### Dividers
Dividers are never full-width. They are centered 80px lines, 1px thick, in gold. They are used to separate narrative beats or distinct sections of a portfolio.

### Cards
Portfolio cards use a "Floating Label" style. The typography (title and date) appears only on hover, overlaying the image with a subtle dark vignette to ensure legibility.