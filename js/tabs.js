function initTabs(root) {
  if (!root) return;

  const buttons = root.querySelectorAll('.tabs__btn');
  const panels = root.querySelectorAll('.tabs__panel');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === target);
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs(document.querySelector('.faq-tabs'));
});
