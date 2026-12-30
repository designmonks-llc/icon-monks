---
title: "Web Component Icons: 70,000+ Free Icons for HTML | Icon Monks"
description: "Use 70,000+ free icons anywhere with one dependency-free <icon-monks> custom element. Works in plain HTML, Angular, Svelte, Astro and WordPress. MIT licensed."
url: https://www.iconmonks.co/web-components/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Web components

# Icons as a web component

One dependency-free `<icon-monks>` element gives any page access to all 70,000+ icons, with no framework required.

| Package | @icon-monks/web                                                  |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/web                                            |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold, fill and duotone                           |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## Install

From a CDN, with no build step:

```
<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@0.5.0"></script>
```

Or from npm:

```
npm install @icon-monks/web

// once, anywhere in your app
import '@icon-monks/web';
```

## Use an icon

```
<icon-monks name="house"></icon-monks>
<icon-monks name="heart" weight="fill" size="32" color="crimson" label="Favorite"></icon-monks>
```

## Attributes

`name`, `weight`, `size`, `color`, `mirrored` and `label`. Icons are hidden from screen readers unless you set `label`, which becomes the accessible name.

See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for hiding decorative icons and labeling controls.

To size and color the element with Tailwind CSS, see [Tailwind CSS icons](https://www.iconmonks.co/guides/tailwind-css-icons/).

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

### Does it work in Angular?

Yes. Add CUSTOM\_ELEMENTS\_SCHEMA to the module or standalone component that uses it, then use the element in templates.

### Can I use it in WordPress?

Yes. Load the script once in your theme, then use the element in any block that accepts HTML.

### How big is the script?

About 3 KB. Each icon is fetched the first time a page uses it, about 1 KB per icon and weight, and cached. For offline use, import `@icon-monks/web/all`, which holds every icon in every weight up front (about 23 MB).

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
