const KIDS = ['alma', 'omer', 'yanai'];
const NAMES = { alma: 'Alma', omer: 'Omer', yanai: 'Yanai', negev: 'Negev', dad: 'Dad', mom: 'Mom' };
const VOICE = { alma: '#ff9fd6', omer: '#8ccfff', yanai: '#ffe45c', negev: '#5ff5e4', dad: '#ffb98a', mom: '#a8f0d8' };
const VERBS = [
  ['give', 'Give', 'q'], ['pickup', 'Pick up', 'w'], ['use', 'Use', 'e'],
  ['open', 'Open', 'a'], ['look', 'Look at', 's'], ['push', 'Push', 'd'],
  ['close', 'Close', 'z'], ['talk', 'Talk to', 'x'], ['pull', 'Pull', 'c'],
];
const VERB_LABEL = Object.fromEntries(VERBS.map(([id, label]) => [id, label]));

const newActor = (id, room, x, y, inv = []) => ({ id, room, x, y, face: 1, inv, walk: null, target: null, pose: null, hold: null, tilt: 0 });
const freshState = () => ({
  chapter: 1, active: 'alma', snack: 'shelf', ball: 'couch', cabinet: false, shampoo: 'cabinet', holder: null,
  fed: false, foam: false, bare: false, dadAlarm: false, dadAway: false, ducks: 0, seen: {}, ended: false,
});
const freshActors = () => ({
  alma: newActor('alma', 'living', 300, 378, ['phone']),
  omer: newActor('omer', 'living', 390, 366, ['sandwich']),
  yanai: newActor('yanai', 'living', 470, 384, ['tooth']),
  negev: newActor('negev', 'bath', 712, 238),
  dad: newActor('dad', 'living', 540, 190),
  mom: newActor('mom', 'away', 40, 386),
});

let S = freshState();
let actors = freshActors();

const G = {
  mode: 'title', t: 0, cam: 0, camTarget: null, busy: false, fast: false, action: 0, fade: 0, shake: 0,
  verb: null, item: null, hover: null, spots: false, retro: false, speech: null, flying: null, jobs: [], scale: 1,
};

const $ = id => document.getElementById(id);
const sceneCanvas = $('scene');
const textCanvas = $('text');
const sc = sceneCanvas.getContext('2d', { willReadFrequently: true });
const tc = textCanvas.getContext('2d');
const layers = {};

const isTalking = id => Boolean(G.speech && G.speech.id === id);
const mouthOf = id => {
  if (!isTalking(id)) return 0;
  const { clip } = G.speech;
  return clip && Voice.isPlaying(clip) ? clip.level() : Math.abs(Math.sin(G.t * 13) * Math.sin(G.t * 7.3 + 1)) * 0.9 + 0.12;
};
const active = () => actors[S.active];
const depth = y => 0.86 + (y - 350) * 0.0026;

const IDLE_KEYS = { y: 'yanai', a: 'alma', o: 'omer' };

function playIdleMove(id) {
  G.shownIdles = G.shownIdles || {};
  const last = G.shownIdles[id];
  const moves = Object.keys(IDLE_MOVES[id]).filter(m => !last || m !== last.move);
  G.shownIdles[id] = { move: moves[Math.floor(Math.random() * moves.length)], start: G.t };
}

function shownIdle(a) {
  const shown = G.shownIdles && G.shownIdles[a.id];
  return shown && G.t - shown.start < IDLE_LENGTH ? shown : null;
}

function idleTime(a) {
  if (!KIDS.includes(a.id) || a.pose || a.walk != null || a.spinning || a.hold || S.holder === a.id) return null;
  const shown = shownIdle(a);
  if (shown) return G.t - shown.start;
  if (G.idle == null) return null;
  return G.t - G.idle;
}

function idleMoveOf(a) {
  const shown = shownIdle(a);
  if (shown) return shown.move;
  return G.idlePick && G.idlePick[a.id];
}

function noteInput() {
  G.idleSince = G.t;
  G.idleAfter = lerp(IDLE_AFTER[0], IDLE_AFTER[1], Math.random());
  G.idle = null;
}

function updateIdle() {
  if (G.mode !== 'play' || G.busy || G.idleSince == null) return noteInput();
  if (G.idle != null) {
    if (G.t - G.idle > IDLE_LENGTH) noteInput();
    return;
  }
  if (G.t - G.idleSince < G.idleAfter) return;
  G.idle = G.t;
  G.idlePick = Object.fromEntries(KIDS.map(k => {
    const moves = Object.keys(IDLE_MOVES[k]).filter(m => !G.idlePick || m !== G.idlePick[k]);
    return [k, moves[Math.floor(Math.random() * moves.length)]];
  }));
}

function looksUpAtSpeaker(a) {
  if (!G.speech || G.speech.id === a.id || !KIDS.includes(a.id)) return false;
  const far = actors[G.speech.id].behind;
  return Boolean(far && far.lookUp && far.room === a.room);
}

function stateOf(a, t) {
  const seed = a.id.length * 1.37 + a.id.charCodeAt(0);
  const up = looksUpAtSpeaker(a);
  return {
    t: t + seed, walk: a.walk, pose: a.pose, hold: a.hold, tilt: (a.tilt || 0) + (up ? -0.13 : 0), face: a.face, lookY: up ? -1.3 : 0,
    crumbs: a.id === 'omer' && S.chapter === 3 && S.popcorn === 'eaten',
    spin: a.spinning ? t * 24 : a.spin, spinBlur: a.spinning ? 0.7 : a.spinBlur,
    talk: isTalking(a.id), mouth: mouthOf(a.id), blink: (t + seed) % 3.6 < 0.13,
    idle: idleTime(a), idleMove: idleMoveOf(a), lookX: a.id === S.active ? 0.3 : 0, bare: S.bare, foam: S.foam, socks: a.id === 'omer' && S.chapter === 2 && !S.omerShoes,
  };
}

const TALL_HEIGHT = 1206;
const LOOK_KEY = 'look';
const SIDE_POCKET_MIN = 200;
const SIDE_POCKET_MAX = 340;

