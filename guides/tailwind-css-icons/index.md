---
title: "Tailwind CSS Icons: Size, Color and Dark Mode | Icon Monks"
description: "Style Tailwind CSS icons with size-6 and text-* classes. Code for React, Vue, inline SVG, web components and the icon font, plus hover, dark mode and fixes."
url: https://www.iconmonks.co/guides/tailwind-css-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. [Guides](https://www.iconmonks.co/guides/)
3. Tailwind CSS

# How to use icons with Tailwind CSS

To style icons with Tailwind CSS, add a size class such as `size-6` and a text color class such as `text-rose-600` to the icon. Icon Monks icons are drawn in `currentColor`, so `text-*` classes set their color and `size-*` classes set their size. The same classes work in React, Vue, inline SVG and the icon font, with no Tailwind plugin. Icon Monks has 70,000+ free icons under the MIT license.

## Steps

1. **Pick a package.** Use @icon-monks/react for React and Next.js, @icon-monks/vue for Vue and Nuxt, the icon-monks web component or the icon font for plain HTML, or copy an SVG file.
2. **Add the icon.** Import the icon by name, or add the element or class for your platform.
3. **Set the size.** Add size-6 for 24 px, or size-5 for 20 px. On the web component and the icon font, use a text size class such as text-2xl.
4. **Set the color.** Add a text color class such as text-slate-700, and leave out the color prop or attribute.
5. **Add states.** Use hover:, group-hover: and dark: with text color classes.

## At a glance

| Platform                     | Size with Tailwind                                                                                                              | Color with Tailwind                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| React (@icon-monks/react)    | size-6 (24 px) or w-6 h-6                                                                                                       | text-rose-600 (leave out color prop)       |
| Vue (@icon-monks/vue)        | size-6 (24 px) or w-6 h-6                                                                                                       | text-rose-600 (leave out color prop)       |
| Inline SVG                   | size-6 (24 px) or w-6 h-6                                                                                                       | text-rose-600 (with fill="currentColor")   |
| SVG in an img tag            | size-6 (24 px)                                                                                                                  | Not possible with text-\*. Use inline SVG. |
| Web component (<icon-monks>) | text-2xl (24 px) or size="24"                                                                                                   | text-rose-600 (leave out color attribute)  |
| Icon font (@icon-monks/font) | text-2xl (24 px)                                                                                                                | text-rose-600                              |
| Weights                      | Five in SVG packages (Light, Regular default, Bold, Fill, Duotone) and four single-color weights in the icon font (no duotone). |                                            |
| Library                      | 70,000+ free icons, MIT license.                                                                                                |                                            |

## React

```
import { Heart } from '@icon-monks/react';

<Heart className="size-6 text-rose-600 hover:text-rose-700 dark:text-rose-400" weight="fill" />
```

