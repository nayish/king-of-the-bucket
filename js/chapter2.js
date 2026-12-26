const freshState2 = () => ({
  chapter: 2, active: 'alma', bare: true, foam: false, seen: {}, ended: false, holder: null,
  toothUnder: false, coin: 'none', dark: false, fairy: false, wings: false, dadDown: false,
  gumball: 'shoes', crank: 0, spinner: 'toybox', toybox: false, fan: 'shoes', fanAngle: 0, fanSpeed: 0,
  omerShoes: false, bottle: 'basket', fridge: false, milk: 'fridge', lunches: 'fridge', cheerios: 'top',
  negevFed: false, negevBottle: false, negevShoes: false, rooms: 0, shouts: 0,
  bookcase: false, bookcaseOpen: 0, usedPassage: false, pen: 'vacuum', vacuumSpin: 0, slip: 'counter',
  cat: 'bag', catFood: 'pantry', pantry: false, laundry: 'stairs', laundryFly: 0, sock: false,
  stool: 'bath', flashlight: 'toybox', pantryLit: false, keys: 'cat', fridgeLocked: true,
  umbrella: 'stand', string: 'snapped', glasses: 'none', dadPen: false, dadGlasses: false,
  usedChute: false, songAsked: false, knowsSong: false, minute: 8, tasksDone: 0,
  jamOpen: false, batteries: 'robot', showerOpen: false, flashlightOn: false, bottleClean: false, milkWarm: false, bread: 'pantry', jam: 'fridge', doorUnlocked: false,
});

const freshActors2 = () => ({
  alma: newActor('alma', 'kids', 300, 378, ['phone']),
  omer: newActor('omer', 'kids', 410, 366),
  yanai: newActor('yanai', 'kids', 760, 384, ['tooth']),
  negev: newActor('negev', 'kitchen', 880, 372),
  dad: newActor('dad', 'dadbath', 520, 372),
  mom: newActor('mom', 'away', 0, 380),
});

const DAD_TEE = '#83808f';
const DAD_SKIN = '#b87a54';
const PAJAMAS = '#6a7fc4';
let fanDrawnAt = 0;

function drawHalfBeard(c) {
  c.save();
  c.globalAlpha = 0.62;
  path(c, 'M-26,6 C-18,12 -8,10 -2,12 L4,14 L4,39 C-4,40 -11,37 -15,33 C-21,26 -25,17 -26,6Z', '#2f2329', null);
  c.restore();
  for (const [x, y] of [[-20, 16], [-14, 22], [-8, 28], [-16, 12], [-6, 18], [-2, 34], [-22, 22], [-10, 34]]) oval(c, x, y, 1.1, 1.1, '#1a1216', null);
}

function drawShaver(c, buzz) {
  at(c, Math.sin(buzz * 90) * 0.8, 0, () => {
    path(c, 'M-6,-16 C-6,-22 6,-22 6,-16 L5,16 C5,20 -5,20 -5,16Z', lin(c, -6, 0, 6, 0, '#3a3f4a', '#6a7280', '#3a3f4a'), INK, 2);
    path(c, 'M-9,-24 L9,-24 L8,-16 L-8,-16Z', '#cfd6e8', INK, 1.8);
    for (const x of [-5, 0, 5]) line(c, [x, -23, x, -18], '#8a93a8', 1);
    oval(c, 0, 2, 2.4, 2.4, '#58d060', null);
  });
  for (const f of [-1, 1]) line(c, [f * 12, -26, f * 16, -30, f * 13, -34], 'rgba(255,255,255,.8)', 1.6);
}

function drawFairyWings(c, flap) {
  for (const f of [-1, 1]) {
    at(c, 0, 0, () => {
      oval(c, 42, -20, 38, 21, 'rgba(255,176,230,.78)', INK, 2.2, -0.45);
      oval(c, 34, 22, 27, 15, 'rgba(196,176,255,.78)', INK, 2.2, 0.5);
      line(c, [10, -4, 44, -22, 70, -30], 'rgba(255,255,255,.75)', 2);
      line(c, [10, 6, 34, 20, 52, 26], 'rgba(255,255,255,.7)', 1.8);
      for (const [x, y] of [[50, -28], [62, -14], [36, 26], [26, -14]]) oval(c, x, y, 1.8, 1.8, '#fff', null);
    }, f, 1, f * flap);
  }
  oval(c, 0, 0, 7, 7, '#ff7ab8', INK, 2);
}

function drawTiara(c) {
  poly(c, [-17, -44, -13, -62, -5, -51, 3, -67, 11, -51, 19, -62, 22, -44], '#ffd23e', INK, 2);
  oval(c, 3, -51, 3.6, 3.6, '#ff5fa2', INK, 1.4);
}

function drawDadFairy(c, s) {
  const bob = s.walk == null ? Math.sin(s.t * 2) : -Math.abs(Math.cos(s.walk)) * 4;
  at(c, 0, -146 + bob, () => drawFairyWings(c, Math.sin(s.t * 10) * 0.12));
  const foot = feet(s, 24);
  for (const [key, hx] of [['b', 10], ['a', -10]]) {
    const [fx, fy, rot] = foot[key];
    limb(c, [hx, -96 + bob, (hx + fx) / 2 + 4, -50, fx, fy - 8], 18, PAJAMAS);
    at(c, fx + 4, fy - 3, () => {
      oval(c, 0, 0, 15, 7.5, '#ffb3d1', INK, 2.2);
      oval(c, -9, -7, 3.5, 6, '#ffb3d1', INK, 1.8, -0.3);
      oval(c, -3, -8, 3.5, 6, '#ffb3d1', INK, 1.8, 0.2);
    }, 1, 1, rot);
  }
  c.save();
  c.translate(0, bob);
  const wave = Math.sin(s.t * 6) * 6;
  if (s.full) {
    drawArm(c, 24, -158, 54, -196 + wave, 8, DAD_TEE);
    line(c, [58, -200 + wave, 74, -252 + wave], '#fff', 4);
    line(c, [58, -200 + wave, 74, -252 + wave], INK, 1.4);
    at(c, 76, -258 + wave, () => {
      glow(c, 0, 0, 26, 'rgba(255,240,140,.7)');
      poly(c, [0, -12, 3.5, -4, 12, -4, 5, 2, 8, 11, 0, 5, -8, 11, -5, 2, -12, -4, -3.5, -4], '#ffe14d', INK, 1.8);
    }, 1, 1, s.t * 2);
  } else {
    drawArm(c, 24, -156, 40, -104, 8, DAD_TEE);
  }
  limb(c, [2, -166, 2, -178], 16, DAD_SKIN);
  path(c, 'M-16,-170 C-30,-168 -32,-156 -32,-146 L-30,-92 C-10,-84 12,-84 32,-92 L31,-146 C31,-158 28,-168 16,-170 Q0,-160 -16,-170Z', DAD_TEE);
  if (s.full) {
    poly(c, [-36, -100, 36, -100, 58, -70, 46, -77, 36, -66, 24, -75, 12, -64, 0, -75, -12, -64, -24, -75, -36, -66, -46, -77, -58, -70], '#ff9ccf', INK, 2.2);
    poly(c, [-32, -104, 32, -104, 46, -84, 34, -89, 22, -80, 10, -89, -2, -80, -14, -89, -26, -80, -38, -88, -46, -84], '#ffc9e6', INK, 2);
  }
  at(c, 2, -204, () => {
    drawDadHead(c, { ...s, alarm: false, awake: true, shaven: true });
    drawHalfBeard(c);
    if (s.full) drawTiara(c);
    if (s.sock) drawSock(c);
  }, 1.08);
  const reach = s.pose === 'reach';
  const hand = reach ? [46, -88] : [-40, -104];
  drawArm(c, -24, -156, hand[0], hand[1], reach ? 6 : -8, DAD_TEE);
  if (s.full && !reach) at(c, hand[0] - 2, hand[1] - 14, () => drawShaver(c, s.t), 0.9, 0.9, -0.2);
  c.restore();
}

function drawFairyDad(c, a) {
  const k = depth(a.y);
  if (S.dark) glow(c, a.x, a.y - 150 * k, 210, 'rgba(255,170,230,.6)');
  oval(c, a.x, a.y + 2, 36 * k, 7 * k, 'rgba(30,5,30,.4)', null);
  at(c, a.x, a.y, () => drawDadFairy(c, { ...stateOf(a, G.t), full: S.fairy, sock: S.sock }), k * a.face, k);
  if (S.fairy && S.dark) {
    for (let i = 0; i < 9; i++) {
      const q = (G.t * 0.6 + i / 9) % 1;
      const x = a.x + Math.sin(i * 2.3 + G.t) * 70;
      const y = a.y - 40 - q * 260;
      c.save();
      c.globalAlpha = Math.sin(q * Math.PI);
      poly(c, [x, y - 6, x + 2, y - 2, x + 6, y, x + 2, y + 2, x, y + 6, x - 2, y + 2, x - 6, y, x - 2, y - 2], '#fff6b0', null);
      c.restore();
    }
  }
}

function drawDadBack(c, t) {
  const stroke = Math.sin(t * 7);
  for (const f of [-1, 1]) {
    limb(c, [f * 10, -96, f * 12, -50, f * 14, -6], 18, PAJAMAS);
    oval(c, f * 14, -3, 13, 7, '#ffb3d1', INK, 2.2);
  }
  for (let y = -88; y < -10; y += 14) {
    line(c, [-18, y, -4, y + 2], 'rgba(255,255,255,.35)', 2);
    line(c, [4, y + 2, 20, y], 'rgba(255,255,255,.35)', 2);
  }
  drawArm(c, -26, -156, -50, -112, -6, DAD_TEE);
  path(c, 'M-16,-170 C-30,-168 -32,-156 -32,-146 L-30,-92 C-10,-84 12,-84 32,-92 L31,-146 C31,-158 28,-168 16,-170 Q0,-174 -16,-170Z', DAD_TEE);
  line(c, [0, -160, 2, -128, 0, -96], 'rgba(40,20,60,.25)', 3);
  if (S.wings) at(c, 0, -142, () => drawFairyWings(c, Math.sin(t * 3) * 0.06));
  limb(c, [2, -166, 2, -180], 16, DAD_SKIN);
  at(c, 26, -200 + stroke * 4, () => drawShaver(c, t), 0.9, 0.9, 0.15);
  drawArm(c, 26, -158, 22, -194 + stroke * 4, 34, DAD_TEE);
  at(c, 2, -204, () => {
    for (const f of [-1, 1]) oval(c, f * 30, 4, 6, 9, '#dda074', INK, 2.4);
    path(c, 'M-14,22 C-8,34 12,34 18,22 L16,40 L-12,40Z', DAD_SKIN, null);
    path(c, 'M-29,-6 C-31,-46 31,-48 31,-6 C31,14 22,28 2,30 C-18,28 -29,14 -29,-6Z', '#2f2329');
    line(c, [-20, -30, -14, -10, -16, 10], '#8d8790', 2);
    line(c, [18, -30, 14, -6, 18, 12], '#8d8790', 1.8);
  }, 1.08);
  for (let i = 0; i < 18; i++) {
    const q = (t * 0.75 + i / 18) % 1;
    const side = i % 2 ? 1 : -1;
    const x = side * (32 + q * (54 + (i % 5) * 14));
    const y = -186 - Math.sin(q * Math.PI) * (22 + (i % 3) * 10) + q * q * 150;
    c.save();
    c.globalAlpha = 1 - q * 0.5;
    line(c, [x, y, x + side * 4, y + 2 + (i % 2) * 2], '#2f2329', 2.2);
    c.restore();
  }
}

function drawFoggedMirror(c, t) {
  c.save();
  c.beginPath();
  c.rect(414, 48, 216, 160);
  c.clip();
  c.fillStyle = lin(c, 0, 48, 0, 208, '#eef6f8', '#dce9ee', '#e8f1f4');
  c.fillRect(414, 48, 216, 160);
  for (let i = 0; i < 7; i++) {
    const x = 426 + ((i * 53) % 196);
    const y = 60 + ((i * 37) % 120);
    glow(c, x, y + Math.sin(t * 0.5 + i) * 4, 46, 'rgba(255,255,255,.75)');
  }
  for (const [x, y, len] of [[440, 92, 44], [598, 70, 70], [522, 132, 52], [470, 150, 40]]) {
    line(c, [x, y, x + 1, y + len], 'rgba(150,180,195,.45)', 2.4);
    oval(c, x + 1, y + len, 2.4, 3, 'rgba(150,180,195,.6)', null);
  }
  at(c, 560, 108, () => {
    oval(c, 0, 0, 22, 22, null, 'rgba(120,160,180,.55)', 3);
    oval(c, -7, -6, 2.5, 2.5, 'rgba(120,160,180,.6)', null);
    oval(c, 7, -6, 2.5, 2.5, 'rgba(120,160,180,.6)', null);
    path(c, 'M-11,6 C-6,14 6,14 11,6', null, 'rgba(120,160,180,.55)', 3);
  }, 1, 1, -0.08);
  c.restore();
  poly(c, [414, 48, 630, 48, 630, 208, 414, 208], null, INK, 2.5);
}

const MUTTERS = [
  () => S.glasses !== 'none' && !S.dadGlasses && 'Where are my glasses? I cannot see a thing. Not that the mirror helps.',
  () => S.keys === 'cat' && 'Where did I put my keys? The cat was playing with something shiny...',
  () => 'Hmm hmm hmmm... la la laaa...',
  () => 'I hope they are ready in there...',
  () => 'Missed a spot. Classic.',
  () => 'Who fogged up the mirror? ...Oh. Me.',
  () => 'Seven thirty. Seven thirty. Seven thirty...',
  () => 'Ow. Ow. Okay, that one was my fault.',
  () => S.wings && 'Why is my back so... floaty today?',
  () => 'Note to self: buy a new shaver. And a new face.',
  () => !S.omerShoes && 'I bet Omer cannot find his shoes again...',
  () => S.wings && 'Why do my pyjamas smell like glitter?',
  () => 'Is this a beard or a mustache now? Hard to tell.',
  () => 'Nobody be on the phone in the morning...',
];

function drawMutter(c, t) {
  if (G.speech || G.cutscene || S.dark || G.mode !== 'play') return;
  const phase = t % 6.5;
  if (phase > 3.2) return;
  const lines = MUTTERS.map(m => m()).filter(Boolean);
  const text = lines[Math.floor(t / 6.5) % lines.length];
  c.save();
  c.font = `italic bold 17px ${FONT}`;
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.globalAlpha = Math.min(1, phase * 4, (3.2 - phase) * 4);
  c.lineWidth = 6;
  c.strokeStyle = '#14071f';
  const rows = wrap(c, text, 280);
  rows.forEach((r, i) => {
    const y = 100 - (rows.length - 1 - i) * 21;
    c.strokeText(r, 520, y);
    c.fillStyle = VOICE.dad;
    c.fillText(r, 520, y);
  });
  c.restore();
}

function drawHighChair(c, a) {
  const s = {
    ...stateOf(a, G.t), bare: true, cloth: '#6fb7ff',
    hypno: Boolean(S.holder && actors[S.holder].spinning && actors[S.holder].room === 'kitchen'),
    holding: S.negevBottle ? 'milkBottle' : null,
  };
  if (s.hypno) s.blink = false;
  oval(c, a.x, a.y + 2, 62, 9, 'rgba(30,5,30,.35)', null);
  at(c, a.x, a.y, () => {
    for (const f of [-1, 1]) limb(c, [f * 26, -96, f * 54, 0], 6, '#f4f6fb');
    limb(c, [-42, -34, 42, -34], 5, '#f4f6fb');
    path(c, 'M-44,-100 C-50,-172 -40,-228 0,-232 C40,-228 50,-172 44,-100Z', lin(c, -44, 0, 44, 0, '#7fd8c4', '#bff0e0', '#7fd8c4'), INK, 3);
    for (const x of [-18, 0, 18]) oval(c, x, -200 + Math.abs(x) * 0.3, 4, 4, '#fff7c0', null);
    at(c, 0, -134, () => drawNegev(c, s), 0.72, 0.72);
    for (const f of [-1, 1]) {
      limb(c, [f * 10, -98, f * 13, -62], 9, BABY_SKIN);
      if (S.negevShoes) {
        at(c, f * 15, -54, () => drawShoe(c, 0, 0, '#ff6fb0', 0), f * 0.75, 0.75);
        const on = Math.sin(G.t * 8 + f) > 0;
        glow(c, f * 18, -54, 9, on ? 'rgba(255,243,107,.6)' : 'rgba(95,245,228,.6)');
        oval(c, f * 18, -55, 3, 3, on ? '#fff36b' : '#5ff5e4', INK, 0.8);
      } else {
        oval(c, f * 14, -57, 8, 6, BABY_SKIN, INK, 2);
        for (let i = 0; i < 3; i++) oval(c, f * (9 + i * 4), -62, 1.8, 1.8, BABY_SKIN, INK, 1.1);
      }
    }
    path(c, 'M-48,-112 L48,-112 L44,-94 L-44,-94Z', '#9fe3d2', INK, 2.5);
    path(c, 'M-66,-110 C-66,-122 66,-122 66,-110 L60,-100 L-60,-100Z', lin(c, 0, -122, 0, -100, '#ffffff', '#dfe6f5'), INK, 2.5);
    if (S.negevFed) {
      for (const [x, y] of [[-40, -110], [-28, -114], [-12, -108], [20, -112], [36, -109], [48, -113], [8, -115]]) {
        oval(c, x, y, 4, 2.6, '#f2c25c', INK, 1.2);
        oval(c, x, y, 1.4, 0.9, '#8a5a12', null);
      }
    }
  });
}

function planks(c, w, seed, top, mid, bottom) {
  const r = rng(seed);
  c.fillStyle = lin(c, 0, 318, 0, 420, top, mid, bottom);
  c.fillRect(0, 318, w, 102);
  const vp = w / 2;
  for (let i = -8; i < w / 62 + 8; i++) {
    const x = i * 62;
    line(c, [x, 318, vp + (x - vp) * 1.45, 420], 'rgba(80,36,20,.55)', 2);
    for (let j = 0; j < 2; j++) {
      const q = r();
      const px = lerp(x, vp + (x - vp) * 1.45, q);
      line(c, [px, 318 + q * 102, px + 62 * (1 + q * 0.45), 318 + q * 102], 'rgba(80,36,20,.45)', 1.6);
    }
  }
}

function checkerFloor(c, w, dark, light) {
  c.fillStyle = light;
  c.fillRect(0, 318, w, 102);
  const vp = x => w / 2 + (x - w / 2) * 1.6;
  const rows = [318, 334, 356, 384, 420];
  for (let j = 0; j < 4; j++) {
    for (let i = -8; i < w / 56 + 8; i++) {
      if ((i + j) % 2) continue;
      const q = (x, y) => lerp(x, vp(x), (y - 318) / 102);
      poly(c, [q(i * 56, rows[j]), rows[j], q(i * 56 + 56, rows[j]), rows[j], q(i * 56 + 56, rows[j + 1]), rows[j + 1], q(i * 56, rows[j + 1]), rows[j + 1]], dark, null);
    }
  }
}

function skirting(c, w, color) {
  poly(c, [0, 306, w, 306, w, 322, 0, 322], color, INK, 2.5);
}

function morningView(c, x, y, w, h, seed) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.fillStyle = lin(c, 0, y, 0, y + h, '#7cc6ff', '#bfe6ff', '#ffe7b0');
  c.fillRect(x, y, w, h);
  glow(c, x + w * 0.75, y + h * 0.35, h * 0.9, 'rgba(255,240,170,.8)');
  oval(c, x + w * 0.75, y + h * 0.35, h * 0.13, h * 0.13, '#fff6b8', null);
  const r = rng(seed);
  for (let i = 0; i < 3; i++) {
    const cx = x + r() * w;
    const cy = y + 10 + r() * h * 0.3;
    for (const [dx, dy, rr] of [[0, 0, 12], [12, -4, 10], [-12, 2, 9]]) oval(c, cx + dx, cy + dy, rr, rr * 0.7, 'rgba(255,255,255,.9)', null);
  }
  path(c, `M${x},${y + h * 0.75} C${x + w * 0.3},${y + h * 0.55} ${x + w * 0.6},${y + h * 0.65} ${x + w},${y + h * 0.6} L${x + w},${y + h} L${x},${y + h}Z`, '#7fcf6a', null);
  path(c, `M${x},${y + h * 0.85} C${x + w * 0.4},${y + h * 0.75} ${x + w * 0.7},${y + h * 0.8} ${x + w},${y + h * 0.78} L${x + w},${y + h} L${x},${y + h}Z`, '#5cb35a', null);
  c.restore();
}