function resize() {
  const width = document.documentElement.clientWidth || innerWidth;
  const height = window.visualViewport ? visualViewport.height : innerHeight;
  G.layoutMode = G.mode;
  const phone = G.mode === 'play' && matchMedia('(pointer: coarse)').matches;
  const tall = phone && height / width >= TALL_HEIGHT / 960;
  const sideWidth = Math.min(SIDE_POCKET_MAX, Math.round((600 * width) / height - 960));
  const side = phone && !tall && sideWidth >= SIDE_POCKET_MIN;
  const layout = (tall && 'tall') || (side && 'side') || 'standard';
  const changed = layout !== G.layout;
  G.layout = layout;
  $('stage').classList.toggle('tall', tall);
  $('stage').classList.toggle('side', side);
  document.body.classList.toggle('tall', tall || side);
  const stageWidth = side ? 960 + sideWidth : 960;
  $('stage').style.width = `${stageWidth}px`;
  $('stage').style.setProperty('--side', `${side ? sideWidth : 0}px`);
  if (changed && G.mode === 'play') renderInventory();
  const stageHeight = tall ? TALL_HEIGHT : 600;
  const s = Math.min(width / stageWidth, height / stageHeight);
  $('stage').style.transform = `translate(${(width - stageWidth * s) / 2}px,${(height - stageHeight * s) / 2}px) scale(${s})`;
  G.cssScale = s;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const hi = clamp(s * dpr, 0.5, 2.5);
  G.scale = G.retro && G.mode !== 'title' ? 0.4 : hi;
  G.textScale = hi;
  const h = G.mode === 'title' ? 600 : VIEW_H;
  sceneCanvas.width = Math.round(960 * G.scale);
  sceneCanvas.height = Math.round(h * G.scale);
  sceneCanvas.style.height = `${h}px`;
  sceneCanvas.classList.toggle('retro', G.retro);
  textCanvas.width = Math.round(960 * hi);
  textCanvas.height = Math.round(VIEW_H * hi);
  for (const k of Object.keys(layers)) delete layers[k];
}

function layer(name, width, draw) {
  if (!layers[name]) {
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(width * G.scale);
    cv.height = Math.ceil(VIEW_H * G.scale);
    const c = cv.getContext('2d');
    c.scale(G.scale, G.scale);
    draw(c);
    layers[name] = { cv, width };
  }
  return layers[name];
}

function drawLayer(name) {
  const l = layer(name, 960, bathTub);
  sc.drawImage(l.cv, 0, 0, l.cv.width / G.scale, l.cv.height / G.scale);
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - 0.47);
function ditherScene() {
  const { width, height } = sceneCanvas;
  const img = sc.getImageData(0, 0, width, height);
  const d = img.data;
  const q = 26;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const b = BAYER[(y & 3) * 4 + (x & 3)] * q;
      d[i] = Math.round((d[i] + b) / q) * q;
      d[i + 1] = Math.round((d[i + 1] + b) / q) * q;
      d[i + 2] = Math.round((d[i + 2] + b) / q) * q;
    }
  }
  sc.putImageData(img, 0, 0);
}

function drawActor(c, a) {
  if (a.hidden) return;
  if (a.id === 'dad' && S.chapter === 2) {
    if (S.fairy || S.dadDown) drawFairyDad(c, a);
    return;
  }
  if (a.id === 'negev' && S.chapter === 2) {
    drawHighChair(c, a);
    return;
  }
  if (a.id === 'dad') {
    if (!S.dadAway || a.y < 340) return;
    const k = depth(a.y);
    oval(c, a.x, a.y + 2, 36, 7, 'rgba(30,5,30,.4)', null);
    at(c, a.x, a.y, () => drawDadStanding(c, stateOf(a, G.t)), k * a.face, k);
    return;
  }
  if (a.id === 'mom') {
    const k = depth(a.y);
    oval(c, a.x, a.y + 2, 26, 6, 'rgba(30,5,30,.4)', null);
    at(c, a.x, a.y, () => drawMom(c, stateOf(a, G.t)), k * a.face, k);
    return;
  }
  if (a.id === 'negev') {
    const k = S.chapter === 3 ? depth(a.y) * 0.62 : 1;
    at(c, a.x, a.y, () => drawNegev(c, stateOf(a, G.t)), k, k, a.tilt);
    return;
  }
  if (a.bed) return drawSleeper(c, a, G.t);
  const k = depth(a.y);
  const lift = a.lift || 0;
  const shadow = clamp(1 - lift / 160, 0.4, 1);
  oval(c, a.x, a.y + 2, 30 * k * shadow, 6 * k * shadow, 'rgba(30,5,30,.38)', null);
  at(c, a.x, a.y - lift, () => drawKid(c, a.id, stateOf(a, G.t)), k * a.face, k * (1 - (a.squash || 0)));
}

function render() {
  if (G.mode === 'title') {
    sc.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    drawTitle(sc, G.t);
    tc.clearRect(0, 0, textCanvas.width, textCanvas.height);
    return;
  }
  if (G.outro && G.outro.iris == null) {
    sc.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    drawOutro(sc, G.t, G.outro);
    if (G.retro) ditherScene();
    tc.clearRect(0, 0, textCanvas.width, textCanvas.height);
    return;
  }
  const roomId = G.viewRoom || active().room;
  const room = ROOMS[roomId];
  const shake = G.shake ? Math.sin(G.t * 70) * G.shake : 0;
  sc.setTransform(G.scale, 0, 0, G.scale, 0, 0);
  sc.save();
  if (G.zoom) {
    sc.translate(G.zoom.x, G.zoom.y);
    sc.scale(G.zoom.s, G.zoom.s);
    sc.translate(-G.zoom.x, -G.zoom.y);
  }
  sc.translate(Math.round((-G.cam + shake) * G.scale) / G.scale, shake * 0.5);
  const back = layer(roomId, room.width, c => {
    room.back(c);
    vignette(c, room.width);
  });
  sc.drawImage(back.cv, 0, 0, back.cv.width / G.scale, back.cv.height / G.scale);
  const things = room.props.map(p => ({ y: p.y, draw: () => p.draw(sc, G.t) }));
  for (const a of Object.values(actors)) {
    if (a.room === roomId) things.push({ y: a.id === 'negev' ? 300 : a.y, draw: () => drawActor(sc, a) });
  }
  things.sort((p, q) => p.y - q.y).forEach(p => p.draw());
  if (G.flying) at(sc, G.flying.x, G.flying.y, () => (G.flying.id === 'bucket' ? drawBucket(sc, true) : drawItem(sc, G.flying.id)), G.flying.s || 0.8, G.flying.s || 0.8, G.flying.r || 0);
  room.light(sc, G.t);
  sc.restore();
  if (G.fade) {
    sc.fillStyle = `rgba(12,4,24,${G.fade})`;
    sc.fillRect(0, 0, 960, VIEW_H);
  }
  if (G.timeCard) drawTimeCard(sc);
  if (G.chapterCard) drawChapterCard(sc);
  if (G.outro) drawOutro(sc, G.t, G.outro);
  if (G.retro) ditherScene();
  renderText();
}

