

const SLIDE_MS = 700;        
const EXTRA_MS_PER_SLIDE = 150;  
const MAX_MS = 1400;        


const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const carousel = document.querySelector('.carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsBox = carousel.querySelector('.carousel-dots');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let index = 0;          
  let animating = false;
  let frame = 0;

 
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

  
  ['pointerdown', 'wheel', 'touchstart'].forEach((type) =>
    track.addEventListener(type, stopAnimation, { passive: true })
  );

  
  track.addEventListener(
    'scroll',
    () => {
      if (animating) return;
      index = Math.round(track.scrollLeft / track.clientWidth);
      updateDots();
    },
    { passive: true }
  );

  
  window.addEventListener('resize', () => {
    stopAnimation();
    track.scrollLeft = index * track.clientWidth;
  });

  updateDots();
}