function sideDoor(c, label, color) {
  poly(c, [14, 326, 18, 72, 130, 66, 138, 326], '#f4e6c8', INK, 3);
  poly(c, [28, 324, 31, 86, 119, 81, 125, 324], lin(c, 0, 80, 0, 324, color, '#7a4a2a'), INK, 3);
  for (const [y0, y1] of [[100, 190], [208, 300]]) poly(c, [40, y1, 41, y0, 108, y0 - 3, 110, y1], null, 'rgba(40,10,20,.45)', 2);
  oval(c, 108, 212, 5, 5, '#ffd15c', INK, 2);
  at(c, 76, 132, () => {
    poly(c, [-30, -14, 30, -16, 31, 14, -29, 15], '#fff6dc', INK, 2);
    c.font = `bold 13px ${FONT}`;
    const fit = Math.min(13, Math.floor((13 * 52) / c.measureText(label).width));
    c.font = `bold ${fit}px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#2b5fc0';
    c.fillText(label, 0, 5);
  }, 1, 1, -0.04);
}

function drawSock(c) {
  at(c, -2, -50, () => {
    path(c, 'M-24,8 C-26,-8 -12,-18 4,-17 C14,-16 20,-11 22,-5 L32,8 C38,17 35,28 24,29 C15,30 11,22 13,15 L11,10 C-1,13 -15,13 -24,8Z', '#fff6dc', INK, 2.2);
    for (const [x0, y0, x1, y1] of [[-16, -10, -18, 10], [-4, -16, -6, 12], [8, -15, 6, 11]]) line(c, [x0, y0, x1, y1], '#e2503f', 3);
    oval(c, 25, 20, 6, 5, '#e2503f', null);
  }, 1, 1, -0.25);
}

function archway(c, x0, x1, wall, floorA, floorB) {
  const mid = (x0 + x1) / 2;
  const arch = `M${x0},322 L${x0},120 Q${x0},62 ${mid},62 Q${x1},62 ${x1},120 L${x1},322Z`;
  path(c, arch, wall);
  c.save();
  c.clip(new Path2D(arch));
  for (let i = 0; i < 6; i++) poly(c, [x0 + i * 30, 290, x0 + i * 30 + 30, 290, x0 + i * 30 + 30, 322, x0 + i * 30, 322], i % 2 ? floorA : floorB, null);
  poly(c, [x0, 62, x0 + 18, 80, x0 + 18, 300, x0, 322], 'rgba(40,10,30,.25)', null);
  poly(c, [x1, 62, x1 - 18, 80, x1 - 18, 300, x1, 322], 'rgba(40,10,30,.18)', null);
  c.restore();
  path(c, arch, null, '#f6efe2', 12);
  path(c, arch, null, INK, 2.5);
}

function drawFrontDoorArt(c) {
  poly(c, [1206, 326, 1210, 56, 1356, 52, 1362, 326], '#f4e6c8', INK, 3);
  poly(c, [1222, 324, 1225, 70, 1342, 66, 1346, 324], lin(c, 0, 66, 0, 324, '#e2503f', '#b8323a'), INK, 3);
  oval(c, 1284, 122, 34, 34, '#fff6e8', INK, 2.5);
  c.save();
  c.beginPath();
  c.arc(1284, 122, 28, 0, TAU);
  c.clip();
  morningView(c, 1254, 92, 60, 60, 41);
  limb(c, [1272, 152, 1272, 126], 2, '#8a8f99');
  poly(c, [1264, 126, 1280, 126, 1280, 114, 1264, 114], '#ffd23e', INK, 1.4);
  c.restore();
  line(c, [1256, 122, 1312, 122], '#fff6e8', 3);
  for (const [y0, y1] of [[170, 236], [250, 312]]) poly(c, [1236, y1, 1237, y0, 1330, y0 - 2, 1332, y1], null, 'rgba(60,10,20,.45)', 2);
  oval(c, 1330, 206, 6, 6, '#ffd15c', INK, 2);
  poly(c, [1226, 330, 1342, 330, 1350, 346, 1218, 346], '#8a5a8c', INK, 2);
  c.font = `bold 13px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#fff6dc';
  c.fillText('BYE!', 1284, 342);
}

function kidsBack(c) {
  const r = rng(55);
  c.fillStyle = lin(c, 0, 0, 0, 320, '#86aee6', '#aecdf2', '#d3e5f7');
  c.fillRect(0, 0, 1300, 330);
  for (let i = 0; i < 80; i++) {
    const x = r() * 1300;
    const y = 20 + r() * 260;
    if (r() > 0.5) {
      for (const [dx, dy, rr] of [[0, 0, 9], [9, -3, 7], [-9, 1, 6]]) oval(c, x + dx, y + dy, rr, rr * 0.7, 'rgba(255,255,255,.32)', null);
    } else {
      poly(c, [x, y - 6, x + 2, y - 2, x + 6, y, x + 2, y + 2, x, y + 6, x - 2, y + 2, x - 6, y, x - 2, y - 2], 'rgba(255,240,160,.5)', null);
    }
  }
  poly(c, [0, 0, 1300, 0, 1300, 12, 0, 16], '#4d6fae');
  planks(c, 1300, 61, '#a8693e', '#cf9058', '#b8784a');
  skirting(c, 1300, '#f6efe2');
  oval(c, 700, 388, 250, 26, '#3b6fb8', INK, 3);
  oval(c, 700, 387, 230, 21, '#ffd23e', null);
  oval(c, 700, 387, 190, 16, '#ff7a9c', null);
  oval(c, 700, 387, 120, 10, '#fff3c4', null);

  sideDoor(c, 'LANDING', '#b5733f');
  poly(c, [152, 140, 184, 139, 185, 194, 153, 195], '#fffdf6', INK, 2.2);
  poly(c, [162, 152, 175, 152, 175, 182, 162, 182], '#e8e2f2', INK, 1.6);
  poly(c, [164, 154, 173, 154, 173, 166, 164, 166], '#fff', INK, 1.4);

  for (const x of [200, 426]) {
    poly(c, [x - 7, 330, x - 7, 40, x + 7, 40, x + 7, 330], lin(c, x - 7, 0, x + 7, 0, '#c98a52', '#e8b178', '#b8763e'), INK, 2.5);
  }
  poly(c, [200, 300, 426, 300, 426, 318, 200, 318], '#b8763e', INK, 2.5);
  path(c, 'M206,272 C260,262 360,262 420,272 L420,302 L206,302Z', '#fff', INK, 2.5);
  path(c, 'M240,268 C300,256 380,258 420,270 L420,304 C360,300 300,302 240,304Z', lin(c, 0, 260, 0, 304, '#5d9de8', '#3f74c4'), INK, 2.5);
  at(c, 330, 286, () => drawItem(c, 'ball'), 0.4);
  oval(c, 222, 268, 20, 9, '#fff', INK, 2);
  poly(c, [200, 140, 426, 140, 426, 156, 200, 156], '#b8763e', INK, 2.5);
  path(c, 'M206,116 C260,106 360,106 420,116 L420,142 L206,142Z', '#fff', INK, 2.5);
  path(c, 'M250,112 C310,100 380,102 420,114 L420,144 C360,140 300,142 250,144Z', lin(c, 0, 100, 0, 144, '#ff9ccf', '#e85a9a'), INK, 2.5);
  for (const [x, y] of [[280, 126], [330, 120], [380, 128]]) path(c, `M${x},${y} C${x - 6},${y - 7} ${x - 12},${y + 1} ${x},${y + 8} C${x + 12},${y + 1} ${x + 6},${y - 7} ${x},${y}Z`, '#fff', null);
  oval(c, 226, 112, 20, 9, '#fff', INK, 2);
  for (let y = 170; y < 300; y += 26) limb(c, [396, y, 420, y], 4, '#e8b178');
  poly(c, [394, 160, 400, 160, 400, 300, 394, 300], '#c98a52', INK, 1.8);
  poly(c, [216, 40, 300, 34, 302, 96, 218, 100], '#fff6dc', INK, 2);
  c.font = `bold 15px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#e2503f';
  at(c, 259, 62, () => c.fillText('ALMA', 0, 0), 1, 1, -0.05);
  c.fillStyle = '#2b5fc0';
  at(c, 259, 86, () => c.fillText('& OMER', 0, 0), 1, 1, -0.05);

  poly(c, [446, 46, 594, 44, 596, 236, 448, 238], '#fff6e8', INK, 3);
  morningView(c, 458, 56, 126, 170, 3);
  line(c, [436, 42, 606, 40], INK, 7);
  line(c, [436, 42, 606, 40], '#d6a060', 3.5);
  for (const [x0, x1] of [[440, 518], [522, 602]]) {
    path(c, `M${x0},44 L${x1},44 C${x1 + 4},120 ${x1 - 6},190 ${x1 + 2},248 L${x0 - 2},250 C${x0 + 4},180 ${x0 - 6},110 ${x0},44Z`, lin(c, x0, 0, x1, 0, '#f6b23a', '#ffd76a', '#e89a2c'), INK, 2.5);
    for (let y = 70; y < 240; y += 34) poly(c, [x0 + 24, y - 5, x0 + 26, y, x0 + 31, y + 1, x0 + 26, y + 3, x0 + 24, y + 8, x0 + 22, y + 3, x0 + 17, y + 1, x0 + 22, y], '#fff3c4', null);
  }

  at(c, 760, 118, () => {
    poly(c, [-62, -52, 62, -54, 63, 52, -61, 54], '#fff6dc', INK, 2.5);
    path(c, 'M-40,40 C-44,10 -30,-10 -6,-14 C-4,-36 26,-40 34,-22 C44,-20 46,-8 38,-4 C30,0 22,-2 14,-2 C18,14 14,30 10,40 L2,40 L0,22 L-14,24 L-18,40Z', '#5cb35a', INK, 2.2);
    oval(c, 24, -24, 3, 3, INK, null);
    line(c, [14, -8, 24, -4], INK, 2);
    limb(c, [4, 4, 12, 10], 3, '#5cb35a');
    c.font = `bold 12px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#e2503f';
    c.fillText('RAWR!', -32, -32);
  }, 1, 1, 0.03);

  poly(c, [612, 196, 640, 192, 642, 320, 614, 322], lin(c, 612, 0, 642, 0, '#5cb35a', '#7fcf6a'), INK, 2.5);
  poly(c, [618, 300, 884, 300, 884, 322, 618, 322], '#4a8f4a', INK, 2.5);
  path(c, 'M622,262 C700,254 820,254 882,262 L882,302 L622,302Z', '#fff', INK, 2.5);
  path(c, 'M700,256 C760,248 840,250 882,260 L882,306 C830,300 760,302 700,306Z', lin(c, 0, 250, 0, 306, '#8fdc7a', '#4fae5a'), INK, 2.5);
  for (let x = 714; x < 880; x += 22) poly(c, [x, 256, x + 8, 244, x + 16, 256], '#ffd23e', INK, 1.6);
  poly(c, [866, 236, 888, 232, 890, 322, 868, 322], lin(c, 866, 0, 890, 0, '#5cb35a', '#7fcf6a'), INK, 2.5);

  poly(c, [892, 232, 1012, 230, 1012, 242, 892, 244], '#e8b178', INK, 2.5);
  for (const x of [898, 998]) poly(c, [x, 242, x + 10, 242, x + 10, 324, x, 324], '#c98a52', INK, 2);
  poly(c, [912, 244, 990, 244, 990, 272, 912, 272], '#d89a5c', INK, 2);
  oval(c, 951, 258, 5, 3, '#ffd15c', INK, 1.6);

  poly(c, [1018, 278, 1114, 276, 1112, 336, 1020, 338], lin(c, 0, 276, 0, 338, '#e2503f', '#b8323a'), INK, 2.5);
  for (const y of [292, 320]) line(c, [1018, y, 1114, y - 1], '#ffd23e', 3);
  c.font = `bold 15px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#fff6dc';
  c.fillText('TOYS', 1066, 312);

  poly(c, [1124, 160, 1188, 158, 1190, 246, 1126, 248], '#c9ced9', INK, 2.5);
  poly(c, [1132, 168, 1182, 166, 1183, 238, 1133, 240], lin(c, 1132, 0, 1182, 0, '#9aa3b8', '#dfe4ee', '#9aa3b8'), INK, 2);
  line(c, [1170, 196, 1170, 212], INK, 5);
  line(c, [1170, 196, 1170, 212], '#ffd15c', 2.5);
  poly(c, [1128, 134, 1186, 132, 1186, 152, 1128, 154], '#fff6dc', INK, 2);
  c.font = `bold 11px ${FONT}`;
  c.fillStyle = '#2b5fc0';
  c.fillText('LAUNDRY', 1157, 147);

  poly(c, [1198, 326, 1200, 52, 1300, 48, 1300, 326], lin(c, 1198, 0, 1300, 0, '#c98a52', '#e8b178'), INK, 3);
  line(c, [1250, 60, 1250, 318], INK, 2.5);
  for (const x of [1240, 1260]) oval(c, x, 190, 4, 6, '#ffd15c', INK, 1.6);
  poly(c, [1204, 52, 1300, 48, 1300, 38, 1204, 42], '#b5733f', INK, 2);
  path(c, 'M1226,326 C1222,310 1234,300 1244,306 L1248,326Z', '#ff9ccf', INK, 2);
  path(c, 'M1262,326 C1266,304 1286,306 1290,326Z', '#49b4e8', INK, 2);

  c.save();
  c.globalCompositeOperation = 'lighter';
  poly(c, [510, 238, 534, 238, 640, 420, 540, 420], lin(c, 0, 238, 0, 420, 'rgba(255,220,140,.4)', 'rgba(255,220,140,.03)'), null);
  c.restore();
  glow(c, 520, 140, 220, 'rgba(255,210,140,.35)');
}

function dadBathBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 330, '#8fd6c8', '#b4e8dc', '#d4f4ec');
  c.fillRect(0, 0, 960, 330);
  for (let y = 4; y < 330; y += 36) line(c, [0, y, 960, y], 'rgba(40,120,110,.3)', 2);
  for (let x = 0; x < 960; x += 36) line(c, [x, 0, x, 330], 'rgba(40,120,110,.3)', 2);
  poly(c, [0, 196, 960, 194, 960, 206, 0, 208], '#2f8a8c', INK, 2);
  checkerFloor(c, 960, '#3f6f9c', '#e8f2fa');
  skirting(c, 960, '#f6efe2');
  sideDoor(c, 'LANDING', '#b5733f');

  poly(c, [180, 60, 320, 58, 322, 184, 182, 186], '#fff6e8', INK, 3);
  morningView(c, 190, 68, 122, 108, 9);
  line(c, [251, 68, 251, 176], '#fff6e8', 5);
  line(c, [190, 122, 312, 122], '#fff6e8', 5);

  poly(c, [404, 40, 638, 38, 640, 216, 406, 218], lin(c, 404, 0, 640, 0, '#c98520', '#ffe08a', '#c98520'), INK, 3);
  for (let x = 424; x < 630; x += 34) {
    glow(c, x, 32, 26, 'rgba(255,240,170,.7)');
    oval(c, x, 32, 8, 8, '#fff8d0', INK, 2);
  }
  poly(c, [376, 236, 666, 234, 668, 250, 374, 252], '#f6f0ff', INK, 2.5);
  poly(c, [384, 250, 660, 248, 656, 330, 388, 332], lin(c, 0, 250, 0, 330, '#5d9de8', '#3f74c4'), INK, 2.5);
  for (const x of [470, 570]) {
    poly(c, [x - 56, 260, x + 40, 259, x + 40, 322, x - 56, 323], null, 'rgba(20,20,60,.4)', 2);
    oval(c, x - 8, 290, 4, 4, '#ffd15c', INK, 1.4);
  }
  path(c, 'M478,234 C480,222 564,222 566,234Z', '#e8f0ff', INK, 2.5);
  path(c, 'M512,226 L512,210 C512,200 530,200 530,212', null, INK, 8);
  path(c, 'M512,226 L512,210 C512,200 530,200 530,212', null, '#cfd6e8', 4);
  at(c, 418, 216, () => {
    path(c, 'M-10,18 L-8,-6 L10,-6 L12,18Z', '#ffd23e', INK, 2);
    for (const [x, col] of [[-3, '#e2503f'], [4, '#49b4e8']]) limb(c, [x, -6, x, -24], 3, col);
  });
  at(c, 621, 218, () => {
    path(c, 'M-10,16 L-10,-14 L10,-14 L10,16Z', lin(c, -10, 0, 10, 0, '#2f5fc4', '#8fb8ff', '#2f5fc4'), INK, 2);
    path(c, 'M-10,-14 C-10,-30 10,-30 10,-14Z', '#e8eef8', INK, 2);
    poly(c, [-10, -2, 10, -2, 10, 6, -10, 6], '#ffffff', INK, 1.2);
    line(c, [-6, 2, 6, 2], '#49b4e8', 2);
  });

  poly(c, [716, 300, 920, 298, 922, 328, 714, 330], lin(c, 0, 298, 0, 330, '#ffffff', '#cfe2ee'), INK, 2.5);
  oval(c, 818, 312, 8, 3, '#7a8ea0', INK, 1.4);
  limb(c, [906, 30, 906, 58, 878, 66], 5, '#cfd6e8');
  path(c, 'M864,62 C866,54 892,54 894,62 L888,72 L870,72Z', '#cfd6e8', INK, 2);
  at(c, 742, 296, () => {
    oval(c, 0, 0, 13, 9, '#ffd23e', INK, 2);
    oval(c, 8, -10, 7, 7, '#ffd23e', INK, 2);
    poly(c, [14, -10, 21, -8, 14, -6], '#ff8a3d', INK, 1.2);
  });
  line(c, [712, 20, 920, 18], INK, 6);
  line(c, [712, 20, 920, 18], '#cfd6e8', 3);
  at(c, 688, 140, () => {
    oval(c, 0, -26, 10, 10, null, INK, 4);
    oval(c, 0, -26, 10, 10, null, '#cfd6e8', 2);
    path(c, 'M-16,-16 L16,-16 L20,40 C10,46 -10,46 -20,40Z', lin(c, 0, -16, 0, 44, '#ff9ccf', '#e85a9a'), INK, 2.2);
  });
  glow(c, 520, 60, 300, 'rgba(255,245,210,.3)');
}

function kitchenBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 320, '#ffcf7a', '#ffe0a0', '#fff0cc');
  c.fillRect(0, 0, 1400, 330);
  for (let x = 0; x < 1400; x += 46) line(c, [x, 0, x, 330], 'rgba(220,140,60,.16)', 14);
  poly(c, [0, 0, 1400, 0, 1400, 12, 0, 16], '#c8643a');
  checkerFloor(c, 1400, '#2f8a8c', '#fff8ea');
  skirting(c, 1400, '#f6efe2');

  sideDoor(c, 'PANTRY', '#c98a52');

  poly(c, [190, 202, 262, 200, 263, 262, 191, 264], '#c9ced9', INK, 2.5);
  poly(c, [198, 210, 256, 208, 257, 254, 199, 256], '#2a2440', INK, 2);
  poly(c, [194, 176, 260, 174, 260, 194, 194, 196], '#fff6dc', INK, 2);
  c.font = `bold 11px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#2b5fc0';
  c.fillText('LAUNDRY', 227, 189);

  poly(c, [452, 40, 540, 38, 540, 156, 452, 158], lin(c, 452, 0, 540, 0, '#5cb3a8', '#7fd0c4'), INK, 2.5);
  poly(c, [690, 38, 786, 40, 786, 158, 690, 156], lin(c, 690, 0, 786, 0, '#5cb3a8', '#7fd0c4'), INK, 2.5);
  for (const x of [520, 708]) oval(c, x, 140, 4, 4, '#ffd15c', INK, 1.6);
  poly(c, [542, 56, 688, 54, 690, 196, 544, 198], '#fff6e8', INK, 3);
  morningView(c, 552, 64, 128, 124, 17);
  line(c, [616, 64, 616, 188], '#fff6e8', 5);
  for (let x = 452; x < 786; x += 14) poly(c, [x, 196, x + 14, 196, x + 14, 236, x, 236], (x / 14) % 2 ? '#ffffff' : '#bfe6f0', 'rgba(60,120,140,.3)', 1);
  poly(c, [444, 236, 794, 234, 796, 250, 442, 252], '#f6f0ff', INK, 2.5);
  poly(c, [450, 250, 790, 248, 786, 330, 454, 332], lin(c, 0, 250, 0, 330, '#5cb3a8', '#3f8f86'), INK, 2.5);
  for (const x of [452, 536, 620, 704]) {
    poly(c, [x + 6, 258, x + 78, 257, x + 78, 322, x + 6, 323], null, 'rgba(20,60,60,.4)', 2);
    oval(c, x + 70, 290, 3.5, 3.5, '#ffd15c', INK, 1.4);
  }
  path(c, 'M570,236 C572,228 650,228 652,236Z', '#cfd6e8', INK, 2);
  path(c, 'M604,230 L604,214 C604,204 624,204 624,216', null, INK, 8);
  path(c, 'M604,230 L604,214 C604,204 624,204 624,216', null, '#cfd6e8', 4);
  at(c, 771, 236, () => {
    path(c, 'M-15,0 L-13,-34 C-13,-40 13,-40 13,-34 L15,0Z', lin(c, -15, 0, 15, 0, '#f6f0ff', '#ffffff', '#d8d0ea'), INK, 2.5);
    path(c, 'M-9,-37 C-9,-46 9,-46 9,-37', '#9fd8ff', INK, 2);
    oval(c, 0, -14, 5, 5, '#5cb3a8', INK, 1.6);
    oval(c, 0, -26, 2.5, 2.5, S.milkWarm ? '#7cf07a' : '#ff8a6a', INK, 1);
  });
  at(c, 724, 234, () => {
    path(c, 'M-20,0 C-24,-30 -14,-42 0,-42 C14,-42 24,-30 20,0Z', lin(c, -20, 0, 20, 0, '#e2503f', '#ff8a6a', '#c43030'), INK, 2.5);
    path(c, 'M18,-28 C34,-30 36,-14 22,-10', null, INK, 4);
    oval(c, 0, -44, 6, 3, INK, null);
  });


  line(c, [1056, 118, 1186, 116], INK, 7);
  line(c, [1056, 118, 1186, 116], '#a86a3a', 4);
  for (const [x, col] of [[1080, '#ff7ab8'], [1122, '#49b4e8'], [1164, '#e2503f']]) {
    limb(c, [x, 118, x, 132], 3, '#cfd6e8');
    path(c, `M${x - 20},140 C${x - 22},132 ${x + 22},132 ${x + 20},140 L${x + 22},224 C${x + 10},232 ${x - 10},232 ${x - 22},224Z`, col, INK, 2.5);
    poly(c, [x - 14, 176, x + 14, 176, x + 15, 204, x - 15, 204], 'rgba(255,255,255,.35)', INK, 1.6);
  }

  archway(c, 1212, 1360, '#f6cdb8', '#c98a52', '#b8763e');
  glow(c, 616, 120, 260, 'rgba(255,235,170,.35)');
  c.save();
  c.globalCompositeOperation = 'lighter';
  poly(c, [552, 198, 690, 196, 820, 420, 600, 420], lin(c, 0, 196, 0, 420, 'rgba(255,230,160,.3)', 'rgba(255,230,160,.02)'), null);
  c.restore();
}

function drawKidEyes(c, a) {
  const k = depth(a.y);
  const b = BUILD[a.id];
  const y = a.y + (b.head - 4) * k;
  const shut = (G.t + a.id.length) % 3.1 < 0.14;
  for (const ex of b.eyes) {
    const x = a.x + (2 + ex) * k * a.face;
    if (shut) line(c, [x - 5, y, x + 5, y], '#fff', 2);
    else {
      oval(c, x, y, 5 * k, 6 * k, '#fff', null);
      oval(c, x + a.face * 1.2, y + 1, 2.2 * k, 2.6 * k, '#14071f', null);
    }
  }
}

function drawDarkness(c, w) {
  if (!S.dark) return;
  c.fillStyle = 'rgba(8,6,26,.9)';
  c.fillRect(0, 0, w, VIEW_H);
  glow(c, 76, 322, 70, 'rgba(255,200,120,.35)');
  for (const k of KIDS) {
    const a = actors[k];
    if (a.room !== 'kids') continue;
    if (a.bed) drawSnores(c, a, G.t);
    else drawKidEyes(c, a);
  }
  if (S.fairy) drawFairyDad(c, actors.dad);
}

Object.assign(ITEMS, {
  coin(c) {
    oval(c, 0, 0, 17, 17, rad(c, -6, -6, 26, '#fff6b0', '#ffd23e', '#c98520'), INK, 2.5);
    oval(c, 0, 0, 12, 12, null, '#b8761a', 1.6);
    path(c, 'M-6,-5 C-6,-10 -1,-9 0,-8 C1,-9 6,-10 6,-5 C6,0 4,1 4,6 C3,9 1,8 1,4 C0,3 0,3 -1,4 C-1,8 -3,9 -4,6 C-4,1 -6,0 -6,-5Z', '#fff6dc', '#b8761a', 1.2);
    line(c, [-10, -9, -6, -13], '#fff', 2.4);
  },
  negevShoes(c) {
    for (const [x, col] of [[-9, '#ff6fb0'], [10, '#49b4e8']]) {
      at(c, x, 4, () => {
        path(c, 'M-12,6 C-14,-10 2,-12 5,-6 C13,-5 17,0 16,6Z', col, INK, 2.2);
        line(c, [-12, 6, 16, 6], '#fff8e8', 3);
        for (const dx of [-6, 2, 10]) oval(c, dx, 8, 1.8, 1.8, '#fff36b', null);
      });
    }
  },
  shoes(c) {
    for (const [x, r] of [[-11, -0.2], [10, 0.25]]) {
      at(c, x, 6, () => {
        path(c, 'M-12,6 C-14,-10 2,-12 5,-6 C13,-5 17,0 16,6Z', '#3f7fd6', INK, 2.2);
        line(c, [-12, 6, 16, 6], '#fff8e8', 3);
        line(c, [-2, -6, 6, -2], '#fff', 2);
      }, 1, 1, r);
    }
    path(c, 'M-6,-4 C-4,-22 6,-22 6,-4', null, '#fff', 2);
  },
  cheerios(c) {
    path(c, 'M-15,-24 L15,-24 L17,24 L-17,24Z', lin(c, -17, 0, 17, 0, '#ffd23e', '#ffe680', '#e8b020'), INK, 2.5);
    for (const [x, y, r] of [[-6, -8, 5], [5, -2, 5], [-4, 8, 4.5], [7, 13, 4]]) {
      oval(c, x, y, r, r, '#e8a43a', INK, 1.4);
      oval(c, x, y, r * 0.4, r * 0.4, '#fff4c0', null);
    }
    poly(c, [-15, -24, 15, -24, 15, -16, -15, -16], '#e2503f', null);
  },
  bottle(c) {
    path(c, 'M-10,-8 L10,-8 L11,22 C11,26 -11,26 -11,22Z', 'rgba(220,240,255,.7)', INK, 2.2);
    poly(c, [-12, -14, 12, -14, 12, -8, -12, -8], '#49b4e8', INK, 2);
    path(c, 'M-5,-14 C-5,-26 5,-26 5,-14Z', '#ffcf8a', INK, 2);
    for (const y of [0, 8, 16]) line(c, [-10, y, -4, y], '#49b4e8', 1.6);
  },
  milkBottle(c) {
    path(c, 'M-10,-8 L10,-8 L11,22 C11,26 -11,26 -11,22Z', 'rgba(220,240,255,.7)', INK, 2.2);
    path(c, 'M-10,0 L10,0 L11,22 C11,26 -11,26 -11,22Z', '#fffdf6', null);
    poly(c, [-12, -14, 12, -14, 12, -8, -12, -8], '#49b4e8', INK, 2);
    path(c, 'M-5,-14 C-5,-26 5,-26 5,-14Z', '#ffcf8a', INK, 2);
    path(c, 'M-10,-8 L10,-8 L11,22 C11,26 -11,26 -11,22Z', null, INK, 2.2);
  },
  milk(c) {
    poly(c, [-13, -12, 13, -12, 13, 24, -13, 24], '#fffdf6', INK, 2.2);
    poly(c, [-13, -12, 0, -26, 13, -12], '#cfe6ff', INK, 2.2);
    poly(c, [-13, 0, 13, 0, 13, 14, -13, 14], '#49b4e8', null);
    c.font = '900 8px "Arial Black", Impact, sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#fff';
    c.fillText('MILK', 0, 10);
    poly(c, [-13, -12, 13, -12, 13, 24, -13, 24], null, INK, 2.2);
  },
  lunches(c) {
    for (const [y, col] of [[12, '#e2503f'], [0, '#49b4e8'], [-12, '#ff7ab8']]) {
      poly(c, [-18, y - 6, 18, y - 6, 18, y + 6, -18, y + 6], col, INK, 2);
      line(c, [-6, y - 6, -6, y - 10, 6, y - 10, 6, y - 6], INK, 2);
    }
  },
  packedLunches(c) {
    ITEMS.lunches(c);
    poly(c, [8, -20, 22, -30, 24, -16], '#f3c77a', INK, 1.6);
    line(c, [10, -20, 23, -18], '#d8344a', 2);
  },
  batteries(c) {
    for (const x of [-7, 7]) {
      poly(c, [x - 6, -16, x + 6, -16, x + 6, 18, x - 6, 18], lin(c, x - 6, 0, x + 6, 0, '#2b2b36', '#5a5a6a'), INK, 2);
      poly(c, [x - 6, -16, x + 6, -16, x + 6, -6, x - 6, -6], '#ffb13d', null);
      poly(c, [x - 2, -20, x + 2, -20, x + 2, -16, x - 2, -16], '#c9ccd6', INK, 1.2);
      poly(c, [x - 6, -16, x + 6, -16, x + 6, 18, x - 6, 18], null, INK, 2);
    }
  },
  bread(c) {
    path(c, 'M-20,14 L-20,-2 C-20,-16 -8,-18 0,-14 C8,-18 20,-16 20,-2 L20,14Z', lin(c, 0, -18, 0, 14, '#e8a85a', '#c27a34'), INK, 2.2);
    for (const x of [-10, 0, 10]) path(c, `M${x - 3},-12 Q${x},-6 ${x + 3},-12`, null, '#8a4f1e', 1.6);
  },
  jamLid(c) {
    oval(c, 0, 0, 13, 4.5, '#a8142e', INK, 2);
    oval(c, -4, -1, 4, 1.4, '#e2503f', null);
  },
  jam(c) {
    path(c, 'M-12,-8 L12,-8 L13,18 C13,22 -13,22 -13,18Z', '#d8344a', INK, 2.2);
    if (S.jamOpen) {
      oval(c, 0, -8, 13, 4.5, '#a8142e', INK, 2);
      path(c, 'M5,-6 C9,-6 9,-2 8,2 C7,5 5,5 5,2Z', '#a8142e', INK, 1.4);
      limb(c, [-3, -9, -10, -26], 4, '#cfd6e8');
      oval(c, -11, -28, 4, 5, '#cfd6e8', INK, 1.6, -0.4);
      oval(c, -4, -9, 4, 1.5, 'rgba(255,180,190,.8)', null);
      at(c, 15, 10, () => {
        oval(c, 0, 0, 5, 12, '#fff', INK, 2);
        for (const y of [-6, 0, 6]) oval(c, 0.5, y, 3, 1.6, '#e2503f', null);
      }, 1, 1, -0.15);
    } else {
      poly(c, [-14, -16, 14, -16, 14, -8, -14, -8], '#fff', INK, 2);
      for (const x of [-10, -2, 6]) poly(c, [x, -16, x + 4, -16, x + 4, -8, x, -8], '#e2503f', null);
    }
    poly(c, [-8, 0, 8, 0, 8, 10, -8, 10], '#fff6dc', INK, 1.4);
    path(c, 'M-4,5 C-4,2 0,2 0,5 C0,2 4,2 4,5 C4,8 0,9 0,10 C0,9 -4,8 -4,5Z', '#d8344a', null);
  },
  sandwiches(c) {
    for (const [dx, r] of [[-6, -0.2], [6, 0.2]]) {
      at(c, dx, 0, () => {
        poly(c, [-14, 12, 14, 12, 0, -14], '#f6dca4', INK, 2.2);
        line(c, [-11, 8, 11, 8], '#d8344a', 3);
        poly(c, [-14, 12, 14, 12, 0, -14], null, '#c98a52', 1.2);
      }, 1, 1, r);
    }
  },
});

Object.assign(ITEM_INFO, {
  coin: {
    name: 'shiny coin',
    on: {
      look: { yanai: 'Real fairy money! It smells a bit like Dad\'s deodorant.', all: 'A coin from the tooth fairy. The tooth fairy has very hairy arms.' },
      use: { all: 'Coins are for machines. Every machine in this house is hungry.' },
    },
  },
  negevShoes: {
    name: "Negev's tiny shoes",
    on: {
      look: { all: 'Tiny shoes with lights in them. Negev hates shoes more than baths.' },
      use: { all: 'They do not fit me. They do not fit anybody. They barely fit Negev.' },
    },
  },
  shoes: {
    name: "Omer's sneakers",
    on: {
      look: { omer: 'My fastest shoes. They spent the night on the fan. Like bats.', all: "Omer's sneakers. Tied together. And slightly dizzy." },
      use: { omer: k => wearShoes(k), all: 'These are Omer-sized. And Omer-smelling.' },
    },
  },
  cheerios: {
    name: 'Cheerios',
    on: {
      look: { all: "Little edible wheels. Negev's favourite thing to throw." },
      open: { all: 'If I open them here, they will roll under the fridge and start a family.' },
      use: { all: 'One for me... No. These are for Negev.' },
    },
  },
  bottle: {
    name: 'empty bottle',
    on: {
      look: k => say(k, S.bottleClean ? "Negev's bottle. Clean and empty. Ready for milk." : "Negev's bottle. It spent the night in the socks. It smells like the socks."),
      useWith: { milk: k => fillBottle(k) },
    },
  },
  batteries: {
    name: 'batteries',
    on: {
      look: { all: "Two batteries from Omer's robot. Sorry, robot." },
      useWith: { flashlight: k => loadFlashlight(k) },
    },
  },
  bread: {
    name: 'bread',
    on: {
      look: { all: 'A loaf of bread. Sliced, thank goodness. Nobody is giving us a knife.' },
      useWith: { jam: k => makeSandwiches(k) },
    },
  },
  jam: {
    get name() {
      return S.jamOpen ? 'open jam jar' : 'jam jar';
    },
    on: {
      look: k => say(k, S.jamOpen ? 'Strawberry jam. Open. It smells like summer.' : 'Strawberry jam. The lid is stuck. Omer once ate a whole jar. With a fork.'),
      open: k => openJam(k),
      useWith: { bread: k => makeSandwiches(k) },
    },
  },
  sandwiches: {
    name: 'jam sandwiches',
    on: {
      look: { all: 'Three jam sandwiches. Made with love. And slightly too much jam.' },
      use: { all: 'These go in the lunchboxes. Not in my mouth. Not yet.' },
      useWith: { lunches: k => packLunches(k) },
    },
  },
  packedLunches: {
    name: 'packed lunchboxes',
    on: {
      look: { alma: 'Packed! Mine is the one with the neatest sandwich.', omer: 'Lunch! Packed! I am already hungry for it.', yanai: 'Mine has a dinosaur on it. And a jam sandwich in it!' },
      open: { all: 'No peeking. It is perfect. It is sticky, but perfect.' },
    },
  },
  milk: {
    name: 'milk',
    on: {
      look: { all: 'Milk. For Negev. If I drink it, there will be a trial.' },
      open: { all: 'Open it where? It has to go in something.' },
      useWith: { bottle: k => fillBottle(k) },
    },
  },
  milkBottle: {
    name: 'bottle of milk',
    on: { look: { all: 'A full bottle. Negev will be so happy. For about four seconds.' } },
  },
  lunches: {
    name: 'three empty lunchboxes',
    on: {
      look: { all: 'Three lunchboxes. Completely empty. Dad packed them with nothing. It was a long night.' },
      open: { all: 'Empty. Echo. Echo. We need to make sandwiches.' },
      useWith: { sandwiches: k => packLunches(k) },
    },
  },
});

ITEM_INFO.phone.on.use = k => (S.chapter === 2 ? usePhone2(k) : run(DEFAULTS.use, k));
ITEM_INFO.spinner.on.use = k => (S.chapter === 2 && actors.negev.room === actors[k].room ? hypnotise(k) : spinSpinner(k));

async function usePhone2(k) {
  if (S.songAsked && !S.knowsSong) return textMom(k);
  return phoneInTheMorning(k);
}

async function textMessage(id, text) {
  G.phone = G.phone || [];
  Sound.play(id === 'mom' ? 'chime' : 'click');
  G.phone.push({ mom: id === 'mom', text });
  await say(id, text);
}

async function textMom(k) {
  active().hold = 'phone';
  await say(k, 'Emergency. I am texting Mom.');
  await textMessage(k, 'Negev wants the Cheerios song. What are the words? HELP.');
  G.phone = null;
  await say('dad', 'ALMA! NO PHONE IN THE MORNING!');
  await say(k, 'It is for MOM! It is an EMERGENCY!');
  await say('dad', '...Fine. Say hi from me.');
  await textMessage(k, 'Dad says hi.');
  await textMessage('mom', 'Cheerio, cheerio, round and round they go. One for the tummy and one for the toe!');
  await textMessage('mom', 'Tell Dad the lunchboxes are empty. Love you all!');
  G.phone = null;
  await say(k, 'The lunchboxes. ...A bit late, Mom.');
  active().hold = null;
  S.knowsSong = true;
}

