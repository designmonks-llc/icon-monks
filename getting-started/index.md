---
title: "Get Started with Icon Monks: Install on Any Platform"
description: "Add Icon Monks to a website, React or Vue app, Flutter project, iOS app or Android app in a few steps. Free, open source and MIT licensed."
url: https://www.iconmonks.co/getting-started/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. Get started

# Getting started with Icon Monks

Pick the setup that matches your project. Every option uses the same 70,000+ icons and five weights, so you can mix platforms freely.

## 1\. Choose your platform

[React icons](https://www.iconmonks.co/react-icons/): Typed, tree-shakeable components with an IconContext for defaults. `npm i @icon-monks/react`

[Vue icons](https://www.iconmonks.co/vue-icons/): Vue 3 components with provide/inject defaults. `npm i @icon-monks/vue`

[Web components](https://www.iconmonks.co/web-components/): An `<icon-monks>` element for plain HTML, Angular, Svelte, Astro and WordPress. `npm i @icon-monks/web`

[Icon font](https://www.iconmonks.co/icon-font/): OTF and WOFF2 fonts with CSS classes in four weights; duotone needs two tones, so it is SVG and components only. `npm i @icon-monks/font`

[SVG icons](https://www.iconmonks.co/svg-icons/): Raw SVG files, sprites, metadata and a toSvg() helper. `npm i @icon-monks/core`

[Flutter icons](https://www.iconmonks.co/flutter-icons/): IconData constants backed by bundled fonts. `flutter pub add icon_monks`

[SwiftUI icons](https://www.iconmonks.co/swiftui-icons/): A Swift package with vector assets for SwiftUI and UIKit. `Swift Package Manager`

[Android icons](https://www.iconmonks.co/jetpack-compose-icons/): Jetpack Compose ImageVectors and XML VectorDrawables. `Gradle, via JitPack`

## 2\. No build step? Link a file

The web component and the icon font load from a CDN, and every icon is also a standalone SVG:

```
<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@0.5.0"></script>
<icon-monks name="house"></icon-monks>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@0.5.0/dist/index.css">
<i class="im im-house"></i>

<img src="https://www.iconmonks.co/svg/bold/heart-bold.svg" alt="" width="24" height="24">
```

For attributes, frameworks and self-hosting, see [web component icons](https://www.iconmonks.co/web-components/).

## 3\. Pick a weight

Light, regular and bold are outlines with 8, 12 and 16-unit strokes on a 256-unit grid. Fill is solid and duotone layers the outline over a 20% tint. Regular is the default. Use bold for small sizes and fill for selected states. On [Flutter](https://www.iconmonks.co/flutter-icons/), the package ships light, regular, bold and fill. On [Android](https://www.iconmonks.co/jetpack-compose-icons/), Jetpack Compose and XML include all five weights, including duotone.

## 4\. Find icons

Search all 70,000+ icons by name or tag in the [icon browser](https://www.iconmonks.co/), or explore [31 categories](https://www.iconmonks.co/categories/). Each icon has its own page with every weight, downloads and code for each platform.

## 5\. Use icons from an AI coding tool

If you work in Claude, Cursor or VS Code, add the free [Icon Monks MCP server](https://www.iconmonks.co/guides/icon-mcp-server/). The assistant can search the library and insert SVG or code with the real icon names.

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
