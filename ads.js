/*
  Angry Lemon: banner ad slot on the home page.

  OFF by default. While `enabled` is false this file loads nothing, makes no
  network request and shows nothing, so visitors see the page exactly as before.

  To turn ads on (only after the checklist in README.md "Banner ad slot" is done):
    1. Paste the ad network's banner code between the backticks of `snippet`.
    2. Set `enabled: true`.
    3. Commit and push to main.
  To turn ads off again: set `enabled: false` and push. The slot disappears.

  Preview without any ad network: open the home page with ?adpreview at the end
  of the address. It shows a grey placeholder where the banner will go.
*/
var ANGRY_LEMON_ADS = {
  enabled: false,
  label: 'Advertisement',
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

  var box = slot.querySelector('.ad-box');
  slot.querySelector('.ad-label').textContent = cfg.label;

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
})();