async function phoneInTheMorning(k) {
  active().hold = 'phone';
  await say(k, 'Just checking one tiny thing...');
  await say('dad', 'ALMA! NO PHONE IN THE MORNING!');
  active().hold = null;
  await say(k, 'How does he KNOW? He is looking in a mirror in another room!');
}

const DAD_SHOUTS = [
  () => 'I hope you are ready in there!',
  () => !S.omerShoes && 'Omer! Do not forget your shoes this time!',
  () => 'Make sure you do not forget anything!',
  () => has('alma', 'phone') && 'And no phones in the morning!',
  () => 'Seven thirty! The bus does not wait!',
  () => !S.negevFed && 'Did somebody feed Negev?',
  () => !S.usedPassage && 'And do NOT touch the laundry on the stairs! I folded it all!',
  () => S.pen === 'vacuum' && 'Has anybody seen my pen? The robot vacuum ate it. Omer, you are fast!',
  () => S.fridgeLocked && 'If you need the fridge, the baby lock key is on my keyring!',
  () => S.string === 'snapped' && 'Who snapped the fan string? Omer? OMER?',
];

async function dadShouts() {
  if (G.cutscene) return;
  S.rooms++;
  if (S.rooms % 3 !== 1) return;
  for (let i = 0; i < DAD_SHOUTS.length; i++) {
    const line = DAD_SHOUTS[S.shouts++ % DAD_SHOUTS.length]();
    if (line) {
      await say('dad', line);
      return;
    }
  }
}

function missingTasks() {
  return [
    !S.omerShoes && 'Omer! Do not forget your shoes this time!',
    !S.negevFed && 'Negev needs his Cheerios.',
    !S.negevBottle && 'Negev needs his bottle.',
    !S.negevShoes && 'And Negev needs his shoes on. Good luck with that.',
    !KIDS.some(q => has(q, 'daycareBag')) && "Negev's daycare bag! Last time I saw it, the cat was sleeping on it.",
    !KIDS.some(q => has(q, 'signedSlip')) && "Alma's zoo slip! I have to sign it! I need my pen and my glasses for that. And the slip.",
    !KIDS.some(q => has(q, 'packedLunches')) && 'Make sure you do not forget your lunchboxes! I ran out of time to fill them. Jam sandwiches?',
  ].filter(Boolean);
}

async function dadReminder() {
  const list = missingTasks();
  if (!list.length) return say('dad', 'Everything is done? Then why are you still here? Front door! Go go go!');
  return say('dad', list.join('|'));
}

function dadTalk2(k) {
  return converse(k, () => [
    { say: 'Dad, what do we still need to do?', then: dadReminder },
    S.fridgeLocked && {
      say: 'Dad, the fridge is locked!',
      then: async () => {
        await say('dad', 'The baby lock! It opens with the magnet key on my keyring.');
        await say('dad', 'My keys are... downstairs somewhere. The cat was playing with them.');
      },
    },
    S.wings && {
      say: 'Dad... why are you wearing wings?',
      then: async () => {
        await say('dad', 'What wings?');
        await say(k, 'The pink ones. On your back.');
        await say('dad', '...Those are for balance. Go get ready.');
      },
    },
    {
      say: 'Dad, can I stay home today?',
      then: () => say('dad', { alma: 'Nice try. You have a test.', omer: 'Only if you are sick. Are you sick?|...You just did a cartwheel.', yanai: 'You can stay home when you are thirty.' }[k]),
    },
    { say: 'Okay. Bye, Dad.', end: true, then: () => say('dad', 'I hope you are ready! The bus does not wait!') },
  ].filter(Boolean));
}

function negevTalk(k) {
  return converse(k, () => [
    { say: 'Good morning, Negev!', then: () => say('negev', S.negevFed ? 'MORNING! TUMMY FULL!' : 'MORNING! WANT CHEERIOS!') },
    {
      say: 'Negev, where is your bottle?',
      then: async () => {
        if (S.negevBottle) return say('negev', 'IN MY HAND. SILLY.');
        await say('negev', 'I THROW IT. IN THE HOLE. WHEEE!');
        return say(k, 'Down the laundry chute. Of course.');
      },
    },
    {
      say: 'Negev, where are your shoes?',
      then: async () => {
        if (S.negevShoes) return say('negev', 'ON MY FEET. THEY LIGHT UP!');
        await say('negev', 'IN THE CANDY MACHINE. SHOES LIKE CANDY.');
        return say(k, 'The gumball machine in our room?! How did he even...');
      },
    },
    { say: 'Be good, Negev.', end: true, then: () => say('negev', 'NO.') },
  ]);
}

async function putTooth(k) {
  active().pose = 'reach';
  await wait(400);
  lose(k, 'tooth');
  S.toothUnder = true;
  active().pose = null;
  Sound.play('pick');
  await say(k, 'Tooth: under the pillow. Now the tooth fairy HAS to come. It is the law.');
  await say(k, 'But fairies only come when it is dark...');
}

async function takeToothAlong(a, room) {
  if (a.id !== 'yanai' || a.room !== 'kids' || room === 'kids' || !S.toothUnder) return;
  S.toothUnder = false;
  gain('yanai', 'tooth');
  await say('yanai', 'Wait! My tooth comes with me. If the fairy comes while I am gone, I miss her!');
}

async function takeCoin(k) {
  S.coin = 'taken';
  gain(k, 'coin');
  await say(k, k === 'yanai' ? 'I AM RICH! One whole coin!' : 'A coin! Yanai would want me to borrow it. Probably.');
}

async function lightsOffForNothing(k) {
  Sound.play('click');
  S.dark = true;
  await say(k, { alma: 'Lights off. ...Mornings are not improved by this.', omer: 'Darkness. Perfect. Five more minutes...', yanai: 'It is so dark I can not see my own nose!' }[k]);
  Sound.play('click');
  S.dark = false;
  if (k === 'omer') await say('dad', 'OMER! Do not go back to sleep!');
}

async function lightSwitch(k) {
  if (!S.toothUnder) return lightsOffForNothing(k);
  return cutscene(toothFairy);
}

const BED_SCALE = 0.82;
const BEDS = {
  alma: { x: 388, y: 99, colors: ['#ff9ccf', '#e85a9a'] },
  omer: { x: 370, y: 253, colors: ['#5d9de8', '#3f74c4'] },
  yanai: { x: 760, y: 245, colors: ['#8fdc7a', '#4fae5a'] },
};

function drawSleeper(c, a, t) {
  const b = BUILD[a.id];
  const { x, y, colors } = a.bed;
  const s = BED_SCALE;
  at(c, x, y, () => drawKid(c, a.id, { ...stateOf(a, t), walk: null, idle: null, pose: null, hold: null, blink: true }), s, s, -Math.PI / 2);
  const breathe = Math.sin(t * 2 + x) * 2;
  const x0 = x + b.shoulder * s + 4;
  const x1 = x + 18;
  path(c, `M${x0 - 4},${y + 16} C${x0 - 8},${y - 10} ${x0 + 6},${y - 24 - breathe} ${x0 + 24},${y - 24 - breathe} L${x1 - 14},${y - 20 - breathe} C${x1},${y - 18} ${x1 + 6},${y - 8} ${x1 + 4},${y + 16}Z`, lin(c, 0, y - 26, 0, y + 16, ...colors), INK, 2.5);
  line(c, [x0 + 4, y - 18 - breathe, x0 + 14, y - 22 - breathe], 'rgba(255,255,255,.5)', 3);
}

function drawSnores(c, a, t) {
  const { x, y } = a.bed;
  const headX = x + BUILD[a.id].head * BED_SCALE;
  c.font = `bold 16px ${FONT}`;
  c.textAlign = 'center';
  for (let i = 0; i < 3; i++) {
    const q = (t * 0.45 + i / 3 + x * 0.01) % 1;
    c.globalAlpha = Math.sin(q * Math.PI) * 0.9;
    c.fillStyle = '#fff6b8';
    c.fillText('z', headX + 10 + q * 26 + Math.sin(q * 9) * 4, y - 26 - q * 50);
  }
  c.globalAlpha = 1;
}

function tuckIn(id) {
  const a = actors[id];
  dropHold(id);
  const bed = BEDS[id];
  Object.assign(a, { room: 'kids', x: bed.x + BUILD[id].head * BED_SCALE, y: 372, face: 1, pose: null, spinning: false, walk: null, target: null, bed });
}

function getOutOfBed(id, x, y) {
  Object.assign(actors[id], { bed: null, x, y, face: 1 });
}

async function toothFairy() {
  const dad = actors.dad;
  Sound.play('click');
  S.dark = true;
  G.camTarget = 480;
  await wait(500);
  await say('yanai', 'Everybody into bed! Fairies are shy!');
  for (const id of ['yanai', 'omer', 'alma']) {
    Sound.play('squeak');
    tuckIn(id);
    await wait(260);
  }
  await say('omer', 'ZZZ. ZZZ. Very asleep over here.');
  await wait(400);
  Sound.play('door');
  Object.assign(dad, { room: 'kids', x: 40, y: 386, face: 1, pose: null });
  S.fairy = true;
  Sound.play('chime');
  Sound.play('buzz');
  await walkTo(dad, 600, 386);
  await say('dad', 'Ting-a-ling! It is me, the tooth fairy. Definitely not your father.');
  dad.pose = 'reach';
  Sound.play('chime');
  await wait(600);
  S.toothUnder = false;
  S.coin = 'pillow';
  dad.pose = null;
  await say('dad', 'One tooth. One shiny coin. A very good deal.');
  dad.face = -1;
  await walkTo(dad, 30, 386);
  Sound.play('door');
  S.fairy = false;
  S.wings = true;
  Object.assign(dad, { room: 'dadbath', x: 520, y: 372, face: 1 });
  await wait(500);
  await say('alma', 'Was that Dad in a tutu?');
  await say('yanai', 'That was NOT Dad! The tooth fairy was buzzing. Dad does not buzz.');
  await say('omer', 'Dad buzzes every morning. When he shaves.');
  Sound.play('click');
  S.dark = false;
  await wait(300);
  Sound.play('thud');
  getOutOfBed('yanai', 700, 372);
  await wait(200);
  Sound.play('thud');
  getOutOfBed('omer', 410, 366);
  await wait(200);
  Sound.play('thud');
  getOutOfBed('alma', 300, 378);
  await say('yanai', 'THE TOOTH FAIRY CAME! Look under my pillow!');
  S.glasses = 'bed';
  await say('alma', 'And the tooth fairy dropped... Dad\'s glasses. On your bed.');
}

async function gumballMachine(k) {
  await say(k, 'One coin, please...');
  active().pose = 'reach';
  Sound.play('clink');
  lose(k, 'coin');
  await wait(400);
  Sound.play('crank');
  await tween(800, q => {
    S.crank = q * TAU;
  });
  active().pose = null;
  Sound.play('gumball');
  S.gumball = 'empty';
  G.shake = 1.5;
  await wait(300);
  G.shake = 0;
  gain(k, 'negevShoes');
  await say(k, k === 'yanai' ? 'My tooth bought Negev shoes! ...And twelve gumballs. Worth it.' : "Negev's shoes! And a waterfall of gumballs.");
}

async function openToybox(k) {
  if (S.toybox) return say(k, 'It is open. It is always a little bit open. Like a mouth.');
  S.toybox = true;
  Sound.play('door');
  const found = [S.spinner === 'toybox' && 'a fidget spinner', S.flashlight === 'toybox' && "Negev's flashlight"].filter(Boolean);
  return say(k, found.length ? `Toys, toys, one sock... ${found.join(' and ')}!` : 'Toys, toys, one sock. Nothing we need.');
}

function fanStool(k) {
  if (S.string !== 'snapped') return pullFan(k);
  return say(k, {
    alma: 'I tried the stool. Even on tiptoes, the string is way out of reach. Our ceiling is super high. I need something long with a hook.',
    omer: 'Stool, then jump! ...Not even close. And if I hit the fan, it hits me back. I need something long with a hook.',
    yanai: 'Even on my stool I am too small. I need something long. With a hook. Like a pirate.',
  }[k]);
}

async function pullFan(k) {
  if (S.string === 'snapped') {
    if (has(k, 'stool') && !has(k, 'umbrella')) return fanStool(k);
    if (!has(k, 'umbrella')) {
      return say(k, {
        alma: 'The string snapped last night. What is left is too high, even for me. I need something long to hook it.',
        omer: 'I pulled it a bit too hard last night. It snapped. Now it is way up there. I need something long to hook it.',
        yanai: 'The string is way up there! I need something long. Like a giraffe. Or a stick.',
      }[k]);
    }
    active().pose = 'up';
    await say(k, 'Umbrella... hook... gotcha!');
    S.string = 'hooked';
  }
  active().pose = 'up';
  Sound.play('click');
  Sound.play('fan');
  await tween(1100, q => {
    S.fanSpeed = q * 24;
  });
  active().pose = null;
  if (S.fan === 'shoes') {
    S.fan = 'air';
    await tween(800, q => {
      G.flying = { id: 'shoes', x: lerp(730, 836, q), y: lerp(106, 362, q * q) - Math.sin(q * Math.PI) * 70, r: q * 9, s: 0.85 };
    });
    G.flying = null;
    Sound.play('thud');
    S.fan = 'floor';
  }
  await tween(900, q => {
    S.fanSpeed = 24 * (1 - q);
  });
  if (S.fan !== 'floor') return say(k, 'Whoosh. Very refreshing. Very pointless.');
  return say(k, k === 'omer' ? 'MY SHOES! They were up there all night, like bats.' : "Omer's shoes! They were tied to the fan. Like bats.");
}

async function takeShoes(k) {
  S.fan = 'taken';
  if (k === 'omer') return wearShoes(k, false);
  gain(k, 'shoes');
  return say(k, 'Omer will want these. On his feet, ideally.');
}

async function wearShoes(k, fromInventory = true) {
  if (fromInventory) lose(k, 'shoes');
  S.omerShoes = true;
  Sound.play('pick');
  if (k !== 'omer') await say(k, 'Omer. Feet. Now.');
  await say('omer', 'Shoes: ON. Dad, are you seeing this?');
  await say('dad', 'I heard that! I am so proud I nearly cut my nose!');
}

async function reachCheerios(k) {
  if (S.stool !== 'fridge') {
    if (!has(k, 'stool')) return say(k, { alma: 'Too high. Even for me, and I am VERY tall. I need something to stand on.', omer: 'I jumped. I jumped again. Too high. I need something to stand on.', yanai: 'Way too high! I need something to stand on. Like my stool.' }[k]);
    lose(k, 'stool');
    S.stool = 'fridge';
    Sound.play('thud');
    await say(k, 'Stool in front of the fridge. Climbing...');
  }
  await climbStool(active(), 'kitchen', 362, 328, false, async () => {
    await wait(400);
    Sound.play('pick');
    S.cheerios = 'taken';
    await wait(250);
  });
  gain(k, 'cheerios');
  return say(k, 'Got them! The stool is a hero.');
}

async function fillBottle(k) {
  if (!has(k, 'milk') || !has(k, 'bottle')) return say(k, 'I need the milk and the bottle in the same hands.');
  if (!S.bottleClean) return say(k, 'Ew. It smells of socks. I need to wash it in the sink first.');
  Sound.play('slosh');
  lose(k, 'milk');
  lose(k, 'bottle');
  gain(k, 'milkBottle');
  return say(k, 'Bottle: full. Kitchen: only slightly wet.');
}

async function washBottle(k) {
  if (S.bottleClean) return say(k, 'It is clean. Any cleaner and it would be new.');
  Sound.play('slosh');
  await tween(1100, q => {
    G.sinkBubbles = q;
  });
  G.sinkBubbles = null;
  S.bottleClean = true;
  return say(k, 'Scrub scrub scrub. It smells of soap now. Much better than socks.');
}

async function warmBottle(k) {
  if (S.milkWarm) return say(k, 'It is warm. Like a hug in a bottle.');
  Sound.play('whirr');
  await tween(1000, q => {
    G.warmerGlow = q;
  });
  G.warmerGlow = null;
  S.milkWarm = true;
  return say(k, 'Bottle in the bottle warmer. Press the button. Beep! Just like Mom does it. Warm, not hot.');
}

async function openShower(k) {
  if (S.showerOpen) return say(k, 'It is already open. The duck says hello.');
  S.showerOpen = true;
  Sound.play('squeak');
  await wait(300);
  if (S.batteries === 'taken') return say(k, 'A rubber duck. And a sleepy robot.');
  Sound.play('pick');
  return say(k, k === 'omer' ? 'MY ROBOT! Dad hid it in the shower! Hello, buddy!' : "Omer's robot! Hiding in the shower. So that is what was beeping.");
}

async function openRobot(k) {
  if (S.batteries === 'taken') return say(k, 'Open and empty. It is having a little nap.');
  active().pose = 'reach';
  await say(k, k === 'omer' ? 'I know this trick. Press the hatch on its back and slide...' : 'There is a little hatch on its back. Press and slide...');
  Sound.play('click');
  S.batteries = 'taken';
  active().pose = null;
  gain(k, 'batteries');
  await say(k, k === 'omer' ? 'Two batteries! Sorry, buddy. I will give them back. Probably.' : "Two batteries! The robot's eyes went dark. Sorry, robot.");
  return say('dad', 'Why did the robot stop beeping? ...Never mind. Shaving.');
}

async function loadFlashlight(k) {
  if (!has(k, 'flashlight') || !has(k, 'batteries')) return say(k, 'I need the flashlight and the batteries in the same hands.');
  lose(k, 'batteries');
  S.flashlightOn = true;
  Sound.play('click');
  return say(k, 'Batteries in. Click! It works! Let there be light.');
}

async function openJam(k) {
  if (S.jamOpen) return say(k, 'It is open. It needs to go on bread.');
  if (k !== 'omer') {
    Sound.play('strain');
    return say(k, k === 'alma' ? 'Hnnngh... It is stuck. Omer opens every jar in this house. He trains on pickles.' : 'It is stuck! Omer is the jar opener. He has jar muscles.');
  }
  const a = active();
  const k2 = depth(a.y);
  Sound.play('strain');
  a.pose = 'reach';
  await tween(700, q => {
    a.tilt = Math.sin(q * Math.PI * 9) * 0.07 * q;
  });
  a.tilt = 0;
  Sound.play('pop');
  S.jamOpen = true;
  renderInventory();
  const from = [a.x + 16 * a.face * k2, a.y - BUILD.omer.height * 0.6 * k2];
  const to = [a.x + 80 * a.face, a.y + 6];
  await tween(650, q => {
    G.flying = { id: 'jamLid', x: lerp(from[0], to[0], q), y: lerp(from[1], to[1], q) - Math.sin(q * Math.PI) * 90, r: q * 14, s: 1.3 };
  });
  Sound.play('thud');
  G.flying = null;
  a.pose = null;
  return say(k, 'Hnnngh... POP! Pickle training pays off.');
}

async function makeSandwiches(k) {
  if (!has(k, 'bread') || !has(k, 'jam')) return say(k, 'I need the bread and the jam in the same hands.');
  if (!S.jamOpen) return say(k, k === 'omer' ? 'I need to OPEN the jam first.' : 'The jam lid is stuck. Only Omer can open it.');
  lose(k, 'bread');
  lose(k, 'jam');
  Sound.play('squeak');
  gain(k, 'sandwiches');
  return say(k, { alma: 'Three jam sandwiches. Cut into triangles. Because I am not an animal.', omer: 'Jam sandwiches! Some jam went on the bread. Most went on me.', yanai: 'I made sandwiches! I licked the spoon. It is the chef\'s right.' }[k]);
}

async function packLunches(k) {
  if (!has(k, 'sandwiches')) return say(k, 'The lunchboxes need something in them. Sandwiches, ideally.');
  if (!has(k, 'lunches')) return say(k, 'I need to hold the lunchboxes too.');
  lose(k, 'sandwiches');
  lose(k, 'lunches');
  gain(k, 'packedLunches');
  Sound.play('pick');
  return say(k, 'Lunches: packed. For real this time. Mom would be proud. Dad will be surprised.');
}

async function unlockFrontDoor(k) {
  if (S.doorUnlocked) return say(k, 'It is unlocked. Freedom is one push away.');
  if (!has(k, 'keys')) return say(k, "Locked. Dad locks it every night. The house key is on Dad's keyring.");
  Sound.play('clink');
  S.doorUnlocked = true;
  return say(k, 'Click. The house key! The door is unlocked.');
}

async function feedCheerios(k) {
  if (!S.knowsSong) {
    S.songAsked = true;
    await say(k, 'Breakfast is served, Your Highness.');
    Sound.play('nope');
    await say('negev', 'NO! SONG! MAMA SONG!');
    return say(k, {
      alma: 'The Cheerios song. Mom sings it every morning. I never listened to the words.|But I have a phone. And Mom has answers.',
      omer: 'Mom sings him a Cheerios song. Nobody knows the words. Alma could text Mom. She has the only phone.',
      yanai: 'He wants Mom\'s song! I only know the tune. Alma has a phone. She can ask Mom!',
    }[k]);
  }
  await say(k, 'Cheerio, cheerio, round and round they go...|One for the tummy and one for the toe!');
  active().pose = 'reach';
  await wait(400);
  lose(k, 'cheerios');
  S.negevFed = true;
  active().pose = null;
  Sound.play('fanfare');
  await say('negev', 'CHEERIOS!');
  await say('negev', 'One for me. One for floor. One for me. One for Omer.');
  return say(k, 'Most of them went in. That counts.');
}

async function giveBottle(k) {
  if (!S.milkWarm) {
    Sound.play('nope');
    await say('negev', 'COLD! BLEH!');
    return say(k, 'He only drinks it warm. Mom always uses the bottle warmer.');
  }
  active().pose = 'reach';
  await wait(400);
  lose(k, 'milkBottle');
  S.negevBottle = true;
  active().pose = null;
  Sound.play('glug');
  await say('negev', 'BABA! Glug glug glug... AHHH.');
  return say(k, 'Bottle: delivered. He did not even say thank you.');
}

async function hypnotise(k) {
  if (S.negevShoes) {
    await spinSpinner(k);
    return say('negev', 'SPIN! SHOES LIGHT UP! BEST DAY!');
  }
  if (k !== 'omer') {
    await spinSpinner(k);
    await say('negev', '...Meh.');
    return say(k, k === 'alma' ? 'It just wobbles. Omer does the triple-spin. Only Omer can do the triple-spin.' : 'He did not even look! Omer has a special trick. The triple-spin.');
  }
  if (S.holder === k) return say(k, 'I am already spinning! Somebody ELSE has to put his shoes on!');
  if (S.holder) dropHold(S.holder);
  const a = active();
  S.holder = k;
  a.spinning = true;
  a.face = actors.negev.x > a.x ? 1 : -1;
  Sound.play('whirr');
  await say(k, 'The triple-spin. Behold.');
  await say('negev', 'OOOOH. SPIN.');
  return say(k, 'He is hypnotised! Quick, somebody else put his shoes on!');
}

async function putNegevShoes(k) {
  if (S.holder === k) return say(k, 'My hands are busy spinning. Somebody else has to do the shoes!');
  const hypno = S.holder && actors[S.holder].room === 'kitchen';
  if (!hypno) {
    active().pose = 'reach';
    await say('negev', 'NO SHOE! SHOE BAD!');
    Sound.play('kick');
    G.shake = 2;
    active().tilt = -0.2 * active().face;
    await wait(300);
    G.shake = 0;
    active().tilt = 0;
    active().pose = null;
    return say(k, { alma: 'He kicked them right back at me. He needs a distraction.', omer: 'He kicks better than me. That is a problem.', yanai: 'He is too fast! We need to make him look at something else.' }[k]);
  }
  const spinner = S.holder;
  await say(k, 'Shhh... look at the pretty spinner...');
  active().pose = 'reach';
  await wait(600);
  Sound.play('pick');
  lose(k, 'negevShoes');
  S.negevShoes = true;
  active().pose = null;
  await say(k, 'Left shoe. Right shoe. He did not even notice!');
  dropHold(spinner);
  await say('negev', 'HEY! SHOES?!');
  await say('negev', '...OOOH. SHOES LIGHT UP!');
}

async function slideChute(k) {
  if (k !== 'yanai') {
    return say(k, { alma: 'The laundry chute. I fit in it when I was five. I still remember the bruise.', omer: 'I tried it once. My head went in. My shoulders said no.' }[k]);
  }
  if (has(k, 'stool')) return say(k, 'The stool and me will not fit together. Stool first, then me!');
  await takeToothAlong(active(), 'kitchen');
  await say(k, 'Secret passage! Here I go!');
  const a = active();
  const start = { x: a.x, y: a.y, scale: depth(a.y) };
  const ride = { room: 'kids', layer: 'back', hatch: 0 };
  let kid = { x: start.x, y: start.y - BUILD.yanai.height / 2 * start.scale, scale: start.scale, rot: 0 };
  ride.draw = c => {
    drawChuteHatch(c, ride.hatch);
    if (kid) drawKidSpinning(c, 'yanai', kid);
  };
  a.hidden = true;
  G.ride = ride;
  Sound.play('squeak');
  await tween(260, q => {
    ride.hatch = q;
  });
  await tween(520, q => {
    kid = { x: lerp(start.x, 1157, q), y: lerp(start.y - BUILD.yanai.height / 2 * start.scale, 200, q) - Math.sin(q * Math.PI) * 70, scale: lerp(start.scale, 0.62, q), rot: q * 0.4 };
  });
  kid = null;
  let sink = 0;
  ride.draw = c => {
    drawChuteHatch(c, ride.hatch);
    c.save();
    c.beginPath();
    c.rect(1132, 0, 50, 240 + 60 * (1 - sink));
    c.clip();
    if (sink < 1) at(c, 1157, 234 - sink * 26, () => drawCrawl(c, BUILD.yanai, stateOf(a, G.t)), 0.9 * (1 - sink * 0.5));
    c.restore();
  };
  Sound.play('slide');
  await say(k, 'WHEEEEEEE!');
  await tween(420, q => {
    sink = q;
  });
  await tween(220, q => {
    ride.hatch = 1 - q;
  });
  await fadeTo(1);
  Object.assign(a, { room: 'kitchen', x: 222, y: 384, face: 1 });
  S.usedChute = true;
  snapCam();
  kid = { x: 227, y: 232, scale: 0.3, rot: 0 };
  const socks = [];
  const landing = { room: 'kitchen', layer: 'back' };
  landing.draw = c => {
    if (kid) drawKidSpinning(c, 'yanai', kid);
    for (const sock of socks) at(c, sock.x, sock.y, () => path(c, 'M-4,-8 L4,-8 L4,4 C4,9 -10,9 -10,4 L-10,1 L-4,1Z', sock.color, INK, 1.6), 1, 1, sock.rot);
  };
  G.ride = landing;
  await fadeTo(0);
  Sound.play('slide');
  await tween(650, q => {
    kid = { x: 227 + q * 3, y: lerp(232, 268, q) - Math.sin(q * Math.PI) * 34, scale: lerp(0.3, 0.8, q), rot: q * TAU * 1.5 };
  });
  Sound.play('thud');
  kid = null;
  let sitting = { x: 230, y: 342 };
  landing.draw = c => {
    if (sitting) drawKidPose(c, 'yanai', sitting.x, sitting.y, 0.8);
    for (const sock of socks) at(c, sock.x, sock.y, () => path(c, 'M-4,-8 L4,-8 L4,4 C4,9 -10,9 -10,4 L-10,1 L-4,1Z', sock.color, INK, 1.6), 1, 1, sock.rot);
  };
  const flights = [[-60, '#ff9ccf'], [50, '#9fd8ff'], [90, '#fff6dc']];
  await tween(600, q => {
    socks.length = 0;
    for (const [dx, color] of flights) socks.push({ x: 228 + dx * q, y: 292 - Math.sin(q * Math.PI) * 70 + q * 60, rot: q * 6 * Math.sign(dx), color });
  });
  socks.length = 0;
  await say(k, 'I landed in the socks. Ten out of ten.');
  landing.layer = 'front';
  await tween(420, q => {
    sitting = { x: lerp(230, 222, q), y: lerp(342, 384, q) - Math.sin(q * Math.PI) * 50 };
  });
  a.hidden = false;
  G.ride = null;
  return dadShouts();
}

function drawChuteHatch(c, open) {
  if (open <= 0) return;
  poly(c, [1132, 168, 1182, 166, 1183, 238, 1133, 240], '#1c1030', INK, 2);
  glow(c, 1157, 210, 30, 'rgba(255,220,170,.25)');
  const w = 50 * (1 - open);
  poly(c, [1132, 168, 1132 + w, 167 - open * 10, 1133 + w, 239 + open * 10, 1133, 240], lin(c, 1132, 0, 1182, 0, '#9aa3b8', '#dfe4ee', '#9aa3b8'), INK, 2);
}

