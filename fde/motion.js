(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add(entry.target.matches('.eng') ? 'on' : 'playing');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.18});
  document.querySelectorAll('.journey, .viz, .eng[data-play]').forEach(panel => {
    if (panel.matches('.eng')) panel.classList.add('ready');
    observer.observe(panel);
    const button = panel.querySelector('button');
    if (!button) return;
    button.hidden = false;
    button.onclick = () => {
      if (reduced.matches) return;
      panel.classList.remove('playing');
      void panel.offsetWidth;
      panel.classList.add('playing');
    };
  });
})();

(() => {
  const section = document.querySelector('#skills');
  if (!section) return;
  const filters = section.querySelector('.filters');
  const buttons = filters.querySelectorAll('button');
  filters.hidden = false;
  buttons.forEach((button, selected) => {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      section.querySelectorAll('p').forEach((p, i) => p.hidden = selected !== i + 1);
      section.querySelectorAll('dl > div').forEach(row => {
        row.querySelectorAll('span').forEach(tag => {
          tag.hidden = selected !== 0 && !tag.dataset.projects.split(' ').includes(String(selected));
        });
        row.hidden = !row.querySelector('span:not([hidden])');
      });
    });
  });
})();
