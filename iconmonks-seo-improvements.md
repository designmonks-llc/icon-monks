# Icon Monks SEO: data pull and selected improvements

Date: 2026-11-25. Sources: Google Search Console property `sc-domain:iconmonks.co` and GA4 property "Icon Monks" (560940385), both for 27 Oct to 24 Nov 2026. The site has no search data before 27 Oct.

## 1. What Google Analytics adds

### Headline numbers (27 Oct to 24 Nov)

| Metric | Reported | After removing bot traffic |
|---|---|---|
| Sessions | 6,014 | ~3,800 |
| Users | 4,675 | ~2,800 |
| Page views | 19,083 | ~17,000 |

About 1,800 sessions are bots: direct desktop traffic from China (1,205), Singapore (561) and Hong Kong (48) with 1% engagement and 6-second sessions, arriving in bursts on 29 to 30 Oct, 12 to 15 Nov and 19 to 20 Nov. A further 403 sessions have no landing page and 0.5% engagement. Every day that shows a traffic spike in GA is a bot day; real traffic is flat at 80 to 120 sessions a day.

### Channels (bots excluded where possible)

| Channel | Sessions | Users | Engagement | Avg session | Pages/session |
|---|---|---|---|---|---|
| Organic Search (Google 831, Bing 54) | 893 | 438 | 65% | 6 min 10 s | 6.2 |
| AI Assistant (chatgpt.com) | 542 | 379 | 58% | 4 min 38 s | 4.2 |
| Organic Social (Facebook mostly) | 387 | 289 | 65% | 2 min 50 s | 4.6 |
| Referral (designmonks.co 151, Product Hunt 63, LinkedIn 44) | 233 | 108 | 60% | 4 min 49 s | 5.6 |
| Direct, real portion | ~2,100 | | | | |

Two things stand out. First, 498 of the 893 organic sessions come from Bangladesh, which is the team. Organic from everywhere else is 395 sessions in 29 days, about 14 a day, and it did not grow during the month even though Search Console impressions grew fivefold. Second, ChatGPT sends more real visitors than Google does from outside Bangladesh. It links to the homepage, category pages (food, sports, brands, people, education) and topic hubs (file-type, payment, streaming), and those visitors download icons at a higher rate than any other channel.

### What visitors do

| Event | Count | Users |
|---|---|---|
| search (icon browser) | 3,815 | 494 |
| copy_svg | 1,262 | 181 |
| download_icon | 646 | 174 |
| copy_code | 86 | 59 |

Of 438 organic users, 71 copied an SVG, 61 downloaded an icon and 20 copied code, so roughly one in three organic visitors takes a real action. Organic visitors who land on a static icon page (141 sessions) engage at 56%, stay 3 min 28 s and view 2.9 pages. Organic visitors who land on the homepage (325 sessions) engage at 88%, stay 6 min 52 s and view 8.9 pages. The product converts; the gap is purely in getting people to click.

### Measurement gaps found

- The only key event is the default "purchase", which never fires. `keyEvents` is 0 in every report. copy_svg, download_icon and copy_code are not key events.
- No custom dimensions exist, so the 3,815 internal searches cannot be read. The `search` event's term is not reportable until `search_term` is registered as an event-scoped custom dimension.
- No internal-traffic filter for the Bangladesh office, so brand and organic numbers are inflated by the team.
- 78% of all page views are the homepage. The icon browser uses URLs like `/?q=rocket&icon=rocket-launch`, and those are the URLs people share and that ChatGPT and social links point at. The indexable `/icon/<slug>/` pages receive almost none of that link equity.

## 2. What Search Console shows

| Metric (28 days) | Value |
|---|---|
| Clicks | 449 |
| Impressions | 28,983 |
| CTR | 1.55% |
| Average position | 19.7 |
| Pages with at least one impression | ~2,850 of 6,384 in the sitemap |
| Sitemap | Valid, 0 errors, last read 24 Nov |

Daily impressions grew from 192 (27 Oct) to 1,000 to 1,400 (mid Nov). Daily clicks did not grow. Average position slid from 12 to 22 as thousands of long-tail pages entered the index.

