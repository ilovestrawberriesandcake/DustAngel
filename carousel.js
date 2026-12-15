// Image carousel: arrows, dots, and swipe/scroll all control the same row of slides.
// The slide animation is drawn by this script so its speed and easing can be tuned below.

const SLIDE_MS = 700;        // how long a one-step slide takes (milliseconds). Bigger = slower.
const EXTRA_MS_PER_SLIDE = 150;  // extra time per additional slide jumped (dots / wrap-around)
const MAX_MS = 1400;         // never take longer than this

// Easing: starts slow, speeds up, then slows down to a gentle stop (easeInOutCubic)
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const carousel = document.querySelector('.carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsBox = carousel.querySelector('.carousel-dots');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let index = 0;          // the slide we're on (or sliding to)
  let animating = false;
  let frame = 0;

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

  function stopAnimation() {
    cancelAnimationFrame(frame);
    animating = false;
    track.classList.remove('is-animating');
  }

  // Slide to slide number i, wrapping around at either end
  function goTo(i) {
    const n = slides.length;
    const target = ((i % n) + n) % n;
    const distance = Math.abs(target - index);
    index = target;
    updateDots();

    const end = target * track.clientWidth;
    stopAnimation();

    if (reduceMotion.matches || distance === 0) {
      track.scrollLeft = end;
      return;
    }

    const start = track.scrollLeft;
    const duration = Math.min(MAX_MS, SLIDE_MS + EXTRA_MS_PER_SLIDE * (distance - 1));
    const t0 = performance.now();
    animating = true;
    track.classList.add('is-animating');   // pauses scroll-snap while we animate

    function step(now) {
      const t = Math.min((now - t0) / duration, 1);
      track.scrollLeft = start + (end - start) * ease(t);
      if (t < 1) {
        frame = requestAnimationFrame(step);
      } else {
        stopAnimation();
        track.scrollLeft = end;
      }
    }
    frame = requestAnimationFrame(step);
  }

  prevBtn.addEventListener('click', () => goTo(index - 1));
  nextBtn.addEventListener('click', () => goTo(index + 1));

  // If the visitor grabs the carousel mid-slide (touch, trackpad, wheel), let them take over
  ['pointerdown', 'wheel', 'touchstart'].forEach((type) =>
    track.addEventListener(type, stopAnimation, { passive: true })
  );

  // When the visitor swipes or scrolls by hand, keep the dots in sync
  track.addEventListener(
    'scroll',
    () => {
      if (animating) return;
      index = Math.round(track.scrollLeft / track.clientWidth);
      updateDots();
    },
    { passive: true }
  );

  // Keep the current slide lined up if the window is resized
  window.addEventListener('resize', () => {
    stopAnimation();
    track.scrollLeft = index * track.clientWidth;
  });

  updateDots();
}
