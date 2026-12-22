const Sound = (() => {
  let ac;
  let master;
  let music;
  let timer;
  let step = 0;
  let next = 0;
  let musicOff = false;
  try {
    musicOff = localStorage.getItem('music') === 'off';
  } catch {
    musicOff = false;
  }
  let soundsOff = false;
  try {
    soundsOff = localStorage.getItem('sounds') === 'off';
  } catch {
    soundsOff = false;
  }
  let ducked = false;
  const musicLevel = quiet => (musicOff ? 0 : quiet ? 0.2 : 0.55);
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  const MELODY = [
    74, 0, 77, 0, 81, 80, 81, 0, 77, 0, 74, 0, 73, 74, 0, 0,
    79, 0, 82, 0, 86, 85, 86, 0, 81, 0, 76, 0, 73, 0, 69, 0,
    74, 0, 77, 0, 81, 80, 81, 0, 82, 81, 79, 77, 76, 77, 74, 0,
    79, 0, 76, 0, 73, 76, 81, 0, 74, 0, 69, 0, 62, 0, 0, 0,
  ];
  const CHORDS = [[38, 62, 65, 69], [38, 62, 65, 69], [43, 62, 67, 70], [45, 61, 64, 67], [38, 62, 65, 69], [46, 62, 65, 70], [45, 61, 64, 67], [38, 62, 65, 69]];

  function tone(freq, when, len, type, gain, out = master, slide = 0) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), when + len);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(gain, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + len);
    o.connect(g).connect(out);
    o.start(when);
    o.stop(when + len + 0.03);
  }

  function noise(when, len, gain, freq, type = 'bandpass', out = master) {
    const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ac.createBufferSource();
    const f = ac.createBiquadFilter();
    const g = ac.createGain();
    s.buffer = b;
    f.type = type;
    f.frequency.value = freq;
    g.gain.value = gain;
    s.connect(f).connect(g).connect(out);
    s.start(when);
  }

  function schedule() {
    const eighth = 60 / 126 / 2;
    if (next < ac.currentTime - 1) next = ac.currentTime + 0.05;
    while (next < ac.currentTime + 0.25) {
      const i = step % 64;
      const chord = CHORDS[Math.floor(i / 8)];
      const at8 = i % 8;
      const bath = typeof S !== 'undefined' && actors[S.active].room === 'bath';
      const loop = Math.floor(step / 64) % 4;
      if (at8 === 0 || at8 === 4) tone(hz(chord[0] + (at8 ? 7 : 0) - (at8 && chord[0] > 44 ? 12 : 0)), next, 0.26, 'triangle', 0.34, music);
      if (at8 === 2 || at8 === 6) chord.slice(1).forEach(n => tone(hz(n), next, 0.09, 'square', 0.028, music));
      if (i % 2) noise(next, 0.03, 0.05, 7000, 'highpass', music);
      const n = MELODY[i];
      if (n && loop !== 3) {
        if (bath) {
          tone(hz(n + 12), next, 0.42, 'sine', 0.1, music);
          tone(hz(n + 24), next, 0.16, 'triangle', 0.03, music);
        } else {
          tone(hz(n - (loop === 1 ? 12 : 0)), next, 0.2, loop === 1 ? 'sawtooth' : 'square', 0.042, music);
        }
      }
      next += i % 2 ? eighth * 0.84 : eighth * 1.16;
      step++;
    }
  }

  const fx = {
    blip: id => {
      const base = { alma: 430, omer: 320, yanai: 540, negev: 660, dad: 125, mom: 250 }[id];
      tone(base * (0.86 + Math.random() * 0.34), ac.currentTime, 0.055, id === 'dad' ? 'sawtooth' : 'triangle', 0.085);
    },
    pick: () => [72, 76, 79, 84].forEach((n, i) => tone(hz(n), ac.currentTime + i * 0.06, 0.14, 'square', 0.06)),
    whirr: () => {
      for (let i = 0; i < 16; i++) tone(560 - i * 16, ac.currentTime + i * 0.1 + i * i * 0.004, 0.05, 'triangle', 0.045);
    },
    rooster: () => [[523, 0, 0.1], [523, 0.14, 0.1], [784, 0.28, 0.3], [659, 0.62, 0.12], [880, 0.78, 0.6]].forEach(([f, d, len]) => tone(f, ac.currentTime + d, len, 'sawtooth', 0.05, master, len > 0.5 ? 0.7 : 1)),
    ui: () => tone(880, ac.currentTime, 0.04, 'square', 0.035),
    chime: () => [88, 91, 95, 100, 103].forEach((n, i) => tone(hz(n), ac.currentTime + i * 0.07, 0.5, 'sine', 0.06)),
    clink: () => [2600, 3400].forEach((f, i) => tone(f, ac.currentTime + i * 0.05, 0.12, 'triangle', 0.06)),
    crank: () => [0, 0.12, 0.24, 0.36].forEach(d => noise(ac.currentTime + d, 0.06, 0.25, 1800)),
    gumball: () => [0, 0.07, 0.15, 0.2, 0.28, 0.33, 0.41].forEach((d, i) => tone(1200 + (i % 3) * 300, ac.currentTime + d, 0.06, 'square', 0.03)),
    fan: () => noise(ac.currentTime, 1.6, 0.18, 500, 'lowpass'),
    slide: () => tone(1400, ac.currentTime, 0.9, 'sine', 0.08, master, 0.25),
    bus: () => [0, 0.32].forEach(d => [311, 392].forEach(f => tone(f, ac.currentTime + d, 0.26, 'square', 0.05))),
    buzz: () => tone(118, ac.currentTime, 0.9, 'sawtooth', 0.03),
    glug: () => [0, 0.18, 0.36, 0.54].forEach(d => tone(220, ac.currentTime + d, 0.12, 'sine', 0.1, master, 0.6)),
    nope: () => tone(180, ac.currentTime, 0.2, 'sawtooth', 0.06, master, 0.6),
    swap: () => [67, 74].forEach((n, i) => tone(hz(n), ac.currentTime + i * 0.05, 0.09, 'triangle', 0.12)),
    kick: () => {
      tone(150, ac.currentTime, 0.2, 'sine', 0.5, master, 0.3);
      noise(ac.currentTime, 0.08, 0.3, 900);
    },
    thud: () => {
      tone(95, ac.currentTime, 0.28, 'sine', 0.6, master, 0.4);
      noise(ac.currentTime, 0.14, 0.2, 400);
    },
    squeak: () => {
      tone(900, ac.currentTime, 0.09, 'square', 0.07, master, 1.7);
      tone(1400, ac.currentTime + 0.1, 0.11, 'square', 0.06, master, 0.6);
    },
    door: () => {
      noise(ac.currentTime, 0.12, 0.18, 500);
      tone(110, ac.currentTime, 0.12, 'triangle', 0.25, master, 0.7);
    },
    ring: () => [0, 0.13, 0.26, 0.6, 0.73, 0.86].forEach((d, i) => tone(i % 2 ? 1320 : 1046, ac.currentTime + d, 0.12, 'square', 0.08)),
    slosh: () => [0, 0.16, 0.32].forEach(d => noise(ac.currentTime + d, 0.22, 0.28, 700 + d * 2200)),
    click: () => {
      noise(ac.currentTime, 0.04, 0.4, 2400);
      tone(620, ac.currentTime + 0.05, 0.05, 'square', 0.06);
    },
    strain: () => tone(140, ac.currentTime, 0.55, 'sawtooth', 0.08, master, 2.1),
    pop: () => {
      tone(220, ac.currentTime, 0.18, 'sine', 0.8, master, 5);
      noise(ac.currentTime, 0.3, 0.45, 1500);
    },
    crash: () => [0, 0.09, 0.2, 0.34, 0.55].forEach((d, i) => {
      noise(ac.currentTime + d, 0.25, 0.35, 600 + i * 900);
      tone(300 + i * 170, ac.currentTime + d, 0.2, 'square', 0.05);
    }),
    fanfare: () => [[62, 0], [62, 0.14], [62, 0.28], [69, 0.42], [66, 0.75], [69, 0.95], [74, 1.15]].forEach(([n, d]) => {
      tone(hz(n), ac.currentTime + d, 0.36, 'sawtooth', 0.09);
      tone(hz(n + 4), ac.currentTime + d, 0.36, 'square', 0.04);
    }),
  };

  return {
    start() {
      if (ac) return ac.resume();
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return undefined;
      ac = new Ctor();
      master = ac.createGain();
      master.gain.value = 0.8;
      master.connect(ac.destination);
      music = ac.createGain();
      music.gain.value = musicLevel(false);
      music.connect(master);
      next = ac.currentTime + 0.1;
      timer = setInterval(() => ac.state === 'running' && schedule(), 60);
      return timer;
    },
    get musicOff() {
      return musicOff;
    },
    duck(on) {
      ducked = on;
      if (ac) music.gain.setTargetAtTime(musicLevel(on), ac.currentTime, 0.12);
    },
    get soundsOff() {
      return soundsOff;
    },
    play(name, arg) {
      if (ac && ac.state === 'running' && !soundsOff) fx[name](arg);
    },
    toggleSounds() {
      soundsOff = !soundsOff;
      try {
        localStorage.setItem('sounds', soundsOff ? 'off' : 'on');
      } catch {
        return soundsOff;
      }
      return soundsOff;
    },
    toggle() {
      musicOff = !musicOff;
      if (music) music.gain.value = musicLevel(ducked);
      try {
        localStorage.setItem('music', musicOff ? 'off' : 'on');
      } catch {
        return musicOff;
      }
      return musicOff;
    },
  };
})();