function drawKidPose(c, id, x, y, scale, pose = null) {
  const s = { ...stateOf(actors[id], G.t), pose, walk: 0 };
  at(c, x, y, () => drawKid(c, id, s), scale * (actors[id].face || 1), scale);
}

function drawKidSpinning(c, id, kid) {
  const s = { ...stateOf(actors[id], G.t), walk: 0 };
  at(c, kid.x, kid.y, () => at(c, 0, BUILD[id].height / 2, () => drawKid(c, id, s)), kid.scale, kid.scale, kid.rot);
}

function drawRide(c, room, layer) {
  if (G.ride && G.ride.room === room && G.ride.layer === layer) G.ride.draw(c);
}

async function dropStool(k) {
  if (!S.bookcase) {
    return say(k, {
      alma: 'If I throw it down now, how do we get it back up? The stairs are buried in laundry. The stool stays up here for now.',
      omer: 'Down the chute? Then the stool is downstairs and we are upstairs. Forever. Not yet.',
      yanai: 'Not yet! If my stool goes down, nobody can bring it back up. The laundry ate the stairs.',
    }[k]);
  }
  lose(k, 'stool');
  const a = active();
  const start = { x: a.x + 20 * a.face, y: a.y - 50 * depth(a.y) };
  const ride = { room: 'kids', layer: 'back', hatch: 0 };
  let stool = start;
  ride.draw = c => {
    drawChuteHatch(c, ride.hatch);
    c.save();
    c.beginPath();
    c.rect(0, 0, 1300, 240);
    c.rect(0, 240, 1132, 400);
    c.clip();
    if (stool) at(c, stool.x, stool.y, () => drawItem(c, 'stool'), stool.s, stool.s, stool.r);
    c.restore();
  };
  G.ride = ride;
  Sound.play('squeak');
  await tween(240, q => {
    ride.hatch = q;
  });
  await tween(480, q => {
    stool = { x: lerp(start.x, 1157, q), y: lerp(start.y, 214, q) - Math.sin(q * Math.PI) * 60, s: lerp(1.1, 0.7, q), r: q * 3 };
  });
  Sound.play('slide');
  await tween(380, q => {
    stool = { x: 1157, y: 214 + q * 60, s: 0.7, r: 3 };
  });
  stool = null;
  await tween(220, q => {
    ride.hatch = 1 - q;
  });
  G.ride = null;
  await wait(300);
  Sound.play('thud');
  S.stool = 'basket';
  return say(k, 'Down it goes! It will land in the laundry basket in the kitchen.');
}

async function tryLeave(k) {
  const list = missingTasks();
  if (list.length) {
    await say(k, { alma: 'We cannot leave yet. Something is missing. I can feel it.', omer: 'If we leave now, Dad will ask questions. Dad questions.', yanai: 'Bye! ...Wait. I think we forgot something.' }[k]);
    return say('dad', list[0]);
  }
  if (!S.doorUnlocked) {
    if (!has(k, 'keys')) return say(k, "Locked! Dad locks it every night. The house key is on Dad's keyring.");
    await unlockFrontDoor(k);
  }
  return cutscene(ending2);
}

const kidsSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'kids', name, rect, walk, def, on, extra);
const dadSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'dadbath', name, rect, walk, def, on, extra);
const kitchenSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'kitchen', name, rect, walk, def, on, extra);
const toDadBath = () => enterRoom(active(), 'dadbath', 92, 374, 1);
const toLandingFromBath = () => enterRoom(active(), 'landing', 236, 374, 1);
const toLanding = () => enterRoom(active(), 'landing', 92, 374, 1);
const toKidsFromLanding = () => enterRoom(active(), 'kids', 92, 374, 1);
const toHallFromKitchen = () => enterRoom(active(), 'hall', 110, 376, 1);
const toKitchenFromHall = () => enterRoom(active(), 'kitchen', 1280, 372, -1);

SPOTS.push(
  kidsSpot('toLanding', 'door to the landing', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: toLanding, open: toLanding, use: toLanding, push: toLanding,
    look: { all: "The landing. Mom and Dad's room, the stairs, and the way to breakfast." },
  }),
  kidsSpot('switch', 'light switch', [148, 134, 42, 66], [196, 364, -1], 'use', {
    look: k => say(k, S.toothUnder ? 'The light switch. The tooth fairy needs it to be dark...' : 'The light switch. On is for mornings. Off is for fairies.'),
    use: lightSwitch, push: lightSwitch, pull: lightSwitch, close: lightSwitch,
  }),
  kidsSpot('bunk', 'bunk bed', [196, 34, 238, 290], [312, 366], 'look', {
    look: { alma: 'My top bunk. The view is great. The ceiling is very close.', omer: "My bottom bunk. Alma's ladder squeaks every morning. It is my alarm clock.", yanai: 'Alma and Omer\'s bunk bed. One day I will be on top. Of everything.' },
    use: { all: 'No time for sleeping! ...Okay, one second. ...Okay, done.' },
    pull: { all: 'I tried to make the bed. The bed said no.' },
  }),
  kidsSpot('curtains', 'curtains', [440, 42, 166, 210], [520, 362], 'look', {
    look: { all: 'The sun is trying to get in. The curtains are winning.' },
    open: { all: 'If I open the curtains, the sun will see my hair. Not yet.' },
    pull: { all: 'If I open the curtains, the sun will see my hair. Not yet.' },
  }),
  kidsSpot('fan', () => (S.fan === 'shoes' ? 'ceiling fan with shoes' : 'ceiling fan'), [596, 20, 170, 110], [664, 366], 'look', {
    look: k => say(k, S.fan === 'shoes' ? "Omer's shoes are hanging from the fan. Tied together by the laces. Classic Omer." : 'The ceiling fan. Shoe-free, for now.'),
    pickup: { all: 'Way too high. There is a string to pull, though.' },
    use: pullFan, useWith: { umbrella: pullFan, stool: fanStool },
  }),
  kidsSpot('fanCord', 'fan string', [652, 52, 28, 108], [668, 370], 'pull', {
    look: k => say(k, S.string === 'snapped' ? 'The fan string snapped. What is left is way up there. Something long could hook it.' : 'The fan string. Hooked and ready.'),
    pull: pullFan, use: pullFan, useWith: { umbrella: pullFan, stool: fanStool },
  }),
  kidsSpot('poster', 'dinosaur poster', [700, 66, 124, 106], [760, 366], 'look', {
    look: { yanai: 'The T-rex! He has tiny arms. Like me in the morning.', all: 'A T-rex saying RAWR. Yanai says it every morning too.' },
    talk: { yanai: 'Rawr! ...He said rawr back. I think.', all: 'Good morning, T-rex. You look how I feel.' },
  }),
  kidsSpot('yanaiBed', "Yanai's bed", [612, 236, 276, 90], [760, 372], 'look', {
    look: { yanai: 'My bed! Dinosaur blanket. Dinosaur pillow. Dinosaur crumbs.', all: "Yanai's bed. Dinosaur blanket. Dinosaur crumbs." },
    use: { all: 'If I lie down now, I wake up at lunch.' },
  }),
  kidsSpot('pillow', () => (S.toothUnder ? 'pillow with a tooth under it' : "Yanai's pillow"), [624, 226, 92, 40], [700, 372, -1], 'look', {
    look: k => say(k, S.toothUnder ? 'The tooth is under there. Waiting. Like a tiny white ninja.' : 'The pillow. The tooth fairy\'s office.'),
    pickup: k => say(k, S.toothUnder ? 'Do not touch it! The fairy is coming!' : 'Not now, pillow. We will cuddle tonight.'),
    useWith: { tooth: putTooth },
  }),
  kidsSpot('coin', 'shiny coin', [646, 222, 48, 30], [700, 372, -1], 'pickup', {
    look: { all: 'A shiny coin under the pillow! The tooth fairy pays in cash.' },
    pickup: takeCoin, use: takeCoin,
  }, { when: () => S.coin === 'pillow' }),
  kidsSpot('desk', 'desk', [890, 226, 126, 104], [950, 372], 'look', {
    look: { all: 'Our desk. It is for homework. It is mostly for gumballs.' },
    open: { all: 'Pencils, a rubber, and a very old apple.' },
  }),
  kidsSpot('gumball', 'gumball machine', [910, 100, 84, 128], [930, 372], 'look', {
    look: k => say(k, S.gumball === 'shoes' ? "A gumball machine. Full of gumballs... and NEGEV'S SHOES?|How did he even... It needs a coin." : 'Empty. It gave its best gumballs. And some shoes.'),
    pickup: { all: 'It is screwed to the desk. Dad says it teaches us about money.' },
    open: { all: 'It only opens for coins. It is very strict.' },
    push: { all: 'I shook it. A gumball winked at me.' },
    use: k => say(k, S.gumball === 'shoes' ? 'It needs a coin. We are children. We have zero coins.' : 'It is empty. I turned it anyway. Nothing. Like my piggy bank.'),
    useWith: { coin: k => (S.gumball === 'shoes' ? gumballMachine(k) : say(k, 'It is empty now. Save the coin.')) },
  }),
  kidsSpot('toybox', 'toy box', [1016, 260, 102, 80], [1066, 376], 'open', {
    look: { all: 'The toy box. Everything we lose ends up in here. Except socks.' },
    open: openToybox, use: openToybox,
    close: async k => {
      S.toybox = false;
      Sound.play('door');
      await say(k, 'Closed. The toys can sleep.');
    },
  }),
  kidsSpot('spinner', 'fidget spinner', [1040, 236, 52, 36], [1066, 376], 'pickup', {
    look: { all: 'A fidget spinner! Our most powerful weapon.' },
    pickup: takeSpinner, use: takeSpinner,
  }, { when: () => S.toybox && S.spinner === 'toybox' }),
  kidsSpot('shoesFloor', "Omer's sneakers", [800, 346, 76, 34], [780, 384, 1], 'pickup', {
    look: { all: "Omer's sneakers. They landed perfectly. Unlike Omer, usually." },
    pickup: takeShoes, use: takeShoes,
  }, { when: () => S.fan === 'floor' }),
  kidsSpot('chute', 'laundry chute', [1122, 130, 70, 120], [1156, 366], 'use', {
    look: { yanai: 'The laundry chute! It goes all the way down to the kitchen. It is my secret slide.', all: 'The laundry chute. Only Yanai is still small enough to fit. Or something about stool-sized.' },
    use: slideChute, open: slideChute, walk: k => (k === 'yanai' ? slideChute(k) : undefined),
    useWith: { stool: dropStool, any: { all: 'If I throw that down, it will get lost in the socks forever.' } },
  }),
  kidsSpot('flashlight', "Negev's flashlight", [1084, 246, 32, 30], [1066, 376], 'pickup', {
    look: { all: "Negev's flashlight. He uses it to find monsters. He has never found one. He is very disappointed." },
    pickup: async k => {
      S.flashlight = 'taken';
      gain(k, 'flashlight');
      Sound.play('click');
      await say(k, 'Click. ...Click. Nothing. The batteries are gone. Dad borrowed them for the TV remote. Again.');
    },
  }, { when: () => S.toybox && S.flashlight === 'toybox' }),
  kidsSpot('glasses', "Dad's glasses", [674, 230, 46, 30], [700, 372, -1], 'pickup', {
    look: { all: "Dad's glasses. The tooth fairy dropped them in the dark. The tooth fairy is very short-sighted." },
    pickup: async k => {
      S.glasses = 'taken';
      gain(k, 'glasses');
      await say(k, k === 'yanai' ? 'The tooth fairy wears glasses! Just like Dad. What a coincidence.' : 'Dad\'s glasses. He will be blind as a bat without them. A bat with wings.');
    },
  }, { when: () => S.glasses === 'bed' }),
  kidsSpot('wardrobe', 'wardrobe', [1198, 40, 102, 286], [1180, 368, 1], 'look', {
    look: { alma: 'Our wardrobe. My side is organised by colour. Omer\'s side is organised by smell.', omer: 'Our wardrobe. My side is a volcano. It is a system.', yanai: 'The wardrobe! I hid in there for a whole hour once. Nobody noticed.' },
    open: { all: 'Clothes, more clothes, and one sock that is not ours. Nothing we need.' },
    close: { all: 'It is closed. Mostly. Something is sticking out. A sleeve.' },
  }),

  dadSpot('toLandingFromBath', 'landing', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: toLandingFromBath, open: toLandingFromBath, use: toLandingFromBath, push: toLandingFromBath,
    look: { all: 'Back to the landing.' },
  }),
  dadSpot('bathWindow', 'window', [180, 58, 142, 128], [250, 362], 'look', { look: { all: 'Sunny. The bus stop is out there, waiting for us.' } }),
  dadSpot('mirror', 'mirror', [404, 38, 236, 180], [400, 368, 1], 'look', {
    look: k => say(k, S.wings ? 'The mirror is all fogged up. That is why he has not noticed the wings.' : 'The mirror is all fogged up. Dad shaves by feel. It shows.'),
  }),
  dadSpot('dad', 'Dad', [468, 126, 112, 250], [404, 372, 1], 'talk', {
    look: k => say(k, S.wings ? 'Dad, shaving. Still wearing the tooth fairy wings. He has no idea.' : "Dad. He has been shaving for twenty minutes. The shaver buzzes and the hairs fly everywhere. Like a tiny brown snowstorm."),
    talk: dadTalk2,
    push: { all: 'Never push a man holding a shaver.' },
    pull: { all: 'Never pull a man holding a shaver.' },
    pickup: { all: 'He is too big. And too wet.' },
    give: { slip: k => giveSlip(k), signedSlip: { all: 'He already signed it. Twice would be showing off.' }, pen: givePen, glasses: giveGlasses, coin: { all: 'Dad, want this coin?|...He said keep it. Fairies have plenty.' }, any: k => say('dad', 'Not now, I am holding a shaver!') },
    useWith: { slip: k => giveSlip(k), pen: givePen, glasses: giveGlasses, phone: phoneInTheMorning, any: k => say('dad', 'Not now, I am holding a shaver!') },
  }),
  dadSpot('stool', "Yanai's stool", [680, 318, 64, 50], [700, 380, -1], 'pickup', {
    look: { yanai: 'My stool! I use it to reach the sink. And the cookies.', all: "Yanai's stool. He uses it to reach the sink. And the cookies." },
    pickup: async k => {
      S.stool = 'taken';
      gain(k, 'stool');
      await say('dad', 'Take it. I am tall enough. Mostly.');
      await say(k, 'Got the stool. Now we can reach high things!');
    },
  }, { when: () => S.stool === 'bath' }),
  dadSpot('deodorant', 'deodorant', [606, 188, 30, 52], [650, 370, -1], 'look', {
    look: { all: "Dad's deodorant. It smells like a forest that went to the gym." },
    pickup: { all: 'If I take it, Dad will smell less like Dad. Unthinkable.' },
  }),
  dadSpot('shower', 'shower curtain', [712, 18, 210, 310], [884, 368, -1], 'open', {
    look: k => say(k, S.showerOpen ? "Dad's shower. Mom calls it the singing booth. A rubber duck lives here. And now a robot." : S.batteries === 'taken' ? "Dad's shower. Mom calls it the singing booth." : "Dad's shower. Mom calls it the singing booth.|Wait. Something behind the curtain is beeping. And glowing."),
    open: openShower,
    pull: openShower,
    close: async k => {
      if (!S.showerOpen) return say(k, 'It is already closed.');
      S.showerOpen = false;
      Sound.play('squeak');
      return say(k, 'Swish. Privacy for the duck.');
    },
  }),
  dadSpot('robot', 'toy robot', [754, 254, 72, 74], [884, 368, -1], 'open', {
    look: k => say(k, S.batteries === 'taken' ? 'The robot. Eyes dark. Fast asleep. It runs on batteries. Ran.' : k === 'omer' ? 'My robot! Dad hid it in the shower after it drove into the bath. ONE time!|Its batteries are in a little hatch on its back.' : "Omer's robot. Dad hid it in the shower after it drove into the bath.|It runs on batteries. There is a little hatch on its back."),
    open: openRobot,
    pickup: { all: 'Dad hid it here. It stays here. That is the deal. But nobody said I cannot OPEN it.' },
    talk: k => say(k, S.batteries === 'taken' ? 'Hello? ...It is asleep.' : 'Beep boop? ...It blinked at me!'),
    push: k => say(k, S.batteries === 'taken' ? 'It does not roll without batteries.' : 'Bzzz! It rolled to the bath mat and turned around. Good robot.'),
    use: k => say(k, S.batteries === 'taken' ? 'No batteries, no robot.' : 'It waves its arms. It wants to play. Not now, robot.'),
  }, { when: () => S.showerOpen }),
  dadSpot('towel', 'towel', [666, 104, 46, 86], [690, 368], 'look', { look: { all: 'A pink towel. Dad says it is "salmon".' } }),

  kitchenSpot('pantry', 'pantry', [14, 66, 124, 258], [92, 368, -1], 'open', {
    look: k => say(k, S.pantryLit ? 'Rice, pasta, cat food, and a secret chocolate stash. Not so secret now.' : S.pantry ? 'Pitch dark in there. The light bulb is dead.' : 'The pantry. Food lives here. So does the cat food.'),
    open: async k => {
      if (!S.pantry) {
        S.pantry = true;
        Sound.play('door');
      }
      if (S.pantryLit) return say(k, 'It is open. I can smell the chocolate.');
      if (has(k, 'flashlight')) return lightPantry(k);
      if (S.flashlightOn) return say(k, "Still pitch dark. Whoever has Negev's flashlight should shine it in here.");
      return say(k, { alma: 'It is pitch dark in there. The light bulb is dead. I need a light.', omer: 'It is SO dark. Something in there could be looking at me. I need a light.', yanai: 'It is too dark! I am not going in without a light. Monsters love pantries.' }[k]);
    },
    useWith: { flashlight: k => lightPantry(k) },
    close: async k => {
      S.pantry = false;
      Sound.play('door');
      await say(k, 'Closed. Goodbye, chocolate.');
    },
  }),
  kitchenSpot('catFood', 'cat food', [36, 196, 74, 64], [92, 368, -1], 'pickup', {
    look: { all: 'Crunchy Fish Bites. The cat would sell us all for one.' },
    pickup: async k => {
      S.catFood = 'taken';
      gain(k, 'catFood');
      Sound.play('crank');
      await say(k, k === 'yanai' ? 'It rattles! Like a maraca made of fish.' : 'Got the cat food. Every cat in the street can hear it.');
    },
  }, { when: () => S.pantryLit && S.catFood === 'pantry' }),
  kitchenSpot('bread', 'bread', [54, 168, 50, 30], [92, 368, -1], 'pickup', {
    look: { all: 'A loaf of bread. Sliced. Ready for sandwiches.' },
    pickup: async k => {
      S.bread = 'taken';
      gain(k, 'bread');
      await say(k, 'Bread! Now we need something to put on it.');
    },
  }, { when: () => S.pantryLit && S.bread === 'pantry' }),
  kitchenSpot('chuteOut', 'laundry chute', [186, 172, 80, 94], [228, 364], 'look', {
    look: { all: 'The bottom of the laundry chute. Everything lands here. Socks, towels, Yanai.' },
    use: { all: 'It only goes down. Even Yanai cannot climb up it.' },
  }),
  kitchenSpot('stoolBasket', 'stool', [184, 252, 76, 40], [232, 382], 'pickup', {
    look: { all: 'The stool! It landed on the towels. Perfectly.' },
    pickup: async k => {
      S.stool = 'taken';
      gain(k, 'stool');
      await say(k, 'Got the stool. Now, what is too high around here...');
    },
  }, { when: () => S.stool === 'basket' }),
  kitchenSpot('basket', () => (S.bottle === 'basket' ? 'laundry basket with a bottle' : 'laundry basket'), [178, 282, 104, 66], [232, 382], 'look', {
    look: k => say(k, S.bottle === 'basket' ? "The laundry basket. Socks, towels... and Negev's bottle!" : 'Just laundry. Warm laundry. I will not say what I just did.'),
    pickup: async k => {
      if (S.bottle !== 'basket') return say(k, 'I am not carrying laundry. That is how they get you.');
      S.bottle = 'taken';
      gain(k, 'bottle');
      return say(k, 'Got the bottle. It smells of socks. Better wash it. ...Later.');
    },
  }),
  kitchenSpot('fridge', 'fridge', [288, 40, 146, 290], [362, 366], 'open', {
    look: k => say(k, S.fridgeLocked ? 'The fridge. Covered in our drawings. And a baby lock, so Negev cannot get in. Neither can we.' : 'The fridge. Covered in our drawings. Mostly of Dad with big ears.'),
    useWith: { keys: k => unlockFridge(k), stool: k => reachCheerios(k) },
    open: async k => {
      if (S.fridgeLocked) {
        if (!has(k, 'keys')) return say(k, 'Locked! Dad\'s baby lock. It only opens with the magnet key on Dad\'s keyring.');
        await unlockFridge(k);
      }
      S.fridge = true;
      Sound.play('door');
      await say(k, 'Milk. Lunchboxes. And a yoghurt from the Stone Age.');
    },
    close: async k => {
      S.fridge = false;
      Sound.play('door');
      await say(k, 'Closed. The cold stays in. Dad would be proud.');
    },
  }),
  kitchenSpot('cheerios', 'Cheerios', [314, 0, 92, 44], [362, 364], 'pickup', {
    look: { all: 'The Cheerios! On top of the fridge, where Negev cannot reach them. Neither can any of us.' },
    pickup: reachCheerios, use: reachCheerios, useWith: { stool: reachCheerios },
  }, { when: () => S.cheerios === 'top' }),
  kitchenSpot('milk', 'milk', [302, 196, 44, 56], [362, 370], 'pickup', {
    look: { all: 'Milk. For the bottle.' },
    pickup: async k => {
      S.milk = 'taken';
      gain(k, 'milk');
      await say(k, 'Got the milk. Do not shake. Do not drop. Do not drink.');
    },
  }, { when: () => S.fridge && S.milk === 'fridge' }),
  kitchenSpot('lunches', 'lunchboxes', [354, 120, 66, 56], [362, 370], 'pickup', {
    look: { all: 'Three lunchboxes. Dad was supposed to pack them last night. After the bucket thing.' },
    pickup: async k => {
      S.lunches = 'taken';
      gain(k, 'lunches');
      await say(k, 'Got the lunchboxes. They feel... light. Very light.|They are EMPTY! Dad forgot to fill them.');
    },
  }, { when: () => S.fridge && S.lunches === 'fridge' }),
  kitchenSpot('jam', 'jam jar', [310, 270, 40, 52], [362, 370], 'pickup', {
    look: { all: 'Strawberry jam. The good one. Not the one with bits.' },
    pickup: async k => {
      S.jam = 'taken';
      gain(k, 'jam');
      await say(k, 'Jam! Bread would like to meet it.');
    },
  }, { when: () => S.fridge && S.jam === 'fridge' }),
  kitchenSpot('kitchenWindow', 'window', [540, 52, 152, 148], [616, 364], 'look', { look: { all: 'Sunny! The bus stop is right outside.' } }),
  kitchenSpot('sink', 'sink', [560, 224, 100, 30], [610, 366], 'look', {
    look: { all: 'Dishes from last night. Nobody saw anything.' },
    useWith: { bottle: washBottle, milkBottle: { all: 'It is already full. Washing it now would be a very wet mistake.' }, any: { all: 'That does not need washing. Probably.' } },
    use: { alma: 'Hands: washed.', omer: 'I washed one hand. The other one is resting.', yanai: 'I washed my face! ...And the floor.' },
  }),
  kitchenSpot('kettle', 'kettle', [700, 186, 52, 52], [722, 366], 'look', {
    look: { all: "Dad's coffee kettle. Still hot. Without it, he is just a man in pyjamas." },
    use: { all: 'No way. Hot water is for grown-ups. That is the rule.' },
    useWith: { any: { all: 'Not the kettle! Hot water is for grown-ups.' } },
  }),
  kitchenSpot('warmer', 'bottle warmer', [754, 188, 34, 50], [770, 366], 'look', {
    look: { all: "Negev's bottle warmer. Put a bottle in, press the button, it beeps. Safe for kids. Mom checked." },
    use: { all: 'It is empty. It needs a bottle of milk in it.' },
    useWith: { milkBottle: warmBottle, milk: { all: 'Warm it in the bottle, not in the carton.' }, bottle: { all: 'Milk first. Then warm.' }, any: { all: 'That does not need warming.' } },
  }),
  kitchenSpot('negev', 'Negev', [812, 108, 136, 240], [790, 378, 1], 'talk', {
    look: k => say(k, S.holder && actors[S.holder].spinning ? 'He is hypnotised. It is the quietest he has ever been.' : S.negevShoes && S.negevFed && S.negevBottle ? 'Fed, watered and shoed. Our work here is done.' : 'Negev, in his high chair. He has the face of someone planning something.'),
    talk: negevTalk,
    pickup: { all: 'He is strapped in. That is the only reason the kitchen is still standing.' },
    push: { all: 'You do not push the baby. The baby pushes you.' },
    give: {
      cheerios: feedCheerios,
      milkBottle: giveBottle,
      negevShoes: putNegevShoes,
      bottle: async k => {
        await say('negev', 'EMPTY! NO WANT!');
        return say(k, 'Fair. It needs milk.');
      },
      milk: async k => {
        await say('negev', 'NO! IN BABA!');
        return say(k, 'He wants it in the bottle. He has standards.');
      },
      spinner: hypnotise,
      lunches: async k => {
        await say('negev', 'MINE LUNCH!');
        return say(k, 'No. He eats at daycare. He eats a lot at daycare.');
      },
      any: async k => {
        await say('negev', 'NO WANT!');
        return say(k, 'He threw it back. Rude, but fair.');
      },
    },
    useWith: { phone: usePhone2, negevShoes: putNegevShoes, cheerios: feedCheerios, milkBottle: giveBottle },
  }),
  kitchenSpot('clock', 'kitchen clock', [974, 64, 72, 72], [1010, 364], 'look', {
    look: k => say(k, `${clockTime(S.minute)}. The bus comes at 7:30.`),
    pickup: { all: 'It is up high. And it has to stay. Without it, we would never know how late we are.' },
  }),
  kitchenSpot('bags', 'school bags', [1056, 110, 132, 126], [1122, 366], 'look', {
    look: { all: 'Our school bags. Packed since yesterday. By Alma. Because Alma.' },
    pickup: { all: 'We grab them on the way out.' },
  }),
  kitchenSpot('toHall', 'hall', [1212, 62, 148, 260], [1290, 368, 1], 'walk', {
    walk: toHallFromKitchen, use: toHallFromKitchen, open: toHallFromKitchen,
    look: { all: 'The hall. The front door is through there.' },
  }),
  kitchenSpot('slip', "Alma's permission slip", [474, 200, 54, 40], [500, 366], 'pickup', {
    look: { alma: 'My zoo trip slip! It says a parent must sign it. Today is the last day.', all: "Alma's zoo trip slip. A parent has to sign it. Today." },
    pickup: async k => {
      S.slip = 'taken';
      gain(k, 'slip');
      await say(k, k === 'alma' ? 'If Dad does not sign it, I spend the zoo trip in the library.' : 'Alma\'s slip. Dad has to sign it.');
    },
  }, { when: () => S.slip === 'counter' }),
);

