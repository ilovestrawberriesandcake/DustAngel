// Simple image carousel: buttons, dots, and swipe/scroll all control the same row of slides.
const carousel = document.querySelector('.carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsBox = carousel.querySelector('.carousel-dots');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Which slide is showing? (scroll position divided by slide width)
  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);

  // Scroll to slide i, wrapping around at either end
  function goTo(i) {
    const n = slides.length;
    const target = (i + n) % n;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
    });
  }

  // Build one dot per slide
  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to image ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsBox.append(dot);
    return dot;
  });

  // Highlight the dot for the slide currently in view
  function updateDots() {
    const active = currentIndex();
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === active ? 'true' : 'false'));
  }

  prevBtn.addEventListener('click', () => goTo(currentIndex() - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex() + 1));
  track.addEventListener('scroll', updateDots, { passive: true });
  updateDots();
}
