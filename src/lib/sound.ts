/**
 * Sounds made in the browser, so there is no audio file to download.
 * The animals: a buzzing tone is the voice; three filters shape it like a mouth opening and closing.
 */
import type { PointerEvent } from "react";

const SOUND_KEY = "cat-sound";
const VOLUME = 0.25;
const COOLDOWN = 800;

type Voice = {
  length: number; // seconds
  pitch: number[]; // Hz, spread evenly over the length
  mouth: [number[], number[], number[]]; // filter frequencies over the same time
  flutter: number; // depth of the rolling "rrr", 0 to 1
};

const voices = {
  /** "Mrrp?", a cat that was just woken up. */
  trill: {
    length: 0.3,
    pitch: [330, 380, 470, 640],
    mouth: [[500, 550, 650, 800], [1300, 1400, 1700, 2100], [2900, 2900, 3000, 3100]],
    flutter: 0.7,
  },
  /** "Meow". */
  meow: {
    length: 0.5,
    pitch: [520, 690, 720, 640, 480],
    mouth: [[400, 800, 1050, 850, 450], [2200, 2100, 1700, 1300, 900], [3200, 3200, 3000, 2900, 2800]],
    flutter: 0,
  },
  /** A short bark. */
  woof: {
    length: 0.17,
    pitch: [260, 430, 380, 210],
    mouth: [[450, 950, 800, 400], [1000, 1500, 1300, 900], [2600, 2600, 2500, 2400]],
    flutter: 0,
  },
} satisfies Record<string, Voice>;

export type VoiceName = keyof typeof voices;

/** Builds one sound and returns its source. Works on any audio context, also an offline one. */
export const scheduleVoice = (context: BaseAudioContext, name: VoiceName, start: number, tone = 1) => {
  const { length, pitch, mouth, flutter } = voices[name];
  const curve = (values: number[]) => new Float32Array(values);

  const source = context.createOscillator();
  source.type = "sawtooth";
  source.frequency.setValueCurveAtTime(curve(pitch.map((hz) => hz * tone)), start, length);

  const roll = context.createGain();
  roll.gain.value = 1 - flutter / 2;
  if (flutter) {
    const wave = context.createOscillator();
    const depth = context.createGain();
    wave.frequency.value = 28;
    depth.gain.value = flutter / 2;
    wave.connect(depth).connect(roll.gain);
    wave.start(start);
    wave.stop(start + length);
  }

  const volume = context.createGain();
  volume.gain.setValueCurveAtTime(curve([0, 0.8, 1, 0.9, 0.5, 0].map((level) => level * VOLUME)), start, length);

  mouth.forEach((values, i) => {
    const filter = context.createBiquadFilter();
    const level = context.createGain();
    filter.type = "bandpass";
    filter.Q.value = 5;
    filter.frequency.setValueCurveAtTime(curve(values), start, length);
    level.gain.value = [1, 0.6, 0.2][i];
    source.connect(filter).connect(level).connect(roll);
  });
  roll.connect(volume).connect(context.destination);

  source.start(start);
  source.stop(start + length);
  return source;
};

let context: AudioContext | undefined;
let lastPlayed = -Infinity;

// Browsers allow sound only after the visitor has clicked or typed on the page.
const unlock = () => {
  context ??= new AudioContext();
};
window.addEventListener("click", unlock, { once: true, capture: true });
window.addEventListener("keydown", unlock, { once: true, capture: true });

export const isSoundOn = () => localStorage.getItem(SOUND_KEY) !== "off";

export const setSoundOn = (on: boolean) => localStorage.setItem(SOUND_KEY, on ? "on" : "off");

let playing = 0;

/** Starts a sound if allowed, and lets the audio device sleep again once everything is quiet. */
const play = async (schedule: (audio: AudioContext, start: number) => AudioScheduledSourceNode) => {
  if (!context || !isSoundOn()) return;
  const audio = context;
  playing++;
  await audio.resume();
  schedule(audio, audio.currentTime + 0.02).onended = () => {
    playing--;
    if (!playing) void audio.suspend();
  };
};

export const playVoice = async (name: VoiceName) => {
  const now = performance.now();
  if (now - lastPlayed < COOLDOWN) return;
  lastPlayed = now;
  // A slightly different pitch each time, so it does not sound like a recording.
  await play((audio, start) => scheduleVoice(audio, name, start, 0.94 + Math.random() * 0.12));
};

/** A bite: a handful of very short cracks, the first one the loudest. */
export const scheduleCrunch = (context: BaseAudioContext, start: number) => {
  const length = 0.22;
  const buffer = context.createBuffer(1, Math.ceil(length * context.sampleRate), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let crack = 0; crack < 9; crack++) {
    const from = Math.floor((crack ? Math.random() * 0.17 : 0) * context.sampleRate);
    const level = crack ? 0.2 + Math.random() * 0.4 : 1;
    const fade = (0.003 + Math.random() * 0.006) * context.sampleRate;
    for (let i = from; i < samples.length; i++) {
      samples[i] += (Math.random() * 2 - 1) * level * Math.exp((from - i) / fade);
    }
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const volume = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1900;
  filter.Q.value = 0.6;
  volume.gain.value = VOLUME;
  source.connect(filter).connect(volume).connect(context.destination);
  source.start(start);
  return source;
};

export const playCrunch = () => play(scheduleCrunch);

/** A rocket leaving: soft noise that gets brighter as it climbs, then fades away. */
export const scheduleWhoosh = (context: BaseAudioContext, start: number) => {
  const length = 1;
  const buffer = context.createBuffer(1, length * context.sampleRate, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const volume = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.Q.value = 0.9;
  filter.frequency.setValueCurveAtTime(new Float32Array([180, 300, 700, 1300, 1900]), start, length);
  volume.gain.setValueCurveAtTime(new Float32Array([0, 1, 0.8, 0.35, 0].map((level) => level * VOLUME)), start, length);
  source.connect(filter).connect(volume).connect(context.destination);
  source.start(start);
  return source;
};

export const playWhoosh = () => play(scheduleWhoosh);

/** Plays a sound when a mouse enters the element. */
export const voiceOnHover = (name: VoiceName) => (event: PointerEvent<HTMLElement>) => {
  // React also reports entering a dialog opened from inside the element; `:hover` tells them apart.
  if (event.pointerType === "mouse" && event.currentTarget.matches(":hover")) void playVoice(name);
};