function wrap(c, text, max) {
  const lines = [];
  let row = '';
  for (const w of text.split(' ')) {
    if (row && c.measureText(`${row} ${w}`).width > max) {
      lines.push(row);
      row = w;
    } else row = row ? `${row} ${w}` : w;
  }
  return [...lines, row];
}

const FONT = '"Chalkboard SE","Comic Neue","Comic Sans MS",cursive';

function headY(a) {
  if (S.chapter === 2 && a.id === 'negev') return a.y - 250;
  if (S.chapter === 3 && a.id === 'negev') return a.y - 112 * depth(a.y);
  if (S.chapter === 2 && a.id === 'dad') return S.fairy || S.dadDown ? a.y - 330 * depth(a.y) : 70;
  if (a.id === 'negev') return S.bare ? 92 : 68;
  if (a.id === 'mom') return a.y - 316 * depth(a.y);
  if (a.id === 'dad') return S.dadAway ? a.y - 320 * depth(a.y) : S.dadAlarm ? 92 : 178;
  if (a.bed) return a.bed.y - 70;
  return a.y - (BUILD[a.id].height + 12) * depth(a.y);
}

function renderText() {
  const c = tc;
  c.setTransform(G.textScale, 0, 0, G.textScale, 0, 0);
  c.clearRect(0, 0, 960, VIEW_H);
  if (G.spots && !G.busy) {
    for (const h of visibleSpots()) {
      const [x, y, w, hh] = h.rect();
      const cx = x + w / 2 - G.cam;
      if (cx < 0 || cx > 960) continue;
      const cy = y + hh / 2;
      const pulse = 7 + Math.sin(G.t * 5) * 1.5;
      oval(c, cx, cy, pulse, pulse, 'rgba(255,228,92,.9)', INK, 2.5);
      c.font = `bold 13px ${FONT}`;
      c.textAlign = 'center';
      c.lineWidth = 4;
      c.strokeStyle = INK;
      c.strokeText(h.label(), clamp(cx, 60, 900), cy - 13);
      c.fillStyle = '#fff';
      c.fillText(h.label(), clamp(cx, 60, 900), cy - 13);
    }
  }
  if (G.phone) return drawPhone(c, G.phone);
  const sp = G.speech;
  if (!sp) return;
  const a = actors[sp.id];
  const view = G.viewRoom || active().room;
  const here = a.room === view;
  const behind = !here && a.behind && a.behind.room === view ? a.behind : null;
  const size = sp.text === sp.text.toUpperCase() && sp.text.length < 40 ? 27 : 21;
  c.font = `bold ${size}px ${FONT}`;
  c.textAlign = 'center';
  c.lineJoin = 'round';
  const rows = wrap(c, sp.text, 330);
  const half = Math.max(...rows.map(r => c.measureText(r).width)) / 2 + 12;
  const offX = sp.id === 'negev' ? 940 : 60;
  const x = clamp(here ? a.x - G.cam : behind ? behind.x - G.cam : offX, half, 960 - half);
  const lh = size * 1.18;
  const offY = behind ? behind.y : 190;
  const y = Math.max(size + 6, (here ? headY(a) : offY) - (rows.length - 1) * lh);
  rows.forEach((r, i) => {
    c.lineWidth = 7;
    c.strokeStyle = '#14071f';
    c.strokeText(r, x, y + i * lh);
    c.fillStyle = VOICE[sp.id];
    c.fillText(r, x, y + i * lh);
  });
}

function job(update) {
  return new Promise(resolve => G.jobs.push({ update, resolve }));
}

function wait(ms) {
  let left = ms;
  return job(dt => G.fast || (left -= dt) <= 0);
}

function tween(ms, fn) {
  let q = 0;
  return job(dt => {
    q = G.fast ? 1 : Math.min(1, q + dt / ms);
    fn(q);
    return q === 1;
  });
}

async function say(id, text) {
  for (const part of text.split('|')) {
    if (G.fast) return;
    const clip = Voice.speak(id, part);
    const sp = { id, text: part, clip, left: clip ? Math.max(clip.length + 350, 900) : 1100 + part.length * 62, patience: 2500 };
    G.speech = sp;
    await job(dt => {
      if (clip && clip.loading && sp.patience > 0 && sp.left > 0) sp.patience -= dt;
      else sp.left -= dt;
      return G.fast || sp.left <= 0;
    });
    Voice.stop();
    G.speech = null;
  }
}

function walkTo(a, x, y) {
  if (a.target) a.target.resolve(false);
  return new Promise(resolve => {
    a.target = { x, y, resolve };
  });
}

function moveActor(a, dt) {
  const g = a.target;
  if (!g) return;
  const dx = g.x - a.x;
  const dy = g.y - a.y;
  const d = Math.hypot(dx, dy * 1.6);
  const go = (a.run ? 430 : 265) * dt / 1000;
  if (G.fast || d <= go) {
    a.x = g.x;
    a.y = g.y;
    a.walk = null;
    a.target = null;
    g.resolve(true);
    return;
  }
  if (Math.abs(dx) > 2) a.face = Math.sign(dx);
  a.x += dx / d * go;
  a.y += dy / d * go;
  a.walk = (a.walk || 0) + go * 0.062;
}

async function fadeTo(v) {
  const from = G.fade;
  await tween(240, q => {
    G.fade = lerp(from, v, q);
  });
}

function snapCam() {
  G.cam = camGoal();
}

