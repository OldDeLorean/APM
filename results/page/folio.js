(() => {
  const theme = document.querySelector('#theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  function isDark() { return (document.documentElement.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark'; }
  function reflectTheme() { theme.setAttribute('aria-pressed', String(isDark())); }
  theme.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('apm-appearance', next); } catch {}
    reflectTheme();
  });
  reflectTheme();
  system.addEventListener('change', reflectTheme);

  const menu = document.querySelector('#film-menu');
  const screen = document.querySelector('#reel-screen');
  function node(tag, text, className) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text) result.textContent = text;
    return result;
  }
  const comparisons = [];
  window.APM_VIDEOS.forEach((clip, index) => {
    const number = `S${index + 1}`;
    const figure = node('figure', '', 'film');
    figure.id = clip.id;
    const video = node('video');
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.preload = comparisons.length ? 'none' : 'auto';
    video.src = clip.file;
    video.poster = clip.poster;
    video.width = clip.width;
    video.height = clip.height;
    video.setAttribute('aria-label', clip.title);
    const caption = node('figcaption');
    const text = node('div');
    text.append(node('p', clip.caption));
    if (clip.notes) {
      const notes = node('details');
      notes.append(node('summary', 'Selection and rendering details'), node('p', clip.notes));
      text.append(notes);
    }
    caption.append(node('span', `Video ${number}`, 'ref'), text);
    figure.append(video, caption);
    const button = node('button', '', 'film-choice');
    button.type = 'button';
    const [method, model] = clip.right.split(' (');
    const label = node('span', method);
    if (model) label.append(node('small', model.slice(0, -1)));
    button.append(node('span', number, 'film-no'), label);
    button.setAttribute('aria-controls', clip.id);
    button.setAttribute('aria-pressed', String(!comparisons.length));
    figure.hidden = !!comparisons.length;
    button.addEventListener('click', () => {
      comparisons.forEach(item => {
        const selected = item.button === button;
        item.button.setAttribute('aria-pressed', String(selected));
        item.figure.hidden = !selected;
        if (!selected) item.video.pause();
      });
      if (reelVisible) video.play().catch(() => {});
    });
    comparisons.push({button, figure, video});
    menu.append(button);
    screen.append(figure);
  });
  let reelVisible = false;
  function current() { return comparisons.find(item => !item.figure.hidden); }
  new IntersectionObserver(entries => {
    reelVisible = entries.some(entry => entry.isIntersecting);
    const item = current();
    if (!item) return;
    if (reelVisible) item.video.play().catch(() => {});
    else item.video.pause();
  }, {threshold: 0.35}).observe(screen);
  const gallery = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
  }, {threshold: 0.35});
  document.querySelectorAll('.home-gallery video').forEach(video => gallery.observe(video));
})();
