# Icon Monks for Figma

Search the Icon Monks library inside Figma, then click or drag an icon onto the canvas. Selected icons can be swapped or moved to another weight in place, keeping their size, position and color.

Plain JavaScript, no build step:

- `code.js` changes the document.
- `ui.html` is the plugin window. It loads icons from `https://www.iconmonks.co/data/`, so new and fixed icons show up without a plugin update.
- `listing/` holds the icon and cover for the Figma Community page.

## Run it locally

1. In the Figma desktop app, open the actions menu (Cmd + /) and choose **Plugins & widgets > Import from manifest**.
2. Pick `packages/figma/manifest.json`.
3. Run **Icon Monks** from the same menu. Close and reopen it after a code change.

Tests: `node --test tests/figma.test.mjs`

## Publish an update

In **Plugins & widgets**, open the menu beside Icon Monks and choose **Publish**. Publish as the **Design Monks** team. Keep the `id` in `manifest.json`: it ties this code to the Community page.
