---
name: "Form 1 Racing"
theme: "dark"

colors:
  neutral:
    shade-0: "#FFFFFF"
    shade-1: "#F2F2F2"
    shade-2: "#DADAD9"
    shade-3: "#B6B5B3"
    shade-4: "#868480"
    shade-5: "#55534D"
    shade-6: "#25221B"
    shade-7: "#0D0A02"
    white: "#FFFFFF"
  persian-red:
    shade-1: "#FAEAEA"
    shade-2: "#F6D5D5"
    shade-3: "#E06D6D"
    shade-4: "#D32F2F"
    shade-5: "#A82525"
    shade-6: "#541212"
    shade-7: "#3F0E0E"
  denim:
    shade-1: "#E8F1FA"
    shade-2: "#D1E3F6"
    shade-3: "#5E9FDF"
    shade-4: "#1976D2"
    shade-5: "#145EA8"
    shade-6: "#0A2F54"
    shade-7: "#07233F"
  lightning-yellow:
    shade-1: "#FEF8EA"
    shade-2: "#FEF2D5"
    shade-3: "#FCD26C"
    shade-4: "#FBC02D"
    shade-5: "#C89924"
    shade-6: "#644C12"
    shade-7: "#4B390D"

typography:
  heading:
    fontFamily: "Syne"
    fontWeight: 700
  body:
    fontFamily: "Inter"
    fontWeight: 400
  sizes:
    desktop:
      h1: 84px
      h2: 60px
      h3: 48px
      h4: 40px
      h5: 32px
      h6: 26px
      text-large: 26px
      text-medium: 20px
      text-regular: 18px
      text-small: 16px
      text-tiny: 12px
    mobile:
      h1: 48px
      h2: 44px
      h3: 32px
      h4: 24px
      h5: 20px
      h6: 18px
      text-large: 18px
      text-medium: 16px
      text-regular: 14px
      text-small: 12px
      text-tiny: 10px

ui:
  style: "elevate"
  buttonRadius: 100px
  tagRadius: 100px
  inputRadius: 12px

cards:
  style: "default"
  borderWidth: 1px
  dividerWidth: 1px
  radiusLarge: 8px
  radiusMedium: 8px
  radiusSmall: 8px

schemes:
  - name: "Scheme 1"
    background: "neutral-shade-7"
    backgroundHex: "#0d0a02"
    foregroundHex: "#25221B"
    textHex: "#ffffff"
    accentHex: "#ffffff"
    borderValue: "#ffffff33"
    useLogoVariant: dark
    cssClass: "scheme-1"
  - name: "Scheme 2"
    background: "neutral-shade-1"
    backgroundHex: "#F2F2F2"
    foregroundHex: "#FFFFFF"
    textHex: "#0d0a02"
    accentHex: "#D32F2F"
    borderValue: "#0d0a0226"
    useLogoVariant: light
    cssClass: "scheme-2"
---

# Form 1 Racing — Design Specification

This file contains machine-readable design tokens in the YAML frontmatter above, and human-readable guidance below.

## Colors

The design uses a **dark** theme with a neutral palette and 3 chromatic palettes.

- **Neutral shades** range from shade-0 (darkest) to shade-7 (lightest), plus white
- **Persian Red** — primary shade: `#D32F2F`
- **Denim** — primary shade: `#1976D2`
- **Lightning Yellow** — primary shade: `#FBC02D`

Use the CSS custom properties from `react/globals.css` for all colors (e.g. `--color-neutral-darkest`, `--color-blue-ribbon`).

## Typography

Headings use **Syne** at weight 700. Body text uses **Inter** at weight 400.

The type scale has desktop and mobile sizes. Apply mobile sizes at smaller breakpoints. All values are in `react/globals.css`.

## UI Elements

UI style is **elevate** with button radius 100px. Cards use the **default** style with border-width 1px.

## Color Schemes

Sections use color schemes to control their visual appearance. Each scheme is derived from a single background color — all other colors (text, foreground, accent, border) are automatically computed for optimal contrast.

| Scheme | Background | Text | Accent | Logo | CSS class |
|--------|-----------|------|--------|------|-----------|
| Scheme 1 | Neutral Darkest (#0d0a02) | #ffffff | #ffffff | dark | `.scheme-1` |
| Scheme 2 | Neutral Lightest (#F2F2F2) | #0d0a02 | #D32F2F | light | `.scheme-2` |

Apply a scheme by adding its CSS class to the section element. See `sitemap.md` for which scheme each section uses.

### Tweaking Schemes

To create visual variation, you can change which scheme a section uses. When switching schemes:

- Swap the CSS class (e.g. change `.scheme-1` to `.scheme-2`)
- All child elements automatically inherit the correct text, accent, and border colors
- Use the matching logo variant (`logo-light.svg` or `logo-dark.svg`) based on the scheme's `useLogoVariant`
- Alternate between light and dark schemes to create visual rhythm
