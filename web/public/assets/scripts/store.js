/* "Name your price" and the latest release.

   STORE_URL is the one switch: leave it empty and every amount, $0 included,
   goes straight to the GitHub download (paying isn't wired up yet). Paste a
   store's product link here (Gumroad, Sellfy, Ko-fi, ...) and any amount
   above $0 opens that page instead, with the amount added where the store
   accepts one. $0 always goes straight to the download. */
(() => {
  // A fetch that gives up, so a request that never answers does not leave the
  // page saying it is still loading. Each call gets its own timer; nothing
  // here shares a deadline with anything else.
  const fetchSoon = (url, options, ms) => {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), ms || 8000);
    return fetch(url, Object.assign({ signal: stop.signal }, options || {}))
      .finally(() => clearTimeout(timer));
  };

  'use strict';

  const STORE_URL = ''; // TODO: the pay-what-you-want product link, when there is one
  const paymentsEnabled = STORE_URL.length > 0;

  const REPO = 'edensfrequency/boom-bap-producer-pads';
  const RELEASES = 'https://github.com/' + REPO + '/releases/latest';

  const form = document.getElementById('buyForm');
  if (!form) return;
  const input = document.getElementById('priceInput');
  const chips = [...form.querySelectorAll('.price-chips button')];
  const button = document.getElementById('buyButton');
  const note = document.getElementById('buyNote');
  const help = document.getElementById('priceHelp');
  let downloadUrl = RELEASES;

  const amount = () => {
    const v = input.valueAsNumber;
    return Number.isFinite(v) ? v : NaN;
  };

  function refresh() {
    const v = amount();
    const valid = Number.isFinite(v) && input.validity.valid;
    help.classList.toggle('is-error', !valid);
    input.setAttribute('aria-invalid', String(!valid));
    help.textContent = !paymentsEnabled
      ? 'Payments are not enabled yet. The download is free; an entered amount will not be charged.'
      : valid ? 'Minimum $0. Any amount gets the same download.' : 'Enter $0 or more, with up to two decimal places.';
    button.disabled = !valid;
    button.textContent = !valid || !paymentsEnabled || v === 0 ? 'Download free' : 'Pay $' + formatAmount(v) + ' & download';
    chips.forEach((chip) => {
      const selected = valid && Number(chip.dataset.amount) === v;
      chip.classList.toggle('is-on', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
  }

  function formatAmount(v) {
    return v % 1 === 0 ? String(v) : v.toFixed(2);
  }

  chips.forEach((c) => c.addEventListener('click', () => {
    input.value = c.dataset.amount;
    refresh();
  }));
  input.addEventListener('input', refresh);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = amount();
    if (!Number.isFinite(v) || !input.validity.valid) { input.focus(); return; }

    if (v > 0 && STORE_URL) {
      const url = new URL(STORE_URL);
      url.searchParams.set('price', formatAmount(v)); // stores that take a suggested price read this; others ignore it
      window.open(url.toString(), '_blank', 'noopener');
      note.textContent = 'Thank you! Checkout opened in a new tab.';
      return;
    }
    note.textContent = v > 0
      ? 'Payments are not enabled yet, so no amount was charged. Your free download is starting.'
      : 'Enjoy it. Your download is starting.';
    window.location.href = downloadUrl;
  });

  refresh();

  // The latest release: its version, date, and the installer's own link and
  // size, so the button downloads directly. Falls back to the releases page.
  const fill = (attr, text) => document.querySelectorAll('[' + attr + ']').forEach((el) => { el.textContent = text; });
  const versionParts = (tag) => /^v?(\d+)\.(\d+)\.(\d+)$/.exec(tag)?.slice(1).map(Number);
  const pageVersion = versionParts(document.querySelector('[data-release-version]')?.textContent.trim());
  fetchSoon('https://api.github.com/repos/' + REPO + '/releases/latest',
            { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const releaseVersion = versionParts(rel.tag_name);
      if (!releaseVersion) return;
      // GitHub's latest-release response can lag behind the deployed page.
      const firstChanged = pageVersion?.findIndex((part, i) => part !== releaseVersion[i]) ?? -1;
      if (firstChanged >= 0 && releaseVersion[firstChanged] < pageVersion[firstChanged]) return;
      fill('data-release-version', rel.tag_name);
      if (rel.published_at) {
        fill('data-release-date', new Date(rel.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
      }
      const setup = (rel.assets || []).find((a) => /setup.*\.exe$|\.exe$/i.test(a.name));
      if (setup) {
        downloadUrl = setup.browser_download_url;
        fill('data-release-size', (setup.size / 1048576).toFixed(1) + ' MB installer');
      }
      // Every file in the release: its name, size and SHA-256, as GitHub
      // reports them for the exact uploaded bytes. Stays hidden if the request
      // failed, so the plain "All releases" link is what shows.
      const listEl = document.getElementById('releaseFilesList');
      const wrap = document.getElementById('releaseFiles');
      const files = (rel.assets || []).filter((a) => a.name && /\.(exe|zip)$/i.test(a.name));
      if (listEl && wrap && files.length) {
        listEl.textContent = '';
        files.forEach((a) => {
          const li = document.createElement('li');
          const name = document.createElement('span');
          name.className = 'file-name';
          name.textContent = a.name + ' (' + (a.size / 1048576).toFixed(1) + ' MB)';
          const sum = document.createElement('code');
          sum.textContent = a.digest ? a.digest.replace(/^sha256:/, '') : 'checksum not published for this file';
          li.append(name, sum);
          listEl.append(li);
        });
        wrap.hidden = false;
      }
    })
    .catch(() => {});
})();
