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
- **Sorted into 20 topics, without AI.** Jobs, shopping, news, sports, movies & TV, music, games, tech, money, travel, food, health, learning, cars & bikes, fashion, home and more. Searches are read too: "csk vs rcb" goes to Sports, "gta 6 release date" to Games, "arijit singh new song" to Music.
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
- **Optional AI notes:** free on your own computer (Chrome's built-in AI, or Ollama), or with Claude using your own API key.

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

## Android app (Google Play)

The Android app is the phone app packaged for Google Play as a Trusted Web Activity: it opens full screen, appears in the share menu, and updates whenever the web app does. Package name `io.github.nishra123.tabdigest`. Coming to Google Play soon; until then, a test build (`tab-digest-<version>-android.apk`) is in the [latest release](https://github.com/nishra123/tab-digest-phone/releases/latest).

## Privacy

- No account, no servers, no tracking. Your tabs are processed on your own device.
- The phone app only runs its own code (strict Content Security Policy), only accepts normal web links, and doesn't tell the sites you open where you came from.
- With the lock on, saved tabs are stored encrypted with AES-256. The key comes from your passcode (PBKDF2, 600,000 rounds) or from your fingerprint through your phone's passkey hardware.
- The extension sends page text to an AI service only if you choose Claude and click **Summarize with AI**.

## What's in this repository

This repository is the published Tab Digest phone app, served by GitHub Pages at https://nishra123.github.io/tab-digest-phone/.

| Path | What it is |
|---|---|
| `index.html`, `app.js`, `style.css` | The app (bundled) |
| `sw.js` | Offline support and the Android share-menu receiver |
| `manifest.webmanifest`, `icons/` | Home-screen install, share target, Tabby icons |
| `privacy.html` | Privacy policy |
| `docs/` | Images for this page and the [full extension guide](docs/EXTENSION.md) |

Found a problem or have an idea? [Open an issue](https://github.com/nishra123/tab-digest-phone/issues).
