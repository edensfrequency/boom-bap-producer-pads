(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    themeButton?.setAttribute('aria-pressed', String(theme === 'light'));
  };
  let stored;
  try { stored = localStorage.getItem('bbpp-theme'); } catch {}
  setTheme(stored === 'light' ? 'light' : 'dark');

  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('bbpp-theme', next); } catch {}
  });

  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const mobileNav = document.getElementById('mobileNav');
  const setMenu = (open, restoreFocus = false) => {
    mobileNav.hidden = !open;
    mobileNavToggle.setAttribute('aria-expanded', String(open));
    mobileNavToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (restoreFocus) mobileNavToggle.focus();
  };
  if (mobileNavToggle && mobileNav) {
    mobileNavToggle.addEventListener('click', () => setMenu(mobileNav.hidden));
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        const section = document.getElementById(link.hash.slice(1));
        setMenu(false, !section);
        section?.focus({ preventScroll: true });
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) setMenu(false, true);
    });
    document.addEventListener('pointerdown', (event) => {
      if (!mobileNav.hidden && !mobileNav.contains(event.target)
          && !mobileNavToggle.contains(event.target)) setMenu(false);
    });
  }

  // mode viewer: roving-tabindex tablist
  const tablist = document.querySelector('.mode-tabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('.mode-tab')];
    const live = document.getElementById('tourLive');
    const show = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !on;
          panel.classList.toggle('is-on', on);
          if (!on) panel.querySelector('video')?.pause();
        }
      });
      // Say what changed for a screen reader: the tab's name and its one-line caption.
      const shown = document.getElementById(tab.getAttribute('aria-controls'));
      const caption = shown?.querySelector('.screen-caption')?.textContent.trim();
      if (live) live.textContent = tab.textContent.trim() + ' tab.' + (caption ? ' ' + caption : '');
    };
    tablist.addEventListener('click', (e) => {
      const t = e.target.closest('.mode-tab');
      if (t) show(t);
    });
    tablist.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (!n) return;
      e.preventDefault();
      show(n);
      n.focus();
    });
  }

  // header: see-through over the hero, solid once you scroll
  const header = document.getElementById('siteHeader');
  const solid = () => header?.classList.toggle('is-solid', window.scrollY > 24);
  window.addEventListener('scroll', solid, { passive: true });
  solid();

  // the annotated screenshot: a hotspot and its note light together
  const spots = [...document.querySelectorAll('.hotspot')];
  const notes = [...document.querySelectorAll('#tourNotes li')];
  const pick = (i) => {
    spots.forEach((b, j) => {
      b.classList.toggle('is-on', j === i);
      b.setAttribute('aria-pressed', String(j === i));
    });
    notes.forEach((li, j) => li.classList.toggle('is-on', j === i));
  };
  spots.forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.spot))));
  notes.forEach((li, i) => li.querySelector('button').addEventListener('click', () => pick(i)));
  if (spots.length) pick(0);

  // each tab that has one gets its one-minute episode: a button under the
  // screenshot swaps the picture for the video, loaded only when asked for
  document.querySelectorAll('.mode-panel[data-episode]').forEach((panel) => {
    const n = panel.dataset.episode;
    const frame = panel.querySelector('.window');
    if (!frame) return;
    const screenshot = frame.firstElementChild;
    const button = document.createElement('button');
    const watchLabel = 'Watch: ' + panel.dataset.episodeTitle;
    button.type = 'button';
    button.className = 'watch-button';
    button.textContent = watchLabel;
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.hidden = true;
    frame.after(button, message);
    let video;
    const showScreenshot = () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      video = null;
      frame.replaceChildren(screenshot);
      button.textContent = watchLabel;
      button.focus();
    };
    button.addEventListener('click', () => {
      message.hidden = true;
      if (video) {
        showScreenshot();
        return;
      }
      video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.setAttribute('aria-label', panel.dataset.episodeTitle);
      video.poster = 'public/assets/video/episodes/ep' + n + '.jpg';
      video.src = 'public/assets/video/episodes/ep' + n + '.mp4';
      video.addEventListener('error', (event) => {
        if (event.target !== video) return;
        showScreenshot();
        message.hidden = false;
        message.textContent = 'Video unavailable. Try again.';
      }, { once: true });
      frame.replaceChildren(video);
      button.textContent = 'Back to screenshot';
      video.focus();
      video.play().catch(() => {});
    });
  });

  // Version history is generated from the public changelog, including untagged versions.
  // v1.991.0: the failure used to be swallowed by an empty catch, so a worker
  // that never registered looked exactly like one that did. Registration still
  // must not break the page -- it is an offline nicety -- but it says so now,
  // and window.__swStatus lets a check read the result without the console.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        window.__swStatus = { ok: true, scope: reg.scope };
      }, function (err) {
        window.__swStatus = { ok: false, error: String(err) };
        console.warn('Offline cache unavailable: the service worker did not register.', err);
      });
    });
  }
})();

/* Video reel: arrows scroll the track either way and wrap at the ends; one video plays at a time. */
(function () {
  var reel = document.getElementById('reel');
  if (!reel) return;
  var track = reel.querySelector('.reel-track');
  var slides = track.querySelectorAll('.reel-slide');
  function step(dir) {
    var max = track.scrollWidth - track.clientWidth;
    var stops = [];
    slides.forEach(function (s) {
      var x = Math.min(s.offsetLeft - track.offsetLeft, max);
      if (!stops.length || x - stops[stops.length - 1] > 4) stops.push(x);
    });
    var cur = 0;
    stops.forEach(function (x, i) { if (Math.abs(x - track.scrollLeft) < Math.abs(stops[cur] - track.scrollLeft)) cur = i; });
    var next = (cur + dir + stops.length) % stops.length;
    track.scrollTo({ left: stops[next] });
  }
  reel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-reel]');
    if (b) step(parseInt(b.getAttribute('data-reel'), 10));
  });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  document.addEventListener('play', function (e) {
    document.querySelectorAll('#watch video').forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);
})();
