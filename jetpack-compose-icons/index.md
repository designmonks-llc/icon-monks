---
title: "Jetpack Compose Icons: Free Icons in 5 Weights for Android"
description: "Free Jetpack Compose icons as ImageVectors, plus XML VectorDrawables for Views. Five weights, Material 3 ready, installed from JitPack for Android apps."
url: https://www.iconmonks.co/jetpack-compose-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Android icons

# Jetpack Compose and Android icons

Icon Monks has 70,000+ icons in 5 weights. For Android, the library ships Compose `ImageVector`s and XML `VectorDrawable`s in all five weights, installed from JitPack.

Icon Monks gives Android apps Compose `ImageVector`s and XML `VectorDrawable`s in five weights, installed from [JitPack](https://jitpack.io/#designmonks-llc/icon-monks) as `com.github.designmonks-llc:icon-monks:v0.5.0`. Import one icon, such as `IconMonks.Regular.House`, and show it with the Compose `Icon` composable or an XML `ImageView`.

| Package      | [com.github.designmonks-llc:icon-monks](https://jitpack.io/#designmonks-llc/icon-monks) |
| ------------ | --------------------------------------------------------------------------------------- |
| Install      | implementation("com.github.designmonks-llc:icon-monks:v0.5.0")                          |
| Icons        | 6,054 icons in 31 categories                                                            |
| Weights      | Light, regular, bold, fill and duotone                                                  |
| License      | MIT: free for personal and commercial use, no attribution needed                        |
| Version      | 0.5.0, released 2026-12-23                                                              |
| Requirements | minSdk 21                                                                               |

## How do I add icons in Jetpack Compose?

### Add the JitPack repository

The Android library is published on [JitPack](https://jitpack.io/#designmonks-llc/icon-monks). Add the repository next to `google()` and `mavenCentral()` in `settings.gradle.kts`.

```
// settings.gradle.kts
dependencyResolutionManagement { repositories { google(); mavenCentral(); maven("https://jitpack.io") } }
```

### Add the dependency

Add the implementation line to `app/build.gradle.kts`. Version 0.5.0 is the current release.

```
// app/build.gradle.kts
implementation("com.github.designmonks-llc:icon-monks:v0.5.0")
```

### Import and show an icon

Each icon is an extension property in the package for its weight. Import `IconMonks` and the icon, then pass it to `Icon`. Give a meaningful icon a `contentDescription`.

```
import com.designmonks.icons.IconMonks
import com.designmonks.icons.regular.House

Icon(IconMonks.Regular.House, contentDescription = "Home")
```

The same `ImageVector`s work with `Icon`, `IconButton`, `NavigationBar` and other Material 3 components. The other packages are on the [getting started](https://www.iconmonks.co/getting-started/) page.

## How do I change the icon weight in Compose?

Icon Monks for Android has five weights: Light, Regular, Bold, Fill and Duotone. Pick the weight object in the call, for example `Icon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)` or `Icon(IconMonks.Duotone.Star, contentDescription = null)`. Import each icon from the package for its weight.

### The five weights

Light, Regular and Bold are outlines. Fill is solid. Duotone draws the first path at 0.2 fill alpha, then the outline on top. Stroke widths and typical jobs for every weight are in the guide to [choosing an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

| Weight  | Compose access          | XML drawable name  |
| ------- | ----------------------- | ------------------ |
| Light   | IconMonks.Light.House   | im\_house\_light   |
| Regular | IconMonks.Regular.House | im\_house          |
| Bold    | IconMonks.Bold.House    | im\_house\_bold    |
| Fill    | IconMonks.Fill.House    | im\_house\_fill    |
| Duotone | IconMonks.Duotone.House | im\_house\_duotone |

Light

Regular

Bold

Fill

Duotone

The house icon in light, regular, bold, fill and duotone.

### Weight examples

Bold with a tint, and duotone from the Android package. Size and color for Compose are also covered in the guide to [changing icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/).

```
import com.designmonks.icons.IconMonks
import com.designmonks.icons.regular.House
import com.designmonks.icons.bold.Heart
import com.designmonks.icons.duotone.Star

Icon(IconMonks.Regular.House, contentDescription = "Home")
Icon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)
Icon(IconMonks.Duotone.Star, contentDescription = null)
```

## How do I use the icons in XML layouts?

The Android library includes 30,270 VectorDrawable files. Use them in Views with an `ImageView`, including layouts that still use XML.

### VectorDrawable names

Regular icons are named `im_<name>`, such as `@drawable/im_house`. Other weights add the weight, such as `@drawable/im_heart_fill` or `@drawable/im_house_light`.

### ImageView example with tint

Drawables use `?android:attr/colorControlNormal` as their tint, matching Material icons. Override the color with `app:tint`.

```
<ImageView android:src="@drawable/im_house" app:tint="@color/brand" />
<ImageView android:src="@drawable/im_heart_fill" />
```

### Copying a few drawables into your app

Copy `src/main/res/drawable` into your app if you only need a few icons. Keep the file names so `im_house` and `im_heart_fill` still resolve.

## How do I find an icon and its name?

The [icon browser](https://www.iconmonks.co/) at iconmonks.co lists all 6,054 icons with search, categories and a weight switcher. Names on the site use kebab-case. Compose names use PascalCase, so arrow-right becomes `ArrowRight`. XML names use snake\_case with the `im_` prefix, so the same icon is `im_arrow_right`.

### Search icons on iconmonks.co

Search by name or tag in the [icon browser](https://www.iconmonks.co/), or open the [categories](https://www.iconmonks.co/categories/). A full list of all 6,054 names, with category and tags, is in [llms-full.txt](https://www.iconmonks.co/llms-full.txt). Entries there use the kebab-case site name.

### Name mapping

Hyphens drop out and each word is capitalized for Compose. XML replaces hyphens with underscores and adds `im_`.

| Site name                                                       | Compose name  | XML name            |
| --------------------------------------------------------------- | ------------- | ------------------- |
| [arrow-right](https://www.iconmonks.co/icon/arrow-right/)       | ArrowRight    | im\_arrow\_right    |
| [calendar-check](https://www.iconmonks.co/icon/calendar-check/) | CalendarCheck | im\_calendar\_check |
| [github-logo](https://www.iconmonks.co/icon/github-logo/)       | GithubLogo    | im\_github\_logo    |

### Popular icons

Common icons are below with the site name and the regular Compose property. The browser is the full catalog.

* [house IconMonks.Regular.House](https://www.iconmonks.co/icon/house/)
* [magnifying-glass IconMonks.Regular.MagnifyingGlass](https://www.iconmonks.co/icon/magnifying-glass/)
* [gear IconMonks.Regular.Gear](https://www.iconmonks.co/icon/gear/)
* [user IconMonks.Regular.User](https://www.iconmonks.co/icon/user/)
* [bell IconMonks.Regular.Bell](https://www.iconmonks.co/icon/bell/)
* [heart IconMonks.Regular.Heart](https://www.iconmonks.co/icon/heart/)
* [star IconMonks.Regular.Star](https://www.iconmonks.co/icon/star/)
* [envelope IconMonks.Regular.Envelope](https://www.iconmonks.co/icon/envelope/)
* [shopping-cart IconMonks.Regular.ShoppingCart](https://www.iconmonks.co/icon/shopping-cart/)
* [calendar IconMonks.Regular.Calendar](https://www.iconmonks.co/icon/calendar/)
* [trash IconMonks.Regular.Trash](https://www.iconmonks.co/icon/trash/)
* [plus IconMonks.Regular.Plus](https://www.iconmonks.co/icon/plus/)
* [x IconMonks.Regular.X](https://www.iconmonks.co/icon/x/)
* [check IconMonks.Regular.Check](https://www.iconmonks.co/icon/check/)
* [arrow-right IconMonks.Regular.ArrowRight](https://www.iconmonks.co/icon/arrow-right/)
* [download IconMonks.Regular.Download](https://www.iconmonks.co/icon/download/)
* [lock IconMonks.Regular.Lock](https://www.iconmonks.co/icon/lock/)
* [camera IconMonks.Regular.Camera](https://www.iconmonks.co/icon/camera/)
* [calendar-check IconMonks.Regular.CalendarCheck](https://www.iconmonks.co/icon/calendar-check/)
* [github-logo IconMonks.Regular.GithubLogo](https://www.iconmonks.co/icon/github-logo/)

[Browse all 70,000+ icons](https://www.iconmonks.co/) · [Browse by category](https://www.iconmonks.co/categories/)

## Will all icons be added to my APK?

Each Compose icon is a separate extension property, so the icons you reference are the ones your code pulls in. In a release build, R8 code shrinking removes unused classes from the app and its libraries. Unused VectorDrawables leave the APK when resource shrinking is on. Enable both for the release build, with `minifyEnabled` and `shrinkResources` on older Android Gradle Plugin versions, or with the `optimization` block on newer versions.

## How do I make icons accessible?

Pass `contentDescription` on the Compose `Icon`. A label is for an icon that carries meaning on its own, for example `Icon(IconMonks.Regular.House, contentDescription = "Home")`. TalkBack announces that label. When the icon sits next to visible text, or is purely decorative, set `contentDescription = null` so the text stays the accessible name. The [accessible icons guide](https://www.iconmonks.co/guides/accessible-icons/) covers the same choice for the web, Flutter and SwiftUI.

```
Icon(IconMonks.Regular.House, contentDescription = "Home")
Icon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)
```

For an XML `ImageView`, set `android:contentDescription` when the icon carries meaning, and leave it unset when the icon is decorative next to text.

For a native Apple app with the same icons, see [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/).

## Frequently asked questions

### Will all icons be added to my APK?

No. Each Compose icon is a separate extension property, so the icons you reference are the ones your code pulls in. In a release build, R8 code shrinking removes unused classes from the app and its libraries. Unused VectorDrawables leave the APK when resource shrinking is on. Enable both for the release build.

### Can I use them with Material 3?

Yes. They are standard ImageVectors, so they work with Icon, IconButton, NavigationBar and any Material 3 component.

### Is there a version for Kotlin Multiplatform?

Not yet. The package targets Android. The SVG files work in other Kotlin targets.

### Can I use them with XML Views?

Yes. The library includes 30,270 VectorDrawable files. Regular icons use names such as `im_house`, and other weights add the weight, such as `im_heart_fill`. Show them in an `ImageView`, for example with `app:tint` to set a color.

### Is duotone included on Android?

Yes. The Android library includes duotone for Compose and for XML. In Compose, call `Icon(IconMonks.Duotone.Star, contentDescription = null)`. The first path is drawn at 0.2 fill alpha. The XML file is `im_star_duotone`.

### What is the minimum Android version?

The Android library sets minSdk 21 in its Gradle build.

### Is it free for commercial use?

Yes. The Android library is MIT licensed, free for personal and commercial use, with no attribution needed in your interface. Keep the license notice if you redistribute the icon files. Details are on the [license](https://www.iconmonks.co/license/) page.

To see how Icon Monks sits next to other sets, open [Compare icon libraries](https://www.iconmonks.co/compare/).

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
