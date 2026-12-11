# Angry Lemon website

Static pages served by GitHub Pages (no build step, no external requests).

- `index.html`: home page with the Angry Lemon hero banner
- `tinybees/privacy.html`: privacy policy for Tiny Bees and Tiny Mouse (linked from Play Console, both game cards and every page footer)
- `terms.html`: terms of use for Tiny Bees and Tiny Mouse (from the Terms draft v3, cut to what ships: free, no ads, no purchases)
- `da/privatliv.html`, `da/vilkaar.html`: Danish privacy policy and terms.

**Languages (Kim, 9 Dec 2026):** English is the original. The Danish pages are a faithful, sentence-for-sentence translation of the English pages, with nothing added or left out (only links and the language switch differ). Whenever `tinybees/privacy.html` or `terms.html` changes, change `da/privatliv.html` or `da/vilkaar.html` in the same commit, with the same "last updated" date.
- `style.css`: shared dark navy / lemon yellow look
- `images/`: hero banner (768 and 1536 px, JPEG + WebP) and `og-image.jpg` (1200x630 link preview). The banner is retouched (9 Dec 2026) to hold no third-party logos or characters: own book titles, an own stylized angry-lemon icon on the wall poster, an own toy dinosaur on the desk, Tiny Bees on the monitor, a yellow pad light. Keep it that way when it is replaced.
- `images/tiny-bees-icon-192.png`, `images/tiny-mouse-icon-192.png`: game icons on the home page cards (the Mouse one is the Tiny Universe hub icon on a tile)
- `videos/`: silent 1280x720 demo clips (`tiny-bees-demo`, `tiny-mouse-demo`; WebM + MP4 + poster each), recorded at real game speed; each opens in a dialog from its game's icon or "Watch the demo"
- `ads.js`: banner ad slot under the game cards, labelled "Advertisement", plus its own consent banner ("Yes, show ads" / "No thanks", equally easy; no ad code loads before Yes; "Ad settings" in the footer reopens it). **Off** (`enabled: false`): it then loads nothing, stores nothing and shows nothing. Add `?adpreview` to the address to see the placeholder and the consent banner.
- Game cards: each has a hidden "Get it on Google Play" link. When an app is live: remove its Coming soon tag and the `hidden` attribute. The Tiny Mouse app id (`dk.angrylemon.tinymouse`) is not confirmed yet.
- `favicon.ico`, `favicon.png`, `apple-touch-icon.png`: lemon mascot crop
- `google8e06064747660d6f.html`: Google Search Console verification file for the property `https://kiso1979.github.io/angrylemon.github.io/` (11 Dec 2026). Not linked from any page. Keep it exactly as Google issued it and never delete it, or the verification is lost. Google only accepts it at the root of the verified property, so it can't move into a subfolder.
- `google-verify/`: drop folder for Google verification files (Kim, 11 Dec 2026), not linked anywhere and with no index page. Holds a copy of the current file. A file here only verifies a URL-prefix property ending in `/google-verify/`; to verify the whole site, a new file must also go at the site root.

Source text of the policy: `docs/store/privacy-policy.md` in the Tiny-Robots repo. Keep both in step.

## Banner ad slot: before switching it on

Ready on the site (all switched off): the slot, the consent banner, the Ad settings link, the home page line (now "No accounts, no sign-ups, just play", true with or without ads), Terms and Danish pages.

Still to do, in this order:

1. **Domain.** Ad networks read `ads.txt` (website ads) and `app-ads.txt` (AdMob in the apps) only from the root of a domain. For this site the crawler looks at `kiso1979.github.io/ads.txt`, never inside `/angrylemon.github.io/`. So either get an own domain (for example angrylemon.dk) and point it at this site, or create a user site repo `kiso1979/kiso1979.github.io` that holds only `ads.txt` / `app-ads.txt`. An own domain is cleaner; if the domain changes, update the privacy policy URL and developer website in Play Console, and the og: URLs in `index.html`.
2. **Ad network.** It must offer family-safe, non-personalised ads and a child-directed setting for the whole site (Google AdSense does). Small sites with little text are often refused, so approval is not certain.
3. **Consent.** In the EEA/UK, Google requires a Google-certified consent tool (TCF) for personalised ads; non-personalised and limited ads can run without one. With AdSense the simplest is its free "Privacy & messaging" EU consent message: then set `consent: 'network'` in `ads.js` so only one banner shows. Otherwise keep `consent: 'own'`.
4. **Privacy policy.** Publish the ads wording before the ads go on, only for what is really live: the website section below if only the website has ads; the full ads policy (draft v3) only when the apps really ship AdMob and purchases. Update every copy (see the Tiny-Robots repo list) and the Danish page.
5. Paste the banner code into `snippet`, set `network`, set `enabled: true`, push, then check the page with and without consent.

Website section to use in the privacy policy when the website shows ads (replaces "Our website"):

> **Our website.** The Angry Lemon website shows one banner ad from [network] on its home page. Before the ad loads you are asked whether that is OK; if you say no, no ad code loads. If you say yes, [network] may store cookies or similar data on your device and receives your IP address and basic browser details to show the ad, count it and prevent fraud. We ask for family-safe, non-personalised ads only. Your choice is saved in your browser, and you can change it with "Ad settings" at the bottom of the home page. The site is hosted by GitHub Pages, which keeps technical logs such as visitors' IP addresses for security; GitHub's own privacy statement covers those logs.
