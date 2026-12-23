---
title: "React Icon Library: 70,000+ Free SVG Icon Components | Icon Monks"
description: "An open source React icon library with 70,000+ free SVG icon components in five weights. Typed, tree-shakeable, with size, color and weight props and an IconContext for defaults. MIT licensed."
url: https://www.iconmonks.co/react-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. React icons

# React icon library

70,000+ free SVG icon components for React, each in five weights. Typed for TypeScript, tree-shakeable, and styled with plain props.

| Package | @icon-monks/react                                                |
| ------- | ---------------------------------------------------------------- |
| Install | npm i @icon-monks/react                                          |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Light, regular, bold, fill and duotone                           |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.5.0, released 2026-12-23                                       |

## Install

```
npm install @icon-monks/react
```

## Use an icon

```
import { House, Heart } from '@icon-monks/react';

export function Nav() {
  return (
    <>
      <House />
      <Heart size={32} color="crimson" weight="fill" />
    </>
  );
}
```

## Set defaults for a whole tree

```
import { IconContext, House, Bell } from '@icon-monks/react';

<IconContext.Provider value={{ size: 24, weight: 'duotone' }}>
  <House /> <Bell />
</IconContext.Provider>
```

## Props

| Prop     | Values                                   |
| -------- | ---------------------------------------- |
| size     | Number or CSS length, default 1em        |
| color    | Any CSS color, default currentColor      |
| weight   | light regular bold fill duotone          |
| mirrored | Flips the icon for right-to-left layouts |

Any other SVG attribute, such as `aria-label` or `className`, passes through to the `<svg>`. Every icon is also exported with an `Icon` suffix (`HouseIcon`) and as a deep import (`@icon-monks/react/icons/House`).

## Accessibility

Every prop passes through to the `<svg>`, so you control what screen readers hear. Hide decorative icons with `aria-hidden`, label icon-only buttons on the button, and give a meaningful standalone icon `role="img"` and an `aria-label`.

```
<House aria-hidden="true" /> Home
<button aria-label="Delete"><Trash aria-hidden="true" /></button>
<Warning role="img" aria-label="Warning" color="orange" />
```

## Bundle size

The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside. The package is marked `sideEffects: false` and every icon is its own ES module, so 20 icons cost roughly 27 KB gzipped no matter how many icons the library holds.

## Use icons from an AI coding tool

The [Icon Monks MCP server](https://www.iconmonks.co/guides/icon-mcp-server/) can search the library and return React import code for a named icon and weight. Add it to Claude, Cursor or VS Code, then ask for the icon in plain words.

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

### Does it work with Next.js and server components?

Yes. They render to plain SVG on the server, in static exports and in client components. From version 0.4.3 they also work as React Server Components in the App Router; see the Next.js guide.

### Will importing one icon bundle all of them?

No. Each icon is its own ES module, so bundlers such as Vite, webpack and Next.js include only the icons you import.

### Is it typed?

Yes. The package ships TypeScript declarations for every component and prop.

### How do I switch from another icon library?

Install @icon-monks/react, then change your imports one file at a time. Both sets can run side by side while you migrate. Search by concept, because names differ between libraries. The size and color props work in the usual way. See [Compare icon libraries](https://www.iconmonks.co/compare/) for dated figures.

### Does it work with Vite, Remix and Astro?

Yes. It is a plain ES module package with React as a peer dependency, so it works in any React setup, including Vite, Remix, Astro islands and Gatsby.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
