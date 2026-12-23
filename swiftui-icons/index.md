---
title: "SwiftUI Icons: 70,000+ Free Icons for iOS and macOS | Icon Monks"
description: "70,000+ free icons for SwiftUI and UIKit as a Swift package. Vector assets in five weights with template rendering for iOS, macOS, tvOS and watchOS."
url: https://www.iconmonks.co/swiftui-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. SwiftUI icons

# SwiftUI and iOS icons

70,000+ free vector icons for SwiftUI and UIKit on iOS, macOS, tvOS and watchOS, in all five weights including duotone.

| Package | IconMonks                                                                     |
| ------- | ----------------------------------------------------------------------------- |
| Install | .package(url: "https://github.com/designmonks-llc/icon-monks", from: "0.5.0") |
| Icons   | 6,054 icons in 31 categories                                                  |
| Weights | Light, regular, bold, fill and duotone                                        |
| License | MIT: free for personal and commercial use, no attribution needed              |
| Version | 0.5.0, released 2026-12-23                                                    |

## Install

In Xcode choose File > Add Package Dependencies and enter the repository URL, or add it to `Package.swift`:

```
.package(url: "https://github.com/designmonks-llc/icon-monks", from: "0.5.0")
```

## Use an icon

```
import IconMonks

Image(iconMonks: .house)
    .resizable()
    .frame(width: 24, height: 24)
    .foregroundStyle(.purple)   // iOS 15+; .foregroundColor on iOS 14

Image(iconMonks: .heart, weight: .fill)
let tabIcon = IconMonk.gear.uiImage(.bold)   // UIKit
```

## How it works

Icons ship as vector assets with preserved vector data and template rendering, so they stay sharp at any size and take the tint color, just like SF Symbols.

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

### Which platforms are supported?

iOS, iPadOS, macOS, tvOS and watchOS through Swift Package Manager.

### Can I use them alongside SF Symbols?

Yes. They render as template images, so they follow foregroundStyle and tint the same way.

### Is duotone included?

Yes. All five weights, including duotone, are available.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
