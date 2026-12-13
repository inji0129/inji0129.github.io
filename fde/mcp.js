// These examples run locally. No requests go to SMAXH or an MCP server.
(() => {
  const choices = document.querySelector('.match-decision .choices');
  const status = document.querySelector('.match-decision [role="status"]');
  const demo = document.querySelector('.access-demo');
  const staff = demo.querySelector('.staff-switch');

  choices.hidden = staff.hidden = false;
  choices.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const key = button.dataset.result;
    status.textContent = status.dataset[key];
    const reviewing = key === 'question';
    for (const b of choices.children) {
      b.hidden = b.dataset.result === 'question' ? reviewing : !reviewing;
    }
    choices.querySelector('button:not([hidden])').focus({preventScroll:true});
  });

  staff.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.dataset.mode === demo.dataset.access) return;
    const mode = button.dataset.mode;
    for (const b of staff.children) b.setAttribute('aria-pressed', String(b === button));
    demo.dataset.access = mode;
    for (const label of demo.querySelectorAll('strong')) label.textContent = label.dataset[mode];
  });
})();
