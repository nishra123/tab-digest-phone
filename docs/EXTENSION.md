# Tab Digest extension: full guide

A browser extension for people with hundreds of "read later" tabs. One click reads every open tab and gives you:

- **Why you opened it.** From the moment it's installed, the extension notes which page you were on and which link you clicked (middle-click, Ctrl/Cmd-click, "Open in new tab"). Tabs that were already open get a best guess from their content and neighbouring tabs.
- **A 1–2 sentence summary** and **up to 4 concrete findings** (facts, prices, numbers, conclusions).
- **Up to 3 links worth following**, taken only from links that are really on the page.
- **A topic** (related tabs are grouped together), an **action** (read / act / reference / safe to close) and a **priority**.
- **Duplicate detection**, bulk "close the safe ones", and an **Archive**: closed tabs keep their notes, so closing loses nothing.
- **Export to Markdown** (works in Obsidian, Notion and similar apps).

## Overview: everything important on one page

The dashboard opens on **Overview**, which collects what matters across all your tabs:

- **A one-line headline**, for example: "You have 2 jobs to apply for (1 closing this week) · 1 event this week · 1 unfinished checkout · 8 min of reading · 1 h of video".
- **Jobs to apply for**: role, company, location and salary, plus "apply in N days", soonest deadline first.
- **Upcoming events**: date, venue and price, next first.
- **Shopping**: unfinished checkouts first, then products cheapest first, with rating and stock.
- **What you searched for**: each query with its top result, so search tabs can be closed.
- **Reading list** and **Watch list**, with total time.
- **Courses & books, Places / trips / homes, Recipes, Code & tools, Reference**.
- **Your apps & docs**: Gmail, Outlook, Slack, Teams, WhatsApp, Discord, Google Docs/Sheets/Slides, Notion, Figma, ChatGPT, Claude, Gemini and more, with unread counts.
- **Clean up**: duplicates, safe-to-close tabs, error pages and sign-in pages, with a "Review and close" button.

Click any row to jump to the tab, or × to close it (its notes go to the Archive). **All tabs** shows a card per tab: key facts as chips, why you opened it, a summary, the top 3 findings and links, and a "Show details" section with the rest.

Even tabs that are asleep get notes from their address and title alone: searches, YouTube videos, Amazon products, job sites, GitHub, Wikipedia, Reddit, Stack Overflow, arXiv, PDFs, Google Maps directions, carts and web apps.

## On your phone

Chrome for Android can't run extensions, and Safari extensions need an App Store app. Two things cover phones today:

**1. Tabs on your phone, on your computer (Chrome and Edge).** If you're signed in to the same browser on your phone and computer, the Overview can show the tabs open on your phone and your other devices, with notes. Click **Show tabs from my phone** once. The browser asks for the optional "sessions" permission; it isn't requested at install, so updating doesn't show a new warning. **Open here** opens a phone tab on the computer so Tab Digest can read it fully. **Open all N here** opens all of them in a new background window. Not available in Firefox, which doesn't give extensions the synced-tabs list.

**2. The phone web app (any phone, no store).** Live at https://nishra123.github.io/tab-digest-phone/ (repo: github.com/nishra123/tab-digest-phone). To update it, rebuild and push the contents of `dist-web/` to that repo. `dist-web/` is a small installable web app. Its notes come from each page's address and title (the same rules the extension uses for sleeping tabs), worked out on the phone. Nothing is sent anywhere.
- **Android (Chrome, Edge, Samsung Internet):** install it to the home screen once. Then in the tabs view tap ⋮ → **Select tabs**, pick them all, and tap **Share** → **Tab Digest**.
- **iPhone (Safari):** in the tabs view, make a Tab Group from your open tabs, touch and hold the group → **Copy Links**, then paste into the app.
- Tap a row to open the page, and ✓ to remove it. **Copy as list** gives a Markdown list.

To put it online, upload the contents of `packages/tab-digest-<version>-phone-web-app.zip` (or `dist-web/`) to any free HTTPS static host:
- **GitHub Pages:** make a repository, upload the files, then Settings → Pages → deploy from the main branch.
- **Cloudflare Pages or Netlify:** drag and drop the folder.

It must be served over HTTPS for the share menu and home-screen install to work.

## Instant summary (no AI, free, every browser)

When you open the dashboard, it immediately writes notes for every awake tab without AI. Click **⚡ Instant summary** to also wake and read sleeping tabs. It recognizes the type of page and pulls out what matters for that type:

| Page | What you get |
|---|---|
| Search results (Google, Bing, DuckDuckGo, Brave, YouTube, Amazon, site search) | The query, plus the top results with snippets and links, so the tab can be closed |
| Job posting (LinkedIn, Indeed, Greenhouse, Lever, Workday, company career pages) | Role, company, location/remote, salary, type, experience, posted / apply-by dates, requirements, duties, perks, an "about the company" blurb, apply link, company site, and Glassdoor / LinkedIn / news links |
| Product (Amazon and any shop with product data) | Price, brand, rating and review count, stock, key features, review quotes, and compare-prices / find-reviews links |
| Video (YouTube) | Channel, length, views, upload date, chapters, links from the description |
| Recipe, event, place, hotel | Time / servings / ingredients · date / venue / tickets · address / phone / hours / maps link |
| Course, book, movie / TV, app, podcast, home listing | Provider / duration / price · author / pages · year / rating / length / cast · platform / price · show / length · price / rooms / size |
| Cart or checkout | Store and order total, flagged as "to act on" |
| Research paper (arXiv and journals) | Authors, date, venue, the abstract's key results, PDF link |
| Q&A, Reddit, GitHub, Wikipedia | Accepted answer · post and top comments · repo about / forks / languages / topics, or an issue's status · opening lines and infobox facts |
| Articles, docs, anything else | The key sentences, picked by word-frequency ranking with extra weight for facts and numbers. Docs also get an outline of what they cover, plus author, date and reading time |
| Sign-in, error and security-check pages | Flagged as safe to close, or as needing to be opened once |

