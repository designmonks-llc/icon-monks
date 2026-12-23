---
title: "Free SVG Icons: 70,000+ Open Source Icons | Icon Monks"
description: "Download 70,000+ free SVG icons in five weights, or use SVG sprites and a toSvg() helper. Single-path, currentColor, MIT licensed and free for commercial use."
url: https://www.iconmonks.co/svg-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. SVG icons

# SVG icons

70,000+ clean, single-path SVG icons in five weights that use currentColor, so they take your text color anywhere.

| Package | @icon-monks/core                                                 |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/core                                           |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold, fill and duotone                           |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## Download or link a file

Open any icon's page to download it, or link the file directly:

```
<img src="https://www.iconmonks.co/svg/regular/house.svg" alt="Home" width="24" height="24">
```

## Install the package

```
npm install @icon-monks/core

import { toSvg } from '@icon-monks/core';
document.body.innerHTML = toSvg('house', { weight: 'bold', size: 32, color: '#6d28d9' });
```

## Sprites and metadata

The package also includes one SVG sprite per weight (`<use href="sprite/regular.svg#house"/>`) and `icons.json` with names, categories and tags for building your own search.

## Inline SVG, img or sprite?

| Method            | Best for                              | Color with CSS                |
| ----------------- | ------------------------------------- | ----------------------------- |
| Inline <svg>      | Interactive UI, hover states, theming | Yes, through currentColor     |
| <img src>         | Static content, emails, CMS pages     | No; download a recolored file |
| Sprite with <use> | Many icons on one page, cached once   | Yes                           |

## Accessibility

Decorative icons should be hidden from screen readers with `aria-hidden="true"`. For an icon that carries meaning on its own, add `role="img"` and an `aria-label`, or an `alt` text on an `<img>`.

```
<svg aria-hidden="true" ...></svg>
<svg role="img" aria-label="Warning" ...></svg>
<img src="/svg/regular/warning.svg" alt="Warning">
```

## File size

A regular-weight SVG is about 0.4 KB gzipped (median across the set), because each icon is one flat path with no strokes, groups or metadata.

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

## Frequently asked questions

### Are the SVGs optimized?

Yes. Each icon is a single flat path on a 256-unit viewBox with no strokes, so it renders the same everywhere and stays small.

### Can I change the color?

Inline SVGs use currentColor and follow your CSS color. For tags, pick a color in the icon browser and download a recolored file.

### Can I use them in Figma?

Yes. Open the free [Icon Monks library on Figma Community](https://www.figma.com/community/file/1717134015882302138), or copy the SVG from the icon browser and paste it onto your canvas.

### Are the SVG icons free for commercial use?

Yes. Every SVG is MIT licensed, so you can use it in commercial products and client work with no attribution in your interface.

## Compared with Lucide, Heroicons and Phosphor

| Library                                                              | Icons | Styles                                                                   | License |
| -------------------------------------------------------------------- | ----- | ------------------------------------------------------------------------ | ------- |
| Icon Monks                                                           | 6,054 | Five weights: light, regular, bold, fill and duotone                     | MIT     |
| [Lucide](https://www.iconmonks.co/compare/lucide-alternative/)       | 2,296 | One outline style with an adjustable stroke width                        | ISC     |
| [Heroicons](https://www.iconmonks.co/compare/heroicons-alternative/) | 324   | Outline and solid at 24 px, plus solid at 20 px (mini) and 16 px (micro) | MIT     |
| [Phosphor](https://www.iconmonks.co/compare/phosphor-alternative/)   | 1,512 | Six weights: thin, light, regular, bold, fill and duotone                | MIT     |

Figures for the other libraries were counted in their npm packages on 3 November 2026\. See [all 11 comparisons](https://www.iconmonks.co/compare/), including [Tabler Icons](https://www.iconmonks.co/compare/tabler-icons-alternative/), [Font Awesome Free](https://www.iconmonks.co/compare/font-awesome-alternative/), [Material Symbols](https://www.iconmonks.co/compare/material-symbols-alternative/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
