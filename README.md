# THA Slidev Theme

An unofficial [Slidev](https://sli.dev) theme in the corporate design of Technische Hochschule Augsburg (THA), plus a demo deck that shows every layout. Made privately by a student – not an official product of, or endorsed by, Technische Hochschule Augsburg.

- `slidev-theme-tha/` – the theme itself (see [`slidev-theme-tha/README.md`](slidev-theme-tha/README.md) for details).
- `slides.md` – the demo deck source.
- [slidev-theme-tha-demo.pdf](https://files.oliverkuehle.de/slidev-theme-tha-demo.pdf) – the demo deck as PDF (run `npm run dev` instead to see the slide transitions and the animated part indicator).

## Using it in a talk

Copy `slidev-theme-tha/` into your talk's folder and point the headmatter at it:

```yaml
---
theme: ./slidev-theme-tha
themeConfig:
  footer: Talk title – Name – Event
  date: 01.01.27
  parts: [Intro, Method, Results]   # optional part indicator
---
```

```bash
npm install
npm run dev      # demo deck at http://localhost:3030
npm run build    # static build in dist/
npm run export   # PDF export (uses playwright-chromium)
```

## The font is not included

**The TWK Everett font is not in this repository.** It is licensed to THA by TYPE.WELTKERN, and the licence forbids redistributing it. Without it the deck falls back to a system font.

To use the theme, download the web font from the **THA Figma brand portal** yourself and place them here:

```
slidev-theme-tha/assets/fonts/
  TWKEverett-Light-web.woff2
  TWKEverett-Regular-web.woff2
  TWKEverett-RegularItalic-web.woff2
  TWKEverett-Medium-web.woff2
  TWKEverett-Bold-web.woff2
  TWKEverett-BoldItalic-web.woff2
```

The theme itself is based on material from the same portal: the PowerPoint master, colour palettes, icons, logos and keyvisual frames.