Most of this comes from the structured data (schema.org) that sites publish for search engines, so it works on sites the extension has never seen. **Summarize with AI** adds deeper notes on top (see below).

## Install

Build once (needs Node 20+):

```powershell
npm install
npm run build
```

That creates `dist/`, the extension itself. It's the same folder for every browser.

| Browser | How |
|---|---|
| Chrome, Edge, Brave, Opera, Vivaldi, Arc | Open `chrome://extensions` (Edge: `edge://extensions`), turn on **Developer mode**, click **Load unpacked**, choose `dist/` |
| Firefox 140+ | Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on** → pick `dist/manifest.json`. To keep it installed after a restart, sign it for free with `npx web-ext sign` (needs a free addons.mozilla.org account) |
| Safari (macOS) | `xcrun safari-web-extension-converter dist/` then build and run the generated Xcode project |

Then pin the extension and click its icon, or press **Alt+Shift+D**.

Firefox asks you to allow access to websites the first time you click **Scan tabs**. That access is how it reads your tabs.

## Packages for the stores

```powershell
npm run package
```

This writes `packages/tab-digest-<version>-chromium.zip` (Chrome, Edge, Opera), `...-firefox.zip`, and `...-source.zip` for Firefox review. It also leaves unpacked builds in `build/`. Listing text, permission justifications, screenshots, promo tiles and a privacy policy are in `store/`. See `store/STORE_LISTING.md` for the steps for each store, including Safari.

## Use

1. Click ⚙ and pick an **AI engine** (see below). The default is the free built-in browser AI, which needs no key.
2. Click **Summarize with AI**. It reads every tab, wakes sleeping tabs, then puts them back to sleep.
3. Filter by **To read / To act on / Safe to close / Duplicates**, or search through your notes.
4. Click **Select "safe to close" + duplicates**, then **Close selected**. Those tabs move to **Archive** with their notes.

Notes are cached per URL, so running it again only processes new tabs. Click ↻ on a card to redo a single tab.

## AI engines

| Engine | Cost | Key? | Notes |
|---|---|---|---|
| **Built-in browser AI** (default) | Free | No | Google Chrome 138+. Runs Gemini Nano on your computer, so nothing leaves your machine. In Edge it's off by default: search `edge://flags` for "Prompt API" and enable it. Needs 22 GB free disk, and 16 GB RAM + 4 CPU cores or a GPU with more than 4 GB. The model downloads once (a few GB) the first time you summarize. About 5–20 s per tab, simpler notes. Not in Firefox or Safari. |
| **Ollama** | Free | No | Install from ollama.com, run `ollama pull gemma3:4b`, then allow the extension once (below). Works in every browser, including Firefox. |
| **Claude API** | Paid (see below) | Yes | Best notes, fastest for hundreds of tabs. |

Allow the extension to use Ollama on Windows (once, then restart Ollama):

```powershell
setx OLLAMA_ORIGINS "chrome-extension://*,moz-extension://*"
```

## Claude cost

By default each tab sends about 4,000 characters of page text (≈1,200 tokens). Rough cost for 300 tabs:

| Model | ≈ cost for 300 tabs |
|---|---|
| Claude Opus 5.5 (default, best notes) | ~$2 |
| Claude Sonnet 5.5 | ~$1 |
| Claude Haiku 5.5 | ~$0.05 |

Change the model, effort, characters per tab and batch size in Settings. For Opus and Sonnet the extension turns on Anthropic's server-side refusal fallback: if a model declines a batch, another model completes it.

## Privacy

- Your API key and all notes are stored only in this browser's extension storage.
- Page text goes only to the Claude API, and only when you click Summarize.
- The extension ignores instructions written inside web pages.

## Files

```
src/manifest.json   MV3 manifest. Chromium uses service_worker, Firefox uses scripts
src/background.js   opens the dashboard, records which link opened each new tab
src/content.js      notes the link you were about to open
src/extract.js      reads title, description, main text, headings and links from a tab
src/ai.js           Claude call (Anthropic SDK, structured JSON output)
src/dashboard.*     the UI
build.mjs           bundles with esbuild into dist/ and draws the icons
package.mjs         builds store zips per browser into packages/
src/instant.js      no-AI notes per page type, plus notes from the address alone
web/                the phone web app (share target and paste links), built into dist-web/
src/summarize.js    picks key sentences from an article
src/local-ai.js     built-in browser AI and Ollama engines
store/              screenshots, promo tiles, listing text, privacy policy
```