const Voice = (() => {
  const FRAMES_PER_SECOND = 12;
  const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
  const player = new Audio();
  let on = true;
  let playing = null;
  try {
    on = localStorage.getItem('voices') !== 'off';
  } catch {
    on = true;
  }

  function keyOf(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
    return h.toString(16).padStart(8, '0');
  }

  function stop() {
    if (!playing) return;
    playing = null;
    player.pause();
    Sound.duck(false);
  }

  return {
    get on() {
      return on;
    },
    unlock() {
      player.src = SILENCE;
      player.play().catch(() => {});
    },
    speak(id, text) {
      stop();
      const key = `${id}-${keyOf(text)}`;
      const levels = VOICE_CLIPS[key];
      if (!on || !levels) return null;
      const clip = { failed: false, loading: true, length: levels.length / FRAMES_PER_SECOND * 1000, level: () => Number(levels[Math.floor(player.currentTime * FRAMES_PER_SECOND)] || 0) / 9 };
      playing = clip;
      player.src = `voice/${key}.m4a?v=${VOICE_VERSION}`;
      player.play().then(() => {
        clip.loading = false;
      }, () => {
        clip.loading = false;
        clip.failed = playing === clip;
      });
      Sound.duck(true);
      return clip;
    },
    isPlaying: clip => playing === clip && !clip.failed,
    hold(paused) {
      if (!playing) return;
      if (paused) player.pause();
      else player.play().catch(() => {});
    },
    stop,
    toggle() {
      on = !on;
      if (!on) stop();
      try {
        localStorage.setItem('voices', on ? 'on' : 'off');
      } catch {
        return on;
      }
      return on;
    },
  };
})();
