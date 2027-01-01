// Static SEO pages next to the icon browser, all generated from build/icons.json:
//   icon/<name>/          one page per icon with every weight, downloads and code
//   categories/[<slug>/]  category index and one page per category
//   <platform>-icons/     install and usage guides for each package
//   getting-started/, license/, about/
//   guides/[<slug>/]      how-to articles for questions people ask search and AI engines
// Each page names a social card under og/; scripts/brand.cjs draws them from build/og.json.
// Pages share site.css and link to the SVG files GitHub Pages serves from svg/.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { NodeHtmlMarkdown } from 'node-html-markdown';
import { header, HEADER_CSS, HEADER_JS, HEADER_THEME, STUDIO, STUDIO_LINK, CREDIT, ABOUT, FIGMA_URL, PRODUCT_SAME_AS, orgLd, founderLd } from './chrome.mjs';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pascal = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const camel = (n) => { const p = pascal(n); return p[0].toLowerCase() + p.slice(1); };
// Which main-nav link a page sits under: icon pages under Icons, platform guides under Get started.
const navKey = (path) => path.startsWith('icon/') ? 'icons' : path.startsWith('categories') || path.startsWith('topics') ? 'categories'
  : path.startsWith('getting-started') || PLATFORMS.some((p) => p.path === path) ? 'start'
  : path.startsWith('guides') || path.startsWith('compare') ? 'guides' : path.startsWith('about') ? 'about' : '';
const slug = (c) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const title = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join(' ');
// Display names for icon pages that title() would otherwise misspell. Scoped to the named slug.
const ICON_DISPLAY = { 'ai-agent': 'AI Agent' };
const ICON_DISPLAY_LOWER = { 'ai-agent': 'AI agent' };
const iconDisplay = (n) => ICON_DISPLAY[n] || title(n);
const iconDisplayLower = (n) => ICON_DISPLAY_LOWER[n] || iconDisplay(n).toLowerCase();
// Official brand styling for logo pages. Slug title-casing turns HeyGen into Heygen and MCP into Mcp.
const BRAND_DISPLAY = {
  'adobe-indesign-logo': 'Adobe InDesign', 'adobe-xd-logo': 'Adobe XD', 'adguard-logo': 'AdGuard', 'alpinejs-logo': 'Alpine.js',
  'amd-logo': 'AMD', 'apple-tv-logo': 'Apple TV', 'aws-lambda-logo': 'AWS Lambda', 'aws-logo': 'AWS', 'azure-devops-logo': 'Azure DevOps',
  'bank-of-america-logo': 'Bank of America', 'bilibili-logo': 'bilibili', 'blackberry-logo': 'BlackBerry', 'bmw-logo': 'BMW',
  'booking-logo': 'Booking.com', 'byd-logo': 'BYD', 'centos-logo': 'CentOS', 'chatgpt-logo': 'ChatGPT', 'cinema-4d-logo': 'Cinema 4D',
  'circleci-logo': 'CircleCI', 'citroen-logo': 'Citroën', 'clickup-logo': 'ClickUp', 'codepen-logo': 'CodePen', 'codesandbox-logo': 'CodeSandbox',
  'comfyui-logo': 'ComfyUI', 'cplusplus-logo': 'C++', 'crypto-com-logo': 'Crypto.com', 'csharp-logo': 'C#', 'css3-logo': 'CSS3',
  'davinci-resolve-logo': 'DaVinci Resolve', 'dbt-logo': 'dbt', 'deepmind-logo': 'DeepMind', 'deepseek-logo': 'DeepSeek',
  'deviantart-logo': 'DeviantArt', 'digitalocean-logo': 'DigitalOcean', 'disney-plus-logo': 'Disney+', 'dominos-logo': "Domino's",
  'doordash-logo': 'DoorDash', 'draw-io-logo': 'draw.io', 'ea-logo': 'EA', 'elevenlabs-logo': 'ElevenLabs', 'esbuild-logo': 'esbuild',
  'eslint-logo': 'ESLint', 'facetime-logo': 'FaceTime', 'fastapi-logo': 'FastAPI', 'fireflies-logo': 'Fireflies.ai', 'freebsd-logo': 'FreeBSD',
  'gimp-logo': 'GIMP', 'gitbook-logo': 'GitBook', 'github-copilot-logo': 'GitHub Copilot', 'github-logo': 'GitHub', 'gitkraken-logo': 'GitKraken',
  'gitlab-logo': 'GitLab', 'gmc-logo': 'GMC', 'gnome-logo': 'GNOME', 'graphql-logo': 'GraphQL', 'h-and-m-logo': 'H&M',
  'hackerrank-logo': 'HackerRank', 'hashicorp-logo': 'HashiCorp', 'hbo-max-logo': 'HBO Max', 'heygen-logo': 'HeyGen', 'hp-logo': 'HP',
  'hsbc-logo': 'HSBC', 'html5-logo': 'HTML5', 'hubspot-logo': 'HubSpot', 'icloud-logo': 'iCloud', 'imessage-logo': 'iMessage',
  'intellij-logo': 'IntelliJ IDEA', 'itch-io-logo': 'itch.io', 'javascript-logo': 'JavaScript', 'json-logo': 'JSON', 'kde-logo': 'KDE',
  'kimi-ai-logo': 'Kimi', 'klm-logo': 'KLM', 'ko-fi-logo': 'Ko-fi', 'kucoin-logo': 'KuCoin', 'lastpass-logo': 'LastPass',
  'launchdarkly-logo': 'LaunchDarkly', 'leetcode-logo': 'LeetCode', 'lg-logo': 'LG', 'linkedin-logo': 'LinkedIn', 'livekit-logo': 'LiveKit',
  'llamaindex-logo': 'LlamaIndex', 'logrocket-logo': 'LogRocket', 'lottiefiles-logo': 'LottieFiles', 'mcafee-logo': 'McAfee',
  'mcdonalds-logo': "McDonald's", 'mclaren-logo': 'McLaren', 'mcp-logo': 'MCP', 'mercedes-logo': 'Mercedes-Benz', 'metamask-logo': 'MetaMask',
  'microsoft-powerpoint-logo': 'Microsoft PowerPoint', 'mini-logo': 'MINI', 'monday-logo': 'monday.com', 'mongodb-logo': 'MongoDB',
  'mysql-logo': 'MySQL', 'nextjs-logo': 'Next.js', 'nfl-logo': 'NFL', 'nginx-logo': 'NGINX', 'nodejs-logo': 'Node.js', 'nordvpn-logo': 'NordVPN',
  'notebooklm-logo': 'NotebookLM', 'npm-logo': 'npm', 'nvidia-logo': 'NVIDIA', 'obs-logo': 'OBS', 'okx-logo': 'OKX',
  'one-password-logo': '1Password', 'onedrive-logo': 'OneDrive', 'onenote-logo': 'OneNote', 'oneplus-logo': 'OnePlus', 'opencv-logo': 'OpenCV',
  'opensea-logo': 'OpenSea', 'openshift-logo': 'OpenShift', 'openvpn-logo': 'OpenVPN', 'opera-gx-logo': 'Opera GX', 'otter-logo': 'Otter.ai',
  'pandas-logo': 'pandas', 'paramount-plus-logo': 'Paramount+', 'paypal-logo': 'PayPal', 'perplexity-ai-logo': 'Perplexity AI',
  'phonepe-logo': 'PhonePe', 'php-logo': 'PHP', 'planetscale-logo': 'PlanetScale', 'playstation-logo': 'PlayStation', 'pnpm-logo': 'pnpm',
  'postgresql-logo': 'PostgreSQL', 'posthog-logo': 'PostHog', 'power-bi-logo': 'Power BI', 'powershell-logo': 'PowerShell',
  'producthunt-logo': 'Product Hunt', 'psg-logo': 'PSG', 'puma-logo': 'PUMA', 'pytorch-logo': 'PyTorch', 'qq-logo': 'QQ',
  'quickbooks-logo': 'QuickBooks', 'rabbitmq-logo': 'RabbitMQ', 'rolls-royce-logo': 'Rolls-Royce', 'seat-logo': 'SEAT',
  'sendgrid-logo': 'SendGrid', 'shadcn-logo': 'shadcn/ui', 'sharepoint-logo': 'SharePoint', 'slideshare-logo': 'SlideShare',
  'sofi-logo': 'SoFi', 'solidjs-logo': 'SolidJS', 'soundcloud-logo': 'SoundCloud', 'stackoverflow-logo': 'Stack Overflow',
  'stumbleupon-logo': 'StumbleUpon', 'tailwind-css-logo': 'Tailwind CSS', 'tensorflow-logo': 'TensorFlow', 'three-js-logo': 'Three.js',
  'tiktok-logo': 'TikTok', 'tldraw-logo': 'tldraw', 'ton-logo': 'TON', 'tripadvisor-logo': 'Tripadvisor', 'tron-logo': 'TRON',
  'typescript-logo': 'TypeScript', 'v0-logo': 'v0', 'valorant-logo': 'VALORANT', 'vk-logo': 'VK', 'vlc-logo': 'VLC', 'vsco-logo': 'VSCO',
  'vuejs-logo': 'Vue.js', 'w3schools-logo': 'W3Schools', 'wear-os-logo': 'Wear OS', 'webassembly-logo': 'WebAssembly', 'webpack-logo': 'webpack',
  'wechat-logo': 'WeChat', 'whatsapp-business-logo': 'WhatsApp Business', 'whatsapp-logo': 'WhatsApp', 'woocommerce-logo': 'WooCommerce',
  'wordpress-logo': 'WordPress', 'world-of-warcraft-logo': 'World of Warcraft', 'wps-office-logo': 'WPS Office', 'wwe-logo': 'WWE',
  'ycombinator-logo': 'Y Combinator', 'youtube-kids-logo': 'YouTube Kids', 'youtube-logo': 'YouTube', 'youtube-music-logo': 'YouTube Music',
  'youtube-shorts-logo': 'YouTube Shorts',
};
const brandDisplay = (name) => BRAND_DISPLAY[name] || title(name).replace(/ Logo$/, '');
const logoPageTitle = (brand) => {
  const full = `${brand} Logo Icon SVG & PNG, Free Download | Icon Monks`;
  return full.length > 60 ? `${brand} Logo Icon SVG & PNG, Free Download` : full;
};
const logoPageDescription = (brand) => {
  const text = `Download the ${brand} logo icon as free SVG or PNG in 5 weights. A single-color icon, MIT licensed, for React, Vue, Flutter, SwiftUI and Compose.`;
  return text.length < 145 ? `${text} No sign-up.` : text;
};
const svgFile = (name, w) => `svg/${w}/${name}${w === 'regular' ? '' : '-' + w}.svg`;
// Page content minus build dates, hashed: equal fingerprints mean nothing a reader sees has changed.
// The markdown alternate link is left out too, so adding it did not move every page's <lastmod> (and IndexNow).
export const fingerprint = (html) => createHash('sha1').update(html
  .replace(/<link rel="alternate" type="text\/markdown"[^>]*>\n?/g, '')
  .replace(/<p class="updated">[\s\S]*?<\/p>/g, '').replace(/"date(Modified|Published)":"[^"]*"/g, '')).digest('hex').slice(0, 12);
// Markdown for AI agents: each page's <main> as index.md next to its index.html, with front matter, absolute links
// (an agent reads the file on its own) and no images (tile thumbnails are noise; the SVG links stay).
const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const nhm = new NodeHtmlMarkdown();
export function toMarkdown(html, url) {
  const meta = (re) => unesc((html.match(re) || [, ''])[1]);
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [, ''])[1]
    // Link cards (a block of heading, text and code inside one <a>) become one line each: "[Title](url): text".
    .replace(/<a class="(?:card|catcard)" href="([^"]+)">([\s\S]*?)<\/a>/g, (_, h, inner) => {
      const t = (inner.match(/<(h3|b)>([\s\S]*?)<\/\1>/) || [, , ''])[2];
      const rest = inner.replace(/<(h3|b)>[\s\S]*?<\/\1>/, '').replace(/<img\b[^>]*>/g, '').replace(/<\/?(?:p|span)\b[^>]*>/g, ' ')
        .replace(/&lt;([a-z][\w-]*)&gt;/g, '<code>&lt;$1&gt;</code>').replace(/\s+/g, ' ').trim();
      return `<p><a href="${h}">${t}</a>${rest ? ': ' + rest : ''}</p>`;
    })
    .replace(/<img\b[^>]*>/g, '')
    .replace(/<\/a><a\b/g, '</a> · <a')
    .replace(/<\/a><span class="hint">/g, '</a> <span class="hint">')
    .replace(/(<a\b[^>]*?\shref=")([^"#][^"]*)"/g, (_, a, h) => `${a}${new URL(unesc(h), url).href.replace(/"/g, '%22')}"`)
    .replace(/(<a\b[^>]*?\shref=")(#[^"]*)"/g, (_, a, h) => `${a}${new URL(h, url).href}"`);
  const front = `---\ntitle: ${JSON.stringify(meta(/<title>([^<]*)<\/title>/))}\ndescription: ${JSON.stringify(meta(/<meta name="description" content="([^"]*)"/))}\nurl: ${url}\n---\n\n`;
  return front + nhm.translate(main).trim() + '\n';
}
const ld = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/</g, '\\u003c')}</script>`;

// '2026-10-28' -> '28 October 2026'
const longDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function buildPages({ root, data, SITE, REPO, count, version, released, unique, files }) {
  // The maker named in structured data on every page.
  const ORG = orgLd(SITE);
  // Social cards for scripts/brand.cjs: og/<name>.png with a title, a line of text and a few icons.
  const cards = [];
  const card = (name, title, sub, icons, kind = 'wide') => { cards.push({ name, title, sub, icons, kind }); return `og/${name}.png`; };
  const icons = data.icons;
  const byName = Object.fromEntries(icons.map((i) => [i.name, i]));
  const cats = [...new Set(icons.map((i) => i.category))];
  const inCat = Object.fromEntries(cats.map((c) => [c, icons.filter((i) => i.category === c)]));
  const urls = [];

  // A fingerprint of each page without its dates, so the sitemap's <lastmod> moves only when a page really changes.
  const lastmod = {};
  const write = (path, html) => {
    mkdirSync(new URL(path, root), { recursive: true });
    writeFileSync(new URL(`${path}index.html`, root), html);
    writeFileSync(new URL(`${path}index.md`, root), toMarkdown(html, SITE + path));
    urls.push(SITE + path);
    lastmod[SITE + path] = fingerprint(html);
  };

  // depth = how many directories below the site root the page sits, for relative links that work on any host.
  // A short facts table near the top of a page, the plain numbers search and AI engines quote.
  const factTable = (rows) => `<table class="facts">${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</table>`;
  const page = ({ path, depth, title: t, description, h1, lede, crumbs, body, jsonld = [], image, square = false, type = 'website', updated = released }) => {
    const up = '../'.repeat(depth);
    const url = SITE + path;
    const trail = [['Icon Monks', ''], ...crumbs];
    const breadcrumb = { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], k) => ({ '@type': 'ListItem', position: k + 1, name, item: SITE + p })) };
    const og = image ? SITE + image : `${SITE}og-image.png`;
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/markdown" href="${url}index.md">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="Design Monks">
<meta name="publisher" content="Design Monks">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Icon Monks">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="${image && square ? 400 : 1200}">
<meta property="og:image:height" content="${image && square ? 400 : 630}">
<meta property="og:image:alt" content="${h1.replace(/<[^>]*>/g, '')}">
<meta name="twitter:card" content="${square ? 'summary' : 'summary_large_image'}">
<meta name="twitter:title" content="${esc(t)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
${HEADER_THEME}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${up}site.css">
${ld({ '@graph': [breadcrumb, ...jsonld] })}
</head>
<body>
${header({ byName, up, REPO, current: navKey(path) })}
<main class="wrap">
  <ol class="crumbs">${trail.map(([name, p], k) => k === trail.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${up}${p}">${esc(name)}</a></li>`).join('')}</ol>
  <h1>${h1}</h1>
  ${lede ? `<p class="lede">${lede}</p>` : ''}
  ${body(up)}
  ${path === '404.html' ? '' : `<p class="updated">Last updated <time datetime="${updated}">${longDate(updated)}</time> with version ${version}. <a href="${REPO}/releases">Release notes</a></p>`}
</main>
<footer><div class="wrap foot">
  <div><h2>Icon Monks</h2><p>${count} free, open source icons in five weights by ${STUDIO_LINK}, released under the MIT license.</p></div>
  <nav aria-label="Popular categories"><h2>Categories</h2><ul>${['Interface', 'Arrows', 'Commerce', 'Media', 'Communication', 'Weather'].map((c) => `<li><a href="${up}categories/${slug(c)}/">${c} icons</a></li>`).join('')}<li><a href="${up}categories/">All categories</a></li><li><a href="${up}topics/">All topics</a></li></ul></nav>
  <nav aria-label="Platforms"><h2>Platforms</h2><ul>${PLATFORMS.map((p) => `<li><a href="${up}${p.path}">${p.short}</a></li>`).join('')}</ul></nav>
  <nav aria-label="Resources"><h2>Resources</h2><ul><li><a href="${up}getting-started/">Get started</a></li><li><a href="${up}guides/">Guides</a></li><li><a href="${up}compare/">Compare</a></li><li><a href="${up}about/">About</a></li><li><a href="${up}license/">License</a></li><li><a href="${REPO}/releases">Releases</a></li><li><a href="${REPO}/issues">Request an icon</a></li><li><a href="${REPO}">GitHub</a></li></ul></nav>
</div>
<div class="wrap">${CREDIT}</div></footer>
${HEADER_JS}
</body>
</html>
`;
  };

  // A category's preview row: popular-looking icons (short names, no slashed variants) instead of the alphabetical first five.
  const preview = (list) => list.filter((i) => !i.name.endsWith('-slash')).sort((a, b) => a.name.length - b.name.length || a.name.localeCompare(b.name)).slice(0, 5);
  const tile = (i, up) => `<li><a href="${up}icon/${i.name}/"><img src="${up}${svgFile(i.name, 'regular')}" alt="${esc(iconDisplay(i.name))} icon" width="32" height="32" loading="lazy"><span>${i.name}</span></a></li>`;

  // Code samples per platform, matching the snippets in the icon browser.
  const SNIP = {
    React: (n, w) => `import { ${pascal(n)} } from '@icon-monks/react';\n\n<${pascal(n)}${w !== 'regular' ? ` weight="${w}"` : ''} size={24} />`,
    Vue: (n, w) => `<script setup>\nimport { ${pascal(n)} } from '@icon-monks/vue';\n</script>\n\n<${pascal(n)}${w !== 'regular' ? ` weight="${w}"` : ''} :size="24" />`,
    'Web component': (n, w) => `<icon-monks name="${n}"${w !== 'regular' ? ` weight="${w}"` : ''} size="24"></icon-monks>`,
    'Icon font': (n) => `<i class="im im-${n}"></i>`,
    Flutter: (n) => `Icon(IconMonks.${camel(n)})`,
    SwiftUI: (n) => `Image(iconMonks: .${camel(n)})`,
    Compose: (n) => `import com.designmonks.icons.IconMonks\nimport com.designmonks.icons.regular.${pascal(n)}\n\nIcon(IconMonks.Regular.${pascal(n)}, contentDescription = null)`,
  };

  // Icon pages. Clear the folder first so renamed or removed icons leave no stale pages behind.
  rmSync(new URL('icon/', root), { recursive: true, force: true });
  // Name parts and tags -> icons, for "similar icons in other categories".
  const words = (i) => new Set([...i.name.split('-'), ...i.tags.flatMap((g) => g.split(/[\s-]+/))].filter((w) => w.length > 2 && !STOP.has(w)));
  const wordsOf = new Map(icons.map((i) => [i, words(i)]));
  const byWord = new Map();
  for (const i of icons) for (const w of wordsOf.get(i)) (byWord.get(w) || byWord.set(w, []).get(w)).push(i);
  const list = (xs) => xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
  // Families: house-plus is a variant of house, so pages can say what each variant is for and link the set.
  const baseOf = (n) => { const p = n.split('-'); for (let k = p.length - 1; k > 0; k--) { const b = p.slice(0, k).join('-'); if (byName[b]) return b; } return null; };
  const variantsOf = new Map();
  for (const i of icons) { const b = baseOf(i.name); if (b) (variantsOf.get(b) || variantsOf.set(b, []).get(b)).push(i); }
  // Topic pages (topics/<slug>-icons/): one per theme people search for, such as "money icons" or "ai icons".
  // A topic is a tag shared by at least TOPIC_MIN icons (counting icons whose name contains the word), skipping
  // modifiers ("off", "left"), words that repeat a category, and topics that mostly repeat a bigger one.
  const catWords = new Set(cats.flatMap((c) => { const w = c.toLowerCase(); return [w, w.replace(/s$/, ''), slug(c)]; }));
  const tagCount = new Map();
  for (const i of icons) for (const g of new Set(i.tags)) tagCount.set(g, (tagCount.get(g) || 0) + 1);
  const topicMembers = (g) => icons.filter((i) => i.tags.includes(g) || (!g.includes(' ') && i.name.split('-').includes(g)));
  // Strongest matches first: the tag itself as the name, then base shapes before their variants, then shorter names.
  const topicOrder = (g) => (a, b) => (b.name === g) - (a.name === g) || (!!baseOf(a.name)) - (!!baseOf(b.name)) || a.name.length - b.name.length || a.name.localeCompare(b.name);
  const topics = [];
  for (const [g] of [...tagCount].filter(([g, n]) => n >= 8 && !TOPIC_SKIP.has(g) && !catWords.has(g) && /^[a-z0-9][a-z0-9 ]*$/.test(g)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    const members = topicMembers(g);
    if (members.length < TOPIC_MIN) continue;
    const set = new Set(members);
    // Skip near-duplicates: most of these icons are already on a bigger topic page (e.g. "btc" inside "bitcoin").
    if (topics.some((t) => members.filter((m) => t.set.has(m)).length >= 0.8 * members.length)) continue;
    topics.push({ tag: g, name: g.replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\bAi\b/, 'AI').replace(/\b3d\b/i, '3D'), slug: `${slug(g)}-icons`, members: members.sort(topicOrder(g)), set });
  }
  // Hand-picked collections for searches no single tag covers, such as "2 in a circle" or "adobe logos".
  for (const c of CURATED) {
    const members = c.names.filter((n) => byName[n]).map((n) => byName[n]);
    if (members.length < 4 || topics.some((t) => t.slug === c.slug)) continue;
    topics.push({ ...c, members, set: new Set(members) });
  }
  // Approved extra members for topics whose search intent is wider than one tag.
  for (const [slug, extra] of Object.entries(TOPIC_EXPAND)) {
    const t = topics.find((x) => x.slug === slug);
    if (!t) continue;
    const have = new Set(t.members.map((i) => i.name));
    const lead = extra.keepLead ? t.members.slice() : [];
    for (const name of extra.names) {
      if (byName[name] && !have.has(name)) {
        t.members.push(byName[name]);
        have.add(name);
      }
    }
    if (extra.keepLead) t.members = [...lead, ...t.members.filter((i) => !lead.includes(i))];
    if (extra.order) {
      const rank = new Map(extra.order.map((name, k) => [name, k]));
      t.members.sort((a, b) => (rank.has(a.name) ? rank.get(a.name) : 999) - (rank.has(b.name) ? rank.get(b.name) : 999) || topicOrder(t.tag)(a, b));
    }
    t.set = new Set(t.members);
  }
  const topicOf = new Map(topics.map((t) => [t.tag, t]));
  const topicLink = (t, up) => `<a href="${up}topics/${t.slug}/">${esc(t.name.toLowerCase().replace(/\bai\b/, 'AI'))} icons</a>`;

  const modifier = (mod, base) => (MODIFIERS[mod] || `a ${mod.replace(/-/g, ' ')} variant of the ${base} icon`).replace(/\{b\}/g, base);
  for (const i of icons) {
    const brandName = i.category === 'Brands' && i.name.endsWith('-logo') ? brandDisplay(i.name) : null;
    const T = brandName ? `${brandName} Logo` : iconDisplay(i.name);
    const t = brandName ? T.toLowerCase() : iconDisplayLower(i.name);
    const h = brandName ? `${brandName} logo` : t;
    const tags = i.tags.filter((g) => g !== i.name);
    // Related: same category, ranked by shared name parts and tags, so house-* variants and homes come first.
    const parts = i.name.split('-');
    const related = inCat[i.category].filter((r) => r !== i)
      .map((r) => [r, 3 * r.name.split('-').filter((p) => parts.includes(p)).length + 2 * r.tags.filter((g) => i.tags.includes(g)).length])
      .sort((a, b) => b[1] - a[1]).slice(0, 18).map(([r]) => r);
    // Similar: other categories, ranked by shared words (rarer words count more).
    const score = new Map();
    for (const w of wordsOf.get(i)) { const hits = byWord.get(w); if (hits.length > 400) continue; for (const r of hits) if (r.category !== i.category) score.set(r, (score.get(r) || 0) + 1 / Math.log2(hits.length + 1)); }
    const similar = [...score].sort((a, b) => b[1] - a[1] || a[0].name.localeCompare(b[0].name)).slice(0, 12).map(([r]) => r);
    const blurb = CATEGORY_BLURBS[i.category] || `${i.category.toLowerCase()} interfaces`;
    const searches = tags.filter((g) => !STOP.has(g)).slice(0, 6);
    // Text written from this icon's own data: its family, its shape, what it pairs with.
    const base = baseOf(i.name);
    const variants = (variantsOf.get(i.name) || []).slice(0, 10);
    const shapes = (i.paths.regular.match(/[Mm]/g) || []).length;
    const family = (n) => n.split('-')[0];
    // Pairs are other shapes, not variants: skip anything sharing a name part, e.g. cursor-heart for heart.
    const pairs = [...related, ...similar].filter((r) => !r.name.split('-').some((w) => parts.includes(w)) && (r.category !== 'Brands' || i.category === 'Brands'))
      .filter((r, k, a) => a.findIndex((x) => family(x.name) === family(r.name)) === k).slice(0, 3);
    const shared = pairs.length ? i.tags.find((g) => g !== i.name && pairs.some((r) => r.tags.includes(g))) : null;
    const link = (r, up) => `<a href="${up}icon/${r.name}/">${esc(title(r.name).toLowerCase())}</a>`;
    const describe = (up) => [
      base ? `It is ${esc(modifier(i.name.slice(base.length + 1), title(base).toLowerCase()))}, so it keeps the exact outline of the ${link(byName[base], up)} icon.` : '',
      tags.length ? `Use it to stand for ${esc(list(tags.slice(0, 3)))}.` : '',
      `The regular weight is a single path made of ${shapes} ${shapes === 1 ? 'shape' : 'shapes'}${i.paths.duotone && i.paths.duotone[0] ? ', and the duotone weight adds a 20% tint behind the outline' : ''}.`,
      variants.length ? `It comes with ${variants.length === 10 ? 'ten or more' : variants.length} ${variants.length === 1 ? 'variant' : 'variants'} for states and actions: ${list(variants.map((v) => link(v, up)))}.` : '',
    ].filter(Boolean).join(' ');
    const pairNote = (up) => pairs.length ? `<p>Pairs well with the ${list(pairs.map((r) => link(r, up)))} ${pairs.length === 1 ? 'icon' : 'icons'}${shared ? `, which ${pairs.length === 1 ? 'shares' : 'share'} the “${esc(shared)}” theme` : ''}. Use the same weight for all of them so they read as one set.</p>` : '';
    const third = variants.length
      ? [`Are there variants of the ${h} icon?`, `Yes. The ${t} icon has ${variants.length === 10 ? 'ten or more' : variants.length} ${variants.length === 1 ? 'variant' : 'variants'}, including ${list(variants.slice(0, 4).map((v) => title(v.name).toLowerCase()))}. Each one keeps the same base shape and comes in all five weights.`]
      : base
        ? [`What is the difference between the ${h} and ${title(base).toLowerCase()} icons?`, `The ${t} icon is ${modifier(i.name.slice(base.length + 1), title(base).toLowerCase())}. Both share the same outline and come in all five weights, so you can swap one for the other to show a change of state.`]
        : [`Which weight of the ${h} icon should I use?`, `Use regular at 24 px for most interfaces, bold at 16 px or on busy screens, light for large display sizes, fill for a selected or active state, and duotone for illustrations and empty states.`];
    // Other names, concrete uses and a Unicode twin, so pages built from one template still differ in substance.
    const lowBrand = brandName && brandName.toLowerCase();
    const aka = [...new Set((brandName
      ? [`${brandName} logo SVG`, `${brandName} icon`, `${brandName} symbol`, ...tags.filter((g) => !['logo', 'brand', lowBrand].includes(g))]
      : [...Object.entries(WORD_SYNONYMS).filter(([k]) => i.name === k || `-${i.name}-`.includes(`-${k}-`)).flatMap(([, v]) => v), ...tags]
    ).filter((w) => w && !parts.includes(w.toLowerCase()) && w.toLowerCase() !== t))].slice(0, 8);
    const sparkleBase = parts.includes('sparkle') && base ? base : null;
    const uses = [...new Set([
      ...(brandName ? BRAND_USES.filter(([k]) => k.some((g) => i.tags.includes(g))).map(([, u]) => u).slice(0, 2) : []),
      ...(sparkleBase ? SPARKLE_USES[sparkleBase] || [`AI features that work on ${title(sparkleBase).toLowerCase()} content: generate, suggest and auto-fill`] : []),
      ...(i.tags.includes('ai') && !brandName && !sparkleBase ? ['AI features, assistants and “powered by AI” labels'] : []),
      ...(brandName ? ['“Sign in with” and “connect” buttons, footers and integration lists'] : CATEGORY_USES[i.category] || []),
    ])].slice(0, 4);
    const uni = unicodeOf(i.name);
    const qa = [
      brandName
        ? [`Is this the official ${brandName} logo?`, `No. It is a single-color icon drawn by Icon Monks in the proportions of the ${brandName} mark, so it matches the other icons in a toolbar, footer or integration list. For the official full-color logo, use ${brandName}'s own brand assets and follow its guidelines. The drawing is MIT licensed. The ${brandName} name and logo stay trademarks of their owner.`]
        : [`Is the ${t} icon free for commercial use?`, `Yes. The ${t} icon is released under the MIT license, so you can use it in personal, client and commercial projects without paying or adding credit in your interface.`],
      ...(brandName ? [[`Can I download the ${brandName} logo as an SVG or PNG?`, `Yes. This page has a free SVG download of the ${brandName} logo icon in each of the five weights: light, regular, bold, fill and duotone. For a PNG, WebP or PDF, open the icon in the icon browser and choose the size and color before you download.`]] : []),
      [`How do I change the color and size of the ${h} icon?`, brandName
        ? `The icon draws in currentColor, so it takes the text color around it. In React, Vue and the web component, set the size and color props. In the icon browser, pick a color and size before you download a PNG, WebP, SVG or PDF.`
        : `The icon draws in currentColor, so it takes the text color around it. In React, Vue and the web component, set the size and color props; in the icon browser, pick a color and size before you download a PNG, WebP, SVG or PDF.`],
      third,
      ...(brandName ? [[`Can I use the ${brandName} logo icon in my app?`, `Yes. The drawing is MIT licensed, so you can use the ${brandName} logo icon in personal, client and commercial projects. The ${brandName} name and logo remain trademarks of their owner.`]] : []),
      ...(uni ? [[`Is there a Unicode symbol for the ${t} icon?`, `Yes. The closest Unicode character is ${uni.ch} (${uni.cp}), written ${uni.ent} in HTML. Use the character in plain text and the SVG icon in interfaces, where it keeps the same weight and size as the rest of your icons.`]] : []),
      ...(ICON_FAQ[i.name] || []),
    ];
    const path = `icon/${i.name}/`;
    // Topic pages this icon appears on, smallest (most specific) first, so link equity reaches the topic hubs.
    const inTopics = topics.filter((o) => o.set.has(i)).sort((a, b) => a.members.length - b.members.length).slice(0, 8);
    // Brand logos: people searching "<brand> logo svg" want a file for UI, so the title says logo icon and
    // the page is honest that this is a single-color drawing, not the official full-color mark.
    const logo = brandName !== null;
    const brand = brandName;
    const iconTitle = i.name === 'ai-agent'
      ? 'AI Agent Icon: Free Robot SVG & PNG Download | Icon Monks'
      : logo ? logoPageTitle(brand) : `${T} Icon: Free SVG & PNG in 5 Weights | Icon Monks`;
    const iconDesc = i.name === 'ai-agent'
      ? 'Free AI agent icon, a robot head with a sparkle, in five weights. Download SVG or PNG with a transparent background, or use it in React and Next.js.'
      : logo
        ? logoPageDescription(brand)
        : `Free ${t} icon in light, regular, bold, fill and duotone. Download SVG or PNG, or use it in React, Vue, Flutter, SwiftUI and Jetpack Compose. MIT licensed.`;
    const cardImage = card(`icon/${i.name}`, `${T} icon`, '', [i.name], 'square');
    const imageLd = [
      { '@type': 'ImageObject', name: `${T} icon`, contentUrl: SITE + cardImage, encodingFormat: 'image/png', width: 400, height: 400, thumbnailUrl: SITE + cardImage, dateModified: released,
        license: 'https://opensource.org/licenses/MIT', acquireLicensePage: `${SITE}license/`, creditText: 'Icon Monks', creator: ORG, copyrightNotice: 'Design Monks' },
      { '@type': 'ImageObject', name: `${T} icon (SVG)`, contentUrl: SITE + svgFile(i.name, 'regular'), encodingFormat: 'image/svg+xml', dateModified: released,
        license: 'https://opensource.org/licenses/MIT', acquireLicensePage: `${SITE}license/`, creditText: 'Icon Monks', creator: ORG, copyrightNotice: 'Design Monks' },
    ];
    write(path, page({
      path, depth: 2,
      title: iconTitle,
      description: iconDesc,
      h1: logo ? `${esc(brand)} logo icon` : `${esc(T)} icon`,
      lede: ICON_LEDE[i.name] ? ICON_LEDE[i.name] : logo
        ? `The ${esc(brand)} logo icon is a free single-color icon of the ${esc(brand)} mark for interfaces, drawn by Icon Monks and matched to the rest of the set in five weights so it sits next to other icons in sign-in buttons, footers and integration lists. The drawing is MIT licensed. The ${esc(brand)} name and logo remain trademarks of their owner.`
        : `The ${esc(t)} icon is a free ${esc(i.category.toLowerCase())} icon from Icon Monks, drawn as one clean path on a 256-unit grid in five weights. It is free for personal and commercial use under the MIT license.`,
      crumbs: [[`${i.category} icons`, `categories/${slug(i.category)}/`], [T, path]],
      image: cardImage, square: true,
      jsonld: [...imageLd, faq(qa), ...(i.name === 'flowchart' ? [{ '@type': 'WebPage', name: `${T} icon`, url: SITE + path, isPartOf: { '@id': `${SITE}#website` }, dateModified: released, description: iconDesc }] : [])],
      body: (up) => `
  <figure class="hero-icon">
    <img src="${up}${svgFile(i.name, 'regular')}" alt="${esc(logo ? `${brand} logo` : `${T} icon`)} SVG, regular weight" width="192" height="192" fetchpriority="high">
    <figcaption>
      <a class="btn primary" href="${up}${svgFile(i.name, 'regular')}" download>Download SVG</a>
      <a class="btn" href="${up}#icon=${i.name}">PNG, WebP or PDF</a>
    </figcaption>
  </figure>
  <section class="weights" aria-label="Weights">
    ${data.weights.map((w) => `<figure><img src="${up}${svgFile(i.name, w)}" alt="${esc(T)} icon, ${w} weight" width="64" height="64"><figcaption>${w[0].toUpperCase() + w.slice(1)}</figcaption><a class="dl" href="${up}${svgFile(i.name, w)}" download>SVG</a></figure>`).join('\n    ')}
  </section>
  <p class="actions"><a class="btn primary" href="${up}#icon=${i.name}">Open in the icon browser</a><span class="hint">Customize size and color, then download PNG, WebP or PDF.</span></p>${logo ? `
  <h2>Download the ${esc(brand)} logo icon</h2>
  <p>Download the ${esc(brand)} logo icon as SVG in light, regular, bold, fill or duotone. PNG, WebP or PDF are available through the icon browser.</p>
  ${factTable(data.weights.map((w) => [w[0].toUpperCase() + w.slice(1), `<a href="${up}${svgFile(i.name, w)}" download>SVG</a>`]))}` : ''}
  <h2>About the ${esc(h)} icon</h2>
  ${ICON_NOTES[i.name] ? `<p>${esc(ICON_NOTES[i.name])}</p>` : ''}
  <p>${describe(up)}</p>
  ${aka.length ? `<p>Also searched for as ${esc(list(aka.map((w) => `“${w}”`)))}.</p>` : ''}
  ${pairNote(up)}
  <h2>When to use the ${esc(h)} icon</h2>
  ${uses.length ? `<ul>${uses.map((u) => `<li>${esc(u[0].toUpperCase() + u.slice(1))}</li>`).join('')}</ul>` : ''}
  <p>It belongs to the <a href="${up}categories/${slug(i.category)}/">${esc(i.category.toLowerCase())} set</a>, made for ${esc(blurb)}. Pair it with the related icons below so a screen stays in one visual style.</p>
  ${uni ? `<h2>Unicode equivalent</h2>
  <p class="unicode"><span class="uchar">${esc(uni.ch)}</span> <code>${uni.cp}</code> <code>${esc(uni.ent)}</code></p>
  <p>Copy ${esc(uni.ch)} to type the ${esc(t)} symbol in plain text, chats or spreadsheets. In a product, use the SVG above: Unicode symbols change shape from font to font, while the icon stays the same everywhere.</p>` : ''}
  <h2>Use the ${esc(h)} icon in your code</h2>
  <div class="codes">${Object.entries(SNIP).map(([k, f]) => `<div class="code"><h3>${k}</h3><pre><code>${esc(f(i.name, 'regular'))}</code></pre></div>`).join('')}</div>
  <p>Need setup steps? See the <a href="${up}getting-started/">getting started guide</a> or the setup page for ${list(PLATFORMS.map((p) => `<a href="${up}${p.path}">${p.short.replace(/ icons$/, '')}</a>`))}.</p>${logo ? `
  <h2>Official logo or icon?</h2>
  <p>This is a single-color ${esc(brand)} icon for interfaces. For the official full-color logo, use ${esc(brand)}'s own brand assets.</p>` : ''}
  ${inTopics.length ? `<h2>Collections with the ${esc(h)} icon</h2>
  <ul class="cats">${inTopics.map((o) => `<li>${topicLink(o, up)} <span>${o.members.length}</span></li>`).join('')}</ul>` : ''}
  ${tags.length ? `<h2>Tags</h2><ul class="tags">${tags.map((g) => topicOf.has(g) ? `<li><a href="${up}topics/${topicOf.get(g).slug}/">${esc(g)}</a></li>` : `<li><span>${esc(g)}</span></li>`).join('')}</ul>` : ''}
  <h2>Related ${esc(i.category.toLowerCase())} icons</h2>
  <ul class="tiles">${related.map((r) => tile(r, up)).join('')}</ul>
  <p><a href="${up}categories/${slug(i.category)}/">See all ${inCat[i.category].length} ${esc(i.category.toLowerCase())} icons</a></p>
  ${similar.length ? `<h2>Similar icons in other categories</h2>
  <ul class="tiles">${similar.map((r) => tile(r, up)).join('')}</ul>` : ''}${ICON_AFTER[i.name] ? `
  ${ICON_AFTER[i.name](up)}` : ''}
  <h2>Questions about the ${esc(h)} icon</h2>
  <div class="faq">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>`,
    }));
  }

  // Category pages.
  for (const c of cats) {
    const list = inCat[c];
    const catSlug = slug(c);
    const path = `categories/${catSlug}/`;
    const blurb = CATEGORY_BLURBS[c] || `${c.toLowerCase()} interfaces`;
    const noun = c === 'Brands' ? 'brand logos' : `${c.toLowerCase()} icons`;
    const defaultQa = [
      [`Are these ${noun} free?`, `Yes. All ${list.length} ${noun} are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.${c === 'Brands' ? ' The logos themselves are trademarks of their owners, so follow each brand\'s guidelines.' : ''}`],
      [`How do I use these ${noun} in React, Flutter or iOS?`, `Install the package for your platform and import an icon by name, for example ${pascal(preview(list)[0].name)} in React or IconMonks.${camel(preview(list)[0].name)} in Flutter. Each icon page has copy-ready code for React, Vue, web components, the icon font, Flutter, SwiftUI and Jetpack Compose.`],
      [`Can I download all ${noun} at once?`, `Yes. Every icon is in the svg folder of the GitHub repository, and the @icon-monks/core npm package includes all of them plus one SVG sprite per weight.`],
    ];
    const qa = CAT_FAQ[catSlug] || defaultQa;
    const catTitle = CAT_TITLE[catSlug] || `${list.length} Free ${c} Icons: SVG, React, Flutter & More | Icon Monks`;
    const catDesc = CAT_DESC[catSlug] || `Browse ${list.length} free ${c.toLowerCase()} icons in five weights. Download SVG or install for React, Vue, Flutter, SwiftUI and Jetpack Compose. MIT licensed.`;
    write(path, page({
      path, depth: 2,
      title: catTitle,
      description: catDesc,
      h1: c === 'Brands' ? 'Brand logos' : `${esc(c)} icons`,
      lede: CAT_LEDE[catSlug] || `${list.length} free ${c === 'Brands' ? 'brand logos and products' : esc(c.toLowerCase()) + ' icons'} for ${esc(blurb)}. Every icon comes in light, regular, bold, fill and duotone, drawn on the same 256-unit grid as the rest of Icon Monks.`,
      crumbs: [['Categories', 'categories/'], [`${c} icons`, path]],
      image: card(`categories/${catSlug}`, c === 'Brands' ? 'Brand logos' : `${c} icons`, `${list.length} free icons in five weights`, preview(list).slice(0, 4).map((x) => x.name)),
      jsonld: [faq(qa), { '@type': 'CollectionPage', name: `${c} icons`, url: SITE + path, isPartOf: { '@id': `${SITE}#website` }, dateModified: released,
        ...(CAT_DESC[catSlug] ? { description: CAT_DESC[catSlug] } : {}),
        mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.slice(0, 100).map((i, k) => ({ '@type': 'ListItem', position: k + 1, url: `${SITE}icon/${i.name}/`, name: `${title(i.name)} icon` })) } }],
      body: (up) => {
        const relatedTime = catSlug === 'time' ? [
          ['clock-icons', 'Clock icons'],
          ['calendar-icons', 'Calendar icons'],
          ['schedule-icons', 'Schedule icons'],
          ['event-icons', 'Event icons'],
          ['watch-icons', 'Watch icons'],
        ].map(([topicSlug, label]) => {
          const topic = topics.find((o) => o.slug === topicSlug);
          return topic ? `<li><a href="${up}topics/${topicSlug}/">${label} <span>${topic.members.length}</span></a></li>` : '';
        }).filter(Boolean).join('') : '';
        const relatedSports = catSlug === 'sports' ? [
          ['fitness-icons', 'Fitness icons'],
          ['gym-icons', 'Gym icons'],
          ['game-icons', 'Game icons'],
        ].map(([topicSlug, label]) => {
          const topic = topics.find((o) => o.slug === topicSlug);
          return topic ? `<li><a href="${up}topics/${topicSlug}/">${label} <span>${topic.members.length}</span></a></li>` : '';
        }).filter(Boolean).join('') : '';
        return `
  <p class="actions"><a class="btn primary" href="${up}?category=${encodeURIComponent(c)}">Open in the icon browser</a><span class="hint">Switch weights, change color and download in bulk-friendly formats.</span></p>
  ${catSlug === 'time' ? timeIconGroups(list, up, tile) : catSlug === 'sports' ? sportsIconGroups(list, up, tile) : `<ul class="tiles">${list.map((i) => tile(i, up)).join('')}</ul>`}${c === 'Health' ? `
  <p>For clinic, hospital and pharmacy screens, see the <a href="${up}topics/medical-icons/">medical icons</a> topic. It groups the health icons people look for when they search for medical icons, each in five weights.</p>` : ''}${c === 'Interface' ? `
  <p>For tabs, windows and browser toolbars, browse <a href="${up}topics/browser-icons/">browser icons</a>.</p>` : ''}${c === 'Brands' ? `
  <p>For website footers, share menus and link pages, see the <a href="${up}topics/social-media-icons/">social media icons</a> topic. It lists single-color social and messaging marks such as Facebook, Instagram, LinkedIn, YouTube and WhatsApp.</p>
  <p>For compatibility tables, the <a href="${up}topics/browser-icons/">browser icons</a> collection lists nine browser logos together.</p>` : ''}${CAT_AFTER[catSlug] ? `
  ${CAT_AFTER[catSlug](list, up)}` : ''}${catSlug === 'time' || catSlug === 'sports' ? `
  <h2>At a glance</h2>
  ${factTable([
    ['Icons in this set', catSlug === 'sports' ? `135 sports icons, from ${count} in Icon Monks` : `107 time icons, from ${count} in Icon Monks`],
    ['Weights', 'Light, regular, bold, fill and duotone'],
    ['Formats', 'SVG, PNG, WebP, PDF, icon font, and React, Vue, Flutter, SwiftUI and Jetpack Compose packages'],
    ['License', 'MIT: free for personal and commercial use, no attribution needed'],
    ['Install (React)', catSlug === 'sports' ? `<code>npm i @icon-monks/react</code>, then <code>import { Basketball } from '@icon-monks/react'</code>` : `<code>npm i @icon-monks/react</code>, then <code>import { Alarm } from '@icon-monks/react'</code>`],
    ['Version', `${VERSION}, released ${released}`],
  ])}` : ''}${relatedTime ? `
  <h2>Related time sets</h2>
  <ul class="cats">${relatedTime}</ul>` : ''}${relatedSports ? `
  <h2>Related sports sets</h2>
  <ul class="cats">${relatedSports}</ul>` : ''}
  <h2>Other categories</h2>
  <ul class="cats">${cats.filter((o) => o !== c).map((o) => `<li><a href="${up}categories/${slug(o)}/">${esc(o)} icons <span>${inCat[o].length}</span></a></li>`).join('')}</ul>
  <h2>Frequently asked questions</h2>
  <div class="faq">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>`;
      },
    }));
  }
  // Topic pages, written after the categories so each can link the sets its icons come from.
  rmSync(new URL('topics/', root), { recursive: true, force: true });
  for (const t of topics) {
    const path = `topics/${t.slug}/`;
    const n = t.members.length;
    const low = t.name.toLowerCase().replace(/\bai\b/, 'AI');
    // Where these icons come from, biggest set first.
    const from = Object.entries(t.members.reduce((o, i) => ((o[i.category] = (o[i.category] || 0) + 1), o), {})).sort((a, b) => b[1] - a[1]);
    // Related topics: the ones sharing the most icons with this one.
    let near = topics.filter((o) => o !== t).map((o) => [o, t.members.filter((m) => o.set.has(m)).length]).filter(([, k]) => k > 0)
      .sort((a, b) => b[1] - a[1] || a[0].name.localeCompare(b[0].name)).slice(0, 12).map(([o]) => o);
    if (t.slug === 'database-icons') {
      const table = topics.find((o) => o.slug === 'table-icons');
      if (table && !near.includes(table)) near = [...near, table];
    }
    if (t.slug === 'browser-icons') {
      for (const slug of ['bookmark-icons', 'link-icons', 'web-icons', 'window-icons', 'privacy-icons']) {
        const extra = topics.find((o) => o.slug === slug);
        if (extra && !near.includes(extra)) near = [...near, extra];
      }
    }
    const top = t.members.slice(0, 3).map((i) => title(i.name).toLowerCase());
    const extraFaq = TOPIC_FAQ[t.slug];
    const defaultFaq = [
      [`Are these ${low} icons free?`, `Yes. All ${n} ${low} icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.${t.members.some((i) => i.category === 'Brands') ? ' Brand logos remain trademarks of their owners, so follow each brand\'s guidelines.' : ''}`],
      [`Can I download the ${low} icons as SVG and PNG?`, `Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.`],
      [`How do I use ${low} icons in React or Flutter?`, `Install the package for your platform and import the icon by name, for example ${pascal(t.members[0].name)} from @icon-monks/react or IconMonks.${camel(t.members[0].name)} in Flutter. Each icon page has copy-ready code for every platform.`],
    ];
    // open-source-icons supplies a full FAQ so the visible list and FAQPage stay in the approved order.
    // database-icons keeps the three default questions first, then the three added questions.
    const qa = (t.slug === 'open-source-icons' || t.slug === 'browser-icons' || t.slug === 'ai-icons' || t.slug === 'delete-icons' || t.slug === 'streaming-icons' || t.slug === 'file-type-icons') && extraFaq
      ? (typeof extraFaq === 'function' ? extraFaq(n, t.members) : extraFaq)
      : t.slug === 'database-icons' && extraFaq
        ? [...defaultFaq, ...(typeof extraFaq === 'function' ? extraFaq(n, t.members) : extraFaq)]
        : [...(typeof extraFaq === 'function' ? extraFaq(n, t.members) : extraFaq || []), ...defaultFaq];
    const topicTitle = TOPIC_TITLE[t.slug] ? TOPIC_TITLE[t.slug](n) : t.title ? t.title(n) : `${n} Free ${t.name} Icons: SVG, PNG, React & Flutter | Icon Monks`;
    const topicDesc = TOPIC_DESC[t.slug] ? TOPIC_DESC[t.slug](n) : t.description ? t.description(n) : `${n} free ${low} icons in five weights, including ${list(top)}. Download SVG or PNG, or use them in React, Vue, Flutter, SwiftUI and Jetpack Compose. MIT licensed.`;
    const topicH1 = t.slug === 'open-source-icons' ? 'Open source icons' : t.slug === 'file-type-icons' ? 'File type icons' : `${esc(t.name)} icons`;
    const glance = factTable([
      ['Icons in this set', t.slug === 'browser-icons' || t.slug === 'delete-icons' || t.slug === 'streaming-icons' || t.slug === 'file-type-icons' ? `${n} ${t.slug === 'delete-icons' ? 'delete' : t.slug === 'streaming-icons' ? 'streaming' : t.slug === 'file-type-icons' ? 'file type' : 'browser'} icons, from ${count} in Icon Monks` : `${n} ${esc(low)} icons, from ${unique} in Icon Monks`],
      ['Weights', 'Light, regular, bold, fill and duotone'],
      ['Formats', 'SVG, PNG, WebP, PDF, icon font, and React, Vue, Flutter, SwiftUI and Jetpack Compose packages'],
      ['License', t.slug === 'browser-icons' ? 'MIT: free for personal and commercial use, no attribution needed. Brand logos stay trademarks of their owners.' : `MIT: free for personal and commercial use, no attribution needed${t.members.some((i) => i.category === 'Brands') ? '; brand logos stay trademarks of their owners' : ''}`],
      ['Install (React)', `<code>npm i @icon-monks/react</code>, then <code>import { ${pascal(t.members[0].name)} } from '@icon-monks/react'</code>`],
      ['Version', `${VERSION}, released ${released}`],
    ]);
    write(path, page({
      path, depth: 2,
      title: topicTitle,
      description: topicDesc,
      h1: topicH1,
      lede: TOPIC_LEDE[t.slug] ? TOPIC_LEDE[t.slug](n) : `${TOPIC_NOTES[t.slug] ? `${esc(TOPIC_NOTES[t.slug])}${t.slug === 'accessibility-icons' ? ' Read the <a href="../../guides/accessible-icons/">accessible icons guide</a> for hiding decorative icons, labeling icon-only buttons and checking contrast.' : ''} ` : ''}${n} free ${esc(low)} icons, each drawn in light, regular, bold, fill and duotone on the same 256-unit grid. ${from.length > 1 ? `Most come from the ${list(from.slice(0, 2).map(([c, k]) => `${esc(c.toLowerCase())} (${k})`))} sets` : `They all come from the ${esc(from[0][0].toLowerCase())} set`}, starting with ${esc(list(top))}.`,
      crumbs: [['Topics', 'topics/'], [t.slug === 'open-source-icons' ? 'Open source icons' : t.slug === 'file-type-icons' ? 'File type icons' : `${t.name} icons`, path]],
      image: card(`topics/${t.slug}`, t.slug === 'file-type-icons' ? 'File type icons' : `${t.name} icons`, `${n} free icons in five weights`, t.members.slice(0, 4).map((i) => i.name)),
      jsonld: [faq(qa), { '@type': 'CollectionPage', name: t.slug === 'open-source-icons' ? 'Open source icons' : t.slug === 'file-type-icons' ? 'File type icons' : `${t.name} icons`, url: SITE + path, isPartOf: { '@id': `${SITE}#website` }, dateModified: released,
        ...(t.slug === 'open-source-icons' || t.slug === 'database-icons' || t.slug === 'browser-icons' || t.slug === 'ai-icons' || t.slug === 'delete-icons' || t.slug === 'streaming-icons' || t.slug === 'file-type-icons' ? { description: topicDesc } : {}),
        mainEntity: { '@type': 'ItemList', numberOfItems: n, itemListElement: t.members.slice(0, 100).map((i, k) => ({ '@type': 'ListItem', position: k + 1, url: `${SITE}icon/${i.name}/`, name: `${t.slug === 'ai-icons' ? iconDisplay(i.name) : title(i.name)} icon` })) } }],
      body: (up) => {
        const related = `${near.length ? `<h2>Related topics</h2>
  <ul class="cats">${near.map((o) => `<li>${topicLink(o, up)} <span>${o.members.length}</span></li>`).join('')}</ul>` : ''}
  <h2>Categories with ${esc(low)} icons</h2>
  <ul class="cats">${from.map(([c, k]) => `<li><a href="${up}categories/${slug(c)}/">${esc(c)} icons <span>${k}</span></a></li>`).join('')}</ul>
  <h2>Frequently asked questions</h2>
  <div class="faq">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>`;
        return t.slug === 'open-source-icons' ? `
  <h2>What makes Icon Monks open source</h2>
  <p>Icon Monks is released under the <a href="${up}license/">MIT license</a> and is free for commercial use. The source is on <a href="${REPO}">GitHub</a>. The library has ${unique} designs, each drawn in five weights, which makes ${files} SVG files.</p>
  <h2>Logos of open source projects</h2>
  <p class="actions"><a class="btn primary" href="${up}?q=${encodeURIComponent(t.tag)}">Open in the icon browser</a><span class="hint">Switch weights, change color and download PNG, WebP or PDF.</span></p>
  <ul class="tiles">${t.members.map((i) => tile(i, up)).join('')}</ul>
  <p>Brand logos stay trademarks of their owners.</p>
  <h2>At a glance</h2>
  ${glance}
  <h2>Download and use open source icons</h2>
  <p>You can <a href="${up}svg-icons/">download SVG icons</a> from each icon page, or follow <a href="${up}getting-started/">Get started</a> to install a package for your stack.</p>
  <h2>Choosing an open source icon library</h2>
  <p>If you are comparing sets for a product, read <a href="${up}guides/choose-icon-library/">choosing an open source icon library</a>.</p>
  ${related}` : `
  <p class="actions"><a class="btn primary" href="${up}?q=${encodeURIComponent(t.tag)}">Open in the icon browser</a><span class="hint">Switch weights, change color and download PNG, WebP or PDF.</span></p>
  ${t.slug === 'database-icons' ? databaseIconGroups(t.members, up, tile) : t.slug === 'browser-icons' ? browserIconGroups(t.members, up, tile) : t.slug === 'ai-icons' ? aiIconGroups(t.members, up, tile) : t.slug === 'delete-icons' ? deleteIconGroups(t.members, up, tile) : t.slug === 'streaming-icons' ? streamingIconGroups(t.members, up, tile) : t.slug === 'file-type-icons' ? fileTypeIconGroups(t.members, up, tile) : `<ul class="tiles">${t.members.map((i) => tile(i, up)).join('')}</ul>`}${TOPIC_AFTER[t.slug] ? `
  ${TOPIC_AFTER[t.slug](n, t.members, up)}` : ''}
  <h2>At a glance</h2>
  ${glance}
  ${typeof TOPIC_EXTRA[t.slug] === 'function' ? TOPIC_EXTRA[t.slug](n, t.members, up) : TOPIC_EXTRA[t.slug] || ''}
  ${related}`;
      },
    }));
  }
  const byFirst = topics.slice().sort((a, b) => a.name.localeCompare(b.name));
  write('topics/', page({
    path: 'topics/', depth: 1,
    title: `Icon Topics: ${topics.length} Free Icon Sets by Theme | Icon Monks`,
    description: `Free icon sets by theme: ${list(topics.slice(0, 6).map((t) => t.name.toLowerCase().replace(/\bai\b/, 'AI')))} and ${topics.length - 6} more. SVG, PNG, React, Vue, Flutter, SwiftUI and Compose.`,
    h1: 'Icon topics',
    lede: `${topics.length} themes that cut across the <a href="../categories/">categories</a>, from ${esc(list(topics.slice(0, 4).map((t) => t.name.toLowerCase().replace(/\bai\b/, 'AI'))))} icons. Each topic page shows every matching icon in five weights.`,
    crumbs: [['Topics', 'topics/']],
    image: card('topics', 'Icon topics', `${topics.length} themes, from money to AI`, topics.slice(0, 4).map((t) => t.members[0].name)),
    jsonld: [{ '@type': 'CollectionPage', name: 'Icon topics', url: `${SITE}topics/`, isPartOf: { '@id': `${SITE}#website` }, dateModified: released,
      mainEntity: { '@type': 'ItemList', numberOfItems: topics.length, itemListElement: topics.map((t, k) => ({ '@type': 'ListItem', position: k + 1, url: `${SITE}topics/${t.slug}/`, name: `${t.name} icons` })) } }],
    body: (up) => `
  <h2>Most popular</h2>
  <ul class="cats">${topics.slice(0, 24).map((t) => `<li>${topicLink(t, up)} <span>${t.members.length}</span></li>`).join('')}</ul>
  <h2>All topics, A to Z</h2>
  <ul class="cats">${byFirst.map((t) => `<li>${topicLink(t, up)} <span>${t.members.length}</span></li>`).join('')}</ul>`,
  }));

  write('categories/', page({
    path: 'categories/', depth: 1,
    title: `Icon Categories: ${count} Free Icons in ${cats.length} Sets | Icon Monks`,
    description: `Explore ${count} free open source icons grouped into ${cats.length} categories, from interface and arrows to commerce, health, weather and emoji.`,
    h1: 'Icon categories',
    lede: `${count} icons grouped into ${cats.length} categories. Pick a set to see every icon in it, or search them all in the <a href="../">icon browser</a>.`,
    crumbs: [['Categories', 'categories/']],
    image: card('categories', 'Icon categories', `${cats.length} sets, from interface to emoji`, ['squares-four', 'arrow-right', 'shopping-cart', 'cloud-sun']),
    jsonld: [{ '@type': 'CollectionPage', name: 'Icon categories', url: `${SITE}categories/`, isPartOf: { '@id': `${SITE}#website` }, dateModified: released }],
    body: (up) => `
  <div class="catcards">${cats.slice().sort((a, b) => inCat[b].length - inCat[a].length).map((c) => `<a class="catcard" href="${up}categories/${slug(c)}/"><span class="row">${preview(inCat[c]).map((i) => `<img src="${up}${svgFile(i.name, 'regular')}" alt="" width="28" height="28" loading="lazy">`).join('')}</span><b>${esc(c)} icons</b><span class="n">${inCat[c].length} icons</span></a>`).join('')}</div>`,
  }));

  // Platform guides.
  for (const p of PLATFORMS) {
    write(p.path, page({
      path: p.path, depth: 1,
      title: p.title(count), description: p.description(count),
      h1: p.h1, lede: p.lede(count),
      crumbs: [[p.short, p.path]],
      image: card(p.path.replace(/\/$/, ''), p.h1, p.blurb, ['code', 'house', 'heart', 'gear']),
      updated: p.updated,
      jsonld: [{ '@type': 'TechArticle', headline: p.h1, description: p.description(count), url: SITE + p.path, author: ORG, publisher: ORG, dateModified: p.updated || released, image: `${SITE}og/${p.path.replace(/\/$/, '')}.png`,
        about: { '@type': 'SoftwareSourceCode', name: p.pkg, codeRepository: REPO, license: 'https://opensource.org/licenses/MIT', programmingLanguage: p.lang, version } },
      faq(p.faq)],
      body: (up) => {
        const sections = typeof p.sections === 'function' ? p.sections(up) : p.sections;
        return `${p.preamble ? `\n  ${p.preamble}` : ''}
  ${factTable([
    ['Package', p.packageHtml || `<code>${esc(p.pkg)}</code>`],
    ['Install', `<code>${esc(p.install)}</code>`],
    ['Icons', `${unique} icons in ${cats.length} categories`],
    ['Weights', p.weightsLabel || 'Light, regular, bold, fill and duotone'],
    ['License', 'MIT: free for personal and commercial use, no attribution needed'],
    ['Version', `${VERSION}, released ${released}`],
    ...(p.extraFacts || []),
  ])}
  ${sections.map(([h, html]) => `<h2>${h}</h2>${html}`).join('\n  ')}
  ${p.hidePopular ? '' : `<h2>Popular icons</h2>
  <ul class="tiles">${POPULAR.filter((n) => byName[n]).map((n) => tile(byName[n], up)).join('')}</ul>
  <p class="actions"><a class="btn primary" href="${up}">Browse all ${p.browseCount || count} icons</a><a class="btn" href="${up}categories/">Browse by category</a></p>`}
  ${p.afterPopular ? `${typeof p.afterPopular === 'function' ? p.afterPopular(up) : p.afterPopular}\n  ` : ''}<h2>Frequently asked questions</h2>
  <div class="faq">${p.faq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${a}</p></details>`).join('')}</div>
  ${p.related ? `${typeof p.related === 'function' ? p.related(up) : p.related}\n  ` : ''}${p.compareLink ? `<p>To see how Icon Monks sits next to other sets, open <a href="${up}compare/">Compare icon libraries</a>.</p>` : ''}
  <h2>Other platforms</h2>
  <ul class="cats">${PLATFORMS.filter((o) => o !== p).map((o) => `<li><a href="${up}${o.path}">${o.short}</a></li>`).join('')}</ul>`;
      },
    }));
  }

  write('getting-started/', page({
    path: 'getting-started/', depth: 1,
    title: 'Get Started with Icon Monks: Install on Any Platform',
    description: 'Add Icon Monks to a website, React or Vue app, Flutter project, iOS app or Android app in a few steps. Free, open source and MIT licensed.',
    h1: 'Getting started with Icon Monks',
    lede: `Pick the setup that matches your project. Every option uses the same ${count} icons and five weights, so you can mix platforms freely.`,
    crumbs: [['Get started', 'getting-started/']],
    image: card('getting-started', 'Get started', 'Install Icon Monks on any platform', ['rocket', 'code', 'download', 'check']),
    jsonld: [{ '@type': 'HowTo', name: 'Add Icon Monks to a project', dateModified: released, step: [
      { '@type': 'HowToStep', name: 'Choose a package', text: 'Pick the package for your platform: React, Vue, Web Components, icon font, SVG, Flutter, SwiftUI or Jetpack Compose.' },
      { '@type': 'HowToStep', name: 'Install it', text: 'Install with npm, flutter pub, Swift Package Manager or Gradle, or link the stylesheet or SVG file directly.' },
      { '@type': 'HowToStep', name: 'Use an icon', text: 'Import the icon by name and set its size, color and weight.' }] }],
    body: (up) => `
  <h2>1. Choose your platform</h2>
  <div class="cards">${PLATFORMS.map((p) => `<a class="card" href="${up}${p.path}"><h3>${p.short}</h3><p>${esc(p.blurb)}</p><code>${esc(p.card || p.install)}</code></a>`).join('')}</div>
  <h2>2. No build step? Link a file</h2>
  <p>The web component and the icon font load from a CDN, and every icon is also a standalone SVG:</p>
  <pre><code>${esc(`<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@${VERSION}"></script>\n<icon-monks name="house"></icon-monks>\n\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@${VERSION}/dist/index.css">\n<i class="im im-house"></i>\n\n<img src="${SITE}svg/bold/heart-bold.svg" alt="" width="24" height="24">`)}</code></pre>
  <p>For attributes, frameworks and self-hosting, see <a href="../web-components/">web component icons</a>.</p>
  <h2>3. Pick a weight</h2>
  <p>Light, regular and bold are outlines with 8, 12 and 16-unit strokes on a 256-unit grid. Fill is solid and duotone layers the outline over a 20% tint. Regular is the default. Use bold for small sizes and fill for selected states. On <a href="${up}flutter-icons/">Flutter</a>, the package ships light, regular, bold and fill. On <a href="${up}jetpack-compose-icons/">Android</a>, Jetpack Compose and XML include all five weights, including duotone.</p>
  <h2>4. Find icons</h2>
  <p>Search all ${count} icons by name or tag in the <a href="${up}">icon browser</a>, or explore <a href="${up}categories/">${cats.length} categories</a>. Each icon has its own page with every weight, downloads and code for each platform.</p>
  <h2>5. Use icons from an AI coding tool</h2>
  <p>If you work in Claude, Cursor or VS Code, add the free <a href="${up}guides/icon-mcp-server/">Icon Monks MCP server</a>. The assistant can search the library and insert SVG or code with the real icon names.</p>`,
  }));

  write('license/', page({
    path: 'license/', depth: 1,
    title: 'Icon Monks License: Free Icons for Commercial Use (MIT)',
    description: 'Icon Monks icons are free for personal and commercial projects under the MIT license. See what you can do, what attribution is needed and the full license text.',
    h1: 'License',
    lede: 'Icon Monks is open source under the MIT license. You can use every icon for free in personal, client and commercial work.',
    crumbs: [['License', 'license/']],
    image: card('license', 'MIT license', 'Free for personal and commercial use', ['scales', 'check-circle', 'shield-check', 'code']),
    jsonld: [faq(LICENSE_FAQ)],
    body: (up) => `
  <h2>What the license allows</h2>
  <div class="cards">
    <div class="card"><h3>You can</h3><p>Use the icons in websites, apps, products, templates, presentations, print and merchandise. Modify them, recolor them and redistribute them, including in paid products.</p></div>
    <div class="card"><h3>You don't need to</h3><p>Pay, sign up, or credit Icon Monks in your interface. A mention is always appreciated but never required.</p></div>
    <div class="card"><h3>Please</h3><p>Keep the license file when you redistribute the icon files or packages themselves, for example in an open source project or another icon set.</p></div>
  </div>
  <p>See the <a href="${up}topics/open-source-icons/">open source icons</a> page and the guide on <a href="${up}guides/choose-icon-library/">how to choose an icon library</a>.</p>
  <h2>Frequently asked questions</h2>
  <div class="faq">${LICENSE_FAQ.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${a}</p></details>`).join('')}</div>
  <h2>Full license text</h2>
  <pre class="license"><code>MIT License

Copyright (c) Design Monks

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.</code></pre>`,
  }));

  // About: who makes Icon Monks and why, for people and for search and AI engines checking who stands behind it.
  const founder = ABOUT.founder;
  const facts = [
    ['Icons', `${unique} unique icons in ${cats.length} categories`],
    ['Weights', `Five: light, regular, bold, fill and duotone (${files} SVG files)`],
    ['Platforms', 'React, Vue 3, Web Components, icon font, SVG, Flutter, SwiftUI and UIKit, Jetpack Compose and Android XML'],
    ['License', '<a href="../license/">MIT</a>, free for personal and commercial use'],
    ['Current version', `${version}, released ${longDate(released)}`],
    ['Made by', `${STUDIO_LINK}${ABOUT.location ? `, ${esc(ABOUT.location)}` : ''}`],
    ['Source', `<a href="${REPO}">github.com/designmonks-llc/icon-monks</a>`],
    ...(ABOUT.email ? [['Contact', `<a href="mailto:${ABOUT.email}">${ABOUT.email}</a>`]] : []),
  ];
  const elsewhere = [['GitHub', REPO], ['Product Hunt', PRODUCT_SAME_AS[1]], ['npm', PRODUCT_SAME_AS[2]], ['pub.dev', PRODUCT_SAME_AS[3]], ['Facebook', PRODUCT_SAME_AS[4]], ['Figma Community', FIGMA_URL], ['Design Monks', STUDIO.url]];
  write('about/', page({
    path: 'about/', depth: 1,
    title: 'About Icon Monks: Free Open Source Icons by Design Monks',
    description: `Icon Monks is a free, MIT-licensed icon library by Design Monks: ${unique} icons in five weights with native packages for web, iOS and Android. Who makes it and why.`,
    h1: 'About Icon Monks',
    lede: `Icon Monks is a free, open source icon library made by ${STUDIO_LINK}, a product design studio${founder.name ? ` founded by ${esc(founder.name)}` : ''}. It has ${unique} icons, each drawn in five weights, with native packages for the web, iOS and Android.`,
    crumbs: [['About', 'about/']],
    type: 'profile',
    image: card('about', 'About Icon Monks', 'Free, open source icons by Design Monks', ['users', 'heart', 'palette', 'code']),
    jsonld: [{ '@type': 'AboutPage', '@id': `${SITE}about/#webpage`, url: `${SITE}about/`, name: 'About Icon Monks', isPartOf: { '@id': `${SITE}#website` },
      about: { '@id': `${SITE}#org` }, mainEntity: { '@id': `${SITE}#org` }, dateModified: released,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.lede', '#who p'] } },
      ORG, founderLd(SITE),
      { '@type': 'SoftwareSourceCode', '@id': `${SITE}#code`, name: 'Icon Monks', url: SITE, codeRepository: REPO, license: 'https://opensource.org/licenses/MIT', version, dateModified: released, author: { '@id': `${SITE}#org` }, sameAs: [...PRODUCT_SAME_AS, FIGMA_URL] }],
    body: (up) => `
  <h2>Icon Monks at a glance</h2>
  <table class="facts">${facts.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</table>
  <section id="who">
  <h2>Who makes Icon Monks</h2>
  <p>Icon Monks is designed and maintained by ${STUDIO_LINK}${ABOUT.foundingDate ? `, a product design studio working since ${esc(ABOUT.foundingDate)}` : ', a product design studio'}${ABOUT.location ? `${ABOUT.foundingDate ? ',' : ''} based in ${esc(ABOUT.location)}` : ''}. ${founder.name ? `The studio was founded by ${esc(founder.name)}${founder.jobTitle ? ` (${esc(founder.jobTitle)})` : ''}, who leads the project.` : ''}</p>
  <p>${STUDIO_LINK} draws these icons for the websites, web apps and mobile apps it designs, and releases the same set for anyone to use.</p>
  </section>
  <h2>How the icons are drawn</h2>
  <p>Every icon starts as one source drawing on a 256-unit grid. The build turns it into five weights with 8, 12 and 16-unit outline strokes plus fill and duotone, then generates every package from the same files, so an icon looks the same in React, Flutter, SwiftUI and Compose. Each icon is a single clean path with no strokes left in the file, tuned to stay sharp at 16 and 24 px. The rules are written up in the <a href="${REPO}/blob/main/STYLE.md">style guide</a>.</p>
  <h2>Why it is free</h2>
  <p>Icons are basic building blocks, and a team should not need a subscription or a legal review to use them. The MIT license lets you use, change and ship the icons in commercial work with no credit needed in your interface.</p>
  <h2>Contact and contributing</h2>
  <p>${ABOUT.email ? `Email <a href="mailto:${ABOUT.email}">${ABOUT.email}</a> for anything about Icon Monks. ` : ''}Request an icon or report a problem in <a href="${REPO}/issues">GitHub issues</a>. To contribute, draw a source SVG on the 256-unit grid and open a pull request; the build makes every weight and package from it.</p>
  <h2>Find Icon Monks elsewhere</h2>
  <ul class="cats">${[...elsewhere, ...ABOUT.studioSameAs.map((u) => [`${STUDIO.name} on ${({ linkedin: 'LinkedIn', facebook: 'Facebook' })[new URL(u).hostname.replace(/^www\./, '').split('.')[0]] || new URL(u).hostname.replace(/^www\./, '')}`, u]), ...founder.sameAs.map((u) => [`${founder.name} on ${new URL(u).hostname.replace(/^www\./, '').split('.')[0].replace(/^./, (c) => c.toUpperCase()).replace('Linkedin', 'LinkedIn')}`, u])].map(([k, u]) => `<li><a href="${u}" rel="noopener">${esc(k)}</a></li>`).join('')}</ul>`,
  }));

  // Guides: answers to the questions people ask about using icons, each with HowTo or FAQ data.
  for (const g of GUIDES) {
    write(g.path, page({
      path: g.path, depth: 2,
      title: g.title, description: g.description, h1: g.h1, lede: g.lede,
      crumbs: [['Guides', 'guides/'], [g.short, g.path]],
      type: 'article',
      image: card(g.path.replace(/\/$/, ''), g.h1, g.short, g.icons),
      jsonld: [{ '@type': 'TechArticle', headline: g.h1, description: g.description, url: SITE + g.path, image: `${SITE}og/${g.path.replace(/\/$/, '')}.png`,
        datePublished: g.published, dateModified: g.modified || (g.published > released ? g.published : released), author: founder.name ? { '@id': `${SITE}about/#founder` } : ORG, publisher: ORG, isPartOf: { '@id': `${SITE}#website` } },
      ...(founder.name ? [founderLd(SITE)] : []),
      ...(g.steps ? [{ '@type': 'HowTo', name: g.h1, step: g.steps.map(([name, text]) => ({ '@type': 'HowToStep', name, text: /<a\s/i.test(text) ? text.replace(/<[^>]+>/g, '') : text })) }] : []),
      faq(g.faq)],
      body: (up) => `
  ${g.steps && !g.hideSteps ? `<h2>Steps</h2><ol class="steps">${g.steps.map(([name, text]) => `<li><b>${esc(name)}.</b> ${/<a\s/i.test(text) ? text : esc(text)}</li>`).join('')}</ol>` : ''}
  ${g.sections(up).map(([h, html, id]) => `<h2${id ? ` id="${esc(id)}"` : ''}>${h}</h2>${html}`).join('\n  ')}
  <h2>Frequently asked questions</h2>
  <div class="faq">${g.faq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${a}</p></details>`).join('')}</div>
  <h2>More guides</h2>
  <ul class="cats">${GUIDES.filter((o) => o !== g).map((o) => `<li><a href="${up}${o.path}">${esc(o.short)}</a></li>`).join('')}</ul>
  ${founder.name ? `<p class="byline">Written by ${esc(founder.name)}${founder.jobTitle ? `, ${esc(founder.jobTitle)}` : ''} at ${STUDIO_LINK}. <a href="${up}about/">About Icon Monks</a></p>` : ''}`,
    }));
  }
  write('guides/', page({
    path: 'guides/', depth: 1,
    title: 'Icon Guides for Designers and Developers | Icon Monks',
    description: 'Practical guides to using icons: Figma, color and size, SVG vs icon fonts, weights, Next.js, Tailwind CSS, accessibility and choosing an icon library.',
    h1: 'Guides',
    lede: 'Short, practical answers to the questions designers and developers ask most about icons.',
    crumbs: [['Guides', 'guides/']],
    image: card('guides', 'Icon guides', 'How to use icons well, in every tool', ['book-open', 'figma-logo', 'palette', 'code']),
    jsonld: [{ '@type': 'CollectionPage', name: 'Icon Monks guides', url: `${SITE}guides/`, isPartOf: { '@id': `${SITE}#website` }, dateModified: released,
      mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, k) => ({ '@type': 'ListItem', position: k + 1, url: SITE + g.path, name: g.h1 })) } }],
    body: (up) => `
  <div class="cards">${GUIDES.map((g) => `<a class="card" href="${up}${g.path}"><h2 class="card-h">${esc(g.h1)}</h2><p>${esc(g.cardDescription || g.description)}</p></a>`).join('')}</div>`,
  }));

  // Comparison pages: Icon Monks next to other well-known icon libraries, with figures from their npm packages.
  rmSync(new URL('compare/', root), { recursive: true, force: true });
  const n = (k) => k.toLocaleString('en-US');
  const US = { styles: 'Five weights for every icon: light, regular, bold, fill and duotone', license: 'MIT, no attribution needed',
    packages: ['React', 'Vue', 'Web Components', 'Icon font', 'Flutter', 'SwiftUI', 'Jetpack Compose and Android'] };
  const ALL_COMPARE = [...COMPARE, FLATICON];
  const listAnd = (xs) => xs.length < 2 ? (xs[0] || '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
  const switchSnips = (up) => `
  <p>Install the Icon Monks package for your stack, then change imports one file at a time. Both sets can run side by side while you migrate. Names differ between sets, so search the <a href="${up}">icon browser</a> by concept. Setup guides: <a href="${up}react-icons/">React</a>, <a href="${up}vue-icons/">Vue</a>, <a href="${up}svg-icons/">plain SVG</a>, <a href="${up}web-components/">web component</a>, <a href="${up}flutter-icons/">Flutter</a>, <a href="${up}swiftui-icons/">SwiftUI</a> and <a href="${up}jetpack-compose-icons/">Jetpack Compose</a>.</p>
  <h3>React</h3>
  ${code(`import { House } from '@icon-monks/react';\n\n<House size={24} />`)}
  <h3>HTML and web component</h3>
  ${code('<icon-monks name="house" size="24"></icon-monks>')}
  <h3>Flutter</h3>
  ${code("import 'package:icon_monks/icon_monks.dart';\n\nIcon(IconMonks.house)")}
  <h3>SwiftUI</h3>
  ${code('import IconMonks\n\nImage(iconMonks: .house)')}
  <h3>Jetpack Compose</h3>
  ${code('import com.designmonks.icons.IconMonks\nimport com.designmonks.icons.regular.House\n\nIcon(IconMonks.Regular.House, contentDescription = null)')}
  <p>Keep one weight per screen so the result looks consistent. Every icon has its own page with code for each platform, like the <a href="${up}icon/house/">house icon</a>.</p>`;
  for (const c of COMPARE) {
    const path = `compare/${c.slug}-alternative/`;
    const us = c.us.replaceAll('{u}', unique);
    const qa = [
      [`Is Icon Monks a free alternative to ${c.name}?`, `Yes. Icon Monks is free and open source under the MIT license, with ${unique} icons in five weights and packages for React, Vue, Flutter, SwiftUI and Jetpack Compose. You can use it in commercial work without credit.`],
      [`How many icons does ${c.name} have compared with Icon Monks?`, `${c.name} has ${n(c.icons)} icons (${n(c.files)} SVG files, counted in ${c.pkg} on npm on ${longDate(COMPARE_CHECKED)}). Icon Monks has ${unique} icons, or ${files} SVG files across five weights.`],
      [`Which weights or styles does ${c.name} offer compared with Icon Monks?`, `${c.name} offers ${c.styles.charAt(0).toLowerCase() + c.styles.slice(1)}. Icon Monks draws every icon in five weights: light, regular, bold, fill and duotone.`],
      [`Which platforms does ${c.name} support compared with Icon Monks?`, `${c.name} lists official packages for ${listAnd(c.packages)}.${c.packageNote ? ` ${c.packageNote}` : ''} Icon Monks ships React, Vue, Web Components, an icon font, Flutter, SwiftUI and Jetpack Compose.`],
      [`How do I switch from ${c.name} to Icon Monks?`, `Install the Icon Monks package for your platform, then replace icons screen by screen. Search by concept, because names differ between sets. This page shows React, HTML, Flutter, SwiftUI and Jetpack Compose snippets for the house icon.`],
      [`Can I use Icon Monks and ${c.name} together?`, `You can, since both are free to use, but mixed sets rarely match in stroke and corner style. Icon Monks is large enough that most products can use it alone.`],
    ];
    const row = (label, a, b) => `<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`;
    write(path, page({
      path, depth: 2,
      title: c.title,
      description: c.description,
      h1: `Icon Monks vs ${esc(c.name)}`,
      lede: c.answer.replaceAll('{u}', unique).replaceAll('{n}', n(c.icons)),
      crumbs: [['Compare', 'compare/'], [`vs ${c.name}`, path]],
      type: 'article',
      image: card(`compare/${c.slug}`, `Icon Monks vs ${c.name}`, `${unique} icons in five weights, free under MIT`, ['scales', 'check-circle', 'squares-four', 'code']),
      jsonld: [{ '@type': 'TechArticle', headline: `Icon Monks vs ${c.name}`, url: SITE + path, datePublished: '2026-11-03', dateModified: COMPARE_CHECKED > released ? COMPARE_CHECKED : released,
        author: ORG, publisher: ORG, isPartOf: { '@id': `${SITE}#website` }, about: [{ '@id': `${SITE}#code` }, { '@type': 'SoftwareSourceCode', name: c.name }] }, faq(qa)],
      body: (up) => `
  <h2>At a glance</h2>
  <table class="compare"><thead><tr><th scope="col"></th><th scope="col">Icon Monks</th><th scope="col">${esc(c.name)}</th></tr></thead><tbody>
  ${row('Icons', unique, n(c.icons))}
  ${row('SVG files', files, n(c.files))}
  ${row('Styles', US.styles, esc(c.styles))}
  ${row('License', US.license, esc(c.license))}
  ${row('Official packages', US.packages.join(', '), esc(c.packages.join(', ')))}
  </tbody></table>
  <p class="hint">${esc(c.name)} figures were counted in ${esc(c.pkg)} on npm on ${longDate(COMPARE_CHECKED)}. Icon Monks figures are from version ${version}.${c.packageNote ? ` ${esc(c.packageNote)}` : ''}</p>
  <h2>When ${esc(c.name)} is the better pick</h2>
  <p>${esc(c.them)}</p>
  <h2>When Icon Monks is the better pick</h2>
  <p>${esc(us)} See <a href="${up}guides/choose-icon-weight/">how the five weights work</a> or <a href="${up}getting-started/">install it for your platform</a>.</p>
  <h2>Switch from ${esc(c.name)} to Icon Monks</h2>
  ${switchSnips(up)}
  ${c.licenseNote ? `<h2>License and attribution</h2>\n  <p>${esc(c.licenseNote)}</p>` : ''}
  <h2>Frequently asked questions</h2>
  <div class="faq">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
  <h2>Other comparisons</h2>
  <ul class="cats">${ALL_COMPARE.filter((o) => o.slug !== c.slug).map((o) => `<li><a href="${up}compare/${o.slug}-alternative/">vs ${esc(o.name)}</a></li>`).join('')}</ul>
  <p class="byline">${esc(c.name)} is a trademark of its owners. Icon Monks is not affiliated with it and uses none of its artwork. Every Icon Monks icon is drawn from scratch.</p>`,
    }));
  }
  // Flaticon is a marketplace, not an npm package, so its page has its own layout and figures from flaticon.com.
  {
    const c = FLATICON;
    const path = `compare/${c.slug}-alternative/`;
    const qa = [
      ['Is there a free Flaticon alternative with no attribution?', `Yes. Icon Monks is free under the MIT license and needs no credit, even in commercial work. Its ${unique} icons download free as SVG, PNG, WebP or PDF, and there is no paid tier.`],
      ['Do I have to credit Flaticon icons?', `On a free account, yes. Flaticon's pricing page says free members must credit the author and add a link to Flaticon. A Premium subscription on the yearly plan, from ${c.price}, removes that requirement.`],
      ['Can I get Flaticon icons as SVG for free?', `Flaticon's pricing table lists PNG for free accounts and SVG, EPS, PSD and Base64 for Premium. Every Icon Monks icon is free as SVG, and also as React, Vue, Flutter, SwiftUI and Jetpack Compose components.`],
      ['Is Icon Monks as big as Flaticon?', `No. Flaticon lists ${c.icons} from many designers. Icon Monks has ${unique} icons drawn as one set. Flaticon suits one-off illustrations, while Icon Monks suits product interfaces that need every icon to match.`],
      ['How do I switch from Flaticon to Icon Monks?', `Search the Icon Monks icon browser by concept, because names differ from Flaticon. Then copy the SVG or install the package for React, HTML, Flutter, SwiftUI or Jetpack Compose. Keep one weight per screen so the set looks consistent.`],
    ];
    const row = (label, a, b) => `<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`;
    write(path, page({
      path, depth: 2,
      title: 'Flaticon Alternative: Free SVG Icons, No Credit | Icon Monks',
      description: `A free Flaticon alternative: ${unique} MIT icons in five weights with no attribution and free SVG downloads, plus React, Vue, Flutter, SwiftUI and Compose packages.`,
      h1: 'Icon Monks vs Flaticon',
      lede: `Yes. Icon Monks is a free Flaticon alternative with ${unique} MIT icons in five weights, no attribution and free SVG downloads. Flaticon is a marketplace where free accounts credit the author and SVG needs Premium.`,
      crumbs: [['Compare', 'compare/'], ['vs Flaticon', path]],
      type: 'article',
      image: card(`compare/${c.slug}`, 'Icon Monks vs Flaticon', `${unique} icons, free SVG, no attribution`, ['scales', 'check-circle', 'squares-four', 'code']),
      jsonld: [{ '@type': 'TechArticle', headline: 'Icon Monks vs Flaticon', url: SITE + path, datePublished: '2026-11-15', dateModified: c.checked > released ? c.checked : released,
        author: ORG, publisher: ORG, isPartOf: { '@id': `${SITE}#website` }, about: [{ '@id': `${SITE}#code` }, { '@type': 'WebSite', name: 'Flaticon', url: 'https://www.flaticon.com/' }] }, faq(qa)],
      body: (up) => `
  <h2>At a glance</h2>
  <table class="compare"><thead><tr><th scope="col"></th><th scope="col">Icon Monks</th><th scope="col">Flaticon</th></tr></thead><tbody>
  ${row('What it is', 'One open source icon set, drawn as a family', esc(c.what))}
  ${row('Icons', unique, esc(c.icons))}
  ${row('Styles', US.styles, esc(c.styles))}
  ${row('License', US.license, esc(c.license))}
  ${row('Price', 'Free. There is no paid tier', esc(c.prices))}
  ${row('Free formats', 'SVG, PNG, WebP and PDF', esc(c.freeFormats))}
  ${row('Code', US.packages.join(', '), esc(c.packages))}
  </tbody></table>
  <p class="hint">Flaticon figures are from flaticon.com (home, pricing and terms pages) as checked on ${longDate(c.checked)}. Icon Monks figures are from version ${version}: ${unique} icons in five weights, ${files} SVG files.</p>
  <h2>When Flaticon is the better pick</h2>
  <p>You need a one-off illustration-style icon or sticker for a slide, post or printed piece, want the widest possible choice of drawing styles, and are happy to credit the author or pay for Premium.</p>
  <h2>When Icon Monks is the better pick</h2>
  <p>You are building an app or website and need hundreds of icons that match in stroke, corner and size. Every Icon Monks icon comes in the same five weights, the SVG is free, nothing needs crediting, and you can install it as code instead of downloading files one by one. See <a href="${up}guides/choose-icon-weight/">how the five weights work</a> or <a href="${up}getting-started/">install it for your platform</a>.</p>
  <h2>Switching to Icon Monks</h2>
  ${switchSnips(up)}
  <h2>Frequently asked questions</h2>
  <div class="faq">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
  <h2>Other comparisons</h2>
  <ul class="cats">${COMPARE.map((o) => `<li><a href="${up}compare/${o.slug}-alternative/">vs ${esc(o.name)}</a></li>`).join('')}</ul>
  <p class="byline">Flaticon is a trademark of its owners. Icon Monks is not affiliated with it and uses none of its artwork. Every Icon Monks icon is drawn from scratch.</p>`,
    }));
  }
  const hubFaq = [
    ['Is Icon Monks free to use?', `Yes. Icon Monks is free and open source under the MIT license. You can use the ${unique} icons in personal, client and commercial work with no attribution needed in your interface.`],
    ['How many weights does Icon Monks have?', `Icon Monks has five weights: light, regular, bold, fill and duotone. Each of the ${unique} icons is drawn in all five, which makes ${files} SVG files.`],
    ['How are the comparison figures checked?', `Library counts come from each project's npm package on the date shown in the table. Marketplace figures come from the marketplace website on the date shown. Icon Monks figures come from version ${version}.`],
  ];
  write('compare/', page({
    path: 'compare/', depth: 1,
    title: 'Compare Icon Libraries: Counts and Licenses | Icon Monks',
    description: 'Compare Icon Monks with 10 popular icon libraries and one icon marketplace on icon counts, weights, licenses, pricing and platform packages, with checked dates.',
    h1: 'Compare icon libraries',
    lede: `Icon Monks has ${unique} unique icons in five weights under MIT. The table compares it with 10 libraries and one marketplace, with the date each figure was checked.`,
    crumbs: [['Compare', 'compare/']],
    image: card('compare', 'Compare icon libraries', `Icon Monks next to ${COMPARE.length} popular sets`, ['scales', 'check-circle', 'squares-four', 'code']),
    jsonld: [{ '@type': 'CollectionPage', name: 'Icon library comparisons', url: `${SITE}compare/`, isPartOf: { '@id': `${SITE}#website` }, dateModified: COMPARE_CHECKED > released ? COMPARE_CHECKED : released,
      mainEntity: { '@type': 'ItemList', itemListElement: ALL_COMPARE.map((c, k) => ({ '@type': 'ListItem', position: k + 1, url: `${SITE}compare/${c.slug}-alternative/`, name: `Icon Monks vs ${c.name}` })) } }, faq(hubFaq)],
    body: (up) => `
  <table class="compare"><thead><tr><th scope="col">Library</th><th scope="col">Icons</th><th scope="col">Styles</th><th scope="col">License</th></tr></thead><tbody>
  <tr><th scope="row">Icon Monks</th><td>${unique}</td><td>${US.styles}</td><td>${US.license}</td></tr>
  ${COMPARE.map((c) => `<tr><th scope="row"><a href="${up}compare/${c.slug}-alternative/">${esc(c.name)}</a></th><td>${n(c.icons)}</td><td>${esc(c.styles)}</td><td>${esc(c.license.split(' (')[0])}</td></tr>`).join('\n  ')}
  <tr><th scope="row"><a href="${up}compare/${FLATICON.slug}-alternative/">${FLATICON.name}</a> (marketplace)</th><td>${esc(FLATICON.icons)}</td><td>${esc(FLATICON.styles)}</td><td>${esc(FLATICON.licenseShort)}</td></tr>
  </tbody></table>
  <p class="hint">Library figures were counted in npm packages on ${longDate(COMPARE_CHECKED)}. Flaticon figures come from flaticon.com on ${longDate(FLATICON.checked)}. Icon Monks figures are from version ${version}.</p>
  <h2>How to read this comparison</h2>
  <p>An icon is one concept, such as house or bell. An SVG file is one drawing of that concept in one style. Icon Monks has ${unique} unique icons in five weights, which makes ${files} SVG files. Other libraries count styles in their own way, so open a comparison page for SVG file counts, packages and attribution notes.</p>
  <h2>Pick a comparison</h2>
  <ul class="cats">${ALL_COMPARE.map((c) => `<li><a href="${up}compare/${c.slug}-alternative/">Icon Monks vs ${esc(c.name)}</a></li>`).join('')}</ul>
  <h2>Frequently asked questions</h2>
  <div class="faq">${hubFaq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
  <p>Still deciding? Read <a href="${up}guides/choose-icon-library/">how to choose an open source icon library</a>.</p>
  <p class="byline">All names are trademarks of their owners. Icon Monks is not affiliated with these libraries and uses none of their artwork.</p>`,
  }));

  const notFound = page({
    path: '404.html', depth: 0,
    title: 'Page not found | Icon Monks',
    description: 'This page does not exist. Search the Icon Monks icon browser or pick a platform to get started.',
    h1: 'Page not found',
    lede: `That page doesn't exist, or it moved. All ${count} icons are still a search away.`,
    crumbs: [['Page not found', '404.html']],
    body: (up) => `
  <div class="cards">
    <a class="card" href="${up}"><h3>Search icons</h3><p>Find any icon by name or tag in the icon browser.</p></a>
    <a class="card" href="${up}getting-started/"><h3>Get started</h3><p>Install Icon Monks for your platform.</p></a>
    <a class="card" href="${up}categories/"><h3>Browse categories</h3><p>Explore ${cats.length} categories of icons.</p></a>
  </div>`,
  });
  writeFileSync(new URL('404.html', root), notFound
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<base href="${SITE}">`)
    .replace(/<link rel="canonical"[^>]*>\n/, '')
    .replace(/<link rel="alternate" type="text\/markdown"[^>]*>\n/, '')
    .replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"'));

  writeFileSync(new URL('site.css', root), CSS + HEADER_CSS);
  mkdirSync(new URL('build/', root), { recursive: true });
  writeFileSync(new URL('build/og.json', root), JSON.stringify(cards));
  return { urls, slug, PLATFORMS, GUIDES, topics, lastmod, FEATURED_TOPICS };
}

const faq = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: unesc(a.replace(/<[^>]+>/g, '')) } })) });

// Topic pages need this many icons. TOPIC_SKIP holds tags that describe a state, direction or shape modifier
// rather than a theme someone would search for ("off icons", "left icons").
const TOPIC_MIN = 12;
const TOPIC_SKIP = new Set(['brand', 'logo', 'disabled', 'off', 'hidden', 'remove', 'circle', 'square', 'add', 'left', 'right', 'up', 'down',
  'new', 'subtract', 'slash', 'plus', 'minus', 'x', 'dashed', 'line', 'top', 'bottom', 'horizontal', 'vertical', 'center', 'diagonal', 'corner',
  'turn', 'back', 'return', 'hold', 'paused', 'done', 'approved', 'unknown', 'instant', 'initial', 'digit', 'character', 'symbol', 'increase',
  'decrease', 'fast', 'boolean', 'border', 'path', 'curve', 'order', 'view', 'visible', 'direction', 'alphabet', 'letter', 'number', 'shape',
  'shapes', 'box', 'text', 'page', 'pinned', 'starred', 'open', 'close', 'closed', 'on', 'start', 'end', 'stop', 'main', 'simple', 'one', 'two',
  'three', 'four', 'small', 'large', 'big', 'outline', 'fill', 'filled', 'icon', 'icons', 'and', 'the', 'for', 'with', 'object', 'thing', 'item',
  'single', 'double', 'multiple', 'half', 'full', 'empty', 'alt', 'other', 'misc', 'general', 'default', 'basic', 'variant', 'arrange', 'transform',
  'split', 'expand', 'collapse', 'format', 'frame', 'board', 'nodes', 'space', 'media',
  'controls', 'liquid', 'seal', 'find', 'view', 'hour',
  // Too vague or a near-copy of a bigger topic.
  'arc', 'cell', 'elbow', 'dots', 'hot', 'smart', 'sweet', 'access', 'block arrow', 'map trifold', 'placeholder', 'select', 'stroke', 'trim',
  'light', 'connector', 'variable', 'bar', 'sign', 'private', 'write', 'note', 'picture', 'cards', 'care', 'fork', 'ring']);

// Words too common to say two icons are alike.
const STOP = new Set(['and', 'the', 'for', 'with', 'icon', 'icons', 'line', 'simple', 'circle', 'square', 'slash', 'fill', 'outline', 'main', 'new', 'one', 'two', 'three']);

// Icon page enrichment: other names people search with, concrete use cases and Unicode equivalents, so each of the
// ~6,000 icon pages says something its neighbours do not. Keyed by name part (or full name for UNICODE).
const WORD_SYNONYMS = {
  sparkle: ['AI', 'magic', 'generate', 'smart'], 'ai': ['artificial intelligence', 'machine learning'], agent: ['AI agent', 'agentic AI', 'autonomous assistant'],
  robot: ['bot', 'automation', 'android'], chatbot: ['AI assistant', 'bot', 'virtual assistant'], brain: ['mind', 'intelligence', 'thinking'],
  envelope: ['mail', 'email', 'letter', 'message'], trash: ['bin', 'delete', 'garbage', 'remove'], 'magnifying-glass': ['search', 'find', 'zoom', 'lookup'],
  house: ['home', 'homepage', 'dashboard'], gear: ['settings', 'cog', 'preferences', 'options'], user: ['person', 'profile', 'account', 'avatar'],
  bell: ['notification', 'alert', 'reminder'], heart: ['like', 'favorite', 'love'], star: ['favorite', 'rating', 'bookmark'], x: ['close', 'cancel', 'dismiss'],
  check: ['tick', 'done', 'confirm', 'success'], plus: ['add', 'new', 'create'], minus: ['subtract', 'remove', 'collapse'], pencil: ['edit', 'write', 'compose'],
  lock: ['secure', 'private', 'locked'], key: ['password', 'access', 'credential'], download: ['save', 'export'], upload: ['import', 'send'],
  chat: ['message', 'conversation', 'comment', 'speech bubble'], phone: ['call', 'telephone', 'contact'], calendar: ['date', 'schedule', 'event'],
  clock: ['time', 'history', 'recent'], camera: ['photo', 'capture', 'picture'], image: ['photo', 'picture', 'gallery'], cursor: ['pointer', 'mouse'],
  warning: ['caution', 'alert', 'error'], info: ['information', 'help', 'details'], question: ['help', 'faq', 'support'], eye: ['view', 'show', 'visible', 'preview'],
  folder: ['directory', 'files'], file: ['document', 'page'], 'shopping-cart': ['cart', 'basket', 'checkout'], wallet: ['payment', 'money', 'balance'],
  globe: ['world', 'web', 'language', 'internet'], link: ['url', 'hyperlink', 'chain'], share: ['send', 'forward', 'export'], 'arrow-right': ['next', 'forward', 'continue'],
  gizmo: ['3D transform', 'axis', 'move tool'], squircle: ['superellipse', 'rounded square', 'app icon shape'], circle: ['circled', 'round'], square: ['boxed', 'squared'],
};
const SPARKLE_USES = {
  envelope: ['an AI email writer or “help me write” button', 'AI inbox summaries and smart replies', 'a magic compose action in a mail client'],
  'magnifying-glass': ['AI search and semantic search boxes', 'an “ask AI” entry point in a search bar'], chat: ['an AI chat assistant or copilot button', 'AI-suggested replies'],
  image: ['AI image generation', 'an “enhance photo” or upscale action'], text: ['AI writing and rewrite tools', 'summarize and improve-text actions'],
  pencil: ['AI writing assistants', 'a “rewrite with AI” action'], code: ['AI code completion and copilots', 'explain or generate code actions'],
  file: ['AI document summaries', 'chat with a PDF or file'], microphone: ['AI voice input and transcription', 'voice cloning tools'], user: ['AI avatars and personas'],
};
const BRAND_USES = [
  [['ai', 'assistant'], 'model and provider pickers in AI apps, “powered by” badges and AI integration lists'],
  [['payment', 'payments', 'fintech', 'bank', 'finance'], 'checkout payment-method rows, invoices and billing settings'],
  [['crypto', 'cryptocurrency', 'blockchain'], 'wallet connect screens, token lists and exchange dashboards'],
  [['social media', 'messaging', 'chat', 'community'], 'social links in footers, share menus and “sign in with” buttons'],
  [['programming language', 'framework', 'web framework', 'javascript', 'python', 'database', 'devops', 'ide', 'code', 'coding', 'open source', 'hosting', 'cloud'], 'tech-stack sections, docs, integration lists and developer portfolios'],
  [['streaming', 'video', 'music', 'audio'], 'listen-on and watch-on buttons, media embeds and creator link pages'],
  [['design', 'adobe'], 'tool stacks in portfolios, design system docs and import or export menus'],
  [['productivity', 'office', 'notes', 'collaboration'], 'integration directories, import menus and workspace connectors'],
  [['game', 'gaming'], 'platform badges, game launchers and community links'],
  [['airline', 'travel'], 'booking results, loyalty program lists and travel itineraries'],
  [['car', 'automotive'], 'vehicle pickers, dealer listings and car comparison tables'],
  [['browser', 'operating system', 'ios', 'linux'], 'download pages, system requirements and compatibility tables'],
  [['shopping', 'store'], 'marketplace links, “available on” badges and store locators'],
];
const CATEGORY_USES = {
  Interface: ['toolbar and menu buttons', 'empty states and settings rows'], Arrows: ['navigation and pagination controls', 'sort, expand and move actions'],
  Communication: ['inbox, chat and notification UIs', 'contact buttons'], Commerce: ['carts, product cards and checkout', 'pricing and order pages'],
  Development: ['developer docs and dashboards', 'CI, git and terminal tooling'], Files: ['file pickers, upload areas and document lists'],
  Media: ['player controls and playlists', 'streaming and recording apps'], Editor: ['rich-text toolbars and writing apps'], Design: ['design tool panels and canvas toolbars'],
  Security: ['sign-in, privacy and permission screens'], Health: ['medical, fitness and wellness apps'], Time: ['scheduling, reminders and history views'],
  'Letters & Numbers': ['step indicators, numbered lists and badges', 'avatars, labels and monograms'], Charts: ['analytics dashboards and reports'],
  Maps: ['location pins, directions and travel apps'], People: ['profiles, teams and account menus'], Devices: ['device settings, pairing and hardware lists'],
  Weather: ['forecast widgets and climate apps'], Food: ['menus, recipes and delivery apps'], Transport: ['transit, delivery and logistics apps'],
  Home: ['smart home controls and real estate listings'], Business: ['finance, HR and admin dashboards'], Education: ['courses, quizzes and learning apps'],
  Symbols: ['status marks, legends and signage'], Emoji: ['reactions, feedback and ratings'], Sports: ['fitness tracking, scores and sports apps'],
  Science: ['lab, research and education tools'], Nature: ['outdoor, garden and eco-friendly features'], Animals: ['pet apps and playful illustrations'], Objects: ['illustrations and feature highlights'],
};
// Unicode characters that mean the same thing, for people who search for a symbol to copy rather than an image.
const UNICODE = {
  'arrow-up': '↑', 'arrow-down': '↓', 'arrow-left': '←', 'arrow-right': '→', check: '✓', 'check-circle': '✅', x: '✕', 'x-circle': '⊗', star: '★', heart: '♥',
  plus: '+', minus: '−', divide: '÷', equals: '=', infinity: '∞', percent: '%', asterisk: '*', hash: '#', at: '@', ampersand: '&', paragraph: '¶',
  copyright: '©', registered: '®', trademark: '™', warning: '⚠', info: 'ℹ', question: '?', envelope: '✉', phone: '☎', scissors: '✂', pencil: '✏', gear: '⚙',
  lock: '🔒', key: '🔑', hourglass: '⌛', watch: '⌚', clock: '🕒', airplane: '✈', anchor: '⚓', flag: '⚑', house: '⌂', 'magnifying-glass': '🔍', 'music-note': '♪',
  sun: '☀', moon: '☾', cloud: '☁', umbrella: '☂', snowflake: '❄', lightning: '⚡', recycle: '♻', peace: '☮', 'yin-yang': '☯',
  'currency-dollar': '$', 'currency-euro': '€', 'currency-pound': '£', 'currency-yen': '¥', 'currency-yuan': '¥', 'currency-rupee': '₹', 'currency-won': '₩',
  'currency-ruble': '₽', 'currency-lira': '₺', 'currency-bitcoin': '₿', 'currency-naira': '₦', 'currency-peso': '₱', 'currency-shekel': '₪', 'currency-taka': '৳',
  'currency-baht': '฿', 'currency-cent': '¢', 'currency-dong': '₫', 'currency-hryvnia': '₴', 'currency-tenge': '₸', 'currency-tugrik': '₮', 'currency-kip': '₭',
  'currency-lari': '₾', 'currency-manat': '₼', 'currency-guarani': '₲', 'currency-florin': 'ƒ', 'currency-franc': '₣', 'currency-dram': '֏', 'currency-afghani': '؋',
};
for (let d = 0; d <= 9; d++) UNICODE[`number-${d}-circle`] = d ? String.fromCodePoint(0x2460 + d - 1) : '⓪';
for (let c = 0; c < 26; c++) UNICODE[`letter-${String.fromCharCode(97 + c)}-circle`] = String.fromCodePoint(0x24b6 + c);
const unicodeOf = (n) => UNICODE[n] ? { ch: UNICODE[n], cp: [...UNICODE[n]].map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' '), ent: [...UNICODE[n]].map((c) => `&#x${c.codePointAt(0).toString(16).toUpperCase()};`).join('') } : null;

const POPULAR = ['house', 'magnifying-glass', 'gear', 'user', 'bell', 'heart', 'star', 'envelope', 'shopping-cart', 'calendar', 'trash', 'plus', 'x', 'check', 'arrow-right', 'download', 'lock', 'camera'];

const CATEGORY_BLURBS = {
  Brands: 'sign-in buttons, footers, share menus and integrations',
  Interface: 'buttons, menus, toolbars and app navigation', Design: 'design tools, editors and creative apps', Devices: 'hardware, gadgets and connected devices',
  Arrows: 'navigation, direction, sorting and movement', Media: 'audio, video, playback and streaming controls', Editor: 'text editing, formatting and writing tools',
  Files: 'documents, folders, file types and storage', Commerce: 'shops, carts, payments and checkout flows', Maps: 'locations, navigation and travel apps',
  Objects: 'everyday objects and illustrations', Communication: 'chat, email, calls and notifications', Home: 'household, furniture and smart home apps',
  Development: 'code, terminals, version control and developer tools', People: 'users, avatars, teams and accessibility', Food: 'restaurants, recipes and delivery apps',
  'Letters & Numbers': 'labels, badges, counters and alphabets', Transport: 'vehicles, transit and logistics', Sports: 'fitness, games and sports apps',
  Health: 'medical, wellness and healthcare apps', Science: 'labs, education and research tools', Security: 'locks, privacy, authentication and safety',
  Symbols: 'common signs, shapes and status marks', Time: 'clocks, calendars, timers and scheduling', Nature: 'plants, landscapes and the outdoors',
  Weather: 'forecasts, conditions and climate apps', Business: 'finance, offices and productivity', Emoji: 'reactions, feedback and expressive UI',
  Charts: 'dashboards, analytics and data visualization', Education: 'learning platforms, schools and courses', Animals: 'pets, wildlife and playful interfaces',
};
const CAT_TITLE = {
  time: 'Time Icons: 107 Free Clock & Calendar SVG & PNG | Icon Monks',
  sports: 'Sports Icons: 135 Free Fitness & Game SVG & PNG | Icon Monks',
};
const CAT_DESC = {
  time: '107 free time icons in five weights: clocks, calendars, alarms, timers, stopwatches and hourglasses. Download SVG or PNG, or use them in React.',
  sports: '135 free sports icons in five weights: balls, courts, gym and fitness gear, water and winter sports, and games. Download SVG or PNG, or use them in React.',
};
const CAT_LEDE = {
  time: 'Icon Monks has 107 free time icons: clock faces, clock variants for history, countdown and duration, alarms, timers, stopwatches, hourglasses, calendars, and timeline events. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed.',
  sports: 'Icon Monks has 135 free sports icons: balls, courts and fields, gym and fitness equipment, athletes, water and winter sports, archery and martial arts, plus chess, dice and card games. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed.',
};
const CAT_FAQ = {
  time: [
    ['What does a time icon look like?', 'A time icon is usually a clock face. Other common time symbols are a calendar, an alarm clock, a timer, a stopwatch and an hourglass. This category includes all of them, plus clock and calendar variants for history, countdown, reminders and events.'],
    ['Where is the plain clock icon?', 'The plain clock icon is in the interface category, and the plain calendar icon is in the files category. This page links to both. The clock icons topic lists 70 clock icons, and the calendar icons topic lists 43 calendar icons.'],
    ['Which icon should I use for history or recent items?', 'Use clock-counter-clockwise, a clock with an arrow that runs backward. Use clock-clockwise for moving forward in time, and clock-dashed for a history toggle.'],
    ['Are these time icons free?', 'Yes. All 107 time icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.'],
    ['Can I download the time icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['Is there a timer, stopwatch or hourglass icon?', 'Yes. The category includes timer and timer-slash, stopwatch and stopwatch-slash, and six hourglass icons that show different sand levels or a disabled hourglass.'],
    ['How do I use these time icons in React, Flutter or iOS?', 'Install the package for your platform and import an icon by name, for example Alarm in React or IconMonks.alarm in Flutter. Each icon page has copy-ready code for React, Vue, web components, the icon font, Flutter, SwiftUI and Jetpack Compose.'],
  ],
  sports: [
    ['What does a sports icon look like?', 'A sports icon usually shows a ball, such as a basketball, soccer ball or tennis ball. Other common sports symbols are a dumbbell, a running person, a trophy or medal, and a whistle. This category includes all of them, plus equipment for water sports, winter sports, martial arts, and chess, dice and card games.'],
    ['Which sports are included?', 'The category covers basketball, soccer, American football, rugby, baseball, cricket, tennis, badminton, golf, hockey, volleyball, bowling, swimming, skiing, snowboarding, cycling, hiking, boxing and martial arts, plus fitness equipment and games such as chess and dice.'],
    ['Are there fitness and gym icons?', 'Yes. The fitness group includes barbell, dumbbell, weight, treadmill, exercise-bike, jump-rope and yoga, plus person-running and person-stretching. See the fitness icons and gym icons topics for the nearby sets.'],
    ['Where is the trophy icon?', 'The plain trophy icon and the plain medal icon are in the business category. This page includes medal-first for first place, trophy-slash for a disabled trophy, and podium for rankings.'],
    ['Are these sports icons free?', 'Yes. All 135 sports icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.'],
    ['Can I download the sports icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['How do I use these sports icons in React, Flutter or iOS?', 'Install the package for your platform and import an icon by name, for example Basketball in React or IconMonks.basketball in Flutter. Each icon page has copy-ready code for React, Vue, web components, the icon font, Flutter, SwiftUI and Jetpack Compose.'],
  ],
};

// Hand-written openings for icon pages that Search Console shows on page one or two without clicks: a sentence or
// two on what the icon is for, in the words people search with, ahead of the generated description.
const ICON_NOTES = {
  'ai-agent': 'The AI agent icon shows a robot head with two eyes, a slot mouth, a short antenna and a four-point sparkle. Use it for AI agents, agentic workflows, autonomous assistants and agent settings in apps, dashboards and docs.',
  flowchart: 'The flowchart icon shows connected boxes in a process diagram. Use it for workflow builders, automation and process-mapping features, diagram tools and any screen that needs a flow chart symbol next to charts, tables and reports.',
  'copy-slash': 'The copy slash icon is the copy icon with a slash through it, for copying that is turned off: a protected document, a read-only field or a block on duplicating an item. Pair it with the copy icon so the enabled and disabled states match.',
  passkey: 'The passkey icon stands for passwordless sign-in with a passkey, the FIDO and WebAuthn credential kept on a device or in a password manager. Use it on sign-in buttons, security settings and account recovery screens next to the fingerprint, key and lock icons.',
  'text-to-speech': 'The text to speech icon marks a feature that reads text aloud: TTS buttons in readers and chat apps, accessibility settings, and voice output in AI assistants. Pair it with the speaker and microphone icons for a complete voice toolbar.',
  'app-switcher': 'The app switcher icon shows the multitasking view that lists open apps. Use it for task switching, recent apps, window management and dock settings, and for the Android overview button in guides and screenshots.',
  database: 'The database icon is the stacked-cylinders symbol for a data store. Use it for databases, storage settings, data sources and infrastructure dashboards, and pair it with the server, cloud and hard drive icons.',
  gizmo: 'The gizmo icon shows the three-axis transform handle used in 3D editors and game engines. Use it for move, rotate and scale tools, 3D viewports and modelling or animation apps.',
  'reduce-motion': 'The reduce motion icon marks the accessibility setting that limits animation. Use it in settings screens, accessibility menus and motion preferences next to the contrast, text size and screen reader icons.',
  'git-cherry-pick': 'The git cherry pick icon shows the command that copies a single commit onto another branch. Use it in version control tools, commit menus and code review interfaces next to the merge, rebase and branch icons.',
  'data-saver': 'The data saver icon marks the setting that limits background data on mobile networks. Use it in network settings, browser preferences and status indicators next to the wifi and cellular icons.',
  'clock-code': 'The clock code icon pairs a clock with a code symbol, for scheduled jobs, cron tasks and build times. Use it in developer dashboards, automation settings and CI tools.',
  glass: 'The glass icon is a plain drinking glass or tumbler. Use it for water, drinks and hydration features, restaurant and delivery menus, and kitchen or home apps, and pair it with the cup, bottle and fork and knife icons.',
  'mcp-logo': 'The MCP logo icon represents the Model Context Protocol, the open standard that connects AI assistants to tools and data. Use it to label MCP servers, integrations and connectors in AI products and developer docs.',
  'heygen-logo': 'The HeyGen logo icon stands for HeyGen, the AI video and avatar platform. Use it in integration lists, export menus and tool pickers next to other AI and video brand marks.',
  'excalidraw-logo': 'The Excalidraw logo icon stands for Excalidraw, the hand-drawn style whiteboard. Use it in integration lists, embed menus and tool pickers next to other design and collaboration brands.',
  'microsoft-loop-logo': 'The Microsoft Loop logo icon stands for Microsoft Loop, the collaborative workspace in Microsoft 365. Use it in app launchers, integration lists and share menus next to the other Microsoft product marks.',
  'google-colab-logo': 'The Google Colab logo icon stands for Google Colaboratory, the hosted notebook environment. Use it in notebook launchers, integration lists and data science tool pickers.',
  'playwright-logo': 'The Playwright logo icon stands for Playwright, the browser testing framework. Use it in CI dashboards, test reports and developer tool pickers next to other testing and framework marks.',
  'android-studio-logo': 'The Android Studio logo icon stands for the Android Studio IDE. Use it in download pages, setup guides and tool pickers next to the Android, Kotlin and Gradle marks.',
  'google-ads-logo': 'The Google Ads logo icon stands for Google Ads, the advertising platform. Use it in marketing dashboards, integration lists and campaign settings next to the analytics and search marks.',
  'procreate-logo': 'The Procreate logo icon stands for Procreate, the iPad illustration app. Use it in tool pickers, export menus and design tool lists next to the other creative app marks.',
  'claude-logo': 'The Claude logo icon stands for Claude, the AI assistant made by Anthropic. Use it in model pickers, integration lists and AI feature labels next to the other AI brand marks.',
  'amplitude-logo': 'The Amplitude logo icon stands for Amplitude, the product analytics platform. Use it in analytics dashboards, integration lists and data source pickers.',
  'mollie-logo': 'The Mollie logo icon stands for Mollie, the European payment provider. Use it in checkout flows, payment method lists and billing settings next to the other payment marks.',
  'hopper-logo': 'The Hopper logo icon stands for Hopper, the flight and hotel booking app. Use it in travel apps, deal comparisons and integration lists.',
  'metabase-logo': 'The Metabase logo icon stands for Metabase, the open source business intelligence tool. Use it in dashboard embeds, integration lists and analytics tool pickers.',
  'arc-browser-logo': 'The Arc browser logo icon stands for Arc, the browser by The Browser Company. Use it in browser pickers, compatibility tables and download pages next to the other browser marks.',
  'bitwarden-logo': 'The Bitwarden logo icon stands for Bitwarden, the open source password manager. Use it in security settings, integration lists and sign-in helpers next to the passkey and lock icons.',
  'google-assistant-logo': 'The Google Assistant logo icon stands for Google Assistant, the voice assistant on Android and smart speakers. Use it in voice features, smart home apps and integration lists.',
  'apple-books-logo': 'The Apple Books logo icon stands for Apple Books, the reading app on iPhone, iPad and Mac. Use it in reading apps, store links and share menus.',
  'microsoft-to-do-logo': 'The Microsoft To Do logo icon stands for Microsoft To Do, the task app in Microsoft 365. Use it in task integrations, app launchers and productivity tool pickers.',
  'final-cut-logo': 'The Final Cut logo icon stands for Final Cut, the video editing app from Apple. Use it in export menus, creator tool lists and film workflows next to other editing and media marks.',
  'khan-academy-logo': 'The Khan Academy logo icon stands for Khan Academy, the online learning platform. Use it in education apps, course lists and classroom tools next to other learning marks.',
  'adobe-photoshop-logo': 'The Adobe Photoshop logo icon stands for Adobe Photoshop, the image editing app. Use it in design tool stacks, export menus and creative app lists next to the other Adobe marks.',
  'quickbooks-logo': 'The QuickBooks logo icon stands for QuickBooks, the accounting software from Intuit. Use it in billing settings, finance dashboards and integration lists next to other accounting marks.',
  'visual-studio-code-logo': 'The Visual Studio Code logo icon stands for Visual Studio Code, the code editor from Microsoft. Use it in developer docs, extension lists and tool pickers next to other editor marks.',
  'chatgpt-logo': 'The ChatGPT logo icon stands for ChatGPT, the AI assistant from OpenAI. Use it in model pickers, integration lists and AI feature labels next to the other AI brand marks.',
  'bitbucket-logo': 'The Bitbucket logo icon stands for Bitbucket, the Git repository hosting service from Atlassian. Use it in CI dashboards, repo pickers and developer integration lists next to other source control marks.',
  'azure-devops-logo': 'The Azure DevOps logo icon stands for Azure DevOps, the Microsoft service for planning, code repositories, pipelines and testing. Use it in CI dashboards, developer tool lists and integration pages next to other DevOps and Microsoft marks.',
  'microsoft-visio-logo': 'The Microsoft Visio logo icon stands for Microsoft Visio, the diagramming app in Microsoft 365. Use it in diagram tool lists, export menus and integration pages next to other Microsoft product marks.',
};
const ICON_LEDE = {
  'ai-agent': 'The AI agent icon is a free robot head with a sparkle from Icon Monks, used for AI agents, agentic AI and autonomous assistants. It comes in five weights: light, regular, bold, fill and duotone. Download it as SVG or PNG with a transparent background, or use it in React, Vue, Flutter, SwiftUI and Jetpack Compose. It is MIT licensed.',
  flowchart: 'The flowchart icon is a free flow chart symbol from Icon Monks, drawn as connected boxes in a process diagram. It comes in five weights: light, regular, bold, fill and duotone, plus a flowchart-slash variant. Download it as SVG or PNG, or use it in React, Vue, Flutter, SwiftUI and Jetpack Compose. It is MIT licensed.',
};
const ICON_FAQ = {
  'ai-agent': [
    ['What is an AI agent icon used for?', 'It marks an AI agent, an agentic AI feature or an autonomous assistant. Use it in agent builders, chat assistants, automation dashboards, agent settings and docs that explain what an agent does.'],
    ['Can I download the AI agent icon as a transparent PNG?', 'Yes. Download the SVG, which has a transparent background, or open the icon in the icon browser to export a PNG, WebP or PDF and choose the background there.'],
    ['Are there other AI agent icons?', 'Yes. Related icons include robot, robot-face, chatbot, chat-sparkle, sparkle and badge-ai. The AI icons page groups them with brains, chips and AI product logos.'],
  ],
  flowchart: [
    ['What is a flowchart icon used for?', 'It stands for a flow chart, process or workflow. Use it in workflow builders, automation tools, diagram tools and process documentation.'],
    ['Are there other diagram icons?', 'Yes. Related icons include mind-map, graph, tree-structure, binary-tree, pipeline and flow-arrow.'],
  ],
};
const ICON_AFTER = {
  trash: (up) => `<h2>Trash and delete icons that pair with it</h2>
  <p>These trash can variants sit next to the trash icon in lists, toolbars and file managers. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/trash-x/">trash-x</a></li><li><a href="${up}icon/trash-slash/">trash-slash</a></li><li><a href="${up}icon/trash-clock/">trash-clock</a></li><li><a href="${up}icon/trash-arrow-up/">trash-arrow-up</a></li><li><a href="${up}icon/trash-arrows/">trash-arrows</a></li><li><a href="${up}icon/chat-trash/">chat-trash</a></li></ul>
  <p>See all <a href="${up}topics/delete-icons/">delete icons</a> for trash cans, erasers, backspace keys and remove marks.</p>`,
  'ai-agent': (up) => `<h2>AI agent and bot icons that pair with it</h2>
  <p>These icons sit next to the AI agent icon in agent builders, chat assistants and automation screens. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/robot/">robot</a></li><li><a href="${up}icon/robot-face/">robot-face</a></li><li><a href="${up}icon/chatbot/">chatbot</a></li><li><a href="${up}icon/chat-sparkle/">chat-sparkle</a></li><li><a href="${up}icon/sparkle/">sparkle</a></li><li><a href="${up}icon/badge-ai/">badge-ai</a></li><li><a href="${up}icon/ai-gateway/">ai-gateway</a></li><li><a href="${up}icon/brain-sparkle/">brain-sparkle</a></li><li><a href="${up}icon/user-headset/">user-headset</a></li></ul>
  <p>See all <a href="${up}topics/ai-icons/">AI icons</a> for agents, chat assistants, sparkles, brains, chips and AI product logos. Related sets include <a href="${up}topics/sparkle-icons/">sparkle icons</a> and <a href="${up}topics/chat-icons/">chat icons</a>.</p>`,
  flowchart: (up) => `<h2>Flow chart and diagram icons that pair with it</h2>
  <p>These diagram icons sit next to the flowchart icon in workflow builders, diagram tools and process documentation. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/flowchart-slash/">flowchart-slash</a></li><li><a href="${up}icon/flow-arrow/">flow-arrow</a></li><li><a href="${up}icon/line-elbow/">line-elbow</a></li><li><a href="${up}icon/mind-map/">mind-map</a></li><li><a href="${up}icon/graph/">graph</a></li><li><a href="${up}icon/pipeline/">pipeline</a></li><li><a href="${up}icon/tree-structure/">tree-structure</a></li><li><a href="${up}icon/binary-tree/">binary-tree</a></li></ul>
  <p>Related topics include <a href="${up}topics/graph-icons/">graph icons</a>, <a href="${up}topics/tree-icons/">tree icons</a>, <a href="${up}topics/git-icons/">git icons</a>, <a href="${up}topics/network-icons/">network icons</a> and <a href="${up}topics/database-icons/">database icons</a>.</p>`,
};
const appendAfter = (map, key, extra) => {
  const prev = map[key];
  map[key] = prev ? (...args) => `${prev(...args)}\n  ${extra(...args)}` : extra;
};
appendAfter(ICON_AFTER, 'clock', (up) => `<h2>Clock and time icons that pair with it</h2>
  <p>These icons sit next to the clock icon for history, alarms, timers and schedules. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/clock-counter-clockwise/">clock-counter-clockwise</a></li><li><a href="${up}icon/alarm/">alarm</a></li><li><a href="${up}icon/timer/">timer</a></li><li><a href="${up}icon/stopwatch/">stopwatch</a></li><li><a href="${up}icon/hourglass/">hourglass</a></li><li><a href="${up}icon/calendar-clock/">calendar-clock</a></li></ul>
  <p>See all <a href="${up}categories/time/">time icons</a> for clocks, calendars, alarms, timers and hourglasses, or browse <a href="${up}topics/clock-icons/">clock icons</a>.</p>`);
appendAfter(ICON_AFTER, 'calendar', (up) => `<h2>Calendar and time icons that pair with it</h2>
  <p>These icons sit next to the calendar icon for events, bookings, schedules and reminders. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/calendar-plus/">calendar-plus</a></li><li><a href="${up}icon/calendar-check/">calendar-check</a></li><li><a href="${up}icon/calendar-dots/">calendar-dots</a></li><li><a href="${up}icon/calendar-clock/">calendar-clock</a></li><li><a href="${up}icon/calendar-x/">calendar-x</a></li><li><a href="${up}icon/alarm/">alarm</a></li></ul>
  <p>See all <a href="${up}categories/time/">time icons</a> for clocks, calendars, alarms, timers and hourglasses, or browse <a href="${up}topics/calendar-icons/">calendar icons</a>.</p>`);
appendAfter(ICON_AFTER, 'basketball', (up) => `<h2>Sports icons that pair with it</h2>
  <p>These icons sit next to the basketball icon for courts, other ball sports and match scores. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/basketball-hoop/">basketball-hoop</a></li><li><a href="${up}icon/court-basketball/">court-basketball</a></li><li><a href="${up}icon/soccer-ball/">soccer-ball</a></li><li><a href="${up}icon/volleyball/">volleyball</a></li><li><a href="${up}icon/scoreboard/">scoreboard</a></li></ul>
  <p>See all <a href="${up}categories/sports/">sports icons</a>.</p>`);
appendAfter(ICON_AFTER, 'broadcast', (up) => `<h2>Streaming icons that pair with it</h2>
  <p>These icons sit next to the broadcast icon for podcasts, live streams, video, music and casting. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/podcast/">podcast</a></li><li><a href="${up}icon/twitch-logo/">twitch-logo</a></li><li><a href="${up}icon/youtube-logo/">youtube-logo</a></li><li><a href="${up}icon/spotify-logo/">spotify-logo</a></li><li><a href="${up}icon/chromecast-logo/">chromecast-logo</a></li></ul>
  <p>See all <a href="${up}topics/streaming-icons/">streaming icons</a>.</p>`);
appendAfter(ICON_AFTER, 'file-pdf', (up) => `<h2>File type icons that pair with it</h2>
  <p>These icons sit next to the PDF file icon in file lists, upload screens and download links. Use the same weight for all of them so the set reads as one drawing.</p>
  <ul class="cats"><li><a href="${up}icon/file-doc/">file-doc</a></li><li><a href="${up}icon/file-xls/">file-xls</a></li><li><a href="${up}icon/file-ppt/">file-ppt</a></li><li><a href="${up}icon/file-zip/">file-zip</a></li><li><a href="${up}icon/file-txt/">file-txt</a></li></ul>
  <p>See all <a href="${up}topics/file-type-icons/">file type icons</a>.</p>`);
// Hand-written openings for the topic pages with the most search impressions, keyed by slug.
const TOPIC_NOTES = {
  'database-icons': 'Database icons cover the data layer of a product: databases, tables, storage, backups, queries and sync. Use them in admin panels, infrastructure dashboards, data source pickers and settings screens, and pair them with the server, cloud and file icons so the whole stack reads as one set.',
  'hand-icons': 'Hand icons show gestures and pointers: tap, swipe, grab, point, wave and hold. Use them in onboarding tours, tutorial overlays, cursor states and accessibility settings, where a hand explains an interaction faster than a sentence.',
  'glass-icons': 'Glass icons can mean two things. Glassware icons show drinking glasses, wine glasses and cocktail glasses for menus and drink apps. Glassmorphism icons are icons placed on a frosted, translucent tile.',
  'delete-icons': 'Delete icons cover removing, clearing and discarding: trash cans, crosses, erasers and slashed variants of common objects. Use the trash can for items that can be restored and a cross or slash for immediate removal, and keep one choice consistent across a product.',
  'animation-icons': 'Animation icons cover motion, keyframes, easing, playback and transitions. Use them in video and motion design tools, prototyping apps, animation settings and the reduce motion option in accessibility menus.',
  'office-icons': 'Office icons cover desks, documents, printers, meetings and the everyday objects of office work. Use them in productivity apps, HR and admin tools, booking systems and workplace dashboards.',
  'gear-icons': 'Gear icons are the standard symbol for settings and configuration, with variants for user, security, notification and system settings. Use a single gear for the main settings entry and the variants for sections inside it.',
  'bank-icons': 'Bank icons cover banks, accounts, transfers, cards and vaults. Use them in fintech apps, payment flows, budgeting tools and account settings next to the wallet and coin icons.',
  'browser-icons': 'Browser icons cover windows, tabs, address bars, bookmarks and the logos of popular browsers. Use them in compatibility tables, download pages, developer tools and in-app browser controls.',
  'cloud-icons': 'Cloud icons cover storage, sync, upload, download and cloud services, plus the weather clouds. Use them for backups, hosting and infrastructure dashboards, file sync status and connectivity indicators.',
  'eye-icons': 'Eye icons cover visibility, watching and privacy: show and hide a password, view counts, watchers, and the slashed variant for hidden content. Pair the eye and eye slash icons so the toggle reads clearly in both states.',
  'star-icons': 'Star icons cover favorites, ratings, bookmarks and highlights. Use the outline for an unselected state and the fill weight for the selected state, so a rating or favorite toggle works without a color change.',
  'clock-icons': 'Clock icons cover time, schedules, history, timers and deadlines. Use them for timestamps, recent items, reminders and duration pickers, and pair them with the calendar and hourglass icons.',
  'focus-icons': 'Focus icons cover concentration modes, do not disturb, camera focus and target states. Use them in notification settings, camera controls and productivity timers.',
  'keyboard-icons': 'Keyboard icons cover keyboards, keys and shortcuts. Use them in settings, shortcut hints, input method switches and gaming or accessibility controls.',
  'ai-icons': 'AI icons cover artificial intelligence features: AI agents, sparkles for generated content, brains, chips, chat assistants, an AI gateway and model marks. Use the sparkle for any AI-generated action, the agent icon for autonomous or agentic features, and keep one AI symbol consistent across a product.',
  'accessibility-icons': 'Accessibility icons cover the universal access figure, wheelchairs, hearing, vision, captions and reduce motion. Use the accessibility figure for the accessibility menu or settings entry, and give every icon-only button an aria-label so screen readers announce what it does.',
  'wallet-icons': 'Wallet icons cover wallets, cards, cash and crypto balances. Use them in payment flows, account overviews and fintech dashboards next to the bank, coin and credit card icons.',
};
// Hand-picked topic pages: icons listed by name, with their own title and description.
const CURATED = [
  { tag: 'number circle', name: 'Circled Number', slug: 'circled-number-icons',
    names: [...Array(10).keys()].map((k) => `number-${k}-circle`).concat([...Array(10).keys()].map((k) => `number-${k}-square`)),
    title: (n) => `Numbers in a Circle: ① ② ③ Symbols & ${n} Free SVG Icons | Icon Monks`,
    description: () => 'Copy circled number symbols ① to ⑳ and ⓪, or download 0 to 9 in a circle as free SVG and PNG icons in five weights. Includes Unicode codes, HTML entities and React code.' },
  { tag: 'adobe', name: 'Adobe Logo', slug: 'adobe-logo-icons',
    names: ['adobe-logo', 'adobe-creative-cloud-logo', 'adobe-photoshop-logo', 'adobe-illustrator-logo', 'adobe-indesign-logo', 'adobe-after-effects-logo', 'adobe-premiere-pro-logo', 'adobe-lightroom-logo', 'adobe-xd-logo', 'adobe-acrobat-logo'],
    title: (n) => `Adobe Logos SVG: ${n} Free Photoshop, Illustrator & Acrobat Icons | Icon Monks`,
    description: (n) => `${n} free Adobe logo icons: Photoshop, Illustrator, Acrobat, InDesign, After Effects, Premiere Pro, Lightroom, XD and Creative Cloud. SVG and PNG in five weights.` },
];
const CIRCLED = ['⓪', ...'①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'];
const NEG = ['⓿', ...'❶❷❸❹❺❻❼❽❾❿'];
const cp = (ch) => ch.codePointAt(0).toString(16).toUpperCase();
// Extra sections under a topic page's icon grid, keyed by slug.
const TOPIC_EXTRA = {
  'circled-number-icons': `<h2>Copy circled number symbols</h2>
  <p>Click to select a symbol, then copy it. These are Unicode characters, so they work in documents, spreadsheets and chat without an image.</p>
  <table><tr><th>Number</th><th>Circled</th><th>Filled</th><th>Unicode</th><th>HTML</th></tr>${CIRCLED.map((c, k) => `<tr><td>${k}</td><td style="font-size:1.5em;user-select:all">${c}</td><td style="font-size:1.5em;user-select:all">${NEG[k] || ''}</td><td><code>U+${cp(c)}</code></td><td><code>&amp;#x${cp(c)};</code></td></tr>`).join('')}</table>
  <p>For buttons, step indicators and lists in an app, use the SVG icons above instead: they scale cleanly, take any color and come in five weights, from light to fill.</p>`,
  'glass-icons': (n, members, up) => {
    const tile = (name, weight, label) => `<figure class="glass-tile"><span class="glass-icon"><img src="${up}${svgFile(name, weight)}" width="32" height="32" alt=""></span><figcaption>${esc(label)}</figcaption></figure>`;
    return `<h2>Make a glassmorphism icon with CSS</h2>
  <p>Put any icon on a translucent, blurred tile. The fill and duotone weights read best on glass. This page lists ${n} glass icons, and the same recipe works for every other Icon Monks icon.</p>
  <h3 class="sub">The CSS recipe</h3>
  <p>The tile uses a semi-transparent white fill, a thin light border and a blurred, saturated backdrop. Add the -webkit- prefix before backdrop-filter so older Safari can paint the frost. Review contrast on your own background before you ship.</p>
  ${code(`.glass-icon {
  display: grid; place-items: center;
  width: 64px; height: 64px; border-radius: 18px;
  background: rgb(255 255 255 / .18);
  border: 1px solid rgb(255 255 255 / .35);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  backdrop-filter: blur(16px) saturate(160%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .5), 0 8px 24px rgb(0 0 0 / .15);
  color: #fff;
}`)}
  <h3 class="sub">Live examples</h3>
  <p>These tiles use the recipe above. The colorful background makes the blur visible. Fill and duotone icons stay readable on the frosted surface.</p>
  <div class="glass-stage" role="img" aria-label="Frosted glassmorphism tiles with fill and duotone glass icons">
    ${tile('glass-water', 'fill', 'glass-water, fill')}
    ${tile('wine', 'fill', 'wine, fill')}
    ${tile('champagne', 'fill', 'champagne, fill')}
    ${tile('magnifying-glass', 'fill', 'magnifying-glass, fill')}
    ${tile('glass-water', 'duotone', 'glass-water, duotone')}
    ${tile('wine', 'duotone', 'wine, duotone')}
  </div>
  <p>The same glass-water tile in light, regular, fill and duotone. Light and regular stay quieter. Fill and duotone hold up on the frost.</p>
  <div class="glass-stage" role="img" aria-label="Glass-water icon on frosted tiles in light, regular, fill and duotone">
    ${tile('glass-water', 'light', 'light')}
    ${tile('glass-water', 'regular', 'regular')}
    ${tile('glass-water', 'fill', 'fill')}
    ${tile('glass-water', 'duotone', 'duotone')}
  </div>
  <h3 class="sub">HTML</h3>
  <p>Keep the icon inside a span with the glass-icon class. An img file draws in its own document, so use inline SVG or a component when the icon needs to follow the tile color.</p>
  ${code(`<span class="glass-icon"><img src="https://www.iconmonks.co/svg/fill/glass-water-fill.svg" width="32" alt=""></span>`)}
  <h3 class="sub">React</h3>
  <p>Import the icon from <a href="${up}react-icons/">@icon-monks/react</a> and place it inside the same tile. The fill weight is set with the weight prop.</p>
  ${code(`import { GlassWater } from '@icon-monks/react';\n\n<span className="glass-icon"><GlassWater size={32} weight="fill" /></span>`)}
  <h3 class="sub">Tailwind CSS</h3>
  <p>A wrapper can match the recipe with Tailwind utilities. Size the React icon with className, leave out the color prop, and set weight to fill, as in the <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons guide</a>. backdrop-blur-lg is 16px. backdrop-saturate-150 is 150%, close to the 160% in the CSS recipe.</p>
  ${code(`<span className="grid size-16 place-items-center rounded-[18px] border border-white/35 bg-white/[.18] text-white shadow-lg backdrop-blur-lg backdrop-saturate-150">\n  <GlassWater className="size-8" weight="fill" />\n</span>`)}
  <h3 class="sub">Which weight to use on glass</h3>
  <p>Use fill or duotone on a frosted tile. Keep light for flat surfaces. Duotone adds a 20% tint behind the outline. Stroke widths and typical sizes for every weight are in the guide to <a href="${up}guides/choose-icon-weight/">choosing an icon weight</a>. Icon Monks weights are light, regular, bold, fill and duotone.</p>
  <p>backdrop-filter works in current Chrome, Edge, Firefox and Safari. Check the icon against the blurred background, because a light frost over a pale photo can hide a white glyph.</p>
  <h2>Where to use glass icons</h2>
  <p>Pick glassware icons when the screen is about a drink or a glass object. Pick a magnifying glass when the screen is about search. Use the frosted tile when the interface itself uses glassmorphism cards.</p>
  <h3 class="sub">Menus, bars and drink delivery</h3>
  <p>Menus and bar sites use wine, champagne, martini, gin-glass, pint-glass and cheers next to dish names and prices. Drink delivery apps can mark a cocktail, a toast or a glass of juice with the same weight as the rest of the cart.</p>
  <h3 class="sub">Hydration and health trackers</h3>
  <p>Water logs use glass, glass-water and glass-half to show a serving, a full glass or a half glass. Pair them with the water icons when the tracker also counts bottles and drops.</p>
  <h3 class="sub">Search bars and filters</h3>
  <p>Search fields, filter drawers and find-in-page tools use magnifying-glass and its variants. Keep those icons in regular or bold at 16 to 24 px so the handle and lens stay clear.</p>
  <h3 class="sub">Frosted dashboards, media players and landing page cards</h3>
  <p>Dashboards, media players and landing pages that use translucent cards can place any Icon Monks icon on a glass tile. Fill and duotone keep the glyph readable after the background blur.</p>
  <table class="wide"><thead><tr><th>Screen</th><th>Suggested icons</th><th>Weight</th></tr></thead><tbody>
    <tr><td>Menus, bars and drink delivery</td><td>wine, champagne, martini, gin-glass, pint-glass, cheers</td><td>regular or fill</td></tr>
    <tr><td>Hydration and health trackers</td><td>glass, glass-water, glass-half, glass-tea</td><td>regular or fill</td></tr>
    <tr><td>Search bars and filters</td><td>magnifying-glass, magnifying-glass-plus, text-magnifying-glass</td><td>regular or bold</td></tr>
    <tr><td>Frosted dashboards and media cards</td><td>glass-water, wine, champagne, magnifying-glass</td><td>fill or duotone</td></tr>
  </tbody></table>
  <p>Download SVG files from the <a href="${up}svg-icons/">SVG icons</a> page. Open <a href="${up}icon/glass-water/">glass-water</a>, <a href="${up}icon/champagne/">champagne</a>, <a href="${up}icon/cheers/">cheers</a>, <a href="${up}icon/martini/">martini</a>, <a href="${up}icon/goblet/">goblet</a> and <a href="${up}icon/brandy/">brandy</a> for per-icon downloads and platform snippets.</p>`;
  },
};
// Extra questions placed first in a topic page's FAQ, keyed by slug.
const TOPIC_FAQ = {
  'circled-number-icons': [['How do I type a number in a circle?', 'Copy it from the table on this page, or type its Unicode code: on Windows hold Alt and type the code after pressing Alt+X in Word (for example 2460 then Alt+X gives ①), and on Mac use the Character Viewer (Ctrl+Cmd+Space) and search for "circled digit".'],
    ['What is the Unicode for 1 in a circle?', '① is U+2460 (HTML &#x2460;). The circled digits run from ① U+2460 to ⑳ U+2473, and ⓪ is U+24EA.']],
  'glass-icons': (n, members) => {
    const mag = members.filter((i) => i.name.includes('magnifying-glass')).length;
    return [
      ['How do I make liquid glass or glassmorphism icons?', 'Place a fill or duotone icon on a tile with a semi-transparent white background, a thin light border and backdrop-filter: blur(16px) saturate(160%). The CSS recipe on this page does it for any Icon Monks icon.'],
      ['What is the difference between glassware icons and glassmorphism icons?', 'Glassware icons draw drinking glasses, wine glasses and other glass objects for menus, bars and drink apps. Glassmorphism icons are any Icon Monks icon placed on a frosted, translucent tile with a blurred background. This page covers both meanings.'],
      ['Which icon weight works best on a glass tile?', 'Fill and duotone work best on a frosted tile, because the solid or tinted shapes stay visible through the blur. Light suits flat surfaces. Check that the icon still has enough contrast against the blurred background.'],
      ['Does this page include magnifying glass icons?', `Yes. ${mag} of the ${n} icons on this page are magnifying glass icons for search. They stay on this page because their names include glass. The search icons topic groups search marks on their own.`],
    ];
  },
  'ai-icons': [
    ['Which icon should I use for AI?', 'Use the sparkle for AI-generated actions, the AI agent icon for autonomous or agentic features, and chatbot or chat-sparkle for chat assistants. Brains, chips and neural networks suit model and machine learning pages.'],
    ['Which icon should I use for an AI agent?', 'Use the AI agent icon, a robot head with a sparkle. Pair it with robot, robot-face or chatbot when a screen shows several bots or agents.'],
    ['What does an AI icon look like?', 'Common AI symbols are a sparkle, a robot head, a chat bubble, a brain and a chip. This set includes all of them, plus 36 AI product logos.'],
    ['What is the difference between an AI icon and an AI logo?', 'An AI icon is a general symbol for an AI feature, such as a sparkle or a robot. An AI logo identifies one AI product or company. Use icons for features and logos for integration lists and model pickers.'],
    ['Are these AI icons free?', 'Yes. All 83 AI icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface. Brand logos remain trademarks of their owners, so follow each brand\'s guidelines.'],
    ['Can I download the AI icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['How do I use AI icons in React, Tailwind CSS or Next.js?', 'Install @icon-monks/react and import the icon by name, for example AiAgent or Sparkle. Size and color React icons with Tailwind CSS classes such as size-5 and text-violet-700. In Next.js, the icons work in Server Components from version 0.4.3.'],
  ],
  'accessibility-icons': [['What is the accessibility icon?', 'It is the figure with outstretched arms in a circle, used for accessibility settings and menus. The wheelchair icon marks physical access, and both are free here as SVG in five weights.']],
  'medical-icons': (n) => [
    ['How many medical icons does Icon Monks have?', `This page lists ${n} medical icons, including nurse, clinic, doctor, patient, hospital, ambulance, pharmacy, pill, stethoscope, syringe and first aid kit. Each one is free in five weights.`],
    ['Which medical icons fit appointment, records or pharmacy screens?', 'Use hospital, clinic, doctor, nurse and patient on appointment and clinic screens. Use medical-report, file-medical, folder-medical and clipboard-pulse for records. Use pharmacy, pill, prescription and medicine-bottle for pharmacy screens.'],
    ['Do the medical icons come in different weights?', 'Yes. Every medical icon comes in light, regular, bold, fill and duotone, drawn on the same 256-unit grid as the rest of Icon Monks.'],
  ],
  'open-source-icons': [
    ['Is Icon Monks an open source icon library?', 'Yes. Icon Monks is open source under the MIT license, with 6,054 icons in five weights. The source is on GitHub.'],
    ['Are these open source icons free?', 'Yes. All 22 open source icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface. Brand logos remain trademarks of their owners, so follow each brand\'s guidelines.'],
    ['Can I use open source icons in commercial projects?', 'Yes. The MIT license allows personal, client and commercial use with no attribution in your interface.'],
    ['Can I download the open source icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['How do I use open source icons in React or Flutter?', 'Install the package for your platform and import the icon by name, for example Copyleft from @icon-monks/react or IconMonks.copyleft in Flutter. Each icon page has copy-ready code for every platform.'],
  ],
  'database-icons': [
    ['Which database icon should I use in a diagram?', 'Use database for a data store, cloud-database for a cloud database and database-network for a distributed database. Use relation-one-to-one, relation-one-to-many and relation-many-to-many for ER diagram relationships.'],
    ['Is there a SQL icon?', 'Yes. file-sql is a SQL file icon, and database-code and database-script stand for database queries and SQL scripts.'],
    ['Can I use database icons in Next.js?', 'Yes. Import them from @icon-monks/react. The icons work as React Server Components, so they render to SVG in the server HTML.'],
  ],
  'delete-icons': [
    ['What does a delete icon look like?', 'A delete icon is usually a trash can. Other common delete symbols are an x, a minus sign, an eraser and a backspace key. This set includes all of them, plus trash can variants for permanent, scheduled and restored deletes.'],
    ['What is the difference between a delete icon and a trash icon?', 'A trash icon is the trash can drawing, and it is the most common delete icon. A delete icon can also be an x, a minus or an eraser. Use the trash can for items that move to a trash or recycle bin, and an x or minus for removing an item right away.'],
    ['Which icon should I use for remove?', 'Use minus, minus-circle or minus-square to remove an item from a list, cart or selection. Use x, x-circle or x-square to close or dismiss something. Use trash when the item is deleted.'],
    ['Are these delete icons free?', 'Yes. All 41 delete icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.'],
    ['Can I download the delete icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['Is there a backspace or clear icon?', 'Yes. backspace deletes the character before the cursor and backspace-reverse deletes the character after it. clear-all dismisses every notification, and clear-formatting removes text styling.'],
    ['Can I use delete icons in React, Next.js or Flutter?', 'Yes. Install the package for your platform and import the icon by name, for example Trash from @icon-monks/react or IconMonks.trash in Flutter. The React icons also work in Next.js App Router Server Components.'],
  ],
  'browser-icons': [
    ['What does a browser icon look like?', 'A generic browser icon usually shows a browser window with a top bar and a few window controls. Use the browser icon for any web browser, browser-tabs for several tabs, or a named browser logo when the interface needs to identify one specific browser.'],
    ['What is the difference between a browser icon and a favicon?', 'A browser icon shows a browser window or identifies a browser app. A favicon is the small icon that identifies a website in a browser tab or bookmark list. This set includes favicon as an interface icon for labeling favicon settings.'],
    ['Are these browser icons free?', 'Yes. All 40 browser icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface. Brand logos remain trademarks of their owners, so follow each brand\'s guidelines.'],
    ['Can I download the browser icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['Which browser logos are included?', 'The set includes nine browser logos: Google Chrome, Safari, Firefox, Microsoft Edge, Brave, Opera, Opera GX, Arc and Tor Browser. Each logo is a single-color icon and links to its own page.'],
    ['Is there an icon for tabs, bookmarks or private browsing?', 'Yes. Use browser-plus or tab for a new or single tab, tab-x to close a tab, bookmark-plus to save a page, puzzle-piece for extensions and incognito for private browsing.'],
    ['Can I use browser icons in React, Next.js or Flutter?', 'Yes. Install the package for your platform and import the icon by name, for example Browser from @icon-monks/react or IconMonks.browser in Flutter. The React icons also work in Next.js App Router Server Components.'],
  ],
  'streaming-icons': [
    ['What does a streaming icon look like?', 'A generic streaming icon usually shows a broadcast symbol, with curved signal waves around a center dot. For a named service, a streaming icon is that service\'s logo. This set includes the broadcast symbol, a podcast icon and logos of video, music and live streaming services.'],
    ['Which streaming service logos are included?', 'Video services include Netflix, Prime Video, Disney Plus, HBO Max, Paramount Plus, Apple TV, YouTube, Vimeo, Bilibili and Crunchyroll. Music services include Spotify, Apple Music, YouTube Music, Deezer, Tidal, SoundCloud and Bandcamp. Live streaming services include Twitch, Kick and Periscope.'],
    ['Is there a generic stream or live icon?', 'Yes. Use broadcast for a stream, live broadcast or signal. Use podcast for podcasts and audio shows.'],
    ['Why is the Kafka logo in streaming icons?', 'kafka-logo carries the streaming tag because Apache Kafka streams data between systems. Use it for data pipelines and event streaming, and use the broadcast symbol or a service logo for video and music streaming.'],
    ['Are these streaming icons free?', 'Yes. All 25 streaming icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface. Brand logos remain trademarks of their owners, so follow each brand\'s guidelines.'],
    ['Can I download the streaming icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['Can I use streaming icons in React, Next.js or Flutter?', 'Yes. Install the package for your platform and import the icon by name, for example Broadcast from @icon-monks/react or IconMonks.broadcast in Flutter. The React icons also work in Next.js App Router Server Components.'],
  ],
  'file-type-icons': [
    ['What is a file type icon?', 'A file type icon is a document shape labeled with a file extension, such as PDF, ZIP or MP3. It helps people recognize a file format in file lists, upload screens and download links without reading the file name.'],
    ['Which file types are included?', 'The set includes PDF, DOC, TXT, MD, XLS, CSV, PPT, JPG, PNG, GIF, SVG, MP3, WAV, MP4, MOV, JS, TS, HTML, CSS, JSON, XML, PY, ZIP, 7Z and more. The groups on this page list every icon.'],
    ['Is there a ZIP or archive file icon?', 'Yes. file-zip shows a ZIP archive and file-7z shows a 7Z archive. folder-zip shows a zipped folder.'],
    ['What does the file ai icon mean?', 'file-ai is the Adobe Illustrator file type, a vector design file. For artificial intelligence features, use the AI icons set.'],
    ['Are these file type icons free?', 'Yes. All 51 file type icons are free for personal and commercial use under the MIT license, with no sign-up and no credit needed in your interface.'],
    ['Can I download the file type icons as SVG and PNG?', 'Yes. Open any icon to download it as SVG in five weights, or open it in the icon browser to pick a size and color and export PNG, WebP or PDF.'],
    ['Can I use file type icons in React, Next.js or Flutter?', 'Yes. Install the package for your platform and import the icon by name, for example FilePdf from @icon-monks/react or IconMonks.filePdf in Flutter. The React icons also work in Next.js App Router Server Components.'],
  ],
  'social-media-icons': (n, members) => [
    ['Which social media platforms are included?', `This page lists ${n} social and messaging icons, including Facebook, Instagram, LinkedIn, YouTube, TikTok, X, WhatsApp, Discord, Reddit, Threads, Telegram, Messenger and Snapchat. The grid on this page shows every icon in the set.`],
    ['Are LinkedIn, YouTube and WhatsApp icons available?', members.some((i) => i.name === 'linkedin-logo') && members.some((i) => i.name === 'youtube-logo') && members.some((i) => i.name === 'whatsapp-logo')
      ? 'Yes. linkedin-logo, youtube-logo and whatsapp-logo are on this page, each in five weights, next to Facebook, Instagram, TikTok and the other social and messaging marks.'
      : 'Check the grid on this page for the current list of social and messaging icons.'],
    ['Can I use brand logo icons on my website, and what about trademarks?', 'Yes. The drawings are MIT licensed and free for personal and commercial use. Brand names and logos remain trademarks of their owners, so follow each brand\'s guidelines.'],
    ['How do I add social media icons to a website footer?', 'Use the single-color brand icons so the footer matches the rest of the interface. In plain HTML, load the web component and add the facebook-logo icon with size 24. In React, import FacebookLogo from @icon-monks/react and set the size prop.'],
  ],
};
// Extra members Atiq approved for topic pages whose search intent is wider than one tag.
const TOPIC_EXPAND = {
  'medical-icons': {
    keepLead: true,
    names: ['ambulance', 'stretcher', 'hospital-bed', 'pharmacy', 'pill', 'pill-bottle', 'pill-clock', 'pill-slash', 'prescription', 'medicine-bottle', 'medicine-liquid',
      'vaccine-vial', 'vaccine-vial-slash', 'iv-drip', 'bandaids', 'bandaids-slash', 'defibrillator', 'defibrillator-pads', 'mortar-pestle', 'syringe-slash', 'first-aid-kit-slash',
      'heartbeat', 'pulse', 'monitor-heartbeat', 'blood-pressure', 'blood-bag', 'blood-type', 'clipboard-heart', 'pulse-warning', 'heart-scan', 'thermometer-infrared',
      'tooth', 'tooth-braces', 'tooth-broken', 'tooth-slash', 'lungs', 'lungs-slash', 'x-ray', 'dna', 'virus', 'virus-slash', 'virus-magnifying-glass', 'bone-broken',
      'wheelchair', 'wheelchair-motion', 'wheelchair-slash', 'crutches', 'crutches-slash', 'walker', 'walking-cane',
      'asclepius', 'stethoscope-slash', 'face-mask-slash', 'thermometer', 'brain', 'physiotherapy', 'acupuncture', 'hearing-aid', 'allergy', 'awareness-ribbon'],
  },
  'social-media-icons': {
    names: ['linkedin-logo', 'youtube-logo', 'whatsapp-logo', 'whatsapp-business-logo', 'messenger-logo', 'telegram-logo', 'discord-logo', 'signal-logo', 'viber-logo',
      'wechat-logo', 'skype-logo', 'kik-logo', 'qq-logo', 'imessage-logo', 'facetime-logo', 'google-chat-logo', 'google-hangouts-logo', 'slack-logo', 'xing-logo',
      'bumble-logo', 'tinder-logo', 'lemmy-logo', 'stumbleupon-logo', 'twitch-logo', 'medium-logo', 'dribbble-logo', 'behance-logo', 'deviantart-logo', 'letterboxd-logo',
      'discourse-logo', 'element-logo'],
    order: ['facebook-logo', 'instagram-logo', 'linkedin-logo', 'youtube-logo', 'tiktok-logo', 'x-logo', 'twitter-logo', 'whatsapp-logo', 'discord-logo', 'reddit-logo',
      'threads-logo', 'messenger-logo', 'telegram-logo', 'snapchat-logo', 'pinterest-logo', 'bluesky-logo', 'mastodon-logo', 'whatsapp-business-logo', 'signal-logo',
      'viber-logo', 'wechat-logo', 'skype-logo', 'imessage-logo', 'facetime-logo', 'google-chat-logo', 'slack-logo', 'twitch-logo', 'tumblr-logo', 'flickr-logo',
      'weibo-logo', 'vk-logo', 'meta-logo', 'xing-logo', 'medium-logo', 'dribbble-logo', 'behance-logo', 'bumble-logo', 'tinder-logo', 'lemmy-logo', 'letterboxd-logo',
      'deviantart-logo', 'google-hangouts-logo', 'kik-logo', 'qq-logo', 'stumbleupon-logo', 'discourse-logo', 'element-logo', 'vine-logo', 'bebo-logo'],
  },
  'glass-icons': {
    names: ['champagne', 'cheers', 'martini', 'goblet', 'brandy'],
    order: ['glass', 'glass-water', 'glass-half', 'glass-tea', 'glass-slash',
      'wine', 'gin-glass', 'pint-glass', 'juice', 'champagne', 'cheers', 'martini', 'goblet', 'brandy',
      'beaker', 'glass-broken', 'glass-fragile', 'window'],
  },
  'ai-icons': {
    names: ['brain', 'brain-sparkle', 'cpu', 'cpu-sparkle', 'chat-sparkle', 'chat', 'chats', 'pencil-sparkle', 'text-sparkle', 'code-sparkle', 'image-sparkle', 'microphone-sparkle', 'magnifying-glass-sparkle', 'user-sparkle', 'users-sparkle', 'shield-sparkle'],
    order: ['ai-agent', 'robot', 'robot-face', 'chatbot', 'badge-ai',
      'chat-sparkle', 'chat', 'chats',
      'sparkle', 'magic-wand', 'image-cutout', 'pencil-sparkle', 'text-sparkle', 'code-sparkle', 'image-sparkle', 'microphone-sparkle', 'magnifying-glass-sparkle', 'user-sparkle', 'users-sparkle', 'shield-sparkle', 'eye-sparkle', 'cube-sparkle', 'file-sparkle', 'flag-sparkle', 'gear-sparkle', 'heart-sparkle', 'house-sparkle', 'phone-sparkle', 'table-sparkle', 'camera-sparkle', 'folder-sparkle', 'funnel-sparkle', 'smiley-sparkle', 'battery-sparkle', 'sliders-sparkle', 'bookmark-sparkle', 'envelope-sparkle', 'file-text-sparkle',
      'brain', 'brain-sparkle', 'head-circuit', 'neural-network', 'cpu', 'cpu-sparkle', 'ai-gateway',
      'v0-logo', 'mcp-logo', 'poe-logo', 'grok-logo', 'luma-logo', 'qwen-logo', 'suno-logo', 'otter-logo', 'claude-logo', 'heygen-logo', 'nvidia-logo', 'ollama-logo', 'chatgpt-logo', 'comfyui-logo', 'kimi-ai-logo', 'mistral-logo', 'pytorch-logo', 'tabnine-logo', 'deepmind-logo', 'deepseek-logo', 'windsurf-logo', 'anthropic-logo', 'fireflies-logo', 'replicate-logo', 'synthesia-logo', 'elevenlabs-logo', 'llamaindex-logo', 'midjourney-logo', 'notebooklm-logo', 'tensorflow-logo', 'hugging-face-logo', 'google-gemini-logo', 'perplexity-ai-logo', 'github-copilot-logo', 'google-assistant-logo', 'cursor-logo',
      'adobe-illustrator-logo', 'file-ai'],
  },
  'delete-icons': {
    names: ['trash-x', 'trash-slash', 'trash-clock', 'trash-arrow-up', 'trash-arrows', 'chat-trash', 'backspace-reverse', 'eraser-sparkle', 'clear-all', 'clear-formatting', 'x', 'x-circle', 'x-square', 'minus'],
    order: ['trash', 'trash-x', 'trash-slash', 'trash-clock', 'trash-arrow-up', 'trash-arrows', 'chat-trash', 'eraser', 'eraser-sparkle', 'backspace', 'backspace-reverse', 'clear-all', 'clear-formatting', 'text-strikethrough', 'x', 'x-circle', 'x-square', 'minus', 'minus-circle', 'minus-square', 'file-x', 'file-minus', 'folder-x', 'folder-minus', 'notebook-x', 'list-x', 'database-x', 'cloud-minus', 'envelope-x', 'bookmark-x', 'book-x', 'book-minus', 'house-x', 'package-x', 'wallet-minus', 'playlist-x', 'playlist-minus', 'timeline-event-x', 'smiley-x', 'pentagon-x', 'pi-minus'],
  },
  'browser-icons': {
    names: ['browsers', 'tab', 'tabs', 'tab-x', 'bookmark', 'bookmark-plus', 'bookmarks', 'link', 'link-copy', 'puzzle-piece', 'incognito', 'incognito-slash'],
    order: ['browser', 'browsers', 'browser-tabs', 'tab', 'tabs', 'tab-x', 'browser-plus', 'browser-x', 'browser-minus', 'browser-maximize',
      'browser-refresh', 'browser-share', 'browser-arrow-up', 'browser-arrow-down', 'browser-magnifying-glass', 'browser-sparkle',
      'bookmark', 'bookmark-plus', 'bookmarks', 'link', 'link-copy', 'puzzle-piece', 'favicon',
      'browser-check', 'browser-lock', 'browser-shield', 'browser-warning', 'browser-prohibit', 'browser-slash', 'incognito', 'incognito-slash',
      'google-chrome-logo', 'safari-logo', 'firefox-logo', 'microsoft-edge-logo', 'brave-logo', 'opera-logo', 'opera-gx-logo', 'arc-browser-logo', 'tor-logo'],
  },
  'streaming-icons': {
    names: ['periscope-logo', 'broadcast', 'podcast'],
    order: ['netflix-logo', 'prime-video-logo', 'disney-plus-logo', 'hbo-max-logo', 'paramount-plus-logo', 'apple-tv-logo', 'youtube-logo', 'vimeo-logo', 'bilibili-logo', 'crunchyroll-logo', 'spotify-logo', 'apple-music-logo', 'youtube-music-logo', 'deezer-logo', 'tidal-logo', 'soundcloud-logo', 'bandcamp-logo', 'twitch-logo', 'kick-logo', 'periscope-logo', 'obs-logo', 'chromecast-logo', 'broadcast', 'podcast', 'kafka-logo'],
  },
  'file-type-icons': {
    names: ['file-ts', 'file-rs', 'file-zip', 'file-7z'],
    order: ['file-pdf', 'file-doc', 'file-txt', 'file-md', 'file-mdx', 'file-csv', 'file-xls', 'file-ppt', 'file-key', 'file-jpg', 'file-png', 'file-gif', 'file-svg', 'file-bmp', 'file-tiff', 'file-heic', 'file-raw', 'file-psd', 'file-mp3', 'file-wav', 'file-aac', 'file-m4p', 'file-mp4', 'file-mov', 'file-avi', 'file-js', 'file-jsx', 'file-ts', 'file-tsx', 'file-html', 'file-css', 'file-sass', 'file-json', 'file-xml', 'file-xsl', 'file-yml', 'file-py', 'file-java', 'file-cs', 'file-rb', 'file-php', 'file-sh', 'file-sql', 'file-rs', 'file-ttf', 'file-otf', 'file-woff', 'file-zip', 'file-7z', 'file-exe', 'file-ai'],
  },
};
const TOPIC_TITLE = {
  'database-icons': () => 'Free Database Icons for Diagrams and Apps | Icon Monks',
  'medical-icons': (n) => `${n} Free Medical Icons in 5 Weights, SVG & PNG | Icon Monks`,
  'social-media-icons': (n) => `Social Media Icons: ${n} Free SVG Brand Icons | Icon Monks`,
  'glass-icons': (n) => `Glass Icons: ${n} Free SVG Icons & Glassmorphism | Icon Monks`,
  'open-source-icons': () => 'Open Source Icons and Open Source Project Logos | Icon Monks',
  'browser-icons': () => 'Browser Icons: 40 Free Web Browser SVG & PNG | Icon Monks',
  'ai-icons': () => '83 Free AI Icons: SVG & PNG for Agents and Apps | Icon Monks',
  'delete-icons': () => 'Delete Icons: 41 Free Trash & Remove SVG & PNG | Icon Monks',
  'streaming-icons': () => 'Streaming Icons: 25 Free Video & Music SVG & PNG | Icon Monks',
  'file-type-icons': () => 'File Type Icons: 51 Free PDF, ZIP & Code SVG & PNG | Icon Monks',
};
const TOPIC_DESC = {
  'database-icons': () => '56 free database icons in five weights for database diagrams, ER diagrams and admin panels. Download SVG or PNG, or use them in React, Next.js and Flutter.',
  'medical-icons': (n) => `${n} free medical icons in five weights, from nurse and doctor to stethoscope and first aid kit. Download SVG or PNG, or use them in React, Vue and Flutter.`,
  'social-media-icons': (n) => `${n} free social media icons in five weights, with Facebook, Instagram, LinkedIn, YouTube, TikTok, X and WhatsApp. Download SVG or PNG, or use React and Flutter.`,
  'glass-icons': (n) => `${n} free glass icons in five weights, from drinking glasses and wine to magnifying glasses. Download SVG or PNG, or make glassmorphism icons with the CSS recipe.`,
  'open-source-icons': () => 'Open source icons from Icon Monks, MIT licensed and free for commercial use: 6,054 icons in five weights, plus 22 logos of open source projects.',
  'browser-icons': () => '40 free browser icons in five weights: browser windows, tabs, bookmarks, private browsing and browser logos. Download SVG or PNG, or use them in React.',
  'ai-icons': () => '83 free AI icons in five weights: AI agents, robots, chatbots, sparkles, brains, chips and AI product logos. Download SVG or PNG, or use them in React.',
  'delete-icons': () => '41 free delete and remove icons in five weights: trash cans, bins, erasers, backspace and close marks. Download SVG or PNG, or use them in React.',
  'streaming-icons': () => '25 free streaming icons in five weights: video, music and live streaming service logos, a broadcast symbol and a podcast icon. Download SVG or PNG, or use them in React.',
  'file-type-icons': () => '51 free file type icons in five weights: PDF, Word, Excel, image, audio, video, code, font and archive files such as ZIP. Download SVG or PNG, or use them in React.',
};
const TOPIC_LEDE = {
  'database-icons': () => 'Icon Monks has 56 free database icons, each drawn in five weights: light, regular, bold, fill and duotone. The set includes the database symbol, database actions such as backup, sync, import and export, SQL file and query icons, three ER diagram relation icons, and logos of database products. Download any icon as SVG or PNG, or use it in React, Next.js, Vue, Flutter, SwiftUI and Jetpack Compose. All icons are MIT licensed.',
  'medical-icons': (n) => `Icon Monks has ${n} free medical icons for health apps, clinic sites, patient portals and telehealth screens. Every icon comes in five weights, as SVG, PNG, React, Vue, Flutter, SwiftUI and Jetpack Compose, and is MIT licensed for personal and commercial use.`,
  'social-media-icons': (n) => `Icon Monks has ${n} free social media icons, including Facebook, Instagram, LinkedIn, YouTube, TikTok, X, WhatsApp, Discord and Reddit. Every icon is a single-color mark in five weights, as SVG, PNG, React, Vue, Flutter, SwiftUI and Jetpack Compose, and is MIT licensed. Brand names and logos remain trademarks of their owners.`,
  'glass-icons': (n) => `Glass icons can mean two things. Glassware icons show drinking glasses, wine glasses and cocktail glasses for menus and drink apps. Glassmorphism icons are icons placed on a frosted, translucent tile. This page lists ${n} free glass icons, each in five weights, with a CSS recipe that turns any of them into a glassmorphism icon.`,
  'open-source-icons': () => 'Icon Monks is a free, open source icon library released under the MIT license. It has 6,054 icons, each drawn in five weights: light, regular, bold, fill and duotone. You can use the icons in personal, client and commercial work with no credit in your interface. This page also collects 22 icons for open source projects, mostly their logos.',
  'browser-icons': () => 'Icon Monks has 40 free browser icons: browser windows, tabs, bookmarks, browser extensions, private browsing and nine browser logos. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the <a href="../../">70,000+ free, open source icons in Icon Monks</a>, and they are MIT licensed.',
  'ai-icons': () => 'Icon Monks has 83 free AI icons for artificial intelligence features: AI agents, robots, chatbots, chat assistants, sparkles for generated content, brains, chips, neural networks and 36 AI product logos. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React, Tailwind CSS and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed.',
  'delete-icons': () => 'Icon Monks has 41 free delete icons: trash cans, a recycle bin restore icon, erasers, backspace keys, clear marks, and close or remove symbols such as x and minus. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed.',
  'streaming-icons': () => 'Icon Monks has 25 free streaming icons: logos of video streaming services such as Netflix, Prime Video and Disney Plus, music streaming services such as Spotify and Apple Music, live streaming platforms such as Twitch and Kick, plus the broadcast symbol for a live stream, a podcast icon and the Kafka logo for data streaming. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed. Brand logos stay trademarks of their owners.',
  'file-type-icons': () => 'Icon Monks has 51 free file type icons: documents such as PDF, DOC and TXT, spreadsheets, presentations, images, audio, video, code and markup files, fonts, and archives such as ZIP and 7Z. Each icon comes in five weights: Light, Regular (default), Bold, Fill and Duotone. Download any icon as SVG or PNG, or use it in React and Next.js. These icons are part of the 70,000+ free, open source icons in Icon Monks, and they are MIT licensed.',
};
const DATABASE_GROUPS = [
  { title: 'Database symbol and actions', names: ['database', 'database-plus', 'database-minus', 'database-x', 'database-check', 'database-slash', 'database-lock', 'database-gear', 'database-clock', 'database-warning', 'database-leak', 'database-power', 'database-heart', 'database-star', 'database-smile', 'database-user', 'database-currency-dollar', 'database-lightning', 'database-pencil', 'database-magnifying-glass', 'database-bitcoin'] },
  { title: 'Backup, sync, import and export', names: ['database-backup', 'database-restore', 'database-sync', 'database-import', 'database-export', 'database-share', 'database-arrows', 'database-arrows-out', 'database-arrow-up', 'database-arrow-down'] },
  { title: 'SQL, queries and files', names: ['file-sql', 'database-code', 'database-script', 'file-database'] },
  { title: 'ER diagram relations', names: ['relation-one-to-one', 'relation-one-to-many', 'relation-many-to-many'] },
  { title: 'Cloud and network databases', names: ['cloud-database', 'database-network'] },
  { title: 'Database product logos', names: ['neon-logo', 'mysql-logo', 'redis-logo', 'turso-logo', 'notion-logo', 'prisma-logo', 'mongodb-logo', 'upstash-logo', 'airtable-logo', 'firebase-logo', 'supabase-logo', 'couchbase-logo', 'postgresql-logo', 'planetscale-logo', 'elasticsearch-logo', 'microsoft-access-logo'], note: 'Brand logos stay trademarks of their owners.' },
];
const databaseIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  return `<h2>Icons in this set</h2>
  ${DATABASE_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>${g.note ? `
  <p>${esc(g.note)}</p>` : ''}`).join('\n  ')}`;
};
const BROWSER_LOGO_LABELS = {
  'google-chrome-logo': 'Google Chrome', 'safari-logo': 'Safari', 'firefox-logo': 'Firefox', 'microsoft-edge-logo': 'Microsoft Edge',
  'brave-logo': 'Brave', 'opera-logo': 'Opera', 'opera-gx-logo': 'Opera GX', 'arc-browser-logo': 'Arc', 'tor-logo': 'Tor Browser',
};
const BROWSER_GROUPS = [
  { title: 'Browser windows and tabs', names: ['browser', 'browsers', 'browser-tabs', 'tab', 'tabs', 'tab-x', 'browser-plus', 'browser-x', 'browser-minus', 'browser-maximize'] },
  { title: 'Browser actions', names: ['browser-refresh', 'browser-share', 'browser-arrow-up', 'browser-arrow-down', 'browser-magnifying-glass', 'browser-sparkle'] },
  { title: 'Bookmarks, links and extensions', names: ['bookmark', 'bookmark-plus', 'bookmarks', 'link', 'link-copy', 'puzzle-piece', 'favicon'] },
  { title: 'Status, security and private browsing', names: ['browser-check', 'browser-lock', 'browser-shield', 'browser-warning', 'browser-prohibit', 'browser-slash', 'incognito', 'incognito-slash'] },
  { title: 'Browser logos with names', names: ['google-chrome-logo', 'safari-logo', 'firefox-logo', 'microsoft-edge-logo', 'brave-logo', 'opera-logo', 'opera-gx-logo', 'arc-browser-logo', 'tor-logo'], logos: true },
];
const browserIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  const logoTile = (i) => `<li><a href="${up}icon/${i.name}/"><img src="${up}${svgFile(i.name, 'regular')}" alt="${esc(BROWSER_LOGO_LABELS[i.name] || title(i.name))} icon" width="32" height="32" loading="lazy"><span>${esc(BROWSER_LOGO_LABELS[i.name] || i.name)}</span></a></li>`;
  return `<h2>Icons in this set</h2>
  ${BROWSER_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles${g.logos ? ' named' : ''}">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => g.logos ? logoTile(i) : tile(i, up)).join('')}</ul>${g.logos ? `
  <p>These are single-color icons for interfaces. Brand logos stay trademarks of their owners. For official full-color logos, use each brand's own assets.</p>` : ''}`).join('\n  ')}`;
};
const DELETE_GROUPS = [
  { title: 'Trash cans and bins', names: ['trash', 'trash-x', 'trash-slash', 'trash-clock', 'trash-arrow-up', 'trash-arrows', 'chat-trash'] },
  { title: 'Erasers, backspace and clear', names: ['eraser', 'eraser-sparkle', 'backspace', 'backspace-reverse', 'clear-all', 'clear-formatting', 'text-strikethrough'] },
  { title: 'Close, cancel and remove marks', names: ['x', 'x-circle', 'x-square', 'minus', 'minus-circle', 'minus-square'] },
  { title: 'Delete from files, folders and lists', names: ['file-x', 'file-minus', 'folder-x', 'folder-minus', 'notebook-x', 'list-x', 'database-x', 'cloud-minus', 'envelope-x'] },
  { title: 'Delete from other objects', names: ['bookmark-x', 'book-x', 'book-minus', 'house-x', 'package-x', 'wallet-minus', 'playlist-x', 'playlist-minus', 'timeline-event-x', 'smiley-x', 'pentagon-x', 'pi-minus'] },
];
const deleteIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  return `<h2>Icons in this set</h2>
  ${DELETE_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>`).join('\n  ')}`;
};
const TIME_GROUPS = [
  { title: 'Clocks and clock faces', names: ['clock-24-hours', 'clock-hour-1', 'clock-hour-2', 'clock-hour-3', 'clock-hour-4', 'clock-hour-5', 'clock-hour-6', 'clock-hour-7', 'clock-hour-8', 'clock-hour-9', 'clock-hour-10', 'clock-hour-11', 'clock-hour-12', 'clock-globe', 'mosque-clock'], note: 'clocks' },
  { title: 'Clock actions, history and status', names: ['clock-arrow-down', 'clock-arrow-up', 'clock-bitcoin', 'clock-check', 'clock-clockwise', 'clock-code', 'clock-countdown', 'clock-counter-clockwise', 'clock-counter-clockwise-slash', 'clock-currency-dollar', 'clock-dashed', 'clock-duration', 'clock-duration-slash', 'clock-gear', 'clock-heart', 'clock-magnifying-glass', 'clock-minus', 'clock-pause', 'clock-pencil', 'clock-play', 'clock-plus', 'clock-push-pin', 'clock-question', 'clock-share', 'clock-shield', 'clock-slash', 'clock-star', 'clock-stop', 'clock-user', 'clock-warning', 'clock-x'] },
  { title: 'Alarms', names: ['alarm', 'alarm-check', 'alarm-minus', 'alarm-plus', 'alarm-slash', 'alarm-snooze'] },
  { title: 'Timers, stopwatches and hourglasses', names: ['timer', 'timer-slash', 'stopwatch', 'stopwatch-slash', 'hourglass', 'hourglass-empty', 'hourglass-high', 'hourglass-medium', 'hourglass-low', 'hourglass-slash'] },
  { title: 'Calendars and dates', names: ['calendar-1', 'calendar-arrow-down', 'calendar-arrow-left', 'calendar-arrow-right', 'calendar-arrow-up', 'calendar-check', 'calendar-clock', 'calendar-code', 'calendar-currency-dollar', 'calendar-dot', 'calendar-dots', 'calendar-gear', 'calendar-heart', 'calendar-lightning', 'calendar-list', 'calendar-lock', 'calendar-magnifying-glass', 'calendar-minus', 'calendar-moon', 'calendar-pause', 'calendar-plus', 'calendar-push-pin', 'calendar-question', 'calendar-range', 'calendar-repeat', 'calendar-sad', 'calendar-share', 'calendar-slash', 'calendar-smile', 'calendar-sparkle', 'calendar-star', 'calendar-stats', 'calendar-user', 'calendar-warning', 'calendar-week', 'calendar-x'] },
  { title: 'Timelines and events', names: ['timeline-event', 'timeline-event-minus', 'timeline-event-plus', 'timeline-event-warning', 'timeline-event-x'] },
  { title: 'Speed, sleep and night', names: ['gauge-fast', 'gauge-slow', 'moon-z', 'moon-slash'] },
];
const timeIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  const grouped = new Set(TIME_GROUPS.flatMap((g) => g.names));
  const leftover = members.filter((i) => !grouped.has(i.name));
  return `<h2>Icons in this set</h2>
  ${TIME_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>${g.note === 'clocks' ? `
  <p>The plain <a href="${up}icon/clock/">clock icon</a> is in the interface set, and the plain <a href="${up}icon/calendar/">calendar icon</a> is in the files set.</p>` : ''}`).join('\n  ')}${leftover.length ? `
  <h3 class="sub">Other time icons</h3>
  <ul class="tiles">${leftover.map((i) => tile(i, up)).join('')}</ul>` : ''}`;
};
const SPORTS_GROUPS = [
  { title: 'Ball sports, courts and fields', names: ['basketball', 'basketball-hoop', 'court-basketball', 'soccer-ball', 'soccer-ball-slash', 'soccer-field', 'football', 'football-helmet', 'football-slash', 'rugby', 'baseball', 'baseball-bat', 'baseball-helmet', 'cricket', 'tennis-ball', 'racquet', 'badminton', 'padel', 'pickleball', 'ping-pong', 'volleyball', 'handball', 'hockey', 'golf', 'golf-slash', 'disc-golf', 'bowling', 'billiard-ball', 'boules', 'beach-ball', 'cleats'] },
  { title: 'Fitness, gym and training', names: ['barbell', 'barbell-slash', 'dumbbell', 'weight', 'lifting-belt', 'chest-press', 'chest-expander', 'battle-ropes', 'push-up-bars', 'exercise-ball', 'exercise-bike', 'treadmill', 'jump-rope', 'hula-hoop', 'protein-shaker', 'arm-flex', 'yoga', 'person-running', 'person-stretching', 'person-jumping', 'sneaker-move'] },
  { title: 'Gymnastics, martial arts and outdoor adventure', names: ['gymnastics', 'acrobatic', 'person-tai-chi', 'martial-arts', 'boxing-glove', 'punching-bag', 'person-biking', 'person-hiking', 'person-throw', 'trampoline', 'monkey-bars', 'paraglider', 'cliff-jumping', 'saddle'] },
  { title: 'Water sports', names: ['person-swimming', 'swim-cap', 'swim-fins', 'goggles', 'diving-mask', 'diving-mask-slash', 'scuba-diver', 'scuba-tank', 'water-polo', 'surfboard', 'kitesurfing', 'kayak', 'rowing', 'fishing', 'fishing-reel'] },
  { title: 'Winter sports, skating and boards', names: ['person-skiing', 'person-snowboarding', 'ski-jump', 'curling', 'sled', 'ice-skate', 'roller-skate', 'skateboard', 'skateboard-slash'] },
  { title: 'Archery, fencing, armor and safety gear', names: ['archery', 'bow', 'swords', 'fencing-mask', 'helmet', 'helmet-slash', 'greek-helmet', 'armored-boot', 'breastplate', 'knight-shield', 'target-slash'] },
  { title: 'Games, chess, dice and cards', names: ['chess-king', 'chess-queen', 'chess-rook', 'chess-bishop', 'chess-knight', 'chess-pawn', 'go-game', 'meeple', 'dice-one', 'dice-two', 'dice-three', 'dice-four', 'dice-five', 'dice-six', 'dice-hexagon', 'domino', 'club', 'suit-club', 'suit-diamond', 'suit-heart', 'suit-spade', 'tic-tac-toe', 'crossword', 'puzzle-cube', 'arcade-spaceship'] },
  { title: 'Scores, venues and awards', names: ['scoreboard', 'tournament', 'podium', 'medal-first', 'trophy-slash', 'whistle', 'stadium', 'flag-checkered', 'jersey'], note: 'awards' },
];
const sportsIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  const grouped = new Set(SPORTS_GROUPS.flatMap((g) => g.names));
  const leftover = members.filter((i) => !grouped.has(i.name));
  return `<h2>Icons in this set</h2>
  ${SPORTS_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>${g.note === 'awards' ? `
  <p>The plain <a href="${up}icon/trophy/">trophy icon</a> and the plain <a href="${up}icon/medal/">medal icon</a> are in the business category.</p>` : ''}`).join('\n  ')}${leftover.length ? `
  <h3 class="sub">Other sports icons</h3>
  <ul class="tiles">${leftover.map((i) => tile(i, up)).join('')}</ul>` : ''}`;
};
const STREAMING_GROUPS = [
  { title: 'Video streaming services', names: ['netflix-logo', 'prime-video-logo', 'disney-plus-logo', 'hbo-max-logo', 'paramount-plus-logo', 'apple-tv-logo', 'youtube-logo', 'vimeo-logo', 'bilibili-logo', 'crunchyroll-logo'] },
  { title: 'Music streaming services', names: ['spotify-logo', 'apple-music-logo', 'youtube-music-logo', 'deezer-logo', 'tidal-logo', 'soundcloud-logo', 'bandcamp-logo'] },
  { title: 'Live streaming, broadcast and podcasts', names: ['twitch-logo', 'kick-logo', 'periscope-logo', 'obs-logo', 'chromecast-logo', 'broadcast', 'podcast'], logos: true },
  { title: 'Data streaming', names: ['kafka-logo'], note: 'kafka' },
];
const streamingIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  return `<h2>Icons in this set</h2>
  ${STREAMING_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>${g.logos ? `
  <p>Brand logos stay trademarks of their owners.</p>` : ''}${g.note === 'kafka' ? `
  <p>kafka-logo carries the streaming tag because Apache Kafka streams data between systems. Use it for data pipelines and event streaming.</p>` : ''}`).join('\n  ')}`;
};
const FILE_TYPE_GROUPS = [
  { title: 'Documents and text', names: ['file-pdf', 'file-doc', 'file-txt', 'file-md', 'file-mdx', 'file-csv'] },
  { title: 'Spreadsheets and presentations', names: ['file-xls', 'file-ppt', 'file-key'] },
  { title: 'Images and design files', names: ['file-jpg', 'file-png', 'file-gif', 'file-svg', 'file-bmp', 'file-tiff', 'file-heic', 'file-raw', 'file-psd'] },
  { title: 'Audio and video', names: ['file-mp3', 'file-wav', 'file-aac', 'file-m4p', 'file-mp4', 'file-mov', 'file-avi'] },
  { title: 'Code, markup and data', names: ['file-js', 'file-jsx', 'file-ts', 'file-tsx', 'file-html', 'file-css', 'file-sass', 'file-json', 'file-xml', 'file-xsl', 'file-yml', 'file-py', 'file-java', 'file-cs', 'file-rb', 'file-php'] },
  { title: 'Scripts and databases', names: ['file-sh', 'file-sql', 'file-rs'] },
  { title: 'Fonts', names: ['file-ttf', 'file-otf', 'file-woff'] },
  { title: 'Archives, programs and design sources', names: ['file-zip', 'file-7z', 'file-exe', 'file-ai'], note: 'archives' },
];
const fileTypeIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  return `<h2>Icons in this set</h2>
  ${FILE_TYPE_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => tile(i, up)).join('')}</ul>${g.note === 'archives' ? `
  <p><a href="${up}icon/file-ai/">file-ai</a> is the Adobe Illustrator file type. For artificial intelligence features, see <a href="${up}topics/ai-icons/">AI icons</a>.</p>` : ''}`).join('\n  ')}`;
};
const AI_GROUPS = [
  { title: 'AI agents, robots and bots', names: ['ai-agent', 'robot', 'robot-face', 'chatbot', 'badge-ai'] },
  { title: 'Chat and assistants', names: ['chat-sparkle', 'chat', 'chats'] },
  { title: 'Sparkles and generated content', names: ['sparkle', 'magic-wand', 'image-cutout', 'pencil-sparkle', 'text-sparkle', 'code-sparkle', 'image-sparkle', 'microphone-sparkle', 'magnifying-glass-sparkle', 'user-sparkle', 'users-sparkle', 'shield-sparkle', 'eye-sparkle', 'cube-sparkle', 'file-sparkle', 'flag-sparkle', 'gear-sparkle', 'heart-sparkle', 'house-sparkle', 'phone-sparkle', 'table-sparkle', 'camera-sparkle', 'folder-sparkle', 'funnel-sparkle', 'smiley-sparkle', 'battery-sparkle', 'sliders-sparkle', 'bookmark-sparkle', 'envelope-sparkle', 'file-text-sparkle'], note: 'sparkle' },
  { title: 'Brains, chips, models and gateways', names: ['brain', 'brain-sparkle', 'head-circuit', 'neural-network', 'cpu', 'cpu-sparkle', 'ai-gateway'] },
  { title: 'AI product and model logos', names: ['v0-logo', 'mcp-logo', 'poe-logo', 'grok-logo', 'luma-logo', 'qwen-logo', 'suno-logo', 'otter-logo', 'claude-logo', 'heygen-logo', 'nvidia-logo', 'ollama-logo', 'chatgpt-logo', 'comfyui-logo', 'kimi-ai-logo', 'mistral-logo', 'pytorch-logo', 'tabnine-logo', 'deepmind-logo', 'deepseek-logo', 'windsurf-logo', 'anthropic-logo', 'fireflies-logo', 'replicate-logo', 'synthesia-logo', 'elevenlabs-logo', 'llamaindex-logo', 'midjourney-logo', 'notebooklm-logo', 'tensorflow-logo', 'hugging-face-logo', 'google-gemini-logo', 'perplexity-ai-logo', 'github-copilot-logo', 'google-assistant-logo', 'cursor-logo'], logos: true },
  { title: 'Adobe Illustrator marks tagged AI', names: ['adobe-illustrator-logo', 'file-ai'], adobe: true },
];
const aiIconGroups = (members, up, tile) => {
  const byMember = Object.fromEntries(members.map((i) => [i.name, i]));
  const logoTile = (i) => {
    const label = i.name.endsWith('-logo') ? brandDisplay(i.name) : iconDisplay(i.name);
    return `<li><a href="${up}icon/${i.name}/"><img src="${up}${svgFile(i.name, 'regular')}" alt="${esc(label)} icon" width="32" height="32" loading="lazy"><span>${esc(label)}</span></a></li>`;
  };
  return `<h2>Icons in this set</h2>
  ${AI_GROUPS.map((g) => `<h3 class="sub">${esc(g.title)}</h3>
  <ul class="tiles${g.logos || g.adobe ? ' named' : ''}">${g.names.map((name) => byMember[name]).filter(Boolean).map((i) => g.logos || g.adobe ? logoTile(i) : tile(i, up)).join('')}</ul>${g.note === 'sparkle' ? `
  <p>More sparkle icons for smart and generated actions are on the <a href="${up}topics/sparkle-icons/">sparkle icons</a> page.</p>` : ''}${g.logos ? `
  <p>These are single-color icons for interfaces. Brand logos stay trademarks of their owners. For official full-color logos, use each brand's own assets.</p>` : ''}${g.adobe ? `
  <p>These two icons carry the AI tag because AI is the Adobe Illustrator file type. Use them for design file lists, and use the icons above for artificial intelligence features.</p>` : ''}`).join('\n  ')}`;
};
const CAT_AFTER = {
  time: (list, up) => {
    const names = new Set(list.map((i) => i.name));
    const has = (name) => names.has(name) || name === 'clock' || name === 'calendar';
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which time icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>Show the current time or a clock in general</td><td>Plain clock</td><td>${icon('clock', 'Clock')}</td></tr>
    <tr><td>Show a set hour</td><td>Clock face with that hour</td><td>${icon('clock-hour-3', 'Clock Hour 3')}, ${icon('clock-hour-9', 'Clock Hour 9')}</td></tr>
    <tr><td>Show world time or a time zone</td><td>Clock with a globe</td><td>${icon('clock-globe', 'Clock Globe')}</td></tr>
    <tr><td>Show history or recent items</td><td>Clock with a counter-clockwise arrow</td><td>${icon('clock-counter-clockwise', 'Clock Counter Clockwise')}</td></tr>
    <tr><td>Show a countdown or time left</td><td>Countdown clock or timer</td><td>${icon('clock-countdown', 'Clock Countdown')}, ${icon('timer', 'Timer')}</td></tr>
    <tr><td>Show elapsed time or a lap</td><td>Stopwatch</td><td>${icon('stopwatch', 'Stopwatch')}</td></tr>
    <tr><td>Show waiting or loading</td><td>Hourglass</td><td>${icon('hourglass', 'Hourglass')}, ${icon('hourglass-medium', 'Hourglass Medium')}</td></tr>
    <tr><td>Show a reminder or wake-up alarm</td><td>Alarm clock</td><td>${icon('alarm', 'Alarm')}, ${icon('alarm-snooze', 'Alarm Snooze')}</td></tr>
    <tr><td>Show a date, event or schedule</td><td>Calendar</td><td>${icon('calendar', 'Calendar')}, ${icon('calendar-dots', 'Calendar Dots')}</td></tr>
    <tr><td>Show a scheduled appointment with a time</td><td>Calendar with a clock</td><td>${icon('calendar-clock', 'Calendar Clock')}</td></tr>
    <tr><td>Show a milestone on a timeline</td><td>Timeline event</td><td>${icon('timeline-event', 'Timeline Event')}</td></tr>
  </tbody></table>
  <p>Keep one time symbol consistent across a product. Use the clock for time of day, the calendar for dates, and the timer or stopwatch for durations. Pair every icon-only time button with an accessible label such as "History" or "Set alarm". Read the <a href="${up}guides/accessible-icons/">accessible icons guide</a>.</p>
  <h2>Time icons in apps and websites</h2>
  <h3>Clocks, history and recent items</h3>
  <p>Use ${icon('clock-counter-clockwise')} for history and recent activity, ${icon('clock-clockwise')} for moving forward in time, and ${icon('clock-globe')} for time zones. See <a href="${up}topics/clock-icons/">clock icons</a> for the full clock set, including the plain clock.</p>
  <h3>Calendars, schedules and events</h3>
  <p>Use ${icon('calendar-plus')} to add an event, ${icon('calendar-check')} for a confirmed booking, ${icon('calendar-x')} to cancel, and ${icon('calendar-user')} for appointments and meetings. See <a href="${up}topics/calendar-icons/">calendar icons</a>, <a href="${up}topics/schedule-icons/">schedule icons</a> and <a href="${up}topics/event-icons/">event icons</a>.</p>
  <h3>Alarms, timers and countdowns</h3>
  <p>Use ${icon('alarm')} and ${icon('alarm-snooze')} in clock and reminder apps, ${icon('timer')} and ${icon('clock-countdown')} for countdowns, ${icon('stopwatch')} for laps, and ${icon('hourglass')} for waiting states. See the <a href="${up}icon/timer/">timer icon</a> and the <a href="${up}icon/alarm/">alarm icon</a>.</p>
  <h2>Download time icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use time icons in code</h2>
  <p>The snippets below use the timer icon and a few related time icons. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/timer.svg" alt="Timer" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button" aria-label="Start timer"><svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M101.7 26.46A6 6 0 0 0 104 38H122V50.19A90 90 0 0 0 38 140A89.96 89.96 0 1 0 163.03 57.08A89.34 89.34 0 0 0 134 50.19V38H152A6 6 0 0 0 154.3 26.46A6 6 0 0 0 152 26H104A6 6 0 0 0 101.7 26.46ZM206 140Q206 172.31 183.15 195.15Q160.31 218 128 218Q95.69 218 72.85 195.15Q50 172.31 50 140Q50 107.69 72.85 84.85Q95.69 62 128 62Q160.31 62 183.15 84.85Q206 107.69 206 140ZM125.02 145.21L167.02 169.21A6 6 0 0 0 175.2 167A54 54 0 0 0 127.95 86A6 6 0 0 0 122 92V140A6 6 0 0 0 125.02 145.21ZM164.71 118.84A41.82 41.82 0 0 1 167.43 155.62L134 136.52V98.35A41.91 41.91 0 0 1 164.71 118.84Z"/></svg></button>`)}
  <h3>React</h3>
  ${code(`import { Timer, Alarm, CalendarClock } from '@icon-monks/react';

export default function ScheduleBar() {
  return (
    <div>
      <button type="button" aria-label="Start timer"><Timer size={24} /></button>
      <button type="button" aria-label="Set alarm"><Alarm size={24} weight="bold" /></button>
      <button type="button" aria-label="Schedule"><CalendarClock size={24} /></button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Timer</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200" aria-label="Start timer">
  <Timer className="size-6 shrink-0" weight="fill" aria-hidden="true" />
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/schedule/page.jsx (a Server Component)
import { CalendarCheck, ClockCounterClockwise, Timer } from '@icon-monks/react';

export default function Schedule() {
  return (
    <ul>
      <li><CalendarCheck size={20} aria-hidden="true" /> Design review <Timer size={20} aria-label="Time left" /></li>
      <li><ClockCounterClockwise size={20} aria-hidden="true" /> Recent activity</li>
    </ul>
  );
}`)}`;
  },
  sports: (list, up) => {
    const names = new Set(list.map((i) => i.name));
    const has = (name) => names.has(name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which sports icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>Show basketball</td><td>Basketball or basketball hoop</td><td>${icon('basketball', 'Basketball')}, ${icon('basketball-hoop', 'Basketball Hoop')}</td></tr>
    <tr><td>Show soccer or football</td><td>Soccer ball, or a soccer field for a venue</td><td>${icon('soccer-ball', 'Soccer Ball')}, ${icon('soccer-field', 'Soccer Field')}</td></tr>
    <tr><td>Show American football</td><td>Football or football helmet</td><td>${icon('football', 'Football')}, ${icon('football-helmet', 'Football Helmet')}</td></tr>
    <tr><td>Show gym or strength training</td><td>Dumbbell or barbell</td><td>${icon('dumbbell', 'Dumbbell')}, ${icon('barbell', 'Barbell')}</td></tr>
    <tr><td>Show running or cardio</td><td>Running person or treadmill</td><td>${icon('person-running', 'Person Running')}, ${icon('treadmill', 'Treadmill')}</td></tr>
    <tr><td>Show swimming or diving</td><td>Swimming person or scuba diver</td><td>${icon('person-swimming', 'Person Swimming')}, ${icon('scuba-diver', 'Scuba Diver')}</td></tr>
    <tr><td>Show winter sports</td><td>Skiing or snowboarding person</td><td>${icon('person-skiing', 'Person Skiing')}, ${icon('person-snowboarding', 'Person Snowboarding')}</td></tr>
    <tr><td>Show a match score or ranking</td><td>Scoreboard or podium</td><td>${icon('scoreboard', 'Scoreboard')}, ${icon('podium', 'Podium')}</td></tr>
    <tr><td>Show a winner</td><td>First place medal</td><td>${icon('medal-first', 'Medal First')}</td></tr>
    <tr><td>Show a board game or chance</td><td>Chess piece or dice</td><td>${icon('chess-knight', 'Chess Knight')}, ${icon('dice-six', 'Dice Six')}</td></tr>
  </tbody></table>
  <p>Keep one sports symbol consistent across a product, and pair every icon-only sports button with an accessible label such as "Basketball" or "Start workout". Read the <a href="${up}guides/accessible-icons/">accessible icons guide</a>.</p>
  <h2>Sports icons in apps and websites</h2>
  <h3>Fitness and workout apps</h3>
  <p>Use ${icon('dumbbell')} and ${icon('barbell')} for strength training, ${icon('treadmill')} and ${icon('exercise-bike')} for cardio machines, ${icon('jump-rope')} and ${icon('yoga')} for home workouts, ${icon('person-running')} for running, and ${icon('protein-shaker')} for nutrition. See <a href="${up}topics/fitness-icons/">fitness icons</a> and <a href="${up}topics/gym-icons/">gym icons</a> for the nearby sets.</p>
  <h3>Scores, leagues and fantasy sports</h3>
  <p>Use ${icon('scoreboard')} for a live score, ${icon('tournament')} for a bracket, ${icon('podium')} for rankings, ${icon('medal-first')} for first place, ${icon('whistle')} for a referee, ${icon('stadium')} for a venue, and ${icon('jersey')} for a team.</p>
  <h3>Games, puzzles and recreation</h3>
  <p>Use ${icon('chess-knight')} and the other chess pieces for board games, ${icon('dice-six')} for chance, ${icon('domino')} and ${icon('tic-tac-toe')} for table games, ${icon('puzzle-cube')} for puzzles, and ${icon('arcade-spaceship')} for arcade play. See <a href="${up}topics/game-icons/">game icons</a> for the nearby set.</p>
  <h2>Download sports icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use sports icons in code</h2>
  <p>The snippets below use the basketball icon and a few related sports icons. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/basketball.svg" alt="Basketball" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button" aria-label="Basketball"><svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M54.86 199.09A5.98 5.98 0 0 0 56.91 201.14A102.06 102.06 0 1 0 26 128A101.92 101.92 0 0 0 54.86 199.09ZM86.44 88.88A101.56 101.56 0 0 0 68.6 60.38A89.48 89.48 0 0 1 122 38.19V122H94.06A101.61 101.61 0 0 0 86.44 88.88ZM134 38.19A89.49 89.49 0 0 1 187.4 60.38A101.6 101.6 0 0 0 161.94 122H134V38.19ZM45.07 92.97A89.62 89.62 0 0 1 60.12 68.9A89.62 89.62 0 0 1 82.04 122H38.19A89.32 89.32 0 0 1 45.07 92.97ZM180.65 93.49A89.59 89.59 0 0 1 195.88 68.9A89.47 89.47 0 0 1 217.81 122H173.96A89.63 89.63 0 0 1 180.65 93.49ZM75.35 162.51A89.59 89.59 0 0 1 60.12 187.1A89.47 89.47 0 0 1 38.19 134H82.04A89.63 89.63 0 0 1 75.35 162.51ZM122 217.81A89.49 89.49 0 0 1 68.6 195.62A101.6 101.6 0 0 0 94.06 134H122V217.81ZM169.56 167.12A101.56 101.56 0 0 0 187.4 195.62A89.48 89.48 0 0 1 134 217.81V134H161.94A101.61 101.61 0 0 0 169.56 167.12ZM210.93 163.03A89.62 89.62 0 0 1 195.88 187.1A89.62 89.62 0 0 1 173.96 134H217.81A89.32 89.32 0 0 1 210.93 163.03Z"/></svg></button>`)}
  <h3>React</h3>
  ${code(`import { Basketball, BasketballHoop, SoccerBall } from '@icon-monks/react';

export default function SportsBar() {
  return (
    <div>
      <button type="button" aria-label="Basketball"><Basketball size={24} /></button>
      <button type="button" aria-label="Basketball hoop"><BasketballHoop size={24} weight="bold" /></button>
      <button type="button" aria-label="Soccer"><SoccerBall size={24} /></button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Basketball</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200" aria-label="Basketball">
  <Basketball className="size-6 shrink-0" weight="fill" aria-hidden="true" />
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/sports/page.jsx (a Server Component)
import { Basketball, PersonRunning, Scoreboard } from '@icon-monks/react';

export default function Sports() {
  return (
    <ul>
      <li><Basketball size={20} aria-hidden="true" /> Game night <Scoreboard size={20} aria-label="Score" /></li>
      <li><PersonRunning size={20} aria-hidden="true" /> Morning run</li>
    </ul>
  );
}`)}`;
  },
};
const TOPIC_AFTER = {
  'sparkle-icons': (n, members, up) => `<p>For AI agents, robots, chatbots and AI product logos, see the full <a href="${up}topics/ai-icons/">AI icons</a> set.</p>`,
  'magic-icons': (n, members, up) => `<p>Magic wand and sparkle icons often mark generated content. See <a href="${up}topics/ai-icons/">AI icons</a> for agents, chat assistants, brains and chips.</p>`,
  'chat-icons': (n, members, up) => `<p>For AI chat assistants and agents, see <a href="${up}topics/ai-icons/">AI icons</a>, which includes chat-sparkle, chatbot and ai-agent.</p>`,
  'api-icons': (n, members, up) => `<p>Apps that call AI models can use <a href="${up}topics/ai-icons/">AI icons</a> for agents, model pickers and integration lists.</p>`,
  'ai-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which AI icon to use in your interface</h2>
  <table class="wide"><thead><tr><th>UI pattern</th><th>Use</th><th>Why</th></tr></thead><tbody>
    <tr><td>AI-generated action, such as generate, rewrite or enhance</td><td>${icon('sparkle')} or ${icon('magic-wand')}</td><td>The sparkle is the most common mark for generated content. Use one sparkle style across the product.</td></tr>
    <tr><td>Autonomous or agentic feature</td><td>${icon('ai-agent')}</td><td>A robot head with a sparkle reads as an AI agent that acts on its own.</td></tr>
    <tr><td>Chat assistant or support bot</td><td>${icon('chatbot')} or ${icon('chat-sparkle')}</td><td>A chat bubble shows a conversation, which suits chat panels and support widgets.</td></tr>
    <tr><td>Robot or automation</td><td>${icon('robot')} or ${icon('robot-face')}</td><td>A full robot or robot face suits automation and bot settings.</td></tr>
    <tr><td>AI model, machine learning or research</td><td>${icon('brain-sparkle')}, ${icon('neural-network')} or ${icon('head-circuit')}</td><td>Brain and network symbols suit model pickers, training and research pages.</td></tr>
    <tr><td>AI hardware or on-device AI</td><td>${icon('cpu-sparkle')}</td><td>A chip with a sparkle suits device and performance pages.</td></tr>
    <tr><td>AI writing, code, image, voice or search</td><td>${icon('text-sparkle')}, ${icon('code-sparkle')}, ${icon('image-sparkle')}, ${icon('microphone-sparkle')} or ${icon('magnifying-glass-sparkle')}</td><td>The base shape names the task, and the sparkle marks it as AI.</td></tr>
    <tr><td>Model or tool integrations</td><td>The matching AI product logo</td><td>A logo identifies one product in integration lists and model pickers.</td></tr>
  </tbody></table>
  <p>Keep one AI symbol consistent across a product. If the sparkle marks generated content, use ai-agent for agents and keep the sparkle for generation, so people learn what each mark means.</p>
  <h2>Download AI icons as SVG or PNG</h2>
  <p>Open any icon to download it as SVG in five weights. To pick a size and color and export PNG, WebP or PDF, open it in the <a href="${up}?q=ai">icon browser</a>. SVG files keep a transparent background, and PNG exports from the icon browser can keep it too.</p>
  <h2>Use AI icons in HTML, React, Tailwind CSS and Next.js</h2>
  <p>Install with <code>npm install @icon-monks/react</code>.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/ai-agent.svg" alt="" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button">
  <!-- paste the full contents of svg/regular/sparkle.svg here, and add width="24" height="24" and aria-hidden="true" to its svg tag -->
  Generate with AI
</button>`)}
  <h3>React</h3>
  ${code(`import { AiAgent, Sparkle, Chatbot } from '@icon-monks/react';

export default function AiToolbar() {
  return (
    <div>
      <button type="button"><Sparkle size={20} aria-hidden="true" /> Generate</button>
      <button type="button" aria-label="AI agent"><AiAgent size={24} weight="bold" /></button>
      <button type="button"><Chatbot size={20} aria-hidden="true" /> Ask assistant</button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Sparkle</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-violet-700 dark:text-violet-300">
  <Sparkle className="size-5 shrink-0" weight="fill" aria-hidden="true" />
  Rewrite with AI
</button>`)}
  <h3>Next.js App Router, Server Component</h3>
  ${code(`// app/agents/page.jsx (a Server Component)
import { AiAgent, ChatSparkle, BrainSparkle } from '@icon-monks/react';

export default function Agents() {
  return (
    <ul>
      <li><AiAgent size={20} aria-hidden="true" /> Research agent</li>
      <li><ChatSparkle size={20} aria-hidden="true" /> Support assistant</li>
      <li><BrainSparkle size={20} aria-hidden="true" /> Model settings</li>
    </ul>
  );
}`)}
  <p>React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>. See <a href="${up}guides/nextjs-icons/">Next.js icons</a>, <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a>, <a href="${up}react-icons/">React icons</a> and the <a href="${up}guides/accessible-icons/">accessible icons guide</a>. You can also search icons from an AI coding tool with the <a href="${up}guides/icon-mcp-server/">Icon Monks MCP server</a>.</p>
  <p>Nearby sets include <a href="${up}topics/sparkle-icons/">sparkle icons</a>, <a href="${up}topics/magic-icons/">magic icons</a> and <a href="${up}topics/chat-icons/">chat icons</a>. Open the <a href="${up}icon/ai-agent/">AI agent icon</a>, <a href="${up}icon/sparkle/">sparkle</a>, <a href="${up}icon/chatbot/">chatbot</a> and <a href="${up}icon/robot/">robot</a> pages for SVG and PNG downloads.</p>`;
  },
  'clock-icons': (n, members, up) => `<p>For calendars, alarms, timers and hourglasses in the same set, see the <a href="${up}categories/time/">time icons</a> category.</p>`,
  'calendar-icons': (n, members, up) => `<p>For clocks, alarms, timers and hourglasses in the same set, see the <a href="${up}categories/time/">time icons</a> category.</p>`,
  'cancel-icons': (n, members, up) => `<p>To delete items with a trash can, eraser or backspace key, see <a href="${up}topics/delete-icons/">delete icons</a>.</p>`,
  'keyboard-icons': (n, members, up) => `<p>For backspace and other delete keys, see <a href="${up}topics/delete-icons/">delete icons</a>.</p>`,
  'delete-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which delete icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>Delete an item that can be restored from a trash or recycle bin</td><td>Trash can</td><td>${icon('trash', 'Trash')}, ${icon('trash-arrows', 'Trash Arrows')}</td></tr>
    <tr><td>Delete an item permanently</td><td>Trash can with an x</td><td>${icon('trash-x', 'Trash X')}</td></tr>
    <tr><td>Delete on a schedule</td><td>Trash can with a clock</td><td>${icon('trash-clock', 'Trash Clock')}</td></tr>
    <tr><td>Close or dismiss a dialog, toast or tab</td><td>X mark</td><td>${icon('x', 'X')}, ${icon('x-square', 'X Square')}</td></tr>
    <tr><td>Remove an item from a list, cart or selection</td><td>Minus mark</td><td>${icon('minus', 'Minus')}, ${icon('minus-circle', 'Minus Circle')}</td></tr>
    <tr><td>Erase or clear content</td><td>Eraser or clear mark</td><td>${icon('eraser', 'Eraser')}, ${icon('clear-all', 'Clear All')}</td></tr>
    <tr><td>Delete the character before the cursor</td><td>Backspace key</td><td>${icon('backspace', 'Backspace')}</td></tr>
  </tbody></table>
  <p>Use the trash can when deleted items can be restored, and use an x or minus when the removal happens right away. Keep one delete symbol consistent across a product, and pair every icon-only delete button with an accessible label such as "Delete". Read the <a href="${up}guides/accessible-icons/">accessible icons guide</a>.</p>
  <h2>Delete icons in apps and websites</h2>
  <h3>Lists, tables and file managers</h3>
  <p>Put ${icon('trash')} or ${icon('trash-x')} at the end of a row, in a toolbar or in a context menu. Use ${icon('file-x')}, ${icon('folder-x')} and ${icon('list-x')} when the icon needs to show which kind of item is removed.</p>
  <h3>Trash, restore and scheduled delete</h3>
  <p>Use ${icon('trash-arrow-up')} or ${icon('trash-arrows')} for restore and undelete actions, and ${icon('trash-clock')} for items that delete on a schedule. See ${icon('trash')} for the trash can on its own.</p>
  <h3>Keyboards, editors and notifications</h3>
  <p>Use ${icon('backspace')} and ${icon('backspace-reverse')} on keyboard layouts, ${icon('eraser')} and ${icon('clear-formatting')} in editors, and ${icon('clear-all')} to dismiss every notification. See <a href="${up}topics/keyboard-icons/">keyboard icons</a> and <a href="${up}topics/cancel-icons/">cancel icons</a> for the nearby sets.</p>
  <h2>Download delete icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use delete icons in code</h2>
  <p>The snippets below use the trash icon and a few related marks. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/trash.svg" alt="Delete" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button" aria-label="Delete"><svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M63.95 58H40A6 6 0 0 0 37.7 69.54A6 6 0 0 0 40 70H58.32L66 208.18A22 22 0 0 0 88 230H168A21.97 21.97 0 0 0 190 208.18L197.68 70H216A6 6 0 0 0 218.3 58.46A6 6 0 0 0 216 58H192.05A6.04 6.04 0 0 0 191.93 58H166V48A22 22 0 0 0 144 26H112A22 22 0 0 0 90 48V58H64.07A6.05 6.05 0 0 0 63.95 58ZM102 48A10 10 0 0 1 112 38H144A10 10 0 0 1 154 48V58H102V48ZM178.01 207.67A6 6 0 0 0 178 208A10 10 0 0 1 168 218H88A10 10 0 0 1 78 208A6 6 0 0 0 77.99 207.67L70.34 70H185.66L178.01 207.67ZM112.24 99.76A6 6 0 0 0 102 104V184A6 6 0 0 0 113.54 186.3A6 6 0 0 0 114 184V104A6 6 0 0 0 112.24 99.76ZM152.24 99.76A6 6 0 0 0 142 104V184A6 6 0 0 0 153.54 186.3A6 6 0 0 0 154 184V104A6 6 0 0 0 152.24 99.76Z"/></svg></button>`)}
  <h3>React</h3>
  ${code(`import { Trash, TrashX, X } from '@icon-monks/react';

export default function RowActions() {
  return (
    <div>
      <button type="button" aria-label="Delete"><Trash size={24} /></button>
      <button type="button" aria-label="Delete permanently"><TrashX size={24} weight="bold" /></button>
      <button type="button" aria-label="Close"><X size={24} /></button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Trash</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200" aria-label="Delete">
  <Trash className="size-6 shrink-0" weight="fill" aria-hidden="true" />
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/files/page.jsx (a Server Component)
import { FileX, FolderX, Trash } from '@icon-monks/react';

export default function Files() {
  return (
    <ul>
      <li><FileX size={20} aria-hidden="true" /> report.pdf <Trash size={20} aria-label="Delete report.pdf" /></li>
      <li><FolderX size={20} aria-hidden="true" /> archive <Trash size={20} aria-label="Delete archive" /></li>
    </ul>
  );
}`)}`;
  },
  'google-icons': (n, members, up) => `<p>For compatibility tables, see the rest of the <a href="${up}topics/browser-icons/">browser icons</a>, with browser windows and nine browser logos.</p>`,
  'bookmark-icons': (n, members, up) => `<p>Bookmark controls often sit in browser toolbars. See <a href="${up}topics/browser-icons/">browser icons</a> for tabs, windows and address controls.</p>`,
  'link-icons': (n, members, up) => `<p>For web addresses inside a browser toolbar, pair these with <a href="${up}topics/browser-icons/">browser icons</a>.</p>`,
  'globe-icons': (n, members, up) => `<p>When a control opens a web browser, use one of the <a href="${up}topics/browser-icons/">browser window icons</a>.</p>`,
  'operating-system-icons': (n, members, up) => `<p>Compatibility and download pages can also use <a href="${up}topics/browser-icons/">browser icons</a> to show supported browsers.</p>`,
  'browser-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which browser icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>A browser in general, or a browser window in a mockup</td><td>Browser-window UI icon</td><td>${icon('browser', 'Browser')}, ${icon('browser-tabs', 'Tabs')}</td></tr>
    <tr><td>The internet or language settings</td><td>Globe icon</td><td><a href="${up}icon/globe/">Globe</a></td></tr>
    <tr><td>A specific browser app in a compatibility table or download page</td><td>Browser logo with its name</td><td>${icon('google-chrome-logo', 'Google Chrome logo')}, ${icon('safari-logo', 'Safari logo')}, ${icon('firefox-logo', 'Firefox logo')}</td></tr>
    <tr><td>The small icon that identifies a website in its tab</td><td>The website's own favicon</td><td>${icon('favicon', 'Favicon icon')}, for labeling a favicon setting</td></tr>
  </tbody></table>
  <p>A favicon belongs to a website and appears in the browser tab, bookmarks and sometimes search results. To add one to a website, put a link element in the page head, for example <code>&lt;link rel="icon" href="/favicon.svg" type="image/svg+xml"&gt;</code>.</p>
  <p>Nearby sets include <a href="${up}topics/web-icons/">web icons</a> and <a href="${up}topics/window-icons/">window icons</a>.</p>
  <h2>Browser icons in apps and websites</h2>
  <h3>In-app browsers and tabs</h3>
  <p>Use ${icon('browser-plus')} for a new tab, ${icon('tab-x')} or ${icon('browser-x')} to close a tab or window, ${icon('browser-refresh')} to reload, and ${icon('link-copy')} to copy the address. Pair every icon-only control with an accessible label and read the <a href="${up}guides/accessible-icons/">accessible icons guide</a>.</p>
  <h3>Bookmarks, extensions and privacy</h3>
  <p>Use ${icon('bookmark-plus')}, ${icon('puzzle-piece')} and ${icon('incognito')} for saved pages, extensions and private browsing. See <a href="${up}topics/bookmark-icons/">bookmark icons</a> and <a href="${up}topics/privacy-icons/">privacy icons</a> for the nearby sets.</p>
  <h3>Compatibility tables and download pages</h3>
  <p>Show the nine browser logos with their names: ${icon('google-chrome-logo', 'Google Chrome')}, ${icon('safari-logo', 'Safari')}, ${icon('firefox-logo', 'Firefox')}, ${icon('microsoft-edge-logo', 'Microsoft Edge')}, ${icon('brave-logo', 'Brave')}, ${icon('opera-logo', 'Opera')}, ${icon('opera-gx-logo', 'Opera GX')}, ${icon('arc-browser-logo', 'Arc')} and ${icon('tor-logo', 'Tor Browser')}. Use ${icon('browser-check')}, ${icon('browser-warning')} and ${icon('browser-prohibit')} for supported, warning and blocked states, with a visible text label beside each.</p>
  <h2>Download browser icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use browser icons in code</h2>
  <p>The snippets below use the browser icon and a few related marks. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/browser.svg" alt="Browser" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button">
  <svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M34 63V193A22 22 0 0 0 56 215H200A22 22 0 0 0 222 193V63A22 22 0 0 0 200 41H56A22 22 0 0 0 34 63ZM46 63A10 10 0 0 1 56 53H200A10 10 0 0 1 210 63V100H46V63ZM69 83.25C72.45 83.25 75.25 80.45 75.25 77C75.25 73.55 72.45 70.75 69 70.75C65.55 70.75 62.75 73.55 62.75 77C62.75 80.45 65.55 83.25 69 83.25ZM101.76 72.76A6 6 0 0 0 106 83H187A6 6 0 0 0 189.3 71.46A6 6 0 0 0 187 71H106A6 6 0 0 0 101.76 72.76ZM210 193A10 10 0 0 1 200 203H56A10 10 0 0 1 46 193V112H210V193Z"/></svg>
  Web browser
</button>`)}
  <p>Tailwind CSS in plain HTML is also possible by adding <code>class="size-6"</code> to the inline SVG above.</p>
  <h3>React</h3>
  ${code(`import { Browser, BrowserTabs, GoogleChromeLogo } from '@icon-monks/react';

export default function BrowserToolbar() {
  return (
    <div>
      <Browser size={24} aria-label="Browser" />
      <BrowserTabs size={24} weight="bold" aria-label="Tabs" />
      <span><GoogleChromeLogo size={20} aria-hidden="true" /> Google Chrome</span>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Browser</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200">
  <Browser className="size-6 shrink-0" weight="fill" aria-hidden="true" />
  Web browser
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. It is a sample list of supported browsers. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/supported-browsers/page.jsx (a Server Component)
import { BrowserCheck, GoogleChromeLogo, SafariLogo, FirefoxLogo } from '@icon-monks/react';

export default function SupportedBrowsers() {
  return (
    <ul>
      <li><GoogleChromeLogo size={20} aria-hidden="true" /> Google Chrome <BrowserCheck size={20} aria-hidden="true" /> Supported</li>
      <li><SafariLogo size={20} aria-hidden="true" /> Safari <BrowserCheck size={20} aria-hidden="true" /> Supported</li>
      <li><FirefoxLogo size={20} aria-hidden="true" /> Firefox <BrowserCheck size={20} aria-hidden="true" /> Supported</li>
    </ul>
  );
}`)}`;
  },
  'database-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Database icons in diagrams and architecture</h2>
  <p>Database icons mark stores, relations and data movement in diagrams. Keep one weight across the drawing so the symbols read as one set. This page lists ${n} database icons.</p>
  <h3>Database diagrams and ER diagrams</h3>
  <p>Use the ${icon('database', 'database icon')} as the data store in a database diagram or ER diagram. Pair it with ${icon('relation-one-to-one')} for a one to one relationship, ${icon('relation-one-to-many')} for a one to many relationship, and ${icon('relation-many-to-many')} for a many to many relationship.</p>
  <h3>Architecture and infrastructure diagrams</h3>
  <p>Architecture diagrams place a data store next to compute and storage. Use ${icon('database')} for a local or self-hosted store, ${icon('cloud-database')} for a hosted cloud database, and ${icon('database-network')} for a distributed database. Pair those marks with <a href="${up}topics/server-icons/">server icons</a>, <a href="${up}topics/storage-icons/">storage icons</a> and <a href="${up}topics/cloud-icons/">cloud icons</a>.</p>
  <h3>Process flows</h3>
  <p>When a process moves data between steps, place the <a href="${up}icon/flowchart/">flowchart icon</a> next to the database icons. The flowchart mark stands for the flow chart, and the database marks stand for the stores the process reads and writes.</p>
  <h2>Database icons in admin panels and dashboards</h2>
  <p>Admin panels and dashboards use database icons to label data sources, status badges, backup and sync controls, SQL query tabs and table views. Use ${icon('database')} on a data source row. Use ${icon('database-check')}, ${icon('database-warning')} and ${icon('database-slash')} as status badges. Use ${icon('database-backup')} and ${icon('database-sync')} on maintenance controls. Use ${icon('file-sql')} and ${icon('database-code')} on SQL query tabs. Pair table views with <a href="${up}topics/table-icons/">table icons</a>.</p>
  <h2>Use database icons in code</h2>
  <p>The snippets below use the database icon and a few related marks. Swap in any other name from the groups above. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML and SVG</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/database.svg" alt="Database" width="24" height="24">`)}
  <h3>React</h3>
  ${code(`import { Database, RelationOneToMany } from '@icon-monks/react';\n\n<Database size={24} />\n<RelationOneToMany size={24} weight="bold" />`)}
  <h3>Tailwind CSS</h3>
  ${code(`<Database className="size-6 text-slate-700" weight="fill" />`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. The icons render to SVG in the server HTML.</p>
  ${code(`import { Database, DatabaseBackup } from '@icon-monks/react';\n\nexport default function DataSources() {\n  return (\n    <ul>\n      <li><Database size={20} /> Primary database</li>\n      <li><DatabaseBackup size={20} /> Backups</li>\n    </ul>\n  );\n}`)}`;
  },
  'medical-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const names = (xs) => xs.filter(has).map((name) => `<a href="${up}icon/${name}/">${name}</a>`).join(', ');
    return `<h2>What are medical icons used for?</h2>
  <p>Medical icons mark care, records, treatment and places in a health product. Keep one weight across a clinic screen, a pharmacy flow and a patient chart. This page lists ${n} medical icons.</p>
  <h3>Appointments and clinics</h3>
  <p>Booking screens use place and people icons so a patient can see where to go and who they will meet. Pair ${names(['hospital', 'clinic', 'doctor', 'nurse', 'patient', 'hospital-bed'])} on appointment lists and clinician profiles.</p>
  <h3>Records and reports</h3>
  <p>Patient records and lab results need document icons that read as medical files. Use ${names(['medical-report', 'file-medical', 'folder-medical', 'clipboard-pulse', 'medical-id'])} in record lists and chart headers.</p>
  <h3>Treatment and first aid</h3>
  <p>Treatment screens cover exams, procedures and home first aid. Use ${names(['syringe', 'first-aid', 'first-aid-kit', 'stethoscope', 'scalpel', 'bandaids'])} on visit summaries and emergency instructions.</p>
  <h3>Pharmacy and medication</h3>
  <p>Pharmacy screens show where to fill a prescription and how to take a dose. Use ${names(['pharmacy', 'pill', 'prescription', 'medicine-bottle', 'pill-clock'])} on refill reminders and medication lists.</p>
  <h3>Monitoring and specialty care</h3>
  <p>Vitals, dental, imaging and mobility screens each need a clear symbol. Use ${names(['heartbeat', 'blood-pressure', 'tooth', 'lungs', 'x-ray', 'wheelchair'])} on dashboards and specialty menus.</p>
  <h3>Telehealth and messages</h3>
  <p>Telehealth chats need a medical message mark that still matches the rest of the chat UI. Use ${names(['chat-medical', 'face-mask', 'thermometer'])} on consult threads and visit reminders.</p>
  <table class="wide"><thead><tr><th>Screen</th><th>Suggested icons</th></tr></thead><tbody>
    <tr><td>Appointments and clinics</td><td>hospital, clinic, doctor, nurse, patient, hospital-bed</td></tr>
    <tr><td>Records and reports</td><td>medical-report, file-medical, folder-medical, clipboard-pulse</td></tr>
    <tr><td>Treatment and first aid</td><td>syringe, first-aid, first-aid-kit, stethoscope, scalpel</td></tr>
    <tr><td>Pharmacy and medication</td><td>pharmacy, pill, prescription, medicine-bottle, pill-clock</td></tr>
    <tr><td>Emergency and ambulance</td><td>ambulance, stretcher, defibrillator, medical-cross</td></tr>
    <tr><td>Telehealth and messages</td><td>chat-medical, face-mask, thermometer</td></tr>
  </tbody></table>
  <h2>Use medical icons in your code</h2>
  <p>The snippets below use the nurse icon. Swap in any other name from the grid. Setup steps are on the <a href="${up}react-icons/">React</a>, <a href="${up}web-components/">web components</a>, <a href="${up}flutter-icons/">Flutter</a>, <a href="${up}swiftui-icons/">SwiftUI</a> and <a href="${up}jetpack-compose-icons/">Jetpack Compose</a> pages.</p>
  <h3>React</h3>
  ${code(`import { Nurse } from '@icon-monks/react';\n\n<Nurse size={24} />`)}
  <h3>HTML web component</h3>
  ${code(`<icon-monks name="nurse" size="24"></icon-monks>`)}
  <h3>Flutter</h3>
  ${code(`Icon(IconMonks.nurse)`)}
  <h3>SwiftUI</h3>
  ${code(`Image(iconMonks: .nurse)`)}
  <h3>Jetpack Compose</h3>
  ${code(`Icon(IconMonks.Regular.Nurse, contentDescription = null)`)}
  <h2>Choose a weight</h2>
  <p>Match the weight to the size and the job. The <a href="${up}guides/choose-icon-weight/">icon weight guide</a> covers the full set. Regular is the default for 24 px interface icons. Bold holds up at 16 px. Light suits large display sizes. Fill marks a selected state. Duotone adds a soft tint for empty states and illustrations.</p>
  <p>See the full <a href="${up}categories/health/">health icons</a> category, plus <a href="${up}topics/emergency-icons/">emergency icons</a> and <a href="${up}topics/heart-icons/">heart icons</a>. Read the <a href="${up}license/">MIT license</a> for reuse terms.</p>`;
  },
  'glass-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const names = (xs) => xs.filter(has).map((name) => `<a href="${up}icon/${name}/">${name}</a>`).join(', ');
    const mag = members.filter((i) => i.name.includes('magnifying-glass')).length;
    return `<h2>Glassware icons</h2>
  <p>Glassware icons draw drinking glasses, wine glasses and other glass objects. Use them on restaurant menus, bar sites, drink delivery apps and hydration trackers. This page lists ${n} glass icons, with the glassware and glass object icons first in the grid.</p>
  <h3>Drinking glasses and tumblers</h3>
  <p>Everyday drink screens use a tumbler or a water glass. Pair ${names(['glass', 'glass-water', 'glass-half', 'glass-tea', 'glass-slash'])} on menus, water logs and empty states.</p>
  <h3>Wine, beer and cocktails</h3>
  <p>Bar and event screens need stemware and toast marks. Use ${names(['wine', 'gin-glass', 'pint-glass', 'juice', 'champagne', 'cheers', 'martini', 'goblet', 'brandy'])} for drink lists, happy hour cards and celebration screens.</p>
  <h3>Lab glass, packaging and windows</h3>
  <p>Science, shipping and home screens use other glass objects. Use ${names(['beaker', 'glass-broken', 'glass-fragile', 'window'])} for lab tools, fragile labels and window controls.</p>
  <p>See <a href="${up}topics/drink-icons/">drink icons</a> and <a href="${up}topics/water-icons/">water icons</a> for nearby sets. Food icons live in the <a href="${up}categories/food/">food</a> category, and packaging marks such as glass-broken sit with <a href="${up}categories/objects/">objects icons</a>.</p>
  <h2>Magnifying glass icons for search</h2>
  <p>${mag} of the ${n} icons on this page are magnifying glass icons for search, find and inspect actions. They stay here because their names include glass. For a search-focused set, open <a href="${up}topics/search-icons/">search icons</a>.</p>`;
  },
  'mobile-icons': (n, members, up) => `<h2>Use mobile icons in a native Apple app</h2>
  <p>Use these icons in a native Apple app with <a href="${up}swiftui-icons/">SwiftUI icons</a>.</p>`,
  'apple-icons': (n, members, up) => `<h2>Use apple icons in an iOS or macOS app</h2>
  <p>Use these icons in an iOS or macOS app with <a href="${up}swiftui-icons/">SwiftUI icons</a>.</p>`,
  'social-media-icons': (n, members, up) => {
    const labels = members.slice(0, 12).map((i) => brandDisplay(i.name));
    return `<h2>Where to use social media icons</h2>
  <p>Social media icons mark a profile, a share action or a contact link. Single-color marks sit cleanly next to interface icons, so a footer, a share menu and a bio page can use the same weight as the rest of the product. This page lists ${n} social and messaging icons, starting with ${esc(labels.slice(0, 5).join(', '))} and ${esc(labels[5] || labels[labels.length - 1])}.</p>
  <h3>Website footers and contact pages</h3>
  <p>Footers and contact pages usually show a short row of profile links. Use facebook-logo, instagram-logo, linkedin-logo, youtube-logo, tiktok-logo, x-logo and whatsapp-logo when those accounts exist. Keep one size and one weight across the row so the marks line up with the surrounding text.</p>
  <h3>Share menus</h3>
  <p>Share menus send a page to a network or a messaging app. Pair facebook-logo, x-logo, linkedin-logo, whatsapp-logo, telegram-logo and messenger-logo with the share-network and link icons from the rest of the library. Give each icon button an accessible name, such as Share on LinkedIn.</p>
  <h3>Author bios and link pages</h3>
  <p>Author bios, speaker pages and link-in-bio screens list the places a person publishes. Use instagram-logo, youtube-logo, tiktok-logo, reddit-logo, discord-logo and threads-logo next to the author name.</p>
  <table class="wide"><thead><tr><th>Screen</th><th>Suggested icons</th></tr></thead><tbody>
    <tr><td>Website footer</td><td>facebook-logo, instagram-logo, linkedin-logo, youtube-logo, x-logo</td></tr>
    <tr><td>Share menu</td><td>facebook-logo, x-logo, linkedin-logo, whatsapp-logo, telegram-logo</td></tr>
    <tr><td>Author bio or link page</td><td>instagram-logo, youtube-logo, tiktok-logo, reddit-logo, discord-logo</td></tr>
    <tr><td>Messaging and community</td><td>whatsapp-logo, messenger-logo, telegram-logo, discord-logo, signal-logo</td></tr>
  </tbody></table>
  <h2>Use social media icons in your code</h2>
  <p>Each social media icon uses the same package names as the rest of Icon Monks. The snippets below use facebook-logo. Swap in any other name from the grid. Setup steps are on the <a href="${up}react-icons/">React</a>, <a href="${up}web-components/">web components</a>, <a href="${up}flutter-icons/">Flutter</a>, <a href="${up}swiftui-icons/">SwiftUI</a> and <a href="${up}jetpack-compose-icons/">Jetpack Compose</a> pages.</p>
  <h3>React</h3>
  ${code(`import { FacebookLogo } from '@icon-monks/react';\n\n<FacebookLogo size={24} />`)}
  <h3>HTML web component</h3>
  ${code(`<icon-monks name="facebook-logo" size="24"></icon-monks>`)}
  <h3>Flutter</h3>
  ${code(`Icon(IconMonks.facebookLogo)`)}
  <h3>SwiftUI</h3>
  ${code(`Image(iconMonks: .facebookLogo)`)}
  <h3>Jetpack Compose</h3>
  ${code(`Icon(IconMonks.Regular.FacebookLogo, contentDescription = null)`)}
  <h2>Brand logos and trademarks</h2>
  <p>The drawings on this page are MIT licensed and free for personal and commercial use. Brand names and logos remain trademarks of their owners, so follow each brand's guidelines. These icons are single-color marks for interfaces. For an official full-color logo, use the brand's own assets. See the <a href="${up}license/">MIT license</a> for reuse terms.</p>
  <p>Related topics include <a href="${up}topics/share-icons/">share icons</a>, <a href="${up}topics/community-icons/">community icons</a> and <a href="${up}topics/chat-icons/">chat icons</a>. The full logo set lives in the <a href="${up}categories/brands/">brand logos</a> category. Download SVG files from the <a href="${up}svg-icons/">SVG icons</a> page.</p>`;
  },
  'streaming-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which streaming icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>Show a live stream or broadcast in general</td><td>Broadcast symbol</td><td>${icon('broadcast', 'Broadcast')}</td></tr>
    <tr><td>Show a named video streaming service</td><td>That service's logo</td><td>${icon('netflix-logo', 'Netflix logo')}, ${icon('prime-video-logo', 'Prime Video logo')}</td></tr>
    <tr><td>Show a named music streaming service</td><td>That service's logo</td><td>${icon('spotify-logo', 'Spotify logo')}, ${icon('apple-music-logo', 'Apple Music logo')}</td></tr>
    <tr><td>Show live streaming or gaming streams</td><td>Twitch or Kick logo</td><td>${icon('twitch-logo', 'Twitch logo')}, ${icon('kick-logo', 'Kick logo')}</td></tr>
    <tr><td>Show a podcast</td><td>Podcast microphone</td><td>${icon('podcast', 'Podcast')}</td></tr>
    <tr><td>Show casting to a TV</td><td>Chromecast logo</td><td>${icon('chromecast-logo', 'Chromecast logo')}</td></tr>
    <tr><td>Show recording or producing a stream</td><td>OBS logo</td><td>${icon('obs-logo', 'OBS logo')}</td></tr>
    <tr><td>Show data or event streaming</td><td>Kafka logo</td><td>${icon('kafka-logo', 'Kafka logo')}</td></tr>
  </tbody></table>
  <p>Keep one streaming symbol consistent across a product, and pair every icon-only streaming button with an accessible label such as "Watch live". Read the <a href="${up}guides/accessible-icons/">accessible icons guide</a>.</p>
  <h2>Streaming icons in apps and websites</h2>
  <h3>Watch and listen buttons and link pages</h3>
  <p>Use ${icon('netflix-logo')} or ${icon('prime-video-logo')} on a watch button, ${icon('spotify-logo')} or ${icon('apple-music-logo')} on a listen button, and ${icon('youtube-logo')} on a video link. See <a href="${up}topics/video-icons/">video icons</a> and <a href="${up}topics/music-icons/">music icons</a> for the nearby sets.</p>
  <h3>Live streaming and creator tools</h3>
  <p>Use ${icon('broadcast')} for a live stream in general, ${icon('twitch-logo')} or ${icon('kick-logo')} for a named live platform, ${icon('obs-logo')} for recording or producing a stream, and ${icon('chromecast-logo')} for casting to a TV. See <a href="${up}topics/broadcast-icons/">broadcast icons</a> for the nearby set.</p>
  <h3>Podcasts and audio apps</h3>
  <p>Use ${icon('podcast')} for podcasts and audio shows, and ${icon('spotify-logo')} or ${icon('apple-music-logo')} when the app links to a music service. See <a href="${up}topics/audio-icons/">audio icons</a> for microphones, headphones and speakers.</p>
  <h2>Download streaming icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use streaming icons in code</h2>
  <p>The snippets below use the broadcast icon and a few related streaming icons. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/broadcast.svg" alt="Live stream" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button" aria-label="Watch live"><svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M56.67 197.99A6 6 0 0 0 61.47 188Q38.55 162.38 38.55 128Q38.55 93.62 61.47 68A6 6 0 0 0 54.4 58.59A6 6 0 0 0 52.53 60Q26.55 89.04 26.55 128Q26.55 166.96 52.53 196A6 6 0 0 0 56.67 197.99ZM199.33 58.01A6 6 0 0 0 194.53 68Q217.45 93.62 217.45 128Q217.45 162.38 194.53 188A6 6 0 0 0 201.6 197.41A6 6 0 0 0 203.47 196Q229.45 166.96 229.45 128Q229.45 89.04 203.47 60A6 6 0 0 0 199.33 58.01ZM170.38 85.01A6 6 0 0 0 165.5 94.96A50 50 0 0 1 165.5 161.04A6 6 0 0 0 172.64 170.39A6 6 0 0 0 174.5 168.96A62 62 0 0 0 174.5 87.04A6 6 0 0 0 170.38 85.01ZM85.62 170.99A6 6 0 0 0 90.5 161.04A50 50 0 0 1 90.5 94.96A6 6 0 0 0 83.36 85.61A6 6 0 0 0 81.5 87.04A62 62 0 0 0 81.5 168.96A6 6 0 0 0 85.62 170.99ZM128 152A24 24 0 1 0 111.03 144.97A24 24 0 0 0 128 152ZM128 116A12 12 0 1 1 119.51 119.51A12 12 0 0 1 128 116Z"/></svg></button>`)}
  <h3>React</h3>
  ${code(`import { Broadcast, Podcast, TwitchLogo } from '@icon-monks/react';

export default function LiveBar() {
  return (
    <div>
      <button type="button" aria-label="Watch live"><Broadcast size={24} /></button>
      <button type="button" aria-label="Podcast"><Podcast size={24} weight="bold" /></button>
      <button type="button" aria-label="Twitch"><TwitchLogo size={24} /></button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>Broadcast</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200" aria-label="Watch live">
  <Broadcast className="size-6 shrink-0" weight="fill" aria-hidden="true" />
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/live/page.jsx (a Server Component)
import { Broadcast, Podcast, YoutubeLogo } from '@icon-monks/react';

export default function Live() {
  return (
    <ul>
      <li><Broadcast size={20} aria-hidden="true" /> Live now <Broadcast size={20} aria-label="Watch live" /></li>
      <li><Podcast size={20} aria-hidden="true" /> New episode</li>
      <li><YoutubeLogo size={20} aria-hidden="true" /> Watch on YouTube</li>
    </ul>
  );
}`)}`;
  },
  'file-type-icons': (n, members, up) => {
    const has = (name) => members.some((i) => i.name === name);
    const icon = (name, label) => has(name) ? `<a href="${up}icon/${name}/">${label || name}</a>` : (label || name);
    return `<h2>Which file type icon should you use?</h2>
  <p>Use the table below.</p>
  <table class="wide"><thead><tr><th>Need</th><th>Use</th><th>Example</th></tr></thead><tbody>
    <tr><td>Show a PDF document</td><td>PDF file</td><td>${icon('file-pdf', 'File Pdf')}</td></tr>
    <tr><td>Show a Word document or plain text</td><td>DOC or TXT file</td><td>${icon('file-doc', 'File Doc')}, ${icon('file-txt', 'File Txt')}</td></tr>
    <tr><td>Show a spreadsheet</td><td>XLS or CSV file</td><td>${icon('file-xls', 'File Xls')}, ${icon('file-csv', 'File Csv')}</td></tr>
    <tr><td>Show slides</td><td>PPT or Keynote file</td><td>${icon('file-ppt', 'File Ppt')}, ${icon('file-key', 'File Key')}</td></tr>
    <tr><td>Show a photo or image</td><td>JPG, PNG or SVG file</td><td>${icon('file-jpg', 'File Jpg')}, ${icon('file-png', 'File Png')}, ${icon('file-svg', 'File Svg')}</td></tr>
    <tr><td>Show audio or video</td><td>MP3 or MP4 file</td><td>${icon('file-mp3', 'File Mp3')}, ${icon('file-mp4', 'File Mp4')}</td></tr>
    <tr><td>Show source code</td><td>JS, TS or PY file</td><td>${icon('file-js', 'File Js')}, ${icon('file-ts', 'File Ts')}, ${icon('file-py', 'File Py')}</td></tr>
    <tr><td>Show data or settings</td><td>JSON, XML or YML file</td><td>${icon('file-json', 'File Json')}, ${icon('file-yml', 'File Yml')}</td></tr>
    <tr><td>Show a compressed archive</td><td>ZIP or 7Z file</td><td>${icon('file-zip', 'File Zip')}, ${icon('file-7z', 'File 7z')}</td></tr>
    <tr><td>Show a font</td><td>TTF, OTF or WOFF file</td><td>${icon('file-ttf', 'File Ttf')}, ${icon('file-woff', 'File Woff')}</td></tr>
  </tbody></table>
  <p>Use the same file type icon style across a list, and add the file name or extension as text next to the icon so the format is clear without color.</p>
  <h2>File type icons in apps and websites</h2>
  <h3>File managers and document lists</h3>
  <p>Use ${icon('file-pdf')}, ${icon('file-doc')} and ${icon('file-txt')} in a document list, ${icon('file-xls')} and ${icon('file-csv')} for spreadsheets, and ${icon('file-zip')} for an archive. See <a href="${up}topics/document-icons/">document icons</a> and <a href="${up}topics/folder-icons/">folder icons</a> for the nearby sets.</p>
  <h3>Upload and download screens</h3>
  <p>Show ${icon('file-jpg')}, ${icon('file-png')} or ${icon('file-svg')} next to an image upload, ${icon('file-mp3')} or ${icon('file-mp4')} next to media, and ${icon('file-zip')} or ${icon('file-7z')} next to a compressed download. Pair each icon with the file name so the format is clear.</p>
  <h3>Code editors and developer tools</h3>
  <p>Use ${icon('file-js')}, ${icon('file-ts')}, ${icon('file-py')} and ${icon('file-html')} in a file tree, ${icon('file-json')} and ${icon('file-yml')} for data and settings, and ${icon('file-sql')} for a database script. See <a href="${up}topics/code-icons/">code icons</a> for the nearby set.</p>
  <h2>Download file type icons as SVG or PNG</h2>
  <p>Open any icon page to download SVG in Light, Regular, Bold, Fill or Duotone. Open the icon in the icon browser to choose a size and color and export PNG, WebP or PDF. Use SVG for websites and apps that scale the icon. Use PNG for slides, documents and other places that need an image file. See the <a href="${up}guides/use-icons-in-figma/">Figma guide</a> and the guide to <a href="${up}guides/change-icon-color-and-size/">change icon color and size</a>.</p>
  <h2>Use file type icons in code</h2>
  <p>The snippets below use the PDF file icon and a few related file type icons. Swap in any other name from the groups above. Install with <code>npm install @icon-monks/react</code>. Setup steps are on the <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> pages.</p>
  <h3>HTML</h3>
  ${code(`<img src="https://www.iconmonks.co/svg/regular/file-pdf.svg" alt="PDF file" width="24" height="24">`)}
  <h3>Inline SVG</h3>
  ${code(`<button type="button" aria-label="PDF file"><svg width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M51.76 132.24A6 6 0 0 0 62 128V38H146V80A6 6 0 0 0 152 86H194V128A6 6 0 0 0 205.54 130.3A6 6 0 0 0 206 128V80A6 6 0 0 0 204.24 75.76L156.24 27.76A6 6 0 0 0 152 26H56A6 6 0 0 0 50 32V128A6 6 0 0 0 51.76 132.24ZM158 74V46.49L185.51 74H158ZM106.76 155.76A6 6 0 0 0 105 160V224A6 6 0 0 0 111 230H125.95A28.75 28.75 0 0 0 155 201V183.05A28.75 28.75 0 0 0 126 154H111A6 6 0 0 0 106.76 155.76ZM40.76 228.24A6 6 0 0 0 51 224V201H62A23.5 23.5 0 0 0 78.62 160.88A23.5 23.5 0 0 0 62 154H45A6 6 0 0 0 39 160V224A6 6 0 0 0 40.76 228.24ZM215.24 164.24A6 6 0 0 0 211 154H181A6 6 0 0 0 175 160V224A6 6 0 0 0 186.54 226.3A6 6 0 0 0 187 224V198H205A6 6 0 0 0 207.3 186.46A6 6 0 0 0 205 186H187V166H211A6 6 0 0 0 215.24 164.24ZM143 182.95V201A16.8 16.8 0 0 1 126.05 218H117V166H126A16.8 16.8 0 0 1 143 182.95ZM70.13 169.37A11.5 11.5 0 0 1 62 189H51V166H62A11.5 11.5 0 0 1 70.13 169.37Z"/></svg></button>`)}
  <h3>React</h3>
  ${code(`import { FilePdf, FileDoc, FileZip } from '@icon-monks/react';

export default function FileList() {
  return (
    <div>
      <button type="button" aria-label="PDF file"><FilePdf size={24} /></button>
      <button type="button" aria-label="Word document"><FileDoc size={24} weight="bold" /></button>
      <button type="button" aria-label="ZIP archive"><FileZip size={24} /></button>
    </div>
  );
}`)}
  <h3>Tailwind CSS</h3>
  <p>Import <code>FilePdf</code> from <code>@icon-monks/react</code>.</p>
  ${code(`<button type="button" className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200" aria-label="PDF file">
  <FilePdf className="size-6 shrink-0" weight="fill" aria-hidden="true" />
</button>`)}
  <h3>Next.js</h3>
  <p>This App Router example is a Server Component. React icons work in Server Components from version 0.4.3 and need no <code>'use client'</code>.</p>
  ${code(`// app/files/page.jsx (a Server Component)
import { FilePdf, FileDoc, FileZip } from '@icon-monks/react';

export default function Files() {
  return (
    <ul>
      <li><FilePdf size={20} aria-hidden="true" /> report.pdf</li>
      <li><FileDoc size={20} aria-hidden="true" /> notes.doc</li>
      <li><FileZip size={20} aria-hidden="true" /> archive.zip</li>
    </ul>
  );
}`)}`;
  },
};
appendAfter(TOPIC_AFTER, 'fitness-icons', (n, members, up) => `<p>For balls, courts, water sports, winter sports and games in the same library, see <a href="${up}categories/sports/">sports icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'gym-icons', (n, members, up) => `<p>For sports, fitness and game icons beyond the gym, see <a href="${up}categories/sports/">sports icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'game-icons', (n, members, up) => `<p>For chess, dice, cards and sports equipment in one category, see <a href="${up}categories/sports/">sports icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'broadcast-icons', (n, members, up) => `<p>For streaming service logos, the broadcast symbol and podcast icons together, see <a href="${up}topics/streaming-icons/">streaming icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'video-icons', (n, members, up) => `<p>For video and live streaming service logos, see <a href="${up}topics/streaming-icons/">streaming icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'music-icons', (n, members, up) => `<p>For music streaming service logos, see <a href="${up}topics/streaming-icons/">streaming icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'document-icons', (n, members, up) => `<p>For icons labeled with a file extension, such as PDF, ZIP and MP3, see <a href="${up}topics/file-type-icons/">file type icons</a>.</p>`);
appendAfter(TOPIC_AFTER, 'folder-icons', (n, members, up) => `<p>For file type icons used in file lists and upload screens, see <a href="${up}topics/file-type-icons/">file type icons</a>.</p>`);
// Topics the homepage lists first: the ones people search for most, ahead of the biggest sets.
const FEATURED_TOPICS = ['database-icons', 'hand-icons', 'glass-icons', 'delete-icons', 'animation-icons', 'office-icons', 'gear-icons', 'bank-icons',
  'browser-icons', 'cloud-icons', 'eye-icons', 'star-icons', 'clock-icons', 'focus-icons', 'keyboard-icons', 'wallet-icons', 'ai-icons', 'money-icons', 'accessibility-icons', 'circled-number-icons', 'adobe-logo-icons'];

const code = (t) => `<pre><code>${esc(t)}</code></pre>`;
const SITE_URL = 'https://www.iconmonks.co/';
const VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version;

const PLATFORMS = [
  { path: 'react-icons/', short: 'React icons', pkg: '@icon-monks/react', lang: 'TypeScript', install: 'npm i @icon-monks/react',
    blurb: 'Typed, tree-shakeable components with an IconContext for defaults.',
    title: () => 'React Icon Library: Free SVG Icon Components | Icon Monks',
    description: () => 'Free React icon library: 6,054 SVG icon components in five weights. Typed, tree-shakeable, with size, color and weight props. Works in Next.js. MIT licensed.',
    h1: 'React icon library',
    lede: () => '<code>@icon-monks/react</code> is a free, MIT licensed React icon library with 6,054 icon components, each in five weights: light, regular, bold, fill and duotone. Install it with <code>npm install @icon-monks/react</code> and import icons by name. It is typed for TypeScript and tree-shakeable, and it works in Next.js Server Components.',
    browseCount: '6,054',
    sections: [
      ['Install', code('npm install @icon-monks/react')],
      ['Use an icon', code(`import { House, Heart } from '@icon-monks/react';\n\nexport function Nav() {\n  return (\n    <>\n      <House />\n      <Heart size={32} color="crimson" weight="fill" />\n    </>\n  );\n}`)],
      ['Choose a weight', '<p>Set the <code>weight</code> prop to <code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code> or <code>duotone</code>. The default is <code>regular</code>.</p>' + code(`import { Bell } from '@icon-monks/react';\n\n<Bell weight="light" />\n<Bell weight="regular" />\n<Bell weight="bold" />\n<Bell weight="fill" />\n<Bell weight="duotone" />`)],
      ['Props', '<table><tr><th>Prop</th><th>Values</th></tr><tr><td><code>size</code></td><td>Number or CSS length, default <code>1em</code></td></tr><tr><td><code>color</code></td><td>Any CSS color, default <code>currentColor</code></td></tr><tr><td><code>weight</code></td><td><code>light</code> <code>regular</code> <code>bold</code> <code>fill</code> <code>duotone</code></td></tr><tr><td><code>mirrored</code></td><td>Flips the icon for right-to-left layouts</td></tr></table><p><code>className</code> and standard SVG attributes pass through to the <code>&lt;svg&gt;</code>. Every icon is also exported with an <code>Icon</code> suffix (<code>HouseIcon</code>) and as a deep import (<code>@icon-monks/react/icons/House</code>).</p>'],
      ['Set defaults for a whole tree', code(`import { IconContext, House, Bell } from '@icon-monks/react';\n\n<IconContext.Provider value={{ size: 24, weight: 'duotone' }}>\n  <House /> <Bell />\n</IconContext.Provider>`)],
      ['TypeScript', '<p>The package ships TypeScript declarations for every component and prop.</p>' + code(`import { House, type Icon, type IconWeight } from '@icon-monks/react';\n\nconst weight: IconWeight = 'bold';\nconst MenuIcon: Icon = House;\n\nexport function Menu() {\n  return <MenuIcon weight={weight} size={20} />;\n}`)],
      ['Tree shaking and bundle size', '<p>The package is ESM and marked <code>sideEffects: false</code>. Each icon is its own ES module, so bundlers include only the icons you import. The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside. 20 icons cost roughly 27 KB gzipped no matter how many icons the library holds.</p>'],
      ['Use with Next.js', '<p>From version 0.4.3 the icons work as React Server Components in the App Router. You can import them in a Server Component with no <code>\'use client\'</code> directive. They render to plain SVG in the server HTML. See the <a href="../guides/nextjs-icons/">Next.js guide</a> for App Router setup.</p>'],
      ['Style icons with Tailwind CSS', '<p>Pass <code>className</code> and leave out the <code>color</code> prop so the text color class applies. See <a href="../guides/tailwind-css-icons/">Tailwind CSS icons</a> for more patterns.</p>' + code(`import { Gear } from '@icon-monks/react';\n\n<Gear className="size-6 text-slate-700" />`)],
      ['Accessibility', '<p>Every prop passes through to the <code>&lt;svg&gt;</code>, so you control what screen readers hear. Hide decorative icons with <code>aria-hidden</code>, label icon-only buttons on the button, and give a meaningful standalone icon <code>role="img"</code> and an <code>aria-label</code>.</p>' + code(`<House aria-hidden="true" /> Home\n<button aria-label="Delete"><Trash aria-hidden="true" /></button>\n<Warning role="img" aria-label="Warning" color="orange" />`) + '<p>See the <a href="../guides/accessible-icons/">accessible icons guide</a> for hiding decorative icons, labeling icon-only buttons and checking contrast, focus and target size.</p>'],
      ['Use icons from an AI coding tool', '<p>The <a href="../guides/icon-mcp-server/">Icon Monks MCP server</a> can search the library and return React import code for a named icon and weight. Add it to Claude, Cursor or VS Code, then ask for the icon in plain words.</p>'],
    ],
    afterPopular: (up) => `<p>See also <a href="${up}vue-icons/">Vue icons</a> and <a href="${up}svg-icons/">SVG icons</a>.</p>`,
    compareLink: true,
    faq: [['Does it work with Next.js and server components?', 'Yes. They render to plain SVG on the server, in static exports and in client components. From version 0.4.3 they also work as React Server Components in the App Router. See the <a href="../guides/nextjs-icons/">Next.js guide</a>.'],
      ['Will importing one icon bundle all of them?', 'No. Each icon is its own ES module, so bundlers such as Vite, webpack and Next.js include only the icons you import.'],
      ['Is it typed?', 'Yes. The package ships TypeScript declarations for every component and prop.'],
      ['How do I switch from another icon library?', 'Install @icon-monks/react, then change your imports one file at a time. Both sets can run side by side while you migrate. Search by concept, because names differ between libraries. The size and color props work in the usual way. See <a href="../compare/">Compare icon libraries</a> for dated figures.'],
      ['Does it work with Vite, Remix and Astro?', 'Yes. It is a plain ES module package with React as a peer dependency, so it works in any React setup, including Vite, Remix, Astro islands and Gatsby.'],
      ['How do I change the weight of a React icon?', 'Set the weight prop to light, regular, bold, fill or duotone. The default is regular.'],
      ['Can I style React icons with Tailwind CSS?', 'Yes. Pass className, for example className="size-6 text-slate-700". Leave out the color prop so the text color class applies.']] },
  { path: 'vue-icons/', short: 'Vue icons', pkg: '@icon-monks/vue', lang: 'TypeScript', install: 'npm i @icon-monks/vue',
    blurb: 'Vue 3 components with provide/inject defaults.',
    title: () => 'Vue Icons: Free Vue 3 and Nuxt Icon Components | Icon Monks',
    description: () => 'Free Vue 3 icon components in five weights, with size, color and weight props and defaults via provide/inject. Tree-shakeable, works with Nuxt. MIT licensed.',
    h1: 'Vue icons',
    lede: () => '<code>@icon-monks/vue</code> is a free, MIT licensed icon package for Vue 3 and Nuxt with 6,054 icon components, each in five weights: light, regular, bold, fill and duotone. Install it with <code>npm install @icon-monks/vue</code> and import icons by name in a <code>script setup</code> block. It is typed for TypeScript and tree-shakeable.',
    browseCount: '6,054',
    sections: [
      ['Install', code('npm install @icon-monks/vue')],
      ['Use an icon with script setup', code(`<script setup>\nimport { House, Heart } from '@icon-monks/vue';\n</script>\n\n<template>\n  <House />\n  <Heart :size="32" color="crimson" weight="fill" />\n</template>`)],
      ['Choose a weight', '<p>Set the <code>weight</code> prop to <code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code> or <code>duotone</code>. The default is <code>regular</code>.</p>' + code(`<script setup>\nimport { Bell } from '@icon-monks/vue';\n</script>\n\n<template>\n  <Bell weight="light" />\n  <Bell weight="regular" />\n  <Bell weight="bold" />\n  <Bell weight="fill" />\n  <Bell weight="duotone" />\n</template>`)],
      ['Props', '<table><tr><th>Prop</th><th>Values</th></tr><tr><td><code>size</code></td><td>Number or CSS length, default <code>1em</code></td></tr><tr><td><code>color</code></td><td>Any CSS color, default <code>currentColor</code></td></tr><tr><td><code>weight</code></td><td><code>light</code> <code>regular</code> <code>bold</code> <code>fill</code> <code>duotone</code></td></tr><tr><td><code>mirrored</code></td><td>Flips the icon for right-to-left layouts</td></tr></table><p><code>class</code> and <code>aria-label</code> fall through to the <code>&lt;svg&gt;</code>.</p><p>See the <a href="../guides/accessible-icons/">accessible icons guide</a> for when to hide an icon and when to label the control.</p>'],
      ['Set defaults', code(`<script setup>\nimport { provide } from 'vue';\nimport { IconContextKey } from '@icon-monks/vue';\n\nprovide(IconContextKey, { size: 24, weight: 'bold' });\n</script>`)],
      ['TypeScript', '<p>The package ships TypeScript declarations for every component and prop.</p>' + code(`<script setup lang="ts">\nimport { House, type IconWeight } from '@icon-monks/vue';\n\nconst weight: IconWeight = 'bold';\n</script>\n\n<template>\n  <House :weight="weight" />\n</template>`)],
      ['Use with Nuxt', '<p>Import icons in any component. They render on the server and hydrate with no extra setup. To register a few icons globally, add a plugin:</p>' + code(`// plugins/icons.ts\nimport { House, Gear } from '@icon-monks/vue';\n\nexport default defineNuxtPlugin((app) => {\n  app.vueApp.component('IconHouse', House);\n  app.vueApp.component('IconGear', Gear);\n});`)],
      ['Tree shaking and bundle size', '<p>The package is ESM and marked <code>sideEffects: false</code>. Each icon is its own ES module, so Vite and webpack drop every icon you do not import. The shared runtime is about 0.6 KB gzipped, and each icon you import adds about 1.3 KB gzipped with all five weights inside.</p>'],
      ['Style icons with Tailwind CSS', '<p>Add a <code>class</code> and the class falls through to the svg. See <a href="../guides/tailwind-css-icons/">Tailwind CSS icons</a> for more patterns.</p>' + code(`<script setup>\nimport { Gear } from '@icon-monks/vue';\n</script>\n\n<template>\n  <Gear class="size-6 text-slate-700" />\n</template>`)],
    ],
    afterPopular: (up) => `<p>See also <a href="${up}react-icons/">React icons</a>, <a href="${up}guides/nextjs-icons/">Next.js icons</a> and <a href="${up}svg-icons/">SVG icons</a>.</p>`,
    compareLink: true,
    faq: [['Does it work with Nuxt?', 'Yes. The components render on the server and in the browser, so they work in Nuxt pages, layouts and components.'],
      ['Does it support Vue 2?', 'The package targets Vue 3. For Vue 2 projects, use the web component or the SVG files.'],
      ['Is it tree-shakeable?', 'Yes. Each icon is a separate module, so only the icons you import end up in your bundle.'],
      ['How do I switch from another icon library?', 'Install @icon-monks/vue and change imports one component at a time. Both sets can run side by side while you migrate. The size and color props work in the usual way. See <a href="../compare/">Compare icon libraries</a> for dated figures.'],
      ['How do I change the weight of a Vue icon?', 'Set the weight prop to light, regular, bold, fill or duotone. The default is regular.'],
      ['Can I style Vue icons with Tailwind CSS?', 'Yes. Add a class, for example class="size-6 text-slate-700". The class falls through to the svg.']] },
  { path: 'web-components/', short: 'Web components', pkg: '@icon-monks/web', lang: 'JavaScript', install: 'npm i @icon-monks/web',
    blurb: 'An <icon-monks> element for plain HTML, Angular, Svelte, Astro and WordPress.',
    llmsDescription: 'Web component icons for plain HTML: 70,000+ free icons through one <icon-monks> custom element, with CDN or npm setup, attributes, frameworks and accessibility.',
    title: (n) => `Web Component Icons: ${n} Free Icons for HTML | Icon Monks`,
    description: () => 'Web component icons for plain HTML: add 70,000+ free icons with one <icon-monks> script tag, no build step. Five weights, CDN or npm, MIT licensed.',
    h1: 'Icons as a web component',
    lede: (n) => `Web component icons are icons added to a page with a custom HTML element. Icon Monks gives you one dependency-free element, <code>&lt;icon-monks&gt;</code>, for all ${n} free icons. Load one script from a CDN or install <code>@icon-monks/web</code> with npm, then write <code>&lt;icon-monks name="house"&gt;&lt;/icon-monks&gt;</code> in plain HTML. Set the weight, size, color and label with attributes. It works in plain HTML, Angular, Svelte, Astro and WordPress, with no framework required.`,
    weightsLabel: 'Light, regular (default), bold, fill and duotone',
    updated: '2026-12-30',
    sections: (up) => [
      ['What is an icon web component?', '<p>An icon web component is a custom HTML element that draws an icon from its attributes. The browser treats <code>&lt;icon-monks&gt;</code> like any other tag, so you can use it in plain HTML files, CMS templates and frameworks that render HTML. The Icon Monks web component is the <code>@icon-monks/web</code> package. It draws SVG, so every icon stays sharp at any size and comes in all five weights: light, regular, bold, fill and duotone.</p>'],
      ['Install', '<p>From a CDN, with no build step:</p>' + code(`<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@${VERSION}"></script>`) + '<p>Or from npm:</p>' + code(`npm install @icon-monks/web\n\n// once, anywhere in your app\nimport '@icon-monks/web';`) + `<p>Import the package once, anywhere in your app. The CDN script works in plain HTML, CMS themes and page builders. See <a href="${up}getting-started/">getting started</a> for every platform.</p>`],
      ['Use an icon', code(`<icon-monks name="house"></icon-monks>\n<icon-monks name="heart" weight="fill" size="32" color="crimson" label="Favorite"></icon-monks>`) + `<p>The <code>name</code> attribute takes the icon name exactly as it appears on its icon page, in lowercase with hyphens. Replace <code>house</code> with any name from the <a href="${up}">icon browser</a>.</p>`],
      ['Attributes', '<table class="wide"><thead><tr><th scope="col">Attribute</th><th scope="col">Values</th><th scope="col">Default</th></tr></thead><tbody>'
        + '<tr><th scope="row"><code>name</code></th><td>Icon name in lowercase kebab-case, as on the website</td><td>None</td></tr>'
        + '<tr><th scope="row"><code>weight</code></th><td><code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code>, <code>duotone</code></td><td><code>regular</code></td></tr>'
        + '<tr><th scope="row"><code>size</code></th><td>Any CSS length, such as <code>24px</code> or <code>1.5em</code></td><td><code>1em</code></td></tr>'
        + '<tr><th scope="row"><code>color</code></th><td>Any CSS color</td><td><code>currentColor</code></td></tr>'
        + '<tr><th scope="row"><code>mirrored</code></th><td>Present to flip the icon for right-to-left layouts</td><td>Off</td></tr>'
        + '<tr><th scope="row"><code>label</code></th><td>Accessible name. Without it the icon is hidden from screen readers</td><td>None</td></tr>'
        + '</tbody></table><p>Attributes can change after the page loads, and the icon updates.</p>'
        + `<p>See the <a href="${up}guides/accessible-icons/">accessible icons guide</a> for hiding decorative icons and labeling controls.</p><p>To size and color the element with Tailwind CSS, see <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a>.</p>`],
      ['Choose a weight', '<p>Set <code>weight</code> to <code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code> or <code>duotone</code>. Regular is the default. Duotone layers an outline over a 20% tint. An unknown weight falls back to regular.</p>' + code('<icon-monks name="bell" weight="light|regular|bold|fill|duotone"></icon-monks>') + `<p>For help picking a weight, see <a href="${up}guides/choose-icon-weight/">how to choose an icon weight</a>.</p>`],
      ['Size and color web component icons', '<p>Without a <code>size</code> attribute, the icon is <code>1em</code> tall and wide, so it follows the font size of the text around it. Set <code>size</code> for a fixed size. Without a <code>color</code> attribute, the icon draws in <code>currentColor</code> and takes the text color. Set <code>color</code> for a fixed color. More examples are in <a href="' + up + 'guides/change-icon-color-and-size/">how to change icon color and size</a>.</p>' + code(`<icon-monks name="heart" size="32" color="crimson"></icon-monks>\n\n<span style="font-size: 24px; color: teal">\n  <icon-monks name="heart"></icon-monks> Saved\n</span>`)],
      ['Web component icons with Tailwind CSS', '<p>With Tailwind CSS, set the size with a text size class such as <code>text-2xl</code> for 24 px, or set <code>size="24"</code>. A <code>size-6</code> class on <code>&lt;icon-monks&gt;</code> sizes the element and leaves the drawn icon at 16 px. If you want <code>size-6</code>, add <code>[&amp;&gt;svg]:size-full</code>. Leave out the <code>color</code> attribute so text color classes set the color. Full details are in <a href="' + up + 'guides/tailwind-css-icons/">how to use icons with Tailwind CSS</a>.</p>' + code(`<icon-monks name="heart" class="text-2xl text-rose-600"></icon-monks>\n<icon-monks name="heart" size="24" class="text-rose-600"></icon-monks>`)],
      ['Make web component icons accessible', '<p>The element sets <code>aria-hidden="true"</code> by default, so decorative icons need no extra markup. When an icon carries meaning on its own, add <code>label</code> in the markup, and the element sets <code>role="img"</code> with that <code>aria-label</code>. For an icon-only button or link, leave the icon unlabeled and put <code>aria-label</code> on the button or link. See <a href="' + up + 'guides/accessible-icons/">how to make icons accessible</a>.</p>' + code(`<icon-monks name="heart" label="Favorite"></icon-monks>\n\n<button aria-label="Delete"><icon-monks name="trash"></icon-monks></button>`)],
      ['How icons load', '<p>The script is about 3 KB. Each icon is fetched the first time a page uses it, about 1 KB per icon and weight, and cached for the rest of the visit. While an icon loads, the element holds its space so the layout does not jump.</p><p>Self-hosting or a strict content security policy: serve a copy of the package <code>dist/icons</code> folder and point the script at it with <code>data-base</code>. With npm, call <code>setIconBase</code> instead.</p>' + code(`<script src="/assets/icon-monks/icon-monks.js" data-base="/assets/icon-monks/icons/"></script>`) + code(`import { setIconBase } from '@icon-monks/web';\nsetIconBase('/assets/icon-monks/icons/');`) + '<p>Offline use, or every icon up front: use the full bundle, which holds every icon in every weight (about 23 MB).</p>' + code(`import '@icon-monks/web/all';`)],
      ['Use it in Angular, Svelte, Astro and WordPress', '<table class="wide"><thead><tr><th scope="col">Setup</th><th scope="col">How</th></tr></thead><tbody>'
        + '<tr><th scope="row">Plain HTML</th><td>Add the CDN script, then write the element.</td></tr>'
        + '<tr><th scope="row">Angular</th><td>Add <code>CUSTOM_ELEMENTS_SCHEMA</code> to the module or standalone component that uses the element, then use it in templates.</td></tr>'
        + '<tr><th scope="row">Svelte and Astro</th><td>Add the CDN script or import the npm package, then write the element in your markup.</td></tr>'
        + '<tr><th scope="row">WordPress</th><td>Load the script once in your theme, then use the element in any block that accepts HTML.</td></tr>'
        + '</tbody></table>'],
      ['Web component or icon font?', `<p>Both work in plain HTML with no build step. The web component draws SVG, includes duotone, loads only the icons a page uses, and sets its own <code>aria-hidden</code>. The <a href="${up}icon-font/">icon font</a> uses CSS classes and flows with text, and it includes four weights. The full comparison is in <a href="${up}guides/svg-vs-icon-font/">SVG icons vs icon fonts</a>.</p>`],
    ],
    compareLink: true,
    faq: [
      ['What are web component icons?', 'Web component icons are icons added to a page with a custom HTML element. With Icon Monks, you load one script and write a tag such as &lt;icon-monks name="house"&gt;&lt;/icon-monks&gt; in plain HTML.'],
      ['How do I add Icon Monks web component icons to a page?', 'Add the CDN script tag, or install @icon-monks/web with npm and import it once. Then add the element with a name attribute, for example &lt;icon-monks name="house"&gt;&lt;/icon-monks&gt;.'],
      ['Which attributes does the icon-monks element support?', 'name, weight, size, color, mirrored and label. The default weight is regular, the default size is 1em, and the default color is currentColor.'],
      ['Does it work in Angular, Svelte, Astro and WordPress?', 'Yes. It is a standard custom element, so it works in plain HTML and in frameworks that render HTML. In Angular, add CUSTOM_ELEMENTS_SCHEMA to the module or standalone component that uses it. In WordPress, load the script once in your theme and use the element in any block that accepts HTML.'],
      ['How do I size a web component icon with Tailwind CSS?', 'Use a text size class such as text-2xl, or set size="24". A size-6 class on the element sizes the element and leaves the drawn icon at 16 px, so add [&amp;&gt;svg]:size-full if you use size-6.'],
      ['Are web component icons accessible?', 'Yes. The element sets aria-hidden="true" by default. Add a label attribute when the icon carries meaning on its own, and the element sets role="img" with that aria-label. For an icon-only button, label the button instead.'],
      ['How big is the script?', 'About 3 KB. Each icon is fetched the first time a page uses it, about 1 KB per icon and weight, and cached. For offline use, import @icon-monks/web/all, which holds every icon in every weight up front (about 23 MB).'],
    ] },
  { path: 'icon-font/', short: 'Icon font', pkg: '@icon-monks/font', lang: 'CSS', install: 'npm i @icon-monks/font',
    blurb: 'OTF and WOFF2 fonts with CSS classes in four weights; duotone needs two tones, so it is SVG and components only.',
    llmsDescription: 'Free icon font with 70,000+ icons: 6,054 designs in WOFF2 and OTF, light, regular, bold and fill. Add one CSS link, then size and color icons like text.',
    title: (n) => `Icon Font: ${n} Free Icons as WOFF2 and CSS | Icon Monks`,
    description: () => 'Free icon font with 70,000+ icons: 6,054 designs in WOFF2 and OTF, light, regular, bold and fill. Add one CSS link, then size and color icons like text.',
    h1: 'Icon font',
    lede: (n) => `Icon Monks is a free icon font with ${n} icons: 6,054 designs in four weights, light, regular, bold and fill. Link one stylesheet from a CDN or install it with npm, then add an icon with a CSS class such as <code>im im-house</code>. Icons take their size from <code>font-size</code> and their color from <code>color</code>, like text. The library has five weights, and the font leaves out duotone because font glyphs draw in one color.`,
    weightsLabel: 'Light, regular, bold and fill',
    updated: '2026-12-29',
    sections: (up) => [
      ['What is an icon font?', '<p>An icon font is a font file where each character is an icon instead of a letter. You load it like any web font and show an icon with a CSS class in your HTML. Because the browser draws each icon as text, <code>font-size</code> sets its size and <code>color</code> sets its color. The Icon Monks icon font is the <code>@icon-monks/font</code> package.</p>'],
      ['Link the stylesheet', code(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@${VERSION}/dist/index.css">`) + '<p>Or install it with <code>npm install @icon-monks/font</code> and add <code>import \'@icon-monks/font\';</code> to your app.</p><p>The CDN link works in plain HTML, CMS themes and page builders, with no build step. See <a href="' + up + 'getting-started/">getting started</a> for every platform.</p>'],
      ['Use an icon', code(`<i class="im im-house"></i>        <!-- regular -->\n<i class="im-bold im-house"></i>   <!-- also im-light, im-fill -->`) + '<p>The first class picks the weight and the second class picks the icon. Regular uses <code>im</code>. Light, bold and fill use <code>im-light</code>, <code>im-bold</code> and <code>im-fill</code>. Replace <code>house</code> with any icon name from the <a href="' + up + '">icon browser</a>.</p>'],
      ['Weights in the icon font', '<p>The icon font includes four weights: light, regular, bold and fill. Regular is the default. The library has five weights, and duotone is left out of the font because font glyphs draw in one color and duotone layers an outline over a 20% tint. For duotone, use <a href="' + up + 'svg-icons/">SVG icons</a>, <a href="' + up + 'react-icons/">React icons</a>, <a href="' + up + 'vue-icons/">Vue icons</a> or <a href="' + up + 'web-components/">web components</a>. For help picking a weight, see <a href="' + up + 'guides/choose-icon-weight/">how to choose an icon weight</a>.</p><table class="wide"><thead><tr><th scope="col">Weight</th><th scope="col">Class</th><th scope="col">Font family</th></tr></thead><tbody><tr><th scope="row">Light</th><td><code>im-light</code></td><td>Icon Monks Light</td></tr><tr><th scope="row">Regular (default)</th><td><code>im</code></td><td>Icon Monks</td></tr><tr><th scope="row">Bold</th><td><code>im-bold</code></td><td>Icon Monks Bold</td></tr><tr><th scope="row">Fill</th><td><code>im-fill</code></td><td>Icon Monks Fill</td></tr></tbody></table>'],
      ['Load only what you use', '<p>Each weight has its own stylesheet (<code>regular.css</code>, <code>bold.css</code> and so on), so you can skip the weights you don\'t need. Glyphs live in the Private Use Area from U+E000, and codepoints never change between releases.</p><p>Load one weight from the CDN:</p>' + code(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@${VERSION}/dist/regular.css">`) + '<p><code>import \'@icon-monks/font/bold.css\';</code> loads only the bold weight.</p>'],
      ['Size and color icon font icons', '<p>Icons follow the text around them. Set <code>font-size</code> for the size and <code>color</code> for the color, on the icon or on its parent. Example from <a href="' + up + 'guides/change-icon-color-and-size/">how to change icon color and size</a>:</p>' + code(`<i class="im im-heart" style="font-size: 32px; color: crimson"></i>`) + '<p>Most interfaces use 20 to 24 px. Use the bold weight at 16 px and below so lines stay readable, and light at 48 px and above.</p>'],
      ['Icon font icons with Tailwind CSS', '<p>With Tailwind CSS, set the size with a text size class and the color with a text color class. Example from <a href="' + up + 'guides/tailwind-css-icons/">how to use icons with Tailwind CSS</a>:</p>' + code(`<i class="im im-heart text-2xl text-rose-600"></i>`)],
      ['Make icon font icons accessible', '<p>Icon font glyphs are private-use characters that screen readers may read as noise, so always hide them. Add <code>aria-hidden="true"</code> to the icon, and give an icon-only button or link a text label with <code>aria-label</code>. When an icon sits next to visible text, hide the icon and let the text carry the meaning. Example from <a href="' + up + 'guides/accessible-icons/">how to make icons accessible</a>:</p>' + code(`<button aria-label="Delete"><i class="im im-trash" aria-hidden="true"></i></button>`)],
      ['Icon font or SVG?', '<p>Use the icon font when you want icons in plain HTML or CSS with no build step, when icons should flow with text, or when one color is enough. Use SVG, through a component package or inline SVG, when you need duotone, want to ship only the icons you use, or want icons that render identically everywhere. The full comparison is in <a href="' + up + 'guides/svg-vs-icon-font/">SVG icons vs icon fonts</a>.</p>'],
    ],
    compareLink: true,
    faq: [
      ['What is an icon font?', 'An icon font is a font file where each character is an icon instead of a letter. You load it like any web font and show an icon with a CSS class in your HTML.'],
      ['How do I add the Icon Monks icon font to a website?', 'Add one stylesheet link from the CDN, or install @icon-monks/font with npm and import its CSS. Then add an icon with a class such as im im-house.'],
      ['Which weights does the icon font include?', 'Four weights: light, regular, bold and fill. The library has five weights, and duotone is left out of the font because font glyphs draw in one color. Duotone is available in the SVG, React, Vue, web component and native packages.'],
      ['Can I size and color the icons with CSS?', 'Yes. Icons follow font-size and color like text.'],
      ['How do I make icon font icons accessible?', 'Add aria-hidden="true" to the icon, and give an icon-only button or link a text label with aria-label. Icon font glyphs are private-use characters that screen readers may read as noise.'],
      ['Should I use an icon font or SVG icons?', 'Use the icon font for plain HTML or CSS with no build step, when one color is enough. Use SVG or a component package when you need duotone or want to ship only the icons you use.'],
      ['Which formats are included?', 'WOFF2 for the web and OTF for desktop apps and design tools.'],
    ] },
  { path: 'svg-icons/', short: 'SVG icons', pkg: '@icon-monks/core', lang: 'JavaScript', install: 'npm i @icon-monks/core',
    blurb: 'Raw SVG files, sprites, metadata and a toSvg() helper.',
    title: () => 'Free SVG Icons: Download, Sprites and Usage | Icon Monks',
    description: () => 'Download free SVG icons from Icon Monks: 6,054 icons in five weights, as single files, sprites or npm. currentColor, MIT licensed and free for commercial use.',
    h1: 'Free SVG icons',
    lede: () => 'Icon Monks has 6,054 free SVG icons, each drawn in five weights: light, regular, bold, fill and duotone. Download any icon as SVG from its icon page, link the file directly, or install @icon-monks/core from npm for SVG files, sprites and a toSvg() helper. The icons use currentColor and are MIT licensed, so they are free for commercial use.',
    sections: [
      ['Download free SVG icons', `<h3 class="sub">Download from an icon page</h3><p>Open any icon page on iconmonks.co and download the SVG for the weight you need. Each page lists light, regular, bold, fill and duotone, with a download for that file.</p><h3 class="sub">Link an SVG file directly</h3><p>You can also link the file from your HTML:</p>` + code(`<img src="${SITE_URL}svg/regular/house.svg" alt="Home" width="24" height="24">`) + '<p>If you want the full setup path, start with <a href="../getting-started/">Get started</a>.</p>'],
      ['Install the SVG package from npm', code(`npm install @icon-monks/core\n\nimport { toSvg } from '@icon-monks/core';\ndocument.body.innerHTML = toSvg('house', { weight: 'bold', size: 32, color: '#6d28d9' });`)],
      ['SVG sprites and metadata', '<p>The package also includes one SVG sprite per weight (<code>&lt;use href="sprite/regular.svg#house"/&gt;</code>) and <code>icons.json</code> with names, categories and tags for building your own search.</p>'],
      ['Inline SVG, img or sprite?', '<table><tr><th>Method</th><th>Best for</th><th>Color with CSS</th></tr><tr><td>Inline <code>&lt;svg&gt;</code></td><td>Interactive UI, hover states, theming</td><td>Yes, through <code>currentColor</code></td></tr><tr><td><code>&lt;img src&gt;</code></td><td>Static content, emails, CMS pages</td><td>No; download a recolored file</td></tr><tr><td>Sprite with <code>&lt;use&gt;</code></td><td>Many icons on one page, cached once</td><td>Yes</td></tr></table>'],
      ['SVG or PNG for icons?', '<p>SVG stays sharp at any size, so it is the right format for interfaces. PNG and WebP exports go up to 1024 px for slides and documents when a tool cannot show SVG.</p>'],
      ['Change SVG icon color with currentColor', '<p>Icon Monks SVGs use <code>currentColor</code>, so an inline icon follows the CSS <code>color</code> of its parent. Set color on the button, link or text around the icon. For image tags, pick a color in the icon browser and download a recolored file.</p>'],
      ['Accessibility', '<p>Decorative icons should be hidden from screen readers with <code>aria-hidden="true"</code>. For an icon that carries meaning on its own, add <code>role="img"</code> and an <code>aria-label</code>, or an <code>alt</code> text on an <code>&lt;img&gt;</code>.</p>' + code(`<svg aria-hidden="true" ...></svg>\n<svg role="img" aria-label="Warning" ...></svg>\n<img src="/svg/regular/warning.svg" alt="Warning">`) + '<p>See the <a href="../guides/accessible-icons/">accessible icons guide</a> for inline SVG, img alt text, contrast, focus and target size.</p>'],
      ['File size', '<p>A regular-weight SVG is about 0.4 KB gzipped (median across the set), because each icon is one flat path with no strokes, groups or metadata.</p>'],
      ['Five weights in SVG', '<p>Every SVG icon is drawn in five weights: <code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code> and <code>duotone</code>. Pick one weight for a product and stay with it. See <a href="../guides/choose-icon-weight/">choosing a weight</a>. SwiftUI uses the same vector files through the Swift package. See <a href="../swiftui-icons/">SwiftUI icons</a>. If you prefer CSS classes in plain HTML, see the <a href="../icon-font/">icon font</a>. For a custom element in plain HTML, see <a href="../web-components/">web component icons</a>.</p>'],
      ['Use icons from an AI coding tool', '<p>The <a href="../guides/icon-mcp-server/">Icon Monks MCP server</a> can search the library and return SVG for a named icon, weight, size and color. Add it to Claude, Cursor or VS Code, then ask for the icon in plain words.</p>'],
    ],
    afterPopular: (up) => `<h2>Open source and license</h2><p>Icon Monks is open source under the MIT license. See the <a href="${up}topics/open-source-icons/">open source icons</a> page for the license, source and project logos. The full terms are on the <a href="${up}license/">MIT license</a> page.</p><p>If you are still choosing a set, read <a href="${up}guides/choose-icon-library/">how to choose an icon library</a>.</p>`,
    compareLink: true,
    faq: [['Where can I download free SVG icons?', 'Open any icon page on iconmonks.co and download the SVG, or install @icon-monks/core from npm to get every SVG file.'],
      ['What is an SVG icon?', 'An SVG icon is a vector image written as XML. It stays sharp at any size and can be styled with CSS.'],
      ['Are the SVG icons free for commercial use?', 'Yes. Every SVG is MIT licensed, so you can use it in commercial products and client work with no attribution in your interface.'],
      ['Are the SVGs optimized?', 'Yes. Each icon is a single flat path on a 256-unit viewBox with no strokes, so it renders the same everywhere and stays small.'],
      ['Can I change the color?', 'Inline SVGs use currentColor and follow your CSS color. For <img> tags, pick a color in the icon browser and download a recolored file.'],
      ['Can I use them in Figma?', `Yes. Open the free <a href="${FIGMA_URL}">Icon Monks library on Figma Community</a>, or copy the SVG from the icon browser and paste it onto your canvas. <a href="../guides/use-icons-in-figma/">How to use icons in Figma</a>.`],
      ['SVG or PNG for icons?', 'Use SVG for interfaces, because it stays sharp at any size and can follow your text color. Use PNG or WebP when a tool cannot show SVG.']] },
  // Four bundled fonts in icon_monks 0.5.0. Duotone is SVG-only, so this page must not list it as a Flutter weight.
  { path: 'flutter-icons/', short: 'Flutter icons', pkg: 'icon_monks', lang: 'Dart', install: 'flutter pub add icon_monks',
    blurb: 'IconData constants backed by bundled fonts.',
    title: (n) => `Flutter Icons: ${n} Free IconData Icons | Icon Monks`,
    description: () => 'Free Flutter icons as IconData for the standard Icon widget. Install icon_monks, use four weights, set size and color with IconTheme, on any Flutter platform.',
    h1: 'Flutter icons',
    lede: (n) => `Icon Monks has ${n} icons in 5 weights. For Flutter, icon_monks ships four weights, light, regular, bold and fill, as <code>IconData</code> constants for the standard <code>Icon</code> widget.`,
    packageHtml: '<a href="https://pub.dev/packages/icon_monks"><code>icon_monks</code></a>',
    weightsLabel: 'Light, regular, bold and fill',
    extraFacts: [['Requirements', 'Dart SDK 3.0.0 or later, before 4.0.0. Flutter 3.10.0 or later.']],
    preamble: `<p>Add the <a href="https://pub.dev/packages/icon_monks">icon_monks</a> package with <code>flutter pub add icon_monks</code>, then add the import line for <code>package:icon_monks/icon_monks.dart</code>. Use any icon with the standard <code>Icon</code> widget, for example <code>Icon(IconMonks.house)</code>. The package needs Flutter 3.10.0 or later and has no dependencies beyond Flutter itself.</p>`,
    hidePopular: true,
    afterPopular: (up) => `<p>Building a native Apple app? See <a href="${up}swiftui-icons/">SwiftUI icons</a>.</p>`,
    sections: (up) => {
      const flutterWeights = ['light', 'regular', 'bold', 'fill'];
      const weightRows = [
        ['Light', 'IconMonks.light.house', '8-unit stroke for large display sizes.'],
        ['Regular', 'IconMonks.house or IconMonks.regular.house', 'Default 12-unit stroke. The shorthand works in const widgets.'],
        ['Bold', 'IconMonks.bold.house', '16-unit stroke for small sizes and busy screens.'],
        ['Fill', 'IconMonks.fill.house', 'Solid shapes for selected states.'],
      ];
      const weightTable = `<table class="wide"><thead><tr><th scope="col">Weight</th><th scope="col">Access code</th><th scope="col">Notes</th></tr></thead><tbody>${weightRows.map(([w, access, note]) => `<tr><th scope="row">${w}</th><td><code>${esc(access)}</code></td><td>${note}</td></tr>`).join('')}</tbody></table>`;
      const weightStrip = `<section class="weights" aria-label="House icon in the four Flutter weights">${flutterWeights.map((w) => `<figure><img src="${up}${svgFile('house', w)}" alt="House icon, ${w} weight" width="64" height="64"><figcaption>${w[0].toUpperCase() + w.slice(1)}</figcaption></figure>`).join('')}</section>`;
      const nameRows = ['arrow-right', 'calendar-check', 'github-logo'].map((n) => [n, `IconMonks.${camel(n)}`]);
      const nameTable = `<table class="wide"><thead><tr><th scope="col">Site name</th><th scope="col">Dart name</th></tr></thead><tbody>${nameRows.map(([site, dart]) => `<tr><th scope="row"><a href="${up}icon/${site}/"><code>${esc(site)}</code></a></th><td><code>${esc(dart)}</code></td></tr>`).join('')}</tbody></table>`;
      const popular = [...POPULAR, 'calendar-check', 'github-logo'];
      const tiles = `<ul class="tiles named">${popular.map((n) => `<li><a href="${up}icon/${n}/"><img src="${up}${svgFile(n, 'regular')}" alt="${esc(title(n))} icon" width="32" height="32" loading="lazy"><span>${esc(n)}<br>IconMonks.${esc(camel(n))}</span></a></li>`).join('')}</ul>`;
      return [
        ['How do I add icons to a Flutter app?', `<h3 class="sub">Install the package</h3>
      <p>From the project directory, add <a href="https://pub.dev/packages/icon_monks">icon_monks</a>. The command writes the dependency line for release ${VERSION}.</p>
      ${code('flutter pub add icon_monks')}
      ${code(`dependencies:\n  icon_monks: ^${VERSION}`)}
      <p>The package requires Dart SDK 3.0.0 or later, before 4.0.0, and Flutter 3.10.0 or later. That range is the environment block in the package pubspec.</p>
      ${code('environment:\n  sdk: ">=3.0.0 <4.0.0"\n  flutter: ">=3.10.0"')}
      <h3 class="sub">Import and use an icon</h3>
      <p>Import the library once. <code>IconMonks.house</code> is the regular weight, and that shorthand works inside a const widget.</p>
      ${code("import 'package:icon_monks/icon_monks.dart';\n\nconst Icon(IconMonks.house)")}
      <h3 class="sub">Use icons in buttons and navigation</h3>
      <p>These constants work with <code>Icon</code>, <code>IconButton</code>, <code>NavigationBar</code> and anything else that takes an icon. Add a <code>tooltip</code> when the button has no text label, so screen readers can announce it.</p>
      ${code('IconButton(icon: Icon(IconMonks.light.gear), onPressed: () {})')}
      <p>The other packages are on the <a href="${up}getting-started/">getting started</a> page.</p>`],
        ['Which icon weights are available in Flutter?', `<p>Icon Monks for Flutter ships four weights: light, regular, bold and fill. Regular is the default, so <code>IconMonks.house</code> and <code>IconMonks.regular.house</code> show the same icon. For other weights, add the weight name, for example <code>Icon(IconMonks.bold.heart)</code> or <code>Icon(IconMonks.light.house)</code>. Duotone is not available in the Flutter package because icon fonts are single-color.</p>
      <h3 class="sub">Weight table</h3>
      <p>Each weight is its own bundled font. The Dart API exposes <code>IconMonks</code> plus <code>IconMonksThin</code>, <code>IconMonksLight</code>, <code>IconMonksRegular</code>, <code>IconMonksBold</code> and <code>IconMonksFill</code>. The access code column is the call you write in Dart.</p>
      ${weightTable}
      ${weightStrip}
      <p>The house icon in each Flutter weight.</p>
      ${code('Icon(IconMonks.light.house)\nIcon(IconMonks.house)                          // regular, same as IconMonks.regular.house\nIcon(IconMonks.bold.heart, color: Colors.red)\nIcon(IconMonks.fill.star, size: 32)')}
      <p>Icon Monks ships one font file per weight: IconMonks-Light, IconMonks-Regular, IconMonks-Bold and IconMonks-Fill. The <code>Icon</code> widget's <code>weight</code> argument targets a variable-font axis and has no effect on these files.</p>
      <h3 class="sub">When to use each weight</h3>
      <p>Use regular for most interface icons around 24 px, bold at 16 px and below, and light at large sizes. Fill marks a selected tab or toggle. Stroke widths and typical jobs for every weight are in the guide to <a href="${up}guides/choose-icon-weight/">choosing an icon weight</a>.</p>`],
        ['How do I find an icon and its Dart name?', `<p>The <a href="${up}">icon browser</a> at iconmonks.co lists all 6,054 icons with search, categories and a weight switcher. Names on the site use kebab-case, and Dart names use camelCase, so arrow-right becomes <code>IconMonks.arrowRight</code> and brand logos end in Logo, such as <code>IconMonks.githubLogo</code>.</p>
      <h3 class="sub">Search icons on iconmonks.co</h3>
      <p>Search by name or tag in the <a href="${up}">icon browser</a>, or open the <a href="${up}categories/">categories</a>. A full list of all 6,054 names, with category and tags, is in <a href="${up}llms-full.txt">llms-full.txt</a>. Entries there use the kebab-case site name, and the top of the file shows the Dart form, such as <code>Icon(IconMonks.shoppingCart)</code>.</p>
      <h3 class="sub">Name mapping</h3>
      <p>Hyphens drop out and the following letter is capitalized. A brand whose site name ends in <code>-logo</code> ends in <code>Logo</code> in Dart.</p>
      ${nameTable}
      <h3 class="sub">Popular icons</h3>
      <p>Common icons are below with the site name and the Dart constant. The browser is the full catalog.</p>
      ${tiles}
      <p class="actions"><a class="btn primary" href="${up}">Browse all 70,000+ icons</a><a class="btn" href="${up}categories/">Browse by category</a></p>`],
        ['How do I change icon size and color?', `<p>Pass <code>size</code> and <code>color</code> to one <code>Icon</code>, or set both for a subtree with <code>IconTheme</code>. Icon Monks icons follow <code>IconTheme</code>.</p>
      <h3 class="sub">Per icon with size and color</h3>
      <p>These are the <code>Icon</code> widget's own arguments. Leave <code>size</code> and <code>color</code> off an icon to inherit the surrounding <code>IconTheme</code>.</p>
      ${code('Icon(IconMonks.bold.heart, color: Colors.red)\nIcon(IconMonks.fill.star, size: 32)')}
      <h3 class="sub">For a whole subtree with IconTheme</h3>
      <p>Wrap a row, a bar or a screen. Icons inside use that size and color unless they set their own.</p>
      ${code('IconTheme(\n  data: const IconThemeData(size: 20, color: Colors.indigo),\n  child: Row(children: [Icon(IconMonks.regular.house), Icon(IconMonks.regular.bell)]),\n)')}`],
        ['Where can I find a list of all Flutter icons?', `<p>The <a href="${up}">icon browser</a> lists every Icon Monks icon, with search, categories and a weight switcher. Use it when you want all 6,054 icons and a preview of each weight. You can also <a href="${up}categories/">browse by category</a>. Each icon page includes a Flutter snippet for that icon.</p>`],
        ['Will icon fonts make my app bigger?', `<p>For the regular shorthands like <code>IconMonks.house</code>, Flutter keeps only the glyphs your release build uses. Using another weight, like <code>IconMonks.bold.house</code>, bundles that weight's whole font (about 1 MB).</p>`],
        ['Can I use duotone icons in Flutter?', `<p>Duotone is not available in the Flutter package, because icon fonts are single-color. Use the <a href="${up}svg-icons/">SVG files</a> with <a href="https://pub.dev/packages/flutter_svg">flutter_svg</a>. Every icon has a duotone SVG.</p>`],
      ];
    },
    compareLink: true,
    faq: [
      ['Does it work on iOS, Android, web and desktop?', 'Yes. The icons are fonts bundled with the package, so they work on Android, iOS, web, macOS, Windows and Linux.'],
      ['Is duotone available?', 'Duotone is not available in the Flutter package, because icon fonts are single-color. Use the <a href="../svg-icons/">SVG files</a> with <a href="https://pub.dev/packages/flutter_svg">flutter_svg</a>.'],
      ['Does tree shaking remove unused icons?', 'For the regular shorthands like <code>IconMonks.house</code>, yes: Flutter keeps only the glyphs your release build uses. Using another weight, like <code>IconMonks.bold.house</code>, bundles that weight\'s whole font (about 1 MB).'],
      ['Is it free for commercial use?', 'Yes. icon_monks is MIT licensed, free for personal and commercial use, with no attribution needed in your interface. Keep the license notice if you redistribute the icon files. Details are on the <a href="../license/">license</a> page.'],
      ['Which Flutter and Dart versions are required?', 'icon_monks 0.5.0 requires Dart SDK 3.0.0 or later, before 4.0.0, and Flutter 3.10.0 or later. The only dependency is the Flutter SDK.'],
      ['How do I make an icon button accessible to screen readers?', 'Label an icon that carries meaning on its own with <code>semanticLabel</code>, for example <code>Icon(IconMonks.heart, semanticLabel: \'Favorite\')</code>. TalkBack and VoiceOver announce that label, and it does not appear on screen. For an IconButton, set <code>tooltip</code>, which Flutter uses for accessibility, for example <code>IconButton(icon: Icon(IconMonks.x), tooltip: \'Close\', onPressed: () {})</code>. When the icon sits next to visible text, leave <code>semanticLabel</code> unset so the text is the accessible name. The <a href="../guides/accessible-icons/">accessible icons guide</a> covers the same choice for the web.'],
    ] },
  { path: 'swiftui-icons/', short: 'SwiftUI icons', pkg: 'IconMonks', lang: 'Swift', install: `.package(url: "https://github.com/designmonks-llc/icon-monks", from: "${VERSION}")`, card: 'Swift Package Manager',
    blurb: 'A Swift package with vector assets for SwiftUI and UIKit.',
    llmsDescription: 'Free SwiftUI icons for iOS and macOS: 6,054 designs in five weights. Install with Swift Package Manager, then set size, color, Dynamic Type and labels.',
    title: () => 'SwiftUI Icons: Free Icons for iOS and macOS | Icon Monks',
    description: () => 'Free SwiftUI icons for iOS and macOS: 6,054 designs in five weights. Install with Swift Package Manager, then set size, color, Dynamic Type and labels.',
    h1: 'SwiftUI and iOS icons',
    lede: () => 'Icon Monks is a free, MIT licensed icon library for SwiftUI, with 6,054 designs in five weights: light, regular, bold, fill and duotone. Install the Swift package from GitHub, add <code>import IconMonks</code>, and show an icon with <code>IconMonkImage(.house)</code>. The package supports iOS 14, macOS 11, tvOS 14 and watchOS 7 or later.',
    weightsLabel: 'Light, regular (default), bold, fill and duotone',
    extraFacts: [['Assets', '30,270 SwiftUI vector assets'], ['Platforms', 'iOS 14+, iPadOS 14+, macOS 11+, tvOS 14+, watchOS 7+']],
    browseCount: '6,054',
    updated: '2026-12-29',
    sections: (up) => {
      const nameRows = [
        ['house', 'IconMonk.house'],
        ['arrow-right', 'IconMonk.arrowRight'],
        ['magnifying-glass', 'IconMonk.magnifyingGlass'],
      ];
      const nameTable = `<table class="wide"><thead><tr><th scope="col">Website</th><th scope="col">Swift</th></tr></thead><tbody>${nameRows.map(([site, swift]) => `<tr><th scope="row"><a href="${up}icon/${site}/"><code>${esc(site)}</code></a></th><td><code>${esc(swift)}</code></td></tr>`).join('')}</tbody></table>`;
      return [
        ['How do I add icons to a SwiftUI app?', `<p>Add the Icon Monks repository as a Swift package in Xcode or in <code>Package.swift</code>.</p>
      <h3 class="sub">Install in Xcode</h3>
      <ol class="steps"><li>Choose File &gt; Add Package Dependencies.</li><li>Enter <a href="https://github.com/designmonks-llc/icon-monks">https://github.com/designmonks-llc/icon-monks</a>.</li><li>Choose version ${VERSION} or later, add the package, and select the IconMonks library for your app target.</li></ol>
      <h3 class="sub">Install with Package.swift</h3>
      ${code(`dependencies: [\n    .package(url: "https://github.com/designmonks-llc/icon-monks", from: "${VERSION}")\n],`)}
      <p>Add the product to your target's dependencies:</p>
      ${code('.product(name: "IconMonks", package: "icon-monks")')}
      <p>Version ${VERSION} is current.</p>`],
        ['How do I show a SwiftUI icon?', `${code(`import SwiftUI\nimport IconMonks\n\nstruct HomeView: View {\n    var body: some View {\n        VStack {\n            IconMonkImage(.house)\n            Label {\n                Text("Home")\n            } icon: {\n                IconMonkImage(.house, size: 17)\n            }\n        }\n    }\n}`)}
      <p><code>IconMonkImage</code> is 24 points at the default text size and scales with Dynamic Type.</p>
      <h3 class="sub">Find the Swift name of an icon</h3>
      <p>Website names use hyphens, and Swift uses camelCase. The name is the same in every weight.</p>
      ${nameTable}
      <p>Each icon page shows copy-ready SwiftUI code. <code>IconMonk.allCases</code> lists every icon. If you have a website name as text, <code>IconMonk(rawValue: "arrow-right")</code> returns an optional <code>IconMonk</code> because <code>IconMonk</code> is a String-backed enum.</p>`],
        ['Which icon weights are available in SwiftUI?', `<p>Every design comes in five weights. Regular is the default.</p>
      ${code('IconMonkImage(.heart, weight: .light)\nIconMonkImage(.heart)                    // regular\nIconMonkImage(.heart, weight: .bold)\nIconMonkImage(.heart, weight: .fill)\nIconMonkImage(.heart, weight: .duotone)')}
      <p>Duotone draws its secondary path at 20% opacity. Both paths take the same foreground color. Use fill for a selected state and regular for the unselected state, as a design suggestion. See <a href="${up}guides/choose-icon-weight/">how to choose an icon weight</a>.</p>`],
        ['How do I change the size and color of a SwiftUI icon?', `<h3 class="sub">Scale with Dynamic Type</h3>
      ${code('IconMonkImage(.bell, weight: .bold, size: 20, relativeTo: .headline)\n    .foregroundStyle(.purple)')}
      <h3 class="sub">Set a fixed size</h3>
      ${code('Image(iconMonks: .house)\n    .resizable()\n    .scaledToFit()\n    .frame(width: 24, height: 24)\n    .foregroundStyle(.purple)')}
      <p>Icons are vector assets with preserved vector data and template rendering. Use size or frame to set the dimensions of Icon Monks icons.</p>
      <h3 class="sub">Color icons on older OS versions</h3>
      <p><code>.foregroundStyle(_:)</code> needs iOS 15, macOS 12, tvOS 15 or watchOS 8. On iOS 14, macOS 11, tvOS 14 and watchOS 7, use <code>.foregroundColor(_:)</code>.</p>
      ${code('IconMonkImage(.house)\n    .foregroundColor(.purple)')}
      <p>See <a href="${up}guides/change-icon-color-and-size/">how to change icon color and size</a>.</p>`],
        ['How do Icon Monks work with SF Symbols?', `<p>SF Symbols are Apple's built-in symbols. You can use both in the same view.</p>
      <table class="wide"><thead><tr><th scope="col">Option</th><th scope="col">Code</th><th scope="col">Source</th></tr></thead><tbody>
        <tr><th scope="row">Apple SF Symbols</th><td><code>Image(systemName: "house")</code></td><td>Built into Apple platforms</td></tr>
        <tr><th scope="row">Icon Monks</th><td><code>Image(iconMonks: .house)</code> or <code>IconMonkImage(.house)</code></td><td>Icon Monks Swift package</td></tr>
      </tbody></table>
      <p>Icon Monks uses the same icon names across its web, Flutter, Android and SwiftUI packages. This helps when an app and a website need matching icons.</p>`],
        ['How do I make SwiftUI icons accessible?', `<table class="wide"><thead><tr><th scope="col">Situation</th><th scope="col">What to do</th></tr></thead><tbody>
        <tr><th scope="row">Icon next to visible text</th><td>Hide the icon with <code>.accessibilityHidden(true)</code></td></tr>
        <tr><th scope="row">Icon-only button</th><td>Put <code>.accessibilityLabel(...)</code> on the button</td></tr>
        <tr><th scope="row">Standalone icon that carries meaning</th><td>Put <code>.accessibilityLabel(...)</code> on the icon</td></tr>
      </tbody></table>
      ${code('HStack {\n    IconMonkImage(.gear)\n        .accessibilityHidden(true)\n    Text("Settings")\n}\n\nButton {\n    // close the view\n} label: {\n    IconMonkImage(.x)\n}\n.accessibilityLabel("Close")\n\nIconMonkImage(.heart)\n    .accessibilityLabel("Favorite")')}
      <p>The package does not add labels or hide icons by default. Test with VoiceOver and with larger text sizes. See <a href="${up}guides/accessible-icons/">how to make icons accessible</a>.</p>`],
        ['How do I mirror SwiftUI icons for right-to-left languages?', `<p>Icon Monks has no mirroring option. For a directional icon, add Apple's modifier. Leave icons that should keep their direction, such as a clock or a check mark, without it.</p>
      ${code('IconMonkImage(.arrowRight)\n    .flipsForRightToLeftLayoutDirection(true)')}
      <p>This modifier mirrors the view only when the layout direction is right to left.</p>`],
        ['How do I use the icons in UIKit and AppKit?', `<h3 class="sub">UIKit</h3>
      ${code('import UIKit\nimport IconMonks\n\nlet tabIcon = IconMonk.gear.uiImage(.bold)\nlet imageView = UIImageView(image: tabIcon)\nimageView.tintColor = .systemPurple')}
      <p><code>uiImage()</code> returns an optional <code>UIImage</code> in template mode.</p>
      <h3 class="sub">AppKit</h3>
      ${code('import AppKit\nimport IconMonks\n\nif let menuIcon = IconMonk.gear.nsImage(.light) {\n    menuIcon.isTemplate = true\n}')}`],
        ['Can I use custom SVG icons in SwiftUI?', `<p>The Swift package already bundles its SVG files as vector assets, so you do not need to import them one by one. To use a single downloaded SVG, or an SVG of your own:</p>
      <ol class="steps"><li>Download the SVG from <a href="${up}svg-icons/">SVG icons</a>.</li><li>In Xcode, open your asset catalog and add an image set. Drag the SVG into it.</li><li>In the image set settings, set Render As to Template Image, and turn on Preserve Vector Data if you want the vector data kept.</li><li>Display the asset by its name.</li></ol>
      ${code('Image("heart-custom")\n    .resizable()\n    .scaledToFit()\n    .frame(width: 24, height: 24)\n    .foregroundStyle(.purple)')}
      <p>Here <code>heart-custom</code> is an example name for an image set in your own app. The Icon Monks package does not load arbitrary SVG files at runtime.</p>`],
        ['How many SwiftUI icons are included?', `<p>The Swift package includes 6,054 unique designs. Each comes in five weights, for 30,270 SwiftUI vector assets. Across the library, Icon Monks ships 30,270 SVGs and 90,810 files across SVG, Android and SwiftUI. Icon Monks is a free, open source library by <a href="https://www.designmonks.co/">Design Monks</a>, released under the <a href="${up}license/">MIT license</a>.</p>`],
      ];
    },
    related: (up) => `<h2>Related pages</h2>
  <ul class="cats"><li><a href="${up}guides/choose-icon-weight/">How to choose an icon weight</a></li><li><a href="${up}guides/change-icon-color-and-size/">How to change icon color and size</a></li><li><a href="${up}guides/accessible-icons/">How to make icons accessible</a></li><li><a href="${up}svg-icons/">SVG icons</a></li><li><a href="${up}license/">MIT license</a></li></ul>`,
    compareLink: true,
    faq: [
      ['Which platforms are supported?', 'The Swift package supports iOS 14 and later, iPadOS 14 and later, macOS 11 and later, tvOS 14 and later, and watchOS 7 and later. It installs with Swift Package Manager. Package.swift does not list visionOS.'],
      ['Can I use them alongside SF Symbols?', 'Yes. SF Symbols are Apple\'s built-in symbols and load with Image(systemName:). Icon Monks icons load with Image(iconMonks:) and render as template images, so both take the foreground color you set.'],
      ['Is duotone included?', 'Yes. Use weight: .duotone. Duotone is one of five weights: light, regular, bold, fill and duotone. Its secondary path is drawn at 20% opacity in the same color as the main path.'],
      ['Why is my SwiftUI icon the wrong size?', 'Call .resizable() on Image(iconMonks:) before applying .frame(width:height:). Add .scaledToFit() to keep its proportions. For an icon that grows with the user\'s text size, use IconMonkImage, which is 24 points by default.'],
      ['Can I use custom SVG icons in SwiftUI?', 'Yes. Install the Icon Monks Swift package to use its bundled SVG assets by name. For a single SVG, download it and add it to an image set in your own Xcode asset catalog, then display it with Image and the asset name.'],
      ['How do I find a SwiftUI icon name?', 'Convert the website\'s kebab-case name to camelCase. The icon arrow-right is IconMonk.arrowRight. Every icon page also shows SwiftUI code, and IconMonk.allCases lists every icon in the package.'],
      ['Are Icon Monks SwiftUI icons free for commercial use?', 'Yes. Icon Monks is free and open source under the MIT license, for personal and commercial use. No attribution is needed in your interface.'],
    ] },
  // Five weights in the Android AAR, including duotone. Compose icons are ImageVectors and XML icons are VectorDrawables.
  { path: 'jetpack-compose-icons/', short: 'Android icons', pkg: 'com.github.designmonks-llc:icon-monks', lang: 'Kotlin', install: `implementation("com.github.designmonks-llc:icon-monks:v${VERSION}")`, card: 'Gradle, via JitPack',
    blurb: 'Jetpack Compose ImageVectors and XML VectorDrawables.',
    title: () => 'Jetpack Compose Icons: Free Icons in 5 Weights for Android',
    description: () => 'Free Jetpack Compose icons as ImageVectors, plus XML VectorDrawables for Views. Five weights, Material 3 ready, installed from JitPack for Android apps.',
    h1: 'Jetpack Compose and Android icons',
    lede: (n) => `Icon Monks has ${n} icons in 5 weights. For Android, the library ships Compose <code>ImageVector</code>s and XML <code>VectorDrawable</code>s in all five weights, installed from JitPack.`,
    packageHtml: `<a href="https://jitpack.io/#designmonks-llc/icon-monks"><code>com.github.designmonks-llc:icon-monks</code></a>`,
    extraFacts: [['Requirements', 'minSdk 21']],
    preamble: `<p>Icon Monks gives Android apps Compose <code>ImageVector</code>s and XML <code>VectorDrawable</code>s in five weights, installed from <a href="https://jitpack.io/#designmonks-llc/icon-monks">JitPack</a> as <code>com.github.designmonks-llc:icon-monks:v${VERSION}</code>. Import one icon, such as <code>IconMonks.Regular.House</code>, and show it with the Compose <code>Icon</code> composable or an XML <code>ImageView</code>.</p>`,
    hidePopular: true,
    afterPopular: (up) => `<p>For a native Apple app with the same icons, see <a href="${up}swiftui-icons/">SwiftUI icons</a>.</p>`,
    sections: (up) => {
      const androidWeights = ['light', 'regular', 'bold', 'fill', 'duotone'];
      const xmlName = (n, w) => `im_${n.replace(/-/g, '_')}${w === 'regular' ? '' : '_' + w}`;
      const weightRows = [
        ['Light', 'IconMonks.Light.House', 'im_house_light'],
        ['Regular', 'IconMonks.Regular.House', 'im_house'],
        ['Bold', 'IconMonks.Bold.House', 'im_house_bold'],
        ['Fill', 'IconMonks.Fill.House', 'im_house_fill'],
        ['Duotone', 'IconMonks.Duotone.House', 'im_house_duotone'],
      ];
      const wrapCode = (s) => esc(s).replace(/([._])/g, '$1<wbr>');
      const weightTable = `<table class="wide"><thead><tr><th scope="col">Weight</th><th scope="col">Compose access</th><th scope="col">XML drawable name</th></tr></thead><tbody>${weightRows.map(([w, access, xml]) => `<tr><th scope="row">${w}</th><td><code>${wrapCode(access)}</code></td><td><code>${wrapCode(xml)}</code></td></tr>`).join('')}</tbody></table>`;
      const weightStrip = `<section class="weights" aria-label="House icon in the five Android weights">${androidWeights.map((w) => `<figure><img src="${up}${svgFile('house', w)}" alt="House icon, ${w} weight" width="64" height="64"><figcaption>${w[0].toUpperCase() + w.slice(1)}</figcaption></figure>`).join('')}</section>`;
      const nameRows = ['arrow-right', 'calendar-check', 'github-logo'].map((n) => [n, pascal(n), xmlName(n, 'regular')]);
      const nameTable = `<table class="wide"><thead><tr><th scope="col">Site name</th><th scope="col">Compose name</th><th scope="col">XML name</th></tr></thead><tbody>${nameRows.map(([site, compose, xml]) => `<tr><th scope="row"><a href="${up}icon/${site}/"><code>${esc(site)}</code></a></th><td><code>${esc(compose)}</code></td><td><code>${esc(xml).replace(/_/g, '_<wbr>')}</code></td></tr>`).join('')}</tbody></table>`;
      const popular = [...POPULAR, 'calendar-check', 'github-logo'];
      const tiles = `<ul class="tiles named">${popular.map((n) => `<li><a href="${up}icon/${n}/"><img src="${up}${svgFile(n, 'regular')}" alt="${esc(title(n))} icon" width="32" height="32" loading="lazy"><span>${esc(n)}<br>IconMonks.<wbr>Regular.<wbr>${esc(pascal(n))}</span></a></li>`).join('')}</ul>`;
      return [
        ['How do I add icons in Jetpack Compose?', `<h3 class="sub">Add the JitPack repository</h3>
      <p>The Android library is published on <a href="https://jitpack.io/#designmonks-llc/icon-monks">JitPack</a>. Add the repository next to <code>google()</code> and <code>mavenCentral()</code> in <code>settings.gradle.kts</code>.</p>
      ${code('// settings.gradle.kts\ndependencyResolutionManagement { repositories { google(); mavenCentral(); maven("https://jitpack.io") } }')}
      <h3 class="sub">Add the dependency</h3>
      <p>Add the implementation line to <code>app/build.gradle.kts</code>. Version ${VERSION} is the current release.</p>
      ${code(`// app/build.gradle.kts\nimplementation("com.github.designmonks-llc:icon-monks:v${VERSION}")`)}
      <h3 class="sub">Import and show an icon</h3>
      <p>Each icon is an extension property in the package for its weight. Import <code>IconMonks</code> and the icon, then pass it to <code>Icon</code>. Give a meaningful icon a <code>contentDescription</code>.</p>
      ${code('import com.designmonks.icons.IconMonks\nimport com.designmonks.icons.regular.House\n\nIcon(IconMonks.Regular.House, contentDescription = "Home")')}
      <p>The same <code>ImageVector</code>s work with <code>Icon</code>, <code>IconButton</code>, <code>NavigationBar</code> and other Material 3 components. The other packages are on the <a href="${up}getting-started/">getting started</a> page.</p>`],
        ['How do I change the icon weight in Compose?', `<p>Icon Monks for Android has five weights: Light, Regular, Bold, Fill and Duotone. Pick the weight object in the call, for example <code>Icon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)</code> or <code>Icon(IconMonks.Duotone.Star, contentDescription = null)</code>. Import each icon from the package for its weight.</p>
      <h3 class="sub">The five weights</h3>
      <p>Light, Regular and Bold are outlines. Fill is solid. Duotone draws the first path at 0.2 fill alpha, then the outline on top. Stroke widths and typical jobs for every weight are in the guide to <a href="${up}guides/choose-icon-weight/">choosing an icon weight</a>.</p>
      ${weightTable}
      ${weightStrip}
      <p>The house icon in light, regular, bold, fill and duotone.</p>
      <h3 class="sub">Weight examples</h3>
      <p>Bold with a tint, and duotone from the Android package. Size and color for Compose are also covered in the guide to <a href="${up}guides/change-icon-color-and-size/">changing icon color and size</a>.</p>
      ${code('import com.designmonks.icons.IconMonks\nimport com.designmonks.icons.regular.House\nimport com.designmonks.icons.bold.Heart\nimport com.designmonks.icons.duotone.Star\n\nIcon(IconMonks.Regular.House, contentDescription = "Home")\nIcon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)\nIcon(IconMonks.Duotone.Star, contentDescription = null)')}`],
        ['How do I use the icons in XML layouts?', `<p>The Android library includes 30,270 VectorDrawable files. Use them in Views with an <code>ImageView</code>, including layouts that still use XML.</p>
      <h3 class="sub">VectorDrawable names</h3>
      <p>Regular icons are named <code>im_&lt;name&gt;</code>, such as <code>@drawable/im_house</code>. Other weights add the weight, such as <code>@drawable/im_heart_fill</code> or <code>@drawable/im_house_light</code>.</p>
      <h3 class="sub">ImageView example with tint</h3>
      <p>Drawables use <code>?android:attr/colorControlNormal</code> as their tint, matching Material icons. Override the color with <code>app:tint</code>.</p>
      ${code('<ImageView android:src="@drawable/im_house" app:tint="@color/brand" />\n<ImageView android:src="@drawable/im_heart_fill" />')}
      <h3 class="sub">Copying a few drawables into your app</h3>
      <p>Copy <code>src/main/res/drawable</code> into your app if you only need a few icons. Keep the file names so <code>im_house</code> and <code>im_heart_fill</code> still resolve.</p>`],
        ['How do I find an icon and its name?', `<p>The <a href="${up}">icon browser</a> at iconmonks.co lists all 6,054 icons with search, categories and a weight switcher. Names on the site use kebab-case. Compose names use PascalCase, so arrow-right becomes <code>ArrowRight</code>. XML names use snake_case with the <code>im_</code> prefix, so the same icon is <code>im_arrow_right</code>.</p>
      <h3 class="sub">Search icons on iconmonks.co</h3>
      <p>Search by name or tag in the <a href="${up}">icon browser</a>, or open the <a href="${up}categories/">categories</a>. A full list of all 6,054 names, with category and tags, is in <a href="${up}llms-full.txt">llms-full.txt</a>. Entries there use the kebab-case site name.</p>
      <h3 class="sub">Name mapping</h3>
      <p>Hyphens drop out and each word is capitalized for Compose. XML replaces hyphens with underscores and adds <code>im_</code>.</p>
      ${nameTable}
      <h3 class="sub">Popular icons</h3>
      <p>Common icons are below with the site name and the regular Compose property. The browser is the full catalog.</p>
      ${tiles}
      <p class="actions"><a class="btn primary" href="${up}">Browse all 70,000+ icons</a><a class="btn" href="${up}categories/">Browse by category</a></p>`],
        ['Will all icons be added to my APK?', `<p>Each Compose icon is a separate extension property, so the icons you reference are the ones your code pulls in. In a release build, R8 code shrinking removes unused classes from the app and its libraries. Unused VectorDrawables leave the APK when resource shrinking is on. Enable both for the release build, with <code>minifyEnabled</code> and <code>shrinkResources</code> on older Android Gradle Plugin versions, or with the <code>optimization</code> block on newer versions.</p>`],
        ['How do I make icons accessible?', `<p>Pass <code>contentDescription</code> on the Compose <code>Icon</code>. A label is for an icon that carries meaning on its own, for example <code>Icon(IconMonks.Regular.House, contentDescription = "Home")</code>. TalkBack announces that label. When the icon sits next to visible text, or is purely decorative, set <code>contentDescription = null</code> so the text stays the accessible name. The <a href="${up}guides/accessible-icons/">accessible icons guide</a> covers the same choice for the web, Flutter and SwiftUI.</p>
      ${code('Icon(IconMonks.Regular.House, contentDescription = "Home")\nIcon(IconMonks.Bold.Heart, contentDescription = null, tint = Color.Red)')}
      <p>For an XML <code>ImageView</code>, set <code>android:contentDescription</code> when the icon carries meaning, and leave it unset when the icon is decorative next to text.</p>`],
      ];
    },
    compareLink: true,
    faq: [
      ['Will all icons be added to my APK?', 'No. Each Compose icon is a separate extension property, so the icons you reference are the ones your code pulls in. In a release build, R8 code shrinking removes unused classes from the app and its libraries. Unused VectorDrawables leave the APK when resource shrinking is on. Enable both for the release build.'],
      ['Can I use them with Material 3?', 'Yes. They are standard ImageVectors, so they work with Icon, IconButton, NavigationBar and any Material 3 component.'],
      ['Is there a version for Kotlin Multiplatform?', 'Not yet. The package targets Android. The SVG files work in other Kotlin targets.'],
      ['Can I use them with XML Views?', 'Yes. The library includes 30,270 VectorDrawable files. Regular icons use names such as <code>im_house</code>, and other weights add the weight, such as <code>im_heart_fill</code>. Show them in an <code>ImageView</code>, for example with <code>app:tint</code> to set a color.'],
      ['Is duotone included on Android?', 'Yes. The Android library includes duotone for Compose and for XML. In Compose, call <code>Icon(IconMonks.Duotone.Star, contentDescription = null)</code>. The first path is drawn at 0.2 fill alpha. The XML file is <code>im_star_duotone</code>.'],
      ['What is the minimum Android version?', 'The Android library sets minSdk 21 in its Gradle build.'],
      ['Is it free for commercial use?', 'Yes. The Android library is MIT licensed, free for personal and commercial use, with no attribution needed in your interface. Keep the license notice if you redistribute the icon files. Details are on the <a href="../license/">license</a> page.'],
    ] },
];

const LICENSE_FAQ = [
  ['Can I use Icon Monks in commercial projects?', 'Yes. The MIT license allows use in commercial products, client work, paid apps and templates at no cost.'],
  ['Do I have to credit Icon Monks?', 'No credit is needed in your product or interface. If you redistribute the icon files or packages themselves, keep the license notice with them.'],
  ['Can I modify the icons?', 'Yes. You can change their shapes, colors and sizes, and combine them with your own artwork.'],
  ['Can I use the icons in a logo or trademark?', 'You may, but other people can use the same icons too, so an icon on its own is not a distinctive mark. We recommend customizing it.'],
  ['Can I include the icons in an icon pack or UI kit I sell?', 'Yes, as long as the license notice is included with the redistributed icons.'],
];

const CSS = `:root{--paper:#f4f5f8;--sheet:#fff;--ink:#1b1e3a;--muted:#5d6280;--rule:#dfe2ec;--saffron:#5754d4;--fill:#aeacff;--on-fill:#1b1e3a;--display:'Funnel Display','Space Grotesk','Helvetica Neue',Arial,sans-serif;--body:'DM Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--mono:'IBM Plex Mono',ui-monospace,Menlo,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--paper:#11132a;--sheet:#191c38;--ink:#e8e9f4;--muted:#a0a4c4;--rule:#2c3058;--saffron:#aeacff;--fill:#aeacff;--on-fill:#1b1e3a;color-scheme:dark}:root:not([data-theme="light"]) img[src*="/svg/"]{filter:invert(1) hue-rotate(180deg)}}
:root[data-theme="dark"]{--paper:#11132a;--sheet:#191c38;--ink:#e8e9f4;--muted:#a0a4c4;--rule:#2c3058;--saffron:#aeacff;--fill:#aeacff;--on-fill:#1b1e3a;color-scheme:dark}:root[data-theme="dark"] img[src*="/svg/"]{filter:invert(1) hue-rotate(180deg)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.tiles span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.4em}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.6 var(--body)}a{color:inherit}
.wrap{max-width:1240px;margin:0 auto;padding:0 16px}
main.wrap{padding-block:32px 64px}.crumbs{list-style:none;display:flex;flex-wrap:wrap;gap:6px;padding:0;margin:0 0 20px;font-size:13px;color:var(--muted)}.crumbs li+li::before{content:"/";margin-right:6px}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
h1{font:400 clamp(34px,5vw,56px)/1.05 var(--display);margin:0 0 12px;letter-spacing:-.01em}h2{font:400 28px/1.2 var(--display);margin:48px 0 14px}h3{font:600 16px var(--body);margin:0 0 6px}h3.sub{margin:28px 0 8px;font-size:17px}h2+h3.sub{margin-top:4px}
.lede{font-size:18px;color:var(--muted);max-width:68ch;margin:0 0 24px}p{max-width:72ch}p a,.faq a{color:var(--saffron)}
pre{margin:0 0 12px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:14px;overflow-x:auto;font:13px/1.6 var(--mono)}code{font-family:var(--mono);font-size:.92em}p code,.lede code,.steps code{overflow-wrap:anywhere}
table{border-collapse:collapse;width:100%;max-width:720px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;overflow:hidden;font-size:14px}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--rule)}
.btn{display:inline-flex;align-items:center;font:600 14px var(--body);text-decoration:none;border-radius:10px;padding:10px 16px;border:1px solid var(--rule);background:var(--sheet)}.btn.primary{background:var(--fill);border-color:var(--fill);color:var(--on-fill)}
.actions{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;max-width:none}.hint{font-size:14px;color:var(--muted)}
.hero-icon{margin:8px 0 20px;background:var(--sheet);border:1px solid var(--rule);border-radius:18px;padding:32px 16px 20px;display:grid;justify-items:center;gap:20px}.hero-icon img{width:192px;height:192px}.hero-icon figcaption{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.weights{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:8px 0 20px}.weights figure{margin:0;background:var(--sheet);border:1px solid var(--rule);border-radius:14px;padding:20px 12px 12px;display:grid;justify-items:center;gap:8px}.weights figcaption{font-size:13px;color:var(--muted)}
.dl{font:500 12px var(--mono);color:var(--saffron);text-decoration:none}.dl:hover{text-decoration:underline}
.codes{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}.code{min-width:0}
.tiles{list-style:none;padding:0;margin:0 0 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.tiles a{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px 6px 10px;background:var(--sheet);border:1px solid transparent;border-radius:12px;text-decoration:none}.tiles a:hover{border-color:var(--saffron)}.tiles span{font:11px/1.2 var(--mono);color:var(--muted);text-align:center;overflow-wrap:anywhere}.tiles.named{grid-template-columns:repeat(auto-fill,minmax(168px,1fr))}.tiles.named span{line-height:1.35;-webkit-line-clamp:3;min-height:3.9em}table.wide{max-width:880px}.facts a{color:var(--saffron)}
.tags{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:6px}.tags a,.tags span{display:inline-block;font-size:13px;text-decoration:none;border:1px solid var(--rule);border-radius:99px;padding:4px 12px;background:var(--sheet)}.tags span{color:var(--muted)}
.unicode{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.uchar{font-size:40px;line-height:1;min-width:56px;text-align:center;border:1px solid var(--rule);border-radius:12px;padding:8px;background:var(--sheet)}
.cats{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}.cats a{display:flex;justify-content:space-between;gap:8px;text-decoration:none;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px 12px;font-weight:500}.cats a:hover{border-color:var(--saffron)}.cats span{font:12px var(--mono);color:var(--muted);align-self:center}
.catcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}.catcard{display:grid;gap:6px;padding:18px;background:var(--sheet);border:1px solid var(--rule);border-radius:14px;text-decoration:none}.catcard:hover{border-color:var(--saffron)}.catcard .row{display:flex;gap:10px;margin-bottom:8px;overflow:hidden}.catcard .n{font-size:13px;color:var(--muted)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.card{display:grid;gap:6px;align-content:start;padding:18px;background:var(--sheet);border:1px solid var(--rule);border-radius:14px;text-decoration:none;min-width:0}a.card:hover{border-color:var(--saffron)}.card p{margin:0;color:var(--muted);font-size:14px}.card code{font-size:12px;overflow-x:auto;white-space:nowrap;display:block;color:var(--muted)}
.faq{display:grid;gap:8px;max-width:820px}.faq details{background:var(--sheet);border:1px solid var(--rule);border-radius:12px;padding:0 16px}.faq summary{cursor:pointer;padding:14px 0;list-style:none;display:flex;justify-content:space-between;gap:12px}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";color:var(--saffron);font:500 20px/1 var(--mono)}.faq details[open] summary::after{content:"\\2212"}.faq summary h3{margin:0;font-size:15px}.faq details p{margin:0 0 16px;color:var(--muted)}
.license{white-space:pre-wrap}
.updated,.byline{font-size:13px;color:var(--muted);margin-top:40px}.updated a,.byline a{color:var(--saffron)}.byline{margin-top:24px}
table.facts th{width:180px;font-weight:600;vertical-align:top}table.compare{max-width:960px;display:block;overflow-x:auto}table.compare th,table.compare td{vertical-align:top}.steps{max-width:72ch;padding-left:22px}.steps li{margin-bottom:8px}main ul{max-width:72ch;padding-left:22px}main li{margin-bottom:8px}.card .card-h{font:600 16px var(--body);margin:0 0 6px}
a:focus-visible,summary:focus-visible{outline:2px solid var(--saffron);outline-offset:2px}
footer{border-top:1px solid var(--rule);padding-block:32px 40px;color:var(--muted);font-size:13px}.foot{display:grid;grid-template-columns:minmax(0,2fr) repeat(3,minmax(0,1fr));gap:24px}.foot h2{font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink);margin:0 0 12px}.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.foot a{text-decoration:none}.foot a:hover{color:var(--ink);text-decoration:underline}.foot p{margin:0;max-width:46ch}
.foot-base{margin:28px 0 0;padding-top:20px;border-top:1px solid var(--rule);max-width:none}.foot p a,.foot-base a{color:var(--ink)}.foot-base a{font-weight:500}
@media (max-width:720px){.foot{grid-template-columns:repeat(2,minmax(0,1fr))}.foot>div:first-child{grid-column:1/-1}table.facts,table.wide{display:block;overflow-x:auto;max-width:100%}table.facts th,table.facts td code{white-space:nowrap}table.facts th{width:auto}table.wide td code{white-space:normal}}
.glass-stage{display:flex;flex-wrap:wrap;gap:18px 22px;justify-content:center;align-items:flex-start;margin:8px 0 20px;padding:28px 16px;border-radius:18px;background:radial-gradient(circle at 16% 24%,#ff7a59 0 18%,transparent 42%),radial-gradient(circle at 84% 16%,#7c5cff 0 16%,transparent 40%),radial-gradient(circle at 72% 84%,#2dd4bf 0 18%,transparent 44%),linear-gradient(135deg,#1d4ed8,#db2777 55%,#f59e0b)}
.glass-tile{margin:0;display:grid;justify-items:center;gap:8px}
.glass-tile figcaption{font:12px var(--mono);color:#fff;text-shadow:0 1px 8px rgb(0 0 0 / .4);text-align:center}
.glass-icon{display:grid;place-items:center;width:64px;height:64px;border-radius:18px;background:rgb(255 255 255 / .18);border:1px solid rgb(255 255 255 / .35);-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%);box-shadow:inset 0 1px 0 rgb(255 255 255 / .5),0 8px 24px rgb(0 0 0 / .15);color:#fff}
.glass-stage .glass-icon img,.glass-stage .glass-icon img[src*="/svg/"]{width:32px;height:32px;filter:brightness(0) invert(1)!important}
`;

// What a name suffix means when an icon is a variant of another ({b} is the base icon's name).
const MODIFIERS = {
  slash: 'the crossed-out version of the {b} icon, for when it is off, blocked or unavailable',
  plus: 'the {b} icon with a plus badge, for adding or creating',
  minus: 'the {b} icon with a minus badge, for removing',
  x: 'the {b} icon with an x badge, for cancelling, closing or deleting',
  check: 'the {b} icon with a check badge, for done, approved or verified',
  warning: 'the {b} icon with a warning badge, for something that needs attention',
  question: 'the {b} icon with a question badge, for help or an unknown state',
  gear: 'the {b} icon with a gear badge, for settings and preferences',
  lock: 'the {b} icon with a lock badge, for private or protected items',
  'lock-open': 'the {b} icon with an open lock, for unlocked or shared items',
  heart: 'the {b} icon with a heart, for favorites and saved items',
  star: 'the {b} icon with a star, for featured or rated items',
  sparkle: 'the {b} icon with a sparkle, for new, AI or magic features',
  'magnifying-glass': 'the {b} icon with a magnifying glass, for search and inspection',
  share: 'the {b} icon with a share arrow, for sending or sharing',
  pencil: 'the {b} icon with a pencil, for editing',
  lightning: 'the {b} icon with a lightning bolt, for quick actions and power',
  clock: 'the {b} icon with a clock, for scheduled or pending items',
  shield: 'the {b} icon with a shield, for security and protection',
  user: 'the {b} icon with a person, for ownership and accounts',
  pause: 'the {b} icon with a pause badge, for paused or on-hold states',
  'push-pin': 'the {b} icon with a pin, for pinned items',
  code: 'the {b} icon with code brackets, for developer features',
  'arrow-up': 'the {b} icon with an up arrow, for uploading or increasing',
  'arrow-down': 'the {b} icon with a down arrow, for downloading or decreasing',
  circle: 'the {b} icon set inside a circle, for buttons and badges',
  square: 'the {b} icon set inside a square, for app-style tiles',
  dashed: 'a dashed outline of the {b} icon, for drafts, placeholders and drop zones',
  half: 'the {b} icon half filled, for partial states and ratings',
  open: 'the open version of the {b} icon',
  simple: 'a simplified version of the {b} icon, for small sizes',
  discount: 'the {b} icon with a discount badge, for sales and offers',
  scan: 'the {b} icon in scan corners, for scanning and recognition',
  'currency-dollar': 'the {b} icon with a dollar sign, for prices and payments',
};

// Comparison pages (compare/<slug>-alternative/). The owner allowed naming other icon libraries on these pages only
// (2026-11-03). Every figure comes from each library's npm package as checked on COMPARE_CHECKED; recount before
// changing a number. `styles` and `packages` describe the published packages, not plans or community ports.
const COMPARE_CHECKED = '2026-12-23';
const COMPARE = [
  { slug: 'lucide', name: 'Lucide', pkg: 'lucide-static 1.96.0', icons: 2537, files: 2537, license: 'ISC',
    title: 'Lucide Alternative: Icon Monks vs Lucide | Icon Monks',
    description: 'Looking for a Lucide alternative? Compare Icon Monks and Lucide on icon count, weights, license and React, Vue, Flutter, SwiftUI and Jetpack Compose support.',
    styles: 'One outline style with an adjustable stroke width',
    packages: ['React', 'Vue', 'Svelte', 'Angular', 'Solid', 'Preact', 'React Native'],
    them: 'You want one consistent outline style, mostly building for the web, and like being able to change the stroke width in code. Lucide stays a good fit when that single outline look already covers the product and the team wants to keep the current stroke control.',
    us: `Icon Monks has ${'{u}'} icons to Lucide's 2,537, and each comes in five weights, including fill and duotone for selected states. It also ships native packages for Flutter, SwiftUI and Jetpack Compose, so the same names can travel from a web app to iOS and Android.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Lucide has {n} icons in one outline style with an adjustable stroke. Pick Lucide when you want that single outline look and stroke control on the web.` },
  { slug: 'heroicons', name: 'Heroicons', pkg: 'heroicons 2.2.0', icons: 324, files: 1288, license: 'MIT',
    title: 'Heroicons Alternative: Icon Monks vs Heroicons | Icon Monks',
    description: 'Looking for a Heroicons alternative? Compare Icon Monks and Heroicons on icon count, weights, license and React, Flutter, SwiftUI and Compose support.',
    styles: 'Outline and solid at 24 px, plus solid at 20 px (mini) and 16 px (micro)',
    packages: ['React', 'Vue'],
    them: 'You build with Tailwind CSS, need a small, carefully tuned core set, and want icons drawn for exact pixel sizes. Heroicons stays the better pick when 324 concepts already cover the screens and the product is built around that Tailwind look.',
    us: `Heroicons covers 324 concepts. Icon Monks covers ${'{u}'}, so you rarely hit a missing icon. You also get light, bold and duotone weights and native mobile packages for Flutter, SwiftUI and Jetpack Compose.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Heroicons has {n} icons drawn for exact pixel sizes. Pick Heroicons when you build with Tailwind CSS and that small core set already covers the product.` },
  { slug: 'phosphor', name: 'Phosphor', pkg: '@phosphor-icons/core 2.1.1', icons: 1512, files: 9072, license: 'MIT',
    title: 'Phosphor Alternative: Icon Monks vs Phosphor | Icon Monks',
    description: 'Looking for a Phosphor alternative? Compare Icon Monks and Phosphor on icon count, weights, license and React, Flutter, SwiftUI and Compose support.',
    styles: 'Outline weights plus fill and duotone, with 1,512 icons in each style',
    packages: ['React', 'Vue', 'Web Components', 'Flutter', 'Swift'],
    packageNote: 'React Native support is available as a community project.',
    them: 'You already use Phosphor across a product and its 1,512 icons cover what you need. Staying put is reasonable when the current screens are consistent and a migration would touch a large codebase for little gain.',
    us: `Both come in outline, fill and duotone weights. Icon Monks has ${'{u}'} icons, about four times as many, so screens rarely need a second icon set to fill gaps. Native Flutter, SwiftUI and Jetpack Compose packages ship with the same names.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Phosphor has {n} icons with outline, fill and duotone styles. Pick Phosphor when you already use it across a product and 1,512 icons cover what you need.` },
  { slug: 'tabler-icons', name: 'Tabler Icons', pkg: '@tabler/icons 3.61.0', icons: 5719, files: 7095, license: 'MIT',
    title: 'Tabler Icons Alternative: Free MIT SVG Icons | Icon Monks',
    description: 'Looking for a Tabler Icons alternative? Compare Icon Monks and Tabler Icons on icon count, weights, license and React, Flutter, SwiftUI and Compose support.',
    styles: 'Outline for every icon, plus a filled version of 1,376 icons',
    packages: ['React', 'Vue', 'Svelte', 'Angular', 'Preact', 'React Native', 'Web font'],
    them: 'You want a very large outline set for the web and an adjustable stroke width. Tabler Icons stays a strong pick when the product lives on the web and a filled version of some icons is enough.',
    us: `Icon Monks has a filled version of every one of its ${'{u}'} icons, plus light, bold and duotone, and native Flutter, SwiftUI and Compose packages. That helps when selected states need a solid icon for every concept, including ones Tabler Icons leaves as outline only.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Tabler Icons has {n} outline icons, with a filled version of 1,376. Pick Tabler Icons when you want a very large outline set for the web and an adjustable stroke width.` },
  { slug: 'font-awesome', name: 'Font Awesome Free', pkg: '@fortawesome/fontawesome-free 7.3.1', icons: 2606, files: 2883, license: 'CC BY 4.0 for icons, OFL 1.1 for fonts, MIT for code',
    title: 'Font Awesome Alternative: Free MIT SVG Icons | Icon Monks',
    description: 'Looking for a Font Awesome alternative? Compare Icon Monks and Font Awesome on icon count, weights, license and React, Flutter, SwiftUI and Compose support.',
    styles: 'Solid (2,001 icons), regular (273) and brands (609). More styles are in the paid Pro plan',
    packages: ['React', 'Vue', 'Angular'],
    them: 'Your team already knows Font Awesome, or you need its paid Pro styles and brand coverage. Font Awesome Free stays useful when those brand marks and the familiar class names already sit in the product.',
    us: `Every Icon Monks icon is MIT licensed with no attribution needed, and all ${'{u}'} icons come in all five weights for free. There is no paid tier. Native packages cover Flutter, SwiftUI and Jetpack Compose as well as React and Vue.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Font Awesome Free has {n} icons across solid, regular and brands. Pick Font Awesome Free when your team already knows it, or you need its paid Pro styles.`,
    licenseNote: 'Font Awesome Free licenses icons under CC BY 4.0, fonts under OFL 1.1 and code under MIT. The license file says downloaded files already contain embedded comments with sufficient attribution, so normal use of those files needs no extra visible credit. Icon Monks is MIT licensed with no attribution needed.' },
  { slug: 'material-symbols', name: 'Material Symbols', pkg: '@material-symbols/svg-400 0.51.0 (an npm build of Google\'s set)', icons: 3949, files: 23694, license: 'Apache 2.0',
    title: 'Material Symbols Alternative: Free MIT Icons | Icon Monks',
    description: 'Looking for a Material Symbols alternative? Compare Icon Monks and Material Symbols on icon count, weights, license and support for React, Flutter and SwiftUI.',
    styles: 'Outlined, rounded and sharp, each with a fill toggle. The variable font also offers weight and grade',
    packages: ['Variable web font from Google Fonts', 'SVG files'],
    them: 'You follow Material Design, especially on Android, and want the variable-font controls for weight, grade and fill. Material Symbols stays the better pick when the product should match that system look.',
    us: `Icon Monks has ${'{u}'} icons with a look that is independent of one design system, and ships ready-made components for React, Vue, Flutter, SwiftUI and Compose. Every icon uses the same five weights, so a mixed web and native product can keep one set of names.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Material Symbols has {n} icons in outlined, rounded and sharp styles. Pick Material Symbols when you follow Material Design and want the variable-font controls.` },
  { slug: 'feather', name: 'Feather', pkg: 'feather-icons 4.29.2', icons: 287, files: 287, license: 'MIT',
    title: 'Feather Alternative: Icon Monks vs Feather | Icon Monks',
    description: 'Looking for a Feather alternative? Compare Icon Monks and Feather on icon count, weights, license and React, Vue, Flutter, SwiftUI and Compose support.',
    styles: 'One outline style',
    packages: ['JavaScript'],
    them: 'You only need a few hundred simple outline icons and are happy with a set that rarely changes. Feather stays a good fit for a small marketing site that already uses those outlines and does not need fill, duotone or native mobile packages.',
    us: `Feather has 287 icons. Icon Monks has ${'{u}'} in five weights, with regular releases and native mobile packages. That extra coverage helps once a product grows past a short list of common actions. Fill and duotone also make selected states and empty screens easier to mark without mixing in a second set.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Feather has {n} icons in one outline style. Pick Feather when you only need a few hundred simple outline icons and a set that rarely changes.` },
  { slug: 'bootstrap-icons', name: 'Bootstrap Icons', pkg: 'bootstrap-icons 1.13.2', icons: 2078, files: 2078, license: 'MIT',
    title: 'Bootstrap Icons Alternative: Free MIT Icons | Icon Monks',
    description: 'Looking for a Bootstrap Icons alternative? Compare Icon Monks and Bootstrap Icons on icon count, weights, license and React, Flutter and SwiftUI support.',
    styles: 'Outline, with 705 filled versions published as separate icons',
    packages: ['Web font', 'SVG files'],
    them: 'You build on Bootstrap and want icons that match its look out of the box. Bootstrap Icons stays the better pick when the product already uses Bootstrap components and that visual match matters more than native mobile packages.',
    us: `Icon Monks gives every one of its ${'{u}'} icons five matching weights and ships typed components for React and Vue plus Flutter, SwiftUI and Compose packages. Fill is a weight of the same icon, so selected states do not need a second icon name.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Bootstrap Icons has {n} icons, with 705 filled versions published as separate icons. Pick Bootstrap Icons when you build on Bootstrap and want icons that match its look.` },
  { slug: 'iconoir', name: 'Iconoir', pkg: 'iconoir 7.12.2', icons: 1383, files: 1671, license: 'MIT',
    title: 'Iconoir Alternative: Icon Monks vs Iconoir | Icon Monks',
    description: 'Looking for an Iconoir alternative? Compare Icon Monks and Iconoir on icon count, weights, license and React, Vue, Flutter, SwiftUI and Compose support.',
    styles: 'Regular for every icon, plus a solid version of 288 icons',
    packages: ['React', 'React Native', 'Vue', 'Flutter', 'Swift'],
    them: 'You like Iconoir\'s drawing style and its 1,383 icons cover your product. Iconoir stays a good pick when that look is already approved and the missing solid variants are few.',
    us: `Icon Monks has ${'{u}'} icons and a fill and duotone version of every one, plus light and bold, and a Jetpack Compose package for Android. Vue support is included as well, with the same icon names as the React package.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Iconoir has {n} icons, with a solid version of 288. Pick Iconoir when you like its drawing style and 1,383 icons cover your product.` },
  { slug: 'remix-icon', name: 'Remix Icon', pkg: 'remixicon 4.9.1', icons: 1539, files: 3229, license: 'Remix Icon License 1.0 (free to use, with limits on resale as an icon pack. The npm listing still says Apache 2.0)',
    title: 'Remix Icon Alternative, Free and MIT Licensed | Icon Monks',
    description: 'Looking for a Remix Icon alternative? Compare Icon Monks and Remix Icon on icon count, weights, license and React, Flutter, SwiftUI and Compose support.',
    styles: 'Line and fill for every icon',
    packages: ['React', 'Vue', 'Web font'],
    them: 'You want a neutral line-and-fill pair for web and design work and do not need native mobile packages. Remix Icon stays a good fit when that pair already matches the product and the license terms are acceptable.',
    us: `Icon Monks is plain MIT with no extra conditions, has ${'{u}'} icons, and adds light, bold and duotone weights to outline and fill. Native Flutter, SwiftUI and Jetpack Compose packages use the same names as the web packages.`,
    answer: `Pick Icon Monks when you need a larger set with matching weights and native packages for Flutter, SwiftUI and Jetpack Compose. Icon Monks has {u} icons in five weights under MIT. Remix Icon has {n} icons in line and fill. Pick Remix Icon when you want a neutral line-and-fill pair for web and design work.`,
    licenseNote: 'Remix Icon uses Remix Icon License 1.0. The icons are free to use in products, and the license bars selling them as a standalone icon pack. Attribution is optional. The npm listing still says Apache 2.0. Icon Monks is plain MIT with no extra conditions.' },
];

// Flaticon (compare/flaticon-alternative/) is an icon marketplace with no npm package, so its figures come from
// flaticon.com's home, pricing and terms pages as checked on `checked`. Recheck them there before changing one.
const FLATICON = { slug: 'flaticon', name: 'Flaticon', checked: '2026-12-23',
  what: 'A marketplace of icons and stickers from many designers, run by Magnific AI, S.L.U.',
  icons: '18.0M+ icons and stickers',
  styles: 'Many styles, which vary by designer. Its own UIcons set has 50,400+ interface icons in 9 styles',
  license: 'Free accounts must credit the author and link to Flaticon. Premium removes attribution',
  licenseShort: 'Free with attribution, or Premium',
  price: '8.25 USD a month, billed 99 USD a year',
  prices: 'Free with attribution, or Premium at 12.99 USD a month or 99 USD a year',
  freeFormats: 'PNG (SVG, EPS, PSD and Base64 need Premium)',
  packages: 'Website downloads, an icon font for UIcons, a Figma plugin and an API' };

// How-to articles. `published` is the first release date; dateModified follows each release.
const GUIDES = [
  { path: 'guides/use-icons-in-figma/', short: 'Icons in Figma', published: '2026-10-28', icons: ['figma-logo', 'copy', 'download', 'palette'],
    title: 'Free Icons for Figma: Copy, Paste and Library | Icon Monks',
    description: 'Free icons for Figma from Icon Monks. Open the Figma Community library with 6,054 icons in five weights, or copy any icon as SVG and paste it onto the canvas.',
    h1: 'How to use free Icon Monks icons in Figma',
    lede: `There are two free ways to use Icon Monks icons in Figma. Open the <a href="${FIGMA_URL}">Icon Monks library on Figma Community</a>, where all 6,054 icons are components with a Weight property for light, regular, bold, fill and duotone. Or copy any icon as SVG from <a href="https://www.iconmonks.co/">iconmonks.co</a> and paste it onto the canvas. Both give you editable vector shapes that you can resize and recolor. Icon Monks is MIT licensed, so no credit is needed.`,
    hideSteps: true,
    steps: [
      ['Open the library', 'Go to "70,000+ Free Icons - Icon Monks Open Source Icon Library" on Figma Community and press Open in Figma. Figma adds an editable copy to your account.'],
      ['Insert an icon from Assets', 'Search the Assets panel by name or tag and drag the icon onto the canvas. Tags are built in, so searching for delete also finds trash.'],
      ['Switch weights with variants', 'Each icon is a component set. Select the icon and choose light, regular, bold, fill or duotone under Weight in the right panel. Size and color stay the same.'],
      ['Use the icons in your other files', 'Publish your copy as a team library if your Figma plan includes libraries, then turn it on from the Assets panel. Without libraries, copy an icon from your copy of the file and paste it where you need it.'],
      ['Copy and paste a single SVG', 'Open the icon browser and find the icon. Pick a weight, size and color. Press Copy SVG. Click the Figma canvas and paste with Cmd+V or Ctrl+V. The icon arrives as an editable vector layer. If paste does nothing, download the SVG file and drag it onto the canvas.'],
      ['Download SVG files and drag them in', 'In the detail panel download the icon as SVG or PDF and drag it onto the canvas. SVG and PDF stay sharp at any size. PNG and WebP exports go up to 1024 px for slides and documents.'],
    ],
    sections: (up) => [
      ['Three ways to get Icon Monks icons into Figma', '<table><tr><th>Way</th><th>Best for</th><th>What you get</th></tr>'
        + '<tr><td>Figma Community library</td><td>Using many icons across files</td><td>Components with a Weight property</td></tr>'
        + '<tr><td>Copy SVG and paste</td><td>One or a few icons, fast</td><td>An editable vector layer</td></tr>'
        + '<tr><td>Download SVG and drag</td><td>Offline files or a set of files</td><td>SVG files you can keep in the repo</td></tr></table>'
        + '<p>A public Figma plugin is in review. See the <a href="#plugin-status">plugin status section</a> below.</p>'],
      ['Use the Figma Community library', `<h3 class="sub">Open the library</h3><p>Go to "70,000+ Free Icons - Icon Monks Open Source Icon Library" on Figma Community and press Open in Figma. Figma adds an editable copy to your account.</p>`
        + `<h3 class="sub">Insert an icon from Assets</h3><p>Search the Assets panel by name or tag and drag the icon onto the canvas. Tags are built in, so searching for delete also finds trash.</p>`
        + `<h3 class="sub">Switch weights with variants</h3><p>Each icon is a component set. Select the icon and choose light, regular, bold, fill or duotone under Weight in the right panel. Size and color stay the same. See <a href="${up}guides/choose-icon-weight/">how to choose an icon weight</a>.</p>`
        + `<h3 class="sub">Use the icons in your other files</h3><p>Publish your copy as a team library if your Figma plan includes libraries, then turn it on from the Assets panel. Without libraries, copy an icon from your copy of the file and paste it where you need it.</p>`],
      ['Copy and paste a single SVG', `<ol class="steps"><li>Open the <a href="https://www.iconmonks.co/">icon browser</a> and find the icon.</li><li>Pick a weight, size and color.</li><li>Press Copy SVG.</li><li>Click the Figma canvas and paste with Cmd+V or Ctrl+V. The icon arrives as an editable vector layer.</li><li>If paste does nothing, download the SVG file and drag it onto the canvas.</li></ol>`],
      ['Download SVG files and drag them in', `<p>In the detail panel download the icon as SVG or PDF and drag it onto the canvas. SVG and PDF stay sharp at any size. PNG and WebP exports go up to 1024 px for slides and documents. Each icon page, like the <a href="https://www.iconmonks.co/icon/house/">house icon</a>, links the SVG for every weight.</p>`],
      ['Filled shapes, strokes and flattening', '<ul><li>Every Icon Monks icon is a filled shape on a 256 by 256 viewBox, drawn with no strokes.</li><li>Because there are no strokes, you do not need Outline stroke or Flatten to recolor the icon. Select it and change the fill.</li><li>The stroke weight look is built into each weight, so resizing with the Scale tool (K) keeps the proportions.</li><li>If you later add your own stroke to an icon, Outline stroke turns that stroke into a filled shape.</li></ul>'],
      ['Change color and bind variables', `<ul><li>Select the icon and change its color under Selection colors.</li><li>To recolor many icons at once, select them all and change Selection colors once.</li><li>Apply a color style or a color variable so instances follow your theme.</li><li>Duotone icons have a second layer at 20% opacity. Keep both layers when you recolor, so the lighter shape stays lighter.</li></ul><p>See <a href="${up}guides/change-icon-color-and-size/">how to change icon color and size</a>.</p>`],
      ['Build your own components and variants', '<ul><li>Make a component from an icon you pasted, so copies stay linked.</li><li>If you paste several weights of one icon, you can combine them into a component set with your own Weight property.</li><li>The Community library already ships this setup, so most teams can skip this step.</li></ul>'],
      ['Import many SVGs at once from GitHub or npm', `<ol class="steps"><li>Get the files from the <a href="https://github.com/designmonks-llc/icon-monks">Icon Monks GitHub repo</a> in the <code>svg/</code> folders, or install <code>@icon-monks/core</code> from npm, where the files are in <code>assets/bold</code>, <code>assets/duotone</code>, <code>assets/fill</code>, <code>assets/light</code> and <code>assets/regular</code>. See <a href="${up}svg-icons/">SVG icons</a>.</li><li>Pick one weight folder, or several.</li><li>Drag the SVG files onto the Figma canvas. Figma places each file as a vector layer.</li><li>Rename and group the layers, then make components if you want to reuse them.</li></ol><p>6,054 icons in five weights make 30,270 SVG files, so importing one weight at a time keeps the file lighter.</p>`],
      ['Figma plugin and Community file status', '<p>Icon Monks is on Figma Community as a free library file. A Figma plugin is in review and will be linked here once it is public.</p>', 'plugin-status'],
      ['Sketch, Illustrator and Framer', '<p>The same SVG works everywhere: paste it into Sketch or Framer, or open the SVG or PDF file in Illustrator. Because every icon is one flat path with no strokes, it does not need outlining or flattening, and it looks exactly like the coded version your developers ship.</p>'],
      ['Keep design and code in sync', `<p>Use the same icon name in design and code. The <code>house</code> component in Figma is <code>&lt;House /&gt;</code> in React, <code>IconMonks.house</code> in Flutter and <code>.house</code> in SwiftUI, so handoff needs no lookup table. See <a href="${up}getting-started/">Get started</a> for each platform.</p><p>For Apple apps, follow the <a href="${up}swiftui-icons/">SwiftUI icons</a> setup.</p>`],
    ],
    faq: [
      ['Is there a free icon library for Figma from Icon Monks?', 'Yes. 70,000+ Free Icons - Icon Monks Open Source Icon Library is free on Figma Community. It has 6,054 icons in five weights: light, regular, bold, fill and duotone.'],
      ['Is there an Icon Monks plugin for Figma?', 'Not publicly yet. The plugin is in review on Figma Community. Until it is public, use the Community library file or copy any icon as SVG from iconmonks.co.'],
      ['Where do I find icons in Figma?', 'Open the Assets panel and search your copy of the Icon Monks library by name or tag. For a single icon, copy the SVG from iconmonks.co and paste it onto the canvas.'],
      ['How do I import an SVG icon into Figma?', 'Copy the SVG from the icon browser and paste it onto the canvas, or download the SVG file and drag it in. It becomes an editable vector layer.'],
      ['How do I change the color of an icon in Figma?', 'Select the icon and change its color under Selection colors. The icons are filled shapes, so they recolor like any other vector layer. For many icons, select them all and change the color once.'],
      ['Do Icon Monks icons need Outline stroke in Figma?', 'No. They are filled shapes with no strokes, so they recolor and resize without outlining.'],
      ['How do I switch an icon between weights in Figma?', 'Select the icon from the Community library and choose light, regular, bold, fill or duotone under Weight in the right panel.'],
      ['Can I use the icons in client and commercial work without credit?', 'Yes. The MIT license lets you use the icons in client and commercial work with no credit needed in your interface.'],
    ] },
  { path: 'guides/change-icon-color-and-size/', short: 'Color and size', published: '2026-10-28', icons: ['palette', 'arrows-out', 'paint-brush', 'sliders-horizontal'],
    title: 'How to Change Icon Color and Size (React, Flutter, iOS)',
    description: 'Change the color and size of Icon Monks icons in React, Vue, web components, CSS icon fonts, inline SVG, Flutter, SwiftUI and Jetpack Compose, with code for each.',
    h1: 'How to change icon color and size',
    lede: 'Every Icon Monks icon draws in currentColor, so by default it takes the text color and scales as a vector. To set them yourself, use the size and color props in React, Vue and the web component, CSS for fonts and inline SVG, and the platform\'s own icon APIs on Flutter, SwiftUI and Android.',
    sections: () => [
      ['Quick reference', '<table><tr><th>Platform</th><th>Size</th><th>Color</th></tr>'
        + '<tr><td>React</td><td><code>size={32}</code></td><td><code>color="crimson"</code></td></tr>'
        + '<tr><td>Vue</td><td><code>:size="32"</code></td><td><code>color="crimson"</code></td></tr>'
        + '<tr><td>Web component</td><td><code>size="32"</code></td><td><code>color="crimson"</code></td></tr>'
        + '<tr><td>Icon font</td><td><code>font-size: 32px</code></td><td><code>color: crimson</code></td></tr>'
        + '<tr><td>Inline SVG</td><td><code>width</code> / <code>height</code></td><td>CSS <code>color</code> (currentColor)</td></tr>'
        + '<tr><td>Flutter</td><td><code>size: 32</code></td><td><code>color: Colors.red</code></td></tr>'
        + '<tr><td>SwiftUI</td><td><code>size: 32</code></td><td><code>.foregroundStyle(.red)</code></td></tr>'
        + '<tr><td>Jetpack Compose</td><td><code>Modifier.size(32.dp)</code></td><td><code>tint = Color.Red</code></td></tr></table>'],
      ['React and Vue', code(`// React\n<Heart size={32} color="crimson" weight="fill" />\n\n<!-- Vue -->\n<Heart :size="32" color="crimson" weight="fill" />`) + '<p>Leave out <code>color</code> to inherit the text color. Set defaults for a whole tree with <code>IconContext</code> in React or <code>provide(IconContextKey, …)</code> in Vue.</p><p>With Tailwind CSS, use size and text color classes instead. See <a href="../../guides/tailwind-css-icons/">Tailwind CSS icons</a>.</p>'],
      ['Web component, icon font and SVG', code(`<icon-monks name="heart" size="32" color="crimson"></icon-monks>\n\n<i class="im im-heart" style="font-size: 32px; color: crimson"></i>\n\n<svg width="32" height="32" style="color: crimson"> … </svg>`) + '<p>Icon fonts and inline SVGs behave like text: change <code>font-size</code> or <code>width</code> and <code>color</code> in CSS, including on <code>:hover</code>. For setup and weights, see the <a href="../../icon-font/">icon font</a> page. For setup and attributes, see <a href="../../web-components/">web component icons</a>.</p>'],
      ['Flutter', code(`Icon(IconMonks.heart, size: 32, color: Colors.red)\n\n// or for a whole subtree\nIconTheme(data: IconThemeData(size: 24, color: Colors.indigo), child: …)`)],
      ['SwiftUI and UIKit', code(`IconMonkImage(.heart, weight: .fill, size: 32)   // scales with Dynamic Type\n    .foregroundStyle(.red)\n\nlet image = IconMonk.heart.uiImage(.bold)          // UIKit, tint with tintColor`) + '<p>For install steps and more weights, see <a href="../../swiftui-icons/">SwiftUI icons</a>.</p>'],
      ['Jetpack Compose', code(`Icon(\n    IconMonks.Fill.Heart,\n    contentDescription = "Favorite",\n    tint = Color.Red,\n    modifier = Modifier.size(32.dp),\n)`)],
    ],
    faq: [
      ['Why does my icon have the wrong color?', 'Icons use currentColor, so they inherit the color of their parent. Set color on the icon itself, or on the element around it.'],
      ['Can I use a gradient?', 'Yes, with inline SVG: define a linearGradient and set the path fill to it. Fonts and the native packages support a single color.'],
      ['What size should icons be?', 'Most interfaces use 20 to 24 px. Use the bold weight at 16 px and below so lines stay readable, and light at 48 px and above.'],
    ] },
  { path: 'guides/svg-vs-icon-font/', short: 'SVG vs icon font', published: '2026-10-28', icons: ['file-svg', 'text-aa', 'scales', 'code'],
    title: 'SVG Icons vs Icon Fonts: Which Should You Use? | Icon Monks',
    description: 'SVG icons and icon fonts compared on color, duotone, accessibility, performance and setup, with a clear recommendation for each kind of project.',
    h1: 'SVG icons vs icon fonts: which should you use?',
    lede: 'Use SVG icons, through a component package or inline SVG, for most modern apps: they support duotone, scale perfectly and only ship the icons you use. Use an icon font when you need icons in plain HTML or CSS with no build step and a single color is enough.',
    sections: () => [
      ['Side-by-side comparison', '<table><tr><th></th><th>SVG (components or files)</th><th>Icon font</th></tr>'
        + '<tr><td>Setup</td><td>npm package or copy a file</td><td>One stylesheet link</td></tr>'
        + '<tr><td>Colors</td><td>Any color, plus duotone</td><td>One color per icon</td></tr>'
        + '<tr><td>Weights in Icon Monks</td><td>All five</td><td>Four (no duotone)</td></tr>'
        + '<tr><td>Bundle size</td><td>Only the icons you import</td><td>Whole font per weight, cached once</td></tr>'
        + '<tr><td>Rendering</td><td>Pixel-exact vector</td><td>Text rendering, can blur slightly at odd sizes</td></tr>'
        + '<tr><td>Accessibility</td><td>aria-label / title on the SVG</td><td>Needs aria-hidden plus a text label</td></tr>'
        + '<tr><td>Best for</td><td>React, Vue, Next.js, native apps</td><td>Static sites, WordPress, CSS-only themes</td></tr></table>'],
      ['When to choose SVG', '<p>Pick SVG when you use a framework, need duotone or multicolor icons, care about bundle size, or want icons that render identically everywhere. The <a href="../../react-icons/">React</a> and <a href="../../vue-icons/">Vue</a> packages and the <a href="../../web-components/">web component</a> all render SVG.</p>'],
      ['When to choose an icon font', '<p>Pick the <a href="../../icon-font/">icon font</a> when you cannot run a build step, want icons to flow with text and inherit font-size, or are styling an existing site with CSS only. Icon Monks glyphs keep the same codepoints between releases, so upgrades do not break your CSS.</p>'],
    ],
    faq: [
      ['Are icon fonts bad for accessibility?', 'Not if you mark the icon aria-hidden="true" and give the button or link a text label. Screen readers then skip the glyph and read the label.'],
      ['Do SVG icons slow down a page?', 'No. A single Icon Monks icon is about 1 KB, and component packages include only the icons you import.'],
      ['Can I use both?', 'Yes. All Icon Monks packages share the same names and shapes, so you can use the font on a marketing site and React components in the app.'],
    ] },
  { path: 'guides/choose-icon-weight/', short: 'Choosing a weight', published: '2026-10-28', icons: ['bell', 'heart', 'star', 'house'],
    title: 'How to Choose an Icon Weight: Light to Duotone | Icon Monks',
    description: 'Which icon weight to use where: stroke widths, best sizes and typical uses for light, regular, bold, fill and duotone icons, with examples.',
    h1: 'How to choose an icon weight',
    lede: 'Match the icon weight to its size and its job. Regular suits most 24 px interface icons, bold holds up at 16 px, light suits large display sizes, fill marks a selected state, and duotone adds depth to illustrations and empty states.',
    sections: () => [
      ['The five weights at a glance', '<table><tr><th>Weight</th><th>Stroke on the 256 grid</th><th>Best size</th><th>Use it for</th></tr>'
        + '<tr><td>Light</td><td>8 units</td><td>48 px and up</td><td>Large, quiet display icons and hero art</td></tr>'
        + '<tr><td>Regular</td><td>12 units</td><td>24 px and up</td><td>The default for buttons, menus and lists</td></tr>'
        + '<tr><td>Bold</td><td>16 units</td><td>16 to 20 px</td><td>Small sizes, dense tables and busy screens</td></tr>'
        + '<tr><td>Fill</td><td>Solid</td><td>Any</td><td>Selected tabs, active states, toggles</td></tr>'
        + '<tr><td>Duotone</td><td>Outline over a 20% tint</td><td>32 px and up</td><td>Illustrations, onboarding and empty states</td></tr></table>'],
      ['Pair outline and fill for states', '<p>A common pattern is regular for inactive items and fill for the active one, for example in a bottom navigation bar. Because every weight shares the same shape, the switch reads as a state change rather than a different icon. The <a href="../../showcase/">showcase</a> uses exactly this.</p>'],
      ['Stay consistent', '<p>Pick one outline weight for a product and use it everywhere, then add fill for states and duotone for illustration. Mixing regular and bold outlines on one screen makes the interface look uneven. See how to choose a weight in <a href="../../swiftui-icons/">SwiftUI icons</a>. The <a href="../../icon-font/">icon font</a> includes light, regular, bold and fill.</p>'],
    ],
    faq: [
      ['What is the default weight?', 'Regular, with a 12-unit stroke on the 256-unit grid, for icons at 24 px and up.'],
      ['Which weights does the icon font include?', 'Light, regular, bold and fill. Duotone needs two colors, so it is only in the SVG, React, Vue, web component and native packages.'],
      ['Can I switch weight in code?', 'Yes. Pass weight="bold" in React, Vue and the web component, <a href="../../flutter-icons/">IconMonks.bold.heart in Flutter</a>, weight: .bold in SwiftUI and IconMonks.Bold.Heart in Compose.'],
    ] },
  { path: 'guides/nextjs-icons/', short: 'Next.js', published: '2026-10-29', icons: ['nextjs-logo', 'react-logo', 'code', 'lightning'],
    title: 'How to Use Icons in Next.js (App Router) | Icon Monks',
    description: 'Add Icon Monks icons to a Next.js app: install the React package, use icons in Server and Client Components, set defaults, and keep the bundle small.',
    h1: 'How to use icons in Next.js',
    lede: 'Install <code>@icon-monks/react</code> and import icons by name. From version 0.4.3 the icons work as React Server Components, so you can use them in App Router pages and layouts. They render to plain SVG in the server HTML with no client JavaScript, and only the icons you import are bundled.',
    steps: [
      ['Install the package', 'Run npm install @icon-monks/react (or the pnpm, yarn or bun equivalent) in your Next.js project.'],
      ['Import an icon', 'Import icons by name, for example import { House } from \'@icon-monks/react\', in any page, layout or component.'],
      ['Render it', 'Use it like any component: <House size={24} />. Set weight, size and color with props.'],
      ['Label meaningful icons', 'Add aria-label to icons that carry meaning on their own and aria-hidden="true" to icons next to text.'],
    ],
    sections: (up) => [
      ['Server Components and the App Router', code(`// app/page.tsx (a Server Component)\nimport { House, Gear } from '@icon-monks/react';\n\nexport default function Page() {\n  return (\n    <nav>\n      <a href="/"><House aria-hidden="true" /> Home</a>\n      <a href="/settings"><Gear aria-hidden="true" /> Settings</a>\n    </nav>\n  );\n}`)
        + '<p>From version 0.4.3 the icons need no <code>\'use client\'</code>. A Server Component renders them straight to SVG in the first HTML and sends no JavaScript for them. On version 0.4.2 and earlier, import them from a file that starts with <code>\'use client\'</code> instead.</p>'],
      ['Set defaults with IconContext', code(`// app/icon-defaults.tsx\n'use client';\nimport { IconContext } from '@icon-monks/react';\n\nexport function IconDefaults({ children }) {\n  return <IconContext.Provider value={{ size: 20, weight: 'bold' }}>{children}</IconContext.Provider>;\n}\n\n// app/layout.tsx: wrap {children} in <IconDefaults>`)
        + `<p>A context provider has to live in a client component, so put it in its own small file. Server Components cannot read context, so the defaults apply to icons rendered inside client components. Pass props to icons in Server Components. For the full list of props and <code>IconContext.Provider</code> defaults, see <a href="${up}react-icons/">React icons</a>.</p>`],
      ['Keep the bundle small', '<p>Each icon is its own ES module and the package declares <code>sideEffects: false</code>, so Next.js only bundles the icons you import. Icons used only in Server Components add nothing to the browser bundle. In client components each costs about 1 KB. Deep imports such as <code>@icon-monks/react/icons/House</code> work too.</p>'],
      ['Pages Router, static export and Vercel', `<p>Nothing changes in the Pages Router. Import and render icons as usual. Static export (<code>output: 'export'</code>) and deploys to Vercel or any Node host work the same way, because the icons render to plain SVG. To style icons with Tailwind classes, see <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a>.</p>`],
    ],
    faq: [
      ['Do Icon Monks icons work in React Server Components?', 'Yes, from version 0.4.3. Import them in a Server Component and they render to SVG in the server HTML with no client JavaScript.'],
      ['Why do I get a createContext error in Next.js?', 'You are on @icon-monks/react 0.4.2 or earlier. Update to 0.4.3 or later, or import the icons from a file that starts with \'use client\'.'],
      ['Can I use the icon font in Next.js instead?', 'Yes. Import @icon-monks/font once in your root layout, then give any i or span element the classes im im-house. It is one color only, so use the React package if you need duotone.'],
    ] },
  { path: 'guides/accessible-icons/', short: 'Accessible icons', published: '2026-10-29', icons: ['accessibility', 'ear', 'eye', 'hand-pointing'],
    title: 'Accessible Icons: aria-hidden and aria-label | Icon Monks',
    description: 'Make icons accessible: hide decorative icons with aria-hidden, label icon-only buttons with aria-label, and check contrast, focus and target size. With code.',
    cardDescription: 'When to hide icons with aria-hidden, when to label them with aria-label, and the contrast and size rules to follow, with code for web, iOS and Android.',
    h1: 'How to make icons accessible',
    lede: 'Make icons accessible by deciding what each icon does. Hide a decorative icon next to text with <code>aria-hidden="true"</code>. Put <code>aria-label</code> on an icon-only button, and hide the icon inside it. Give a standalone icon that carries meaning <code>role="img"</code> and an <code>aria-label</code>. Then check contrast, keyboard focus and target size. Icon Monks React and Vue components render a plain <code>svg</code> with no ARIA attributes, so you add these attributes yourself.',
    sections: (up) => [
      ['Decorative or meaningful?', '<table><tr><th>Situation</th><th>What to do</th></tr>'
        + '<tr><td>Icon next to text, such as "Settings"</td><td>Hide it with <code>aria-hidden="true"</code></td></tr>'
        + '<tr><td>Icon-only button or link</td><td>Label the button or link with <code>aria-label</code>, hide the icon</td></tr>'
        + '<tr><td>Icon that shows status on its own</td><td><code>role="img"</code> and <code>aria-label</code> on the icon</td></tr>'
        + '<tr><td>Icon loaded with <code>img</code> next to text</td><td><code>alt=""</code></td></tr>'
        + '<tr><td>Icon loaded with <code>img</code> that carries meaning</td><td><code>alt</code> text that describes the meaning</td></tr>'
        + '<tr><td>Purely visual flourish</td><td>Hide it</td></tr></table>'],
      ['Icon-only buttons and links', '<p>Label the control, then hide the icon inside it. Put <code>aria-label</code> on the button or link, or put a visually hidden text span inside it. Hide the icon with <code>aria-hidden="true"</code> so the name is announced once. Use a real <code>&lt;button&gt;</code> element so keyboard users can reach it with Tab and activate it with Enter or Space.</p>'
        + code(`<button aria-label="Close">\n  <svg aria-hidden="true" viewBox="0 0 256 256">…</svg>\n</button>`)
        + code(`<button>\n  <svg aria-hidden="true" viewBox="0 0 256 256">…</svg>\n  <span class="sr-only">Close</span>\n</button>`)],
      ['Inline SVG and img', `<p>Inline SVG can take ARIA attributes on the <code>&lt;svg&gt;</code> itself. Hide a decorative inline icon with <code>aria-hidden="true"</code>. Give a standalone inline icon that carries meaning <code>role="img"</code> and an <code>aria-label</code>. An icon loaded with <code>&lt;img&gt;</code> uses <code>alt</code> instead. A decorative <code>img</code> gets <code>alt=""</code>. An <code>img</code> that carries meaning gets <code>alt</code> text that describes the meaning.</p>`
        + `<p>Raw Icon Monks SVG files have no <code>&lt;title&gt;</code> element and no ARIA attributes. Download them from the <a href="${up}svg-icons/">SVG icons</a> page, then add the attributes your use needs.</p>`
        + code(`<svg role="img" aria-label="Verified" viewBox="0 0 256 256">…</svg>`)
        + code(`<img src="/svg/regular/heart.svg" alt="">`)
        + code(`<img src="/svg/regular/warning.svg" alt="Warning">`)
        + '<p>The <code>toSvg()</code> helper in <code>@icon-monks/core</code> takes a <code>title</code> option that adds a <code>&lt;title&gt;</code> element. When the icon sits inside a button or link, prefer <code>aria-label</code> on the control.</p>'],
      ['React', `<p>See <a href="${up}react-icons/">React icons</a> for install and props. React components render a plain <code>svg</code> by default, so add <code>aria-hidden="true"</code> yourself for decorative icons.</p>`
        + code(`import { Gear, X, Warning } from '@icon-monks/react';\n\n// decorative icon next to text\n<button><Gear aria-hidden="true" /> Settings</button>\n\n// icon-only button\n<button aria-label="Close"><X aria-hidden="true" /></button>\n\n// standalone icon that carries meaning\n<Warning role="img" aria-label="Error" />`)],
      ['Vue', `<p>See <a href="${up}vue-icons/">Vue icons</a> for install and props. In Vue, <code>aria-hidden</code>, <code>aria-label</code> and <code>role</code> fall through to the <code>svg</code>.</p>`
        + code(`<script setup>\nimport { Gear, X, Warning } from '@icon-monks/vue';\n</script>\n\n<template>\n  <button><Gear aria-hidden="true" /> Settings</button>\n  <button aria-label="Close"><X aria-hidden="true" /></button>\n  <Warning role="img" aria-label="Error" />\n</template>`)],
      ['Tailwind CSS', `<p>See <a href="${up}guides/tailwind-css-icons/">Tailwind CSS icons</a> for size and color classes. Tailwind classes change size and color only. Accessibility attributes stay the same.</p>`
        + code(`<button aria-label="Search" className="inline-flex size-10 items-center justify-center">\n  <MagnifyingGlass aria-hidden="true" className="size-6" />\n</button>`)],
      ['Web component and icon font', `<p>See <a href="${up}web-components/">web components</a> and the <a href="${up}icon-font/">icon font</a>.</p>`
        + code(`<!-- hidden from screen readers unless you add a label -->\n<icon-monks name="heart"></icon-monks>\n<icon-monks name="heart" label="Favorite"></icon-monks>\n\n<!-- icon font: hide the glyph, label the control -->\n<button aria-label="Delete"><i class="im im-trash" aria-hidden="true"></i></button>`)
        + '<p>The <code>&lt;icon-monks&gt;</code> element sets <code>aria-hidden</code> for you and switches to <code>role="img"</code> with an <code>aria-label</code> when you pass <code>label</code>. Icon font glyphs are private-use characters that screen readers may read as noise, so always hide them.</p>'],
      ['Flutter, SwiftUI and Jetpack Compose', `<p>See <a href="${up}flutter-icons/">Flutter icons</a>, <a href="${up}swiftui-icons/">SwiftUI icons</a> and <a href="${up}jetpack-compose-icons/">Jetpack Compose icons</a>.</p>`
        + code(`// Flutter\nIcon(IconMonks.heart, semanticLabel: 'Favorite')\n\n// SwiftUI\nIconMonkImage(.heart).accessibilityLabel("Favorite")\n\n// Jetpack Compose (null for decorative icons)\nIcon(IconMonks.Regular.Heart, contentDescription = "Favorite")`)],
      ['Contrast, focus and target size', `<ul>`
        + '<li>WCAG 2.2 1.4.11 Non-text Contrast asks for 3:1 contrast against the background for meaningful icons.</li>'
        + '<li>WCAG 2.2 2.4.7 Focus Visible asks for a visible focus indicator on icon-only buttons when they receive keyboard focus.</li>'
        + '<li>WCAG 2.2 2.5.8 Target Size (Minimum) asks for a pointer target of at least 24 by 24 CSS pixels, unless an exception such as spacing applies.</li>'
        + `<li>WCAG 1.4.1 Use of Color asks you to pair color with a shape change, such as the <a href="${up}icon/warning/">warning</a> icon.</li>`
        + '</ul>'
        + `<p>As a design suggestion, separate from WCAG, the bold weight can help at small sizes. See <a href="${up}guides/choose-icon-weight/">how to choose an icon weight</a>.</p>`],
      ['Testing checklist', '<ol class="steps">'
        + '<li>Tab to each icon-only button and link, then activate it with Enter or Space.</li>'
        + '<li>Listen with a screen reader. Decorative icons stay silent, and each icon-only control is announced once.</li>'
        + '<li>Confirm that no control is announced as a bare "button" or "graphic".</li>'
        + '<li>Check that meaningful icons meet 3:1 contrast against the background.</li>'
        + '<li>Check that pointer targets are at least 24 by 24 CSS pixels, or that spacing meets the exception.</li>'
        + '<li>Confirm that status is clear without relying on color alone.</li>'
        + '</ol>'],
      ['Related pages', `<ul class="cats"><li><a href="${up}react-icons/">React icons</a></li><li><a href="${up}vue-icons/">Vue icons</a></li><li><a href="${up}svg-icons/">SVG icons</a></li><li><a href="${up}web-components/">Web components</a></li><li><a href="${up}icon-font/">Icon font</a></li><li><a href="${up}topics/accessibility-icons/">Accessibility icons</a></li></ul>`],
    ],
    faq: [
      ['Should icons have alt text?', 'Only when they carry meaning on their own. A decorative icon next to text should be hidden with aria-hidden="true", because repeating the label makes screen readers say it twice. An icon loaded with an img tag uses alt, and a decorative img gets alt="".'],
      ['Is aria-label or a title element better for SVG icons?', 'For an icon inside a button or link, put aria-label on the button or link. For a standalone SVG that carries meaning, role="img" with aria-label gives the icon its accessible name.'],
      ['Do icon fonts hurt accessibility?', 'Not if you hide the glyph with aria-hidden="true" and give the control a text label. Problems come from unlabeled icon-only buttons, which affect SVG icons just as much.'],
      ['Do Icon Monks React and Vue icons hide themselves from screen readers?', 'No. They render a plain svg with no ARIA attributes. Add aria-hidden="true" to decorative icons, and add role="img" with aria-label to a standalone icon that carries meaning.'],
      ['How do I label an icon-only button?', 'Add aria-label to the button, for example aria-label="Close", and add aria-hidden="true" to the icon inside it. A visually hidden text span inside the button also works.'],
      ['Does the icon-monks web component need aria-hidden?', 'No. The element sets aria-hidden="true" by default. Add a label attribute when the icon carries meaning on its own, and the element switches to role="img" with that aria-label.'],
    ] },
  { path: 'guides/tailwind-css-icons/', short: 'Tailwind CSS', published: '2026-10-29', modified: '2026-12-30', icons: ['tailwind-css-logo', 'palette', 'arrows-out', 'code'],
    title: 'Tailwind CSS Icons: Size, Color and Dark Mode | Icon Monks',
    description: 'Style Tailwind CSS icons with size-6 and text-* classes. Code for React, Vue, inline SVG, web components and the icon font, plus hover, dark mode and fixes.',
    h1: 'How to use icons with Tailwind CSS',
    lede: 'To style icons with Tailwind CSS, add a size class such as <code>size-6</code> and a text color class such as <code>text-rose-600</code> to the icon. Icon Monks icons are drawn in <code>currentColor</code>, so <code>text-*</code> classes set their color and <code>size-*</code> classes set their size. The same classes work in React, Vue, inline SVG and the icon font, with no Tailwind plugin. Icon Monks has 70,000+ free icons under the MIT license.',
    steps: [
      ['Pick a package', 'Use @icon-monks/react for React and Next.js, @icon-monks/vue for Vue and Nuxt, the icon-monks web component or the icon font for plain HTML, or copy an SVG file.'],
      ['Add the icon', 'Import the icon by name, or add the element or class for your platform.'],
      ['Set the size', 'Add size-6 for 24 px, or size-5 for 20 px. On the web component and the icon font, use a text size class such as text-2xl.'],
      ['Set the color', 'Add a text color class such as text-slate-700, and leave out the color prop or attribute.'],
      ['Add states', 'Use hover:, group-hover: and dark: with text color classes.'],
    ],
    sections: (up) => [
      ['At a glance', '<table class="wide"><thead><tr><th>Platform</th><th>Size with Tailwind</th><th>Color with Tailwind</th></tr></thead><tbody>'
        + '<tr><td>React (<code>@icon-monks/react</code>)</td><td><code>size-6</code> (24 px) or <code>w-6 h-6</code></td><td><code>text-rose-600</code> (leave out <code>color</code> prop)</td></tr>'
        + '<tr><td>Vue (<code>@icon-monks/vue</code>)</td><td><code>size-6</code> (24 px) or <code>w-6 h-6</code></td><td><code>text-rose-600</code> (leave out <code>color</code> prop)</td></tr>'
        + '<tr><td>Inline SVG</td><td><code>size-6</code> (24 px) or <code>w-6 h-6</code></td><td><code>text-rose-600</code> (with <code>fill="currentColor"</code>)</td></tr>'
        + '<tr><td>SVG in an img tag</td><td><code>size-6</code> (24 px)</td><td>Not possible with <code>text-*</code>. Use inline SVG.</td></tr>'
        + '<tr><td>Web component (<code>&lt;icon-monks&gt;</code>)</td><td><code>text-2xl</code> (24 px) or <code>size="24"</code></td><td><code>text-rose-600</code> (leave out <code>color</code> attribute)</td></tr>'
        + '<tr><td>Icon font (<code>@icon-monks/font</code>)</td><td><code>text-2xl</code> (24 px)</td><td><code>text-rose-600</code></td></tr>'
        + '<tr><td>Weights</td><td colspan="2">Five in SVG packages (<code>Light</code>, <code>Regular</code> default, <code>Bold</code>, <code>Fill</code>, <code>Duotone</code>) and four single-color weights in the icon font (no duotone).</td></tr>'
        + '<tr><td>Library</td><td colspan="2">70,000+ free icons, MIT license.</td></tr>'
        + '</tbody></table>'],
      ['React', code(`import { Heart } from '@icon-monks/react';\n\n<Heart className="size-6 text-rose-600 hover:text-rose-700 dark:text-rose-400" weight="fill" />`)
        + `<p><code>size-6</code> wins over the default <code>1em</code> size, and it also wins over a <code>size</code> prop. Leave out <code>color</code> so <code>text-*</code> controls the fill. See <a href="${up}react-icons/">React icons</a> for install and props.</p>`],
      ['Vue', code(`<script setup>\nimport { Heart } from '@icon-monks/vue';\n</script>\n\n<template>\n  <Heart class="size-6 text-rose-600" weight="fill" />\n</template>`)
        + `<p>The <code>class</code> falls through to the <code>&lt;svg&gt;</code>, so the same size and color classes apply. See <a href="${up}vue-icons/">Vue icons</a> for install and props.</p>`],
      ['Inline SVG and img', code(`<svg class="size-6 text-rose-600" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M179.92 182.79Q230 139.49 230 98.05A56 56 0 0 0 148.07 47.96A55.14 55.14 0 0 0 128 65.53A55.31 55.31 0 0 0 107.93 47.96A55.94 55.94 0 0 0 26 98Q26 139.49 76.08 182.79Q91.39 196.03 109.73 207.94A226.71 226.71 0 0 0 125.14 217.28A6 6 0 0 0 130.86 217.28A226.87 226.87 0 0 0 146.27 207.94Q164.61 196.03 179.92 182.79ZM38 98A43.97 43.97 0 0 1 102.37 58.59A44 44 0 0 1 122.48 80.35A6 6 0 0 0 133.52 80.35A44 44 0 0 1 218 97.95Q218 134.01 172.08 173.71Q157.39 186.41 139.73 197.87Q132.98 202.26 128 205.13Q123.02 202.26 116.27 197.87Q98.61 186.41 83.92 173.71Q38 134.01 38 98Z"/></svg>`)
        + code(`<img src="/svg/regular/heart.svg" alt="" class="size-6">`)
        + `<p>Inline SVG with <code>fill="currentColor"</code> takes the text color from <code>text-*</code>. An icon loaded with an <code>&lt;img&gt;</code> tag can take a size class, and <code>text-*</code> does not reach inside the image. Use inline SVG when you need to change the color. See <a href="${up}svg-icons/">SVG icons</a> for files and helpers.</p>`],
      ['Web component', code(`<script src="https://cdn.jsdelivr.net/npm/@icon-monks/web@${VERSION}"></script>`)
        + code(`<icon-monks name="heart" class="text-2xl text-rose-600"></icon-monks>\n<icon-monks name="heart" size="24" class="text-rose-600"></icon-monks>`)
        + `<p>Without a <code>size</code> attribute, the drawn inner <code>&lt;svg&gt;</code> is <code>1em</code> tall, so a text size class such as <code>text-2xl</code> sets 24 px. You can also set <code>size="24"</code>. A <code>size-6</code> class on <code>&lt;icon-monks&gt;</code> sizes the host element and leaves the drawn inner <code>&lt;svg&gt;</code> at 16 px (<code>1em</code>). Use <code>text-2xl</code>, <code>size="24"</code>, or <code>size-6 [&amp;&gt;svg]:size-full</code>. Leave out the <code>color</code> attribute so <code>text-*</code> sets the color. See <a href="${up}web-components/">web components</a> for attributes and install.</p>`],
      ['Icon font', code(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@icon-monks/font@${VERSION}/dist/index.css">`)
        + code(`<i class="im im-heart text-2xl text-rose-600" aria-hidden="true"></i>\n<i class="im im-heart im-bold text-2xl text-rose-600" aria-hidden="true"></i>`)
        + `<p>The icon font ships four single-color weights (<code>light</code>, <code>regular</code>, <code>bold</code>, <code>fill</code>) and no duotone. Size the glyph with a text size class and color it with a text color class. See the <a href="${up}icon-font/">icon font</a> for weights and setup.</p>`],
      ['Size reference', '<table class="wide"><thead><tr><th>Class</th><th>Size</th></tr></thead><tbody>'
        + '<tr><td><code>size-4</code></td><td>16 px</td></tr>'
        + '<tr><td><code>size-5</code></td><td>20 px</td></tr>'
        + '<tr><td><code>size-6</code></td><td>24 px</td></tr>'
        + '<tr><td><code>size-8</code></td><td>32 px</td></tr>'
        + '<tr><td><code>w-6 h-6</code></td><td>24 px</td></tr>'
        + '</tbody></table>'
        + '<p><code>size-*</code> has been built in since Tailwind CSS 3.4. <code>w-6 h-6</code> sets the same 24 px size.</p>'],
      ['Color, hover and dark mode', code(`<Heart className="size-6 text-slate-700 hover:text-slate-900 dark:text-slate-300" />`)
        + `<p><code>hover:</code> changes the color when the pointer is over the icon. <code>dark:</code> follows <code>prefers-color-scheme</code> by default unless the project configures class-based dark mode. See <a href="${up}guides/change-icon-color-and-size/">how to change icon color and size</a> for props and CSS on every platform.</p>`],
      ['Icons inside buttons', code(`<button type="button" className="group inline-flex items-center gap-2 rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-100">\n  <Gear aria-hidden="true" className="size-5 shrink-0 text-slate-500 group-hover:text-slate-900" />\n  Settings\n</button>`)
        + code(`<button type="button" aria-label="Search" className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100">\n  <MagnifyingGlass aria-hidden="true" className="size-6" />\n</button>`)
        + `<p>Use <code>group</code> on the button and <code>group-hover:</code> on the icon so the icon color changes when the whole control is hovered. Add <code>shrink-0</code> so a flex row cannot squash the icon. An icon-only button needs <code>aria-label</code> on the button and <code>aria-hidden="true"</code> on the icon. See the <a href="${up}guides/accessible-icons/">accessible icons guide</a> for labels, contrast and target size.</p>`],
      ['Duotone with Tailwind', '<p>Duotone icons use <code>currentColor</code> with a 20% opacity secondary layer, so a single <code>text-*</code> class colors both layers automatically. The icon font does not include duotone.</p>'],
      ['Tailwind CSS v4', '<p><code>size-*</code>, <code>text-*</code>, <code>hover:</code>, <code>group-hover:</code> and <code>dark:</code> work the same in Tailwind CSS v3.4 and v4. In v4, import Tailwind with <code>@import "tailwindcss";</code> and keep full class names in templates. Avoid building class names dynamically by string concatenation.</p>'],
      ['Troubleshooting', '<table class="wide"><thead><tr><th>Problem</th><th>Fix</th></tr></thead><tbody>'
        + '<tr><td>Icon ignores the text color class</td><td>Remove the <code>color</code> prop or attribute, because it sets a fixed <code>fill</code> that overrides <code>currentColor</code>.</td></tr>'
        + '<tr><td>Web component ignores <code>size-6</code></td><td>The inner SVG defaults to <code>1em</code>. Use <code>text-2xl</code>, <code>size="24"</code>, or <code>size-6 [&amp;&gt;svg]:size-full</code>.</td></tr>'
        + '<tr><td>Icon squashed in a flex row</td><td>Add <code>shrink-0</code> to the icon class list.</td></tr>'
        + '<tr><td>Icon sits on its own line</td><td>Tailwind Preflight sets <code>svg</code> to <code>display: block</code>. Wrap the icon and label in <code>inline-flex items-center gap-2</code>.</td></tr>'
        + '<tr><td><code>dark:</code> ignores the theme toggle</td><td><code>dark:</code> follows <code>prefers-color-scheme</code> by default. Configure a custom dark variant for class-based toggles.</td></tr>'
        + '<tr><td>Tailwind classes have no effect</td><td>Confirm full class names appear in source files scanned by Tailwind (never assemble class strings dynamically).</td></tr>'
        + '</tbody></table>'],
      ['Related pages', `<ul class="cats"><li><a href="${up}react-icons/">React icons</a></li><li><a href="${up}vue-icons/">Vue icons</a></li><li><a href="${up}guides/nextjs-icons/">Next.js icons</a></li><li><a href="${up}web-components/">Web components</a></li><li><a href="${up}icon-font/">Icon font</a></li><li><a href="${up}svg-icons/">SVG icons</a></li><li><a href="${up}guides/change-icon-color-and-size/">Change icon color and size</a></li><li><a href="${up}guides/accessible-icons/">Accessible icons</a></li><li><a href="${up}icon/tailwind-css-logo/">Tailwind CSS logo</a></li></ul>`],
    ],
    faq: [
      ['How do I change icon size in Tailwind CSS?', 'Add a size class to the icon, for example size-6 for 24 px or size-5 for 20 px. w-6 h-6 does the same. On the web component and the icon font, use a text size class such as text-2xl, or the size attribute on the web component.'],
      ['How do I change icon color in Tailwind CSS?', 'Add a text color class such as text-rose-600. Icon Monks icons use currentColor, so they take the text color. Leave out the color prop or attribute, because it sets a fixed fill.'],
      ['Do I need a Tailwind plugin for Icon Monks?', 'No. The icons use currentColor and accept a class, so the utilities you already have are enough.'],
      ['Why is my icon the wrong size with Tailwind?', 'A size-* class wins over the size prop, so check for another CSS rule, or check that the icon is not squeezed by a flex row. Add shrink-0 if it is. On the web component, size-6 does not resize the drawn icon, so use text-2xl or size="24".'],
      ['Do these classes work with Tailwind CSS v4?', 'Yes. size-*, text-*, hover:, group-hover: and dark: work the same in Tailwind CSS v3.4 and v4.'],
      ['Can I use Icon Monks with Tailwind in Next.js or Nuxt?', 'Yes. Install the React or Vue package and add classes as shown above. See the Next.js guide for Server Component setup.'],
      ['Are Icon Monks icons free to use with Tailwind CSS?', 'Yes. Icon Monks has 70,000+ free icons under the MIT license, so you can use them in personal and commercial projects.'],
    ] },
  { path: 'guides/choose-icon-library/', short: 'Choosing a library', published: '2026-10-29', icons: ['list-checks', 'scales', 'stack', 'device-mobile'],
    title: 'How to Choose an Icon Library: A Checklist | Icon Monks',
    description: 'How to choose an icon library: check the license, coverage, weights, platform packages, bundle size and upkeep, then test your own list of icons first.',
    h1: 'How to choose an icon library',
    lede: 'To choose an icon library, check six things: the license allows commercial use, the set covers the icons your product needs, the styles and weights fit your design, native packages exist for your platforms, only the icons you use reach users, and the library is still maintained. Then test your own list of about 30 icons at the size you use.',
    sections: (up) => [
      ['The checklist', '<table><tr><th>Question</th><th>Why it matters</th><th>Icon Monks</th></tr>'
        + '<tr><td>Is the license permissive?</td><td>MIT, ISC or Apache 2.0 let you ship commercially without credit</td><td>MIT</td></tr>'
        + '<tr><td>Does it cover your product?</td><td>Mixing sets to fill gaps breaks visual consistency</td><td>6,054 icons in 31 categories, including brands and emoji</td></tr>'
        + '<tr><td>How many weights?</td><td>Fill and outline pairs show state; bold helps at small sizes</td><td>Five: light, regular, bold, fill, duotone</td></tr>'
        + '<tr><td>Native packages?</td><td>Same names on web, iOS and Android speed up handoff</td><td>React, Vue, web component, icon font, SVG, Flutter, SwiftUI, Jetpack Compose</td></tr>'
        + '<tr><td>Is it tree-shakeable?</td><td>Only the icons you use should reach users</td><td>Yes, one module per icon</td></tr>'
        + '<tr><td>What is the bundle size?</td><td>Only the icons you ship should add weight to the app</td><td>Tree-shakeable, one module per icon</td></tr>'
        + '<tr><td>Can you read the license file?</td><td>The file in the repository is the source of truth</td><td>LICENSE on GitHub</td></tr>'
        + '<tr><td>Is it consistent?</td><td>One grid and stroke system makes icons look like a set</td><td>One path per icon on a 256-unit grid, linted on every build</td></tr>'
        + '<tr><td>Is it maintained?</td><td>Frameworks change; you want fixes and new icons</td><td>Regular releases on GitHub, npm and pub.dev</td></tr></table>'],
      ['Check the license', `<h3 class="sub">Permissive licenses and commercial use</h3><p>A permissive license such as MIT, ISC or Apache 2.0 lets you ship in commercial products without credit in the interface. Confirm that client work and paid apps are allowed.</p><h3 class="sub">Read the license file in the repository</h3><p>Read the license file in the repository, and do not rely on a marketing page alone. Icon Monks publishes the <a href="${up}license/">MIT license</a> in full.</p>`],
      ['Check coverage and consistency', '<h3 class="sub">List the icons your product needs</h3><p>Write the icons your product needs before you compare libraries. Search each name and note any gaps.</p><h3 class="sub">One grid and one style</h3><p>Icons from one library should share a grid, stroke system and corner style. Mixing sets to fill gaps makes the interface look uneven. Icon Monks draws 6,054 icons on one 256-unit grid.</p>'],
      ['Check styles and weights', `<p>Check that the library has the styles and weights your design uses, such as outline, bold and fill. Icon Monks ships five weights: light, regular, bold, fill and duotone. See <a href="${up}guides/choose-icon-weight/">how to choose an icon weight</a>.</p>`],
      ['Match the library to your stack', `<p>For React, Vue or Next.js, choose a library with typed components and per-icon modules. For Flutter, SwiftUI or Jetpack Compose, look for a real native package rather than raw SVG files, so icons tint and scale like system icons. For plain HTML or WordPress, an icon font or web component saves a build step. See the <a href="${up}icon-font/">icon font</a> for the CDN link and CSS classes. Icon Monks covers all of these with one set of names. If you pick icons with an AI coding tool, the <a href="${up}guides/icon-mcp-server/">Icon Monks MCP server</a> lets Claude, Cursor or VS Code search real names and insert SVG or code. For native iOS and macOS apps, see <a href="${up}swiftui-icons/">SwiftUI icons</a>.</p>`],
      ['Check bundle size and tree shaking', `<p>Only the icons you use should reach users. Prefer a library that exports each icon as its own module so the bundler can drop the rest. Raw <a href="${up}svg-icons/">SVG icons</a> also let you ship a single file per icon.</p>`],
      ['Check upkeep', `<p>Frameworks change, so the library should still get fixes and new icons. Look at recent releases on GitHub, npm or the package registry for your stack. Then follow <a href="${up}getting-started/">Get started</a> and try the package in a small branch. If you need a free set you can inspect, see the <a href="${up}topics/open-source-icons/">open source icons</a> page.</p>`],
      ['Test before you commit', '<p>List the 30 icons your product needs most, search for each one, and put them side by side at your real size, usually 20 or 24 px. Gaps and inconsistencies show up in minutes. Then check the license file in the repository, not just the website.</p>'],
      ['Where Icon Monks is not the best fit', '<p>There is no React Native package yet. You can render the SVG strings from <code>toSvg()</code> in <code>@icon-monks/core</code> with react-native-svg in the meantime. If you need hand-drawn or 3D styles, a different set will suit you better.</p>'],
      ['Compare icon libraries', `<p>When you want dated counts, licenses and package lists side by side, open <a href="${up}compare/">Compare icon libraries</a>.</p>`],
    ],
    faq: [
      ['How do I choose an icon library?', 'Check the license, coverage, styles and weights, platform packages, bundle size and upkeep, then test your own list of icons at your real size.'],
      ['What license should an icon library have?', 'A permissive license such as MIT, ISC or Apache 2.0 lets you ship commercially without credit. Read the license file in the repository.'],
      ['What is the best free icon library for React?', 'One with typed, tree-shakeable components, a permissive license and the icons your product needs. Icon Monks fits that with 6,054 icons in five weights under MIT, but test your own list of 30 icons before choosing.'],
      ['What is the best free icon library for Flutter?', 'Pick one that ships IconData constants backed by fonts, so icons work with the standard Icon widget and IconTheme. The icon_monks package on pub.dev does this in four weights; duotone is left out because font glyphs draw in one color.'],
      ['Can I mix icons from two libraries?', 'You can, but differences in grid, stroke width and corner radius show. If you must, use one library for each kind of icon, for example brand logos from one set and interface icons from another.'],
    ] },  { path: 'guides/icon-mcp-server/', short: 'MCP server', published: '2026-11-15', modified: '2026-12-23', icons: ['robot', 'magnifying-glass', 'brackets-curly', 'plugs-connected'],
    title: 'Icon MCP Server for Claude, Cursor and VS Code | Icon Monks',
    description: 'Add the free Icon Monks MCP server to Claude, Cursor or VS Code. Your AI assistant can search 6,054 icons and insert SVG or code for React, Vue and Flutter.',
    h1: 'Use Icon Monks from AI coding tools with the MCP server',
    lede: 'Icon Monks includes a free, MIT licensed MCP server in the <code>@icon-monks/core</code> npm package. Run it with <code>npx -y -p @icon-monks/core icon-monks-mcp</code> and add it to Claude Desktop, Claude Code, Cursor, VS Code or another stdio MCP client. The assistant can search 6,054 icons and insert SVG or ready-to-paste code for React, Vue, Flutter and other platforms.',
    steps: [
      ['Check you have Node.js', 'The server runs with npx, which comes with Node.js. It has no other dependencies.'],
      ['Add the server to your MCP client', 'Use the command npx -y -p @icon-monks/core icon-monks-mcp. The setup sections below show a copyable snippet for each client.'],
      ['Restart or reload the client', 'Most clients load MCP servers at start-up. After a restart, the icon-monks tools appear in the tool list.'],
      ['Ask for icons in plain words', 'For example: "add an upload icon to this button in the bold weight". The assistant searches, picks a name and inserts the code. More examples are in <a href="#prompts">Prompts to try</a>.'],
    ],
    sections: (up) => {
      const mcpServers = `{
  "mcpServers": {
    "icon-monks": {
      "command": "npx",
      "args": ["-y", "-p", "@icon-monks/core", "icon-monks-mcp"]
    }
  }
}`;
      const vscode = `{
  "servers": {
    "icon-monks": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "-p", "@icon-monks/core", "icon-monks-mcp"]
    }
  }
}`;
      return [
      ['Set up the Icon Monks MCP server in your client',
        '<p>Each client stores MCP servers in a different file and uses a different top-level key. Copy the snippet for your client. The command and arguments stay the same.</p>'
        + '<table class="wide"><thead><tr><th>Client</th><th>Config file</th><th>Top-level key</th></tr></thead><tbody>'
        + '<tr><td>Claude Desktop</td><td><code>claude_desktop_config.json</code></td><td><code>mcpServers</code></td></tr>'
        + '<tr><td>Claude Code</td><td>Added with <code>claude mcp add</code></td><td>Command line</td></tr>'
        + '<tr><td>Cursor</td><td><code>.cursor/mcp.json</code> or <code>~/.cursor/mcp.json</code></td><td><code>mcpServers</code></td></tr>'
        + '<tr><td>VS Code</td><td><code>.vscode/mcp.json</code></td><td><code>servers</code></td></tr>'
        + '<tr><td>Other stdio MCP clients</td><td>That client\'s MCP config</td><td>Usually <code>mcpServers</code></td></tr>'
        + '</tbody></table>'
        + '<h3 class="sub">Claude Desktop</h3>'
        + '<p>Open Claude Desktop settings, go to Developer, and choose Edit Config. That opens <code>claude_desktop_config.json</code>. Add the server under <code>mcpServers</code>, then fully quit and reopen Claude Desktop. The file lives at:</p>'
        + code('macOS: ~/Library/Application Support/Claude/claude_desktop_config.json\nWindows: %APPDATA%\\Claude\\claude_desktop_config.json\nLinux: ~/.config/Claude/claude_desktop_config.json')
        + code(mcpServers)
        + '<h3 class="sub">Claude Code</h3>'
        + '<p>In a terminal, add the server with this command. Then run <code>claude mcp list</code> to check that it is registered.</p>'
        + code('claude mcp add icon-monks -- npx -y -p @icon-monks/core icon-monks-mcp')
        + code('claude mcp list')
        + '<h3 class="sub">Cursor</h3>'
        + '<p>Create <code>.cursor/mcp.json</code> in the project for one workspace, or <code>~/.cursor/mcp.json</code> for every project. Put the server under <code>mcpServers</code>.</p>'
        + code(mcpServers)
        + '<h3 class="sub">VS Code</h3>'
        + '<p>Create <code>.vscode/mcp.json</code> in the workspace. VS Code uses the <code>servers</code> key, and a local server needs <code>"type": "stdio"</code> with <code>command</code> and <code>args</code>.</p>'
        + code(vscode)
        + '<h3 class="sub">Other MCP clients</h3>'
        + '<p>Any client that can start a local stdio server can run the same command. Use <code>npx</code> as the command and <code>-y</code>, <code>-p</code>, <code>@icon-monks/core</code> and <code>icon-monks-mcp</code> as the arguments. If the client expects an <code>mcpServers</code> block, copy the Claude Desktop snippet above. After you save the config, reload the client so the four tools appear.</p>'],
      ['What the server can do',
        '<p>The server offers four tools. Search first when you do not already know the icon name, then ask for SVG or code. The package is listed on <a href="https://www.npmjs.com/package/@icon-monks/core">npm</a>.</p>'
        + '<table class="wide"><thead><tr><th>Tool</th><th>Parameters</th><th>What it returns</th></tr></thead><tbody>'
        + '<tr><td><code>search_icons</code></td><td><code>query</code> (required). Optional <code>category</code> and <code>limit</code> from 1 to 100, default 20.</td><td>Icon names with category and tags</td></tr>'
        + '<tr><td><code>get_icon_svg</code></td><td><code>name</code> (required). Optional <code>weight</code>, <code>size</code> from 8 to 1024 px (default 24) and <code>color</code> (default <code>currentColor</code>).</td><td>SVG markup in any of the five weights</td></tr>'
        + '<tr><td><code>get_icon_code</code></td><td><code>name</code> and <code>platform</code> (required). Optional <code>weight</code>. Platforms: <code>react</code>, <code>vue</code>, <code>html</code>, <code>font</code>, <code>flutter</code>, <code>swiftui</code>, <code>compose</code>, <code>svg</code>.</td><td>Ready-to-paste code for that platform</td></tr>'
        + '<tr><td><code>list_categories</code></td><td>No parameters.</td><td>Categories with icon counts</td></tr>'
        + '</tbody></table>'
        + `<p>Weights are light, regular, bold, fill and duotone. If a name is unknown, the server replies with close matches. Platform setup for the code it returns is on <a href="${up}getting-started/">Get started</a>, with package pages for <a href="${up}react-icons/">React</a>, <a href="${up}svg-icons/">SVG</a> and <a href="${up}flutter-icons/">Flutter</a>.</p>`],
      ['Prompts to try',
        '<p>These prompts are examples. The assistant chooses which tools to call. Naming the icon, weight and platform helps it pick a real name from the library.</p>'
        + '<p><b>Find an icon for uploading a file and add it to this button in React, bold weight.</b> This prompt can use <code>search_icons</code> and then <code>get_icon_code</code> with platform <code>react</code> and weight <code>bold</code>.</p>'
        + '<p><b>Give me the house icon as SVG in the duotone weight at 32 px.</b> This prompt can use <code>get_icon_svg</code> with name <code>house</code>, weight <code>duotone</code> and size 32.</p>'
        + '<p><b>List the icon categories.</b> This prompt can use <code>list_categories</code>.</p>'
        + `<p>You can also ask for Vue, HTML, the icon font, Flutter, SwiftUI, Jetpack Compose or inline SVG. Preview any result in the <a href="${up}">icon browser</a> before you ship it.</p>`,
        'prompts'],
      ['Why use it instead of asking the model', `<p>Language models often invent icon names or mix names from different libraries. The server answers from the real icon list in the installed package, so every name it returns exists and every snippet matches the package API. It runs locally over standard input and output and does not send your code anywhere. You can still browse and preview the same 6,054 icons on this site in five weights. If you are choosing a library for a product, the <a href="${up}guides/choose-icon-library/">icon library checklist</a> covers license, weights and packages.</p>`],
      ['Limits', `<p>Duotone is not available in the icon font or the Flutter package, so the server says so and suggests SVG or a component package. The server needs Node.js and runs on your machine as a local process. Read the <a href="${up}license/">MIT license</a> for reuse terms.</p>`],
      ['Related pages', `<p>Browse <a href="${up}topics/ai-icons/">AI icons</a> for agents, sparkles and AI product logos.</p>`],
    ];
    },
    faq: [
      ['Is there an MCP server for icons?', 'Yes. Icon Monks includes a free, MIT licensed MCP server in the @icon-monks/core npm package. Run it with npx -y -p @icon-monks/core icon-monks-mcp and add it to Claude Desktop, Claude Code, Cursor, VS Code or another MCP client. It lets the assistant search 6,054 icons and return SVG or ready-to-paste code.'],
      ['Is the Icon Monks MCP server free?', 'Yes. It is part of the MIT licensed @icon-monks/core package, and the icons it returns are MIT licensed with no attribution needed.'],
      ['Does the MCP server need an API key or internet access?', 'No API key is required. npx downloads the package the first time. After that the server reads icons from the installed package on your machine.'],
      ['How do I check that the MCP server is connected?', 'Restart or reload the client, then look for search_icons, get_icon_svg, get_icon_code and list_categories in the tool list. In Claude Code, run claude mcp list. You can also ask the assistant to list the icon categories.'],
      ['Can it return Flutter, SwiftUI or Compose code?', 'Yes. get_icon_code accepts the platform values react, vue, html, font, flutter, swiftui, compose and svg. Ask for Flutter, SwiftUI or Jetpack Compose by those platform names. Duotone is not in the Flutter package, and the server says so when you request that combination.'],
    ] },
];
