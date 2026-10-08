/**
 * Lightweight cinematic SFX engine using the Web Audio API.
 * No external assets — all sounds synthesized on-the-fly.
 * Respects a global "muted" state persisted in localStorage.
 */

const MUTE_KEY = "sfx-muted-v1";

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let unlocked = false;
const listeners = new Set<(muted: boolean) => void>();

let mutedCache: boolean | null = null;
export const isMuted = (): boolean => {
  if (typeof window === "undefined") return false;
  if (mutedCache === null) mutedCache = localStorage.getItem(MUTE_KEY) === "1";
  return mutedCache;
};

export const setMuted = (muted: boolean) => {
  if (typeof window === "undefined") return;
  mutedCache = muted;
  localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  if (masterGain && ctx) {
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(muted ? 0 : 0.5, ctx.currentTime + 0.15);
  }
  listeners.forEach((l) => l(muted));
};

export const subscribeMute = (cb: (muted: boolean) => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const ensureCtx = (): { ctx: AudioContext; gain: GainNode } | null => {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC({ latencyHint: "interactive" });
      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted() ? 0 : 0.5;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return { ctx, gain: masterGain! };
  } catch {
    return null;
  }
};

/** Call once on first user interaction to unlock audio on iOS/Safari.
 *  Also attaches global listeners so the first real user gesture resumes the context. */
export const unlockAudio = () => {
  if (unlocked || typeof window === "undefined") return;
  const out = ensureCtx();
  if (!out) return;
  // Force resume on first gesture
  out.ctx.resume().catch(() => {});
  unlocked = true;
};

// Auto-attach gesture listeners so audio reliably unlocks even if unlockAudio()
// is called before the user has interacted with the page.
if (typeof window !== "undefined") {
  const resumeOnGesture = () => {
    const out = ensureCtx();
    if (out && out.ctx.state === "suspended") {
      out.ctx.resume().catch(() => {});
    }
    unlocked = true;
  };
  ["pointerdown", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, resumeOnGesture, { once: false, passive: true });
  });
}

const noiseCache = new Map<number, AudioBuffer>();
const getNoise = (c: AudioContext, duration: number) => {
  const key = Math.round(duration * 100);
  let b = noiseCache.get(key);
  if (!b) {
    const size = Math.floor(c.sampleRate * duration);
    b = c.createBuffer(1, size, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < size; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    noiseCache.set(key, b);
  }
  return b;
};

/** Soft cinematic whoosh — used for intro reveals */
export const playWhoosh = (duration = 1.2) => {
  if (isMuted()) return;
  const out = ensureCtx();
  if (!out) return;
  const { ctx, gain } = out;
  const now = ctx.currentTime;

  // Filtered noise
  const buffer = getNoise(ctx, duration);

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(200, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.6);
  filter.frequency.exponentialRampToValueAtTime(400, now + duration);
  filter.Q.value = 1.2;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(0.4, now + duration * 0.3);
  env.gain.linearRampToValueAtTime(0, now + duration);

  noise.connect(filter).connect(env).connect(gain);
  noise.start(now);
  noise.stop(now + duration);
};

/** Subtle UI click — short, soft */
export const playClick = () => {
  if (isMuted()) return;
  const out = ensureCtx();
  if (!out) return;
  const { ctx, gain } = out;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(0.18, now + 0.005);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  osc.connect(env).connect(gain);
  osc.start(now);
  osc.stop(now + 0.15);
};

/** Cinematic deep boom — used for big reveals */
export const playBoom = () => {
  if (isMuted()) return;
  const out = ensureCtx();
  if (!out) return;
  const { ctx, gain } = out;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(120, now);
  osc.frequency.exponentialRampToValueAtTime(38, now + 1.1);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(0.5, now + 0.04);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

  osc.connect(env).connect(gain);
  osc.start(now);
  osc.stop(now + 1.5);
};

/** Soft typewriter blip for chat/typing */
export const playBlip = () => {
  if (isMuted()) return;
  const out = ensureCtx();
  if (!out) return;
  const { ctx, gain } = out;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = 1400 + Math.random() * 400;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(0.04, now + 0.003);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

  osc.connect(env).connect(gain);
  osc.start(now);
  osc.stop(now + 0.06);
};

/** Continuous low ambient hum — returns a stop fn.
 *  Note: we always create the nodes; the master gain handles muting so unmuting mid-play works. */
export const playAmbient = (): (() => void) => {
  const out = ensureCtx();
  if (!out) return () => {};
  const { ctx, gain } = out;
  const now = ctx.currentTime;

  const osc1 = ctx.createOscillator();
  osc1.type = "sine";
  osc1.frequency.value = 55;

  const osc2 = ctx.createOscillator();
  osc2.type = "sine";
  osc2.frequency.value = 82.5;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(0.08, now + 1.5);

  osc1.connect(env);
  osc2.connect(env);
  env.connect(gain);
  osc1.start(now);
  osc2.start(now);

  return () => {
    const t = ctx.currentTime;
    env.gain.cancelScheduledValues(t);
    env.gain.setValueAtTime(env.gain.value, t);
    env.gain.linearRampToValueAtTime(0, t + 0.6);
    osc1.stop(t + 0.7);
    osc2.stop(t + 0.7);
  };
};
