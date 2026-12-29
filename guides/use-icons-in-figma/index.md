---
title: "Free Icons for Figma: Copy, Paste and Library | Icon Monks"
description: "Free icons for Figma from Icon Monks. Open the Figma Community library with 6,054 icons in five weights, or copy any icon as SVG and paste it onto the canvas."
url: https://www.iconmonks.co/guides/use-icons-in-figma/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. [Guides](https://www.iconmonks.co/guides/)
3. Icons in Figma

# How to use free Icon Monks icons in Figma

There are two free ways to use Icon Monks icons in Figma. Open the [Icon Monks library on Figma Community](https://www.figma.com/community/file/1717134015882302138), where all 6,054 icons are components with a Weight property for light, regular, bold, fill and duotone. Or copy any icon as SVG from [iconmonks.co](https://www.iconmonks.co/) and paste it onto the canvas. Both give you editable vector shapes that you can resize and recolor. Icon Monks is MIT licensed, so no credit is needed.

## Three ways to get Icon Monks icons into Figma

| Way                     | Best for                        | What you get                       |
| ----------------------- | ------------------------------- | ---------------------------------- |
| Figma Community library | Using many icons across files   | Components with a Weight property  |
| Copy SVG and paste      | One or a few icons, fast        | An editable vector layer           |
| Download SVG and drag   | Offline files or a set of files | SVG files you can keep in the repo |

A public Figma plugin is in review. See the [plugin status section](https://www.iconmonks.co/guides/use-icons-in-figma/#plugin-status) below.

## Use the Figma Community library

### Open the library

Go to "70,000+ Free Icons - Icon Monks Open Source Icon Library" on Figma Community and press Open in Figma. Figma adds an editable copy to your account.

### Insert an icon from Assets

Search the Assets panel by name or tag and drag the icon onto the canvas. Tags are built in, so searching for delete also finds trash.

### Switch weights with variants

Each icon is a component set. Select the icon and choose light, regular, bold, fill or duotone under Weight in the right panel. Size and color stay the same. See [how to choose an icon weight](https://www.iconmonks.co/guides/choose-icon-weight/).

### Use the icons in your other files

Publish your copy as a team library if your Figma plan includes libraries, then turn it on from the Assets panel. Without libraries, copy an icon from your copy of the file and paste it where you need it.

## Copy and paste a single SVG

1. Open the [icon browser](https://www.iconmonks.co/) and find the icon.
2. Pick a weight, size and color.
3. Press Copy SVG.
4. Click the Figma canvas and paste with Cmd+V or Ctrl+V. The icon arrives as an editable vector layer.
5. If paste does nothing, download the SVG file and drag it onto the canvas.

## Download SVG files and drag them in

In the detail panel download the icon as SVG or PDF and drag it onto the canvas. SVG and PDF stay sharp at any size. PNG and WebP exports go up to 1024 px for slides and documents. Each icon page, like the [house icon](https://www.iconmonks.co/icon/house/), links the SVG for every weight.

## Filled shapes, strokes and flattening

* Every Icon Monks icon is a filled shape on a 256 by 256 viewBox, drawn with no strokes.
* Because there are no strokes, you do not need Outline stroke or Flatten to recolor the icon. Select it and change the fill.
* The stroke weight look is built into each weight, so resizing with the Scale tool (K) keeps the proportions.
* If you later add your own stroke to an icon, Outline stroke turns that stroke into a filled shape.

## Change color and bind variables

* Select the icon and change its color under Selection colors.
* To recolor many icons at once, select them all and change Selection colors once.
* Apply a color style or a color variable so instances follow your theme.
* Duotone icons have a second layer at 20% opacity. Keep both layers when you recolor, so the lighter shape stays lighter.

See [how to change icon color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/).

## Build your own components and variants

* Make a component from an icon you pasted, so copies stay linked.
* If you paste several weights of one icon, you can combine them into a component set with your own Weight property.
* The Community library already ships this setup, so most teams can skip this step.

## Import many SVGs at once from GitHub or npm

1. Get the files from the [Icon Monks GitHub repo](https://github.com/designmonks-llc/icon-monks) in the `svg/` folders, or install `@icon-monks/core` from npm, where the files are in `assets/bold`, `assets/duotone`, `assets/fill`, `assets/light` and `assets/regular`. See [SVG icons](https://www.iconmonks.co/svg-icons/).
2. Pick one weight folder, or several.
3. Drag the SVG files onto the Figma canvas. Figma places each file as a vector layer.
4. Rename and group the layers, then make components if you want to reuse them.

6,054 icons in five weights make 30,270 SVG files, so importing one weight at a time keeps the file lighter.

## Figma plugin and Community file status

Icon Monks is on Figma Community as a free library file. A Figma plugin is in review and will be linked here once it is public.

## Sketch, Illustrator and Framer

The same SVG works everywhere: paste it into Sketch or Framer, or open the SVG or PDF file in Illustrator. Because every icon is one flat path with no strokes, it does not need outlining or flattening, and it looks exactly like the coded version your developers ship.

## Keep design and code in sync

Use the same icon name in design and code. The `house` component in Figma is `<House />` in React, `IconMonks.house` in Flutter and `.house` in SwiftUI, so handoff needs no lookup table. See [Get started](https://www.iconmonks.co/getting-started/) for each platform.

For Apple apps, follow the [SwiftUI icons](https://www.iconmonks.co/swiftui-icons/) setup.

## Frequently asked questions

### Is there a free icon library for Figma from Icon Monks?

Yes. 70,000+ Free Icons - Icon Monks Open Source Icon Library is free on Figma Community. It has 6,054 icons in five weights: light, regular, bold, fill and duotone.

### Is there an Icon Monks plugin for Figma?

Not publicly yet. The plugin is in review on Figma Community. Until it is public, use the Community library file or copy any icon as SVG from iconmonks.co.

### Where do I find icons in Figma?

Open the Assets panel and search your copy of the Icon Monks library by name or tag. For a single icon, copy the SVG from iconmonks.co and paste it onto the canvas.

### How do I import an SVG icon into Figma?

Copy the SVG from the icon browser and paste it onto the canvas, or download the SVG file and drag it in. It becomes an editable vector layer.

### How do I change the color of an icon in Figma?

Select the icon and change its color under Selection colors. The icons are filled shapes, so they recolor like any other vector layer. For many icons, select them all and change the color once.

### Do Icon Monks icons need Outline stroke in Figma?

No. They are filled shapes with no strokes, so they recolor and resize without outlining.

### How do I switch an icon between weights in Figma?

Select the icon from the Community library and choose light, regular, bold, fill or duotone under Weight in the right panel.

### Can I use the icons in client and commercial work without credit?

Yes. The MIT license lets you use the icons in client and commercial work with no credit needed in your interface.

## More guides

* [Color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [SVG vs icon font](https://www.iconmonks.co/guides/svg-vs-icon-font/)
* [Choosing a weight](https://www.iconmonks.co/guides/choose-icon-weight/)
* [Next.js](https://www.iconmonks.co/guides/nextjs-icons/)
* [Accessible icons](https://www.iconmonks.co/guides/accessible-icons/)
* [Tailwind CSS](https://www.iconmonks.co/guides/tailwind-css-icons/)
* [Choosing a library](https://www.iconmonks.co/guides/choose-icon-library/)
* [MCP server](https://www.iconmonks.co/guides/icon-mcp-server/)

Written by Atiqur Rahaman, Founder & CEO, Design Monks & Dev Monks at [Design Monks](https://www.designmonks.co/). [About Icon Monks](https://www.iconmonks.co/about/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
