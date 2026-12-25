/**
 * Lightweight Web Audio API cozy sound synthesizer.
 * Zero external MP3s — works 100% offline.
 *
 * Mobile browser fix (iOS Safari / Chrome Android):
 * - Unlocks AudioContext on the very first user gesture (`pointerdown` / `touchstart` / `keydown`)
 *   by resuming it AND playing a silent 1-sample buffer.
 * - Uses gentle but audible gain levels tuned for small phone speakers.
 */

let audioCtx: AudioContext | null = null;
let unlocked = false;

function ensureAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

/** Unlocks AudioContext synchronously inside a user gesture (required by mobile Safari/Chrome). */
export function unlockAudio(): void {
  const ctx = ensureAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  if (!unlocked) {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      unlocked = true;
    } catch {
      // Ignore if browser rejects early unlock
    }
  }
}

// Automatically attach one-time unlock listeners on the first touch/click/key
if (typeof window !== 'undefined') {
  const onFirstGesture = () => {
    unlockAudio();
    if (audioCtx && audioCtx.state === 'running') {
      window.removeEventListener('touchstart', onFirstGesture, true);
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    }
  };
  window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
}

function getReadyContext(): AudioContext | null {
  const ctx = ensureAudioContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

/** Soft wooden tick / bubble pop for unit selection or slider steps. */
export function playTick(): void {
  const ctx = getReadyContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(560, now);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.05);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.065);
}

/** Gentle filtered whoosh for swapping units (⇄). */
export function playSwap(): void {
  const ctx = getReadyContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(270, now);
  osc.frequency.exponentialRampToValueAtTime(540, now + 0.12);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.16);
}

/** Warm rising chime for a close guess (≤ 15% error). */
export function playWarmChime(): void {
  const ctx = getReadyContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25]; // C5 -> E5
  notes.forEach((freq, i) => {
    const start = now + i * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.38);
  });
}

/** Bright gentle triad chime for a spot-on guess (≤ 5% error). */
export function playSpotOnChime(): void {
  const ctx = getReadyContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 -> E5 -> G5 -> C6
  notes.forEach((freq, i) => {
    const start = now + i * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.16, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.48);
  });
}