### Clicks are almost all brand

| Segment | Clicks | Impressions | CTR |
|---|---|---|---|
| Brand queries ("icon monks", "iconmonks", "iconmonk", "icon monk") | 183 | 276 | 66% |
| Homepage overall | 241 | 856 | 28% |
| Non-brand queries (3,510 queries) | 33 | 13,391 | 0.25% |

The USA has the most impressions (5,607) and a 0.5% CTR. India, UK, Brazil and Germany each have 1,000 to 2,000 impressions and under 1% CTR.

### Page groups

| Group | Pages | Clicks | Impressions | Avg position |
|---|---|---|---|---|
| /icon/ pages (all) | 2,508 | 15 | 20,723 | 20.8 |
| of which "-logo" pages | 363 | 9 | 9,141 | ~ |
| /topics/ hubs | 175 | 23 | 3,454 | 26.8 |
| /categories/ | 23 | 0 | 361 | 12.9 |
| Framework pages (swiftui, jetpack-compose, flutter, vue, react, web-components, icon-font) | 7 | 19 | ~420 | mixed |
| /guides/ | 8 | 0 | 175 | 27.6 |

1,513 pages already rank in the top 10 (307 in positions 1 to 3). They still collect almost no clicks. The problem is CTR and intent match, not indexing.

Google Images is close to zero: the top image query ("adguard icon") has 35 impressions. Pages show icons as SVG `<img>` only, and the ImageObject schema points to the SVG file.

## Progress (25 Nov 2026)

Implemented in icon-monks pull request #23 (https://github.com/designmonks-llc/icon-monks/pull/23), squash-merged to main on 25 Nov 2026 as commit 833a557, which deploys the site through GitHub Pages and triggers the IndexNow submission:

- Item 2: logo page titles, descriptions, ledes and FAQ (642 pages).
- Item 3: hand-written openings for the flowchart, copy-slash, passkey, text-to-speech, app-switcher, database, gizmo, reduce-motion, git-cherry-pick, data-saver, clock-code and glass pages, plus 19 brand marks.
- Item 4: ImageObject now points at the 400 px PNG card on every icon page; the image sitemap already listed PNGs.
- Item 5: the icon browser links each icon to its page, offers Copy link, and sets the canonical of `?icon=` deep links to the icon page.
- Item 7: sixteen topic hubs have written introductions and lead the homepage topic list.
- Item 8, in part: the React page targets "react icon library".
- Item 11: the keyword-fragment sentence is removed from all icon pages.

Already present in the repository before this work: llms.txt and llms-full.txt, FAQPage on every icon page, WebSite SearchAction, CollectionPage and ItemList on hubs, PNG social cards and an image sitemap.

Still open: the internal-traffic filter and CDN bot rule (item 1), the Jetpack Compose and Flutter page rework and package-registry backlinks (item 8), link building (item 10), and the compare and showcase page checks (item 11).

## 3. Selected improvements, in priority order

### 1. Fix measurement first (one afternoon)

- DONE 25 Nov 2026: `download_icon`, `copy_svg` and `copy_code` are key events in GA4 (verified via the Admin API). Key-event counts start from this date.
- DONE 25 Nov 2026: `search_term` is registered as an event-scoped custom dimension (API name `customEvent:search_term`). It fills from this date forward only; expect usable data after 24 to 48 hours. Internal search is 3,815 events from 494 users, so within a week it will show which icons and topics people want and cannot find.
- Add an internal-traffic rule for the office IP range and set the filter to active. Bangladesh is 56% of organic sessions today.
- Block or segment the China and Singapore direct desktop bursts. GA4 cannot filter by country, so do it at the CDN (rate limit or bot rule) or build a comparison that excludes those countries for reporting.

### 2. Fix CTR on the 363 logo pages (9,141 impressions, 9 clicks)

