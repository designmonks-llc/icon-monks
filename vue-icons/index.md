---
title: "Vue Icons: 70,000+ Free Vue 3 Icon Components | Icon Monks"
description: "70,000+ free Vue 3 icon components in five weights, with size, color and weight props and app-wide defaults through provide/inject. Tree-shakeable and MIT licensed."
url: https://www.iconmonks.co/vue-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Vue icons

# Vue icons

70,000+ free icon components for Vue 3 and Nuxt, each in five weights, tree-shakeable and fully typed.

| Package | @icon-monks/vue                                                  |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/vue                                            |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold, fill and duotone                           |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## Install

```
npm install @icon-monks/vue
```

## Use an icon

```
<script setup>
import { House, Heart } from '@icon-monks/vue';
</script>

<template>
  <House />
  <Heart :size="32" color="crimson" weight="fill" />
</template>
```

## Set defaults

```
<script setup>
import { provide } from 'vue';
import { IconContextKey } from '@icon-monks/vue';

provide(IconContextKey, { size: 24, weight: 'bold' });
</script>
```

## Props

| Prop     | Values                                   |
| -------- | ---------------------------------------- |
| size     | Number or CSS length, default 1em        |
| color    | Any CSS color, default currentColor      |
| weight   | light regular bold fill duotone          |
| mirrored | Flips the icon for right-to-left layouts |

Other attributes, such as `class` and `aria-label`, fall through to the `<svg>`.

## Use with Nuxt

Import icons in any component; they render on the server and hydrate with no extra setup. To register a few icons globally, add a plugin:

```
// plugins/icons.ts
import { House, Gear } from '@icon-monks/vue';

export default defineNuxtPlugin((app) => {
  app.vueApp.component('IconHouse', House);
  app.vueApp.component('IconGear', Gear);
});
```

## Bundle size

The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside. The package is marked `sideEffects: false`, so Vite and webpack drop every icon you don't import.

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

### Does it work with Nuxt?

Yes. The components render on the server and in the browser, so they work in Nuxt pages, layouts and components.

### Does it support Vue 2?

The package targets Vue 3\. For Vue 2 projects, use the web component or the SVG files.

### Is it tree-shakeable?

Yes. Each icon is a separate module, so only the icons you import end up in your bundle.

### How do I switch from Lucide, Heroicons or Phosphor?

Install @icon-monks/vue and change imports one component at a time; both libraries can run side by side while you migrate. The size and color props work the same way. See the comparison pages for each library.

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
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
