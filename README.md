<p align="center">
  <img src="docs/tabby.png" width="180" alt="Tabby, the orange tabby cat mascot of Tab Digest, waving hello" />
</p>

<h1 align="center">Tab Digest</h1>

<p align="center">
  <b>Too many tabs open? Hand them to Tabby.</b><br />
  Every tab sorted into topics, with the important bits pulled out, on your phone and your computer.<br />
  Free. No account. Nothing leaves your device.
</p>

<p align="center">
  <a href="https://nishra123.github.io/tab-digest-phone/"><b>Open the phone app</b></a> ·
  <a href="#desktop-browser-extension"><b>Get the browser extension</b></a> ·
  <a href="#android-app-google-play"><b>Android app</b></a> ·
  <a href="https://github.com/nishra123/tab-digest-phone/releases/latest"><b>Downloads</b></a>
</p>

---

## Meet Tabby

<p align="center"><img src="docs/tabby-moods.png" width="760" alt="Tabby waving, sorting, napping and celebrating" /></p>

Tabby is a small orange cat who keeps your tabs in order. The three stripes on Tabby's forehead are the three bars of the Tab Digest logo. Tabby waves hello when you open the app, holds your list while you work, naps when there's nothing to sort, and throws a little party when you're done.

## On your phone

<p align="center">
  <img src="docs/screens/phone-greeting.png" width="200" alt="Tabby greeting you when the app opens" />
  <img src="docs/screens/phone-sorted.png" width="200" alt="Tabs sorted into topics" />
  <img src="docs/screens/phone-saved.png" width="200" alt="Saved tabs grouped by day" />
  <img src="docs/screens/phone-lock.png" width="200" alt="Fingerprint and passcode lock settings" />
</p>

- **Share all your tabs at once.** On Android, select your tabs in Chrome or Edge and tap **Share → Tab Digest**. It handles 100+ tabs in one go. On iPhone, copy a Safari tab group's links and paste them in.
- **Sorted into 20 topics, even without AI.** Jobs, shopping, news, sports, movies & TV, music, games, tech, money, travel, food, health, learning, cars & bikes, fashion, home and more. Searches are read too: "csk vs rcb" goes to Sports, "gta 6 release date" to Games, "arijit singh new song" to Music.
- **Light or dark.** Tab Digest starts in light mode. Tap the moon (phone) or **☾ Dark mode** (extension) to switch, and tap again to go back; your choice is remembered. Both themes keep text at WCAG AA contrast or better.
- **Two ways to sum up your tabs.** **⚡ Instant summary** works straight away with no AI: a headline and a line per topic. **🐾 Summarize with AI** uses Tabby AI.
- **Tabby AI, free and on your phone (optional).** Tap **Summarize with AI** the first time and Tabby checks your device and suggests the right AI model for your device, downloads it once with your OK, and then sorts the tabs the rules aren't sure about and sums up what you're up to ("Hunting for data analyst roles in Bangalore"). It runs on the phone's own graphics chip, so your tabs never leave it. See [Tabby AI](#tabby-ai-free-ai-on-your-device).
- **Clear titles, even from a bare link.** Job pages become "Job at Acme Robotics", searches show what you searched for, and checkouts become "Finish your checkout on amazon.in".
- **Tick it done, or undo.** ✓ removes a tab from your list. Changed your mind? Tap **Undo**.
- **Saved tabs, with dates.** Every tab you add stays in **Saved**, grouped by day ("Today", "Yesterday", "Wednesday, 2 Dec"), even after you close it in your browser. You can search it, filter it by topic, or put a tab back. Back it up to a file or move it to a new phone.
- **Locked with your fingerprint or a passcode.** Turn on the lock and your saved tabs are encrypted on the phone. Your fingerprint or face unlocks them through the phone's own passkey system, so Tab Digest never sees your fingerprint. The app locks itself after a minute away.
- **A calm hello.** Tabby waves and says something kind each time you open the app. Tap to skip.
- **Light and dark mode**, and it works offline once installed.

**Try it:** open https://nishra123.github.io/tab-digest-phone/ on your phone and tap **Get the app** to put it on your home screen.

## Desktop browser extension

<p align="center">
  <img src="docs/screens/desktop-overview.png" width="820" alt="Tab Digest overview in a desktop browser" />
</p>

Tab Digest reads every open tab and puts everything important on one page:

- **Overview:** jobs to apply for (soonest deadline first), upcoming events, unfinished checkouts and products cheapest first, what you searched for, a reading list and a watch list with total times, and a clean-up list.
- **Topics:** the same 20 topics as the phone app. Click a topic chip to see only those tabs.
- **For every tab:** why you opened it (including the link you clicked to open it), the key facts, the top findings and the links worth following.
- **Clean up safely:** duplicates and safe-to-close tabs in one click. Closed tabs keep their notes in the **Archive**.
- **Your phone's tabs too:** if you're signed in to Chrome or Edge on your phone, the Overview can list those tabs as well.
- **AI notes, free and private:** Tabby AI runs right in your browser (one download, no key, no account). Or use Chrome's built-in AI, Ollama, or Claude with your own API key.

