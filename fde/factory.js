// Local illustration only. No factory files, credentials or network requests.
(() => {
  // One mark per query, grouped by outcome. No individual query order is implied.
  const plot = document.querySelector('.dotplot');
  for (let i = 0; i < 109; i++) {
    plot.append(document.createElement('i'));
  }
  const map = document.querySelector('.ax-map');
  const trace = map.querySelector('.search-path');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  reduced.addEventListener('change', () => map.classList.remove('tracing'));
  trace.hidden = false;
  trace.addEventListener('click', () => {
    map.classList.remove('tracing');
    void map.offsetWidth;
    map.classList.add('tracing');
  });
  const nav = document.querySelector('.case-index');
  const links = [...nav.children];
  const sections = links.map(a => document.querySelector(a.hash));
  let current = -1;
  function highlight() {
    const top = nav.offsetHeight + 65;
    let index = sections.reduce((active, el, i) => el.getBoundingClientRect().top < top ? i : active, 0);
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) index = links.length - 1;
    if (current === index) return;
    current = index;
    links.forEach((a, i) => i === index ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  highlight();
})();
