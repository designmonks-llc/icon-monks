---
title: "Vue Icons: 70,000+ Free Vue 3 Icon Components | Icon Monks"
description: "70,000+ free Vue 3 icon components in six weights, with size, color and weight props and app-wide defaults through provide/inject. Tree-shakeable and MIT licensed."
url: https://www.iconmonks.co/vue-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Vue icons

# Vue icons

70,000+ free icon components for Vue 3 and Nuxt, each in six weights, tree-shakeable and fully typed.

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

`size`, `color`, `weight` (`thin`, `light`, `regular`, `bold`, `fill`, `duotone`) and `mirrored`. Other attributes fall through to the `<svg>`.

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

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)
