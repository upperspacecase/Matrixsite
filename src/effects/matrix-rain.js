/**
 * Matrix digital rain on a <canvas> element.
 * Lightweight, mobile-optimized, auto-resizes.
 */

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';
const FONT_SIZE = 14;
const DROP_SPEED = 0.6;

let canvas, ctx;
let columns = 0;
let drops = [];
let animId = null;
let running = false;

export function initMatrixRain(canvasEl) {
  canvas = canvasEl;
  ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', resize);
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.offsetWidth * dpr;
  canvas.height = canvas.offsetHeight * dpr;
  ctx.scale(dpr, dpr);

  columns = Math.floor(canvas.offsetWidth / FONT_SIZE);
  drops = Array.from({ length: columns }, () => Math.random() * -50);
}

function draw() {
  // Semi-transparent black to create fade trail
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

  ctx.font = `${FONT_SIZE}px monospace`;

  for (let i = 0; i < columns; i++) {
    const char = CHARS[Math.floor(Math.random() * CHARS.length)];
    const x = i * FONT_SIZE;
    const y = drops[i] * FONT_SIZE;

    // Head character is brighter
    if (Math.random() > 0.3) {
      ctx.fillStyle = `rgba(0, 255, 70, ${0.8 + Math.random() * 0.2})`;
    } else {
      // Occasional blue tint to match the blue pill theme
      ctx.fillStyle = `rgba(68, 138, 255, ${0.5 + Math.random() * 0.3})`;
    }

    ctx.fillText(char, x, y);

    // Reset drop when it falls off screen
    if (y > canvas.offsetHeight && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i] += DROP_SPEED + Math.random() * 0.3;
  }

  if (running) {
    animId = requestAnimationFrame(draw);
  }
}

export function startRain() {
  if (running) return;
  running = true;
  // Clear canvas fully before starting
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
  draw();
}

export function stopRain() {
  running = false;
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
}

export function destroyRain() {
  stopRain();
  window.removeEventListener('resize', resize);
}
