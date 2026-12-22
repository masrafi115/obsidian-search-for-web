# Vault Lens

## (formerly SilverBullet Browser Search)

![release badge](https://github.com/jk-oster/silverbullet-search-for-web/actions/workflows/release.yaml/badge.svg)

>❗note that this extension requires the [Local REST API](https://github.com/coddingtonbear/silverbullet-local-rest-api) or [Omnisearch](https://github.com/scambier/silverbullet-omnisearch) Plugin installed!

## Quickstart

- [Install now on Chrome Web Store](https://chromewebstore.google.com/detail/silverbullet-browser-search/ikdemlfoilfdmcdiegelchlhfnkpmaee)
- [Install now on Mozilla Add-on Store](https://addons.mozilla.org/de/android/addon/vault-lens/)
- [Install now on Microsoft Edge Add-on Store](https://microsoftedge.microsoft.com/addons/detail/vault-lens/famedkcjbljkkabgpphnioagamckhmcj)
- Follow the [quickstart manual](https://jk-oster.github.io/silverbullet-search-for-web/getting-started.html).

## 🔗 Connect your Vault to the Browser

Search your SilverBullet vault simultaneously as you type your search in your favorite search engine.

### 🔍 Have a Evernote like search experience

For all of you who are missing the Evernote browser search extension in SilverBullet - here is your solution. This extension lets you search your SilverBullet Vault simultaneously as you type your search in your favourite search engine.

### ✂️ Web Clipper Companion

This extension is a perfect companion for the official [SilverBullet Web Clipper Extension](https://silverbullet.md/clipper). With the Official Web Clipper you can save content to your SilverBullet Vault while browsing, and this extension will allow you to resurface these saved notes as you revisit the page later or type a search for it in your search engine.

## 🚀 Features

Find the full feature list [in the docs](https://jk-oster.github.io/silverbullet-search-for-web/feature-guide.html). Also you can find the [roadmap](https://jk-oster.github.io/silverbullet-search-for-web/roadmap.html) for future features.

- ✅ LIVE SEARCH: Search your vault for notes matching your current search in e.q. the google search bar
- ✅ NOTE RECALL: Search your vault for matches of your current url while browsing
- ✅ EMBEDDED RESULTS: See your notes embedded in the search engine results
- ✅ NOTE PREVIEW: Peek into the note contents without leaving the browser
- ✅ DARK MODE: Supports dark and light mode
- ✅ PAGE NOTES: Show notifications when browsing pages that have dedicated notes in your vault
- ✅ Choose your favourite search provider Local REST API or OmniSearch Plugin
- ✅ Scroll and open your matched SilverBullet notes in the sidebar
- ✅ Exclude files and folders you don't want to show up in the sidebar search

### 🛡️ Privacy

This extension just communicates between your local SilverBullet REST Api and the browser.
The only data that is stored permanently in the browser are the settings including the SilverBullet REST API-Key. For details read the [privacy statement](https://jk-oster.github.io/silverbullet-search-for-web/privacy.html).

Also find details about the [permission this extension requires](https://jk-oster.github.io/silverbullet-search-for-web/privacy.html#extension-permissions) in the docs.

### 🌐 Browser compatibility

Firefox supported since version >=2.5.2 and can be installed through the [add-on store](https://addons.mozilla.org/de/android/addon/vault-lens/). For details read the [FAQ](https://jk-oster.github.io/silverbullet-search-for-web/faq.html#is-silverbullet-browser-search-also-available-for-firefox).


## 🚧 Test the extension

0. open your silverbullet vault in the app and install either the local REST API plugin or the omnisearch plugin
1. test this extension by downloading the latest released zip file
2. extract the files
3. [install the folder from the chrome extension tab](https://bashvlas.com/blog/install-chrome-extension-in-developer-mode/)
4. open the settings tab of the extension
5. configure your search provider and input vault name in the settings
6. go to any webpage and see the number of matching notes in the extension icon

## 🏗️ Build it yourself

Clone the repository, install dependencies `npm install` (or better use `pnpm install`) and run `npm run dev` / `pnpm dev`.
This should automatically start chrome with the extension installed.

## Disclaimer

This is an unofficial browser extension for SilverBullet. The project is not sponsored, endorsed or affiliated with Dynalist Inc, the makers of [SilverBullet.md](https://silverbullet.md). The silverbullet logo is property of https://silverbullet.md.

## Contact & contribution

If you need any support feel free to comment in the discussions or open up an [issue](https://github.com/jk-oster/silverbullet-search-for-web/issues).
You can also contact me though my [website](https://jakobosterberger.com/contact).
Contribution, pull requests and suggestions for improvements are very welcome.

## Credits

Thanks to the creator of the SilverBullet Local REST Api Plugin @Adam Coddington for his awesome work as well as to @scambier for the silverbullet-omnisearch plugin.
Furthermore, kudos to the creator of the Vite Chrome Extension Plugin for enabling fast and easy development with Vue!
Big thanks to the team of Flowbite™ for providing such awesome free Tailwind components!
