---
title: "Icon Font: 70,000+ Free Icons as WOFF2 and CSS | Icon Monks"
description: "Free icon font with 70,000+ icons: 6,054 designs in WOFF2 and OTF, light, regular, bold and fill. Add one CSS link, then size and color icons like text."
url: https://www.iconmonks.co/icon-font/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Icon font

# Icon font

Icon Monks is a free icon font with 70,000+ icons: 6,054 designs in four weights, light, regular, bold and fill. Link one stylesheet from a CDN or install it with npm, then add an icon with a CSS class such as `im im-house`. Icons take their size from `font-size` and their color from `color`, like text. The library has five weights, and the font leaves out duotone because font glyphs draw in one color.

| Package | @icon-monks/font                                                 |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/font                                           |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold and fill                                    |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## What is an icon font?

An icon font is a font file where each character is an icon instead of a letter. You load it like any web font and show an icon with a CSS class in your HTML. Because the browser draws each icon as text, `font-size` sets its size and `color` sets its color. The Icon Monks icon font is the `@icon-monks/font` package.

## Link the stylesheet

```
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@0.5.0/dist/index.css">
```

Or install it with `npm install @icon-monks/font` and add `import '@icon-monks/font';` to your app.

The CDN link works in plain HTML, CMS themes and page builders, with no build step. See [getting started](https://www.iconmonks.co/getting-started/) for every platform.

## Use an icon

```
<i class="im im-house"></i>        <!-- regular -->
<i class="im-bold im-house"></i>   <!-- also im-light, im-fill -->
```

The first class picks the weight and the second class picks the icon. Regular uses `im`. Light, bold and fill use `im-light`, `im-bold` and `im-fill`. Replace `house` with any icon name from the [icon browser](https://www.iconmonks.co/).

## Weights in the icon font

The icon font includes four weights: light, regular, bold and fill. Regular is the default. The library has five weights, and duotone is left out of the font because font glyphs draw in one color and duotone layers an outline over a 20% tint. For duotone, use [SVG icons](https://www.iconmonks.co/svg-icons/), [React icons](https://www.iconmonks.co/react-icons/), [Vue icons](https://www.iconmonks.co/vue-icons/) or [web components](https://www.iconmonks.co/web-components/). For help picking a weight, see [how to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

| Weight            | Class    | Font family      |
| ----------------- | -------- | ---------------- |
| Light             | im-light | Icon Monks Light |
| Regular (default) | im       | Icon Monks       |
| Bold              | im-bold  | Icon Monks Bold  |
| Fill              | im-fill  | Icon Monks Fill  |

## Load only what you use

Each weight has its own stylesheet (`regular.css`, `bold.css` and so on), so you can skip the weights you don't need. Glyphs live in the Private Use Area from U+E000, and codepoints never change between releases.

Load one weight from the CDN:

```
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@0.5.0/dist/regular.css">
```

`import '@icon-monks/font/bold.css';` loads only the bold weight.

## Size and color icon font icons

Icons follow the text around them. Set `font-size` for the size and `color` for the color, on the icon or on its parent. Example from [how to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/):

```
<i class="im im-heart" style="font-size: 32px; color: crimson"></i>
```

Most interfaces use 20 to 24 px. Use the bold weight at 16 px and below so lines stay readable, and light at 48 px and above.

## Icon font icons with Tailwind CSS

With Tailwind CSS, set the size with a text size class and the color with a text color class. Example from [how to use icons with Tailwind CSS](https://www.iconmonks.co/guides/tailwind-css-icons/):

```
<i class="im im-heart text-2xl text-rose-600"></i>
```

## Make icon font icons accessible

Icon font glyphs are private-use characters that screen readers may read as noise, so always hide them. Add `aria-hidden="true"` to the icon, and give an icon-only button or link a text label with `aria-label`. When an icon sits next to visible text, hide the icon and let the text carry the meaning. Example from [how to make icons accessible](https://www.iconmonks.co/guides/accessible-icons/):

```
<button aria-label="Delete"><i class="im im-trash" aria-hidden="true"></i></button>
```

## Icon font or SVG?

Use the icon font when you want icons in plain HTML or CSS with no build step, when icons should flow with text, or when one color is enough. Use SVG, through a component package or inline SVG, when you need duotone, want to ship only the icons you use, or want icons that render identically everywhere. The full comparison is in [SVG icons vs icon fonts](https://www.iconmonks.co/guides/svg-vs-icon-font/).

## Popular icons

* [house](https://www.iconmonks.co/icon/house/)
* [magnifying-glass](https://www.iconmonks.co/icon/magnifying-glass/)
* [gear](https://www.iconmonks.co/icon/gear/)
* [user](https://www.iconmonks.co/icon/user/)
* [bell](https://www.iconmonks.co/icon/bell/)
* [heart](https://www.iconmonks.co/icon/heart/)
* [star](https://www.iconmonks.co/icon/star/)
* [envelope](https://www.iconmonks.co/icon/envelope/)
* [shopping-cart](https://www.iconmonks.co/icon/shopping-cart/)
* [calendar](https://www.iconmonks.co/icon/calendar/)
* [trash](https://www.iconmonks.co/icon/trash/)
* [plus](https://www.iconmonks.co/icon/plus/)
* [x](https://www.iconmonks.co/icon/x/)
* [check](https://www.iconmonks.co/icon/check/)
* [arrow-right](https://www.iconmonks.co/icon/arrow-right/)
* [download](https://www.iconmonks.co/icon/download/)
* [lock](https://www.iconmonks.co/icon/lock/)
* [camera](https://www.iconmonks.co/icon/camera/)

[Browse all 70,000+ icons](https://www.iconmonks.co/) · [Browse by category](https://www.iconmonks.co/categories/)

## Frequently asked questions

### What is an icon font?

An icon font is a font file where each character is an icon instead of a letter. You load it like any web font and show an icon with a CSS class in your HTML.

### How do I add the Icon Monks icon font to a website?

Add one stylesheet link from the CDN, or install @icon-monks/font with npm and import its CSS. Then add an icon with a class such as im im-house.

### Which weights does the icon font include?

Four weights: light, regular, bold and fill. The library has five weights, and duotone is left out of the font because font glyphs draw in one color. Duotone is available in the SVG, React, Vue, web component and native packages.

### Can I size and color the icons with CSS?

Yes. Icons follow font-size and color like text.

### How do I make icon font icons accessible?

Add aria-hidden="true" to the icon, and give an icon-only button or link a text label with aria-label. Icon font glyphs are private-use characters that screen readers may read as noise.

### Should I use an icon font or SVG icons?

Use the icon font for plain HTML or CSS with no build step, when one color is enough. Use SVG or a component package when you need duotone or want to ship only the icons you use.

### Which formats are included?

WOFF2 for the web and OTF for desktop apps and design tools.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 29 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