function camGoal() {
  const room = ROOMS[G.viewRoom || active().room];
  const x = G.camTarget == null ? active().x : G.camTarget;
  return clamp(x - 480, 0, room.width - 960);
}

async function enterRoom(a, room, x, y, face) {
  if (S.chapter === 2) await takeToothAlong(a, room);
  Sound.play('door');
  await fadeTo(1);
  a.room = room;
  a.x = x;
  a.y = y;
  a.face = face;
  snapCam();
  await fadeTo(0);
  if (S.chapter === 2) await dadShouts();
}

const has = (k, item) => actors[k].inv.includes(item);
function gain(k, item) {
  actors[k].inv.push(item);
  Sound.play('pick');
  renderInventory();
  if (k === S.active) {
    $('inventory').scrollLeft = $('inventory').scrollWidth;
    $('inventory').scrollTop = $('inventory').scrollHeight;
  }
}
function lose(k, item) {
  actors[k].inv = actors[k].inv.filter(i => i !== item);
  renderInventory();
}

async function run(h, k, ...rest) {
  if (h == null) return false;
  if (typeof h === 'function') return run(await h(k, ...rest), k);
  if (typeof h === 'string') {
    await say(k, h);
    return true;
  }
  if (Array.isArray(h)) {
    const n = S.seen[h[0]] || 0;
    S.seen[h[0]] = n + 1;
    return run(h[n % h.length], k);
  }
  if (typeof h === 'object') return run(h[k] || h.all, k);
  return true;
}

function kidSpot(id) {
  return {
    id, kid: true, def: 'talk', on: KID_SPOTS[id],
    label: () => NAMES[id],
    rect: () => {
      const a = actors[id];
      const k = depth(a.y);
      return [a.x - 24 * k, a.y - BUILD[id].height * k, 48 * k, BUILD[id].height * k];
    },
    walk: () => {
      const side = active().x < actors[id].x ? -1 : 1;
      return [actors[id].x + side * 74, actors[id].y, -side];
    },
  };
}

function visibleSpots() {
  const room = active().room;
  const list = SPOTS.filter(h => h.room === room && (!h.when || h.when()));
  const kids = KIDS.filter(k => k !== S.active && actors[k].room === room).map(kidSpot);
  return [...list, ...kids];
}

function spotAt(x, y) {
  const inside = h => {
    const [a, b, w, hh] = h.rect();
    return x >= a && x <= a + w && y >= b && y <= b + hh;
  };
  const hits = visibleSpots().filter(inside);
  const skipKids = ['pickup', 'open', 'close', 'push', 'pull'].includes(G.verb) && hits.some(h => !h.kid);
  return (skipKids ? hits.filter(h => !h.kid) : hits).pop() || null;
}

function setVerb(v) {
  G.verb = v;
  G.item = null;
  updateUi();
}

function sentence() {
  if (G.busy) return '';
  const target = G.hover ? G.hover.label() : '';
  if (G.item) {
    const name = ITEM_INFO[G.item].name;
    if (G.verb === 'give') return `Give ${name} to ${target}`;
    return G.hover && G.hover.item && G.hover.id === G.item ? `Use ${name}` : `Use ${name} with ${target}`;
  }
  const idle = G.hover && G.hover.item ? 'Use' : 'Walk to';
  return `${G.verb ? VERB_LABEL[G.verb] : idle} ${target}`;
}

function updateUi() {
  $('sentence').textContent = sentence();
  for (const b of document.querySelectorAll('.verb')) {
    b.classList.toggle('on', b.dataset.verb === G.verb);
    b.classList.toggle('suggest', !G.verb && Boolean(G.hover) && b.dataset.verb === G.hover.def);
  }
  $('panel').classList.toggle('busy', G.busy);
  for (const b of document.querySelectorAll('.kid')) {
    b.classList.toggle('on', b.dataset.kid === S.active);
    b.classList.toggle('locked', Boolean(S.team) && !S.team.includes(b.dataset.kid));
  }
  for (const b of document.querySelectorAll('.slot')) b.classList.toggle('on', Boolean(G.item) && b.dataset.item === G.item);
  $('map').hidden = S.chapter !== 2;
}

function paintCanvas(cv, draw) {
  const r = 2;
  const w = cv.clientWidth || Number(cv.dataset.w);
  const h = cv.clientHeight || Number(cv.dataset.h);
  cv.width = w * r;
  cv.height = h * r;
  const c = cv.getContext('2d');
  c.scale(r, r);
  draw(c, w, h);
}

function updatePocketArrows() {
  const inv = $('inventory');
  const across = G.layout !== 'side';
  const position = across ? inv.scrollLeft : inv.scrollTop;
  const end = across ? inv.scrollWidth - inv.clientWidth : inv.scrollHeight - inv.clientHeight;
  $('pocketPrev').hidden = position <= 2;
  $('pocketNext').hidden = position >= end - 2;
}

function scrollPocket(direction) {
  const inv = $('inventory');
  if (G.layout === 'side') inv.scrollBy({ top: direction * inv.clientHeight });
  else inv.scrollBy({ left: direction * inv.clientWidth });
}

function renderInventory() {
  const inv = active().inv;
  const across = G.layout !== 'side';
  const perRow = G.layout === 'standard' ? 3 : 4;
  const perPage = perRow * 2;
  const count = across ? Math.max(1, Math.ceil(inv.length / perPage)) * perPage : Math.max(8, Math.ceil(inv.length / 2) * 2);
  const itemAt = i => {
    if (!across) return inv[i];
    const column = Math.floor(i / 2);
    return inv[Math.floor(column / perRow) * perPage + (i % 2) * perRow + (column % perRow)];
  };
  $('inventory').replaceChildren(...Array.from({ length: count }, (_, i) => {
    const item = itemAt(i);
    const b = document.createElement('button');
    b.className = 'slot';
    b.type = 'button';
    b.disabled = !item;
    if (item) {
      b.dataset.item = item;
      b.setAttribute('aria-label', ITEM_INFO[item].name);
      const cv = document.createElement('canvas');
      cv.dataset.w = 62;
      cv.dataset.h = 58;
      b.append(cv);
      paintCanvas(cv, (c, w, h) => at(c, w / 2, h / 2, () => drawItem(c, item), 0.95));
      b.onclick = () => clickItem(item);
      b.oncontextmenu = e => {
        e.preventDefault();
        act('look', itemSpot(item));
      };
      b.onmouseenter = () => hover(itemSpot(item));
      b.onmouseleave = () => hover(null);
    }
    return b;
  }));
  updatePocketArrows();
}