function hintText2() {
  const someone = i => KIDS.find(k => has(k, i));
  if (!S.omerShoes) {
    const s = someone('shoes');
    if (s) return ['Omer! Shoes go on feet!', `${NAMES[s]} should GIVE the sneakers to Omer.`];
    if (S.fan === 'floor') return ['Somebody pick up those shoes!', "PICK UP Omer's sneakers from the floor."];
    if (S.string === 'hooked') return ['Omer, where did you throw your shoes last night? Look UP.', 'PULL the string of the ceiling fan.'];
  }
  if (!S.negevFed) {
    const s = someone('cheerios');
    if (s && S.songAsked && !S.knowsSong) return ['Only Mom knows the Cheerios song. Who can reach Mom?', 'Alma should USE her phone to text Mom.'];
    if (s) return ['Negev is starving!', `${NAMES[s]} should GIVE the Cheerios to Negev.`];
    if (S.stool === 'fridge') return ['The Cheerios are up high.', 'PICK UP the Cheerios from the top of the fridge.'];
    const stool = someone('stool');
    if (stool && actors[stool].room === 'kitchen') return ['The Cheerios are on top of the fridge.', `${NAMES[stool]} should USE the stool with the fridge.`];
    if (S.stool === 'basket') return ['Something fell down the laundry chute.', 'PICK UP the stool from the laundry basket in the kitchen.'];
  }
  if (!S.omerShoes) {
    const s = someone('umbrella');
    if (s) return ['That umbrella has a long hook.', `${NAMES[s]} should USE the umbrella with the fan string in the kids' room.`];
  }
  if (!S.bookcase) {
    if (someone('stool')) return ['The red book on the top shelf looks interesting.', `${NAMES[someone('stool')]} should PULL the red book on the top shelf of the landing bookcase.`];
    if (S.stool === 'bath') return ['The stairs are covered in my clean laundry. Do NOT touch it. Find another way down.', "Something to stand on: PICK UP Yanai's stool in Dad's bathroom (the PARENTS door on the landing)."];
  }
  if (S.bookcase && someone('stool') && S.stool === 'taken' && actors[someone('stool')].room !== 'kitchen') {
    return ['A stool will not fit down that ladder.', `${NAMES[someone('stool')]} should USE the stool with the laundry chute in the kids' room. It lands in the kitchen.`];
  }
  if (!S.omerShoes && S.string === 'snapped' && S.umbrella === 'stand') return ['The fan string snapped. You need something long with a hook.', 'PICK UP the umbrella from the stand in the hall, by the front door.'];
  if (S.fridgeLocked) {
    const keys = someone('keys');
    if (keys) return ['The magnet key opens the baby lock.', `${NAMES[keys]} should USE the keys with the fridge.`];
    if (S.cat === 'bowl') return ['The cat was playing with my keys...', "PICK UP Dad's keys where the cat was sleeping in the hall."];
    const food = someone('catFood');
    if (food) return ['The cat only moves for breakfast.', `${NAMES[food]} should USE the cat food with the cat's bowl in the hall.`];
    if (S.pantryLit) return ['The cat food is in the pantry.', 'PICK UP the cat food in the kitchen pantry.'];
    const light = someone('flashlight');
    if (light && !S.flashlightOn) {
      const batteries = someone('batteries');
      if (batteries && batteries === light) return ['Batteries and a flashlight. Hmm.', `${NAMES[light]} should USE the batteries with the flashlight.`];
      if (batteries) return ['The batteries and the flashlight need to be together.', `GIVE the batteries to ${NAMES[light]}, then USE them with the flashlight.`];
      if (!S.showerOpen) return ['The flashlight needs batteries. What else in this house runs on batteries? Something keeps beeping in my bathroom.', "OPEN the shower curtain in Dad's bathroom. Something with batteries is hiding in there."];
      return ['The flashlight needs batteries. That robot runs on batteries.', "OPEN Omer's toy robot in Dad's shower. The batteries are in a hatch on its back."];
    }
    if (light) return ['The pantry bulb is dead. Bring a light.', `${NAMES[light]} should USE the flashlight with the pantry in the kitchen.`];
    if (S.toybox) return ['Negev keeps a flashlight in the toy box.', "PICK UP Negev's flashlight from the toy box."];
    return ['The fridge has a baby lock. The key is on my keyring. The cat had it. The cat sleeps on bags. The cat wakes for food. The food is in the dark pantry.', 'Start by OPENING the toy box in your room. There is a flashlight in it.'];
  }
  if (!S.negevFed) {
    return ['The Cheerios are where I always hide them. Up high.', 'You need the stool in the kitchen. Drop it down the laundry chute in your room.'];
  }
  if (!S.negevBottle) {
    const full = someone('milkBottle');
    if (full && !S.milkWarm) return ['Negev only drinks it warm.', `${NAMES[full]} should USE the bottle of milk with the bottle warmer.`];
    if (full) return ['Negev needs his bottle!', `${NAMES[full]} should GIVE the bottle of milk to Negev.`];
    const bottle = someone('bottle');
    const milk = someone('milk');
    if (bottle && !S.bottleClean) return ['That bottle spent the night in the socks.', `${NAMES[bottle]} should USE the bottle with the kitchen sink.`];
    if (bottle && bottle === milk) return ['A bottle and some milk. Hmm.', `${NAMES[bottle]} should USE the milk with the bottle.`];
    if (bottle && milk) return ['The milk and the bottle need to be together.', `GIVE the milk to ${NAMES[bottle]}, then USE it with the bottle.`];
    if (S.bottle === 'basket') return ['Negev throws things down the laundry chute. Where does it come out?', 'PICK UP the bottle from the laundry basket in the kitchen.'];
    if (S.fridge) return ['The milk is in the fridge.', 'PICK UP the milk from the open fridge.'];
    return ['The milk is in the fridge.', 'OPEN the fridge in the kitchen.'];
  }
  if (!S.negevShoes) {
    const shoes = someone('negevShoes');
    if (shoes) {
      if (S.holder && actors[S.holder].spinning) return ['He is hypnotised! Quick!', `Switch to another kid in the kitchen and GIVE Negev his shoes.`];
      const spinner = someone('spinner');
      if (spinner && spinner !== 'omer') return ['Only Omer can do the triple-spin.', `GIVE the spinner to Omer. He should USE it with Negev, then another kid GIVES Negev his shoes.`];
      if (spinner) return ['Negev hates shoes. Distract him with something spinny.', 'Omer should USE the spinner next to Negev, then another kid GIVES him his shoes.'];
      if (S.toybox) return ['A spinner would distract him!', 'PICK UP the fidget spinner from the toy box.'];
      return ['Negev hates shoes. He needs a distraction. Check the toy box.', 'OPEN the toy box in your room.'];
    }
    if (someone('coin')) return ['That coin could buy something good.', `USE the coin with the gumball machine.`];
    if (S.coin === 'pillow') return ['Yanai! Check under your pillow!', 'PICK UP the coin under Yanai\'s pillow.'];
    if (S.toothUnder) return ['Fairies only come in the dark.', 'PUSH the light switch by the door.'];
    return ['Negev put his shoes in the gumball machine. It needs a coin. Who pays coins for teeth?', "Yanai should USE his tooth with his pillow."];
  }
  if (!someone('daycareBag')) {
    if (S.cat === 'bowl') return ["Grab Negev's bag while the cat eats!", "PICK UP Negev's frog bag in the hall."];
    const food = someone('catFood');
    if (food) return ['The cat only moves for breakfast.', `${NAMES[food]} should USE the cat food with the cat's bowl in the hall.`];
    return ["The cat is sleeping on Negev's daycare bag. She only gets up for breakfast.", 'Feed the cat. The cat food is in the pantry.'];
  }
  if (!someone('signedSlip')) {
    const bath = 'His bathroom is through the PARENTS door on the landing.';
    if (!S.dadGlasses) {
      const glasses = someone('glasses');
      if (glasses) return ['Has anyone seen my glasses?', `${NAMES[glasses]} should GIVE the glasses to Dad. ${bath}`];
      if (S.glasses === 'bed') return ['The tooth fairy dropped something.', "PICK UP Dad's glasses from Yanai's bed."];
    }
    if (!S.dadPen) {
      const pen = someone('pen');
      if (pen) return ['My pen!', `${NAMES[pen]} should GIVE the pen to Dad. ${bath}`];
      if (S.pen === 'floor') return ['My pen!', 'PICK UP the pen on the landing.'];
      if (S.pen === 'vacuum' && !S.omerShoes) return ['Omer is fast, but not in socks. He slides around like a penguin.', "Get Omer's sneakers on him first. They are hanging from the fan in the kids' room."];
      if (S.pen === 'vacuum') return ['I need a pen. That robot vacuum ran off with it. It is fast.', 'Omer is the fastest. Omer should PICK UP the robot vacuum on the landing.'];
    }
    if (S.dadPen && S.dadGlasses) {
      const slip = someone('slip');
      if (slip) return ['Bring me the slip!', `${NAMES[slip]} should GIVE the slip to Dad. ${bath}`];
      if (S.slip === 'counter') return ["Alma's zoo trip slip needs my signature. It is in the kitchen.", 'PICK UP the slip on the kitchen counter.'];
    }
  }
  if (!someone('packedLunches')) {
    const boxes = someone('lunches');
    const sandwiches = someone('sandwiches');
    if (boxes && sandwiches && boxes === sandwiches) return ['Sandwiches, meet lunchboxes.', `${NAMES[boxes]} should USE the sandwiches with the lunchboxes.`];
    if (boxes && sandwiches) return ['The sandwiches and the lunchboxes need to be together.', `GIVE the sandwiches to ${NAMES[boxes]}, then USE them with the lunchboxes.`];
    if (!boxes && S.lunches === 'fridge') return ['Your lunchboxes are in the fridge!', S.fridge ? 'PICK UP the lunchboxes.' : 'OPEN the fridge in the kitchen.'];
    if (!sandwiches) {
      const bread = someone('bread');
      const jam = someone('jam');
      if (jam && !S.jamOpen) return ['That lid is stuck. Who opens the jars in this house?', jam === 'omer' ? 'Omer should OPEN the jam.' : `GIVE the jam to Omer. Then Omer should OPEN it.`];
      if (bread && bread === jam) return ['Bread. Jam. You know what to do.', `${NAMES[bread]} should USE the bread with the jam.`];
      if (bread && jam) return ['The bread and the jam need to be together.', `GIVE the jam to ${NAMES[bread]}, then USE it with the bread.`];
      if (!jam && S.jam === 'fridge') return ['I ran out of time to fill the lunchboxes. Jam sandwiches?', S.fridge ? 'PICK UP the jam from the fridge.' : 'OPEN the fridge in the kitchen. The jam is in there.'];
      if (!bread && S.bread === 'pantry') return ['The bread is in the pantry.', 'PICK UP the bread in the pantry.'];
    }
  }
  if (!S.doorUnlocked) {
    const keys = someone('keys');
    if (keys) return ['Everything is done! The door is locked, though.', `${NAMES[keys]} should USE the keys with the front door in the hall.`];
  }
  return ['Everything is done! The bus!', 'OPEN the front door in the hall.'];
}

Object.assign(ROOMS, {
  kids: {
    width: 1300,
    minX: 60,
    maxX: 1180,
    back: kidsBack,
    props: [
      {
        y: 1,
        draw(c, t) {
          S.fanAngle += S.fanSpeed * Math.min(0.05, Math.max(0, G.t - fanDrawnAt));
          fanDrawnAt = G.t;
          at(c, 664, 46, () => {
            limb(c, [0, -46, 0, -6], 4, '#cfd6e8');
            const blades = [0, 1, 2, 3].map(i => S.fanAngle + TAU / 8 + (i * TAU) / 4).sort((a, b) => Math.sin(a) - Math.sin(b));
            for (const a of blades) {
              c.save();
              c.scale(1, 0.26);
              c.beginPath();
              c.ellipse(Math.cos(a) * 38, Math.sin(a) * 38, 34, 9, a, 0, TAU);
              c.restore();
              paint(c, '#b5733f', INK, 2);
            }
            oval(c, 0, 0, 13, 8, '#e8b178', INK, 2.2);
            const cord = S.string === 'snapped' ? 44 : 100;
            line(c, [0, 6, 0, cord], INK, 4);
            line(c, [0, 6, 0, cord], '#fff4dc', 2);
            if (S.string === 'snapped') for (const d of [-4, 0, 4]) line(c, [0, cord, d, cord + 7], INK, 2);
            else oval(c, 0, cord + 6, 5, 7.5, '#ffd23e', INK, 2);
            if (S.fan === 'shoes') {
              const shoeAngle = S.fanAngle + TAU / 8;
              const tip = [Math.cos(shoeAngle) * 68, Math.sin(shoeAngle) * 18];
              line(c, [tip[0], tip[1], tip[0], tip[1] + 30], '#fff', 2);
              at(c, tip[0], tip[1] + 46, () => drawItem(c, 'shoes'), 0.75, 0.75, Math.sin(t * 2) * 0.1);
            }
          });
        },
      },
      {
        y: 2,
        draw(c, t) {
          if (S.coin === 'pillow') glow(c, 668, 240, 40, 'rgba(255,220,90,.6)', 0.7 + Math.sin(t * 4) * 0.3);
          path(c, 'M628,262 C624,236 640,228 672,230 C700,232 716,238 712,262 C690,270 650,270 628,262Z', lin(c, 0, 228, 0, 268, '#fff', '#e2e8f5'), INK, 2.4);
          line(c, [640, 248, 660, 240], '#c8d4ea', 2);
          if (S.coin === 'pillow') at(c, 668, 252, () => drawItem(c, 'coin'), 0.5, 0.3);
          if (S.glasses === 'bed') at(c, 696, 244, () => drawItem(c, 'glasses'), 0.75, 0.75, 0.15);
          if (S.toothUnder) at(c, 702, 258, () => drawItem(c, 'tooth'), 0.3, 0.3, 0.4);
        },
      },
      {
        y: 3,
        draw(c, t) {
          at(c, 952, 230, () => {
            path(c, 'M-24,0 L-20,-40 L20,-40 L24,0Z', lin(c, -24, 0, 24, 0, '#c43030', '#ff6a5a', '#c43030'), INK, 2.5);
            oval(c, 0, -22, 8, 8, '#e8e2f2', INK, 2);
            at(c, 0, -22, () => line(c, [-6, 0, 6, 0], INK, 3), 1, 1, S.crank);
            poly(c, [-5, -8, 5, -8, 5, -4, -5, -4], '#2a1430', null);
            c.save();
            c.beginPath();
            c.arc(0, -76, 34, 0, TAU);
            c.clip();
            c.fillStyle = 'rgba(220,240,255,.5)';
            c.fillRect(-40, -112, 80, 72);
            const r = rng(9);
            const full = S.gumball === 'shoes';
            for (let i = 0; i < (full ? 34 : 6); i++) {
              const x = (r() - 0.5) * 62;
              const y = full ? -46 - r() * 52 : -46 - r() * 10;
              oval(c, x, y, 6, 6, ['#ff5fa2', '#ffd23e', '#49b4e8', '#58b368', '#e2503f'][i % 5], INK, 1.2);
            }
            if (full) at(c, 0, -76, () => drawItem(c, 'negevShoes'), 0.95, 0.95, -0.2);
            c.restore();
            oval(c, 0, -76, 34, 34, null, INK, 3);
            line(c, [-20, -94, -12, -104], 'rgba(255,255,255,.85)', 4);
            path(c, 'M-14,-108 C-12,-116 12,-116 14,-108Z', '#c43030', INK, 2.2);
          });
          if (S.gumball === 'empty') {
            for (const [x, y, col] of [[906, 226, '#ff5fa2'], [928, 228, '#ffd23e'], [990, 226, '#49b4e8'], [1004, 228, '#58b368'], [884, 362, '#e2503f'], [1040, 380, '#ffd23e']]) oval(c, x, y, 5, 5, col, INK, 1.2);
          }
        },
      },
      {
        y: 4,
        draw(c) {
          if (S.toybox) {
            poly(c, [1018, 280, 1114, 278, 1120, 226, 1024, 228], lin(c, 0, 226, 0, 280, '#e2503f', '#b8323a'), INK, 2.5);
            poly(c, [1024, 282, 1110, 280, 1108, 292, 1026, 294], '#2a1430', null);
            if (S.spinner === 'toybox') at(c, 1066, 268, () => drawSpinner(c, 0.6), 0.7, 0.7);
            if (S.flashlight === 'toybox') at(c, 1098, 262, () => drawItem(c, 'flashlight'), 0.7, 0.7, -0.5);
            at(c, 1040, 276, () => drawItem(c, 'duck'), 0.55);
          } else {
            poly(c, [1014, 280, 1118, 278, 1116, 268, 1016, 270], '#c43030', INK, 2.5);
          }
        },
      },
      {
        y: 360,
        draw(c) {
          if (S.fan !== 'floor') return;
          oval(c, 836, 372, 30, 6, 'rgba(30,5,30,.35)', null);
          at(c, 836, 360, () => drawItem(c, 'shoes'), 0.85);
        },
      },
    ],
    light(c, t) {
      for (const m of motes) {
        c.fillStyle = `rgba(255,240,190,${0.15 + 0.3 * Math.max(0, Math.sin(t + m.p))})`;
        c.fillRect(470 + ((m.x + t * 5) % 160), 240 + (m.y % 170) + Math.sin(t * 0.4 + m.p) * 10, m.r, m.r);
      }
      drawDarkness(c, 1300);
    },
  },
  dadbath: {
    width: 960,
    minX: 60,
    maxX: 900,
    back: dadBathBack,
    props: [
      { y: 1, draw: drawFoggedMirror },
      { y: 360, draw: c => S.stool === 'bath' && at(c, 712, 352, () => drawItem(c, 'stool'), 1.4) },
      { y: 330, draw: (c, t) => S.showerOpen && at(c, 790, 326, () => drawToyRobot(c, t, S.batteries !== 'taken'), 0.95) },
      { y: 331, draw: drawShowerCurtain },
      {
        y: 372,
        draw(c, t) {
          oval(c, 522, 374, 44, 8, 'rgba(30,5,30,.35)', null);
          at(c, 520, 372, () => drawDadBack(c, t), 0.95);
        },
      },
    ],
    light(c, t) {
      drawMutter(c, t);
      for (let i = 0; i < 6; i++) {
        const q = (t * 0.08 + i / 6) % 1;
        c.save();
        c.globalAlpha = Math.sin(q * Math.PI) * 0.35;
        oval(c, 760 + (i * 37) % 150, 300 - q * 280, 26 + i * 3, 16, 'rgba(255,255,255,.6)', null);
        c.restore();
      }
    },
  },
  kitchen: {
    width: 1400,
    minX: 60,
    maxX: 1340,
    back: kitchenBack,
    props: [
      {
        y: 2,
        draw(c) {
          if (S.cheerios === 'top') at(c, 360, 22, () => drawItem(c, 'cheerios'), 0.8, 0.8, 0.06);
          if (S.fridge) {
            drawOpenFridge(c);
            if (S.lunches === 'fridge') at(c, 386, 154, () => drawItem(c, 'lunches'), 1.05);
            if (S.milk === 'fridge') at(c, 324, 228, () => drawItem(c, 'milk'), 0.95);
            if (S.jam === 'fridge') at(c, 330, 298, () => drawItem(c, 'jam'), 0.95);
            at(c, 398, 232, () => oval(c, 0, 0, 14, 10, '#9fd06a', INK, 2));
          } else {
            path(c, 'M290,62 C290,48 300,40 314,40 L410,40 C424,40 434,48 434,62 L434,330 L290,330Z', lin(c, 290, 0, 434, 0, '#d8e6f4', '#fbfdff', '#c9d8e8'), INK, 3);
            line(c, [290, 130, 434, 130], INK, 2.5);
            limb(c, [420, 74, 420, 116], 4, '#9fb2c8');
            limb(c, [420, 150, 420, 222], 4, '#9fb2c8');
            for (const [x, y, w, h, r, col] of [[306, 150, 44, 38, -0.08, '#fff6dc'], [356, 168, 46, 52, 0.06, '#ffe3f0'], [310, 236, 50, 40, 0.04, '#e4f6ff']]) {
              at(c, x + w / 2, y + h / 2, () => {
                poly(c, [-w / 2, -h / 2, w / 2, -h / 2, w / 2, h / 2, -w / 2, h / 2], col, INK, 1.6);
                oval(c, 0, -2, w * 0.22, h * 0.25, '#ffc79a', INK, 1.4);
                oval(c, -w * 0.28, -4, 4, 6, '#ffc79a', INK, 1.4);
                oval(c, w * 0.28, -4, 4, 6, '#ffc79a', INK, 1.4);
              }, 1, 1, r);
              oval(c, x + w / 2, y - 2, 3, 3, ['#e2503f', '#49b4e8', '#58b368'][Math.floor(x) % 3], INK, 1.2);
            }
          }
        },
      },
      {
        y: 330,
        draw(c) {
          path(c, 'M180,300 L276,298 L270,346 L186,348Z', lin(c, 0, 298, 0, 348, '#e8c48a', '#c49a5c'), INK, 2.5);
          for (let x = 190; x < 270; x += 12) line(c, [x, 302, x + 2, 344], 'rgba(90,50,20,.35)', 2);
          curls(c, [[196, 296, 9], [214, 292, 10], [236, 294, 9], [256, 296, 9]], '#f6f0ff', '#cfc4e8');
          oval(c, 226, 290, 12, 6, '#ff9ccf', INK, 1.6);
          if (S.bottle === 'basket') at(c, 246, 284, () => drawItem(c, 'bottle'), 0.8, 0.8, 0.5);
        },
      },
    ],
    light(c, t) {
      for (const m of motes) {
        c.fillStyle = `rgba(255,240,190,${0.12 + 0.28 * Math.max(0, Math.sin(t + m.p))})`;
        c.fillRect(560 + ((m.x + t * 5) % 220), 200 + (m.y % 200) + Math.sin(t * 0.4 + m.p) * 10, m.r, m.r);
      }
    },
  },
});

const HALL_STEPS = Array.from({ length: 10 }, (_, i) => ({ x0: 600 - (i + 1) * 38, x1: 600 - i * 38, y: 322 - (i + 1) * 28 }));
const LAUNDRY_COLORS = ['#ff9ccf', '#49b4e8', '#ffd23e', '#7fcf6a', '#fff6dc', '#e2503f', '#b48cff'];

function drawLaundryStack(c, x, y, seed, height = 3) {
  for (let i = 0; i < height; i++) {
    const w = 26 - (i % 2) * 3;
    const col = LAUNDRY_COLORS[(seed + i * 3) % LAUNDRY_COLORS.length];
    path(c, `M${x - w / 2},${y - i * 7} L${x + w / 2},${y - i * 7} L${x + w / 2 - 1},${y - i * 7 - 7} L${x - w / 2 + 1},${y - i * 7 - 7}Z`, col, INK, 1.4);
  }
}

function landingBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 330, '#a9d4b4', '#c4e4cb', '#d6eedb');
  c.fillRect(0, 0, 1200, 330);
  const r = rng(71);
  for (let i = 0; i < 70; i++) {
    const x = r() * 1200;
    const y = 20 + r() * 270;
    path(c, `M${x},${y} C${x + 6},${y - 8} ${x + 12},${y - 2} ${x + 4},${y + 6}Z`, 'rgba(70,140,90,.28)', null);
  }
  poly(c, [0, 0, 1200, 0, 1200, 12, 0, 16], '#4f8a5c');
  planks(c, 1200, 77, '#9a6a44', '#c08a5c', '#a8784e');
  skirting(c, 1200, '#f6efe2');
  poly(c, [90, 338, 840, 338, 860, 404, 70, 404], lin(c, 0, 338, 0, 404, '#b8323a', '#e2503f'), INK, 2.5);
  for (let x = 110; x < 830; x += 40) line(c, [x, 346, x + 10, 396], 'rgba(255,210,90,.5)', 3);

  sideDoor(c, 'KIDS', '#b5733f');
  at(c, 160, 0, () => sideDoor(c, 'PARENTS', '#8a5a3a'));

  poly(c, [600, 60, 740, 58, 742, 196, 602, 198], '#fff6e8', INK, 3);
  morningView(c, 610, 68, 122, 120, 23);
  line(c, [671, 68, 671, 188], '#fff6e8', 5);
  for (const [x, y, w, h, col] of [[760, 70, 56, 44, '#ffd23e'], [826, 92, 44, 56, '#49b4e8'], [770, 128, 40, 40, '#ff9ccf']]) {
    poly(c, [x, y, x + w, y - 1, x + w + 1, y + h, x + 1, y + h + 1], '#fff6dc', INK, 2.2);
    poly(c, [x + 5, y + 5, x + w - 5, y + 4, x + w - 4, y + h - 4, x + 6, y + h - 4], col, null);
    oval(c, x + w / 2, y + h / 2, w * 0.18, h * 0.2, '#ffc79a', INK, 1.3);
  }

  poly(c, [900, 306, 1200, 306, 1200, 420, 900, 420], lin(c, 0, 306, 0, 420, '#7fa88a', '#2e2440'), INK, 3);
  for (let i = 0; i < 6; i++) {
    const x = 900 + i * 52;
    const y = 322 + i * 18;
    const dark = i * 0.11;
    poly(c, [x, y, 1200, y, 1200, 420, x, 420], `rgb(${168 - i * 18},${120 - i * 14},${78 - i * 9})`, INK, 2);
    poly(c, [x, y, 1200, y, 1200, y + 5, x, y + 5], `rgba(255,220,170,${0.55 - dark})`, null);
    if (S.chapter !== 3) drawLaundryStack(c, x + 26, y + 1, i, 2 + (i % 2));
  }
  c.fillStyle = lin(c, 0, 330, 0, 420, 'rgba(20,10,30,0)', 'rgba(20,10,30,.55)');
  c.fillRect(900, 330, 300, 90);
  for (let i = 0; i < 6; i++) line(c, [920 + i * 52, 250 + i * 18, 920 + i * 52, 322 + i * 18], '#e8b178', 3);
  line(c, [904, 240, 1200, 342], INK, 9);
  line(c, [904, 240, 1200, 342], '#e8b178', 5);
  poly(c, [892, 324, 892, 238, 910, 238, 910, 324], '#c08a5c', INK, 2.5);
  oval(c, 901, 232, 11, 9, '#e8b178', INK, 2.5);
  glow(c, 671, 130, 200, 'rgba(255,235,170,.35)');
}

function drawSecretBookcase(c, t) {
  const q = S.bookcaseOpen;
  if (q > 0) {
    poly(c, [352, 322, 354, 64, 548, 62, 550, 322], '#1c1030', INK, 3);
    for (let y = 90; y < 322; y += 30) limb(c, [430, y, 470, y], 4, '#a86a3a');
    for (const x of [430, 470]) limb(c, [x, 70, x, 322], 4, '#a86a3a');
    glow(c, 450, 300, 70, 'rgba(255,200,120,.35)');
  }
  const w = 200 * (1 - q * 0.75);
  const x0 = 350 + 200 - w - q * 30;
  const skew = q * 26;
  poly(c, [x0, 322, x0, 60 - skew, x0 + w, 60, x0 + w, 322 + skew * 0.3], lin(c, x0, 0, x0 + w, 0, '#8a5a3a', '#b5733f'), INK, 3);
  if (q > 0.5) return;
  for (let s = 0; s < 5; s++) {
    const y = 108 + s * 50;
    poly(c, [x0 + 8, y, x0 + w - 8, y, x0 + w - 8, y + 6, x0 + 8, y + 6], '#6a4028', null);
    let x = x0 + 12;
    const r = rng(s + 3);
    while (x < x0 + w - 24) {
      const bw = 10 + r() * 10;
      const bh = 26 + r() * 14;
      const col = LAUNDRY_COLORS[Math.floor(r() * LAUNDRY_COLORS.length)];
      if (s === 0 && x > x0 + 120 && x < x0 + 150 && !S.bookcase) {
        poly(c, [x + 4, y, x + 4 + 16, y, x + 22, y - 38, x + 6, y - 38], '#e2503f', INK, 2);
        poly(c, [x - 2, y + 8, x + 14, y + 8, x + 22, y - 38, x + 6, y - 38], '#ff6a5a', INK, 2);
        line(c, [x + 8, y - 30, x + 16, y - 30], '#ffd23e', 2);
        x += 22;
        continue;
      }
      poly(c, [x, y, x + bw, y, x + bw, y - bh, x, y - bh], col, INK, 1.4);
      line(c, [x + 2, y - bh + 6, x + bw - 2, y - bh + 6], 'rgba(255,255,255,.6)', 1.4);
      x += bw + 1;
    }
  }
}

function vacuumX(t) {
  return S.pen === 'vacuum' ? 760 + Math.sin(t * 1.6) * 110 : 846;
}

function drawVacuum(c, t) {
  const zooming = S.pen === 'vacuum';
  const x = vacuumX(t);
  at(c, x, 340, () => {
    oval(c, 0, 4, 30, 7, 'rgba(30,5,30,.3)', null);
    if (zooming) for (const d of [34, 44, 54]) line(c, [-d, -6 + d / 10, -d - 8, -6 + d / 10], 'rgba(255,255,255,.5)', 2);
    path(c, 'M-28,0 C-28,-14 28,-14 28,0 C28,6 -28,6 -28,0Z', lin(c, 0, -14, 0, 6, '#5a6070', '#2a2e38'), INK, 2.2);
    oval(c, 0, -8, 14, 4, '#3a3f4a', INK, 1.4);
    oval(c, 10, -6, 2.5, 2.5, zooming ? (Math.sin(t * 8) > 0 ? '#ff5f5f' : '#5a1010') : '#58d060', null);
    if (zooming) {
      line(c, [18, -4, 40, -10], INK, 4.5);
      line(c, [18, -4, 40, -10], '#2b5fc0', 2.6);
      c.font = `bold 11px ${FONT}`;
      c.textAlign = 'center';
      c.fillStyle = '#ff5f5f';
      if (Math.sin(t * 5) > 0) c.fillText('BEEP!', 0, -22);
    } else {
      c.font = `bold 11px ${FONT}`;
      c.textAlign = 'center';
      c.fillStyle = '#9fd6ff';
      c.fillText('z', 18, -20 - (t * 8) % 8);
    }
  }, zooming ? Math.sign(Math.cos(t * 1.6)) || 1 : 1, 1);
}

function drawPenOnFloor(c) {
  if (S.pen !== 'floor') return;
  at(c, 742, 346, () => {
    line(c, [-14, 2, 14, -2], INK, 4.5);
    line(c, [-14, 2, 14, -2], '#2b5fc0', 2.6);
    line(c, [10, -1.5, 14, -2], '#fff', 2);
  });
}

function hallBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 330, '#f2b9a2', '#f6cdb8', '#f9dccb');
  c.fillRect(0, 0, 1240, 330);
  for (let x = 0; x < 1240; x += 40) line(c, [x, 0, x, 330], 'rgba(200,110,90,.18)', 12);
  poly(c, [0, 0, 1240, 0, 1240, 12, 0, 16], '#c8643a');
  planks(c, 1240, 91, '#8f5a36', '#b5794c', '#9a6440');
  skirting(c, 1240, '#f6efe2');
  archway(c, 12, 150, '#ffe0a0', '#2f8a8c', '#fff8ea');

  const side = [600, 322];
  HALL_STEPS.forEach(s => side.push(s.x1, s.y, s.x0, s.y));
  side.push(HALL_STEPS[9].x0, 322);
  poly(c, side, lin(c, 220, 0, 600, 0, '#c98a52', '#e8b178'), INK, 3);
  HALL_STEPS.forEach(s => {
    poly(c, [s.x0, s.y, s.x1, s.y, s.x1, s.y + 8, s.x0, s.y + 8], '#a86a3a', INK, 1.6);
  });
  path(c, 'M252,322 L252,214 C252,190 336,190 336,214 L336,322Z', lin(c, 0, 196, 0, 322, '#b5733f', '#7a4a2a'), INK, 3);
  poly(c, [264, 310, 266, 224, 324, 224, 324, 310], null, 'rgba(40,10,20,.4)', 2);
  oval(c, 322, 268, 4, 4, '#ffd15c', INK, 1.6);
  line(c, [612, 262, 212, -18], INK, 9);
  line(c, [612, 262, 212, -18], '#e8b178', 5);
  for (let i = 0; i < 10; i++) {
    const s = HALL_STEPS[i];
    line(c, [s.x1 - 8, s.y, s.x1 - 8, s.y - 58], '#e8b178', 3);
  }
  limb(c, [612, 262, 612, 322], 10, '#c98a52');

  line(c, [640, 120, 790, 118], INK, 8);
  line(c, [640, 120, 790, 118], '#a86a3a', 5);
  for (const [x, col, len] of [[662, '#3f74c4', 150], [702, null, 0], [736, '#ff7ab8', 92], [768, '#ffd23e', 84]]) {
    oval(c, x, 124, 4, 4, '#ffd15c', INK, 1.4);
    if (!col) continue;
    path(c, `M${x - 16},130 C${x - 8},122 ${x + 8},122 ${x + 16},130 L${x + 22},${124 + len} L${x - 22},${124 + len}Z`, col, INK, 2.2);
    line(c, [x, 130, x, 124 + len], 'rgba(0,0,0,.25)', 2);
  }
  poly(c, [636, 276, 800, 274, 800, 322, 636, 324], '#c98a52', INK, 2.5);
  line(c, [636, 298, 800, 297], INK, 2);
  const r = rng(13);
  for (let i = 0; i < 9; i++) {
    const x = 650 + i * 17;
    const y = i % 2 ? 296 : 320;
    path(c, `M${x - 7},${y} C${x - 8},${y - 9} ${x + 2},${y - 10} ${x + 3},${y - 6} C${x + 8},${y - 5} ${x + 10},${y - 2} ${x + 9},${y}Z`, LAUNDRY_COLORS[Math.floor(r() * 7)], INK, 1.4);
  }

  for (const [x, y, w, h, col] of [[830, 60, 60, 46, '#7fcf6a'], [904, 52, 48, 60, '#ffd23e'], [966, 66, 56, 42, '#b48cff'], [860, 124, 70, 50, '#49b4e8']]) {
    poly(c, [x, y, x + w, y - 1, x + w + 1, y + h, x + 1, y + h + 1], '#fff6dc', INK, 2.2);
    poly(c, [x + 5, y + 5, x + w - 5, y + 4, x + w - 4, y + h - 4, x + 6, y + h - 4], col, null);
    for (let i = 0; i < 3; i++) oval(c, x + w * (0.3 + i * 0.2), y + h * 0.55, 4, 5, '#ffc79a', INK, 1);
  }
  at(c, -130, 0, () => drawFrontDoorArt(c));
  glow(c, 900, 140, 260, 'rgba(255,235,190,.35)');
}

function drawHallLaundry(c, t) {
  if (S.laundry === 'stairs') {
    HALL_STEPS.forEach((s, i) => {
      if (i === 0 || i > 8) return;
      drawLaundryStack(c, s.x0 + 19, s.y, i, 2 + (i % 2));
    });
    return;
  }
  const q = S.laundryFly;
  if (q > 0 && q < 1) {
    for (let i = 0; i < 16; i++) {
      const sx = 260 + i * 22;
      const sy = 90 + (i % 5) * 40;
      const x = lerp(sx, 560 + (i % 6) * 22, q);
      const y = lerp(sy, 330, q) - Math.sin(q * Math.PI) * 80;
      at(c, x, y, () => poly(c, [-12, -5, 12, -5, 12, 5, -12, 5], LAUNDRY_COLORS[i % 7], INK, 1.4), 1, 1, q * 6 + i);
    }
  }
  if (q >= 1) {
    curls(c, [[560, 340, 18], [590, 332, 20], [622, 338, 18], [650, 344, 14], [578, 316, 14], [612, 312, 15]], '#fff6dc', '#ff9ccf');
    for (const [x, y, col] of [[548, 330, '#49b4e8'], [600, 304, '#ffd23e'], [640, 326, '#7fcf6a'], [664, 342, '#e2503f']]) at(c, x, y, () => poly(c, [-12, -5, 12, -5, 12, 5, -12, 5], col, INK, 1.4), 1, 1, x * 0.1);
  }
}

function drawCatAsleep(c, t) {
  at(c, 906, 334, () => {
    limb(c, [26, -6, 34, 2, 6, 6, -24, 2], 7, '#f2a03c');
    oval(c, 0, -14, 32, 16, '#f2a03c', INK, 2.4);
    for (const x of [-12, -2, 8]) line(c, [x, -28, x + 4, -16], '#c86a1c', 3);
    at(c, -28, -18, () => {
      poly(c, [-12, -6, -10, -20, -2, -10], '#f2a03c', INK, 2);
      poly(c, [2, -10, 10, -20, 12, -6], '#f2a03c', INK, 2);
      oval(c, 0, 0, 14, 12, '#f2a03c', INK, 2.2);
      path(c, 'M-8,-1 Q-5,2 -2,-1', null, INK, 1.8);
      path(c, 'M3,-1 Q6,2 9,-1', null, INK, 1.8);
      oval(c, 0.5, 4, 2, 1.5, '#ff7a9c', null);
    });
    c.font = `bold ${14 + Math.sin(t * 2) * 2}px ${FONT}`;
    c.fillStyle = '#fff6dc';
    c.textAlign = 'center';
    const z = (t * 0.6) % 1;
    c.globalAlpha = 1 - z;
    c.fillText('z', -40 - z * 10, -36 - z * 30);
    c.globalAlpha = 1;
  });
}

function drawCatEating(c, t, x = 1008, face = 1, eating = true) {
  at(c, x, 344, () => {
    limb(c, [14, -6, 28, -20, 26, -40 + Math.sin(t * 2) * 4], 6, '#f2a03c');
    oval(c, 4, -20, 16, 20, '#f2a03c', INK, 2.4);
    for (const y of [-30, -20, -10]) line(c, [-6, y, 6, y + 2], '#c86a1c', 3);
    at(c, -14, -8 + (eating ? Math.abs(Math.sin(t * 6)) * 2 : Math.sin(t * 14) * 1.5), () => {
      poly(c, [-12, -6, -10, -20, -2, -10], '#f2a03c', INK, 2);
      poly(c, [2, -10, 10, -20, 12, -6], '#f2a03c', INK, 2);
      oval(c, 0, 0, 13, 11, '#f2a03c', INK, 2.2);
      line(c, [-7, -1, -3, -1], INK, 1.8);
      line(c, [3, -1, 7, -1], INK, 1.8);
    });
    if (!eating) for (const f of [-1, 1]) limb(c, [f * 8, -4, f * 8 + Math.sin(t * 14 + f) * 5, 6], 5, '#f2a03c');
  }, face, 1);
}

function drawHallFloor(c, t) {
  poly(c, [1036, 334, 1040, 294, 1066, 294, 1070, 334], lin(c, 1036, 0, 1070, 0, '#3f8fd6', '#5fc0ff'), INK, 2.4);
  oval(c, 1053, 294, 17, 4, '#2a6fb0', INK, 1.6);
  if (S.umbrella === 'stand') at(c, 1054, 266, () => drawItem(c, 'umbrella'), 1.3);
  oval(c, 990, 350, 22, 7, '#5d9de8', INK, 2);
  if (S.keys === 'cat') at(c, 946, 348, () => drawItem(c, 'keys'), 0.7, 0.7, 0.3);
  oval(c, 990, 348, 15, 4, S.cat === 'bowl' || G.catWalk != null ? '#a8642a' : '#3f74c4', null);
  if (!S.bagTaken) at(c, 896, 340, () => drawItem(c, 'daycareBag'), 1.3);
  if (G.catWalk != null) drawCatEating(c, t, lerp(906, 1030, G.catWalk), -1, false);
  else if (S.cat === 'bag') drawCatAsleep(c, t);
  if (S.cat === 'bowl') drawCatEating(c, t);
}

Object.assign(ITEMS, {
  stool(c) {
    poly(c, [-20, -8, 20, -8, 18, -16, -18, -16], '#5fc0ff', INK, 2.4);
    for (const x of [-14, 14]) limb(c, [x, -8, x * 1.2, 18], 6, '#3f8fd6');
    line(c, [-15, 6, 15, 6], INK, 2);
    oval(c, 0, -12, 5, 2.4, '#ffd23e', null);
  },
  flashlight(c) {
    path(c, 'M-18,-6 L6,-6 L16,-11 L16,11 L6,6 L-18,6 C-21,6 -21,-6 -18,-6Z', lin(c, 0, -10, 0, 10, '#ffd23e', '#e8a23a'), INK, 2.2);
    oval(c, 16, 0, 3, 11, '#fffbe0', INK, 1.6);
    poly(c, [-6, -6, -2, -6, -2, 6, -6, 6], '#e2503f', null);
    for (const [x, y] of [[-12, 0], [-8, -2]]) oval(c, x, y, 1.4, 1.4, INK, null);
  },
  keys(c) {
    oval(c, -6, -6, 9, 9, null, '#c9ccd6', 3);
    poly(c, [0, -2, 18, -2, 18, 2, 14, 2, 14, 6, 10, 6, 10, 2, 0, 2], '#ffd23e', INK, 1.6);
    poly(c, [-10, 2, -6, 20, -2, 18, -4, 12, -1, 11, -3, 5], '#c9ccd6', INK, 1.6);
    oval(c, -16, 4, 6, 6, '#e2503f', INK, 1.6);
    oval(c, -16, 4, 2, 2, '#fff', null);
  },
  umbrella(c) {
    limb(c, [0, -24, 0, 16], 3.4, '#6a4028');
    path(c, 'M0,16 C0,24 -10,24 -10,16', null, '#6a4028', 3.4);
    path(c, 'M-6,-24 C-4,-6 -2,6 0,8 C2,6 4,-6 6,-24Z', lin(c, -6, 0, 6, 0, '#2b5fc0', '#4f86e8'), INK, 2);
    line(c, [0, -24, 0, -30], INK, 2);
  },
  glasses(c) {
    for (const x of [-10, 10]) oval(c, x, 0, 8, 7, 'rgba(200,235,255,.6)', INK, 2.4);
    path(c, 'M-2,-1 Q0,-4 2,-1', null, INK, 2.2);
    line(c, [-18, -2, -24, -6], INK, 2.2);
    line(c, [18, -2, 24, -6], INK, 2.2);
  },
  pen(c) {
    line(c, [-16, 8, 16, -8], INK, 6);
    line(c, [-16, 8, 16, -8], '#2b5fc0', 3.6);
    line(c, [12, -6, 16, -8], '#fff', 2.4);
    line(c, [-6, 2, -2, 0], '#ffd23e', 3);
  },
  slip(c) {
    poly(c, [-15, -20, 15, -20, 15, 20, -15, 20], '#fffdf6', INK, 2);
    for (let y = -12; y < 8; y += 6) line(c, [-10, y, 10, y], '#9aa3b8', 1.6);
    poly(c, [-6, -26, 6, -26, 6, -18, -6, -18], '#e2503f', INK, 1.4);
    line(c, [-10, 14, 2, 14], '#9aa3b8', 1.6);
  },
  signedSlip(c) {
    poly(c, [-15, -20, 15, -20, 15, 20, -15, 20], '#fffdf6', INK, 2);
    for (let y = -12; y < 8; y += 6) line(c, [-10, y, 10, y], '#9aa3b8', 1.6);
    path(c, 'M-11,15 C-6,6 -4,18 0,10 C3,4 5,16 11,11', null, '#2b5fc0', 2);
    path(c, 'M8,4 C6,0 12,0 10,4 C14,0 16,6 10,9 C4,6 6,0 8,4Z', '#ff5fa2', null);
  },
  catFood(c) {
    path(c, 'M-16,-20 L16,-20 L18,22 L-18,22Z', lin(c, -18, 0, 18, 0, '#49b4e8', '#8fd0ff', '#3f8fd6'), INK, 2.4);
    at(c, 0, 2, () => {
      path(c, 'M-10,0 C-6,-8 6,-8 10,0 C6,8 -6,8 -10,0Z', '#ffd23e', INK, 1.6);
      poly(c, [10, 0, 16, -6, 16, 6], '#ffd23e', INK, 1.6);
      oval(c, -5, -1, 1.4, 1.4, INK, null);
    });
    poly(c, [-16, -20, 16, -20, 16, -12, -16, -12], '#2b5fc0', null);
  },
  daycareBag(c) {
    path(c, 'M-16,18 L-17,-4 C-17,-18 17,-18 17,-4 L16,18 C8,22 -8,22 -16,18Z', lin(c, 0, -18, 0, 20, '#7fcf6a', '#4f9f4a'), INK, 2.4);
    for (const x of [-8, 8]) {
      oval(c, x, -16, 6, 6, '#fff', INK, 1.8);
      oval(c, x + 1, -15, 2.4, 2.6, INK, null);
    }
    path(c, 'M-8,0 Q0,6 8,0', null, INK, 2);
    poly(c, [-10, 8, 10, 8, 10, 16, -10, 16], '#58b368', INK, 1.4);
  },
});

Object.assign(ITEM_INFO, {
  stool: {
    name: "Yanai's stool",
    on: {
      look: { yanai: 'My stool. It makes me as tall as Alma. Almost.', all: "Yanai's stool. It makes anyone tall. For about one step." },
      use: { all: 'I need to put it in front of something high.' },
    },
  },
  flashlight: {
    name: "Negev's flashlight",
    on: {
      look: k => say(k, S.flashlightOn ? "Negev's flashlight. Batteries in. For finding monsters. And chocolate." : "Negev's flashlight. No batteries. Dad borrowed them for the TV remote."),
      use: k => say(k, S.flashlightOn ? 'Click. Very bright. I need somewhere dark.' : 'Click. Click. Nothing. It needs batteries.'),
      useWith: { batteries: k => loadFlashlight(k) },
    },
  },
  keys: {
    name: "Dad's keys",
    on: {
      look: { all: "Dad's keyring. The house key, the car key, and the magnet key for the fridge's baby lock. Slightly chewed. The cat." },
      use: { all: 'The magnet key opens the baby lock on the fridge.' },
    },
  },
  umbrella: {
    name: 'umbrella',
    on: {
      look: { all: "Dad's big umbrella. The handle is a hook. Good for grabbing things that are too high." },
      open: { all: 'Opening an umbrella indoors is bad luck. Also Dad would see.' },
      use: { all: 'It is not raining. I need to hook something with it.' },
    },
  },
  glasses: {
    name: "Dad's glasses",
    on: {
      look: { all: "Dad's glasses. He cannot read a thing without them. Not even a zoo slip." },
      use: { omer: 'I put them on. Everything is huge. I can see your brain.', all: 'Everything is blurry. Dad needs these more than I do.' },
    },
  },
  pen: {
    name: "Dad's pen",
    on: {
      look: { all: "Dad's pen. Slightly chewed. By the robot vacuum, this time." },
      use: { all: 'I could draw on my arm. Or I could save it for something important.' },
      useWith: { slip: k => say(k, 'Only a parent can sign it. Forging is a crime. Also my writing is very bad.') },
    },
  },
  slip: {
    name: "Alma's permission slip",
    on: {
      look: { alma: 'Zoo trip. "A parent must sign below." Dad. Dad has to sign it.', all: "Alma's zoo slip. Dad has to sign it." },
      useWith: { pen: k => say(k, 'Only a parent can sign it. Forging is a crime. Also my writing is very bad.') },
    },
  },
  signedSlip: {
    name: 'signed permission slip',
    on: { look: { alma: 'Signed! With a little heart. The zoo is mine.', all: 'Signed by Dad. With a little heart. Alma will pretend not to like it.' } },
  },
  catFood: {
    name: 'cat food',
    on: {
      look: { all: 'Crunchy Fish Bites. It smells like a fish went to the gym.' },
      open: { all: 'Not here. The cat would hear it from space.' },
      use: { all: 'This is for the cat. I am not that hungry.' },
    },
  },
  daycareBag: {
    name: "Negev's daycare bag",
    on: {
      look: { all: "Negev's frog bag. Nappies, a spare shirt, and a spare spare shirt." },
      open: { all: 'Nappies. I am closing it now. Forever.' },
    },
  },
});

async function pullBook(k) {
  if (S.bookcase) return say(k, 'It is already open. Our house is SO cool.');
  if (!has(k, 'stool')) return say(k, { alma: 'It is on the top shelf. Too high, even for me. I need something to stand on.', omer: 'The top shelf! I jumped. Not even close. I need something to stand on.', yanai: 'It is SO high. I need my stool. Dad borrowed it for shaving. Again.' }[k]);
  await climbStool(active(), 'landing', 470, 328, true, async () => {
    await say(k, 'Standing on the stool...');
    await wait(300);
    Sound.play('crank');
    await wait(400);
  });
  Sound.play('door');
  S.bookcase = true;
  await tween(1200, q => {
    S.bookcaseOpen = q;
  });
  await say(k, { alma: 'A SECRET PASSAGE! I read about these. In this exact book.', omer: 'A SECRET PASSAGE! Why did nobody tell me?!', yanai: 'A SECRET PASSAGE! I knew it! ...I did not know it.' }[k]);
  return say(k, 'There is a ladder going down. Down is where breakfast is.');
}

async function climbDown(k) {
  if (!S.bookcase) return undefined;
  if (has(k, 'stool')) return say(k, 'The stool does not fit down the ladder. But it would fit down the laundry chute in our room...');
  const a = active();
  a.hidden = true;
  await stepBetween(a, 'landing', { x: a.x, y: a.y }, { x: 450, y: 324 });
  await climbLadder(a, 'landing', 324, 324 + BUILD[a.id].height + 30, [352, 0, 116, 324]);
  await travelHidden(a, 'hall', 296, 376);
  await openCupboard(1);
  await climbLadder(a, 'hall', 196 - BUILD[a.id].height * 0.4, 322, CUPBOARD);
  await stepBetween(a, 'hall', { x: 296, y: 322 }, { x: 296, y: 376 });
  a.hidden = false;
  G.ride = null;
  await openCupboard(0);
  if (S.chapter === 2) await dadShouts();
  if (!S.usedPassage) {
    S.usedPassage = true;
    await say(k, 'I came out in the cupboard under the stairs! Next to the brooms!');
  }
  return undefined;
}

async function cupboardUp(k) {
  if (!S.bookcase) {
    Sound.play('door');
    return say(k, 'Brooms, a mop, and a ladder going UP! But the top is closed. It must open from the other side.');
  }
  const a = active();
  await openCupboard(1);
  a.hidden = true;
  await stepBetween(a, 'hall', { x: a.x, y: a.y }, { x: 296, y: 322 });
  await climbLadder(a, 'hall', 322, 196 - BUILD[a.id].height * 0.4, CUPBOARD);
  await openCupboard(0);
  await travelHidden(a, 'landing', 450, 374);
  await climbLadder(a, 'landing', 324 + BUILD[a.id].height + 30, 324, [352, 0, 116, 324]);
  await stepBetween(a, 'landing', { x: 450, y: 324 }, { x: 450, y: 374 });
  a.hidden = false;
  G.ride = null;
  if (S.chapter === 2) await dadShouts();
  if (!S.usedPassage) {
    S.usedPassage = true;
    await say(k, 'I came out behind the bookcase on the landing! This house is amazing.');
  }
  return undefined;
}

async function climbStool(a, room, x, top, carried, reach) {
  const floor = { x: a.x, y: a.y };
  const scale = depth(floor.y);
  let pos = floor;
  let pose = null;
  a.hidden = true;
  G.ride = {
    room,
    layer: 'step',
    draw: c => {
      if (carried) at(c, x, top + 24, () => drawItem(c, 'stool'), 1.5);
      drawKidPose(c, a.id, pos.x, pos.y, scale, pose);
    },
  };
  if (carried) Sound.play('thud');
  const hop = (from, to) => tween(420, q => {
    pos = { x: lerp(from.x, to.x, q), y: lerp(from.y, to.y, q) - Math.sin(q * Math.PI) * 16 };
  });
  await hop(floor, { x, y: top });
  pose = 'up';
  await tween(380, q => {
    pos = { x, y: top - Math.sin(q * Math.PI) * 34 };
  });
  await reach();
  pose = null;
  await hop({ x, y: top }, { x, y: floor.y });
  a.x = x;
  a.hidden = false;
  G.ride = null;
}

const CUPBOARD = new Path2D('M252,322 L252,214 C252,190 336,190 336,214 L336,322Z');

async function stepBetween(a, room, from, to) {
  let pos = from;
  G.ride = { room, layer: 'step', draw: c => drawKidPose(c, a.id, pos.x, pos.y, depth(pos.y)) };
  await tween(380, q => {
    pos = { x: lerp(from.x, to.x, q), y: lerp(from.y, to.y, q) - Math.sin(q * Math.PI) * 6 };
  });
}

async function climbLadder(a, room, fromY, toY, clip) {
  let y = fromY;
  const scale = depth(room === 'hall' ? 322 : 324);
  const x = room === 'hall' ? 296 : 450;
  G.ride = {
    room,
    layer: 'front',
    draw: c => {
      c.save();
      if (clip instanceof Path2D) c.clip(clip);
      else {
        c.beginPath();
        c.rect(...clip);
        c.clip();
      }
      drawKidPose(c, a.id, x, y, scale, 'up');
      c.restore();
      if (room === 'hall') drawCupboardDoor(c);
    },
  };
  Sound.play('crank');
  await tween(1300, q => {
    y = lerp(fromY, toY, q) + Math.sin(q * Math.PI * 10) * 3;
  });
}

async function travelHidden(a, room, x, y) {
  await fadeTo(1);
  Object.assign(a, { room, x, y });
  G.ride = null;
  snapCam();
  await fadeTo(0);
}

async function openCupboard(to) {
  const from = G.cupboardOpen || 0;
  if (from === to) return;
  Sound.play('door');
  await tween(280, q => {
    G.cupboardOpen = lerp(from, to, q);
  });
}

function drawCupboardInside(c) {
  c.save();
  c.clip(CUPBOARD);
  path(c, 'M252,322 L252,214 C252,190 336,190 336,214 L336,322Z', '#1c1030', null);
  for (const x of [280, 308]) limb(c, [x, 190, x, 322], 4, '#a86a3a');
  for (let y = 206; y < 322; y += 22) limb(c, [280, y, 308, y], 4, '#a86a3a');
  glow(c, 294, 300, 40, 'rgba(255,200,120,.3)');
  c.restore();
}

function drawOpenCupboard(c) {
  if (!G.cupboardOpen) return;
  drawCupboardInside(c);
  drawCupboardDoor(c);
}

function drawCupboardDoor(c) {
  const open = G.cupboardOpen;
  const edge = lerp(336, 222, open);
  const lean = Math.sin(open * Math.PI / 2) * 10;
  path(c, `M252,322 L252,214 C252,192 ${edge},${190 - lean} ${edge},${214 - lean} L${edge},${322 + lean}Z`, lin(c, 0, 196, 0, 322, '#b5733f', '#7a4a2a'), INK, 3);
  oval(c, lerp(322, 232, open), 268, 4, 4, '#ffd15c', INK, 1.6);
}

async function freePen(k) {
  if (S.pen !== 'vacuum') return say(k, 'It is asleep in the corner. It had a big morning.');
  if (k !== 'omer') {
    active().pose = 'reach';
    Sound.play('whirr');
    await wait(300);
    active().pose = null;
    await say(k, { alma: 'I reach for it... ZOOM! It ran off. With the pen.', yanai: 'Got it! ...No. It zoomed away. It is faster than me.' }[k]);
    return say(k, k === 'alma' ? 'It is too fast. Omer is the fastest kid in his class. He reminds us every day.' : 'Omer is the fastest. He says so. A lot.');
  }
  if (!S.omerShoes) return say(k, 'I try to run after it... and I slide right past it. In socks, I am the fastest kid on ice. I need my sneakers.');
  await say(k, 'Fastest kid in my class. Watch this.');
  active().pose = 'reach';
  Sound.play('whirr');
  await wait(400);
  Sound.play('thud');
  active().pose = null;
  S.pen = 'taken';
  gain(k, 'pen');
  await say(k, 'GOTCHA! Dad\'s pen was jammed in its wheel.');
  return say(k, 'You are free, little robot. Go to sleep.');
}

async function takePen(k) {
  S.pen = 'taken';
  gain(k, 'pen');
  await say(k, "Dad's pen. Dad keeps saying someone stole it. It was the robot.");
}

async function giveSlip(k) {
  if (!S.dadPen || !S.dadGlasses) {
    await say(k, 'Dad, can you sign Alma\'s zoo slip?');
    const need = [!S.dadGlasses && 'my glasses, I cannot read a thing without them', !S.dadPen && 'a pen, mine is... somewhere. I had it yesterday'].filter(Boolean);
    return say('dad', `Sure! But I need ${need.join('. And ')}.`);
  }
  await say(k, 'Dad! Sign this!');
  lose(k, 'slip');
  Sound.play('pick');
  await say('dad', 'Glasses on. Pen ready. Signed! Like a professional.');
  gain(k, 'signedSlip');
  return say(k, k === 'alma' ? 'He drew a little heart. Ugh. ...I love it.' : 'He signed it. And drew a heart. Alma will pretend to hate it.');
}

async function givePen(k) {
  lose(k, 'pen');
  S.dadPen = true;
  Sound.play('pick');
  return say('dad', S.dadGlasses ? 'My pen! Now I just need something to sign.' : 'My pen! Thank you. Now if only I could see what I am signing...');
}

async function giveGlasses(k) {
  lose(k, 'glasses');
  S.dadGlasses = true;
  Sound.play('pick');
  return say('dad', 'My glasses! Where were they? ...Do not answer that.');
}

async function lightPantry(k) {
  if (S.pantryLit) return say(k, 'It is already lit. The chocolate is glowing.');
  if (!S.flashlightOn) {
    Sound.play('click');
    return say(k, 'Click. Click. Nothing. It still needs batteries.');
  }
  S.pantry = true;
  lose(k, 'flashlight');
  S.flashlight = 'pantry';
  S.pantryLit = true;
  Sound.play('click');
  await tween(700, q => {
    G.pantryBeam = q;
  });
  G.pantryBeam = null;
  return say(k, 'I will leave it on the floor, pointing at the shelves. Rice, pasta, bread, a secret chocolate stash... and the cat food!');
}

async function unlockFridge(k) {
  if (!S.fridgeLocked) return say(k, 'It is already unlocked.');
  if (!has(k, 'keys')) return say(k, 'I need the magnet key from Dad\'s keyring.');
  Sound.play('clink');
  S.fridgeLocked = false;
  await tween(500, q => {
    G.lockFall = q;
  });
  Sound.play('thud');
  G.lockFall = null;
  return say(k, 'Click! The magnet key opened the baby lock. Sorry, Negev.');
}

async function feedCat(k) {
  if (S.cat !== 'bag') return say(k, 'She is already eating. Do not disturb a cat at breakfast.');
  await say(k, 'Breakfast, Your Fluffiness!');
  lose(k, 'catFood');
  Sound.play('crank');
  G.catWalk = 0;
  await wait(400);
  await tween(1100, q => {
    G.catWalk = q;
  });
  G.catWalk = null;
  S.cat = 'bowl';
  Sound.play('slosh');
  return say(k, "She moved! Negev's bag is free!");
}

