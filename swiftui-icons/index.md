---
title: "SwiftUI Icons: Free Icons for iOS and macOS | Icon Monks"
description: "Free SwiftUI icons for iOS and macOS: 6,054 designs in five weights. Install with Swift Package Manager, then set size, color, Dynamic Type and labels."
url: https://www.iconmonks.co/swiftui-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. SwiftUI icons

# SwiftUI and iOS icons

Icon Monks is a free, MIT licensed icon library for SwiftUI, with 6,054 designs in five weights: light, regular, bold, fill and duotone. Install the Swift package from GitHub, add `import IconMonks`, and show an icon with `IconMonkImage(.house)`. The package supports iOS 14, macOS 11, tvOS 14 and watchOS 7 or later.

| Package   | IconMonks                                                                     |
| --------- | ----------------------------------------------------------------------------- |
| Install   | .package(url: "https://github.com/designmonks-llc/icon-monks", from: "0.5.0") |
| Icons     | 6,054 icons in 31 categories                                                  |
| Weights   | Light, regular (default), bold, fill and duotone                              |
| License   | MIT: free for personal and commercial use, no attribution needed              |
| Version   | 0.5.0, released 2026-12-23                                                    |
| Assets    | 30,270 SwiftUI vector assets                                                  |
| Platforms | iOS 14+, iPadOS 14+, macOS 11+, tvOS 14+, watchOS 7+                          |

## How do I add icons to a SwiftUI app?

Add the Icon Monks repository as a Swift package in Xcode or in `Package.swift`.

### Install in Xcode

1. Choose File > Add Package Dependencies.
2. Enter <https://github.com/designmonks-llc/icon-monks>.
3. Choose version 0.5.0 or later, add the package, and select the IconMonks library for your app target.

### Install with Package.swift

```
dependencies: [
    .package(url: "https://github.com/designmonks-llc/icon-monks", from: "0.5.0")
],
```

Add the product to your target's dependencies:

```
.product(name: "IconMonks", package: "icon-monks")
```

Version 0.5.0 is current.

## How do I show a SwiftUI icon?

```
import SwiftUI
import IconMonks

struct HomeView: View {
    var body: some View {
        VStack {
            IconMonkImage(.house)
            Label {
                Text("Home")
            } icon: {
                IconMonkImage(.house, size: 17)
            }
        }
    }
}
```

`IconMonkImage` is 24 points at the default text size and scales with Dynamic Type.

### Find the Swift name of an icon

Website names use hyphens, and Swift uses camelCase. The name is the same in every weight.