function itemSpot(item) {
  return { id: item, item: true, def: 'look', label: () => ITEM_INFO[item].name, on: ITEM_INFO[item].on || {} };
}

function hover(h) {
  G.hover = h;
  updateUi();
}

function clickItem(item) {
  if (G.busy) return skipLine();
  Sound.play('ui');
  if (G.item) {
    if (G.item === item) {
      if (G.verb === 'give') return setVerb(null);
      G.item = null;
      return act('use', itemSpot(item));
    }
    return act('use', itemSpot(item), G.item);
  }
  if (G.verb !== 'give' && ITEM_INFO[item].useAtOnce) return act('use', itemSpot(item));
  if (!G.verb || G.verb === 'use' || G.verb === 'give') {
    G.verb = G.verb || 'use';
    G.item = item;
    return updateUi();
  }
  return act(G.verb, itemSpot(item));
}

function dropHold(k) {
  if (S.holder === k) {
    S.holder = null;
    actors[k].pose = null;
    actors[k].spinning = false;
    Sound.play('click');
  }
}

async function act(verb, spot, item) {
  const k = S.active;
  const a = active();
  const id = ++G.action;
  G.verb = verb === 'walk' ? null : verb;
  G.item = item || null;
  const near = !spot.item && verb !== 'look' && !(verb === 'talk' && !spot.kid && spot.far);
  if (near) {
    const keep = S.holder === k && spot.id === 'cabinet' && ['push', 'pull', 'open'].includes(verb);
    if (!keep) {
      dropHold(k);
      const [x, y, face] = spot.walk(k, verb);
      const ok = await walkTo(a, x, y);
      if (!ok || id !== G.action) return;
      a.face = face || a.face;
    }
  } else if (!spot.item) {
    const [x, , w] = spot.rect();
    if (!a.pose) a.face = x + w / 2 < a.x ? -1 : 1;
  }
  if (verb === 'walk' && !spot.on.walk) return setVerb(null);
  G.busy = true;
  updateUi();
  try {
    let h;
    if (item && G.verb === 'give') h = (spot.on.give || {})[item] || (spot.on.give || {}).any;
    else if (item) h = (spot.on.useWith || {})[item] || (spot.on.useWith || {}).any;
    else h = spot.on[verb];
    const done = h != null && (await run(h, k, item)) !== false;
    if (h == null && !done) await run(item ? DEFAULTS[G.verb === 'give' ? 'give' : 'useWith'] : DEFAULTS[verb], k);
  } finally {
    if (!G.cutscene) G.fast = false;
    G.busy = false;
    G.hover = null;
    setVerb(null);
    renderInventory();
  }
  if (S.chapter === 2 && G.mode === 'play' && !G.cutscene) await tickClock();
}

function skipLine() {
  if (G.speech) G.speech.left = 0;
}

function skipSequence() {
  if (!G.busy) return;
  G.fast = true;
  Voice.stop();
  skipLine();
}

function showSkip() {
  const playing = G.busy && G.mode !== 'title' && $('choices').hidden && $('settingsMenu').hidden;
  if (!playing) G.busySince = null;
  else if (G.busySince == null) G.busySince = performance.now();
  const show = playing && performance.now() - G.busySince > 800;
  if ($('skip').hidden === show) $('skip').hidden = !show;
}

function stagePoint(e) {
  const r = sceneCanvas.getBoundingClientRect();
  return [(e.clientX - r.left) / G.cssScale, (e.clientY - r.top) / G.cssScale];
}

let lastClick = { id: null, time: 0 };
function clickScene(e, right) {
  if (G.mode !== 'play') return undefined;
  if (G.busy) return skipLine();
  const [x, y] = stagePoint(e);
  const spot = spotAt(x + G.cam, y);
  hover(spot);
  if (right) return spot ? act(spot.def, spot) : setVerb(null);
  if (spot) {
    if ((G.verb === 'use' || G.verb === 'give') && G.item) return act(G.verb, spot, G.item);
    if (G.verb === 'give') return setVerb(null);
    const again = !G.verb && lastClick.id === spot.id && performance.now() - lastClick.time < 550;
    lastClick = { id: spot.id, time: performance.now() };
    if (again) return act(spot.def, spot);
    return act(G.verb || 'walk', spot);
  }
  if (G.verb) return setVerb(null);
  G.action++;
  dropHold(S.active);
  const room = ROOMS[active().room];
  active().run = e.detail > 1;
  return walkTo(active(), clamp(x + G.cam, room.minX, room.maxX), clamp(y, 354, 408)).then(() => {
    active().run = false;
  });
}

const inOtherRoom = k => `${NAMES[k]} is in the other room. My arms are good, but not that good.`;

async function switchKid(k) {
  if (G.mode !== 'play') return undefined;
  if (G.busy) return skipLine();
  if (G.verb === 'give' && G.item && k !== S.active) {
    if (actors[k].room === active().room) return act('give', kidSpot(k), G.item);
    G.busy = true;
    await say(S.active, inOtherRoom(k));
    G.busy = false;
    return setVerb(null);
  }
  if (k === S.active || (S.team && !S.team.includes(k))) return undefined;
  G.action++;
  const from = active();
  if (from.target) {
    from.target.resolve(false);
    from.target = null;
    from.walk = null;
  }
  const moved = from.room !== actors[k].room;
  S.active = k;
  Sound.play('swap');
  if (moved) {
    snapCam();
    G.fade = 1;
    fadeTo(0);
  }
  G.hover = null;
  setVerb(null);
  renderInventory();
  return undefined;
}

function choose(options) {
  G.fast = false;
  return new Promise(resolve => {
    const box = $('choices');
    box.replaceChildren(...options.map((o, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = o;
      b.style.setProperty('--voice', VOICE[S.active]);
      b.onclick = () => {
        Sound.play('ui');
        box.hidden = true;
        $('controls').hidden = false;
        resolve(i);
      };
      return b;
    }));
    $('controls').hidden = true;
    box.hidden = false;
  });
}

