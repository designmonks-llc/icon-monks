---
title: "React Icon Library: Free SVG Icon Components | Icon Monks"
description: "Free React icon library: 6,054 SVG icon components in five weights. Typed, tree-shakeable, with size, color and weight props. Works in Next.js. MIT licensed."
url: https://www.iconmonks.co/react-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. React icons

# React icon library

`@icon-monks/react` is a free, MIT licensed React icon library with 6,054 icon components, each in five weights: light, regular, bold, fill and duotone. Install it with `npm install @icon-monks/react` and import icons by name. It is typed for TypeScript and tree-shakeable, and it works in Next.js Server Components.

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

## Choose a weight

Set the `weight` prop to `light`, `regular`, `bold`, `fill` or `duotone`. The default is `regular`.

```
import { Bell } from '@icon-monks/react';

<Bell weight="light" />
<Bell weight="regular" />
<Bell weight="bold" />
<Bell weight="fill" />
<Bell weight="duotone" />
```

## Props

| Prop     | Values                                   |
| -------- | ---------------------------------------- |
| size     | Number or CSS length, default 1em        |
| color    | Any CSS color, default currentColor      |
| weight   | light regular bold fill duotone          |
| mirrored | Flips the icon for right-to-left layouts |

`className` and standard SVG attributes pass through to the `<svg>`. Every icon is also exported with an `Icon` suffix (`HouseIcon`) and as a deep import (`@icon-monks/react/icons/House`).

## Set defaults for a whole tree

```
import { IconContext, House, Bell } from '@icon-monks/react';

<IconContext.Provider value={{ size: 24, weight: 'duotone' }}>
  <House /> <Bell />
</IconContext.Provider>
```

## TypeScript

The package ships TypeScript declarations for every component and prop.

```
import { House, type Icon, type IconWeight } from '@icon-monks/react';

const weight: IconWeight = 'bold';
const MenuIcon: Icon = House;

export function Menu() {
  return <MenuIcon weight={weight} size={20} />;
}
```

## Tree shaking and bundle size

The package is ESM and marked `sideEffects: false`. Each icon is its own ES module, so bundlers include only the icons you import. The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside. 20 icons cost roughly 27 KB gzipped no matter how many icons the library holds.

## Use with Next.js

From version 0.4.3 the icons work as React Server Components in the App Router. You can import them in a Server Component with no `'use client'` directive. They render to plain SVG in the server HTML. See the [Next.js guide](https://www.iconmonks.co/guides/nextjs-icons/) for App Router setup.

## Style icons with Tailwind CSS

Pass `className` and leave out the `color` prop so the text color class applies. See [Tailwind CSS icons](https://www.iconmonks.co/guides/tailwind-css-icons/) for more patterns.

```
import { Gear } from '@icon-monks/react';

<Gear className="size-6 text-slate-700" />
```

## Accessibility

Every prop passes through to the `<svg>`, so you control what screen readers hear. Hide decorative icons with `aria-hidden`, label icon-only buttons on the button, and give a meaningful standalone icon `role="img"` and an `aria-label`.

```
<House aria-hidden="true" /> Home
<button aria-label="Delete"><Trash aria-hidden="true" /></button>
<Warning role="img" aria-label="Warning" color="orange" />
```

See the [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) for hiding decorative icons, labeling icon-only buttons and checking contrast, focus and target size.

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

[Browse all 6,054 icons](https://www.iconmonks.co/) · [Browse by category](https://www.iconmonks.co/categories/)

See also [Vue icons](https://www.iconmonks.co/vue-icons/) and [SVG icons](https://www.iconmonks.co/svg-icons/).

## Frequently asked questions

### Does it work with Next.js and server components?

Yes. They render to plain SVG on the server, in static exports and in client components. From version 0.4.3 they also work as React Server Components in the App Router. See the [Next.js guide](https://www.iconmonks.co/guides/nextjs-icons/).

### Will importing one icon bundle all of them?

No. Each icon is its own ES module, so bundlers such as Vite, webpack and Next.js include only the icons you import.

### Is it typed?

Yes. The package ships TypeScript declarations for every component and prop.

### How do I switch from another icon library?

Install @icon-monks/react, then change your imports one file at a time. Both sets can run side by side while you migrate. Search by concept, because names differ between libraries. The size and color props work in the usual way. See [Compare icon libraries](https://www.iconmonks.co/compare/) for dated figures.

### Does it work with Vite, Remix and Astro?

Yes. It is a plain ES module package with React as a peer dependency, so it works in any React setup, including Vite, Remix, Astro islands and Gatsby.

### How do I change the weight of a React icon?

Set the weight prop to light, regular, bold, fill or duotone. The default is regular.

### Can I style React icons with Tailwind CSS?

Yes. Pass className, for example className="size-6 text-slate-700". Leave out the color prop so the text color class applies.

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