| Website                                                             | Swift                    |
| ------------------------------------------------------------------- | ------------------------ |
| [house](https://www.iconmonks.co/icon/house/)                       | IconMonk.house           |
| [arrow-right](https://www.iconmonks.co/icon/arrow-right/)           | IconMonk.arrowRight      |
| [magnifying-glass](https://www.iconmonks.co/icon/magnifying-glass/) | IconMonk.magnifyingGlass |

Each icon page shows copy-ready SwiftUI code. `IconMonk.allCases` lists every icon. If you have a website name as text, `IconMonk(rawValue: "arrow-right")` returns an optional `IconMonk` because `IconMonk` is a String-backed enum.

## Which icon weights are available in SwiftUI?

Every design comes in five weights. Regular is the default.

```
IconMonkImage(.heart, weight: .light)
IconMonkImage(.heart)                    // regular
IconMonkImage(.heart, weight: .bold)
IconMonkImage(.heart, weight: .fill)
IconMonkImage(.heart, weight: .duotone)
```

Duotone draws its secondary path at 20% opacity. Both paths take the same foreground color. Use fill for a selected state and regular for the unselected state, as a design suggestion. See [how to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

## How do I change the size and color of a SwiftUI icon?

### Scale with Dynamic Type

```
IconMonkImage(.bell, weight: .bold, size: 20, relativeTo: .headline)
    .foregroundStyle(.purple)
```

### Set a fixed size

```
Image(iconMonks: .house)
    .resizable()
    .scaledToFit()
    .frame(width: 24, height: 24)
    .foregroundStyle(.purple)
```

Icons are vector assets with preserved vector data and template rendering. Use size or frame to set the dimensions of Icon Monks icons.

### Color icons on older OS versions

`.foregroundStyle(_:)` needs iOS 15, macOS 12, tvOS 15 or watchOS 8\. On iOS 14, macOS 11, tvOS 14 and watchOS 7, use `.foregroundColor(_:)`.

```
IconMonkImage(.house)
    .foregroundColor(.purple)
```

See [how to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/).

## How do Icon Monks work with SF Symbols?

SF Symbols are Apple's built-in symbols. You can use both in the same view.

| Option           | Code                                              | Source                     |
| ---------------- | ------------------------------------------------- | -------------------------- |
| Apple SF Symbols | Image(systemName: "house")                        | Built into Apple platforms |
| Icon Monks       | Image(iconMonks: .house) or IconMonkImage(.house) | Icon Monks Swift package   |

Icon Monks uses the same icon names across its web, Flutter, Android and SwiftUI packages. This helps when an app and a website need matching icons.

## How do I make SwiftUI icons accessible?

| Situation                            | What to do                                    |
| ------------------------------------ | --------------------------------------------- |
| Icon next to visible text            | Hide the icon with .accessibilityHidden(true) |
| Icon-only button                     | Put .accessibilityLabel(...) on the button    |
| Standalone icon that carries meaning | Put .accessibilityLabel(...) on the icon      |

```
HStack {
    IconMonkImage(.gear)
        .accessibilityHidden(true)
    Text("Settings")
}

Button {
    // close the view
} label: {
    IconMonkImage(.x)
}
.accessibilityLabel("Close")

IconMonkImage(.heart)
    .accessibilityLabel("Favorite")
```

The package does not add labels or hide icons by default. Test with VoiceOver and with larger text sizes. See [how to make icons accessible](https://www.iconmonks.co/guides/accessible-icons/).

## How do I mirror SwiftUI icons for right-to-left languages?

Icon Monks has no mirroring option. For a directional icon, add Apple's modifier. Leave icons that should keep their direction, such as a clock or a check mark, without it.

```
IconMonkImage(.arrowRight)
    .flipsForRightToLeftLayoutDirection(true)
```

This modifier mirrors the view only when the layout direction is right to left.

## How do I use the icons in UIKit and AppKit?

### UIKit

```
import UIKit
import IconMonks

let tabIcon = IconMonk.gear.uiImage(.bold)
let imageView = UIImageView(image: tabIcon)
imageView.tintColor = .systemPurple
```

`uiImage()` returns an optional `UIImage` in template mode.

### AppKit

```
import AppKit
import IconMonks

if let menuIcon = IconMonk.gear.nsImage(.light) {
    menuIcon.isTemplate = true
}
```

## Can I use custom SVG icons in SwiftUI?

The Swift package already bundles its SVG files as vector assets, so you do not need to import them one by one. To use a single downloaded SVG, or an SVG of your own:

1. Download the SVG from [SVG icons](https://www.iconmonks.co/svg-icons/).
2. In Xcode, open your asset catalog and add an image set. Drag the SVG into it.
3. In the image set settings, set Render As to Template Image, and turn on Preserve Vector Data if you want the vector data kept.
4. Display the asset by its name.

```
Image("heart-custom")
    .resizable()
    .scaledToFit()
    .frame(width: 24, height: 24)
    .foregroundStyle(.purple)
```

Here `heart-custom` is an example name for an image set in your own app. The Icon Monks package does not load arbitrary SVG files at runtime.

## How many SwiftUI icons are included?

The Swift package includes 6,054 unique designs. Each comes in five weights, for 30,270 SwiftUI vector assets. Across the library, Icon Monks ships 30,270 SVGs and 90,810 files across SVG, Android and SwiftUI. Icon Monks is a free, open source library by [Design Monks](https://www.designmonks.co/), released under the [MIT license](https://www.iconmonks.co/license/).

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

## Frequently asked questions

### Which platforms are supported?

The Swift package supports iOS 14 and later, iPadOS 14 and later, macOS 11 and later, tvOS 14 and later, and watchOS 7 and later. It installs with Swift Package Manager. Package.swift does not list visionOS.

### Can I use them alongside SF Symbols?

Yes. SF Symbols are Apple's built-in symbols and load with Image(systemName:). Icon Monks icons load with Image(iconMonks:) and render as template images, so both take the foreground color you set.

### Is duotone included?

Yes. Use weight: .duotone. Duotone is one of five weights: light, regular, bold, fill and duotone. Its secondary path is drawn at 20% opacity in the same color as the main path.

### Why is my SwiftUI icon the wrong size?

Call .resizable() on Image(iconMonks:) before applying .frame(width:height:). Add .scaledToFit() to keep its proportions. For an icon that grows with the user's text size, use IconMonkImage, which is 24 points by default.

### Can I use custom SVG icons in SwiftUI?

Yes. Install the Icon Monks Swift package to use its bundled SVG assets by name. For a single SVG, download it and add it to an image set in your own Xcode asset catalog, then display it with Image and the asset name.

### How do I find a SwiftUI icon name?

Convert the website's kebab-case name to camelCase. The icon arrow-right is IconMonk.arrowRight. Every icon page also shows SwiftUI code, and IconMonk.allCases lists every icon in the package.

### Are Icon Monks SwiftUI icons free for commercial use?

Yes. Icon Monks is free and open source under the MIT license, for personal and commercial use. No attribution is needed in your interface.

## Related pages

* [How to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/)
* [How to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [How to make icons accessible](https://www.iconmonks.co/guides/accessible-icons/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [MIT license](https://www.iconmonks.co/license/)

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 29 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