async function converse(k, build) {
  for (;;) {
    const options = build();
    const o = options[await choose(options.map(q => q.say))];
    await say(k, o.say);
    if (o.then) await o.then();
    if (o.end) return true;
  }
}

function frame(dt) {
  G.t += dt / 1000;
  updateIdle();
  for (const a of Object.values(actors)) moveActor(a, dt);
  G.jobs = G.jobs.filter(j => {
    const done = j.update(dt);
    if (done) j.resolve();
    return !done;
  });
  showSkip();
  if (G.mode !== 'title') {
    const goal = camGoal();
    G.cam = G.fast ? goal : G.cam + (goal - G.cam) * Math.min(1, dt * 0.0042);
  }
}

let lastTime = 0;
function loop(now) {
  if ((G.mode === 'play') !== (G.layoutMode === 'play')) resize();
  const dt = Math.min(50, now - lastTime);
  lastTime = now;
  if ($('settingsMenu').hidden) frame(dt);
  render();
  requestAnimationFrame(loop);
}

function setUpUi() {
  $('verbs').replaceChildren(...VERBS.map(([id, label, key]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'verb';
    b.dataset.verb = id;
    b.textContent = label;
    b.title = `Key: ${key.toUpperCase()}`;
    b.onclick = () => {
      if (G.busy) return skipLine();
      Sound.play('ui');
      return setVerb(G.verb === id ? null : id);
    };
    return b;
  }));
  $('kids').replaceChildren(...KIDS.map((k, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kid';
    b.dataset.kid = k;
    b.title = `Key: ${i + 1}`;
    b.style.setProperty('--voice', VOICE[k]);
    const cv = document.createElement('canvas');
    cv.dataset.w = 78;
    cv.dataset.h = 88;
    const name = document.createElement('span');
    name.textContent = NAMES[k];
    b.append(cv, name);
    paintCanvas(cv, (c, w, h) => at(c, w / 2 + 1, h / 2 + 8, () => drawPortraitHead(c, k, { t: 1, lookX: 0.2 }), 0.86));
    b.onclick = () => switchKid(k);
    return b;
  }));
  addEventListener('pointerdown', noteInput, true);
  addEventListener('keydown', noteInput, true);
  sceneCanvas.addEventListener('click', e => clickScene(e, false));
  sceneCanvas.addEventListener('contextmenu', e => {
    e.preventDefault();
    clickScene(e, true);
  });
  sceneCanvas.addEventListener('mousemove', e => {
    if (G.mode !== 'play' || G.busy) return;
    const [x, y] = stagePoint(e);
    const h = spotAt(x + G.cam, y);
    if ((h && h.id) !== (G.hover && G.hover.id)) hover(h);
  });
  $('useHint').onclick = () => {
    closeSettings();
    giveHint();
  };
  const setSwitch = (id, on) => {
    $(id).classList.toggle('off', !on);
    $(id).setAttribute('aria-pressed', String(on));
    $(id).querySelector('small').textContent = on ? 'On' : 'Off';
  };
  const showLook = () => {
    setSwitch('spots', G.spots);
    setSwitch('retro', G.retro);
    setSwitch('music', !Sound.musicOff);
    setSwitch('sounds', !Sound.soundsOff);
  };
  const saveLook = () => {
    try {
      localStorage.setItem(LOOK_KEY, JSON.stringify({ spots: G.spots, retro: G.retro }));
    } catch {
      return undefined;
    }
    return undefined;
  };
  try {
    Object.assign(G, JSON.parse(localStorage.getItem(LOOK_KEY)) || {});
  } catch {
    localStorage.removeItem(LOOK_KEY);
  }
  showLook();
  $('spots').onclick = () => {
    G.spots = !G.spots;
    saveLook();
    showLook();
  };
  $('retro').onclick = () => {
    G.retro = !G.retro;
    saveLook();
    showLook();
    resize();
  };
  $('music').onclick = () => {
    Sound.toggle();
    showLook();
  };
  $('sounds').onclick = () => {
    Sound.toggleSounds();
    showLook();
  };
  const labelVoices = () => setSwitch('voices', Voice.on);
  $('voices').onclick = () => {
    Voice.toggle();
    labelVoices();
  };
  labelVoices();
  addEventListener('keydown', e => {
    if (!$('settingsMenu').hidden) {
      if (e.key === 'Escape') {
        if (menu.page === 'settings') closeSettings();
        else menuBack();
      }
      return;
    }
    if (e.key === 'Escape' && G.busy) return skipSequence();
    if (G.mode !== 'play' || e.metaKey || e.ctrlKey) return;
    const key = e.key.toLowerCase();
    if (key === 'escape') return skipSequence();
    if (G.busy) {
      if (key === '.' || (key === ' ' && $('choices').hidden)) skipLine();
      return;
    }
    if (DEBUG && IDLE_KEYS[key]) return playIdleMove(IDLE_KEYS[key]);
    const v = VERBS.find(q => q[2] === key);
    if (v) setVerb(v[0]);
    if (['1', '2', '3'].includes(key)) switchKid(KIDS[key - 1]);
    if (key === 'h') giveHint();
    if (key === 'm') openMap();
  });
  addEventListener('resize', resize);
  if (window.visualViewport) visualViewport.addEventListener('resize', resize);
}

async function cutscene(fn) {
  G.busy = true;
  G.cutscene = true;
  updateUi();
  try {
    await fn();
  } finally {
    G.fast = false;
    G.cutscene = false;
    G.camTarget = null;
    G.busy = false;
    setVerb(null);
    renderInventory();
  }
}

const CHAPTER_NAMES = { 1: 'King of the Bucket', 2: 'The Morning', 3: 'Hide and Seek' };
const CHAPTERS = {
  1: { state: () => freshState(), actors: () => freshActors(), intro: () => intro() },
  2: { state: () => freshState2(), actors: () => freshActors2(), intro: () => intro2() },
  3: { state: () => freshState3(), actors: () => freshActors3(), intro: () => intro3() },
};

