function initSlider(root) {
  if (!root) return;

  const track = root.querySelector('.slider__track');
  const slides = root.querySelectorAll('.slider__slide');
  const dotsContainer = root.querySelector('.slider__dots');
  const prevBtn = root.querySelector('[data-slider-prev]');
  const nextBtn = root.querySelector('[data-slider-next]');

  if (!track || !slides.length) return;

  let index = 0;
  let autoplayTimer;

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    root.querySelectorAll('.slider__dot').forEach((dot, j) => {
      dot.classList.toggle('is-active', j === index);
      dot.setAttribute('aria-selected', j === index ? 'true' : 'false');
    });
  }

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider__dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer?.appendChild(dot);
  });

  prevBtn?.addEventListener('click', () => goTo(index - 1));
  nextBtn?.addEventListener('click', () => goTo(index + 1));

  function startAutoplay() {
    autoplayTimer = setInterval(() => goTo(index + 1), 6000);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  root.addEventListener('mouseenter', stopAutoplay);
  root.addEventListener('mouseleave', startAutoplay);

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? index + 1 : index - 1);
  }, { passive: true });

  startAutoplay();
}

document.addEventListener('DOMContentLoaded', () => {
  initSlider(document.querySelector('.reviews-slider'));
});
