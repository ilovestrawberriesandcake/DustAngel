// Scroll fade for the top image.
// This script's only job: work out how far down the page you are, as a number from 0 to 1,
// and hand it to the CSS as a variable called --hero-fade.
//   0 = you're at the very top (image fully visible)
//   1 = you've scrolled far enough that the image should be gone
// The CSS (style.css) decides what that number does to the image and text.

const hero = document.querySelector('.header');

if (hero) {
  // The fade finishes after scrolling this fraction of the image's height.
  // 0.8 = fully faded after 80% of a screen. Smaller = faster fade, bigger = slower.
  const FADE_DISTANCE = 1.0;

  let waiting = false;

  function updateFade() {
    const distance = hero.offsetHeight * FADE_DISTANCE;      // how many pixels the fade lasts
    const progress = window.scrollY / distance;              // pixels scrolled / pixels available
    const clamped = Math.min(Math.max(progress, 0), 1);      // keep it between 0 and 1
    hero.style.setProperty('--hero-fade', clamped.toFixed(3));
    waiting = false;
  }

  // Scroll events fire dozens of times a second. requestAnimationFrame says
  // "do this once, right before the next screen repaint", so we never do extra work.
  window.addEventListener(
    'scroll',
    () => {
      if (!waiting) {
        waiting = true;
        requestAnimationFrame(updateFade);
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', updateFade);  // the image height changes with the window
  updateFade();                                   // set the right value on page load too
}