async function showChapterCard(chapter) {
  G.fade = 1;
  const card = { chapter, alpha: 0 };
  G.chapterCard = card;
  try {
    await tween(700, q => {
      card.alpha = q;
    });
    await wait(1600);
    await tween(600, q => {
      card.alpha = 1 - q;
    });
  } finally {
    if (G.chapterCard === card) G.chapterCard = null;
  }
}

function drawChapterCard(c) {
  const { chapter, alpha } = G.chapterCard;
  c.save();
  c.globalAlpha = alpha;
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.font = `bold 30px ${FONT}`;
  c.lineWidth = 7;
  c.strokeStyle = INK;
  c.strokeText(`Chapter ${chapter}`, 480, 190);
  c.fillStyle = '#9df0dc';
  c.fillText(`Chapter ${chapter}`, 480, 190);
  c.font = '900 66px "Arial Black",Impact,sans-serif';
  c.lineWidth = 12;
  c.strokeText(CHAPTER_NAMES[chapter], 480, 268);
  c.fillStyle = lin(c, 0, 230, 0, 270, '#fffbc0', '#ffd23e', '#ff7a2f', '#f0335e');
  c.fillText(CHAPTER_NAMES[chapter], 480, 268);
  c.restore();
}

function startGame(withIntro, chapter = 1, withCard = true) {
  S = CHAPTERS[chapter].state();
  actors = CHAPTERS[chapter].actors();
  Object.assign(G, { mode: 'play', chapterCard: null, cam: 0, fade: 0, zoom: null, outro: null, flying: null, viewRoom: null, verb: null, item: null, speech: null, shake: 0 });
  $('title').hidden = true;
  $('ending').hidden = true;
  $('ending').className = '';
  $('panel').hidden = false;
  $('tools').hidden = false;
  resize();
  renderInventory();
  updateUi();
  Sound.start();
  Voice.unlock();
  if (!withIntro) return undefined;
  return cutscene(async () => {
    if (withCard) await showChapterCard(chapter);
    await CHAPTERS[chapter].intro();
  });
}

const SAVE_SLOTS = [1, 2, 3, 4, 5];
const ROOM_LABELS = { living: 'living room', bath: 'bathroom', kids: "kids' room", dadbath: "Dad's bathroom", kitchen: 'kitchen', landing: 'landing', hall: 'hall' };
const slotKey = n => `king-of-the-bucket-slot-${n}`;
const readSlot = n => JSON.parse(localStorage.getItem(slotKey(n)) || 'null');
const AUTOSAVE_KEY = 'king-of-the-bucket-autosave';
const menu = { page: 'settings', fromTitle: false, slot: null };
const readAutosave = () => JSON.parse(localStorage.getItem(AUTOSAVE_KEY) || 'null');

const TEST = new URLSearchParams(location.search).has('test');
const DEBUG = new URLSearchParams(location.search).has('debug');

function autosave() {
  if (TEST || G.mode !== 'play' || G.busy) return;
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ name: 'Autosave', S, actors, time: Date.now() }));
}

const savedAt = saved => new Date(saved.time).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const savedRoom = saved => {
  const room = saved.actors[saved.S.active].room;
  return ROOM_LABELS[room] || room;
};

function describeSlot(saved) {
  return `Chapter ${saved.S.chapter} · ${NAMES[saved.S.active]} · ${savedRoom(saved)} · ${savedAt(saved)}`;
}

function slotCard(saved, onclick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'save-card';
  b.classList.toggle('empty', !saved);
  const name = document.createElement('b');
  const text = document.createElement('span');
  text.append(name);
  b.append(text);
  if (saved) {
    name.textContent = saved.name;
    const where = document.createElement('small');
    where.textContent = `Chapter ${saved.S.chapter} · ${savedRoom(saved)}`;
    const when = document.createElement('small');
    when.textContent = savedAt(saved);
    text.append(where, when);
  } else name.textContent = '+ Empty slot';
  b.onclick = onclick;
  return b;
}

function saveNameEditor(n, saved) {
  const box = document.createElement('div');
  box.className = 'save-card editing';
  const label = document.createElement('label');
  label.htmlFor = 'saveName';
  label.textContent = saved ? `Save over "${saved.name}" as:` : 'Give your save a name:';
  const input = document.createElement('input');
  input.id = 'saveName';
  input.maxLength = 40;
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.value = saved ? saved.name : '';
  input.placeholder = defaultSaveName();
  const save = document.createElement('button');
  save.type = 'button';
  save.className = 'primary';
  save.textContent = 'Save';
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = 'Cancel';
  const submit = () => saveGame(n, input.value.trim() || defaultSaveName());
  const close = () => {
    menu.slot = null;
    renderMenu();
  };
  save.onclick = submit;
  cancel.onclick = close;
  input.onkeydown = e => {
    if (e.key === 'Enter') submit();
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  };
  const row = document.createElement('div');
  row.className = 'name-row';
  row.append(input, save, cancel);
  box.append(label, row);
  return box;
}

function saveCard(n) {
  const saved = readSlot(n);
  if (menu.slot === n) return saveNameEditor(n, saved);
  return slotCard(saved, () => {
    menu.slot = n;
    renderMenu();
    $('saveName').focus();
    $('saveName').select();
  });
}

function defaultSaveName() {
  return `${NAMES[S.active]} in the ${ROOM_LABELS[actors[S.active].room] || 'house'}`;
}

function renderMenu() {
  $('settingsPage').hidden = menu.page !== 'settings';
  $('savePage').hidden = menu.page !== 'save';
  $('loadPage').hidden = menu.page !== 'load';
  $('resumePage').hidden = menu.page !== 'resume';
  $('mapPage').hidden = menu.page !== 'map';
  if (menu.page === 'map') renderMap();
  if (menu.page === 'resume') $('resumeInfo').textContent = describeSlot(readAutosave());
  if (menu.page === 'settings') {
    $('openSave').disabled = G.mode !== 'play' || G.busy;
    $('openLoad').disabled = !SAVE_SLOTS.some(readSlot) || (G.busy && G.mode !== 'title');
    $('newGame').hidden = G.mode === 'title';
    $('newGame').disabled = G.busy;
    $('settingsTitle').textContent = G.mode === 'title' ? 'Settings' : 'Paused';
    $('closeSettings').textContent = G.mode === 'title' ? 'Back' : 'Back to the game ▶';
    $('openSave').hidden = G.mode === 'title';
    labelTile('newGame', 'New game', '');
    $('newGame').dataset.armed = '';
    const left = hintsLeft();
    $('useHint').hidden = G.mode === 'title';
    $('useHint').disabled = G.busy || left <= 0;
    labelTile('useHint', 'Hint', left > 0 ? `${left} left` : `Next in ${minutesUntilNextHint()} min`);
  }
  if (menu.page === 'save') {
    $('saveSlots').replaceChildren(...SAVE_SLOTS.map(saveCard));
  }
  if (menu.page === 'load') {
    const saved = SAVE_SLOTS.map(n => [n, readSlot(n)]).filter(([, s]) => s).sort((x, y) => y[1].time - x[1].time);
    $('loadSlots').replaceChildren(...saved.map(([n, s]) => slotCard(s, () => loadGame(n))));
  }
}

