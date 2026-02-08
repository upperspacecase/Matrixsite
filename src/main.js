/**
 * Main entry — scene router and orchestrator
 */
import gsap from 'gsap';
import { initScene1, exitScene1 } from './scenes/scene1.js';
import { playScene2 } from './scenes/scene2.js';
import { initScene3, enterScene3 } from './scenes/scene3.js';
import { initAudio, fadeIn, fadeOut, crossfade } from './effects/audio.js';

let audioStarted = false;

function startAudioOnInteraction() {
  if (audioStarted) return;
  audioStarted = true;
  initAudio();
  fadeIn('ambientHum', 3000);
}

function handlePillChoice(color) {
  // Start audio on first interaction (mobile autoplay policy)
  startAudioOnInteraction();

  if (color === 'blue') {
    transitionToBlue();
  } else {
    transitionToRed();
  }
}

function transitionToBlue() {
  // Master timeline for the entire blue pill journey
  const master = gsap.timeline();

  // 1. Exit Scene 1 (focus on blue pill)
  master.add(exitScene1('blue'));

  // 2. Crossfade audio: ambient hum → heartbeat
  master.call(() => {
    crossfade('ambientHum', 'heartbeat', 2500);
  }, [], '-=0.5');

  // 3. Play Scene 2 transition, then enter Scene 3
  master.call(() => {
    playScene2(() => {
      // 4. Audio: heartbeat → piano
      crossfade('heartbeat', 'piano', 3000);

      // 5. Populate and enter Scene 3
      initScene3();
      enterScene3();
    });
  });
}

function transitionToRed() {
  const master = gsap.timeline();

  master.add(exitScene1('red'));

  master.call(() => {
    fadeOut('ambientHum', 2000);
  }, [], '-=0.5');

  master.call(() => {
    const scene = document.getElementById('scene-red');
    scene.classList.add('scene--active');
    gsap.fromTo(scene,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: 'power2.out' }
    );
    gsap.fromTo('.scene-red__text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, delay: 0.5, ease: 'power2.out' }
    );
  });
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  initScene1(handlePillChoice);
});
