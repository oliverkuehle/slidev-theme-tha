---
theme: ./slidev-theme-tha
title: THA Slidev Theme
author: Your Name
info: Demo deck for the THA Slidev theme
themeConfig:
  footer: Talk title – Your Name – Event
  date: 01.01.27
  parts: [Intro, Content, Components, Outro]
layout: cover
---

# THA Slidev Theme

A sub-title that can run
over two lines

::meta::
Your Name – Augsburg 01.01.27

---
layout: section
---

# 01 Intro

Section slide with an optional paragraph – it hides the part bar

---
part: Intro
---

# Agenda

## The four parts of this deck – also the bar at the top

1. **Intro** – agenda and the part indicator
2. **Content** – tables and two columns
3. **Components** – icons, emphasis, callouts
4. **Outro** – summary and key message

---
part: Intro
---

# The part indicator

## Watch the red marker at the top when you go to the next slide

List the parts once in the headmatter, then tag each content slide:

```yaml
# headmatter (first slide)
themeConfig:
  parts: [Intro, Content, Components, Outro]

# frontmatter of each content slide
part: Content
```

- Same part as the previous slide: the marker stays put
- New part: the marker <span class="tha-em">slides over</span> to it
- Slides without `part:` (cover, section, end) hide the bar – so put part changes between content slides to see the marker move

---
part: Content
---

# A table

## The master's table style

| Item | Value | Change | Note |
| --- | --- | --- | --- |
| First row | 42 | +3 % | – |
| Second row | 17 | −1 % | – |
| Third row | 108 | +12 % | – |
| Highlight | <span class="tha-em">256</span> | +25 % | red emphasis |

> Placeholder numbers – the table only shows the table style.

---
layout: two-cols-header
part: Content
---

# Two columns with a header

## Headlines across both columns, then ::left:: and ::right::

::left::

### <carbon-document /> Text

A paragraph on the left with **bold** text.

- first point
- second point

::right::

### <carbon-code /> Code

Code blocks use the system monospace font.

```ts
function greet(name: string) {
  return `Hello, ${name}!`
}
```

---
layout: two-cols
part: Content
---

# Plain two columns

The default slot is the left column, as in Slidev's `two-cols`.

- headline and text on the left
- anything on the right

::right::

<div class="tha-box mt-14">For headlines across both columns use <code>two-cols-header</code>.</div>

---
part: Components
---

# Icons and emphasis

## Carbon icons via unplugin-icons, plus the official THA icons

<div class="grid grid-cols-6 gap-6 mt-10 text-4xl text-tha-red">
  <carbon-idea />
  <carbon-education />
  <carbon-chart-line />
  <carbon-checkmark-outline />
  <carbon-warning-alt />
  <carbon-user-multiple />
  <ThaIcon name="computer" />
  <ThaIcon name="mail" />
  <ThaIcon name="calendar" />
  <ThaIcon name="library" />
  <ThaIcon name="info" />
  <ThaIcon name="restroom" />
</div>

<div class="mt-10 mb-4">Emphasis: <span class="tha-em">red and bold</span>, <span class="text-tha-gray">dark grey</span>, <span class="tha-tag">new</span>, <code>inline code</code> and <em>italics</em>.</div>

<div class="tha-box">A callout box with the light red tint.</div>

---
part: Outro
---

# Summary

## The marker has now moved through all four parts

- **Intro** – agenda and the part indicator
- **Content** – table style and two columns
- **Components** – Carbon and THA icons, emphasis, callout box
- **Outro** – you are here

<div class="tha-box mt-8">Tip: press <code>o</code> for the slide overview to see the bar on every content slide.</div>

---
strip: true
---

# A key message<br>in the red frame.

## Use `strip: true` for it.

---
layout: end
---

# Thank you!

Questions?

::meta::
Your Name – Technische Hochschule Augsburg
