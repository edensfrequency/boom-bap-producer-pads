// Radio is intentionally data-driven. Add owned tracks to /radio/catalog.json
// and set the stream URL when the station host is ready.
(function () {
  const card = document.querySelector('[data-radio-player]');
  if (!card) return;
  const play = card.querySelector('[data-radio-play]');
  const audio = card.querySelector('[data-radio-audio]');
  const status = card.querySelector('[data-radio-status]');
  const title = card.querySelector('[data-radio-title]');
  const detail = card.querySelector('[data-radio-detail]');

  // A fetch that gives up, so a request that never answers does not leave the
  // page saying it is still loading. Each call gets its own timer; nothing
  // here shares a deadline with anything else.
  const fetchSoon = (url, options, ms) => {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), ms || 8000);
    return fetch(url, Object.assign({ signal: stop.signal }, options || {}))
      .finally(() => clearTimeout(timer));
  };

  fetchSoon('public/radio/catalog.json')
    .then((response) => {
      if (!response.ok) throw new Error(response.status); // an error page is not a catalogue
      return response.json();
    })
    .then((catalog) => {
      const tracks = Array.isArray(catalog.tracks) ? catalog.tracks : [];
      const first = tracks[0];
      if (first) {
        title.textContent = first.title || catalog.station || 'EdensFrequency Radio';
        detail.textContent = [
          first.artist, first.bpm ? first.bpm + ' BPM' : '', first.key
        ].filter(Boolean).join(' · ');
      }
      if (!catalog.streamUrl) {
        status.textContent = 'Awaiting stream';
        return;
      }
      const stream = new URL(catalog.streamUrl, document.baseURI);
      if (stream.protocol !== 'https:' && stream.protocol !== 'http:') throw new Error('Unsupported stream protocol');
      audio.src = stream.href;
      const stopped = () => { play.textContent = 'Listen live'; };
      audio.addEventListener('playing', () => {
        play.textContent = 'Pause stream';
        status.textContent = 'Live';
      });
      audio.addEventListener('pause', stopped);
      audio.addEventListener('ended', stopped);
      const unavailable = () => {
        stopped();
        status.textContent = 'Stream unavailable. Try again.';
      };
      audio.addEventListener('error', unavailable);
      play.disabled = false;
      status.textContent = 'Stream ready';
      play.addEventListener('click', () => {
        if (audio.paused) {
          if (audio.error) audio.load();
          audio.play().catch((error) => { if (error.name !== 'AbortError') unavailable(); });
        } else {
          audio.pause();
        }
      });
    })
    .catch(() => { status.textContent = 'Station unavailable'; });
})();
