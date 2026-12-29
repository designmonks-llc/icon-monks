---
title: "Flutter Icons: 70,000+ Free IconData Icons | Icon Monks"
description: "Free Flutter icons as IconData for the standard Icon widget. Install icon_monks, use four weights, set size and color with IconTheme, on any Flutter platform."
url: https://www.iconmonks.co/flutter-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Flutter icons

# Flutter icons

Icon Monks has 70,000+ icons in 5 weights. For Flutter, icon\_monks ships four weights, light, regular, bold and fill, as `IconData` constants for the standard `Icon` widget.

Add the [icon\_monks](https://pub.dev/packages/icon%5Fmonks) package with `flutter pub add icon_monks`, then add the import line for `package:icon_monks/icon_monks.dart`. Use any icon with the standard `Icon` widget, for example `Icon(IconMonks.house)`. The package needs Flutter 3.10.0 or later and has no dependencies beyond Flutter itself.

| Package      | [icon\_monks](https://pub.dev/packages/icon%5Fmonks)             |
| ------------ | ---------------------------------------------------------------- |
| Install      | flutter pub add icon\_monks                                      |
| Icons        | 6,054 icons in 31 categories                                     |
| Weights      | Light, regular, bold and fill                                    |
| License      | MIT: free for personal and commercial use, no attribution needed |
| Version      | 0.5.0, released 2026-12-23                                       |
| Requirements | Dart SDK 3.0.0 or later, before 4.0.0\. Flutter 3.10.0 or later. |

## How do I add icons to a Flutter app?

### Install the package

From the project directory, add [icon\_monks](https://pub.dev/packages/icon%5Fmonks). The command writes the dependency line for release 0.5.0.

```
flutter pub add icon_monks
```

```
dependencies:
  icon_monks: ^0.5.0
```

The package requires Dart SDK 3.0.0 or later, before 4.0.0, and Flutter 3.10.0 or later. That range is the environment block in the package pubspec.

```
environment:
  sdk: ">=3.0.0 <4.0.0"
  flutter: ">=3.10.0"
```

### Import and use an icon

Import the library once. `IconMonks.house` is the regular weight, and that shorthand works inside a const widget.

```
import 'package:icon_monks/icon_monks.dart';

const Icon(IconMonks.house)
```

### Use icons in buttons and navigation

These constants work with `Icon`, `IconButton`, `NavigationBar` and anything else that takes an icon. Add a `tooltip` when the button has no text label, so screen readers can announce it.

```
IconButton(icon: Icon(IconMonks.light.gear), onPressed: () {})
```

The other packages are on the [getting started](https://www.iconmonks.co/getting-started/) page.

## Which icon weights are available in Flutter?

Icon Monks for Flutter ships four weights: light, regular, bold and fill. Regular is the default, so `IconMonks.house` and `IconMonks.regular.house` show the same icon. For other weights, add the weight name, for example `Icon(IconMonks.bold.heart)` or `Icon(IconMonks.light.house)`. Duotone is not available in the Flutter package because icon fonts are single-color.

### Weight table

Each weight is its own bundled font. The Dart API exposes `IconMonks` plus `IconMonksThin`, `IconMonksLight`, `IconMonksRegular`, `IconMonksBold` and `IconMonksFill`. The access code column is the call you write in Dart.

| Weight  | Access code                                | Notes                                                         |
| ------- | ------------------------------------------ | ------------------------------------------------------------- |
| Light   | IconMonks.light.house                      | 8-unit stroke for large display sizes.                        |
| Regular | IconMonks.house or IconMonks.regular.house | Default 12-unit stroke. The shorthand works in const widgets. |
| Bold    | IconMonks.bold.house                       | 16-unit stroke for small sizes and busy screens.              |
| Fill    | IconMonks.fill.house                       | Solid shapes for selected states.                             |

Light

Regular

Bold

Fill

The house icon in each Flutter weight.

```
Icon(IconMonks.light.house)
Icon(IconMonks.house)                          // regular, same as IconMonks.regular.house
Icon(IconMonks.bold.heart, color: Colors.red)
Icon(IconMonks.fill.star, size: 32)
```

Icon Monks ships one font file per weight: IconMonks-Light, IconMonks-Regular, IconMonks-Bold and IconMonks-Fill. The `Icon` widget's `weight` argument targets a variable-font axis and has no effect on these files.

### When to use each weight

Use regular for most interface icons around 24 px, bold at 16 px and below, and light at large sizes. Fill marks a selected tab or toggle. Stroke widths and typical jobs for every weight are in the guide to [choosing an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

## How do I find an icon and its Dart name?

The [icon browser](https://www.iconmonks.co/) at iconmonks.co lists all 6,054 icons with search, categories and a weight switcher. Names on the site use kebab-case, and Dart names use camelCase, so arrow-right becomes `IconMonks.arrowRight` and brand logos end in Logo, such as `IconMonks.githubLogo`.

### Search icons on iconmonks.co

Search by name or tag in the [icon browser](https://www.iconmonks.co/), or open the [categories](https://www.iconmonks.co/categories/). A full list of all 6,054 names, with category and tags, is in [llms-full.txt](https://www.iconmonks.co/llms-full.txt). Entries there use the kebab-case site name, and the top of the file shows the Dart form, such as `Icon(IconMonks.shoppingCart)`.

### Name mapping

Hyphens drop out and the following letter is capitalized. A brand whose site name ends in `-logo` ends in `Logo` in Dart.

| Site name                                                       | Dart name               |
| --------------------------------------------------------------- | ----------------------- |
| [arrow-right](https://www.iconmonks.co/icon/arrow-right/)       | IconMonks.arrowRight    |
| [calendar-check](https://www.iconmonks.co/icon/calendar-check/) | IconMonks.calendarCheck |
| [github-logo](https://www.iconmonks.co/icon/github-logo/)       | IconMonks.githubLogo    |

### Popular icons

Common icons are below with the site name and the Dart constant. The browser is the full catalog.

* [house IconMonks.house](https://www.iconmonks.co/icon/house/)
* [magnifying-glass IconMonks.magnifyingGlass](https://www.iconmonks.co/icon/magnifying-glass/)
* [gear IconMonks.gear](https://www.iconmonks.co/icon/gear/)
* [user IconMonks.user](https://www.iconmonks.co/icon/user/)
* [bell IconMonks.bell](https://www.iconmonks.co/icon/bell/)
* [heart IconMonks.heart](https://www.iconmonks.co/icon/heart/)
* [star IconMonks.star](https://www.iconmonks.co/icon/star/)
* [envelope IconMonks.envelope](https://www.iconmonks.co/icon/envelope/)
* [shopping-cart IconMonks.shoppingCart](https://www.iconmonks.co/icon/shopping-cart/)
* [calendar IconMonks.calendar](https://www.iconmonks.co/icon/calendar/)
* [trash IconMonks.trash](https://www.iconmonks.co/icon/trash/)
* [plus IconMonks.plus](https://www.iconmonks.co/icon/plus/)
* [x IconMonks.x](https://www.iconmonks.co/icon/x/)
* [check IconMonks.check](https://www.iconmonks.co/icon/check/)
* [arrow-right IconMonks.arrowRight](https://www.iconmonks.co/icon/arrow-right/)
* [download IconMonks.download](https://www.iconmonks.co/icon/download/)
* [lock IconMonks.lock](https://www.iconmonks.co/icon/lock/)
* [camera IconMonks.camera](https://www.iconmonks.co/icon/camera/)
* [calendar-check IconMonks.calendarCheck](https://www.iconmonks.co/icon/calendar-check/)
* [github-logo IconMonks.githubLogo](https://www.iconmonks.co/icon/github-logo/)

[Browse all 70,000+ icons](https://www.iconmonks.co/) · [Browse by category](https://www.iconmonks.co/categories/)

## How do I change icon size and color?

Pass `size` and `color` to one `Icon`, or set both for a subtree with `IconTheme`. Icon Monks icons follow `IconTheme`.

### Per icon with size and color

These are the `Icon` widget's own arguments. Leave `size` and `color` off an icon to inherit the surrounding `IconTheme`.

```
Icon(IconMonks.bold.heart, color: Colors.red)
Icon(IconMonks.fill.star, size: 32)
```

### For a whole subtree with IconTheme

Wrap a row, a bar or a screen. Icons inside use that size and color unless they set their own.

```
IconTheme(
  data: const IconThemeData(size: 20, color: Colors.indigo),
  child: Row(children: [Icon(IconMonks.regular.house), Icon(IconMonks.regular.bell)]),
)
```

## Where can I find a list of all Flutter icons?

The [icon browser](https://www.iconmonks.co/) lists every Icon Monks icon, with search, categories and a weight switcher. Use it when you want all 6,054 icons and a preview of each weight. You can also [browse by category](https://www.iconmonks.co/categories/). Each icon page includes a Flutter snippet for that icon.

## Will icon fonts make my app bigger?

For the regular shorthands like `IconMonks.house`, Flutter keeps only the glyphs your release build uses. Using another weight, like `IconMonks.bold.house`, bundles that weight's whole font (about 1 MB).

## Can I use duotone icons in Flutter?

Duotone is not available in the Flutter package, because icon fonts are single-color. Use the [SVG files](https://www.iconmonks.co/svg-icons/) with [flutter\_svg](https://pub.dev/packages/flutter%5Fsvg). Every icon has a duotone SVG.

Building a native Apple app? See [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/).

## Frequently asked questions

### Does it work on iOS, Android, web and desktop?

Yes. The icons are fonts bundled with the package, so they work on Android, iOS, web, macOS, Windows and Linux.

### Is duotone available?

Duotone is not available in the Flutter package, because icon fonts are single-color. Use the [SVG files](https://www.iconmonks.co/svg-icons/) with [flutter\_svg](https://pub.dev/packages/flutter%5Fsvg).

### Does tree shaking remove unused icons?

For the regular shorthands like `IconMonks.house`, yes: Flutter keeps only the glyphs your release build uses. Using another weight, like `IconMonks.bold.house`, bundles that weight's whole font (about 1 MB).

### Is it free for commercial use?

Yes. icon\_monks is MIT licensed, free for personal and commercial use, with no attribution needed in your interface. Keep the license notice if you redistribute the icon files. Details are on the [license](https://www.iconmonks.co/license/) page.

### Which Flutter and Dart versions are required?

icon\_monks 0.5.0 requires Dart SDK 3.0.0 or later, before 4.0.0, and Flutter 3.10.0 or later. The only dependency is the Flutter SDK.

### How do I make an icon button accessible to screen readers?

Label an icon that carries meaning on its own with `semanticLabel`, for example `Icon(IconMonks.heart, semanticLabel: 'Favorite')`. TalkBack and VoiceOver announce that label, and it does not appear on screen. For an IconButton, set `tooltip`, which Flutter uses for accessibility, for example `IconButton(icon: Icon(IconMonks.x), tooltip: 'Close', onPressed: () {})`. When the icon sits next to visible text, leave `semanticLabel` unset so the text is the accessible name. The [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) covers the same choice for the web.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)
* [Android icons](https://www.iconmonks.co/jetpack-compose-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