async function takeDaycareBag(k) {
  if (S.cat === 'bag') {
    Sound.play('kick');
    await say(k, 'Psst... kitty... can I have that bag?');
    return say(k, 'She HISSED at me! She will not move. She only gets up for breakfast.');
  }
  S.bagTaken = true;
  gain(k, 'daycareBag');
  return say(k, "Negev's frog bag. Slightly warm. Slightly hairy.");
}

const laundryLook = { all: "Dad's clean laundry. Folded. On every single step. If we touch it, it falls, and Dad folds it all again. We need another way down." };
const laundryRefuse = k => say(k, { alma: 'Not over the laundry. Find another way.', omer: 'If I step on it, Dad will make me fold it. All of it. Forever.', yanai: 'It is a laundry mountain! I am not a mountain climber. Yet.' }[k]);

const landingSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'landing', name, rect, walk, def, on, extra);
const hallSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'hall', name, rect, walk, def, on, extra);

SPOTS.push(
  landingSpot('toKidsRoom', 'our room', [14, 66, 124, 258], [80, 364, -1], 'open', {
    walk: toKidsFromLanding, open: toKidsFromLanding, use: toKidsFromLanding, push: toKidsFromLanding,
    look: { all: 'Our room.' },
  }),
  landingSpot('parents', "Dad's bathroom", [174, 66, 124, 258], [236, 364, -1], 'open', {
    look: { all: "Mom and Dad's room. Dad is in the bathroom in there. The buzzing is his shaver. The singing is also him." },
    walk: toDadBath, open: toDadBath, use: toDadBath, push: toDadBath,
  }),
  landingSpot('bookcase', 'bookcase', [348, 60, 204, 262], [450, 368], 'look', {
    look: { all: 'Lots of books. On the top shelf, one red book is sticking out further than all the others.' },
    pickup: { all: 'Too many books. Somebody would have to read them.' },
    open: { all: 'You do not open a bookcase. ...Unless?' },
    push: { all: 'It does not move. But one book is sticking out. Hmm.' },
    pull: { all: 'The whole bookcase? No. But that one red book...' },
  }, { when: () => !S.bookcase }),
  landingSpot('redBook', 'red book', [460, 60, 44, 62], [470, 368], 'pull', {
    look: { all: '"Secret Passages for Beginners". On the top shelf, sticking out. Like it WANTS to be pulled.' },
    pull: pullBook, pickup: pullBook, use: pullBook, useWith: { stool: pullBook }, push: { all: 'It is on the top shelf. Way too high to push. Or pull.' },
  }, { when: () => !S.bookcase }),
  landingSpot('passage', 'secret passage', [352, 62, 198, 260], [450, 368], 'walk', {
    look: { all: 'A secret ladder going down. It smells like brooms.' },
    walk: climbDown, use: climbDown, open: climbDown,
    close: { all: 'If we close it, we might never find it again. Leave it open.' },
  }, { when: () => S.bookcase }),
  landingSpot('landingWindow', 'window', [600, 58, 142, 140], [672, 364], 'look', { look: { all: 'The bus stop is right there. The bus is not. Yet.' } }),
  landingSpot('photos', 'family photos', [756, 62, 120, 108], [810, 364], 'look', {
    look: { alma: 'Family photos. In all of them I look great. Omer is blinking.', omer: 'Family photos. I am blinking in all of them. On purpose.', yanai: 'There I am! The tiny one. ...Oh wait, that is Negev.' },
  }),
  landingSpot('vacuum', 'robot vacuum', () => [vacuumX(G.t) - 40, 312, 80, 40], [780, 382], 'pickup', {
    look: k => say(k, S.pen === 'vacuum' ? "The robot vacuum. It is zooming around, beeping. Dad's pen is jammed in it. It is SO fast." : 'The robot vacuum. Asleep in the corner. Dreaming of socks.'),
    push: freePen, pull: freePen, use: freePen, pickup: freePen,
    talk: { all: 'You are a good robot. ...It beeped at me. I think that was rude.' },
  }),
  landingSpot('pen', "Dad's pen", [724, 334, 40, 22], [740, 384], 'pickup', {
    look: { all: "Dad's pen! The robot vacuum spat it out." },
    pickup: takePen, use: takePen,
  }, { when: () => S.pen === 'floor' }),
  landingSpot('landingStairs', 'stairs down', [890, 222, 310, 198], [866, 366, 1], 'look', {
    look: laundryLook, walk: laundryRefuse, use: laundryRefuse, pickup: { all: 'If I take one shirt, the whole tower falls.' },
  }),

  hallSpot('toKitchenArch', 'kitchen', [12, 62, 138, 260], [90, 368, -1], 'walk', {
    walk: toKitchenFromHall, use: toKitchenFromHall, open: toKitchenFromHall,
    look: { all: 'The kitchen. Breakfast, Negev, and mess.' },
  }),
  hallSpot('cupboard', 'cupboard under the stairs', [252, 190, 86, 132], [296, 372], 'open', {
    look: k => say(k, S.bookcase ? 'The cupboard under the stairs. The secret ladder goes up to the landing.' : 'The cupboard under the stairs. Brooms live in there. And spiders. Mostly brooms.'),
    open: cupboardUp, use: cupboardUp, walk: k => (S.bookcase ? cupboardUp(k) : undefined),
  }),
  hallSpot('hallStairs', 'stairs', [224, 40, 380, 200], [560, 368, -1], 'look', {
    look: laundryLook, walk: laundryRefuse, use: laundryRefuse, pickup: { all: 'If I take one shirt, the whole tower falls.' },
  }),
  hallSpot('coats', 'coats', [636, 112, 160, 160], [712, 366], 'look', {
    look: { all: "Dad's coat, our jackets, and Mom's empty hook. She left at five. Like a ninja." },
    open: { all: "Dad's pockets: a tissue, a raisin, and a parking ticket. No pen." },
    pickup: { all: 'It is warm outside. Dad says it is never warm enough. Dad is wrong.' },
  }),
  hallSpot('shoeRack', 'shoe rack', [636, 272, 166, 52], [712, 372], 'look', {
    look: { all: 'Every shoe in this family is here. Except the ones we need.' },
    pickup: { all: 'Those are Dad\'s flip-flops. He wears them to work. Nobody can stop him.' },
  }),
  hallSpot('hallPhotos', 'photos', [826, 48, 200, 128], [920, 364], 'look', { look: { all: 'Us at the beach. Us at the zoo. Us at the beach again. Omer, blinking.' } }),
  hallSpot('cat', 'cat', () => (S.cat === 'bag' ? [866, 304, 84, 40] : [986, 300, 50, 46]), [860, 382, 1], 'look', {
    look: k => say(k, S.cat === 'bag' ? "The cat is asleep on Negev's daycare bag. And under her paw, something shiny: Dad's keys! She only gets up for breakfast." : 'She is eating. Do not look at her. She hates being watched while eating. Like Omer.'),
    talk: { all: 'Good morning, kitty! ...She opened one eye. Then closed it. Rude.' },
    pickup: { all: 'She weighs more than Yanai when she is asleep. And she bites.' },
    push: { all: 'You do not push a cat. A cat pushes you. Off the bed. Every night.' },
    give: { catFood: feedCat, any: { all: 'She sniffed it. Then she gave me a look like I am the stupidest person alive.' } },
    useWith: { catFood: feedCat },
  }),
  hallSpot('bowl', "cat's bowl", [966, 336, 50, 24], [960, 382], 'look', {
    look: k => say(k, S.cat === 'bowl' ? 'Full. She is eating like she has not eaten in a year. It has been eleven hours.' : 'The cat bowl. Empty. No wonder she is grumpy. The cat food is in the kitchen pantry.'),
    useWith: { catFood: feedCat, milk: { all: 'Cats should not drink milk. The vet said so. Twice. She needs cat food.' }, cheerios: { all: 'She does not eat Cheerios. She has standards. She needs cat food.' }, any: { all: 'That is not cat food.' } },
  }),
  hallSpot('keys', "Dad's keys", [928, 336, 34, 20], [900, 382, 1], 'pickup', {
    look: k => say(k, S.cat === 'bag' ? "Dad's keys! Right under the cat's paw. She is guarding them like treasure." : "Dad's keyring! The house key, the car key, and the magnet key for the fridge's baby lock."),
    pickup: async k => {
      if (S.cat === 'bag') {
        return say(k, {
          alma: 'Her paw is right on them. The last time I took something from under her, I needed a band-aid. She only gets up for breakfast.',
          omer: 'I reach for them... she growls. Like a tiny lion. Nope. She only gets up for breakfast.',
          yanai: 'If I wake her up, she will be grumpy all day. Like Alma. She only gets up for breakfast.',
        }[k]);
      }
      S.keys = 'taken';
      gain(k, 'keys');
      await say(k, "Dad's keys! The magnet key opens the fridge's baby lock.");
    },
  }, { when: () => S.keys === 'cat' }),
  hallSpot('umbrella', 'umbrella', [1030, 236, 44, 94], [1040, 376, 1], 'pickup', {
    look: { all: 'The umbrella stand. Dad\'s big umbrella has a hook for a handle. Perfect for grabbing things.' },
    pickup: async k => {
      S.umbrella = 'taken';
      gain(k, 'umbrella');
      await say(k, 'A big umbrella with a hook. It is not raining. That is not the point.');
    },
  }, { when: () => S.umbrella === 'stand' }),
  hallSpot('daycareBag', "Negev's daycare bag", [870, 314, 56, 40], [860, 382, 1], 'pickup', {
    look: k => say(k, S.cat === 'bag' ? "Negev's frog bag. There is a cat on it. A big one." : "Negev's frog bag. Free at last."),
    pickup: takeDaycareBag, use: takeDaycareBag,
  }, { when: () => !S.bagTaken }),
  hallSpot('frontDoor', 'front door', [1076, 52, 156, 274], [1140, 368, 1], 'open', {
    look: { all: 'The front door. On the other side: the bus, school, and freedom.' },
    open: tryLeave, use: tryLeave, walk: tryLeave, push: tryLeave,
    useWith: { keys: unlockFrontDoor },
  }),
);

Object.assign(ROOMS, {
  landing: {
    width: 1200,
    minX: 60,
    maxX: 880,
    back: landingBack,
    props: [
      { y: 1, draw: drawSecretBookcase },
      { y: 330, draw: drawPenOnFloor },
      { y: 340, draw: drawVacuum },
    ],
    light(c, t) {
      for (const m of motes) {
        c.fillStyle = `rgba(255,240,190,${0.12 + 0.28 * Math.max(0, Math.sin(t + m.p))})`;
        c.fillRect(610 + ((m.x + t * 5) % 130), 200 + (m.y % 180) + Math.sin(t * 0.4 + m.p) * 10, m.r, m.r);
      }
    },
  },
  hall: {
    width: 1240,
    minX: 60,
    maxX: 1200,
    back: hallBack,
    props: [
      { y: 2, draw: drawHallLaundry },
      { y: 340, draw: drawHallFloor },
    ],
    light() {},
  },
});


ROOMS.kitchen.props.push(
  {
    y: 3,
    draw(c) {
      if (S.pantry) {
        poly(c, [28, 324, 31, 86, 119, 81, 125, 324], '#3a2a40', INK, 3);
        for (const y of [140, 200, 262]) poly(c, [32, y, 122, y - 1, 122, y + 6, 32, y + 7], '#c98a52', INK, 1.6);
        for (const [x, y, col] of [[46, 138, '#fff6dc'], [70, 138, '#e2503f'], [100, 138, '#ffd23e'], [52, 260, '#7fcf6a'], [102, 260, '#b48cff']]) poly(c, [x - 9, y, x + 9, y, x + 8, y - 26, x - 8, y - 26], col, INK, 1.4);
        if (S.catFood === 'pantry') at(c, 74, 226, () => drawItem(c, 'catFood'), 1.1);
        if (S.bread === 'pantry') at(c, 80, 186, () => drawItem(c, 'bread'), 0.9);
        poly(c, [125, 324, 119, 81, 156, 92, 160, 316], lin(c, 119, 0, 160, 0, '#c98a52', '#7a4a2a'), INK, 3);
      }
      if (S.slip === 'counter') at(c, 500, 226, () => drawItem(c, 'slip'), 0.85, 0.85, -0.12);
      if (G.sinkBubbles != null) {
        for (let i = 0; i < 9; i++) {
          const q = (G.sinkBubbles * 2.2 + i / 9) % 1;
          oval(c, 574 + ((i * 37) % 72), 230 - q * 46, 3 + (i % 3) * 2, 3 + (i % 3) * 2, `rgba(220,245,255,${0.9 * (1 - q)})`, 'rgba(42,20,48,.5)', 1);
        }
      }
      if (G.warmerGlow != null) {
        const q = G.warmerGlow;
        oval(c, 771, 226, 3.5, 3.5, Math.sin(q * 30) > 0 ? '#ff3b3b' : '#7a1a1a', INK, 1);
        for (const [dx, phase] of [[-6, 0], [6, 0.4]]) {
          const rise = (q * 1.6 + phase) % 1;
          path(c, `M${771 + dx},${186 - rise * 30} q6,-8 0,-16 q-6,-8 0,-16`, null, `rgba(255,255,255,${0.8 * (1 - rise)})`, 3);
        }
      }
      if (S.fridgeLocked || G.lockFall != null) {
        const drop = G.lockFall ?? 0;
        at(c, 430, 173 + drop * drop * 150, () => {
          poly(c, [-6, -23, 6, -23, 6, 23, -6, 23], '#ffd23e', INK, 2);
          oval(c, 0, -7, 4, 4, '#e2503f', INK, 1.4);
        }, 1, 1, drop * 2.4);
      }
    },
  },
  { y: 331, draw: c => S.stool === 'basket' && at(c, 228, 270, () => drawItem(c, 'stool'), 1.3, 1.3, 0.35) },
  {
    y: 300,
    draw(c) {
      if (S.stool === 'fridge') at(c, 362, 352, () => drawItem(c, 'stool'), 1.5);
      const beam = S.pantryLit ? (G.pantryBeam ?? 1) : 0;
      if (S.pantry && beam < 1) poly(c, [32, 322, 34, 90, 116, 86, 120, 322], `rgba(10,0,20,${0.82 * (1 - beam)})`, null);
      if (beam > 0 && S.flashlight === 'pantry') {
        poly(c, [96, 290, 38, 112, 118, 96], `rgba(255,236,150,${0.3 * beam})`, null);
        at(c, 102, 306, () => drawItem(c, 'flashlight'), 0.9, 0.9, -1.95);
      }
    },
  },
);

async function intro2() {
  S.active = 'alma';
  G.fade = 1;
  G.camTarget = 480;
  for (const k of KIDS) actors[k].face = 1;
  await fadeTo(0);
  Sound.play('ring');
  await wait(900);
  await fadeTo(1);
  G.viewRoom = 'dadbath';
  await fadeTo(0);
  await say('dad', 'GOOD MORNING! Rise and shine! The bus comes at seven thirty!');
  await say('dad', 'I am shaving, so you are in charge. I hope you are ready!');
  await say('dad', 'And do NOT touch the laundry on the stairs. I folded it all last night!');
  await fadeTo(1);
  G.viewRoom = null;
  await fadeTo(0);
  await say('omer', 'Five more minutes...');
  await say('alma', 'Mom is at work and Dad is shaving. So we get Negev ready too.');
  await say('alma', 'His Cheerios, his bottle, his shoes, his bag...');
  await say('alma', 'And Dad has to sign my zoo slip.');
  await say('dad', 'And Omer! Do not forget your shoes this time!');
  await say('omer', 'Where ARE my shoes?');
  await say('omer', 'I am the fastest kid in my class. And I open all the jars. And I can do the triple-spin.');
  await say('alma', 'He tells everyone. Every day.');
  await say('yanai', 'The tooth fairy did not come! My tooth is still here!');
  await say('alma', 'Because you never put it under your pillow.');
  await say('yanai', '...Oh.');
}

async function ending2() {
  [['alma', 1000], ['omer', 920], ['yanai', 840]].forEach(([q, x]) => {
    dropHold(q);
    Object.assign(actors[q], { room: 'hall', x, y: 378, face: -1, pose: null, spinning: false });
  });
  S.active = 'alma';
  G.camTarget = 720;
  snapCam();
  renderInventory();
  await say('alma', 'Shoes. Cheerios. Bottle. Bag. Slip. Lunchboxes. We did it!');
  await say('dad', 'Coming down! Everybody ready?');
  await say('omer', 'Dad, wait! The laundry!');
  Sound.play('thud');
  G.shake = 2;
  S.laundry = 'falling';
  await tween(1100, q => {
    S.laundryFly = q;
  });
  Sound.play('thud');
  G.shake = 0;
  S.laundryFly = 1;
  S.dadDown = true;
  S.sock = true;
  Object.assign(actors.dad, { room: 'hall', x: 640, y: 388, face: 1 });
  await wait(500);
  await say('dad', 'I am fine! The laundry broke my fall.');
  await say('dad', 'Everybody ready? On time?! This has never happened before!');
  await say('yanai', 'Dad... you still have wings on.');
  await say('dad', '...And?');
  await say('omer', 'And a sock on your head.');
  await say('alma', 'And you only shaved half your face.');
  await say('dad', 'Nobody will notice. Let us go!');
  Sound.play('bus');
  await say('alma', 'THE BUS!');
  await busLeaves();
  S.ended = true;
}

function drawBus(c, o) {
  at(c, o.bus, 404, () => {
    path(c, 'M-96,-4 L-96,-62 C-96,-70 -90,-72 -82,-72 L70,-72 C84,-72 90,-64 92,-52 L100,-30 L100,-4Z', lin(c, 0, -72, 0, -4, '#ffd23e', '#f5b81c'), INK, 2.5);
    line(c, [-96, -26, 100, -26], INK, 2);
    for (let i = 0; i < 5; i++) {
      const x = -84 + i * 30;
      poly(c, [x, -64, x + 24, -64, x + 24, -40, x, -40], '#bfe6ff', INK, 1.8);
      if (o.riders > 0 && i < 3) {
        c.save();
        c.globalAlpha = o.riders;
        c.beginPath();
        c.rect(x, -64, 24, 24);
        c.clip();
        at(c, x + 12, -48, () => drawPortraitHead(c, KIDS[i], { t: G.t, lookX: 0.4 }), 0.3);
        c.restore();
      }
    }
    poly(c, [70, -64, 88, -64, 96, -40, 70, -40], '#bfe6ff', INK, 1.8);
    c.font = '900 9px "Arial Black", Impact, sans-serif';
    c.textAlign = 'center';
    c.fillStyle = INK;
    c.fillText('SCHOOL BUS', -10, -12);
    for (const x of [-62, 64]) {
      oval(c, x, -2, 13, 13, '#2a1430', INK, 2);
      oval(c, x, -2, 5, 5, '#cfd6e8', null);
    }
    oval(c, 98, -20, 4, 4, '#fff6b0', INK, 1.4);
  });
}

function drawBusScene(c, t, o) {
  drawBus(c, o);
}

async function busLeaves() {
  await fadeTo(1);
  G.mode = 'end';
  $('tools').hidden = true;
  $('panel').hidden = true;
  const o = { p: 0.97, cx: 480, cy: 210, fx: 480, fy: 210, z: 1, bus: -260, riders: 0, scene: drawBusScene };
  G.outro = o;
  G.fade = 0;
  await tween(2600, q => {
    o.bus = lerp(-260, 300, easeOut(q));
  });
  Sound.play('bus');
  await wait(700);
  await tween(900, q => {
    o.riders = q;
  });
  await wait(600);
  await tween(2600, q => {
    o.bus = lerp(300, 1300, q * q);
  });
  $('ending').hidden = false;
  $('ending').className = 'done2';
}

const CLOCKS = {
  kids: [1050, 100, 26, '#49b4e8'],
  landing: [815, 224, 24, '#c98a52'],
  hall: [520, 92, 26, '#e2503f'],
  kitchen: [1010, 100, 30, '#fffdf6'],
};

const clockTime = minute => `7:${String(Math.round(minute)).padStart(2, '0')}`;

function drawWallClock(c, x, y, r, minute, rim) {
  at(c, x, y, () => {
    oval(c, 0, 0, r + 5, r + 5, rim, INK, 3);
    oval(c, 0, 0, r, r, '#fffdf6', INK, 2);
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      line(c, [Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9], INK, i % 3 ? 1.4 : 2.6);
    }
    const hour = -Math.PI / 2 + ((7 + minute / 60) / 12) * TAU;
    const hand = -Math.PI / 2 + (minute / 60) * TAU;
    line(c, [0, 0, Math.cos(hour) * r * 0.48, Math.sin(hour) * r * 0.48], INK, 3.6);
    line(c, [0, 0, Math.cos(hand) * r * 0.74, Math.sin(hand) * r * 0.74], INK, 2.4);
    oval(c, 0, 0, 2.6, 2.6, '#e2503f', null);
  });
}

function roundedRect(x, y, w, h, r) {
  return `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y}Z`;
}

function drawToyRobot(c, t, isOn) {
  const bob = isOn ? Math.sin(t * 3) * 1.2 : 0;
  oval(c, 0, 1, 40, 6, 'rgba(30,5,30,.3)', null);
  for (const side of [-1, 1]) {
    path(c, roundedRect(side * 26 - 9, -22, 18, 22, 6), lin(c, 0, -22, 0, 0, '#4a4a58', '#1c1c26'), INK, 2);
    for (let y = -17; y < 0; y += 5) line(c, [side * 26 - 6, y, side * 26 + 6, y], '#6a6a7a', 1.4);
    const wave = isOn ? Math.sin(t * 4 + side) * 0.25 : 0.35;
    at(c, side * 19, -28, () => {
      limb(c, [0, 0, side * 8, -4, side * 12, 2], 5, '#1c1c26');
      path(c, `M${side * 10},0 L${side * 17},-2 L${side * 17},6 L${side * 10},6Z`, '#2b2b36', INK, 1.4);
    }, 1, 1, side * wave);
  }
  path(c, 'M-21,-4 C-23,-22 -22,-36 -12,-40 L12,-40 C22,-36 23,-22 21,-4Z', lin(c, -21, 0, 21, 0, '#2a6fc0', '#4f9de8', '#2a6fc0'), INK, 2.2);
  line(c, [-6, -36, -10, -18, -4, -6], '#1d4f8f', 1.2);
  line(c, [6, -36, 10, -18, 4, -6], '#1d4f8f', 1.2);
  path(c, roundedRect(-7, -46 + bob, 14, 8, 2), '#245e9f', INK, 1.8);
  at(c, 0, bob, () => {
    path(c, roundedRect(-26, -72, 52, 28, 10), lin(c, 0, -72, 0, -44, '#4f9de8', '#2a6fc0'), INK, 2.2);
    path(c, roundedRect(-21, -68, 42, 20, 8), '#15151e', INK, 1.6);
    oval(c, 27, -58, 3, 6, '#1c1c26', INK, 1.4);
    const blink = isOn && (t % 4) < 0.12;
    for (const x of [-10, 10]) {
      if (isOn) glow(c, x, -58, 12, 'rgba(90,240,255,.55)');
      oval(c, x, -58, 6.5, blink ? 1 : 6.5, '#15151e', isOn ? '#6ff2ff' : '#3a4656', 3);
    }
  });
}

function drawOpenFridge(c) {
  path(c, 'M290,62 C290,48 300,40 314,40 L410,40 C424,40 434,48 434,62 L434,330 L290,330Z', '#c9d8e8', INK, 3);
  path(c, 'M290,62 C290,48 300,40 314,40 L410,40 C424,40 434,48 434,62 L434,130 L290,130Z', lin(c, 290, 0, 434, 0, '#d8e6f4', '#fbfdff', '#c9d8e8'), INK, 3);
  limb(c, [420, 74, 420, 116], 4, '#9fb2c8');
  poly(c, [298, 136, 426, 136, 426, 324, 298, 324], '#b9d2e8', INK, 2.5);
  poly(c, [310, 146, 414, 146, 414, 314, 310, 314], lin(c, 0, 146, 0, 314, '#f4fbff', '#d6ebf8'), null);
  for (const [a, b] of [[[298, 136, 310, 146, 310, 314, 298, 324], '#cfe2f2'], [[426, 136, 414, 146, 414, 314, 426, 324], '#a9c4dc']]) poly(c, a, b, null);
  line(c, [298, 136, 310, 146], INK, 1.4);
  line(c, [426, 136, 414, 146], INK, 1.4);
  line(c, [298, 324, 310, 314], INK, 1.4);
  line(c, [426, 324, 414, 314], INK, 1.4);
  poly(c, [310, 146, 414, 146, 414, 314, 310, 314], null, INK, 1.4);
  glow(c, 362, 170, 80, 'rgba(230,250,255,.7)');
  for (const y of [182, 254]) {
    poly(c, [300, y, 424, y, 414, y - 8, 310, y - 8], 'rgba(190,225,245,.55)', '#7fa6c4', 1.6);
    line(c, [300, y, 424, y], '#9fbcd6', 4);
  }
  oval(c, 362, 140, 10, 3, '#fff6c4', null);
  path(c, 'M290,132 L250,146 L250,318 L290,330Z', lin(c, 250, 0, 290, 0, '#c9d8e8', '#eef5fc'), INK, 3);
  path(c, 'M286,140 L256,151 L256,312 L286,322Z', '#f4f9fe', '#b9cbe0', 2);
  for (const y of [196, 268]) {
    path(c, `M256,${y - 16} L286,${y - 24} L286,${y - 4} L256,${y + 4}Z`, 'rgba(205,230,248,.85)', INK, 1.6);
  }
  at(c, 266, 170, () => {
    path(c, 'M-5,10 L-5,-8 C-5,-12 5,-12 5,-8 L5,10Z', '#e2503f', INK, 1.4);
    poly(c, [-2, -12, 2, -12, 2, -16, -2, -16], '#fff6dc', INK, 1);
  });
  at(c, 277, 240, () => path(c, 'M-5,12 L-5,-6 L-2,-12 L2,-12 L5,-6 L5,12Z', '#ffd23e', INK, 1.4));
  line(c, [250, 146, 250, 318], '#9fb2c8', 2);
}

function drawShowerCurtain(c, t) {
  if (S.showerOpen) {
    for (let i = 0; i < 6; i++) {
      const x0 = 872 + i * 8;
      path(c, `M${x0},22 L${x0 + 10},22 C${x0 + 6},120 ${x0 + 14},230 ${x0 + 10},322 L${x0},322 C${x0 + 4},230 ${x0 - 4},120 ${x0},22Z`, i % 2 ? '#ffd23e' : '#fff6dc', INK, 2);
    }
    for (let i = 0; i < 6; i++) oval(c, 877 + i * 8, 20, 4, 4, '#cfd6e8', INK, 1.6);
    return;
  }
  for (let i = 0; i < 6; i++) {
    const x0 = 716 + i * 34;
    path(c, `M${x0},22 L${x0 + 34},22 C${x0 + 30},120 ${x0 + 40},230 ${x0 + 34},322 L${x0},322 C${x0 + 6},230 ${x0 - 4},120 ${x0},22Z`, i % 2 ? '#ffd23e' : '#fff6dc', INK, 2);
  }
  for (let i = 0; i < 6; i++) oval(c, 733 + i * 34, 20, 4, 4, '#cfd6e8', INK, 1.6);
  if (S.batteries !== 'taken') {
    const pulse = 0.5 + 0.5 * Math.sin(t * 3);
    glow(c, 790, 282, 52, 'rgba(40,200,255,.85)', 0.5 + 0.5 * pulse);
    for (const x of [780, 800]) oval(c, x, 282, 6, 6, null, `rgba(40,190,240,${0.45 + 0.5 * pulse})`, 3);
  }
}

function drawRoomClock(c, room) {
  const [x, y, r, rim] = CLOCKS[room];
  drawWallClock(c, x, y, r, G.clockMinute ?? S.minute, rim);
}

for (const room of Object.keys(CLOCKS)) ROOMS[room].props.push({ y: 1, draw: c => drawRoomClock(c, room) });
ROOMS.hall.props.push({ y: 2.5, draw: drawOpenCupboard });
for (const [room, layer, y] of [['kids', 'back', 250], ['kitchen', 'back', 329], ['kitchen', 'front', 400], ['landing', 'front', 3], ['hall', 'front', 3], ['landing', 'step', 399], ['hall', 'step', 399], ['kitchen', 'step', 399]]) {
  ROOMS[room].props.push({ y, draw: c => drawRide(c, room, layer) });
}

function drawTimeCard(c) {
  const minute = G.timeCard.minute;
  c.fillStyle = 'rgba(20,7,31,.78)';
  c.beginPath();
  c.roundRect(778, 20, 164, 200, 18);
  c.fill();
  drawWallClock(c, 860, 84, 50, minute, '#ffd23e');
  c.font = `bold 34px ${FONT}`;
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.lineWidth = 7;
  c.strokeStyle = '#14071f';
  c.strokeText(clockTime(minute), 860, 182);
  c.fillStyle = minute >= 26 ? '#ff7a7a' : '#ffd23e';
  c.fillText(clockTime(minute), 860, 182);
  c.font = `bold 16px ${FONT}`;
  c.lineWidth = 5;
  c.strokeText('BUS AT 7:30', 860, 206);
  c.fillStyle = '#fff6dc';
  c.fillText('BUS AT 7:30', 860, 206);
}

