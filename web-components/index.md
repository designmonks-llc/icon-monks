---
title: "Web Component Icons: 70,000+ Free Icons for HTML | Icon Monks"
description: "Web component icons for plain HTML: add 70,000+ free icons with one <icon-monks> script tag, no build step. Five weights, CDN or npm, MIT licensed."
url: https://www.iconmonks.co/web-components/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Web components

# Icons as a web component

Web component icons are icons added to a page with a custom HTML element. Icon Monks gives you one dependency-free element, `<icon-monks>`, for all 70,000+ free icons. Load one script from a CDN or install `@icon-monks/web` with npm, then write `<icon-monks name="house"></icon-monks>` in plain HTML. Set the weight, size, color and label with attributes. It works in plain HTML, Angular, Svelte, Astro and WordPress, with no framework required.

| Package | @icon-monks/web                                                  |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/web                                            |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular (default), bold, fill and duotone                 |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## What is an icon web component?

An icon web component is a custom HTML element that draws an icon from its attributes. The browser treats `<icon-monks>` like any other tag, so you can use it in plain HTML files, CMS templates and frameworks that render HTML. The Icon Monks web component is the `@icon-monks/web` package. It draws SVG, so every icon stays sharp at any size and comes in all five weights: light, regular, bold, fill and duotone.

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

