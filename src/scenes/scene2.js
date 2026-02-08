/**
 * Scene 2: Blue Pill Transition
 * Camera zooms into the blue pill.
 * Matrix rain appears. Silhouettes materialize.
 * Transitions to Scene 3.
 */
import gsap from 'gsap';
import { initMatrixRain, startRain, stopRain } from '../effects/matrix-rain.js';

let rainInitialized = false;

export function playScene2(onComplete) {
  const scene = document.getElementById('scene2');
  scene.classList.add('scene--active');

  // Initialize matrix rain canvas once
  if (!rainInitialized) {
    initMatrixRain(document.getElementById('matrix-rain'));
    rainInitialized = true;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      stopRain();
      scene.classList.remove('scene--active');
      if (onComplete) onComplete();
    },
  });

  // Phase 1: Pill appears and zooms in
  tl.set('.scene2__pill-zoom', { opacity: 1, scale: 1 })
    .to('.scene2__pill-zoom', {
      scale: 25,
      duration: 2.5,
      ease: 'power3.in',
    })
    .to('.scene2__pill-zoom', {
      borderRadius: '0%',
      duration: 1,
      ease: 'power2.inOut',
    }, '-=1.5')

    // Phase 2: Blue flash fills screen
    .to('.scene2__flash', {
      opacity: 1,
      duration: 0.6,
      ease: 'power4.in',
    }, '-=0.8')
    .to('.scene2__flash', {
      opacity: 0,
      duration: 1.5,
      ease: 'power2.out',
    })

    // Phase 3: Matrix rain starts
    .call(() => {
      startRain();
    }, [], '-=1.5')
    .to('#matrix-rain', {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
    }, '-=1.5')

    // Phase 4: Silhouettes drift in
    .to('.scene2__silhouettes', {
      opacity: 1,
      duration: 0.5,
    }, '-=0.8')
    .to('.silhouette--building', {
      opacity: 0.5,
      y: -20,
      duration: 1.2,
      ease: 'power2.out',
    }, '-=0.5')
    .to('.silhouette--clock', {
      opacity: 0.4,
      rotation: 360,
      duration: 2,
      ease: 'none',
    }, '-=1')
    .to('.silhouette--train', {
      opacity: 0.4,
      x: -60,
      duration: 1.5,
      ease: 'power1.inOut',
    }, '-=1.5')

    // Phase 5: Heartbeat pulse
    .to('.scene2__flash', {
      opacity: 0.15,
      duration: 0.15,
      ease: 'power4.in',
    })
    .to('.scene2__flash', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
    })
    .to('.scene2__flash', {
      opacity: 0.1,
      duration: 0.12,
      ease: 'power4.in',
    }, '+=0.15')
    .to('.scene2__flash', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
    })

    // Phase 6: Fade everything out to transition to Scene 3
    .to('#scene2', {
      opacity: 0,
      duration: 1.5,
      ease: 'power2.inOut',
    }, '+=0.5');

  return tl;
}
