(() => {
  'use strict';
  const title = document.getElementById('exhibition-title');
  window.EXHIBITION.titleLines.forEach(line => {
    const span = document.createElement('span');
    span.textContent = line;
    title.append(span);
  });
  const image = document.getElementById('exhibition-poster');
  const placeholder = document.getElementById('poster-placeholder');
  const path = window.EXHIBITION.tracks[0].image;
  if (!path || !path.startsWith('assets/')) return;
  const base = new URL('assets/', document.currentScript.src);
  const url = new URL(path.slice(7), base);
  if (!url.href.startsWith(base.href) || url.search || url.hash) return;
  image.onload = () => { image.hidden = false; placeholder.hidden = true; };
  image.onerror = () => { image.hidden = true; placeholder.hidden = false; };
  image.src = url.href;
})();
