/**
 * Scene 1: Intro video + home choices
 */
import gsap from 'gsap';

let onPillChoice = null;
let scene1IntroDone = false;
let scene1MediaCleanUp = () => {};

export function initScene1(callback) {
  onPillChoice = callback;
  scene1IntroDone = false;

  const redButton = document.querySelector('.scene1__choice-zone--left');
  const blueButton = document.querySelector('.scene1__choice-zone--right');
  redButton?.addEventListener('click', () => handleChoice('red'));
  blueButton?.addEventListener('click', () => handleChoice('blue'));

  // Entrance animation
  enterScene1();
  initScene1MediaFlow();
}

function enterScene1() {
  const tl = gsap.timeline();

  tl.set('#scene1', { opacity: 0 })
    .set(['.scene1__choice-zones', '.scene1__tap-hint'], {
      autoAlpha: 0,
      pointerEvents: 'none',
    })
    .set('.scene1__hero-video', { autoAlpha: 1 })
    .set('.scene1__hero-img', { autoAlpha: 0 })
    .to('#scene1', { opacity: 1, duration: 2, ease: 'power2.out' })
    .from('.scene1__hero-media', {
      scale: 1.08,
      duration: 3,
      ease: 'power2.out',
    }, '-=2');
}

function initScene1MediaFlow() {
  const video = document.querySelector('.scene1__hero-video');
  const image = document.querySelector('.scene1__hero-img');

  if (!video) {
    revealChoicePanel();
    return;
  }

  const completeIntro = () => {
    if (scene1IntroDone) return;
    scene1IntroDone = true;
    scene1MediaCleanUp();
    transitionToImage(video, image);
  };

  const skipToImage = () => {
    if (scene1IntroDone) return;
    scene1IntroDone = true;
    scene1MediaCleanUp();
    gsap.set('.scene1__hero-video', { autoAlpha: 0 });
    gsap.set('.scene1__hero-img', { autoAlpha: 1 });
    revealChoicePanel();
  };

  const onEnded = () => completeIntro();
  const onError = () => skipToImage();

  let fallbackTimeout = null;
  const onLoadedMetadata = () => {
    const durationMs = Number.isFinite(video.duration) ? video.duration * 1000 : 5500;
    fallbackTimeout = window.setTimeout(() => {
      completeIntro();
    }, durationMs + 400);
  };

  // Ensure replay starts from the first frame when returning from another scene.
  video.currentTime = 0;
  video.addEventListener('ended', onEnded, { once: true });
  video.addEventListener('error', onError, { once: true });
  video.addEventListener('loadedmetadata', onLoadedMetadata, { once: true });

  scene1MediaCleanUp = () => {
    video.removeEventListener('ended', onEnded);
    video.removeEventListener('error', onError);
    video.removeEventListener('loadedmetadata', onLoadedMetadata);
    if (fallbackTimeout) {
      window.clearTimeout(fallbackTimeout);
      fallbackTimeout = null;
    }
  };

  const playAttempt = video.play();
  if (playAttempt && typeof playAttempt.catch === 'function') {
    playAttempt.catch(() => {
      skipToImage();
    });
  }
}

function transitionToImage(video, image) {
  const revealImage = () => {
    if (video) {
      video.pause();
    }

    gsap.timeline()
      .set('.scene1__hero-img', { autoAlpha: 1 }, 0)
      .to('.scene1__hero-video', {
        autoAlpha: 0,
        duration: 0.25,
        ease: 'power1.out',
      }, 0)
      .call(() => {
        revealChoicePanel();
      });
  };

  if (image && !image.complete) {
    image.addEventListener('load', revealImage, { once: true });
    image.addEventListener('error', () => {
      revealChoicePanel();
    }, { once: true });
    return;
  }

  revealImage();
}

function revealChoicePanel() {
  const tl = gsap.timeline();

  tl.set('.scene1__choice-zones', {
    pointerEvents: 'auto',
  })
    .fromTo('.scene1__choice-zones',
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
      },
    )
    .fromTo('.scene1__tap-hint',
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.35,
        ease: 'power2.out',
      },
      '-=0.25',
    );
}

function handleChoice(color) {
  if (!onPillChoice) return;

  // Disable zones immediately so multiple taps don't queue transitions.
  gsap.set('.scene1__choice-zones', { pointerEvents: 'none' });

  onPillChoice(color);
}

export function enterScene1FromComing() {
  const scene = document.getElementById('scene1');
  if (!scene) return;

  scene.classList.add('scene--active');
  gsap.set('.scene1__hero-media', { scale: 1, filter: 'none' });
  gsap.set('.scene1__hero-video', { autoAlpha: 0 });
  gsap.set('.scene1__hero-img', { autoAlpha: 1 });
  gsap.set('.scene1__choice-zones', { autoAlpha: 1, y: 0, pointerEvents: 'auto' });
  gsap.set('.scene1__tap-hint', { autoAlpha: 1, y: 0 });
  gsap.fromTo('#scene1', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
}

/**
 * Returns a GSAP timeline that animates Scene 1 out.
 */
export function exitScene1(color) {
  const tl = gsap.timeline();

  tl.to(['.scene1__choice-zones', '.scene1__tap-hint'], {
    opacity: 0,
    y: 16,
    duration: 0.25,
    ease: 'power2.in',
  })
    .to('.scene1__hero-media', {
      scale: 1.05,
      filter: 'brightness(0.55)',
      duration: 0.5,
      ease: 'power2.in',
    }, '-=0.1')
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
