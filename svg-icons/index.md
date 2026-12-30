---
title: "Free SVG Icons: Download, Sprites and Usage | Icon Monks"
description: "Download free SVG icons from Icon Monks: 6,054 icons in five weights, as single files, sprites or npm. currentColor, MIT licensed and free for commercial use."
url: https://www.iconmonks.co/svg-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. SVG icons

# Free SVG icons

Icon Monks has 6,054 free SVG icons, each drawn in five weights: light, regular, bold, fill and duotone. Download any icon as SVG from its icon page, link the file directly, or install @icon-monks/core from npm for SVG files, sprites and a toSvg() helper. The icons use currentColor and are MIT licensed, so they are free for commercial use.

| Package | @icon-monks/core                                                 |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/core                                           |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold, fill and duotone                           |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## Download free SVG icons

### Download from an icon page

Open any icon page on iconmonks.co and download the SVG for the weight you need. Each page lists light, regular, bold, fill and duotone, with a download for that file.

### Link an SVG file directly

You can also link the file from your HTML:

```
<img src="https://www.iconmonks.co/svg/regular/house.svg" alt="Home" width="24" height="24">
```

If you want the full setup path, start with [Get started](https://www.iconmonks.co/getting-started/).

## Install the SVG package from npm

```
npm install @icon-monks/core

import { toSvg } from '@icon-monks/core';
document.body.innerHTML = toSvg('house', { weight: 'bold', size: 32, color: '#6d28d9' });
```

## SVG sprites and metadata

The package also includes one SVG sprite per weight (`<use href="sprite/regular.svg#house"/>`) and `icons.json` with names, categories and tags for building your own search.

## Inline SVG, img or sprite?

| Method            | Best for                              | Color with CSS                |
| ----------------- | ------------------------------------- | ----------------------------- |
| Inline <svg>      | Interactive UI, hover states, theming | Yes, through currentColor     |
| <img src>         | Static content, emails, CMS pages     | No; download a recolored file |
| Sprite with <use> | Many icons on one page, cached once   | Yes                           |

## SVG or PNG for icons?

SVG stays sharp at any size, so it is the right format for interfaces. PNG and WebP exports go up to 1024 px for slides and documents when a tool cannot show SVG.

## Change SVG icon color with currentColor

Icon Monks SVGs use `currentColor`, so an inline icon follows the CSS `color` of its parent. Set color on the button, link or text around the icon. For image tags, pick a color in the icon browser and download a recolored file.

## Accessibility

Decorative icons should be hidden from screen readers with `aria-hidden="true"`. For an icon that carries meaning on its own, add `role="img"` and an `aria-label`, or an `alt` text on an `<img>`.

```
<svg aria-hidden="true" ...></svg>
<svg role="img" aria-label="Warning" ...></svg>
<img src="/svg/regular/warning.svg" alt="Warning">
```

See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for inline SVG, img alt text, contrast, focus and target size.

## File size

A regular-weight SVG is about 0.4 KB gzipped (median across the set), because each icon is one flat path with no strokes, groups or metadata.

## Five weights in SVG

Every SVG icon is drawn in five weights: `light`, `regular`, `bold`, `fill` and `duotone`. Pick one weight for a product and stay with it. See [choosing a weight](https://www.iconmonks.co/guides/choose-icon-weight/). SwiftUI uses the same vector files through the Swift package. See [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/). If you prefer CSS classes in plain HTML, see the [icon font](https://www.iconmonks.co/icon-font/). For a custom element in plain HTML, see [web component icons](https://www.iconmonks.co/web-components/).

## Use icons from an AI coding tool

The [Icon Monks MCP server](https://www.iconmonks.co/guides/icon-mcp-server/) can search the library and return SVG for a named icon, weight, size and color. Add it to Claude, Cursor or VS Code, then ask for the icon in plain words.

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

## Open source and license

Icon Monks is open source under the MIT license. See the [open source icons](https://www.iconmonks.co/topics/open-source-icons/) page for the license, source and project logos. The full terms are on the [MIT license](https://www.iconmonks.co/license/) page.

If you are still choosing a set, read [how to choose an icon library](https://www.iconmonks.co/guides/choose-icon-library/).

## Frequently asked questions

### Where can I download free SVG icons?

Open any icon page on iconmonks.co and download the SVG, or install @icon-monks/core from npm to get every SVG file.

### What is an SVG icon?

An SVG icon is a vector image written as XML. It stays sharp at any size and can be styled with CSS.

### Are the SVG icons free for commercial use?

Yes. Every SVG is MIT licensed, so you can use it in commercial products and client work with no attribution in your interface.

### Are the SVGs optimized?

Yes. Each icon is a single flat path on a 256-unit viewBox with no strokes, so it renders the same everywhere and stays small.

### Can I change the color?

Inline SVGs use currentColor and follow your CSS color. For tags, pick a color in the icon browser and download a recolored file.

### Can I use them in Figma?

Yes. Open the free [Icon Monks library on Figma Community](https://www.figma.com/community/file/1717134015882302138), or copy the SVG from the icon browser and paste it onto your canvas. [How to use icons in Figma](https://www.iconmonks.co/guides/use-icons-in-figma/).

### SVG or PNG for icons?

Use SVG for interfaces, because it stays sharp at any size and can follow your text color. Use PNG or WebP when a tool cannot show SVG.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
