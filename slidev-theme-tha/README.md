# slidev-theme-tha

A local Slidev theme in the corporate design of Technische Hochschule Augsburg (THA),
rebuilt from `../reference` (PowerPoint master, colour palette, keyvisual frame, icons, logos), downloaded from the THA Figma brand portal.

```yaml
---
theme: ./slidev-theme-tha
themeConfig:
  footer: Talk title – Name – Event   # footer text on content slides
  date: 30.11.26                      # shown before the page number
  parts: [Intro, Method, Results]     # optional: part indicator on content slides
---
```

The canvas is 960 × 540 px, which matches the PowerPoint master's 960 × 540 pt, so the master's sizes carry over 1:1 (1 px = 1 pt).

## Palette

| Name | Hex | CSS variable | UnoCSS |
| --- | --- | --- | --- |
| THA Himbeerrot (official screen colour) | `#ff0350` | `--tha-red` | `text-tha-red`, `bg-tha-red` |
| Black | `#000000` | `--tha-black` | `text-tha-black` |
| White | `#ffffff` | `--tha-white` | `text-tha-white` |
| Light grey | `#f2f2f2` | `--tha-gray-light` | `bg-tha-gray-light` |
| Medium grey | `#cccccc` | `--tha-gray-medium` | `text-tha-gray-medium` |
| Grey | `#808080` | `--tha-gray` | `text-tha-gray` |
| Dark grey | `#585858` | `--tha-gray-dark` | `text-tha-gray-dark` |
| Yellow | `#ffc700` | `--tha-yellow` | `text-tha-yellow` |
| Green | `#00c341` | `--tha-green` | `text-tha-green` |
| Red tint 40 % | `#ffcace` | `--tha-tint-40` | `bg-tha-tint-40` |
| Red tint 20 % | `#ffe6e8` | `--tha-tint-20` | `bg-tha-tint-20` |

The screen palette (`THA_Farben_Screen.ase`) holds only the red. The other colours come from the PowerPoint master's colour scheme (yellow, green and greys are its accents), and the tints come from its table style.

UnoCSS shortcuts: `tha-em` (red bold text), `tha-tag` (white-on-red label), `tha-box` (callout with a light red background).

## Font

TWK Everett (`assets/fonts`, woff2, from the THA Figma brand portal – not in the repo, see the root README): Light 300, Regular 400 + Italic, Medium 500, Bold 700 + Italic.
The headlines are Bold and all caps, the body text is Regular. Code uses the system monospace font. No web fonts are fetched.

**License:** the Everett files are licensed to THA by TYPE.WELTKERN. The EULA forbids modifying, renaming and redistributing the fonts, and storing them on publicly available servers. The fonts are in `.gitignore`; do not push them to a repository and do not host the built deck (`dist/`) publicly.

## Layouts

| Layout | Master equivalent | Notes |
| --- | --- | --- |
| `cover` | THA Titel rot weißesBand / weiß rotesBand | `# Title`, a paragraph as the sub-title, `::meta::` for the author line. `variant: red` (default) or `white`, `strip: false` |
| `section` | THA Trenner weiß rotesBand / rot weißes Band | `# Title` + optional paragraph. `variant: white` (default) or `red` |
| `default` | THA nur Aufzählungspunkte | `# Headline` (red, all caps), `## Sub-headline`, body, footer. `strip: true` puts the closed keyvisual frame around the content instead, for key messages; `frame: frame1 \| frame2 \| frame3` picks the shape. `part: <name>` shows the part indicator with that part underlined in red |
| `two-cols` | THA Text zweispaltig | As in Slidev: the default slot is the left column, `::right::` the right one. `part: <name>` as in `default` |
| `two-cols-header` | THA Text zweispaltig | As in Slidev: headlines in the default slot across both columns, then `::left::` and `::right::`. `part: <name>` as in `default` |
| `end` | THA Schlussfolie Band Slogan | `# Thank you` (48 pt), optional paragraph, `::meta::` |

Bullet lists use the master's red ↗ arrow. Tables use the master's table style (red header, red-tinted rows).

## The red strip

`<ThaStrip variant="band" />` is an inline SVG on a 1920 × 1080 canvas that takes its colour from `color`.

- `band`: the open band of the PowerPoint master. It was traced from the master's band image and runs off the slide edges.
- `frame1`, `frame2`, `frame3`: the three closed frames from `THA_Keyvisual_Rahmen_1920x1080.ai`, using its exact vector paths.

## Part indicator

With `themeConfig.parts` set, a `default`, `two-cols` or `two-cols-header` slide with `part: <name>` in its frontmatter shows the parts of the talk as a thin bar across the top, the current one underlined in red. The theme sets `transition: view-transition` by default, so the red marker slides to the next part when the part changes.

## Components

- `<ThaLogo />` / `<ThaLogo variant="wordmark" />`: the logo, cropped to the glyphs, coloured by `color`.
- `<ThaIcon name="mail" />`: the official icons `calendar`, `computer`, `info`, `library`, `mail` and `restroom`, 1em, coloured by `currentColor`.

## Icons

Use **Carbon** (`@iconify-json/carbon`) for any further icons: `<carbon-bot />`, `<carbon-time class="text-tha-red" />`, and so on. Browse them at https://icones.js.org/collection/carbon.

The THA icons are monoline glyphs on a 56 grid. Their lines are 4 units thick (about 7 %), with square ends, sharp inner corners and some large rounded outer corners, and they are built as filled outlines. Carbon follows the same construction: 2/32 strokes, square ends and a geometric style. That makes it a closer match than round-capped sets such as Tabler or Phosphor.
