---
title: "Vue Icons: Free Vue 3 and Nuxt Icon Components | Icon Monks"
description: "Free Vue 3 icon components in five weights, with size, color and weight props and defaults via provide/inject. Tree-shakeable, works with Nuxt. MIT licensed."
url: https://www.iconmonks.co/vue-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Vue icons

# Vue icons

`@icon-monks/vue` is a free, MIT licensed icon package for Vue 3 and Nuxt with 6,054 icon components, each in five weights: light, regular, bold, fill and duotone. Install it with `npm install @icon-monks/vue` and import icons by name in a `script setup` block. It is typed for TypeScript and tree-shakeable.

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

## Use an icon with script setup

```
<script setup>
import { House, Heart } from '@icon-monks/vue';
</script>

<template>
  <House />
  <Heart :size="32" color="crimson" weight="fill" />
</template>
```

## Choose a weight

Set the `weight` prop to `light`, `regular`, `bold`, `fill` or `duotone`. The default is `regular`.

```
<script setup>
import { Bell } from '@icon-monks/vue';
</script>

<template>
  <Bell weight="light" />
  <Bell weight="regular" />
  <Bell weight="bold" />
  <Bell weight="fill" />
  <Bell weight="duotone" />
</template>
```

## Props

| Prop     | Values                                   |
| -------- | ---------------------------------------- |
| size     | Number or CSS length, default 1em        |
| color    | Any CSS color, default currentColor      |
| weight   | light regular bold fill duotone          |
| mirrored | Flips the icon for right-to-left layouts |

`class` and `aria-label` fall through to the `<svg>`.

See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for when to hide an icon and when to label the control.

## Set defaults

```
<script setup>
import { provide } from 'vue';
import { IconContextKey } from '@icon-monks/vue';

provide(IconContextKey, { size: 24, weight: 'bold' });
</script>
```

## TypeScript

The package ships TypeScript declarations for every component and prop.

```
<script setup lang="ts">
import { House, type IconWeight } from '@icon-monks/vue';

const weight: IconWeight = 'bold';
</script>

<template>
  <House :weight="weight" />
</template>
```

## Use with Nuxt

Import icons in any component. They render on the server and hydrate with no extra setup. To register a few icons globally, add a plugin:

```
// plugins/icons.ts
import { House, Gear } from '@icon-monks/vue';

export default defineNuxtPlugin((app) => {
  app.vueApp.component('IconHouse', House);
  app.vueApp.component('IconGear', Gear);
});
```

## Tree shaking and bundle size

The package is ESM and marked `sideEffects: false`. Each icon is its own ES module, so Vite and webpack drop every icon you do not import. The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside.

## Style icons with Tailwind CSS

Add a `class` and the class falls through to the svg. See [Tailwind CSS icons](https://www.iconmonks.co/guides/tailwind-css-icons/) for more patterns.

```
<script setup>
import { Gear } from '@icon-monks/vue';
</script>

<template>
  <Gear class="size-6 text-slate-700" />
</template>
```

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

[Browse all 6,054 icons](https://www.iconmonks.co/) · [Browse by category](https://www.iconmonks.co/categories/)

See also [React icons](https://www.iconmonks.co/react-icons/), [Next.js icons](https://www.iconmonks.co/guides/nextjs-icons/) and [SVG icons](https://www.iconmonks.co/svg-icons/).

## Frequently asked questions

### Does it work with Nuxt?

Yes. The components render on the server and in the browser, so they work in Nuxt pages, layouts and components.

### Does it support Vue 2?

The package targets Vue 3\. For Vue 2 projects, use the web component or the SVG files.

### Is it tree-shakeable?

Yes. Each icon is a separate module, so only the icons you import end up in your bundle.

### How do I switch from another icon library?

Install @icon-monks/vue and change imports one component at a time. Both sets can run side by side while you migrate. The size and color props work in the usual way. See [Compare icon libraries](https://www.iconmonks.co/compare/) for dated figures.

### How do I change the weight of a Vue icon?

Set the weight prop to light, regular, bold, fill or duotone. The default is regular.

### Can I style Vue icons with Tailwind CSS?

Yes. Add a class, for example class="size-6 text-slate-700". The class falls through to the svg.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
