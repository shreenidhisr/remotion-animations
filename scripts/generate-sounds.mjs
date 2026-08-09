/**
 * Generates short WAV cue sounds for the HDFS animation.
 * Run: node scripts/generate-sounds.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../public/sounds");
fs.mkdirSync(outDir, { recursive: true });

function writeWav(filename, samples, sampleRate = 44100) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.floor(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(outDir, filename), buffer);
}

function envelope(t, dur, attack = 0.01, release = 0.08) {
  if (t < attack) return t / attack;
  if (t > dur - release) return Math.max(0, (dur - t) / release);
  return 1;
}

function tone({
  freq,
  duration,
  volume = 0.28,
  type = "sine",
  slideTo,
  sampleRate = 44100,
}) {
  const n = Math.floor(duration * sampleRate);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const f = slideTo
      ? freq + (slideTo - freq) * (t / duration)
      : freq;
    const phase = 2 * Math.PI * f * t;
    let wave =
      type === "triangle"
        ? (2 / Math.PI) * Math.asin(Math.sin(phase))
        : type === "square"
          ? Math.sign(Math.sin(phase)) * 0.5
          : Math.sin(phase);
    if (type === "soft") {
      wave = Math.sin(phase) * 0.7 + Math.sin(phase * 2) * 0.2;
    }
    samples[i] = wave * volume * envelope(t, duration);
  }
  return samples;
}

function whoosh({ duration = 0.35, volume = 0.22, sampleRate = 44100 }) {
  const n = Math.floor(duration * sampleRate);
  const samples = new Float32Array(n);
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const noise = Math.random() * 2 - 1;
    // simple low-pass
    prev = prev * 0.85 + noise * 0.15;
    const pitch = 900 - 700 * (t / duration);
    const tonePart = Math.sin(2 * Math.PI * pitch * t) * 0.35;
    samples[i] =
      (prev * 0.65 + tonePart) * volume * envelope(t, duration, 0.02, 0.12);
  }
  return samples;
}

function concat(...parts) {
  const total = parts.reduce((a, p) => a + p.length, 0);
  const out = new Float32Array(total);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

function silence(duration, sampleRate = 44100) {
  return new Float32Array(Math.floor(duration * sampleRate));
}

writeWav(
  "appear.wav",
  tone({ freq: 520, duration: 0.18, type: "soft", volume: 0.24 }),
);
writeWav(
  "whoosh.wav",
  whoosh({ duration: 0.32, volume: 0.2 }),
);
writeWav(
  "block.wav",
  tone({ freq: 380, duration: 0.14, type: "triangle", volume: 0.22 }),
);
writeWav(
  "replicate.wav",
  concat(
    tone({ freq: 440, duration: 0.1, volume: 0.2 }),
    silence(0.04),
    tone({ freq: 554, duration: 0.1, volume: 0.2 }),
    silence(0.04),
    tone({ freq: 659, duration: 0.14, volume: 0.22 }),
  ),
);
writeWav(
  "heartbeat.wav",
  tone({ freq: 220, duration: 0.08, type: "sine", volume: 0.18 }),
);
writeWav(
  "success.wav",
  concat(
    tone({ freq: 523, duration: 0.1, volume: 0.2 }),
    silence(0.03),
    tone({ freq: 784, duration: 0.22, volume: 0.24, type: "soft" }),
  ),
);
writeWav(
  "alert.wav",
  tone({
    freq: 340,
    slideTo: 180,
    duration: 0.28,
    type: "triangle",
    volume: 0.22,
  }),
);
writeWav(
  "click.wav",
  tone({ freq: 900, duration: 0.05, type: "sine", volume: 0.15 }),
);

console.log("Generated sounds in public/sounds/");
