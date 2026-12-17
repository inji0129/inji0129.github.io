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
