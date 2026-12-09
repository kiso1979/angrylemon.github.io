/*
  Angry Lemon: banner ad slot and ad consent banner on the home page.

  OFF by default. While `enabled` is false this file loads nothing, makes no
  network request, sets nothing in the browser and shows nothing, so visitors
  see the page exactly as before.

  To turn ads on (only after the checklist in README.md "Banner ad slot" is done):
    1. Paste the ad network's banner code between the backticks of `snippet`.
    2. Fill in `network` (the name shown in the consent banner).
    3. Set `consent`: 'own' to use the consent banner in this file, or 'network'
       if the ad network shows its own certified consent message (for example
       Google AdSense "Privacy & messaging"). Never both.
    4. Set `enabled: true`, commit and push to main.
  To turn ads off again: set `enabled: false` and push. The slot disappears.

  Preview without any ad network: open the home page with ?adpreview at the end
  of the address. It shows a grey placeholder where the banner goes and the
  consent banner (nothing is saved in preview).
*/
var ANGRY_LEMON_ADS = {
  enabled: false,
  label: 'Advertisement',
  network: 'our ad partner',
  consent: 'own',
  snippet: `
<!-- paste the ad network's banner code here -->
`
};

(function () {
  var cfg = ANGRY_LEMON_ADS;
  var slot = document.getElementById('ad-slot');
  if (!slot) return;
  var preview = /(?:^|[?&])adpreview(?:[=&]|$)/.test(location.search.slice(1));
  if (!cfg.enabled && !preview) return;

  var KEY = 'angrylemon.adconsent.v1'; // 'yes' or 'no'; the only thing stored, and only after a choice
  var box = slot.querySelector('.ad-box');
  slot.querySelector('.ad-label').textContent = cfg.label;
  var settings = document.getElementById('ad-settings');

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { if (preview) return; try { localStorage.setItem(KEY, v); } catch (e) {} }

  var shown = false;
  function showAd() {
    if (shown) return;
    shown = true;
    if (cfg.enabled) {
      // Insert the pasted code. Scripts added with innerHTML do not run, so each
      // <script> is re-created as a real element (keeps src, async and data-* attributes).
      var tmp = document.createElement('div');
      tmp.innerHTML = cfg.snippet;
      Array.prototype.forEach.call(tmp.childNodes, function (n) {
        if (n.nodeName === 'SCRIPT') {
          var s = document.createElement('script');
          Array.prototype.forEach.call(n.attributes, function (a) { s.setAttribute(a.name, a.value); });
          s.text = n.text;
          box.appendChild(s);
        } else {
          box.appendChild(n.cloneNode(true));
        }
      });
    } else {
      box.classList.add('ad-placeholder');
      box.textContent = 'Banner ad preview (728 × 90 on wide screens, 320 × 50 on phones)';
    }
    slot.hidden = false;
  }

  if (cfg.consent !== 'own') { showAd(); return; }

  // Consent banner. Both answers are equally easy; no ad code loads before "Yes".
  var bar = document.createElement('section');
  bar.className = 'consent';
  bar.setAttribute('aria-label', 'Ads on this page');
  bar.innerHTML =
    '<p><b>Ads on this page.</b> Ads help keep our games free. The banner comes from ' +
    '<span class="consent-net"></span>. It is family-safe and not personalised, but the ad ' +
    'network may store cookies or similar data on your device to show and count ads. ' +
    '<a href="tinybees/privacy.html">Privacy policy</a></p>' +
    '<p class="consent-buttons"><button type="button" data-a="yes">Yes, show ads</button> ' +
    '<button type="button" data-a="no">No thanks</button></p>';
  bar.querySelector('.consent-net').textContent = cfg.network;
  bar.hidden = true;
  document.body.appendChild(bar);
  bar.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (!a) return;
    var had = stored();
    store(a);
    bar.hidden = true;
    if (a === 'yes') showAd();
    else if (shown && had === 'yes') location.reload(); // withdraw: reload without the ad code
  });

  if (settings) {
    settings.hidden = false;
    settings.addEventListener('click', function () { bar.hidden = false; });
  }

  var choice = preview ? null : stored();
  if (choice === 'yes') showAd();
  else if (choice !== 'no') bar.hidden = false;
})();
