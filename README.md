# Angry Lemon website

Static pages served by GitHub Pages (no build step, no external requests).

- `index.html`: home page with the Angry Lemon hero banner
- `tinybees/privacy.html`: privacy policy for Tiny Bees and Tiny Mouse (linked from Play Console, both game cards and every page footer)
- `style.css`: shared dark navy / lemon yellow look
- `images/`: hero banner (768 and 1536 px, JPEG + WebP) and `og-image.jpg` (1200x630 link preview). The banner is retouched (9 Dec 2026) to hold no third-party logos or characters: own book titles, an own stylized angry-lemon icon on the wall poster, an own toy dinosaur on the desk, Tiny Bees on the monitor, a yellow pad light. Keep it that way when it is replaced.
- `images/tiny-bees-icon-192.png`, `images/tiny-mouse-icon-192.png`: game icons on the home page cards (the Mouse one is the Tiny Universe hub icon on a tile)
- `videos/`: silent 1280x720 demo clips (`tiny-bees-demo`, `tiny-mouse-demo`; WebM + MP4 + poster each), recorded at real game speed; each opens in a dialog from its game's icon or "Watch the demo"
- `ads.js`: banner ad slot under the game cards, labelled "Advertisement". **Off** (`enabled: false`): it then loads nothing and shows nothing. Add `?adpreview` to the address to see a placeholder where the banner goes.
- `favicon.ico`, `favicon.png`, `apple-touch-icon.png`: lemon mascot crop

Source text of the policy: `docs/store/privacy-policy.md` in the Tiny-Robots repo. Keep both in step.

## Banner ad slot: before switching it on

Do all of these first, then paste the network's banner code into `snippet` in `ads.js` and set `enabled: true`:

1. Publish the privacy policy that covers ads (draft v3) and update every copy of it.
2. Change the home page line "No tracking, just play", which is only true without ads.
3. Add a cookie/consent banner (GDPR/ePrivacy) if the ad network uses cookies or personalised ads; it must run before the ad code.
4. The ad network account must approve the site, and the site must be tagged child-directed (non-personalised, family-safe ads only), since the games are made for children.
