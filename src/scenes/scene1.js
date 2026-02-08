/**
 * Scene 1: The Choice
 * Full-bleed photo with invisible click targets over the pills.
 */
import gsap from 'gsap';

let onPillChoice = null;

export function initScene1(callback) {
  onPillChoice = callback;

  const redHotspot = document.querySelector('.scene1__hotspot--red');
  const blueHotspot = document.querySelector('.scene1__hotspot--blue');

  redHotspot.addEventListener('click', () => handleChoice('red'));
  blueHotspot.addEventListener('click', () => handleChoice('blue'));

  // Entrance animation
  enterScene1();
}

function enterScene1() {
  const tl = gsap.timeline();

  tl.set('#scene1', { opacity: 0 })
    .to('#scene1', { opacity: 1, duration: 2, ease: 'power2.out' })
    .from('.scene1__hero-img', {
      scale: 1.08,
      duration: 3,
      ease: 'power2.out',
    }, '-=2')
    .from('.scene1__hotspot--red', {
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    }, '-=1.5')
    .from('.scene1__hotspot--blue', {
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    }, '-=0.8')
    .from('.scene1__label--red', {
      opacity: 0,
      y: 8,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.6')
    .from('.scene1__label--blue', {
      opacity: 0,
      y: 8,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.6')
    .from('.scene1__ambient-text', {
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
    }, '-=0.4');
}

function handleChoice(color) {
  if (!onPillChoice) return;

  // Disable both hotspots immediately
  document.querySelectorAll('.scene1__hotspot').forEach((btn) => {
    btn.style.pointerEvents = 'none';
  });

  onPillChoice(color);
}

/**
 * Returns a GSAP timeline that animates Scene 1 out.
 */
export function exitScene1(color) {
  const tl = gsap.timeline();

  // Fade labels and ambient text
  tl.to(['.scene1__label--red', '.scene1__label--blue', '.scene1__ambient-text'], {
    opacity: 0,
    duration: 0.4,
    ease: 'power2.in',
  })
    // Zoom into the photo slightly
    .to('.scene1__hero-img', {
      scale: 1.15,
      filter: 'blur(6px) brightness(0.4)',
      duration: 1.2,
      ease: 'power2.in',
    }, '-=0.2')
    // Fade scene out
    .to('#scene1', {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        document.getElementById('scene1').classList.remove('scene--active');
      },
    });

  return tl;
}