const TIME_CALLS = {
  11: 'IT IS 7:11! The bus is at 7:30! Plenty of time! ...Is it plenty?',
  14: '7:14! Why does shaving take longer every year?',
  17: '7:17! We are halfway there! Halfway to what? HALFWAY!',
  20: '7:20! TEN MINUTES! That is like... ten whole minutes!',
  23: '7:23! Somebody check the bus is not early!',
  26: '7:26! FOUR MINUTES! I can hear the bus thinking about coming!',
  29: '7:29! EVERYBODY TO THE FRONT DOOR! NOW-ISH!',
};

async function timeCall(minute) {
  const from = S.minute;
  G.timeCard = { minute: from };
  try {
    Sound.play('ring');
    await tween(900, q => {
      G.timeCard.minute = from + (minute - from) * q;
      G.clockMinute = G.timeCard.minute;
    });
    S.minute = minute;
    G.clockMinute = null;
    G.timeCard.minute = minute;
    await say('dad', TIME_CALLS[minute] || `${clockTime(minute)}! The bus is at 7:30!`);
  } finally {
    S.minute = minute;
    G.clockMinute = null;
    G.timeCard = null;
  }
}

async function tickClock() {
  const done = 7 - missingTasks().length;
  if (done <= S.tasksDone) return;
  S.tasksDone = done;
  await cutscene(() => timeCall(8 + done * 3));
}

const clockLook = k => say(k, `${clockTime(S.minute)}. The bus comes at 7:30. ${S.minute >= 26 ? 'RUN!' : 'Plenty of time. Probably.'}`);

SPOTS.push(
  kidsSpot('kidsClock', 'clock', [1020, 70, 60, 60], [1050, 366], 'look', { look: clockLook }),
  landingSpot('landingClock', 'clock', [787, 196, 56, 56], [815, 366], 'look', { look: clockLook }),
  hallSpot('hallClock', 'clock', [490, 62, 60, 60], [520, 368], 'look', { look: clockLook }),
);

const UPSTAIRS = new Set(['kids', 'landing', 'dadbath']);
const MAP_ROOMS = {
  kids: [92, 374, 1],
  landing: [600, 374, 1],
  dadbath: [92, 374, 1],
  hall: [640, 376, 1],
  kitchen: [1280, 372, -1],
};

function mapLinks(k) {
  const free = !has(k, 'stool');
  const both = (a, b, open) => (open ? [[a, b], [b, a]] : []);
  return [
    ...both('kids', 'landing', true),
    ...both('landing', 'dadbath', true),
    ...both('landing', 'hall', S.bookcase && free),
    ...both('hall', 'kitchen', true),
    ...(k === 'yanai' && free && S.usedChute ? [['kids', 'kitchen']] : []),
  ];
}

function reachableRooms(k) {
  const links = mapLinks(k);
  const seen = new Set([actors[k].room]);
  const queue = [actors[k].room];
  while (queue.length) {
    const room = queue.shift();
    for (const [a, b] of links) {
      if (a === room && !seen.has(b)) {
        seen.add(b);
        queue.push(b);
      }
    }
  }
  return seen;
}

const MAP_W = 672;
const MAP_H = 400;
const MAP_ROOMS_DRAWN = {
  kids: { rect: [86, 128, 170, 112], label: "Kids' room", wall: '#c4e4ff' },
  dadbath: { rect: [256, 128, 140, 112], label: "Dad's bathroom", wall: '#c6f0e2' },
  landing: { rect: [396, 128, 190, 112], label: 'Landing', wall: '#d9efd2' },
  kitchen: { rect: [86, 248, 250, 114], label: 'Kitchen', wall: '#fff0c4' },
  hall: { rect: [336, 248, 250, 114], label: 'Hall', wall: '#ffd8cf' },
};
const map = { hover: null, running: false };

function mapRoomAt(x, y) {
  return Object.keys(MAP_ROOMS_DRAWN).find(room => {
    const [rx, ry, w, h] = MAP_ROOMS_DRAWN[room].rect;
    return x >= rx && x <= rx + w && y >= ry && y <= ry + h;
  }) || null;
}

function mapCloud(c, x, y, s) {
  const puffs = [[0, 0, 22, 14], [20, -8, 18, 14], [38, 2, 18, 12], [-18, 4, 14, 10]];
  at(c, x, y, () => {
    for (const [px, py, rx, ry] of puffs) oval(c, px, py, rx, ry, INK, INK, 5);
    for (const [px, py, rx, ry] of puffs) oval(c, px, py, rx, ry, '#fff', null);
  }, s);
}

function drawMapScenery(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, MAP_H, '#6fc0ff', '#bfe6ff', '#ffe3b8');
  c.fillRect(0, 0, MAP_W, MAP_H);
  glow(c, 606, 58, 80, '#fff2a8', 0.9);
  at(c, 606, 58, () => {
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12 + t * 0.25;
      line(c, [Math.cos(a) * 32, Math.sin(a) * 32, Math.cos(a) * 42, Math.sin(a) * 42], '#ffb13d', 3);
    }
    oval(c, 0, 0, 25, 25, '#ffd23e', INK, 2.5);
    oval(c, -8, -4, 2.4, 3, INK, null);
    oval(c, 8, -4, 2.4, 3, INK, null);
    path(c, 'M-8,6 Q0,13 8,6', null, INK, 2.2);
  });
  mapCloud(c, ((70 + t * 7) % (MAP_W + 160)) - 80, 54, 0.9);
  mapCloud(c, ((380 + t * 4) % (MAP_W + 160)) - 80, 30, 0.7);
  path(c, `M0,330 C120,300 220,318 330,330 C450,300 560,310 ${MAP_W},322 L${MAP_W},${MAP_H} L0,${MAP_H}Z`, '#a5df86', null);
  poly(c, [0, 362, MAP_W, 362, MAP_W, MAP_H, 0, MAP_H], lin(c, 0, 362, 0, MAP_H, '#7fcf6a', '#5aa94c'), INK, 2.5);
  path(c, 'M572,362 C590,374 600,382 640,390', null, '#e9d3a3', 9);
  line(c, [40, 364, 40, 300], '#8a5a3a', 8);
  for (const [x, y, r] of [[40, 286, 26], [22, 300, 18], [58, 300, 18]]) oval(c, x, y, r, r, INK, INK, 5);
  for (const [x, y, r] of [[40, 286, 26], [22, 300, 18], [58, 300, 18]]) oval(c, x, y, r, r, '#5fbf5a', null);
  oval(c, 32, 278, 8, 6, 'rgba(255,255,255,.35)', null);
  line(c, [636, 388, 636, 312], INK, 5);
  line(c, [636, 388, 636, 312], '#c9ccd6', 2.5);
  oval(c, 636, 302, 17, 17, '#ffd23e', INK, 2.5);
  c.font = `bold 11px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = INK;
  c.fillText('BUS', 636, 306);
  poly(c, [614, 328, 658, 328, 658, 350, 614, 350], '#2a1440', INK, 2);
  c.font = `bold 14px ${FONT}`;
  c.fillStyle = S.minute >= 26 ? '#ff8a8a' : '#9df0dc';
  c.fillText(clockTime(S.minute), 636, 344);
}

function drawMapRoof(c, t) {
  poly(c, [470, 52, 502, 52, 502, 102, 470, 102], lin(c, 470, 0, 502, 0, '#c9564a', '#9c3a30'), INK, 2.5);
  poly(c, [466, 46, 506, 46, 506, 54, 466, 54], '#8a2f28', INK, 2.5);
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.35 + i / 3) % 1;
    oval(c, 486 + Math.sin(p * 6 + i) * 6 + p * 18, 38 - p * 40, 6 + p * 9, 5 + p * 7, `rgba(255,255,255,${0.85 * (1 - p)})`, null);
  }
  poly(c, [62, 132, 336, 22, 610, 132], lin(c, 0, 22, 0, 132, '#ff7a62', '#c43a2e'), INK, 3);
  const slope = 274 / 110;
  for (const y of [56, 82, 108]) line(c, [62 + (132 - y) * slope + 6, y, 610 - (132 - y) * slope - 6, y], 'rgba(42,20,48,.3)', 2);
  oval(c, 336, 84, 16, 16, '#fff3c4', INK, 3);
  line(c, [336, 68, 336, 100], INK, 2);
  line(c, [320, 84, 352, 84], INK, 2);
}

function drawMapKids(c, x, y, w, h) {
  for (const [sx, sy] of [[30, 16], [96, 30], [150, 18], [124, 60]]) oval(c, x + sx, y + sy, 1.6, 1.6, '#fff', null);
  line(c, [x + 14, y + 24, x + 14, y + h - 12], '#8a5a3a', 4);
  line(c, [x + 70, y + 24, x + 70, y + h - 12], '#8a5a3a', 4);
  poly(c, [x + 14, y + 40, x + 70, y + 40, x + 70, y + 50, x + 14, y + 50], '#ff8fc4', INK, 2);
  poly(c, [x + 14, y + 78, x + 70, y + 78, x + 70, y + 88, x + 14, y + 88], '#5b8cff', INK, 2);
  oval(c, x + 22, y + 37, 6, 4, '#fff', INK, 1.5);
  oval(c, x + 22, y + 75, 6, 4, '#fff', INK, 1.5);
  poly(c, [x + 96, y + 20, x + 132, y + 20, x + 132, y + 50, x + 96, y + 50], '#fff', INK, 2);
  path(c, `M${x + 102},${y + 44} C${x + 104},${y + 30} ${x + 118},${y + 26} ${x + 124},${y + 34} L${x + 126},${y + 44}Z`, '#5fbf5a', INK, 1.5);
  poly(c, [x + 140, y + 70, x + 162, y + 70, x + 162, y + h - 12, x + 140, y + h - 12], '#e2503f', INK, 2);
  oval(c, x + 112, y + h - 10, 30, 5, '#ffd23e', INK, 1.5);
}

function drawMapDadBath(c, x, y, w, h) {
  for (let gx = x + 14; gx < x + w; gx += 14) line(c, [gx, y, gx, y + h - 12], 'rgba(42,20,48,.08)', 1);
  for (let gy = y + 14; gy < y + h - 12; gy += 14) line(c, [x, gy, x + w, gy], 'rgba(42,20,48,.08)', 1);
  poly(c, [x + 30, y + 22, x + 84, y + 22, x + 84, y + 62, x + 30, y + 62], '#eef6f8', INK, 2.5);
  for (let i = 0; i < 5; i++) oval(c, x + 34 + i * 11, y + 18, 3, 3, '#fff6b0', INK, 1.2);
  oval(c, x + 57, y + 42, 14, 9, 'rgba(255,255,255,.8)', null);
  for (let i = 0; i < 4; i++) poly(c, [x + 98 + i * 9, y + 18, x + 107 + i * 9, y + 18, x + 107 + i * 9, y + h - 12, x + 98 + i * 9, y + h - 12], i % 2 ? '#fff' : '#ffd23e', INK, 1.2);
  path(c, `M${x + 42},${y + h - 12} C${x + 42},${y + 78} ${x + 72},${y + 78} ${x + 72},${y + h - 12}Z`, '#8d97a8', INK, 2);
  oval(c, x + 57, y + 72, 12, 13, '#3a2418', INK, 2);
  c.font = `bold 11px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#5c2f86';
  c.fillText('bzzz', x + 82 + Math.sin(G.t * 9) * 2, y + 74);
}

function drawMapLanding(c, x, y, w, h) {
  poly(c, [x + 14, y + 24, x + 60, y + 24, x + 60, y + h - 12, x + 14, y + h - 12], S.bookcase ? '#2a1440' : '#8a5a3a', INK, 2.5);
  if (S.bookcase) {
    for (let ry = y + 34; ry < y + h - 14; ry += 10) line(c, [x + 26, ry, x + 48, ry], '#c98a52', 2.5);
    line(c, [x + 26, y + 28, x + 26, y + h - 12], '#c98a52', 2.5);
    line(c, [x + 48, y + 28, x + 48, y + h - 12], '#c98a52', 2.5);
  } else {
    const books = ['#e2503f', '#49b4e8', '#ffd23e', '#7fcf6a', '#ff8fc4', '#b48cff'];
    for (const sy of [30, 52, 74]) {
      line(c, [x + 14, y + sy + 18, x + 60, y + sy + 18], INK, 2);
      for (let i = 0; i < 6; i++) poly(c, [x + 18 + i * 7, y + sy, x + 23 + i * 7, y + sy, x + 23 + i * 7, y + sy + 17, x + 18 + i * 7, y + sy + 17], books[(i + sy) % 6], null);
    }
  }
  poly(c, [x + 76, y + 22, x + 118, y + 22, x + 118, y + 56, x + 76, y + 56], lin(c, 0, y + 22, 0, y + 56, '#9fe0ff', '#d9f6ff'), INK, 2.5);
  line(c, [x + 97, y + 22, x + 97, y + 56], INK, 2);
  poly(c, [x + 120, y + h - 12, x + w, y + h - 12, x + w, y + 14, x + 130, y + 14], '#3a2350', INK, 2);
  for (let i = 0; i < 6; i++) line(c, [x + 128 + i * 10, y + 26 + i * 14, x + 140 + i * 10, y + 26 + i * 14], '#7a5aa0', 2.5);
  for (let i = 0; i < 4; i++) {
    const sx = x + 134 + i * 10;
    const sy = y + 26 + i * 14 + 14;
    poly(c, [sx, sy - 8, sx + 10, sy - 8, sx + 10, sy, sx, sy], ['#ff8fc4', '#49b4e8', '#ffd23e', '#7fcf6a'][i], INK, 1.2);
  }
  c.font = `bold 10px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#ffd8f0';
  c.fillText('LAUNDRY!', x + 160, y + 92);
}

function drawMapKitchen(c, x, y, w, h) {
  for (let i = 0; i * 12 < w; i++) poly(c, [x + i * 12, y + h - 12, x + i * 12 + 12, y + h - 12, x + i * 12 + 12, y + h, x + i * 12, y + h], i % 2 ? '#f3f0e6' : '#2f8f8a', null);
  poly(c, [x + 16, y + 20, x + 54, y + 20, x + 54, y + h - 12, x + 16, y + h - 12], '#f6f8fb', INK, 2.5);
  line(c, [x + 16, y + 52, x + 54, y + 52], INK, 2);
  line(c, [x + 48, y + 30, x + 48, y + 44], INK, 3);
  poly(c, [x + 86, y + 18, x + 130, y + 18, x + 130, y + 48, x + 86, y + 48], lin(c, 0, y + 18, 0, y + 48, '#9fe0ff', '#d9f6ff'), INK, 2.5);
  poly(c, [x + 70, y + 64, x + 168, y + 64, x + 168, y + h - 12, x + 70, y + h - 12], '#3fa59e', INK, 2.5);
  poly(c, [x + 66, y + 60, x + 172, y + 60, x + 172, y + 66, x + 66, y + 66], '#fff6dc', INK, 2);
  path(c, `M${x + 146},${y + 60} C${x + 144},${y + 46} ${x + 160},${y + 46} ${x + 158},${y + 60}Z`, '#e2503f', INK, 1.8);
  line(c, [x + 196, y + 64, x + 188, y + h - 12], '#fff', 3);
  line(c, [x + 220, y + 64, x + 228, y + h - 12], '#fff', 3);
  poly(c, [x + 186, y + 60, x + 230, y + 60, x + 230, y + 66, x + 186, y + 66], '#fff', INK, 2);
  if (actors.negev.room === 'kitchen') at(c, x + 208, y + 44, () => HEADS.negev(c, { t: G.t, lookX: 0.2 }), 0.24);
}

function drawMapHall(c, x, y, w, h) {
  for (let sx = x + 8; sx < x + w; sx += 16) poly(c, [sx, y, sx + 7, y, sx + 7, y + h - 12, sx, y + h - 12], 'rgba(255,255,255,.35)', null);
  poly(c, [x, y + h - 12, x + w, y + h - 12, x + w, y + h, x, y + h], '#b8743e', null);
  line(c, [x + 24, y + 28, x + 84, y + 28], '#8a5a3a', 3);
  for (const [i, col] of [[0, '#3f5fc0'], [1, '#ff8fc4'], [2, '#ffd23e']]) path(c, `M${x + 32 + i * 18},${y + 30} L${x + 26 + i * 18},${y + 74} L${x + 42 + i * 18},${y + 74}Z`, col, INK, 1.8);
  path(c, `M${x + 110},${y + h - 12} L${x + 200},${y + 2} L${x + 200},${y + h - 12}Z`, '#a8683a', INK, 2.5);
  for (let i = 1; i < 8; i++) line(c, [x + 110 + i * 11.25, y + h - 12 - i * 12.5, x + 110 + i * 11.25 + 11, y + h - 12 - i * 12.5], INK, 1.6);
  path(c, `M${x + 150},${y + h - 12} L${x + 150},${y + 82} Q${x + 164},${y + 70} ${x + 178},${y + 82} L${x + 178},${y + h - 12}Z`, S.bookcase ? '#2a1440' : '#7a4a2a', INK, 2);
  oval(c, x + 92, y + h - 20, 11, 7, '#ff9f45', INK, 2);
  oval(c, x + 84, y + h - 26, 6, 5, '#ff9f45', INK, 2);
  poly(c, [x + 214, y + 24, x + 244, y + 24, x + 244, y + h - 12, x + 214, y + h - 12], '#e2503f', INK, 2.5);
  poly(c, [x + 220, y + 30, x + 238, y + 30, x + 238, y + 48, x + 220, y + 48], '#bfe6ff', INK, 1.6);
  oval(c, x + 238, y + 76, 2.5, 2.5, '#ffd23e', INK, 1.2);
}

const MAP_ROOM_ART = { kids: drawMapKids, dadbath: drawMapDadBath, landing: drawMapLanding, kitchen: drawMapKitchen, hall: drawMapHall };

function drawMapRoutes(c, t) {
  c.save();
  c.setLineDash([7, 6]);
  c.lineDashOffset = -t * 20;
  if (S.bookcase) {
    line(c, [433, 222, 433, 250, 500, 330], 'rgba(20,7,31,.6)', 7);
    line(c, [433, 222, 433, 250, 500, 330], '#ffd23e', 3.5);
  }
  if (S.usedChute) {
    line(c, [240, 168, 300, 240, 128, 336], 'rgba(20,7,31,.6)', 7);
    line(c, [240, 168, 300, 240, 128, 336], '#9df0dc', 3.5);
  }
  c.restore();
}

function drawMapToken(c, x, y, who, active, t) {
  if (active) {
    glow(c, x, y, 34, '#ffd23e', 0.7);
    const bob = Math.sin(t * 5) * 3;
    poly(c, [x - 7, y - 36 + bob, x + 7, y - 36 + bob, x, y - 27 + bob], '#ffd23e', INK, 2);
  }
  oval(c, x, y, 19, 19, VOICE[who], active ? '#ffd23e' : INK, active ? 4 : 2.5);
  c.save();
  c.beginPath();
  c.ellipse(x, y, 17.5, 17.5, 0, 0, TAU);
  c.clip();
  at(c, x, y + 9, () => drawPortraitHead(c, who, { t: 1, lookX: 0.2 }), 0.42);
  c.restore();
  oval(c, x, y, 19, 19, null, active ? '#ffd23e' : INK, active ? 3 : 2);
}

function drawMapPlaque(c, x, y, text, dim) {
  c.font = `bold 13px ${FONT}`;
  const w = c.measureText(text).width + 16;
  c.beginPath();
  c.roundRect(x, y, w, 20, 7);
  paint(c, dim ? '#cdbfe0' : '#fff6dc', INK, 2);
  c.fillStyle = INK;
  c.textAlign = 'left';
  c.fillText(text, x + 8, y + 15);
}

function drawPadlock(c, x, y) {
  path(c, `M${x - 8},${y - 4} L${x - 8},${y - 12} C${x - 8},${y - 24} ${x + 8},${y - 24} ${x + 8},${y - 12} L${x + 8},${y - 4}`, null, '#c9ccd6', 4.5);
  c.beginPath();
  c.roundRect(x - 13, y - 5, 26, 20, 5);
  paint(c, '#ffd23e', INK, 2.5);
  oval(c, x, y + 4, 3, 3, INK, null);
}

function drawMap(c, t) {
  const k = S.active;
  const here = actors[k].room;
  const reach = reachableRooms(k);
  drawMapScenery(c, t);
  drawMapRoof(c, t);
  poly(c, [80, 124, 592, 124, 592, 366, 80, 366], '#8a5a3a', INK, 3);
  for (const [room, { rect, wall }] of Object.entries(MAP_ROOMS_DRAWN)) {
    const [x, y, w, h] = rect;
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = lin(c, 0, y, 0, y + h, wall, '#ffffff');
    c.fillRect(x, y, w, h);
    poly(c, [x, y + h - 12, x + w, y + h - 12, x + w, y + h, x, y + h], '#c98a52', null);
    MAP_ROOM_ART[room](c, x, y, w, h);
    c.restore();
  }
  for (const x of [256, 396]) poly(c, [x - 3, 128, x + 3, 128, x + 3, 240, x - 3, 240], '#8a5a3a', INK, 1.5);
  poly(c, [333, 248, 339, 248, 339, 362, 333, 362], '#8a5a3a', INK, 1.5);
  poly(c, [80, 240, 592, 240, 592, 248, 80, 248], '#8a5a3a', INK, 1.5);
  drawMapRoutes(c, t);
  for (const [room, { rect, label }] of Object.entries(MAP_ROOMS_DRAWN)) {
    const [x, y, w, h] = rect;
    const locked = !reach.has(room);
    const hovered = map.hover === room && !locked && room !== here;
    if (locked) {
      c.fillStyle = 'rgba(24,10,40,.7)';
      c.fillRect(x, y, w, h);
      drawPadlock(c, x + w / 2, y + h / 2);
    }
    if (hovered) {
      c.fillStyle = 'rgba(255,255,255,.22)';
      c.fillRect(x, y, w, h);
    }
    if (room === here || hovered) {
      c.save();
      c.shadowColor = room === here ? '#ffd23e' : '#9df0dc';
      c.shadowBlur = 14;
      c.strokeStyle = room === here ? '#ffd23e' : '#9df0dc';
      c.lineWidth = room === here ? 4 + Math.sin(t * 4) : 4;
      c.strokeRect(x + 2, y + 2, w - 4, h - 4);
      c.restore();
    }
    drawMapPlaque(c, x + 6, y + 6, label, locked);
    const people = KIDS.filter(q => actors[q].room === room);
    people.forEach((q, i) => drawMapToken(c, x + w / 2 + (i - (people.length - 1) / 2) * 44, y + h - 32, q, q === k, t));
  }
}

function mapLoop() {
  if ($('settingsMenu').hidden || $('mapPage').hidden || S.chapter !== 2) {
    map.running = false;
    return;
  }
  const cv = $('mapCanvas');
  const c = cv.getContext('2d');
  c.setTransform(cv.width / MAP_W, 0, 0, cv.height / MAP_H, 0, 0);
  drawMap(c, performance.now() / 1000);
  requestAnimationFrame(mapLoop);
}

function mapKeyText() {
  const k = S.active;
  const room = map.hover;
  if (!room) return 'Click a room to go there.';
  const name = MAP_ROOMS_DRAWN[room].label;
  if (room === actors[k].room) return `${NAMES[k]} is in the ${name.toLowerCase()}.`;
  if (!reachableRooms(k).has(room)) return `${NAMES[k]} has no way to the ${name.toLowerCase()} yet.`;
  return `Go to the ${name.toLowerCase()}!`;
}

function renderMap() {
  const k = S.active;
  const here = actors[k].room;
  const reach = reachableRooms(k);
  $('mapTitle').textContent = `Where should ${NAMES[k]} go?`;
  map.hover = null;
  $('mapKey').textContent = mapKeyText();
  for (const b of document.querySelectorAll('#mapPage [data-room]')) b.disabled = b.dataset.room === here || !reach.has(b.dataset.room);
  const cv = $('mapCanvas');
  cv.width = MAP_W * 2;
  cv.height = MAP_H * 2;
  if (!map.running) {
    map.running = true;
    requestAnimationFrame(mapLoop);
  }
}

function mapPoint(e) {
  const r = $('mapCanvas').getBoundingClientRect();
  return [((e.clientX - r.left) * MAP_W) / r.width, ((e.clientY - r.top) * MAP_H) / r.height];
}

$('mapCanvas').onmousemove = e => {
  map.hover = mapRoomAt(...mapPoint(e));
  const k = S.active;
  const canGo = map.hover && map.hover !== actors[k].room && reachableRooms(k).has(map.hover);
  $('mapCanvas').style.cursor = canGo ? 'pointer' : 'default';
  $('mapKey').textContent = mapKeyText();
};
$('mapCanvas').onmouseleave = () => {
  map.hover = null;
  $('mapKey').textContent = mapKeyText();
};
$('mapCanvas').onclick = e => {
  const room = mapRoomAt(...mapPoint(e));
  if (room) mapTravel(room);
};

function openMap() {
  if (G.mode !== 'play' || G.busy || S.chapter !== 2) return;
  showMenu('map');
}

async function mapTravel(room) {
  closeSettings();
  const k = S.active;
  const from = actors[k].room;
  if (G.mode !== 'play' || G.busy || room === from || !reachableRooms(k).has(room)) return;
  G.action++;
  G.busy = true;
  updateUi();
  try {
    dropHold(k);
    const [x, y, face] = MAP_ROOMS[room];
    if (S.bookcase && UPSTAIRS.has(from) !== UPSTAIRS.has(room)) S.usedPassage = true;
    await enterRoom(active(), room, x, y, face);
  } finally {
    G.busy = false;
    setVerb(null);
    renderInventory();
  }
}

for (const b of document.querySelectorAll('#mapPage [data-room]')) b.onclick = () => mapTravel(b.dataset.room);
$('map').onclick = openMap;

boot();

function drawPhone(c, messages) {
  const w = 270;
  const x = 480 - w / 2;
  const top = 16;
  const most = 360;
  const shape = (left, y, width, height, radius, fill, width2 = 3) => {
    c.beginPath();
    c.roundRect(left, y, width, height, radius);
    c.fillStyle = fill;
    c.fill();
    c.lineWidth = width2;
    c.strokeStyle = INK;
    c.stroke();
  };
  c.save();
  c.font = `bold 17px ${FONT}`;
  let bubbles = messages.map(m => ({ ...m, rows: wrap(c, m.text, w - 92) }));
  const heightOf = list => list.reduce((sum, b) => sum + b.rows.length * 21 + 26, 0);
  while (bubbles.length > 1 && heightOf(bubbles) > most) bubbles = bubbles.slice(1);
  const screen = Math.max(300, 64 + heightOf(bubbles) + 8);
  c.translate(480, top);
  c.rotate(-0.025);
  c.translate(-480, -top);
  shape(x - 14, top, w + 28, screen + 46, 34, '#2a1430', 4.5);
  shape(480 - 30, top + 9, 60, 9, 4.5, '#14080f', 2);
  shape(x, top + 26, w, screen, 16, '#fff6dc', 3);
  c.save();
  c.beginPath();
  c.roundRect(x, top + 26, w, 52, [16, 16, 0, 0]);
  c.fillStyle = '#f3c6d8';
  c.fill();
  c.restore();
  line(c, [x, top + 78, x + w, top + 78], INK, 2.4);
  oval(c, x + 30, top + 52, 16, 16, '#7fc4b8', INK, 2.4);
  path(c, `M${x + 30},${top + 60} C${x + 18},${top + 50} ${x + 24},${top + 40} ${x + 30},${top + 48} C${x + 36},${top + 40} ${x + 42},${top + 50} ${x + 30},${top + 60}Z`, '#e2503f', null);
  c.font = `bold 22px ${FONT}`;
  c.textAlign = 'left';
  c.fillStyle = INK;
  c.fillText('Mom', x + 56, top + 60);
  c.font = `bold 17px ${FONT}`;
  let y = top + 92;
  for (const b of bubbles) {
    const width = Math.max(...b.rows.map(r => c.measureText(r).width)) + 26;
    const bh = b.rows.length * 21 + 14;
    const bx = b.mom ? x + 16 : x + w - 16 - width;
    const tail = b.mom ? bx + 14 : bx + width - 14;
    const side = b.mom ? -1 : 1;
    const fill = b.mom ? '#ffffff' : '#8fd0ff';
    path(c, `M${tail - 8 * side},${y + bh - 4} L${tail + 10 * side},${y + bh + 9} L${tail + 6 * side},${y + bh - 8}Z`, fill, INK, 2.4);
    shape(bx, y, width, bh, 14, fill, 2.4);
    c.fillStyle = INK;
    b.rows.forEach((r, i) => c.fillText(r, bx + 13, y + 24 + i * 21));
    y += bh + 12;
  }
  c.restore();
}
