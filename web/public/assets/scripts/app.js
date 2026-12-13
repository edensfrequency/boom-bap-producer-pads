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
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();
