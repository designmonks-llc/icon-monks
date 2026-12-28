---
title: "Accessible Icons: aria-hidden and aria-label | Icon Monks"
description: "Make icons accessible: hide decorative icons with aria-hidden, label icon-only buttons with aria-label, and check contrast, focus and target size. With code."
url: https://www.iconmonks.co/guides/accessible-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. [Guides](https://www.iconmonks.co/guides/)
3. Accessible icons

# How to make icons accessible

Make icons accessible by deciding what each icon does. Hide a decorative icon next to text with `aria-hidden="true"`. Put `aria-label` on an icon-only button, and hide the icon inside it. Give a standalone icon that carries meaning `role="img"` and an `aria-label`. Then check contrast, keyboard focus and target size. Icon Monks React and Vue components render a plain `svg` with no ARIA attributes, so you add these attributes yourself.

## Decorative or meaningful?

| Situation                                 | What to do                                              |
| ----------------------------------------- | ------------------------------------------------------- |
| Icon next to text, such as "Settings"     | Hide it with aria-hidden="true"                         |
| Icon-only button or link                  | Label the button or link with aria-label, hide the icon |
| Icon that shows status on its own         | role="img" and aria-label on the icon                   |
| Icon loaded with img next to text         | alt=""                                                  |
| Icon loaded with img that carries meaning | alt text that describes the meaning                     |
| Purely visual flourish                    | Hide it                                                 |

## Icon-only buttons and links

Label the control, then hide the icon inside it. Put `aria-label` on the button or link, or put a visually hidden text span inside it. Hide the icon with `aria-hidden="true"` so the name is announced once. Use a real `<button>` element so keyboard users can reach it with Tab and activate it with Enter or Space.

```
<button aria-label="Close">
  <svg aria-hidden="true" viewBox="0 0 256 256">…</svg>
</button>
```

```
<button>
  <svg aria-hidden="true" viewBox="0 0 256 256">…</svg>
  <span class="sr-only">Close</span>
</button>
```

## Inline SVG and img

Inline SVG can take ARIA attributes on the `<svg>` itself. Hide a decorative inline icon with `aria-hidden="true"`. Give a standalone inline icon that carries meaning `role="img"` and an `aria-label`. An icon loaded with `<img>` uses `alt` instead. A decorative `img` gets `alt=""`. An `img` that carries meaning gets `alt` text that describes the meaning.

