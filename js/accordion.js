function initAccordion(root) {
  if (!root) return;

  const items = root.querySelectorAll('.accordion__item');

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    const content = item.querySelector('.accordion__content');
    const body = item.querySelector('.accordion__body');

    if (!trigger || !content || !body) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        const c = other.querySelector('.accordion__content');
        if (c) c.style.maxHeight = '0';
        other.querySelector('.accordion__trigger')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        content.style.maxHeight = body.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initAccordion(document.querySelector('.services-accordion'));
});
