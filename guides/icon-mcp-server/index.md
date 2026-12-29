---
title: "Icon MCP Server for Claude, Cursor and VS Code | Icon Monks"
description: "Add the free Icon Monks MCP server to Claude, Cursor or VS Code. Your AI assistant can search 6,054 icons and insert SVG or code for React, Vue and Flutter."
url: https://www.iconmonks.co/guides/icon-mcp-server/
---

1. [Icon Monks](https://www.iconmonks.co/)
2. [Guides](https://www.iconmonks.co/guides/)
3. MCP server

# Use Icon Monks from AI coding tools with the MCP server

Icon Monks includes a free, MIT licensed MCP server in the `@icon-monks/core` npm package. Run it with `npx -y -p @icon-monks/core icon-monks-mcp` and add it to Claude Desktop, Claude Code, Cursor, VS Code or another stdio MCP client. The assistant can search 6,054 icons and insert SVG or ready-to-paste code for React, Vue, Flutter and other platforms.

## Steps

1. **Check you have Node.js.** The server runs with npx, which comes with Node.js. It has no other dependencies.
2. **Add the server to your MCP client.** Use the command npx -y -p @icon-monks/core icon-monks-mcp. The setup sections below show a copyable snippet for each client.
3. **Restart or reload the client.** Most clients load MCP servers at start-up. After a restart, the icon-monks tools appear in the tool list.
4. **Ask for icons in plain words.** For example: "add an upload icon to this button in the bold weight". The assistant searches, picks a name and inserts the code. More examples are in [Prompts to try](https://www.iconmonks.co/guides/icon-mcp-server/#prompts).

## Set up the Icon Monks MCP server in your client

Each client stores MCP servers in a different file and uses a different top-level key. Copy the snippet for your client. The command and arguments stay the same.

| Client                  | Config file                             | Top-level key      |
| ----------------------- | --------------------------------------- | ------------------ |
| Claude Desktop          | claude\_desktop\_config.json            | mcpServers         |
| Claude Code             | Added with claude mcp add               | Command line       |
| Cursor                  | .cursor/mcp.json or \~/.cursor/mcp.json | mcpServers         |
| VS Code                 | .vscode/mcp.json                        | servers            |
| Other stdio MCP clients | That client's MCP config                | Usually mcpServers |

### Claude Desktop

Open Claude Desktop settings, go to Developer, and choose Edit Config. That opens `claude_desktop_config.json`. Add the server under `mcpServers`, then fully quit and reopen Claude Desktop. The file lives at:

```
macOS: ~/Library/Application Support/Claude/claude_desktop_config.json
Windows: %APPDATA%\Claude\claude_desktop_config.json
Linux: ~/.config/Claude/claude_desktop_config.json
```

```
{
  "mcpServers": {
    "icon-monks": {
      "command": "npx",
      "args": ["-y", "-p", "@icon-monks/core", "icon-monks-mcp"]
    }
  }
}
```

### Claude Code

In a terminal, add the server with this command. Then run `claude mcp list` to check that it is registered.

```
claude mcp add icon-monks -- npx -y -p @icon-monks/core icon-monks-mcp
```

```
claude mcp list
```

### Cursor

Create `.cursor/mcp.json` in the project for one workspace, or `~/.cursor/mcp.json` for every project. Put the server under `mcpServers`.

```
{
  "mcpServers": {
    "icon-monks": {
      "command": "npx",
      "args": ["-y", "-p", "@icon-monks/core", "icon-monks-mcp"]
    }
  }
}
```

### VS Code

Create `.vscode/mcp.json` in the workspace. VS Code uses the `servers` key, and a local server needs `"type": "stdio"` with `command` and `args`.

```
{
  "servers": {
    "icon-monks": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "-p", "@icon-monks/core", "icon-monks-mcp"]
    }
  }
}
```

### Other MCP clients

Any client that can start a local stdio server can run the same command. Use `npx` as the command and `-y`, `-p`, `@icon-monks/core` and `icon-monks-mcp` as the arguments. If the client expects an `mcpServers` block, copy the Claude Desktop snippet above. After you save the config, reload the client so the four tools appear.

## What the server can do

The server offers four tools. Search first when you do not already know the icon name, then ask for SVG or code. The package is listed on [npm](https://www.npmjs.com/package/@icon-monks/core).

| Tool             | Parameters                                                                                                        | What it returns                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| search\_icons    | query (required). Optional category and limit from 1 to 100, default 20.                                          | Icon names with category and tags     |
| get\_icon\_svg   | name (required). Optional weight, size from 8 to 1024 px (default 24) and color (default currentColor).           | SVG markup in any of the five weights |
| get\_icon\_code  | name and platform (required). Optional weight. Platforms: react, vue, html, font, flutter, swiftui, compose, svg. | Ready-to-paste code for that platform |
| list\_categories | No parameters.                                                                                                    | Categories with icon counts           |

Weights are light, regular, bold, fill and duotone. If a name is unknown, the server replies with close matches. Platform setup for the code it returns is on [Get started](https://www.iconmonks.co/getting-started/), with package pages for [React](https://www.iconmonks.co/react-icons/), [SVG](https://www.iconmonks.co/svg-icons/) and [Flutter](https://www.iconmonks.co/flutter-icons/).

## Prompts to try

These prompts are examples. The assistant chooses which tools to call. Naming the icon, weight and platform helps it pick a real name from the library.

**Find an icon for uploading a file and add it to this button in React, bold weight.** This prompt can use `search_icons` and then `get_icon_code` with platform `react` and weight `bold`.

**Give me the house icon as SVG in the duotone weight at 32 px.** This prompt can use `get_icon_svg` with name `house`, weight `duotone` and size 32.

**List the icon categories.** This prompt can use `list_categories`.

You can also ask for Vue, HTML, the icon font, Flutter, SwiftUI, Jetpack Compose or inline SVG. Preview any result in the [icon browser](https://www.iconmonks.co/) before you ship it.

## Why use it instead of asking the model

Language models often invent icon names or mix names from different libraries. The server answers from the real icon list in the installed package, so every name it returns exists and every snippet matches the package API. It runs locally over standard input and output and does not send your code anywhere. You can still browse and preview the same 6,054 icons on this site in five weights. If you are choosing a library for a product, the [icon library checklist](https://www.iconmonks.co/guides/choose-icon-library/) covers license, weights and packages.

## Limits

Duotone is not available in the icon font or the Flutter package, so the server says so and suggests SVG or a component package. The server needs Node.js and runs on your machine as a local process. Read the [MIT license](https://www.iconmonks.co/license/) for reuse terms.

## Related pages

Browse [AI icons](https://www.iconmonks.co/topics/ai-icons/) for agents, sparkles and AI product logos.

## Frequently asked questions

### Is there an MCP server for icons?

Yes. Icon Monks includes a free, MIT licensed MCP server in the @icon-monks/core npm package. Run it with npx -y -p @icon-monks/core icon-monks-mcp and add it to Claude Desktop, Claude Code, Cursor, VS Code or another MCP client. It lets the assistant search 6,054 icons and return SVG or ready-to-paste code.

### Is the Icon Monks MCP server free?

Yes. It is part of the MIT licensed @icon-monks/core package, and the icons it returns are MIT licensed with no attribution needed.

### Does the MCP server need an API key or internet access?

No API key is required. npx downloads the package the first time. After that the server reads icons from the installed package on your machine.

### How do I check that the MCP server is connected?

Restart or reload the client, then look for search\_icons, get\_icon\_svg, get\_icon\_code and list\_categories in the tool list. In Claude Code, run claude mcp list. You can also ask the assistant to list the icon categories.

### Can it return Flutter, SwiftUI or Compose code?

Yes. get\_icon\_code accepts the platform values react, vue, html, font, flutter, swiftui, compose and svg. Ask for Flutter, SwiftUI or Jetpack Compose by those platform names. Duotone is not in the Flutter package, and the server says so when you request that combination.

## More guides

* [Icons in Figma](https://www.iconmonks.co/guides/use-icons-in-figma/)
* [Color and size](https://www.iconmonks.co/guides/change-icon-color-and-size/)
* [SVG vs icon font](https://www.iconmonks.co/guides/svg-vs-icon-font/)
* [Choosing a weight](https://www.iconmonks.co/guides/choose-icon-weight/)
* [Next.js](https://www.iconmonks.co/guides/nextjs-icons/)
* [Accessible icons](https://www.iconmonks.co/guides/accessible-icons/)
* [Tailwind CSS](https://www.iconmonks.co/guides/tailwind-css-icons/)
* [Choosing a library](https://www.iconmonks.co/guides/choose-icon-library/)

Written by Atiqur Rahaman, Founder & CEO, Design Monks & Dev Monks at [Design Monks](https://www.designmonks.co/). [About Icon Monks](https://www.iconmonks.co/about/)

Last updated 23 December 2026 with version 0.5.0\. [Release notes](https://github.com/designmonks-llc/icon-monks/releases)
