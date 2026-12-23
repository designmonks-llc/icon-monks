## 0.5.0

- **Breaking: five weights instead of six, with new names.** The old bold (24-unit stroke) is gone, and the rest move up one name: thin is now `light`, light is now `regular`, regular is now `bold`. Fill and duotone are unchanged. To keep the same look, change these in order: `regular` (or no weight) to `bold`, `light` to `regular`, then `thin` to `light`. The nearest match for the old `bold` is the new `bold`.

## 0.4.3

- React components now work in Next.js Server Components. `@icon-monks/core` ships an MCP server (`npx -y -p @icon-monks/core icon-monks-mcp`) so AI assistants can search icons and get SVG or code for every platform.

## 0.4.2

- SwiftUI: new `IconMonkImage` view that scales with Dynamic Type. Icon sizes, centring and corner radii made consistent across the set.

## 0.4.1

- Fuller READMEs for every package. The Flutter package documents every icon, ships an example and scores 160/160 on pub.dev. Releases publish only from tags on main.

## 0.4.0

- Adds 1,322 icons (6,054 total) across 31 categories, including a new Brands category with 652 logos. Variant icons share one badge pattern, every icon passes a strict lint, and the web component loads icons on demand.

## 0.3.0

- Adds 4,235 icons (4,732 total) across 30 categories, unifies icon families and fixes shapes that collapsed in some weights.

## 0.2.0

- Adds 400 icons (497 total) across 22 categories.

## 0.1.0

- Initial release with 97 icons.
