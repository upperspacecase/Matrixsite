/**
 * Main entry — intro/home flow and coming soon pages
 */
import gsap from 'gsap';
import { initScene1, exitScene1, enterScene1FromComing } from './scenes/scene1.js';

let isTransitioning = false;

function openComingSoon(color) {
  if (isTransitioning) return;

  const targetId = color === 'red' ? 'scene-coming-red' : 'scene-coming-blue';
  const scene = document.getElementById(targetId);
  const card = scene?.querySelector('.coming__card');
  if (!scene || !card) return;

  isTransitioning = true;

  const tl = gsap.timeline({
    onComplete: () => {
      isTransitioning = false;
    },
  });

  tl.add(exitScene1(color))
    .call(() => {
      scene.classList.add('scene--active');
    })
    .fromTo(scene,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: 'power2.out' },
    )
    .fromTo(card,
      { y: 24, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: 'power2.out',
      },
      '-=0.2',
    );
}

function backToHome(fromScene) {
  if (isTransitioning || !fromScene) return;
  const card = fromScene.querySelector('.coming__card');
  if (!card) return;

  isTransitioning = true;

  const tl = gsap.timeline({
    onComplete: () => {
      isTransitioning = false;
    },
  });

  tl.to(card, {
    y: 18,
    opacity: 0,
    scale: 0.98,
    duration: 0.25,
    ease: 'power2.in',
  })
    .to(fromScene, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
    }, '-=0.1')
    .call(() => {
      fromScene.classList.remove('scene--active');
      enterScene1FromComing();
    });
}

function bindComingSoonButtons() {
  document.querySelectorAll('.coming__back-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const scene = button.closest('.scene');
      backToHome(scene);
    });
  });
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  initScene1(openComingSoon);
  bindComingSoonButtons();
});
