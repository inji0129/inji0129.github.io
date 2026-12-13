(() => {
  const preview = document.querySelector('.rf-switch');
  const screens = document.querySelectorAll('.rf-case .screenstrip img');
  preview.hidden = false;
  for (const button of preview.children) {
    button.addEventListener('click', () => {
      for (const option of preview.children) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const image of screens) image.src = image.dataset[button.lang];
    });
  }

  const comparison = document.querySelector('.rf-compare');
  const replay = comparison.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotion() { replay.hidden = motion.matches; }
  syncMotion();
  motion.addEventListener('change', syncMotion);
  replay.addEventListener('click', () => {
    comparison.classList.remove('rf-play');
    void comparison.offsetWidth;
    comparison.classList.add('rf-play');
  });

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('rf-play');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.25});
  observer.observe(comparison);
  observer.observe(document.querySelector('.rf-funnel'));
})();