Queries like "google ads logo" (182 impressions, position 20.8), "heygen logo" (103, position 7.5), "mcp logo" (96, position 10.5), "excalidraw logo" (75, 7.6), "microsoft loop logo" (70, 9.3), "google colab logo" (59, 8.8), "playwright logo" (55, 8.9) and "android studio logo" (65, 11) all get zero clicks. The searcher wants the brand's real logo; the result title "Google Ads Logo Icon: Free SVG & PNG in 6 Weights | Icon Monks" reads as a generic icon page and loses to official assets and image packs.

- Retitle logo pages to the searcher's words: "HeyGen Logo SVG & PNG: free download (6 weights)". Put "SVG" and "PNG" before "Icon Monks". The query data shows "logo svg" and "logo png" are the modifiers people add.
- Add a large PNG preview as `og:image` and as the first `<img>` so the result can earn an image thumbnail (see item 4).
- Open the page with the logo in brand colour above the six monoline weights, so the page visibly matches the intent in the first screen.
- Add a one-line "official brand colours" note and a link to the brand's own press page.

GA confirms the pay-off: organic visitors who do reach an icon page engage at 56% and a third of them copy or download. Lifting CTR from 0.1% to 2 to 3% on current impressions is 200 to 300 extra engaged visitors a month.

### 3. Push striking-distance pages from positions 6 to 15 into the top 5

| Query | Page | Impressions | Position |
|---|---|---|---|
| flow chart icon / flowchart icon / flow chart icons | /icon/flowchart/ | 497 | 12 to 15 |
| slash copy | /icon/copy-slash/ | 100 | 6.6 |
| passkey icon | /icon/passkey/ (verify) | 34 | 7.2 |
| text to speech icon, tts icon | /icon/text-to-speech/ (verify) | 52 | 7 to 9 |
| app switcher icon | (verify) | 30 | 7.6 |
| jetpack compose icon(s) | /jetpack-compose-icons/ | 151 total on page | 7 to 9 |
| database icon / database icons / icon database | /topics/database-icons/ | 144 | 20 to 28 |
| glass icon / glass icons | /topics/glass-icons/ | 63 | 15 to 18 |
| delete icon | /topics/delete-icons/ | 29 | 22 |

For each: rewrite the title to lead with the exact query ("Flowchart icon: free SVG, PNG and React component"), write a real 150 to 250 word section on what the icon is for and how to use it, add 6 to 10 internal links from related icon and topic pages, and add FAQ markup for the two or three questions people ask (how to change colour, how to use in React, licence).

### 4. Build an image-search channel (currently near zero)

- Render PNG previews (at least 512 px, transparent background, plus a dark-background variant) for every icon and weight.
- Use the PNG in `og:image`, as the first visible `<img>` on the icon page, and as `ImageObject.contentUrl` in the schema (keep the SVG as a secondary object).
- Publish an image sitemap, or add `<image:image>` entries to the existing sitemap, with the icon name and licence.
- Alt text already exists and is good; keep the "Envelope Sparkle icon, regular weight" pattern.

### 5. Send shared links and link equity to the static icon pages

GA shows the browser deep links (`/?q=…&icon=…`, `/?icon=…`) are what people share and land on, including from ChatGPT and Facebook. Those URLs canonicalise to the homepage, so the 6,000 indexable icon pages earn none of the links.

- Make the browser's share and copy-link actions produce `/icon/<slug>/`, and have the browser's URL bar update to that path when an icon is selected (history.replaceState), while keeping the browser open.
- Keep `/?icon=<slug>` working but redirect it (301) to `/icon/<slug>/`, or at least set that page's canonical.
- Link each icon page prominently back into the browser so the engagement pattern (8.9 pages per homepage session) carries over.

### 6. Treat ChatGPT as a channel and feed it (GEO)

ChatGPT already sends 379 users a month, more than non-Bangladesh Google organic, and they download icons. It links to category and topic pages, not icon pages.

- Give every category and topic page a plain factual summary at the top: what the set contains, the count, the licence, the formats and the frameworks. That is the text assistants quote and link.
- Publish `/llms.txt` with the site description, licence, package names and the list of category and topic URLs.
- Keep the licence page and the "about" facts (MIT, 70,000 icons, six weights, packages) consistent across the homepage, GitHub README and package registries.
- Add a referral-source check in 30 days: Claude, Perplexity and Gemini should start appearing once the category pages are richer.

