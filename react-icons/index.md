---
title: "React Icons: 70,000+ Free SVG Components | Icon Monks"
description: "Install 70,000+ free React icon components in six weights. Typed, tree-shakeable, with size, color and weight props and an IconContext for defaults. MIT licensed."
url: https://www.iconmonks.co/react-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. React icons

# React icons

70,000+ free icon components for React, each in six weights. Typed for TypeScript, tree-shakeable, and styled with plain props.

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
| weight   | thin light regular bold fill duotone     |
| mirrored | Flips the icon for right-to-left layouts |

Any other SVG attribute, such as `aria-label` or `className`, passes through to the `<svg>`. Every icon is also exported with an `Icon` suffix (`HouseIcon`) and as a deep import (`@icon-monks/react/icons/House`).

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

Yes. Icons are plain SVG components with no browser-only code, so they render on the server, in static exports and in client components.

### Will importing one icon bundle all of them?

No. Each icon is its own ES module, so bundlers such as Vite, webpack and Next.js include only the icons you import.

### Is it typed?

Yes. The package ships TypeScript declarations for every component and prop.

## Other platforms

* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)