function labelTile(id, label, note) {
  $(id).querySelector('span').textContent = label;
  $(id).querySelector('small').textContent = note;
}

function showMenu(page, fromTitle = false) {
  Object.assign(menu, { page, fromTitle, slot: null });
  if ($('settingsMenu').hidden) Voice.hold(true);
  $('settingsMenu').hidden = false;
  renderMenu();
}

function menuBack() {
  if (menu.fromTitle || menu.page === 'map') return closeSettings();
  return showMenu('settings');
}

function showSaveButtons() {
  $('continue').hidden = !SAVE_SLOTS.some(readSlot);
}

function openSettings() {
  showMenu('settings');
}

function closeSettings() {
  if (!$('settingsMenu').hidden) Voice.hold(false);
  $('settingsMenu').hidden = true;
}

function saveGame(n, name) {
  if (G.mode !== 'play' || G.busy) return;
  localStorage.setItem(slotKey(n), JSON.stringify({ name, S, actors, time: Date.now() }));
  Sound.play('pick');
  showSaveButtons();
  menu.slot = null;
  renderMenu();
  const card = $('saveSlots').children[SAVE_SLOTS.indexOf(n)];
  card.classList.add('saved');
  card.querySelector('b').textContent = 'Saved!';
  setTimeout(closeSettings, 700);
}

function loadGame(n) {
  restoreGame(readSlot(n));
}

function restoreGame(saved) {
  if (!saved) return;
  closeSettings();
  startGame(false, saved.S.chapter);
  S = Object.assign(CHAPTERS[saved.S.chapter].state(), saved.S);
  actors = saved.actors;
  for (const a of Object.values(actors)) Object.assign(a, { walk: null, target: null, spinning: false, hold: null });
  renderInventory();
  updateUi();
  snapCam();
}

async function packCode(text, stream) {
  const piped = new Blob([text]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(piped).arrayBuffer());
}

async function copySaveCode() {
  const bytes = await packCode(JSON.stringify({ S, actors }), new CompressionStream('deflate-raw'));
  const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  $('saveCodeText').value = code;
  $('saveCodeText').select();
  navigator.clipboard?.writeText(code).catch(() => {});
  $('copyCode').textContent = 'Copied!';
  setTimeout(() => ($('copyCode').textContent = 'Copy code'), 1200);
}

async function loadSaveCode() {
  const code = $('saveCodeText').value.trim().replace(/-/g, '+').replace(/_/g, '/');
  try {
    const bytes = Uint8Array.from(atob(code), ch => ch.charCodeAt(0));
    const json = new TextDecoder().decode(await packCode(bytes, new DecompressionStream('deflate-raw')));
    restoreGame(JSON.parse(json));
  } catch {
    $('loadCode').textContent = 'Bad code';
    setTimeout(() => ($('loadCode').textContent = 'Load code'), 1200);
  }
}

function newGame() {
  const b = $('newGame');
  if (!b.dataset.armed) {
    b.dataset.armed = 'yes';
    labelTile('newGame', 'Sure?', 'Unsaved progress is lost');
    return;
  }
  closeSettings();
  Voice.stop();
  localStorage.removeItem(AUTOSAVE_KEY);
  Object.assign(G, { mode: 'title', busy: false, cutscene: false, outro: null, zoom: null, flying: null, viewRoom: null, speech: null, fade: 0, verb: null, item: null, camTarget: null });
  $('panel').hidden = true;
  $('tools').hidden = true;
  $('ending').hidden = true;
  $('title').hidden = false;
  showSaveButtons();
  resize();
}

function boot() {
  setUpUi();
  $('settings').onclick = openSettings;
  $('titleSettings').onclick = openSettings;
  $('chapter2').hidden = !DEBUG;
  $('chapter3').hidden = !DEBUG;
  $('saveCode').hidden = !DEBUG;
  $('copyCode').onclick = copySaveCode;
  $('loadCode').onclick = loadSaveCode;
  $('pocketPrev').onclick = () => scrollPocket(-1);
  $('pocketNext').onclick = () => scrollPocket(1);
  $('inventory').addEventListener('scroll', updatePocketArrows);
  $('skip').onclick = skipSequence;
  $('closeSettings').onclick = closeSettings;
  $('newGame').onclick = newGame;
  $('continue').onclick = () => showMenu('load', true);
  $('openSave').onclick = () => showMenu('save');
  $('resumeGo').onclick = () => restoreGame(readAutosave());
  $('resumeNew').onclick = () => {
    localStorage.removeItem(AUTOSAVE_KEY);
    closeSettings();
  };
  setInterval(autosave, 2000);
  addEventListener('pagehide', autosave);
  if (!TEST && readAutosave()) showMenu('resume', true);
  $('openLoad').onclick = () => showMenu('load');
  for (const b of document.querySelectorAll('#settingsMenu .back')) b.onclick = menuBack;
  $('settingsMenu').onclick = e => {
    if (e.target === $('settingsMenu')) closeSettings();
  };
  showSaveButtons();
  resize();
  $('start').onclick = () => startGame(true);
  $('chapter2').onclick = () => startGame(true, 2);
  $('chapter3').onclick = () => startGame(true, 3);
  $('next').onclick = () => startGame(true, 2, false);
  $('again').onclick = () => startGame(S.chapter !== 1, S.chapter);
  requestAnimationFrame(loop);
}