Raw Icon Monks SVG files have no `<title>` element and no ARIA attributes. Download them from the [SVG icons](https://www.iconmonks.co/svg-icons/) page, then add the attributes your use needs.

```
<svg role="img" aria-label="Verified" viewBox="0 0 256 256">…</svg>
```

```
<img src="/svg/regular/heart.svg" alt="">
```

```
<img src="/svg/regular/warning.svg" alt="Warning">
```

The `toSvg()` helper in `@icon-monks/core` takes a `title` option that adds a `<title>` element. When the icon sits inside a button or link, prefer `aria-label` on the control.

## React

See [React icons](https://www.iconmonks.co/react-icons/) for install and props. React components render a plain `svg` by default, so add `aria-hidden="true"` yourself for decorative icons.

```
import { Gear, X, Warning } from '@icon-monks/react';

// decorative icon next to text
<button><Gear aria-hidden="true" /> Settings</button>

// icon-only button
<button aria-label="Close"><X aria-hidden="true" /></button>

// standalone icon that carries meaning
<Warning role="img" aria-label="Error" />
```

## Vue

See [Vue icons](https://www.iconmonks.co/vue-icons/) for install and props. In Vue, `aria-hidden`, `aria-label` and `role` fall through to the `svg`.

```
<script setup>
import { Gear, X, Warning } from '@icon-monks/vue';
</script>

<template>
  <button><Gear aria-hidden="true" /> Settings</button>
  <button aria-label="Close"><X aria-hidden="true" /></button>
  <Warning role="img" aria-label="Error" />
</template>
```

## Tailwind CSS

See [Tailwind CSS icons](https://www.iconmonks.co/guides/tailwind-css-icons/) for size and color classes. Tailwind classes change size and color only. Accessibility attributes stay the same.

```
<button aria-label="Search" className="inline-flex size-10 items-center justify-center">
  <MagnifyingGlass aria-hidden="true" className="size-6" />
</button>
```

## Web component and icon font

See [web components](https://www.iconmonks.co/web-components/) and the [icon font](https://www.iconmonks.co/icon-font/).

```
<!-- hidden from screen readers unless you add a label -->
<icon-monks name="heart"></icon-monks>
<icon-monks name="heart" label="Favorite"></icon-monks>

<!-- icon font: hide the glyph, label the control -->
<button aria-label="Delete"><i class="im im-trash" aria-hidden="true"></i></button>
```

The `<icon-monks>` element sets `aria-hidden` for you and switches to `role="img"` with an `aria-label` when you pass `label`. Icon font glyphs are private-use characters that screen readers may read as noise, so always hide them.

## Flutter, SwiftUI and Jetpack Compose

See [Flutter icons](https://www.iconmonks.co/flutter-icons/), [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/) and [Jetpack Compose icons](https://www.iconmonks.co/jetpack-compose-icons/).

```
// Flutter
Icon(IconMonks.heart, semanticLabel: 'Favorite')

// SwiftUI
IconMonkImage(.heart).accessibilityLabel("Favorite")

// Jetpack Compose (null for decorative icons)
Icon(IconMonks.Regular.Heart, contentDescription = "Favorite")
```

## Contrast, focus and target size

* WCAG 2.2 1.4.11 Non-text Contrast asks for 3:1 contrast against the background for meaningful icons.
* WCAG 2.2 2.4.7 Focus Visible asks for a visible focus indicator on icon-only buttons when they receive keyboard focus.
* WCAG 2.2 2.5.8 Target Size (Minimum) asks for a pointer target of at least 24 by 24 CSS pixels, unless an exception such as spacing applies.
* WCAG 1.4.1 Use of Color asks you to pair color with a shape change, such as the [warning](https://www.iconmonks.co/icon/warning/) icon.

As a design suggestion, separate from WCAG, the bold weight can help at small sizes. See [how to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

## Testing checklist

1. Tab to each icon-only button and link, then activate it with Enter or Space.
2. Listen with a screen reader. Decorative icons stay silent, and each icon-only control is announced once.
3. Confirm that no control is announced as a bare "button" or "graphic".
4. Check that meaningful icons meet 3:1 contrast against the background.
5. Check that pointer targets are at least 24 by 24 CSS pixels, or that spacing meets the exception.
6. Confirm that status is clear without relying on color alone.

## Related pages

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [Accessibility icons](https://www.iconmonks.co/topics/accessibility-icons/)

## Frequently asked questions

### Should icons have alt text?

Only when they carry meaning on their own. A decorative icon next to text should be hidden with aria-hidden="true", because repeating the label makes screen readers say it twice. An icon loaded with an img tag uses alt, and a decorative img gets alt="".

### Is aria-label or a title element better for SVG icons?

For an icon inside a button or link, put aria-label on the button or link. For a standalone SVG that carries meaning, role="img" with aria-label gives the icon its accessible name.

### Do icon fonts hurt accessibility?

Not if you hide the glyph with aria-hidden="true" and give the control a text label. Problems come from unlabeled icon-only buttons, which affect SVG icons just as much.

### Do Icon Monks React and Vue icons hide themselves from screen readers?

No. They render a plain svg with no ARIA attributes. Add aria-hidden="true" to decorative icons, and add role="img" with aria-label to a standalone icon that carries meaning.

### How do I label an icon-only button?

Add aria-label to the button, for example aria-label="Close", and add aria-hidden="true" to the icon inside it. A visually hidden text span inside the button also works.

### Does the icon-monks web component need aria-hidden?

No. The element sets aria-hidden="true" by default. Add a label attribute when the icon carries meaning on its own, and the element switches to role="img" with that aria-label.

## More guides

* [Icons in Figma](https://www.iconmonks.co/guides/use-icons-in-figma/)
* [Color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [SVG vs icon font](https://www.iconmonks.co/guides/svg-vs-icon-font/)
* [Choosing a weight](https://www.iconmonks.co/guides/choose-icon-weight/)
* [Next.js](https://www.iconmonks.co/guides/nextjs-icons/)
* [Tailwind CSS](https://www.iconmonks.co/guides/tailwind-css-icons/)
* [Choosing a library](https://www.iconmonks.co/guides/choose-icon-library/)
* [MCP server](https://www.iconmonks.co/guides/icon-mcp-server/)

Written by Atiqur Rahaman, Founder & CEO, Design Monks & Dev Monks at [Design Monks](https://www.designmonks.co/). [About Icon Monks](https://www.iconmonks.co/about/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
