// Zero-lag preloaded Web Audio engine for /assets/page-flip-01a.mp3

let audioCtx: AudioContext | null = null;
let pageFlipBuffer: AudioBuffer | null = null;
let loadingPromise: Promise<void> | null = null;
let lastPlayTime = 0;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Preload and decode /assets/page-flip-01a.mp3 so playback has 0ms lag.
 */
export function preloadPageFlipSound(): void {
  if (typeof window === 'undefined' || pageFlipBuffer || loadingPromise) return;
  const ctx = getContext();
  if (!ctx) return;

  loadingPromise = fetch('/assets/page-flip-01a.mp3')
    .then((res) => {
      if (!res.ok) throw new Error('Audio fetch failed');
      return res.arrayBuffer();
    })
    .then((buf) => ctx.decodeAudioData(buf))
    .then((decoded) => {
      pageFlipBuffer = decoded;
    })
    .catch(() => {
      loadingPromise = null;
    });
}

// Preload immediately and unlock AudioContext on first user gesture (capture phase so stopPropagation never blocks it)
if (typeof window !== 'undefined') {
  preloadPageFlipSound();
  const unlock = () => {
    const ctx = getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    preloadPageFlipSound();
  };
  window.addEventListener('pointerdown', unlock, { once: true, passive: true, capture: true });
  window.addEventListener('mousedown', unlock, { once: true, passive: true, capture: true });
  window.addEventListener('touchstart', unlock, { once: true, passive: true, capture: true });
  window.addEventListener('keydown', unlock, { once: true, passive: true, capture: true });
  window.addEventListener('wheel', unlock, { once: true, passive: true, capture: true });
}

function startBufferPlayback(ctx: AudioContext): void {
  if (!pageFlipBuffer) return;
  const source = ctx.createBufferSource();
  source.buffer = pageFlipBuffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.65, ctx.currentTime);
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start(0);
}

export function playPaperRustle(enabled: boolean): void {
  if (!enabled) return;
  const now = performance.now();
  // Prevent overlapping spam during rapid scroll ticks
  if (now - lastPlayTime < 220) return;
  lastPlayTime = now;

  const ctx = getContext();
  if (!ctx) return;

  if (pageFlipBuffer) {
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => startBufferPlayback(ctx))
        .catch(() => {});
    } else {
      startBufferPlayback(ctx);
    }
    return;
  }

  // Kick off decode if not ready yet and play once decoded
  preloadPageFlipSound();
  if (loadingPromise) {
    loadingPromise
      .then(() => {
        if (pageFlipBuffer) {
          if (ctx.state === 'suspended') {
            ctx
              .resume()
              .then(() => startBufferPlayback(ctx))
              .catch(() => {});
          } else {
            startBufferPlayback(ctx);
          }
        }
      })
      .catch(() => {});
  }
}

export function playStampThud(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.12);

  gain.gain.setValueAtTime(0.35, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.14);
}