Import the package once, anywhere in your app. The CDN script works in plain HTML, CMS themes and page builders. See [getting started](https://www.iconmonks.co/getting-started/) for every platform.

## Use an icon

```
<icon-monks name="house"></icon-monks>
<icon-monks name="heart" weight="fill" size="32" color="crimson" label="Favorite"></icon-monks>
```

The `name` attribute takes the icon name exactly as it appears on its icon page, in lowercase with hyphens. Replace `house` with any name from the [icon browser](https://www.iconmonks.co/).

## Attributes

| Attribute | Values                                                             | Default      |
| --------- | ------------------------------------------------------------------ | ------------ |
| name      | Icon name in lowercase kebab-case, as on the website               | None         |
| weight    | light, regular, bold, fill, duotone                                | regular      |
| size      | Any CSS length, such as 24px or 1.5em                              | 1em          |
| color     | Any CSS color                                                      | currentColor |
| mirrored  | Present to flip the icon for right-to-left layouts                 | Off          |
| label     | Accessible name. Without it the icon is hidden from screen readers | None         |

Attributes can change after the page loads, and the icon updates.

See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for hiding decorative icons and labeling controls.

To size and color the element with Tailwind CSS, see [Tailwind CSS icons](https://www.iconmonks.co/guides/tailwind-css-icons/).

## Choose a weight

Set `weight` to `light`, `regular`, `bold`, `fill` or `duotone`. Regular is the default. Duotone layers an outline over a 20% tint. An unknown weight falls back to regular.

```
<icon-monks name="bell" weight="light|regular|bold|fill|duotone"></icon-monks>
```

For help picking a weight, see [how to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

## Size and color web component icons

Without a `size` attribute, the icon is `1em` tall and wide, so it follows the font size of the text around it. Set `size` for a fixed size. Without a `color` attribute, the icon draws in `currentColor` and takes the text color. Set `color` for a fixed color. More examples are in [how to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/).

```
<icon-monks name="heart" size="32" color="crimson"></icon-monks>

<span style="font-size: 24px; color: teal">
  <icon-monks name="heart"></icon-monks> Saved
</span>
```

## Web component icons with Tailwind CSS

With Tailwind CSS, set the size with a text size class such as `text-2xl` for 24 px, or set `size="24"`. A `size-6` class on `<icon-monks>` sizes the element and leaves the drawn icon at 16 px. If you want `size-6`, add `[&>svg]:size-full`. Leave out the `color` attribute so text color classes set the color. Full details are in [how to use icons with Tailwind CSS](https://www.iconmonks.co/guides/tailwind-css-icons/).

```
<icon-monks name="heart" class="text-2xl text-rose-600"></icon-monks>
<icon-monks name="heart" size="24" class="text-rose-600"></icon-monks>
```

## Make web component icons accessible

The element sets `aria-hidden="true"` by default, so decorative icons need no extra markup. When an icon carries meaning on its own, add `label` in the markup, and the element sets `role="img"` with that `aria-label`. For an icon-only button or link, leave the icon unlabeled and put `aria-label` on the button or link. See [how to make icons accessible](https://www.iconmonks.co/guides/accessible-icons/).

```
<icon-monks name="heart" label="Favorite"></icon-monks>

<button aria-label="Delete"><icon-monks name="trash"></icon-monks></button>
```

## How icons load

The script is about 3 KB. Each icon is fetched the first time a page uses it, about 1 KB per icon and weight, and cached for the rest of the visit. While an icon loads, the element holds its space so the layout does not jump.

Self-hosting or a strict content security policy: serve a copy of the package `dist/icons` folder and point the script at it with `data-base`. With npm, call `setIconBase` instead.

```
<script src="/assets/icon-monks/icon-monks.js" data-base="/assets/icon-monks/icons/"></script>
```

```
import { setIconBase } from '@icon-monks/web';
setIconBase('/assets/icon-monks/icons/');
```

Offline use, or every icon up front: use the full bundle, which holds every icon in every weight (about 23 MB).

```
import '@icon-monks/web/all';
```

## Use it in Angular, Svelte, Astro and WordPress

| Setup            | How                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| Plain HTML       | Add the CDN script, then write the element.                                                                         |
| Angular          | Add CUSTOM\_ELEMENTS\_SCHEMA to the module or standalone component that uses the element, then use it in templates. |
| Svelte and Astro | Add the CDN script or import the npm package, then write the element in your markup.                                |
| WordPress        | Load the script once in your theme, then use the element in any block that accepts HTML.                            |

## Web component or icon font?

Both work in plain HTML with no build step. The web component draws SVG, includes duotone, loads only the icons a page uses, and sets its own `aria-hidden`. The [icon font](https://www.iconmonks.co/icon-font/) uses CSS classes and flows with text, and it includes four weights. The full comparison is in [SVG icons vs icon fonts](https://www.iconmonks.co/guides/svg-vs-icon-font/).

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

### What are web component icons?

Web component icons are icons added to a page with a custom HTML element. With Icon Monks, you load one script and write a tag such as <icon-monks name="house"></icon-monks> in plain HTML.

### How do I add Icon Monks web component icons to a page?

Add the CDN script tag, or install @icon-monks/web with npm and import it once. Then add the element with a name attribute, for example <icon-monks name="house"></icon-monks>.

### Which attributes does the icon-monks element support?

name, weight, size, color, mirrored and label. The default weight is regular, the default size is 1em, and the default color is currentColor.

### Does it work in Angular, Svelte, Astro and WordPress?

Yes. It is a standard custom element, so it works in plain HTML and in frameworks that render HTML. In Angular, add CUSTOM\_ELEMENTS\_SCHEMA to the module or standalone component that uses it. In WordPress, load the script once in your theme and use the element in any block that accepts HTML.

### How do I size a web component icon with Tailwind CSS?

Use a text size class such as text-2xl, or set size="24". A size-6 class on the element sizes the element and leaves the drawn icon at 16 px, so add \[&>svg\]:size-full if you use size-6.

### Are web component icons accessible?

Yes. The element sets aria-hidden="true" by default. Add a label attribute when the icon carries meaning on its own, and the element sets role="img" with that aria-label. For an icon-only button, label the button instead.

### How big is the script?

About 3 KB. Each icon is fetched the first time a page uses it, about 1 KB per icon and weight, and cached. For offline use, import @icon-monks/web/all, which holds every icon in every weight up front (about 23 MB).

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 30 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
