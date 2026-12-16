// Local examples only. No requests are sent to the service.
for (const flow of document.querySelectorAll('.request-flow')) {
  const group = flow.querySelector('[role="group"]');
  const outcome = flow.querySelector('[role="status"]');
  group.hidden = false;
  group.addEventListener('click', event => {
    const selected = event.target.closest('button');
    if (!selected) return;
    for (const button of group.children) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    outcome.textContent = selected.dataset.outcome;
  });
}
