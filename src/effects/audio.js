/**
 * Audio manager using Howler.js
 * Handles ambient sounds, crossfading between scenes,
 * and mobile autoplay restrictions gracefully.
 */
import { Howl, Howler } from 'howler';

const sounds = {};
let initialized = false;
let muted = false;

// Audio won't exist on first load (placeholder paths).
// The system degrades gracefully — no audio files = no errors.
const AUDIO_MAP = {
  ambientHum: { src: '/audio/ambient-hum.mp3', loop: true, volume: 0.3 },
  heartbeat: { src: '/audio/heartbeat.mp3', loop: true, volume: 0.5 },
  piano: { src: '/audio/piano.mp3', loop: true, volume: 0.25 },
};

export function initAudio() {
  if (initialized) return;

  Object.entries(AUDIO_MAP).forEach(([key, config]) => {
    sounds[key] = new Howl({
      src: [config.src],
      loop: config.loop,
      volume: 0,
      preload: true,
      html5: true, // Better for mobile
      onloaderror: () => {
        // Graceful degradation — audio files may not exist yet
        console.info(`Audio "${key}" not found — skipping.`);
      },
    });
    sounds[key]._targetVolume = config.volume;
  });

  initialized = true;
}

/**
 * Fade in a sound over `duration` ms
 */
export function fadeIn(key, duration = 2000) {
  const sound = sounds[key];
  if (!sound || muted) return;

  if (!sound.playing()) {
    sound.play();
  }
  sound.fade(sound.volume(), sound._targetVolume, duration);
}

/**
 * Fade out a sound over `duration` ms, then stop it
 */
export function fadeOut(key, duration = 1500) {
  const sound = sounds[key];
  if (!sound) return;

  sound.fade(sound.volume(), 0, duration);
  setTimeout(() => {
    sound.stop();
  }, duration + 50);
}

/**
 * Crossfade from one sound to another
 */
export function crossfade(fromKey, toKey, duration = 2000) {
  fadeOut(fromKey, duration);
  fadeIn(toKey, duration);
}

/**
 * Stop all sounds
 */
export function stopAll() {
  Object.values(sounds).forEach((sound) => {
    sound.stop();
  });
}

/**
 * Toggle global mute
 */
export function toggleMute() {
  muted = !muted;
  Howler.mute(muted);
  return muted;
}