`size-6` wins over the default `1em` size, and it also wins over a `size` prop. Leave out `color` so `text-*` controls the fill. See [React icons](https://www.iconmonks.co/react-icons/) for install and props.

## Vue

```
<script setup>
import { Heart } from '@icon-monks/vue';
</script>

<template>
  <Heart class="size-6 text-rose-600" weight="fill" />
</template>
```

The `class` falls through to the `<svg>`, so the same size and color classes apply. See [Vue icons](https://www.iconmonks.co/vue-icons/) for install and props.

## Inline SVG and img

```
<svg class="size-6 text-rose-600" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M179.92 182.79Q230 139.49 230 98.05A56 56 0 0 0 148.07 47.96A55.14 55.14 0 0 0 128 65.53A55.31 55.31 0 0 0 107.93 47.96A55.94 55.94 0 0 0 26 98Q26 139.49 76.08 182.79Q91.39 196.03 109.73 207.94A226.71 226.71 0 0 0 125.14 217.28A6 6 0 0 0 130.86 217.28A226.87 226.87 0 0 0 146.27 207.94Q164.61 196.03 179.92 182.79ZM38 98A43.97 43.97 0 0 1 102.37 58.59A44 44 0 0 1 122.48 80.35A6 6 0 0 0 133.52 80.35A44 44 0 0 1 218 97.95Q218 134.01 172.08 173.71Q157.39 186.41 139.73 197.87Q132.98 202.26 128 205.13Q123.02 202.26 116.27 197.87Q98.61 186.41 83.92 173.71Q38 134.01 38 98Z"/></svg>
```

```
<img src="/svg/regular/heart.svg" alt="" class="size-6">
```

Inline SVG with `fill="currentColor"` takes the text color from `text-*`. An icon loaded with an `<img>` tag can take a size class, and `text-*` does not reach inside the image. Use inline SVG when you need to change the color. See [SVG icons](https://www.iconmonks.co/svg-icons/) for files and helpers.

## Web component

```
<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@0.5.0"></script>
```

```
<icon-monks name="heart" class="text-2xl text-rose-600"></icon-monks>
<icon-monks name="heart" size="24" class="text-rose-600"></icon-monks>
```

Without a `size` attribute, the drawn inner `<svg>` is `1em` tall, so a text size class such as `text-2xl` sets 24 px. You can also set `size="24"`. A `size-6` class on `<icon-monks>` sizes the host element and leaves the drawn inner `<svg>` at 16 px (`1em`). Use `text-2xl`, `size="24"`, or `size-6 [&>svg]:size-full`. Leave out the `color` attribute so `text-*` sets the color. See [web components](https://www.iconmonks.co/web-components/) for attributes and install.

## Icon font

```
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@0.5.0/dist/index.css">
```

```
<i class="im im-heart text-2xl text-rose-600" aria-hidden="true"></i>
<i class="im im-heart im-bold text-2xl text-rose-600" aria-hidden="true"></i>
```

The icon font ships four single-color weights (`light`, `regular`, `bold`, `fill`) and no duotone. Size the glyph with a text size class and color it with a text color class. See the [icon font](https://www.iconmonks.co/icon-font/) for weights and setup.

## Size reference

| Class   | Size  |
| ------- | ----- |
| size-4  | 16 px |
| size-5  | 20 px |
| size-6  | 24 px |
| size-8  | 32 px |
| w-6 h-6 | 24 px |

`size-*` has been built in since Tailwind CSS 3.4\. `w-6 h-6` sets the same 24 px size.

## Color, hover and dark mode

```
<Heart className="size-6 text-slate-700 hover:text-slate-900 dark:text-slate-300" />
```

`hover:` changes the color when the pointer is over the icon. `dark:` follows `prefers-color-scheme` by default unless the project configures class-based dark mode. See [how to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/) for props and CSS on every platform.

## Icons inside buttons

```
<button type="button" className="group inline-flex items-center gap-2 rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-100">
  <Gear aria-hidden="true" className="size-5 shrink-0 text-slate-500 group-hover:text-slate-900" />
  Settings
</button>
```

```
<button type="button" aria-label="Search" className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100">
  <MagnifyingGlass aria-hidden="true" className="size-6" />
</button>
```

Use `group` on the button and `group-hover:` on the icon so the icon color changes when the whole control is hovered. Add `shrink-0` so a flex row cannot squash the icon. An icon-only button needs `aria-label` on the button and `aria-hidden="true"` on the icon. See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for labels, contrast and target size.

## Duotone with Tailwind

Duotone icons use `currentColor` with a 20% opacity secondary layer, so a single `text-*` class colors both layers automatically. The icon font does not include duotone.

## Tailwind CSS v4

`size-*`, `text-*`, `hover:`, `group-hover:` and `dark:` work the same in Tailwind CSS v3.4 and v4\. In v4, import Tailwind with `@import "tailwindcss";` and keep full class names in templates. Avoid building class names dynamically by string concatenation.

## Troubleshooting

| Problem                           | Fix                                                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Icon ignores the text color class | Remove the color prop or attribute, because it sets a fixed fill that overrides currentColor.                   |
| Web component ignores size-6      | The inner SVG defaults to 1em. Use text-2xl, size="24", or size-6 \[&>svg\]:size-full.                          |
| Icon squashed in a flex row       | Add shrink-0 to the icon class list.                                                                            |
| Icon sits on its own line         | Tailwind Preflight sets svg to display: block. Wrap the icon and label in inline-flex items-center gap-2.       |
| dark: ignores the theme toggle    | dark: follows prefers-color-scheme by default. Configure a custom dark variant for class-based toggles.         |
| Tailwind classes have no effect   | Confirm full class names appear in source files scanned by Tailwind (never assemble class strings dynamically). |

## Related pages

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Next.js icons](https://www.iconmonks.co/guides/nextjs-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [Accessible icons](https://www.iconmonks.co/guides/accessible-icons/)
* [Tailwind CSS logo](https://www.iconmonks.co/icon/tailwind-css-logo/)

## Frequently asked questions

### How do I change icon size in Tailwind CSS?

Add a size class to the icon, for example size-6 for 24 px or size-5 for 20 px. w-6 h-6 does the same. On the web component and the icon font, use a text size class such as text-2xl, or the size attribute on the web component.

### How do I change icon color in Tailwind CSS?

Add a text color class such as text-rose-600\. Icon Monks icons use currentColor, so they take the text color. Leave out the color prop or attribute, because it sets a fixed fill.

### Do I need a Tailwind plugin for Icon Monks?

No. The icons use currentColor and accept a class, so the utilities you already have are enough.

### Why is my icon the wrong size with Tailwind?

A size-\* class wins over the size prop, so check for another CSS rule, or check that the icon is not squeezed by a flex row. Add shrink-0 if it is. On the web component, size-6 does not resize the drawn icon, so use text-2xl or size="24".

### Do these classes work with Tailwind CSS v4?

Yes. size-\*, text-\*, hover:, group-hover: and dark: work the same in Tailwind CSS v3.4 and v4.

### Can I use Icon Monks with Tailwind in Next.js or Nuxt?

Yes. Install the React or Vue package and add classes as shown above. See the Next.js guide for Server Component setup.

### Are Icon Monks icons free to use with Tailwind CSS?

Yes. Icon Monks has 70,000+ free icons under the MIT license, so you can use them in personal and commercial projects.

## More guides

* [Icons in Figma](https://www.iconmonks.co/guides/use-icons-in-figma/)
* [Color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [SVG vs icon font](https://www.iconmonks.co/guides/svg-vs-icon-font/)
* [Choosing a weight](https://www.iconmonks.co/guides/choose-icon-weight/)
* [Next.js](https://www.iconmonks.co/guides/nextjs-icons/)
* [Accessible icons](https://www.iconmonks.co/guides/accessible-icons/)
* [Choosing a library](https://www.iconmonks.co/guides/choose-icon-library/)
* [MCP server](https://www.iconmonks.co/guides/icon-mcp-server/)

Written by Atiqur Rahaman, Founder & CEO, Design Monks & Dev Monks at [Design Monks](https://www.designmonks.co/). [About Icon Monks](https://www.iconmonks.co/about/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