<p align="center">
  <img src="docs/screens/desktop-all-tabs.png" width="820" alt="All tabs grouped by topic" />
</p>

### Works in every desktop browser

Download it from the [latest release](https://github.com/nishra123/tab-digest-phone/releases/latest). The release notes explain how to install each one.

| Browser | Download |
|---|---|
| Chrome, Edge, Brave, Opera, Vivaldi, Arc | `tab-digest-<version>-chrome-edge-brave-opera.zip` |
| Firefox | `tab-digest-<version>-firefox.zip` |
| Safari (Mac) | `tab-digest-<version>-safari.zip`, converted in Xcode |

Shortcut: **Alt+Shift+D** opens Tab Digest.

## Tabby AI: free AI on your device

Tabby AI is optional. When you turn it on, Tab Digest checks your phone or computer (graphics chip, memory, free space) and suggests a model that fits:

| Model | Download | Best for |
|---|---|---|
| Tabby AI | 1.1 GB | Most phones and computers. Sorts about 9 in 10 tabs right in our tests and writes good summaries |
| Tabby AI Plus | 2.5 GB | Computers with a good graphics card. Best quality, but slower |
| Tabby AI Mini | 491 MB | Smaller devices. Only helps with tabs Tabby can't place at all |

The model downloads once from Hugging Face, after you say yes, and then works offline. It runs on any modern phone or computer browser (Chrome, Edge, Samsung Internet, Safari, Firefox): on a strong graphics chip (NVIDIA, AMD, Apple) when the browser allows it, otherwise on the processor (which beats a laptop's built-in graphics chip). Your tabs and pages are never uploaded. Under the hood: [wllama](https://github.com/ngxson/wllama) (llama.cpp in WebAssembly, MIT licence) running open models from the Qwen team at Alibaba Cloud: Qwen2.5-0.5B and 1.5B Instruct, and Qwen3-4B for Plus. Everything Tabby AI uses is under the Apache 2.0 or MIT licence, both of which allow commercial use; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

- **Smarter sorting:** the built-in rules handle the obvious cases (a job page, a shop, a known site), and the AI reviews every other tab, such as a movie review on a blog or a game guide on a site it doesn't know. Tabs moved by the AI show a small 🐾. Switch to a bigger model and it reviews them again. (Tabby AI Mini only places tabs the rules couldn't place at all: in our tests it was less accurate than the rules' own guesses.)
- **To do first:** on the phone, the AI summary starts with the things you still have to do, most urgent first: a payment or checkout you didn't finish, a cart, a tax return, a bill, a job application, a form or a booking. Tap one to go back to that tab.
- **Summaries:** on the phone, a short line about each thing you're up to, written from your tab titles. In the extension, full notes for every page: why you opened it, a summary and the key facts.
- **Speed:** on a laptop's processor, sorting takes about a second a tab and a summary 10 to 25 seconds (the first summary ever takes a little longer while Tabby learns its instructions; it remembers them after that). In our test, 99 tabs (82 of which needed the AI) were sorted and summed up in about 2 minutes, against nearly 4 in 1.8.0. Tabs move to their topics as they're sorted, the summary appears line by line, and each tab is only ever sorted once. Phones are slower. It all happens on your device: nothing is sent anywhere.

## Android app (Google Play)

The Android app is the phone app packaged for Google Play as a Trusted Web Activity: it opens full screen, appears in the share menu, and updates whenever the web app does. Package name `io.github.nishra123.tabdigest`. Coming to Google Play soon; until then, a test build (`tab-digest-<version>-android.apk`) is in the [latest release](https://github.com/nishra123/tab-digest-phone/releases/latest).

## Privacy

- No account, no servers, no tracking. Your tabs are processed on your own device.
- The phone app only runs its own code (strict Content Security Policy), only accepts normal web links, and doesn't tell the sites you open where you came from.
- With the lock on, saved tabs are stored encrypted with AES-256. The key comes from your passcode (PBKDF2, 600,000 rounds) or from your fingerprint through your phone's passkey hardware.
- Tabby AI runs on your own device. Turning it on downloads the model from Hugging Face; nothing of yours is uploaded.
- The extension sends page text to an AI service only if you choose Claude and click **Summarize with AI**.

## For developers

```powershell
npm install
npm run build      # extension → dist/, phone app → dist-web/
npm run package    # store zips for every browser → packages/
```

| Folder | What's inside |
|---|---|
| `web/` | Phone app: `app.js`, `categorize.js` (topics), `mascot.js` (Tabby), `vault.js` (encryption and lock), `ai-device.js` / `ai-engine.js` (Tabby AI), service worker |
| `src/` | Browser extension: dashboard, page reader, instant notes, AI engines |
| `android/` | Google Play app (Trusted Web Activity project) |
| `store/` | Store listings, screenshots, promo art, privacy policy |
| `docs/` | Images for this page and the [full extension guide](docs/EXTENSION.md) |

Build details for store reviewers are in [BUILD.md](BUILD.md).
