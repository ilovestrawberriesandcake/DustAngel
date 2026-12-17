// Simple image carousel: arrows, dots, and swipe/scroll all control the same row of slides.
// Changing slides is instant (no sliding animation).

const carousel = document.querySelector('.carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsBox = carousel.querySelector('.carousel-dots');

  let index = 0;   // the slide currently showing

  // Build one dot per slide
  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to image ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsBox.append(dot);
    return dot;
  });

  function updateDots() {
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
  }

  // Jump to slide number i, wrapping around at either end
  function goTo(i) {
    const n = slides.length;
    index = ((i % n) + n) % n;
    track.scrollLeft = index * track.clientWidth;
    updateDots();
  }

  prevBtn.addEventListener('click', () => goTo(index - 1));
  nextBtn.addEventListener('click', () => goTo(index + 1));

  // When the visitor swipes or scrolls by hand, keep the dots in sync
  track.addEventListener(
    'scroll',
    () => {
      index = Math.round(track.scrollLeft / track.clientWidth);
      updateDots();
    },
    { passive: true }
  );

  // Keep the current slide lined up if the window is resized
  window.addEventListener('resize', () => {
    track.scrollLeft = index * track.clientWidth;
  });

  updateDots();
}
