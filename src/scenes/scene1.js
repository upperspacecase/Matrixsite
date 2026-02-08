/**
 * Scene 1: The Choice
 * The hooded woman presents two pills.
 */
import gsap from 'gsap';

let onPillChoice = null;

export function initScene1(callback) {
  onPillChoice = callback;

  const redPill = document.querySelector('.scene1__pill--red');
  const bluePill = document.querySelector('.scene1__pill--blue');

  redPill.addEventListener('click', () => handleChoice('red'));
  bluePill.addEventListener('click', () => handleChoice('blue'));

  // Entrance animation
  enterScene1();
}

function enterScene1() {
  const tl = gsap.timeline();

  tl.set('#scene1', { opacity: 0 })
    .to('#scene1', { opacity: 1, duration: 1.5, ease: 'power2.out' })
    .from('.scene1__hood', {
      y: -30,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
    }, '-=0.8')
    .from('.scene1__cloak', {
      opacity: 0,
      scaleY: 0.8,
      duration: 1,
      ease: 'power2.out',
    }, '-=0.6')
    .from('.scene1__hand--left', {
      x: -40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.4')
    .from('.scene1__hand--right', {
      x: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.7')
    .from('.scene1__pill--red', {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(2)',
    }, '-=0.3')
    .from('.scene1__pill--blue', {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(2)',
    }, '-=0.4')
    .from('.scene1__ambient-text', {
      opacity: 0,
      y: 10,
      duration: 1,
      ease: 'power2.out',
    }, '-=0.2');
}

function handleChoice(color) {
  if (!onPillChoice) return;

  // Disable pills immediately to prevent double-tap
  document.querySelectorAll('.scene1__pill').forEach((pill) => {
    pill.style.pointerEvents = 'none';
  });

  onPillChoice(color);
}

/**
 * Returns a GSAP timeline that animates Scene 1 out,
 * focusing on the chosen pill.
 */
export function exitScene1(color) {
  const tl = gsap.timeline();
  const chosenPill = color === 'red'
    ? '.scene1__pill--red'
    : '.scene1__pill--blue';
  const otherPill = color === 'red'
    ? '.scene1__pill--blue'
    : '.scene1__pill--red';

  tl.to(otherPill, {
    opacity: 0,
    scale: 0.5,
    duration: 0.4,
    ease: 'power2.in',
  })
    .to('.scene1__ambient-text', {
      opacity: 0,
      duration: 0.3,
    }, '-=0.3')
    .to('.scene1__figure', {
      filter: 'blur(8px)',
      opacity: 0.3,
      duration: 0.8,
      ease: 'power2.in',
    }, '-=0.1')
    .to(chosenPill, {
      scale: 3,
      duration: 0.8,
      ease: 'power2.in',
    }, '-=0.8')
    .to('#scene1', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        document.getElementById('scene1').classList.remove('scene--active');
      },
    });

  return tl;
}
