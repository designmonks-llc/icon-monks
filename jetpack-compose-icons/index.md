---
title: "Jetpack Compose Icons: 70,000+ Free Android Icons | Icon Monks"
description: "70,000+ free Android icons as Jetpack Compose ImageVectors and XML VectorDrawables in six weights. Only the icons you import are compiled into your app."
url: https://www.iconmonks.co/jetpack-compose-icons/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Android icons

# Jetpack Compose and Android icons

70,000+ free icons for Android, as Jetpack Compose `ImageVector`s and classic XML `VectorDrawable`s.

| Package | com.github.designmonks-llc:icon-monks                            |
| ------- | ---------------------------------------------------------------- |
| Install | implementation("com.github.designmonks-llc:icon-monks:v0.4.3")   |
| Icons   | 6,054 icons in 31 categories                                     |
| Weights | Thin, light, regular, bold, fill and duotone                     |
| License | MIT: free for personal and commercial use, no attribution needed |
| Version | 0.4.3, released 2026-11-03                                       |

## Install

```
// settings.gradle.kts
dependencyResolutionManagement { repositories { google(); mavenCentral(); maven("https://jitpack.io") } }

// app/build.gradle.kts
implementation("com.github.designmonks-llc:icon-monks:v0.4.3")
```

## Jetpack Compose

```
import com.designmonks.icons.IconMonks
import com.designmonks.icons.regular.House
import com.designmonks.icons.bold.Heart

Icon(IconMonks.Regular.House, contentDescription = "Home")
Icon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)
```

## Views and XML

```
<ImageView android:src="@drawable/im_house" app:tint="@color/brand" />
<ImageView android:src="@drawable/im_heart_fill" />
```

Drawables use `?android:attr/colorControlNormal` as their tint, matching Material icons.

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

### Will all icons be added to my APK?

No. Each Compose icon is a separate extension property, so only the icons you reference are compiled in, and R8 removes unused drawables.

### Can I use them with Material 3?

Yes. They are standard ImageVectors, so they work with Icon, IconButton, NavigationBar and any Material 3 component.

### Is there a version for Kotlin Multiplatform?

Not yet. The package targets Android; the SVG files work in other Kotlin targets.

## Other platforms

* [React icons](https://www.iconmonks.co/react-icons/)
* [Vue icons](https://www.iconmonks.co/vue-icons/)
* [Web components](https://www.iconmonks.co/web-components/)
* [Icon font](https://www.iconmonks.co/icon-font/)
* [SVG icons](https://www.iconmonks.co/svg-icons/)
* [Flutter icons](https://www.iconmonks.co/flutter-icons/)
* [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/)

Last updated 3 November 2026 with version 0.4.3\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