### 7. Turn the 175 topic hubs into the main non-brand landing pages

Topic pages target the generic terms with real volume ("database icons", "hand icons", "gear icons", "bank icons", "office icons", "browser icons", "cloud icons", "clock icons"). They rank 16 to 60 because they are thin lists. GA shows the ones that do get visits (payment, file-type, streaming) engage at 85 to 100% and run 7 to 11 pages per session.

- Add 200 to 300 words of real copy per hub: what the set covers, count, naming conventions, three use cases.
- Add ItemList (or CollectionPage) schema listing the member icons.
- Add a "related topics" block so hubs link to each other.
- Link the top 20 hubs by impressions from the homepage "Popular icons and topics" section.
- Prioritise, by impressions: database-icons (241), hand-icons (109), glass-icons (104), delete-icons (97), animation-icons (97), office-icons (95), gear-icons (87), bank-icons (84), browser-icons (73), cloud-icons (63).

### 8. Copy what works on the SwiftUI page to the other framework pages

/swiftui-icons/ is the best non-brand page on the site: 11 clicks from 80 impressions (13.75% CTR, position 7.5) and 82% engagement in GA. The equivalent pages lag:

| Page | Impressions | Clicks | Position |
|---|---|---|---|
| /jetpack-compose-icons/ | 151 | 1 | 8.1 |
| /flutter-icons/ | 98 | 0 | 17.5 |
| /vue-icons/ | 25 | 2 | 21.6 |
| /react-icons/ | 17 | 1 | 104.9 |

- Give jetpack-compose-icons and flutter-icons the same structure as the SwiftUI page.
- Do not fight for "react icons": that query belongs to the npm package of that name. Target "react icon library", "react svg icon components" and "open source react icons" instead.
- Get a backlink from each package's own listing (npm, pub.dev, Maven Central, Swift Package Index) to the matching page. pub.dev already sends a few fully engaged sessions.

### 9. Add rich-result markup the site already has the content for

- Homepage has an FAQ section but no FAQPage schema. Add it.
- Add `WebSite` schema with `SearchAction` so brand searches can show a sitelinks search box; brand queries are 66% CTR and 40% of clicks.
- Add `SoftwareSourceCode` or `SoftwareApplication` to the framework pages with the package name and repository URL.

### 10. Earn authority

Impressions are up fivefold since launch while position dropped from 12 to 22. New long-tail pages enter at low positions and the domain has almost no links to lift them. Product Hunt (63 sessions) and designmonks.co (151) are the only meaningful referrers.

- Submit to icon directories and roundups (Awesome lists on GitHub, icon-library comparison posts, Tailwind and Next.js resource lists).
- Cross-link Design Monks and Dev Monks to Icon Monks in the footer and a blog post. Search Console shows iconmonks.co at position 7.7 for "design monks" with 0 clicks.
- Post the Figma and Tailwind guides to the communities those tools have. The guides have impressions but sit at positions 20 to 38.

### 11. Small cleanups

- The "People find it by searching for 'envelope', 'ai', 'magic', 'mail'" sentence on icon pages makes /icon/envelope-sparkle/ rank for "aimagicmail" (397 impressions, 2 clicks). Rewrite that sentence as natural prose.
- https://iconmonks.co/ redirects to www correctly. Keep it.
- `/compare/` lands 34 sessions at 26% engagement and half a second average duration, and `/showcase/` 18 sessions at 17%. Both pages lose almost everyone who arrives; check that they render and have a visible next step.

## 4. What to measure in 30 days

- Non-brand CTR in Search Console (today 0.25%). Target 1.5% after items 2 and 3.
- Google Images impressions (today under 200 a month). Target 5,000 after item 4.
- Organic sessions excluding Bangladesh (today ~14 a day, flat). Target 40 a day.
- Key-event rate per channel once key events exist (organic baseline today: roughly 30% of users act).
- Clicks on /topics/ (today 23). Target 150 after item 7.
- AI Assistant sessions (today 542). Should rise with item 6.
