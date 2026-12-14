---
title: "Flutter Icons: 70,000+ Free IconData Icons | Icon Monks"
description: "Add 70,000+ free icons to Flutter with the icon_monks package. IconData constants in thin, light, regular, bold and fill that work with the standard Icon widget."
url: https://www.iconmonks.co/flutter-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Flutter icons

# Flutter icons

70,000+ free icons for Flutter as `IconData` constants that work with the standard `Icon` widget on every platform.

| Package | icon\_monks                                                      |
| ------- | ---------------------------------------------------------------- |
| Install | flutter pub add icon\_monks                                      |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Thin, light, regular, bold, fill and duotone                     |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.4.3, released 2026-11-03                                       |

## Install

```
flutter pub add icon_monks
```

## Use an icon

```
import 'package:icon_monks/icon_monks.dart';

Icon(IconMonks.house)                          // regular
Icon(IconMonks.bold.heart, color: Colors.red)
Icon(IconMonks.fill.star, size: 32)
```

## Weights

`thin`, `light`, `regular`, `bold` and `fill`. Each weight is a bundled font, so icons scale cleanly and take `IconTheme` colors.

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

### Does it work on iOS, Android, web and desktop?

Yes. The icons are fonts bundled with the package, so they work on every platform Flutter supports.

### Is duotone available?

Not in Flutter, because icon fonts are single-color. Use the SVG files with flutter\_svg if you need duotone.

### Does tree shaking remove unused icons?

For the regular shorthands like `IconMonks.house`, yes: Flutter keeps only the glyphs your release build uses. Using another weight, like `IconMonks.bold.house`, bundles that weight's whole font (about 1 MB).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 3 November 2026 with version 0.4.3\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
