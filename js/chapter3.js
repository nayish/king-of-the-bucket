const freshState3 = () => ({
  chapter: 3, active: 'yanai', team: ['yanai'], seen: {}, ended: false, holder: null, bare: true, foam: false,
  fanAngle: 0, fanSpeed: 0, string: 'whole', bookcaseOpen: 0, dark: false, toybox: false,
  doors: { kit: 0, wardrobe: 0, momDrawer: 0, dadDrawer: 0, fridge: 0, pantry: 0, washer: 0, dryer: 0, backDoor: 0 },
  lamps: { mom: true, dad: true },
  hat: 'kit', hatLoaded: false, wandMissing: false, knowsCat: false,
  newspaper: 'table', askedPaper: false, tablecloth: 'washer', dryer: 'empty', filter: 'full',
  cat: 'dryer', wand: 'cat', curtainOpen: false, duvetPulled: false, spottedCurtain: false, spottedBed: false,
  chick: 'bed', flashlight: 'drawer', earplugs: 'drawer', knocked: false, paper: false, key: 'lock', almaFound: false,
  walkie: 'toybox', heardOmer: 0, knowsOutside: false, backKey: 'hook', backDoor: false, inYard: false, askedPassword: false,
  fan: 'hall', cord: 'wardrobe', fanOn: false, popcorn: 'shelf', momNoPopcorn: false, hatChick: false, momWatching: false, ladder: false, omerFound: false,
});

const freshActors3 = () => ({
  alma: Object.assign(newActor('alma', 'away', 820, 372), { behind: { room: 'bedroom3', x: 1014, y: 150 } }),
  omer: Object.assign(newActor('omer', 'away', 975, 372), { behind: { room: 'yard3', x: 840, y: 60, lookUp: true } }),
  yanai: newActor('yanai', 'kids3', 1150, 384),
  negev: newActor('negev', 'away', 0, 340),
  dad: newActor('dad', 'away', 0, 372),
  mom: newActor('mom', 'kitchen3', 900, 364),
});

const KITCHEN_SHIFT = 240;
const ALMA_SLIPPERS = '#b48cff';

async function swing(id, to, sound = 'door') {
  const from = S.doors[id] || 0;
  if (from === to) return;
  Sound.play(sound);
  const wobble = (id === 'washer' || id === 'dryer') && to > from;
  await tween(wobble ? 620 : 380, q => {
    const settle = wobble ? Math.sin(q * Math.PI * 3) * 0.14 * (1 - q) : 0;
    S.doors[id] = lerp(from, to, wobble ? 1 - (1 - q) ** 3 : q) + settle;
  });
  S.doors[id] = to;
}

async function sparkle(room, x, y) {
  Sound.play('chime');
  await tween(800, q => {
    G.sparkle = { room, x, y, q };
  });
  G.sparkle = null;
}

function drawSparkle(c) {
  const s = G.sparkle;
  if (!s || s.room !== (G.viewRoom || active().room)) return;
  const colors = ['#ffd23e', '#ff7ab8', '#7fe0ff', '#fff6b8'];
  glow(c, s.x, s.y, 50 + s.q * 40, 'rgba(255,240,170,.8)', 1 - s.q);
  for (let i = 0; i < 14; i++) {
    const a = (i * TAU) / 14 + s.q * 2;
    const r = 8 + s.q * (50 + (i % 3) * 16);
    const size = 7 * (1 - s.q * 0.6);
    const x = s.x + Math.cos(a) * r;
    const y = s.y + Math.sin(a) * r - s.q * 16;
    c.globalAlpha = 1 - s.q * 0.8;
    poly(c, [x, y - size, x + size * 0.3, y - size * 0.3, x + size, y, x + size * 0.3, y + size * 0.3, x, y + size, x - size * 0.3, y + size * 0.3, x - size, y, x - size * 0.3, y - size * 0.3], colors[i % 4], INK, 1.2);
    c.globalAlpha = 1;
  }
}

function drawRoundDoor(c, cx, cy, q, glass, inside) {
  oval(c, cx, cy, 36, 36, '#2a2440', INK, 2.4);
  c.save();
  c.beginPath();
  c.arc(cx, cy, 34, 0, TAU);
  c.clip();
  inside(c);
  c.restore();
  const angle = q * 1.75;
  const squash = Math.max(0.14, Math.abs(Math.cos(angle)));
  at(c, cx - 44 + 44 * Math.cos(angle), cy, () => {
    oval(c, 0, 0, 44, 44, null, INK, 9);
    oval(c, 0, 0, 44, 44, null, '#e8eef6', 6);
    if (q < 0.6) oval(c, 0, 0, 34, 34, glass, null);
    line(c, [-24, -20, -14, -28], 'rgba(255,255,255,.6)', 3);
  }, squash, 1);
}

function drawClothDrum(c, cx, cy, wet, spin) {
  at(c, cx, cy, () => {
    for (let i = 0; i < 5; i++) {
      const y = -20 + i * 10;
      poly(c, [-34, y, 34, y, 34, y + 6, -34, y + 6], i % 2 ? '#ffffff' : wet ? '#c4505a' : '#e2503f', null);
    }
    if (wet) for (const [x, y] of [[-12, 18], [6, 24], [18, 14]]) oval(c, x, y, 3, 4, '#6ec8ff', null);
  }, 1, 1, spin * 18);
}

function drawPuffySlipper(c, x, y, flip) {
  at(c, x, y, () => {
    path(c, 'M-22,6 C-24,-2 -18,-6 -8,-6 L14,-6 C24,-6 26,2 24,6 C10,10 -10,10 -22,6Z', '#f2e6ff', INK, 2);
    path(c, 'M-18,-2 C-20,-16 -6,-22 6,-16 C14,-12 22,-8 22,-2 C8,2 -6,2 -18,-2Z', ALMA_SLIPPERS, INK, 2.2);
    curls(c, [[-16, -4, 4], [-10, -9, 4.5], [-3, -12, 4.5], [4, -12, 4]], '#ffffff', '#e6d8ff');
    oval(c, 14, -13, 6, 6, '#ffffff', INK, 1.8);
    oval(c, 12.5, -14.5, 2.2, 2.2, '#ffe6f4', null);
  }, flip, 1);
}

function drawLaundryBasket(c, x, y) {
  at(c, x, y, () => {
    curls(c, [[-36, -40, 12], [-16, -48, 14], [8, -46, 13], [30, -40, 12], [-26, -34, 10], [18, -36, 11]], '#fff6dc', '#ff9ccf');
    for (const [dx, dy, col, r] of [[-28, -46, '#49b4e8', 0.3], [0, -54, '#ffd23e', -0.2], [26, -48, '#7fcf6a', 0.5]]) {
      at(c, dx, dy, () => path(c, 'M-14,-5 C-6,-9 6,-9 14,-5 L12,5 C4,8 -4,8 -12,5Z', col, INK, 1.6), 1, 1, r);
    }
    path(c, 'M44,-36 C56,-30 58,-14 52,-2', null, INK, 9);
    path(c, 'M44,-36 C56,-30 58,-14 52,-2', null, '#ff7ab8', 6);
    path(c, 'M-50,-36 L-44,0 L44,0 L50,-36Z', lin(c, 0, -36, 0, 0, '#e8c48a', '#c49a5c'), INK, 2.5);
    for (let i = -40; i <= 40; i += 12) line(c, [i, -34, i * 0.9, -2], 'rgba(90,50,20,.4)', 2);
    for (const yy of [-24, -12]) line(c, [-48, yy, 48, yy], 'rgba(90,50,20,.3)', 2);
    poly(c, [-54, -40, 54, -40, 52, -33, -52, -33], '#d4a86a', INK, 2);
  });
}

function drawCatOnBack(c, t, x, y) {
  const bat = Math.sin(t * 5);
  at(c, x, y, () => {
    limb(c, [26, -8, 42, -4, 48, -14 + Math.sin(t * 3) * 6], 6, '#f2a03c');
    oval(c, 0, -14, 30, 14, '#f2a03c', INK, 2.4);
    oval(c, 2, -18, 18, 7, '#ffe6c4', null);
    for (const x0 of [-14, 18]) line(c, [x0, -4, x0 + 3, -10], '#c86a1c', 3);
    for (const [hx, tx, ty] of [[-14, -18 + bat * 6, -42], [-4, -2 - bat * 6, -44], [12, 16, -36], [22, 26, -34]]) {
      limb(c, [hx, -22, tx, ty], 6, '#f2a03c');
      oval(c, tx, ty, 4.5, 4, '#ffe6c4', INK, 1.4);
    }
    at(c, -32, -10, () => {
      poly(c, [-12, 6, -10, 20, -2, 10], '#f2a03c', INK, 2);
      poly(c, [2, 10, 10, 20, 12, 6], '#f2a03c', INK, 2);
      oval(c, 0, 0, 14, 12, '#f2a03c', INK, 2.2);
      path(c, 'M-8,2 Q-5,-2 -2,2', null, INK, 1.8);
      path(c, 'M3,2 Q6,-2 9,2', null, INK, 1.8);
      oval(c, 0.5, -4, 2, 1.5, '#ff7a9c', null);
    });
  });
  const up = Math.abs(Math.sin(t * 2.4));
  at(c, x - 8 + Math.sin(t * 1.3) * 6, y - 60 - up * 46, () => drawItem(c, 'fluffy'), 0.75, 0.75, t * 2);
}

function drawWindupChick(c, t) {
  const hop = Math.abs(Math.sin(t * 9)) * 4;
  at(c, 0, -hop, () => {
    oval(c, 0, 0, 13, 12, '#ffd23e', INK, 2);
    oval(c, 6, -10, 8, 8, '#ffd23e', INK, 2);
    oval(c, 8, -12, 1.8, 1.8, INK, null);
    poly(c, [13, -10, 20, -8, 13, -6], '#ff9b3d', INK, 1.4);
    path(c, 'M-12,-2 C-18,-8 -16,4 -10,4', '#ffe680', INK, 1.6);
    for (const x of [-4, 4]) line(c, [x, 11, x, 16], '#ff9b3d', 2.4);
    at(c, -12, 0, () => {
      limb(c, [0, 0, -8, 0], 3, '#cfd6e8');
      line(c, [-8, -6, -8, 6], '#9fb2c8', 4);
    }, 1, 1, t * 6);
  });
}

function bedroomBack(c) {
  const r = rng(31);
  c.fillStyle = lin(c, 0, 0, 0, 320, '#cfb0e4', '#e0c8ee', '#f0e2f6');
  c.fillRect(0, 0, 1120, 330);
  for (let i = 0; i < 70; i++) {
    const x = r() * 1120;
    const y = 24 + r() * 260;
    for (const [dx, dy] of [[0, -4], [4, 0], [0, 4], [-4, 0]]) oval(c, x + dx, y + dy, 2.6, 2.6, 'rgba(255,255,255,.4)', null);
  }
  poly(c, [0, 0, 1120, 0, 1120, 12, 0, 16], '#8a5aa8');
  planks(c, 1120, 47, '#9a5f3a', '#c4854f', '#ad6f42');
  skirting(c, 1120, '#f6efe2');
  sideDoor(c, 'LANDING', '#8a5a3a');

  poly(c, [190, 60, 340, 58, 342, 206, 192, 208], '#fff6e8', INK, 3);
  morningView(c, 200, 68, 132, 130, 23);
  line(c, [266, 68, 266, 198], '#fff6e8', 5);
  line(c, [200, 132, 332, 132], '#fff6e8', 5);
  limb(c, [168, 46, 364, 44], 5, '#a86a3a');

  path(c, 'M420,262 L420,150 C420,118 700,118 700,150 L700,262Z', lin(c, 420, 0, 700, 0, '#7a4a2a', '#a86a3a', '#7a4a2a'), INK, 3);
  path(c, 'M440,250 L440,158 C440,136 680,136 680,158 L680,250Z', null, 'rgba(40,10,20,.35)', 2);

  poly(c, [770, 326, 770, 44, 900, 42, 900, 326], lin(c, 770, 0, 900, 0, '#9a5f3a', '#c4854f', '#9a5f3a'), INK, 3);
  line(c, [835, 48, 835, 320], INK, 2.5);
  for (const x of [826, 844]) oval(c, x, 190, 3.5, 3.5, '#ffd15c', INK, 1.4);
  for (const x0 of [782, 846]) {
    poly(c, [x0, 70, x0 + 44, 70, x0 + 44, 170, x0, 170], null, 'rgba(40,10,20,.35)', 2);
    poly(c, [x0, 210, x0 + 44, 210, x0 + 44, 300, x0, 300], null, 'rgba(40,10,20,.35)', 2);
  }

  poly(c, [944, 326, 948, 66, 1080, 64, 1086, 326], '#f4e6c8', INK, 3);
  poly(c, [958, 324, 961, 80, 1068, 78, 1072, 324], lin(c, 0, 80, 0, 324, '#d8eef2', '#9fc4cc'), INK, 3);
  for (const [y0, y1] of [[100, 190], [208, 300]]) poly(c, [970, y1, 971, y0, 1058, y0 - 2, 1060, y1], null, 'rgba(40,60,80,.35)', 2);
  at(c, 1014, 130, () => {
    poly(c, [-34, -14, 34, -16, 35, 14, -33, 15], '#fff6dc', INK, 2);
    c.font = `bold 12px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#2b5fc0';
    c.fillText('BATHROOM', 0, 5);
  }, 1, 1, 0.03);
  oval(c, 974, 212, 5, 5, '#ffd15c', INK, 2);
  poly(c, [968, 220, 980, 220, 980, 238, 968, 238], '#c9a04a', INK, 1.6);
  oval(c, 974, 228, 2.2, 3.2, INK, null);

  oval(c, 560, 392, 210, 22, '#7a5ab8', INK, 3);
  oval(c, 560, 391, 190, 17, '#b48cff', null);
}

function drawBoots(c) {
  for (const x of [250, 286]) {
    path(c, `M${x - 12},322 L${x - 11},286 L${x + 7},286 L${x + 8},314 C${x + 20},314 ${x + 26},320 ${x + 26},330 L${x - 14},330Z`, '#5a3a24', INK, 2.2);
    line(c, [x - 11, 296, x + 7, 296], '#3a2414', 2);
    line(c, [x - 14, 328, x + 26, 328], '#2a1810', 3);
  }
}

function drawBedroomCurtains(c, t) {
  drawBoots(c);
  if (S.curtainOpen) {
    for (const [x0, f] of [[160, 1], [372, -1]]) {
      path(c, `M${x0},46 C${x0 + 14 * f},120 ${x0 + 6 * f},240 ${x0 + 16 * f},322 L${x0 + 40 * f},322 C${x0 + 34 * f},240 ${x0 + 44 * f},120 ${x0 + 36 * f},46Z`, '#7fcf6a', INK, 2.4);
    }
    return;
  }
  const sway = Math.sin(t * 0.9) * 2;
  for (let i = 0; i < 6; i++) {
    const x0 = 166 + i * 33;
    path(c, `M${x0},46 L${x0 + 33},46 C${x0 + 30 + sway},140 ${x0 + 38},240 ${x0 + 33},311 L${x0},311 C${x0 + 6},240 ${x0 - 4 + sway},140 ${x0},46Z`, i % 2 ? '#7fcf6a' : '#9fe08a', INK, 2);
  }
}

function drawWardrobeInside(c) {
  const q = S.doors.wardrobe;
  if (q <= 0) return;
  poly(c, [774, 46, 896, 44, 896, 322, 774, 322], '#3a2440', INK, 2.5);
  limb(c, [780, 70, 890, 70], 4, '#cfd6e8');
  for (const [x, col, len] of [[796, '#ff7ab8', 150], [822, '#49b4e8', 110], [848, '#fff6dc', 120], [874, '#7fcf6a', 170]]) {
    path(c, `M${x},70 L${x - 6},80 L${x + 6},80Z`, null, '#cfd6e8', 2);
    path(c, `M${x - 12},82 C${x - 6},78 ${x + 6},78 ${x + 12},82 L${x + 14},${80 + len} L${x - 14},${80 + len}Z`, col, INK, 2);
  }
  const door = (x0, w) => {
    poly(c, [x0, 44, x0 + w, 44, x0 + w, 326, x0, 326], lin(c, x0, 0, x0 + w, 0, '#9a5f3a', '#c4854f'), INK, 3);
  };
  at(c, 770, 0, () => door(0, 65), 1 - q * 0.88, 1);
  at(c, 900, 0, () => door(-65, 65), 1 - q * 0.88, 1);
}

function drawNightstands(c) {
  for (const [who, x, item] of [['mom', 384, 'flashlight'], ['dad', 736, 'earplugs']]) {
    const q = S.doors[`${who}Drawer`];
    poly(c, [x - 28, 322, x - 26, 262, x + 26, 262, x + 28, 322], lin(c, 0, 262, 0, 322, '#c98a52', '#9a5f3a'), INK, 2.5);
    poly(c, [x - 22, 270, x + 22, 270, x + 22, 290, x - 22, 290], '#2a1430', null);
    const out = q * 16;
    if (q > 0) {
      poly(c, [x - 24, 270 + out * 0.2, x + 24, 270 + out * 0.2, x + 26, 274 + out, x - 26, 274 + out], '#7a4a2a', INK, 2);
      const inside = item === 'flashlight' ? S.flashlight === 'drawer' : S.earplugs === 'drawer';
      if (inside && q > 0.5) at(c, x, 272 + out * 0.6, () => drawItem(c, item === 'flashlight' ? 'momFlashlight' : 'earplugs'), 0.55, 0.55, item === 'flashlight' ? 0.1 : 0);
    }
    poly(c, [x - 24, 270 + out, x + 24, 270 + out, x + 24, 292 + out, x - 24, 292 + out], lin(c, 0, 270, 0, 292, '#c98a52', '#a86a3a'), INK, 2);
    oval(c, x, 281 + out, 3, 3, '#ffd15c', INK, 1.2);
    const on = S.lamps[who];
    limb(c, [x, 262, x, 226], 3, '#cfd6e8');
    if (on) glow(c, x, 214, 46, 'rgba(255,230,150,.45)');
    path(c, `M${x - 18},226 L${x - 10},200 L${x + 10},200 L${x + 18},226Z`, on ? '#ffe08a' : '#cdbf9a', INK, 2.2);
    line(c, [x + 12, 226, x + 12, 238], INK, 1.6);
    oval(c, x + 12, 240, 2.2, 2.2, '#ffd15c', INK, 1);
  }
}

function drawBedroomBed(c, t) {
  path(c, 'M404,268 C404,256 716,256 716,268 L722,334 L398,334Z', '#fff6e8', INK, 2.5);
  for (const x of [470, 650]) path(c, `M${x - 44},270 C${x - 46},250 ${x + 46},250 ${x + 44},270 C${x + 20},278 ${x - 20},278 ${x - 44},270Z`, '#ffffff', INK, 2.2);
  if (S.duvetPulled) {
    path(c, 'M398,334 L404,300 C480,296 520,300 560,300 L566,334Z', lin(c, 0, 296, 0, 334, '#ff9ccf', '#e070a8'), INK, 2.5);
    for (const x of [600, 660]) path(c, `M${x - 30},300 C${x - 32},280 ${x + 32},280 ${x + 30},300 C${x + 16},306 ${x - 16},306 ${x - 30},300Z`, '#ffffff', INK, 2);
    path(c, 'M570,310 C600,300 680,300 706,312 L700,330 L574,330Z', '#6a7fc4', INK, 2);
    for (const x of [590, 620, 650, 680]) line(c, [x, 306, x, 330], '#8fa4e0', 2);
    if (S.chick === 'bed') at(c, 500 + Math.sin(t * 1.5) * 20, 290, () => drawWindupChick(c, t), 0.9, 0.9);
    return;
  }
  const jiggle = Math.sin(t * 7) * Math.max(0, Math.sin(t * 1.3)) * 3;
  const bumpX = 520 + Math.sin(t * 0.8) * 50;
  const bump = Math.abs(Math.sin(t * 9)) * 7 * Math.max(0, Math.sin(t * 1.3));
  oval(c, bumpX, 256 - bump, 22, 14, '#f38cc0', INK, 2.6);
  path(c, `M398,334 L404,290 C424,272 460,${254 + jiggle} 520,${250 - jiggle} C590,${244 + jiggle} 650,266 716,288 L722,334Z`, lin(c, 0, 236, 0, 334, '#ff9ccf', '#e070a8'), INK, 2.8);
  oval(c, bumpX, 258 - bump, 20, 10, '#f794c6', null);
  for (let x = 430; x < 700; x += 44) path(c, `M${x},300 C${x + 10},294 ${x + 20},306 ${x + 30},300`, null, 'rgba(255,255,255,.55)', 2);
}

function drawBathroomThreshold(c) {
  drawPuffySlipper(c, 998, 340, 1);
  drawPuffySlipper(c, 1046, 346, 1);
  if (S.paper) {
    poly(c, [966, 326, 1064, 326, 1070, 346, 962, 346], '#f2efe6', INK, 2);
    for (const y of [332, 338]) line(c, [976, y, 1052, y], '#b8b0a0', 1.6);
    if (S.key === 'paper') at(c, 1014, 336, () => drawItem(c, 'bathKey'), 0.6, 0.6, 0.4);
  }
  if (G.keyFall != null) at(c, 974, lerp(228, 334, G.keyFall * G.keyFall), () => drawItem(c, 'bathKey'), 0.6, 0.6, G.keyFall * 4);
}

function laundryBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 330, '#b8dce6', '#d0eaf0', '#e6f4f6');
  c.fillRect(0, 0, 960, 330);
  for (let y = 10; y < 330; y += 32) line(c, [0, y, 960, y], 'rgba(60,110,130,.22)', 2);
  for (let x = 0; x < 960; x += 32) line(c, [x, 0, x, 330], 'rgba(60,110,130,.22)', 2);
  poly(c, [0, 0, 960, 0, 960, 12, 0, 16], '#4a7a8c');
  checkerFloor(c, 960, '#6a8fb0', '#eef4f8');
  skirting(c, 960, '#f6efe2');
  sideDoor(c, 'KITCHEN', '#b5733f');

  limb(c, [178, 110, 504, 108], 6, '#a86a3a');
  for (const [x, h, col] of [[200, 40, '#49b4e8'], [232, 52, '#ff7ab8'], [268, 34, '#7fcf6a'], [300, 46, '#ffd23e'], [440, 30, '#fff6dc'], [470, 44, '#b48cff']]) {
    path(c, `M${x - 12},106 L${x - 12},${106 - h + 8} C${x - 12},${106 - h} ${x + 12},${106 - h} ${x + 12},${106 - h + 8} L${x + 12},106Z`, col, INK, 2);
    poly(c, [x - 8, 106 - h + 14, x + 8, 106 - h + 14, x + 8, 106 - h + 26, x - 8, 106 - h + 26], 'rgba(255,255,255,.6)', null);
    poly(c, [x - 5, 106 - h - 4, x + 5, 106 - h - 4, x + 5, 106 - h + 2, x - 5, 106 - h + 2], '#fff', INK, 1.4);
  }

  poly(c, [560, 60, 702, 58, 704, 192, 562, 194], '#fff6e8', INK, 3);
  morningView(c, 570, 68, 124, 116, 41);
  line(c, [632, 68, 632, 184], '#fff6e8', 5);

  poly(c, [784, 326, 788, 60, 924, 58, 930, 326], '#f4e6c8', INK, 3);
  poly(c, [798, 324, 801, 74, 912, 72, 916, 324], lin(c, 0, 74, 0, 324, '#7fcf9a', '#3f8f6a'), INK, 3);
  poly(c, [816, 96, 896, 94, 896, 190, 816, 192], '#fff6e8', INK, 2.5);
  morningView(c, 820, 98, 72, 90, 52);
  oval(c, 900, 220, 5, 5, '#ffd15c', INK, 2);
  poly(c, [728, 70, 768, 70, 768, 100, 728, 100], '#c98a52', INK, 2);
  limb(c, [748, 100, 748, 108], 3, '#cfd6e8');

  for (const x0 of [190, 350]) {
    poly(c, [x0, 330, x0, 172, x0 + 140, 170, x0 + 140, 330], lin(c, x0, 0, x0 + 140, 0, '#e8eef6', '#ffffff', '#dce4ee'), INK, 3);
    poly(c, [x0, 172, x0 + 140, 170, x0 + 140, 198, x0, 200], '#cfd6e8', INK, 2);
    oval(c, x0 + 70, 262, 48, 48, '#cfd6e8', INK, 2.4);
  }
  for (const x of [210, 230]) oval(c, x, 185, 5, 5, '#5cb3a8', INK, 1.4);
  poly(c, [280, 180, 318, 180, 318, 190, 280, 190], '#2a2440', INK, 1.4);
}

function drawLaundryMachines(c) {
  drawRoundDoor(c, 260, 262, S.doors.washer, 'rgba(120,190,240,.55)', cc => {
    if (S.tablecloth === 'washer') drawClothDrum(cc, 260, 262, true, 0);
  });
  drawRoundDoor(c, 420, 262, S.doors.dryer, 'rgba(40,36,64,.45)', cc => {
    if (S.dryer !== 'empty') drawClothDrum(cc, 420, 262, S.dryer === 'wet', G.dryerRun || 0);
  });
  const full = S.filter === 'full';
  const blink = full && Math.sin(G.t * 8) > 0;
  poly(c, [362, 178, 412, 178, 412, 192, 362, 192], full ? (blink ? '#ff3b3b' : '#7a1a1a') : '#2a6f4a', INK, 1.6);
  c.font = `bold 8px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#fff';
  c.fillText(full ? 'FILTER' : 'READY', 387, 189);
  const pull = G.filterPull || 0;
  poly(c, [372, 200 - pull * 26, 404, 200 - pull * 26, 404, 210, 372, 210], '#b8bcc8', INK, 1.6);
  if (full || pull) oval(c, 388, 204 - pull * 26, 12, 6, '#a6a6b4', null);
  const pressed = G.buttonPress ? 2 : 0;
  oval(c, 462, 187 + pressed, 12, 9, '#2a2440', INK, 2);
  oval(c, 462, 184 + pressed, 11, 8, G.dryerRun != null ? '#7cf07a' : '#58b368', INK, 1.8);
  c.font = `bold 8px ${FONT}`;
  c.fillStyle = '#fff';
  c.fillText('ON', 462, 187 + pressed);
}

const CAT_ORANGE = '#f2a03c';

function drawCatHead(c, x, y, scared) {
  at(c, x, y, () => {
    poly(c, [-12, -6, -12, -22, -2, -10], CAT_ORANGE, INK, 2);
    poly(c, [2, -10, 12, -22, 12, -6], CAT_ORANGE, INK, 2);
    oval(c, 0, 0, 14, 12, CAT_ORANGE, INK, 2.2);
    for (const ex of [-5, 5]) {
      oval(c, ex, -2, scared ? 4.2 : 3, scared ? 4.6 : 3, '#fff', INK, 1.4);
      oval(c, ex - 1, -2, 1.6, 2, INK, null);
    }
    oval(c, -1, 6, scared ? 3 : 2, scared ? 3.4 : 1.5, scared ? '#7a1f2a' : '#ff7a9c', INK, 1.2);
    for (const side of [-1, 1]) for (const wy of [3, 6]) line(c, [side * 8, wy, side * 20, wy - 2 + (wy - 4) * 1.5], INK, 1);
  });
}

function drawFurSpikes(c, points) {
  for (const [x, y, r] of points) at(c, x, y, () => poly(c, [-4, 2, 0, -7, 4, 2], CAT_ORANGE, INK, 1.6), 1, 1, r);
}

function drawCatStartled(c, t, x, y, puff) {
  const shiver = Math.sin(t * 70) * 1.5 * puff;
  at(c, x + shiver, y, () => {
    for (const [hx, fx] of [[-18, -22], [-8, -9], [10, 11], [20, 24]]) limb(c, [hx, -16, fx, 0], 6, CAT_ORANGE);
    path(c, `M28,-22 C40,-30 ${44 + puff * 4},-52 ${36 + puff * 6},-${64 + puff * 6}`, null, INK, 11 + puff * 4);
    path(c, `M28,-22 C40,-30 ${44 + puff * 4},-52 ${36 + puff * 6},-${64 + puff * 6}`, null, CAT_ORANGE, 7 + puff * 4);
    path(c, `M-28,-14 C-26,${-44 - puff * 8} 26,${-44 - puff * 8} 28,-14 C14,-20 -14,-20 -28,-14Z`, CAT_ORANGE, INK, 2.4);
    drawFurSpikes(c, [[-18, -34 - puff * 5, -0.7], [-6, -40 - puff * 7, -0.25], [8, -40 - puff * 7, 0.25], [20, -33 - puff * 5, 0.7]]);
    for (const sx of [-6, 4]) line(c, [sx, -34 - puff * 4, sx + 3, -24], '#c86a1c', 3);
    drawCatHead(c, -32, -28, true);
    at(c, -14, -18, () => drawItem(c, 'wand'), 0.8, 0.8, 0.5);
  }, -1, 1);
}

function drawCatLeap(c, t, x, y, rot) {
  at(c, x, y, () => {
    limb(c, [24, -2, 42, 2, 56, -8], 6, CAT_ORANGE);
    for (const [hx, fx, fy] of [[16, 34, 10], [22, 40, 6]]) limb(c, [hx, 0, fx, fy], 6, CAT_ORANGE);
    oval(c, 0, -4, 30, 11, CAT_ORANGE, INK, 2.4);
    for (const sx of [-6, 4, 14]) line(c, [sx, -14, sx + 3, -7], '#c86a1c', 3);
    for (const [hx, fx, fy] of [[-16, -38, 2], [-22, -42, -4]]) {
      limb(c, [hx, 0, fx, fy], 6, CAT_ORANGE);
      oval(c, fx, fy, 4, 3.6, '#ffe6c4', INK, 1.4);
    }
    at(c, -44, -2, () => drawItem(c, 'wand'), 0.8, 0.8, -0.3);
    drawCatHead(c, -34, -14, true);
  }, -1, 1, rot);
}

function drawLaundryCat(c, t) {
  if (G.catJump != null) {
    const q = G.catJump;
    if (q < 0.32) {
      const p = q / 0.32;
      const hop = Math.sin(Math.min(1, p * 1.6) * Math.PI) * 34;
      drawCatStartled(c, t, 422, 168 - hop, Math.min(1, p * 3));
      if (p > 0.15) drawShout(c, 400, 118 - hop, { text: '!!', amount: 1 - p * 0.5 }, t);
      return;
    }
    if (q < 0.82) {
      const p = (q - 0.32) / 0.5;
      const x = lerp(430, 540, p);
      const y = lerp(150, 338, p * p) - Math.sin(p * Math.PI) * 46;
      drawCatLeap(c, t, x, y, -0.35 + p * 0.9);
      return;
    }
    const p = (q - 0.82) / 0.18;
    const squash = Math.sin(p * Math.PI) * 0.25;
    at(c, 540, 344, () => {
      at(c, -540, -344, () => drawCatEating(c, t, 540, -1, false));
      at(c, -6, -18, () => drawItem(c, 'wand'), 1, 1, -0.6);
    }, 1 + squash * 0.6, 1 - squash);
    return;
  }
  const hiss = G.hiss || 0;
  const shake = hiss ? Math.sin(t * 60) * 3 : 0;
  if (S.cat === 'dryer') {
    at(c, 420 - 906 + shake, 168 - 334, () => drawCatAsleep(c, t));
    at(c, 446 + shake, 146, () => drawItem(c, 'wand'), 1, 1, 0.9);
    if (hiss) drawShout(c, 400, 120, { text: 'HSSSS!', amount: hiss }, t);
    return;
  }
  if (S.cat === 'floor') {
    drawCatEating(c, t, 540 + shake, -1, false);
    at(c, 534 + shake, 326, () => drawItem(c, 'wand'), 1, 1, -0.6);
    if (hiss) drawShout(c, 520, 266, { text: 'HSSSS!', amount: hiss }, t);
    return;
  }
  if (G.fluffyFly != null) {
    const q = G.fluffyFly;
    drawCatEating(c, t, 540, -1, false);
    at(c, lerp(G.fluffyFrom, 520, q), lerp(250, 300, q) - Math.sin(q * Math.PI) * 90, () => drawItem(c, 'fluffy'), 0.8, 0.8, q * 8);
    return;
  }
  drawCatOnBack(c, t, 560, 340);
}

function drawLaundryWand(c) {
  if (S.wand !== 'floor') return;
  const x = G.wandRoll != null ? lerp(530, 470, G.wandRoll) : 470;
  at(c, x, 352, () => drawItem(c, 'wand'), 1, 1, (G.wandRoll ?? 1) * 4);
}

function bath3Back(c) {
  dadBathBack(c);
  at(c, 76, 132, () => {
    poly(c, [-30, -14, 30, -16, 31, 14, -29, 15], '#fff6dc', INK, 2);
    c.font = `bold 11px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#2b5fc0';
    c.fillText('BEDROOM', 0, 5);
  }, 1, 1, -0.04);
}

function drawBath3Curtain(c, t) {
  if (S.almaFound) {
    for (let i = 0; i < 6; i++) {
      const x0 = 872 + i * 8;
      path(c, `M${x0},22 L${x0 + 10},22 C${x0 + 6},120 ${x0 + 14},230 ${x0 + 10},322 L${x0},322 C${x0 + 4},230 ${x0 - 4},120 ${x0},22Z`, i % 2 ? '#ffd23e' : '#fff6dc', INK, 2);
    }
    for (let i = 0; i < 6; i++) oval(c, 877 + i * 8, 20, 4, 4, '#cfd6e8', INK, 1.6);
    return;
  }
  const hum = Math.sin(t * 3) * 1.5;
  for (let i = 0; i < 6; i++) {
    const x0 = 716 + i * 34;
    path(c, `M${x0},22 L${x0 + 34},22 C${x0 + 30 + hum},120 ${x0 + 40},230 ${x0 + 34},322 L${x0},322 C${x0 + 6},230 ${x0 - 4 + hum},120 ${x0},22Z`, i % 2 ? '#ffd23e' : '#fff6dc', INK, 2);
  }
  for (let i = 0; i < 6; i++) oval(c, 733 + i * 34, 20, 4, 4, '#cfd6e8', INK, 1.6);
}

function kitchen3Back(c) {
  c.fillStyle = lin(c, 0, 0, 0, 320, '#ffcf7a', '#ffe0a0', '#fff0cc');
  c.fillRect(0, 0, KITCHEN_SHIFT, 330);
  for (let x = KITCHEN_SHIFT - 46; x > -46; x -= 46) line(c, [x, 0, x, 330], 'rgba(220,140,60,.16)', 14);
  c.fillStyle = '#fff8ea';
  c.fillRect(0, 318, KITCHEN_SHIFT, 102);
  c.save();
  c.beginPath();
  c.rect(0, 318, KITCHEN_SHIFT, 102);
  c.clip();
  at(c, KITCHEN_SHIFT, 0, () => checkerFloor(c, 1400, '#2f8a8c', '#fff8ea'));
  c.restore();
  poly(c, [0, 0, KITCHEN_SHIFT, 0, KITCHEN_SHIFT, 12, 0, 16], '#c8643a');
  skirting(c, KITCHEN_SHIFT, '#f6efe2');
  sideDoor(c, 'LAUNDRY', '#5cb3a8');
  at(c, KITCHEN_SHIFT, 0, () => kitchenBack(c));
}

function drawKitchenFridge(c, t) {
  const q = S.doors.fridge;
  S.fridge = q > 0;
  ROOMS.kitchen.props[0].draw(c, t);
  if (q > 0 && q < 1) {
    at(c, 290, 0, () => {
      poly(c, [0, 130, 144, 130, 144, 330, 0, 330], lin(c, 0, 0, 144, 0, '#d8e6f4', '#fbfdff', '#c9d8e8'), INK, 3);
      limb(c, [130, 150, 130, 222], 4, '#9fb2c8');
    }, 1 - q, 1);
  }
}

function drawKitchenPantry(c) {
  const q = S.doors.pantry;
  if (q <= 0) return;
  poly(c, [28, 324, 31, 86, 119, 81, 125, 324], '#3a2a40', INK, 3);
  for (const y of [140, 200, 262]) poly(c, [32, y, 122, y - 1, 122, y + 6, 32, y + 7], '#c98a52', INK, 1.6);
  for (const [x, y, col] of [[46, 138, '#fff6dc'], [70, 138, '#e2503f'], [100, 138, '#ffd23e'], [52, 198, '#7fcf6a'], [92, 198, '#ff9ccf'], [52, 260, '#7fcf6a'], [102, 260, '#b48cff']]) poly(c, [x - 9, y, x + 9, y, x + 8, y - 26, x - 8, y - 26], col, INK, 1.4);
  if (S.popcorn === 'shelf') {
    poly(c, [58, 90, 92, 90, 90, 110, 60, 110], '#fff6dc', INK, 1.6);
    c.font = `bold 8px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#e2503f';
    c.fillText('POP', 75, 103);
  }
  at(c, 122, 0, () => poly(c, [-94, 324, -91, 86, 0, 81, 3, 324], lin(c, -94, 0, 0, 0, '#c98a52', '#7a4a2a'), INK, 3), 1 - q, 1);
  at(c, 122, 0, () => poly(c, [3, 324, -3, 81, 34, 92, 38, 316], lin(c, 0, 0, 38, 0, '#c98a52', '#7a4a2a'), INK, 3), q, 1);
}

function drawKitchenSink(c) {
  if (G.sinkWater == null) return;
  const q = G.sinkWater;
  line(c, [614, 214, 614, 236], `rgba(110,200,255,${0.9 * Math.sin(q * Math.PI)})`, 6);
  for (let i = 0; i < 5; i++) oval(c, 600 + i * 7, 236 - ((q * 5 + i * 0.3) % 1) * 12, 2.5, 2.5, 'rgba(200,240,255,.8)', null);
}

function drawKitchenTable(c) {
  poly(c, [884, 262, 1112, 262, 1122, 282, 874, 282], lin(c, 0, 262, 0, 282, '#c98a52', '#a86a3a'), INK, 2.5);
  for (const x of [890, 1104]) limb(c, [x, 282, x, 342], 7, '#a86a3a');
  limb(c, [930, 282, 932, 326], 6, '#8a5a3a');
  limb(c, [1066, 282, 1064, 326], 6, '#8a5a3a');
  if (S.newspaper === 'table') {
    poly(c, [910, 260, 1010, 256, 1016, 270, 904, 274], '#f2efe6', INK, 2);
    for (const x of [924, 944, 964, 984]) line(c, [x, 262, x + 14, 261], '#b8b0a0', 1.6);
  } else {
    at(c, 998, 0, () => {
      poly(c, [-118, 258, 118, 258, 126, 286, -126, 286], '#ffffff', INK, 2.2);
      for (let x = -112; x < 118; x += 20) poly(c, [x, 259, x + 10, 259, x + 10, 285, x, 285], 'rgba(226,80,63,.55)', null);
      path(c, 'M-126,286 L-122,300 L122,300 L126,286', 'rgba(255,255,255,.9)', INK, 2);
    }, G.spread ?? 1, 1);
  }
  for (const [x, col] of [[960, '#ff7ab8'], [990, '#49b4e8'], [1040, '#ffd23e']]) {
    path(c, `M${x - 12},260 C${x - 12},248 ${x + 12},248 ${x + 12},260Z`, col, INK, 1.8);
  }
  path(c, 'M1052,258 C1050,246 1068,240 1076,248 C1084,244 1090,252 1086,258Z', '#7fcf6a', INK, 1.8);
  oval(c, 1078, 246, 2, 2, INK, null);
}

function drawMagicKit(c) {
  const q = S.doors.kit;
  at(c, 712, 336, () => {
    if (q > 0) {
      const h = 4 + q * 28;
      poly(c, [-38, -24, 38, -24, 36, -24 - h, -36, -24 - h], '#7a3fc0', INK, 2.2);
      for (const [x, y] of [[-18, -24 - h * 0.5], [14, -24 - h * 0.6]]) poly(c, [x, y - 4, x + 2, y - 1, x + 5, y, x + 2, y + 1, x, y + 4, x - 2, y + 1, x - 5, y, x - 2, y - 1], '#ffd23e', null);
      poly(c, [-34, -24, 34, -24, 32, -18, -32, -18], '#2a1430', null);
      if (q > 0.5) {
        path(c, 'M-30,-22 C-28,-34 -12,-34 -8,-22Z', '#e2503f', INK, 1.6);
        if (S.hat === 'kit') at(c, -2, -30, () => drawItem(c, 'magicHat'), 0.6);
        at(c, 24, -26, () => {
          path(c, 'M-6,6 C-8,-10 4,-14 8,-6 C10,0 6,4 2,6Z', '#ffd23e', INK, 1.6);
          poly(c, [7, -8, 13, -6, 7, -4], '#ff9b3d', INK, 1.2);
          oval(c, 4, -8, 1.5, 1.5, INK, null);
          poly(c, [2, -12, 4, -16, 6, -12], '#e2503f', null);
        });
      }
    }
    poly(c, [-36, 0, 36, 0, 34, -24, -34, -24], '#5a2a96', INK, 2.4);
    for (const [x, y] of [[-20, -12], [0, -14], [20, -10]]) poly(c, [x, y - 5, x + 2, y - 1, x + 6, y, x + 2, y + 1, x, y + 5, x - 2, y + 1, x - 6, y, x - 2, y - 1], '#ffd23e', null);
    if (q <= 0) poly(c, [-38, -24, 38, -24, 36, -30, -36, -30], '#7a3fc0', INK, 2.2);
  });
}

Object.assign(ITEMS, {
  magicHat(c) {
    path(c, 'M-22,14 C-22,8 22,8 22,14 C22,20 -22,20 -22,14Z', '#2a2440', INK, 2.2);
    path(c, 'M-14,12 L-12,-20 C-12,-24 12,-24 12,-20 L14,12Z', '#2a2440', INK, 2.4);
    poly(c, [-13, 2, 13, 2, 13, 8, -13, 8], '#e2503f', null);
    line(c, [-6, -18, -6, -2], 'rgba(255,255,255,.25)', 3);
    if (S.hatLoaded) {
      oval(c, 4, -24, 9, 6, '#a6a6b4', INK, 1.6);
      for (const dx of [-3, 3, 9]) line(c, [4 + dx, -30, 6 + dx, -34], '#a6a6b4', 1.6);
    }
  },
  fluffy(c) {
    oval(c, 0, 0, 16, 12, '#a6a6b4', INK, 2);
    for (const [x, y] of [[-14, -6], [-6, -12], [6, -12], [14, -4], [12, 8], [-12, 8]]) line(c, [x, y, x * 1.3, y * 1.4], '#a6a6b4', 2.2);
    oval(c, -4, -2, 4, 3, '#c4c4d0', null);
    oval(c, 8, -3, 1.6, 1.6, INK, null);
    oval(c, 13, -6, 3, 3, '#a6a6b4', INK, 1.2);
  },
  wetTablecloth(c) {
    poly(c, [-20, -14, 20, -14, 22, 14, -22, 14], '#ffffff', INK, 2);
    for (let x = -18; x < 20; x += 8) poly(c, [x, -13, x + 4, -13, x + 4, 13, x, 13], 'rgba(196,80,90,.7)', null);
    for (const [x, y] of [[-14, 20], [0, 24], [14, 19]]) path(c, `M${x},${y - 6} C${x - 3},${y - 1} ${x - 3},${y + 3} ${x},${y + 3} C${x + 3},${y + 3} ${x + 3},${y - 1} ${x},${y - 6}Z`, '#6ec8ff', INK, 1.2);
  },
  tablecloth(c) {
    poly(c, [-20, -14, 20, -14, 22, 14, -22, 14], '#ffffff', INK, 2);
    for (let x = -18; x < 20; x += 8) poly(c, [x, -13, x + 4, -13, x + 4, 13, x, 13], 'rgba(226,80,63,.7)', null);
    for (let y = -10; y < 14; y += 8) poly(c, [-21, y, 21, y, 21, y + 4, -21, y + 4], 'rgba(226,80,63,.45)', null);
  },
  newspaper(c) {
    poly(c, [-20, -16, 18, -18, 20, 16, -18, 18], '#f2efe6', INK, 2);
    poly(c, [-14, -12, 12, -13, 12, -5, -14, -4], '#2a2440', null);
    for (const y of [2, 8, 13]) line(c, [-14, y, 13, y - 1], '#b8b0a0', 1.8);
    oval(c, 8, 6, 5, 4, '#ff7ab8', INK, 1.2);
  },
  wand(c) {
    at(c, 0, 0, () => {
      limb(c, [-20, 0, 20, 0], 4.5, '#2a2440');
      for (const x of [-20, 20]) oval(c, x, 0, 4, 4.2, '#ffffff', INK, 1.4);
      for (const [x, y] of [[-6, -4], [4, 3], [10, -3]]) line(c, [x, y, x + 5, y - 3], '#f2a03c', 1.4);
    }, 1, 1, -0.5);
  },
  bathKey(c) {
    oval(c, -10, 0, 8, 8, '#e8c060', INK, 2);
    oval(c, -10, 0, 3, 3, '#fff6dc', INK, 1.4);
    limb(c, [-2, 0, 18, 0], 4, '#e8c060');
    for (const x of [12, 17]) limb(c, [x, 0, x, 6], 3, '#e8c060');
  },
  almaBook(c) {
    at(c, 0, 0, () => drawReadingBook(c, true), 1.5);
  },
  windupChick(c) {
    drawWindupChick(c, 0);
  },
  momFlashlight(c) {
    ITEMS.flashlight(c);
  },
  earplugs(c) {
    for (const [x, r] of [[-8, -0.3], [8, 0.3]]) {
      at(c, x, 0, () => {
        path(c, 'M-5,10 C-7,0 -6,-10 0,-12 C6,-10 7,0 5,10 C2,12 -2,12 -5,10Z', '#ffb84a', INK, 1.8);
        line(c, [-4, 2, 4, 2], 'rgba(160,90,20,.5)', 1.4);
      }, 1, 1, r);
    }
  },
});

Object.assign(ITEM_INFO, {
  magicHat: {
    name: 'magic top hat',
    on: {
      look: k => say(k, S.hatLoaded ? 'My top hat. With Fluffy hiding inside. Showtime.' : 'My magic top hat. Empty. For now.'),
      use: { all: 'A magic hat needs an audience. And something to pull out of it.' },
      useWith: { fluffy: loadHat },
    },
  },
  fluffy: {
    name: 'Fluffy the lint ball',
    on: {
      look: { all: 'Fluffy. Made of lint. Shaped like a hamster. My new pet.' },
      talk: { all: 'Hello, Fluffy. ...He does not talk. He is lint.' },
      useWith: { magicHat: loadHat },
    },
  },
  wetTablecloth: {
    name: 'wet tablecloth',
    on: { look: { all: "Mom's tablecloth. Soaking wet. It drips on my socks." } },
  },
  tablecloth: {
    name: 'tablecloth',
    on: { look: { all: 'Warm, dry and folded. Well, rolled.' } },
  },
  newspaper: {
    name: 'newspaper',
    on: {
      look: { all: "Dad's newspaper. Flat. Very flat. It could slide under anything." },
      open: { all: 'News, news, sports, a crossword Dad gave up on.' },
    },
  },
  wand: {
    name: 'magic wand',
    on: {
      look: { all: 'My magic wand. Covered in cat hair. Still magic.' },
      use: { all: 'Abracadabra! ...I have to point it at something.' },
    },
  },
  bathKey: {
    name: 'bathroom key',
    on: { look: { all: 'The bathroom key. Fresh from the other side.' } },
  },
  windupChick: {
    name: "Negev's wind-up chick",
    on: {
      look: { all: "Negev's wind-up chick. He hid it in Mom's bed. Or it hid there by itself." },
      use: async k => {
        Sound.play('crank');
        await say(k, 'Wind, wind, wind... hop hop hop. It fell over. Negev LOVES this thing.');
      },
    },
  },
  momFlashlight: {
    name: "Mom's flashlight",
    on: {
      look: { all: "Mom's flashlight. For when the power goes out." },
      use: async k => {
        Sound.play('click');
        await say(k, 'Click. Click. Nothing. No batteries.');
      },
      open: { all: 'Empty inside. Somebody borrowed the batteries. I bet it was the remote.' },
    },
  },
  earplugs: {
    name: "Dad's earplugs",
    on: {
      look: { all: "Dad's earplugs. For when Negev sings." },
      use: { all: 'I put them in. ...WHAT? I cannot hear anything! ...Taking them out.' },
    },
  },
});

async function loadHat(k) {
  lose(k, 'fluffy');
  S.hatLoaded = true;
  renderInventory();
  await say(k, 'In you go, Fluffy. Stay hidden until I say the magic word.');
}

async function openKit(k) {
  if (S.doors.kit > 0) return say(k, S.hat === 'kit' ? 'Top hat, cape, rubber chicken. No wand.' : 'A cape and a rubber chicken. The chicken is for emergencies.');
  await swing('kit', 1, 'click');
  if (S.wandMissing) return say(k, 'Cape. Chicken. Still no wand.');
  S.wandMissing = true;
  await say(k, 'My magic kit! Top hat. Cape. Rubber chicken...');
  return say(k, 'Where is my WAND? Somebody stole my wand. This is a crime.');
}

async function closeKit(k) {
  if (S.doors.kit === 0) return say(k, 'It is closed. The magic stays fresh.');
  return swing('kit', 0, 'click');
}

async function takeHat(k) {
  S.hat = 'taken';
  gain(k, 'magicHat');
  return say(k, 'A magician never goes anywhere without his hat.');
}

async function toggleKidsLight(k) {
  Sound.play('click');
  S.dark = true;
  await wait(700);
  await say(k, 'Too dark. A seeker has to SEE.');
  Sound.play('click');
  S.dark = false;
}

async function spinKidsFan(k) {
  active().pose = 'up';
  Sound.play('click');
  Sound.play('fan');
  await tween(1000, q => {
    S.fanSpeed = q * 24;
  });
  active().pose = null;
  await say(k, 'WHOOSH! If Alma was hiding up there, she would be dizzy now.');
  await tween(900, q => {
    S.fanSpeed = 24 * (1 - q);
  });
}

async function toggleToybox(k, open) {
  if (S.toybox === open) return say(k, open ? 'It is already open.' : 'It is already closed.');
  Sound.play('click');
  S.toybox = open;
  if (open && S.walkie === 'toybox') return say(k, 'Toys. A duck. A dinosaur with no tail. And our walkie-talkie!');
  if (open) return say(k, 'Toys. A duck. A dinosaur with no tail. No Alma.');
  return undefined;
}

async function crankGumball(k) {
  Sound.play('crank');
  await wait(400);
  return say(k, 'Clunk. Nothing. Negev ate the last ones. I do not know how. They were inside the glass.');
}

async function chuteRefuse(k) {
  await say(k, 'My secret slide! Straight down to the kitchen.');
  return say(k, 'But Mom is down there making dinner. Last time I landed in the salad. She said NEVER again.');
}

async function passageRefuse(k) {
  await say(k, 'The secret passage! The best hiding place in the house.');
  return say(k, 'Mom made a rule: no secret passages in hide and seek. Too good. Nobody would ever be found.');
}

async function curtainSpot(k) {
  if (S.spottedCurtain) return undefined;
  S.spottedCurtain = true;
  await say(k, 'AHA! Alma! I can see your feet under the curtain!');
  return say(k, 'Come out, come out!');
}

async function openCurtains(k) {
  if (S.curtainOpen) return say(k, 'Just Dad\'s boots. Standing there. Like boots.');
  S.spottedCurtain = true;
  await say(k, 'FOUND YOU!');
  Sound.play('slide');
  S.curtainOpen = true;
  await wait(300);
  await say(k, '...Dad\'s boots. Nobody inside them. They just stand there.');
  if (S.spottedBed || S.duvetPulled) return undefined;
  await wait(400);
  S.spottedBed = true;
  await say(k, 'Wait. The bed MOVED.');
  return say(k, 'Alma! I see you under the covers!');
}

async function closeCurtains(k) {
  if (!S.curtainOpen) return say(k, 'They are closed. With boots behind them.');
  Sound.play('slide');
  S.curtainOpen = false;
  return undefined;
}

async function pullDuvet(k) {
  if (S.duvetPulled) return say(k, 'Two pillows and Dad\'s pajamas. Still not Alma.');
  await say(k, 'FOUND YOU!');
  Sound.play('slide');
  S.duvetPulled = true;
  S.spottedBed = true;
  await wait(300);
  await say(k, '...Pillows. Dad\'s pajamas. And Negev\'s wind-up chick, hopping around.');
  return say(k, 'That is what was moving. Sneaky chick.');
}

async function takeChick(k) {
  S.chick = 'taken';
  gain(k, 'windupChick');
  return say(k, 'Negev\'s chick. I will keep it safe. Negev might need it later.');
}

async function openDrawer(k, who) {
  const id = `${who}Drawer`;
  if (S.doors[id] > 0) return say(k, 'It is open.');
  await swing(id, 1, 'slide');
  const left = who === 'mom' ? S.flashlight === 'drawer' : S.earplugs === 'drawer';
  if (!left) return say(k, who === 'mom' ? 'Hand cream and a book about sleep.' : 'Socks. In a drawer. Dad is very organised.');
  return say(k, who === 'mom' ? 'Hand cream, a book about sleep... and a flashlight!' : 'Dad\'s drawer. Earplugs!');
}

async function closeDrawer(k, who) {
  const id = `${who}Drawer`;
  if (S.doors[id] === 0) return say(k, 'It is closed.');
  return swing(id, 0, 'slide');
}

async function takeFlashlight(k) {
  S.flashlight = 'taken';
  gain(k, 'momFlashlight');
  Sound.play('click');
  return say(k, 'Click. Click. Dead. No batteries. I will take it anyway.');
}

async function takeEarplugs(k) {
  S.earplugs = 'taken';
  gain(k, 'earplugs');
  return say(k, 'Dad\'s earplugs. For when Negev sings. Which is always.');
}

async function toggleLamp(k, who) {
  Sound.play('click');
  S.lamps[who] = !S.lamps[who];
  if (!S.lamps.mom && !S.lamps.dad) return say(k, 'Both lamps off. Now it is a cave. A cave with no Alma.');
  return undefined;
}

async function openWardrobe(k) {
  if (S.doors.wardrobe > 0) return say(k, 'Mom\'s dresses. Dad\'s shirts. Dad\'s OTHER shirts. No Alma.');
  await swing('wardrobe', 1, 'squeak');
  return say(k, 'Mom\'s dresses. Dad\'s shirts. Dad\'s OTHER shirts. No Alma.');
}

async function knockBath(k) {
  Sound.play('kick');
  await say(k, 'Knock knock!');
  await say('alma', 'OCCUPIED!');
  await say(k, 'Alma! You can\'t hide in the bathroom! That is cheating!');
  await say('alma', 'Who says I am hiding? I am reading. In the bath. With no water.');
  await say(k, 'Open the door!');
  await say('alma', 'Make me. I locked it. The key is on MY side.');
  S.knocked = true;
}

async function openBathDoor(k) {
  if (has(k, 'bathKey')) return useBathKey(k);
  await say(k, 'Locked! From the inside! Alma, that is CHEATING!');
  return say('alma', 'It is called STRATEGY.');
}

async function slidePaper(k) {
  if (S.paper) return say(k, 'It is already under the door.');
  lose(k, 'newspaper');
  S.paper = true;
  Sound.play('slide');
  await say(k, 'Slide it under the door... nice and slow...');
  return say(k, 'She did not notice. She is reading.');
}

async function pokeKeyhole(k) {
  if (!S.paper) return say(k, 'If I push the key out now, it falls on the floor in there. I need something on the floor first. Something flat.');
  if (S.key !== 'lock') return say(k, 'The key is already out.');
  await say(k, 'Ladies and gentlemen... ABRACADABRA!');
  await sparkle('bedroom3', 974, 228);
  S.key = 'falling';
  await tween(350, q => {
    G.keyFall = q;
  });
  G.keyFall = null;
  Sound.play('clink');
  S.key = 'paper';
  await wait(300);
  await say('alma', '...Did you just do MAGIC on my door?');
  return say(k, 'Maybe.');
}

async function pullPaper(k) {
  if (S.key === 'lock') return say(k, 'If I pull it back now, I get a newspaper. I already had a newspaper.');
  Sound.play('slide');
  S.paper = false;
  S.key = 'taken';
  gain(k, 'bathKey');
  return say(k, 'The key! It rode out on the newspaper! The newspaper did not make it. RIP, newspaper.');
}

async function useBathKey(k) {
  lose(k, 'bathKey');
  Sound.play('clink');
  await wait(300);
  await say(k, 'Click.');
  await enterRoom(active(), 'bath3', 160, 374, 1);
  const a = active();
  await walkTo(a, 640, 372);
  a.face = 1;
  await say(k, 'I know you are in there.');
  await say('alma', '...No you do not.');
  Sound.play('slide');
  S.almaFound = true;
  delete actors.alma.behind;
  Object.assign(actors.alma, { room: 'bath3', x: 800, y: 372, face: -1, hold: 'almaBook' });
  await wait(300);
  await say(k, 'FOUND YOU!');
  await say('alma', 'Noooo! I was at the good part!');
  actors.alma.hold = null;
  await say('alma', 'How did you even open the door?');
  await say(k, 'Magic.');
  await say('alma', 'Fine. I am on your team now. Let us find Omer.');
  await say('alma', 'Omer always hides somewhere he can eat.');
  await say(k, 'He still owes me five shekels.');
  S.team = ['yanai', 'alma'];
  renderInventory();
  updateUi();
}

async function takeNewspaper(k) {
  if (S.newspaper !== 'table') return say(k, 'Mom\'s tablecloth. With a play-dough potato horse on it.');
  await say('mom', 'Not that! It is protecting my table from Negev\'s play-dough.');
  await say(k, 'But I need it. For... science.');
  await say('mom', 'Bring me my tablecloth, and it is yours. It is in the washing machine. Laundry room, past the pantry.');
  S.askedPaper = true;
}

async function swapTablecloth(k) {
  lose(k, 'tablecloth');
  const mom = actors.mom;
  const a = active();
  await say('mom', 'My tablecloth! Warm from the dryer. Let me put it on.');
  await walkTo(mom, 1150, 366);
  mom.face = 1;
  Sound.play('slide');
  S.newspaper = 'given';
  await tween(800, q => {
    G.spread = Math.max(0.05, q);
    G.flying = { id: 'newspaper', x: lerp(1200, a.x, q), y: lerp(262, a.y - 100, q) - Math.sin(q * Math.PI) * 70, r: q * 6, s: 0.8 };
  });
  G.flying = null;
  G.spread = null;
  gain(k, 'newspaper');
  await say('mom', 'There. And the newspaper is all yours. What is the science for?');
  await say(k, 'Magic science.');
  await walkTo(mom, 900, 364);
  mom.face = 1;
}

async function momTalk3(k) {
  if (S.momWatching) return say('mom', 'Shh! I am watching the show!');
  if (S.wandMissing && !S.knowsCat) {
    S.knowsCat = true;
    await say(k, 'Mom, have you seen my magic wand?');
    await say('mom', 'Negev was trying to make the cat disappear with it this morning.');
    return say('mom', 'It did not work. The cat walked off with the wand. She sleeps on the dryer, you know.');
  }
  if (S.askedPaper && S.newspaper === 'table') return say('mom', 'Tablecloth first. Washing machine. Laundry room, past the pantry.');
  if (!S.almaFound) {
    await say(k, 'Mom, where is Alma?');
    return say('mom', 'No spoilers! But when Alma reads, she likes a door that locks.');
  }
  if (!S.omerFound) {
    if (S.momNoPopcorn && S.popcorn === 'bag') return say('mom', 'No popcorn before dinner. That is final. Unless... no. Final.');
    await say(k, 'Mom, where is Omer?');
    return say('mom', 'No spoilers! But he was VERY hungry after school.');
  }
  return say('mom', 'One more to find. I am not saying a word.');
}

async function openFridge(k) {
  await swing('fridge', 1);
  await say(k, 'Nobody in the fridge. Just yoghurt. And a lemon nobody remembers buying.');
  await say('mom', 'Close the fridge, please! You are letting the cold out.');
  return swing('fridge', 0);
}

async function openPantry(k) {
  if (S.doors.pantry > 0) return say(k, 'Rice. Pasta. The popcorn is on the top shelf. Way up there.');
  await swing('pantry', 1);
  return say(k, 'Rice. Pasta. No Alma. The popcorn is on the top shelf. Too high for me.');
}

async function closePantry(k) {
  if (S.doors.pantry === 0) return say(k, 'It is closed.');
  return swing('pantry', 0);
}

async function runSink(k) {
  Sound.play('slosh');
  await tween(900, q => {
    G.sinkWater = q;
  });
  G.sinkWater = null;
  return say('mom', 'Not now, sweetie. That water is for the soup.');
}

async function openWasher(k) {
  if (S.doors.washer > 0) return say(k, S.tablecloth === 'washer' ? 'Mom\'s tablecloth is in there. Soaking wet.' : 'Empty. One lonely sock lives here.');
  await swing('washer', 1, 'squeak');
  if (S.tablecloth === 'washer') return say(k, 'Mom\'s tablecloth! Soaking wet.');
  return say(k, 'Empty. One lonely sock lives here.');
}

async function takeWetCloth(k) {
  S.tablecloth = 'taken';
  gain(k, 'wetTablecloth');
  Sound.play('slosh');
  return say(k, 'Got it. Mom will not want it like this. It is more of a table-puddle.');
}

async function openDryer(k) {
  if (S.doors.dryer > 0) return say(k, 'It is already open.');
  await swing('dryer', 1, 'squeak');
  if (S.dryer === 'dry') return say(k, 'Warm and dry! It smells like a hug.');
  if (S.dryer === 'wet') return say(k, 'Still wet. It has to go round and round first.');
  return say(k, 'Empty. And warm. The cat\'s favourite place.');
}

async function loadDryer(k) {
  if (S.dryer !== 'empty') return say(k, 'There is already something in there.');
  if (S.doors.dryer === 0) await swing('dryer', 1, 'squeak');
  lose(k, 'wetTablecloth');
  S.dryer = 'wet';
  Sound.play('slosh');
  return say(k, 'In you go, tablecloth.');
}

async function takeDryCloth(k) {
  if (S.dryer === 'wet') return say(k, 'Still wet. It needs a spin first.');
  S.dryer = 'empty';
  gain(k, 'tablecloth');
  return say(k, 'Warm and dry! It smells like a hug.');
}

async function pressDryerButton(k) {
  G.buttonPress = true;
  Sound.play('click');
  await wait(200);
  G.buttonPress = false;
  if (S.doors.dryer > 0) {
    await say(k, 'It will not start with the door open. Door first.');
    await swing('dryer', 0, 'squeak');
  }
  if (S.filter === 'full') {
    Sound.play('nope');
    return say(k, 'BEEEP. It will not start. The red light says: FILTER. ...What filter?');
  }
  Sound.play('whirr');
  G.shake = 0.8;
  await tween(1600, q => {
    G.dryerRun = q;
  });
  G.shake = 0;
  G.dryerRun = null;
  if (S.cat === 'dryer') {
    Sound.play('squeak');
    let landed = false;
    await tween(1500, q => {
      G.catJump = q;
      if (q >= 0.82 && !landed) {
        landed = true;
        Sound.play('thud');
      }
    });
    G.catJump = null;
    S.cat = 'floor';
    await say(k, 'The rumble woke the cat! She jumped down. Still hugging my wand.');
  }
  if (S.dryer === 'wet') {
    S.dryer = 'dry';
    Sound.play('chime');
    return say(k, 'BEEP! Done.');
  }
  return say(k, 'It spins. With nothing inside. Very relaxing to watch.');
}

async function pullFilter(k) {
  if (S.filter !== 'full') return say(k, 'Clean now. Fluffy was in there.');
  await tween(500, q => {
    G.filterPull = q;
  });
  S.filter = 'clean';
  Sound.play('pop');
  gain(k, 'fluffy');
  await tween(300, q => {
    G.filterPull = 1 - q;
  });
  G.filterPull = null;
  await say(k, 'A hamster! ...No. It is lint. Shaped like a hamster.');
  return say(k, 'I will call him Fluffy. The light went green.');
}

async function hiss(k, line) {
  Sound.play('squeak');
  await tween(700, q => {
    G.hiss = Math.sin(q * Math.PI);
  });
  G.hiss = null;
  return say(k, line);
}

async function grabWand(k) {
  if (S.cat === 'dryer') return hiss(k, 'I jumped for it... HSSSS! She hisses even when she is asleep. And it is too high.');
  if (S.cat === 'floor') return hiss(k, 'HSSSS! She hugged it tighter. Mine, says the cat.');
  return undefined;
}

async function catTrick(k) {
  if (S.cat === 'dryer') return say(k, 'She is up too high to see my show. And asleep.');
  if (S.cat === 'playing') return say(k, 'She is busy with Fluffy. Best show of her life.');
  if (!S.hatLoaded) return say(k, 'An empty hat. She is not impressed. She has seen hats.');
  S.hatLoaded = false;
  renderInventory();
  await say(k, 'Ladies and gentlemen! And cat! I will now pull a hamster out of this hat!');
  await say(k, 'ABRACADABRA!');
  const a = active();
  G.fluffyFrom = a.x;
  await sparkle('laundry3', a.x + 30, 250);
  S.cat = 'playing';
  Sound.play('pop');
  await tween(700, q => {
    G.fluffyFly = q;
  });
  G.fluffyFly = null;
  S.wand = 'floor';
  await tween(600, q => {
    G.wandRoll = q;
  });
  G.wandRoll = null;
  await say(k, 'She thinks Fluffy is a mouse! She let go of my wand!');
}

async function takeWand(k) {
  S.wand = 'taken';
  gain(k, 'wand');
  return say(k, 'My wand. Covered in cat hair. Still magic.');
}

const kids3Spot = (id, name, rect, walk, def, on, extra) => spot(id, 'kids3', name, rect, walk, def, on, extra);
const landing3Spot = (id, name, rect, walk, def, on, extra) => spot(id, 'landing3', name, rect, walk, def, on, extra);
const bedroomSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'bedroom3', name, rect, walk, def, on, extra);
const bath3Spot = (id, name, rect, walk, def, on, extra) => spot(id, 'bath3', name, rect, walk, def, on, extra);
const hall3Spot = (id, name, rect, walk, def, on, extra) => spot(id, 'hall3', name, rect, walk, def, on, extra);
const laundrySpot = (id, name, rect, walk, def, on, extra) => spot(id, 'laundry3', name, rect, walk, def, on, extra);
const kitchen3Spot = (id, name, [x, y, w, h], [wx, wy, face], def, on, extra) => spot(id, 'kitchen3', name, [x + KITCHEN_SHIFT, y, w, h], [wx + KITCHEN_SHIFT, wy, face], def, on, extra);

const goKids3 = () => enterRoom(active(), 'kids3', 92, 374, 1);
const goLanding3FromKids = () => enterRoom(active(), 'landing3', 80, 364, 1);
const goLanding3FromBedroom = () => enterRoom(active(), 'landing3', 236, 364, 1);
const goLanding3FromStairs = () => enterRoom(active(), 'landing3', 860, 366, -1);
const goBath3 = () => enterRoom(active(), 'bath3', 160, 374, 1);
const goBedroom3FromBath = () => enterRoom(active(), 'bedroom3', 1000, 372, -1);
const goHall3FromStairs = () => enterRoom(active(), 'hall3', 560, 368, -1);
const goHall3FromKitchen = () => enterRoom(active(), 'hall3', 110, 376, 1);
const goKitchen3FromHall = () => enterRoom(active(), 'kitchen3', 1520, 372, -1);
const goKitchen3FromLaundry = () => enterRoom(active(), 'kitchen3', 92, 374, 1);
const goLaundry3 = () => enterRoom(active(), 'laundry3', 92, 374, 1);

async function goBedroom3(k) {
  await enterRoom(active(), 'bedroom3', 92, 374, 1);
  if (!S.spottedCurtain && !S.curtainOpen) await curtainSpot(k);
}

SPOTS.push(
  kids3Spot('toLanding3', 'door to the landing', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: goLanding3FromKids, open: goLanding3FromKids, use: goLanding3FromKids,
    look: { all: 'The landing. Mom and Dad\'s room, the stairs, everything.' },
  }),
  kids3Spot('switch3', 'light switch', [148, 134, 42, 66], [196, 364, -1], 'use', {
    look: { all: 'The light switch.' },
    use: toggleKidsLight, push: toggleKidsLight, pull: toggleKidsLight, close: toggleKidsLight,
  }),
  kids3Spot('bunk3', 'bunk bed', [196, 34, 238, 290], [312, 366], 'look', {
    look: { all: 'Alma sleeps on top. Her book is gone. She took it with her, so she is planning to hide for a LONG time.' },
    open: { all: 'Under Omer\'s blanket: one sock, two crumbs. No Omer.' },
    pull: { all: 'Under Omer\'s blanket: one sock, two crumbs. No Omer.' },
  }),
  kids3Spot('kidsCurtains3', 'curtains', [440, 42, 166, 210], [520, 362], 'look', {
    look: { all: 'Our curtains. Too thin to hide behind. You can see right through. I know. I tried.' },
    open: { all: 'Nobody. Just the window.' },
  }),
  kids3Spot('fan3', 'ceiling fan', [596, 20, 170, 40], [664, 366], 'look', {
    look: { all: 'The ceiling fan. Nobody hides on a ceiling fan. Except Omer\'s shoes, that one time.' },
  }),
  kids3Spot('fanCord3', 'fan string', [652, 52, 28, 108], [668, 370], 'pull', {
    look: { all: 'The fan string.' },
    pull: spinKidsFan, use: spinKidsFan,
  }),
  kids3Spot('poster3', 'dinosaur poster', [700, 66, 124, 106], [760, 366], 'look', {
    look: { all: 'RAWR. A T. rex would be a great seeker. Big eyes. Big nose. Small arms, though.' },
  }),
  kids3Spot('yanaiBed3', "Yanai's bed", [612, 236, 276, 50], [760, 372], 'look', {
    look: { all: 'My bed. My magic kit lives under it. Every great magician keeps his kit under the bed.' },
    open: { all: 'Under the blanket: Mr. Dino. No Alma.' },
  }),
  kids3Spot('magicKit3', 'magic kit', [672, 296, 80, 44], [712, 380], 'open', {
    look: k => say(k, S.doors.kit > 0 ? 'My magic kit. Open.' : 'My magic kit! It has stars on it. Real ones. Well, sticker ones.'),
    open: openKit, close: closeKit, use: openKit,
    pickup: { all: 'It is too full of magic to carry around. I just take what I need.' },
  }),
  kids3Spot('hatInKit3', 'top hat', [690, 286, 40, 26], [712, 380], 'pickup', {
    look: { all: 'My top hat. The most magic thing I own.' },
    pickup: takeHat,
  }, { when: () => S.doors.kit > 0.5 && S.hat === 'kit' }),
  kids3Spot('chicken3', 'rubber chicken', [726, 294, 22, 22], [712, 380], 'pickup', {
    look: { all: 'My rubber chicken. For emergencies.' },
    pickup: async k => {
      Sound.play('squeak');
      return say(k, 'SQUEAK. ...I put it back. It is not an emergency. Yet.');
    },
  }, { when: () => S.doors.kit > 0.5 }),
  kids3Spot('desk3', 'desk', [890, 226, 126, 104], [950, 372], 'look', {
    look: { all: 'Omer\'s desk. Football cards. And crumbs shaped like football cards.' },
    open: { all: 'Crumbs. More crumbs. A football card with a crumb on it.' },
  }),
  kids3Spot('gumball3', 'gumball machine', [918, 120, 72, 116], [952, 370], 'look', {
    look: { all: 'The gumball machine. Almost empty. Like my piggy bank.' },
    use: crankGumball, push: crankGumball, pull: crankGumball,
  }),
  kids3Spot('toybox3', 'toy box', [1016, 260, 102, 80], [1066, 376], 'open', {
    look: { all: 'The toy box. Too small for Alma. ...Is it?' },
    open: k => toggleToybox(k, true), close: k => toggleToybox(k, false),
  }),
  kids3Spot('chute3', 'laundry chute', [1122, 130, 70, 120], [1156, 366], 'use', {
    look: { all: 'The laundry chute. My secret slide, all the way down to the kitchen.' },
    use: chuteRefuse, open: chuteRefuse, walk: chuteRefuse,
    useWith: { any: { all: 'If I throw it down, it lands on Mom. Then I am in trouble.' } },
  }),
  kids3Spot('wardrobe3', 'wardrobe', [1198, 40, 102, 286], [1180, 368, 1], 'open', {
    look: { all: 'Our wardrobe. Big enough for a person. A small person.' },
    open: { all: 'Shirts. Pants. A sock that walked in here by itself. No Alma.' },
  }),

  landing3Spot('toKids3', 'our room', [14, 66, 124, 258], [80, 364, -1], 'open', {
    walk: goKids3, open: goKids3, use: goKids3,
    look: { all: 'Our room. I counted in there. Everybody ran out.' },
  }),
  landing3Spot('toBedroom3', "Mom and Dad's room", [174, 66, 124, 258], [236, 364, -1], 'open', {
    walk: goBedroom3, open: goBedroom3, use: goBedroom3,
    look: { all: 'Mom and Dad\'s room. A big room with a lot of hiding places.' },
  }),
  landing3Spot('bookcase3', 'bookcase', [348, 60, 204, 262], [450, 368], 'look', {
    look: { all: 'Alma\'s favourite bookcase. It has a secret. We found it this morning.' },
    pull: passageRefuse, open: passageRefuse, push: passageRefuse,
  }),
  landing3Spot('redBook3', 'red book', [460, 60, 44, 62], [470, 368], 'pull', {
    look: { all: 'The red book. Pull it and the bookcase opens. I know things.' },
    pull: passageRefuse, pickup: passageRefuse,
  }),
  landing3Spot('landingWindow3', 'window', [600, 58, 142, 140], [672, 364], 'look', {
    look: { all: 'The street. No Alma. No Omer. Nobody hides outside. Mom said.' },
  }),
  landing3Spot('photos3', 'family photos', [756, 62, 120, 108], [810, 364], 'look', {
    look: { all: 'Us at the beach. Alma is reading. At the BEACH.' },
  }),
  landing3Spot('stairsDown3', 'stairs down', [890, 222, 310, 198], [866, 366, 1], 'walk', {
    walk: goHall3FromStairs, use: goHall3FromStairs,
    look: { all: 'The stairs down. The hall and the kitchen.' },
  }),

  bedroomSpot('toLanding3b', 'landing', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: goLanding3FromBedroom, open: goLanding3FromBedroom, use: goLanding3FromBedroom,
    look: { all: 'Back to the landing.' },
  }),
  bedroomSpot('curtains3', 'curtains', [160, 40, 212, 296], [266, 366], 'open', {
    look: k => say(k, S.curtainOpen ? 'Dad\'s boots. Empty. I checked twice.' : 'There are FEET under the curtain!'),
    open: openCurtains, pull: openCurtains, close: closeCurtains,
  }),
  bedroomSpot('boots3', "Dad's boots", [232, 280, 90, 52], [266, 366], 'look', {
    look: { all: 'Dad\'s boots. Each one is as big as me.' },
    pickup: { all: 'I put one on. I could not walk. I could only clomp.' },
  }, { when: () => S.curtainOpen }),
  bedroomSpot('momLamp3', 'lamp', [362, 196, 44, 46], [384, 372], 'use', {
    look: { all: 'Mom\'s lamp.' },
    use: k => toggleLamp(k, 'mom'), push: k => toggleLamp(k, 'mom'), pull: k => toggleLamp(k, 'mom'),
  }),
  bedroomSpot('momDrawer3', "Mom's drawer", [360, 266, 48, 30], [384, 378], 'open', {
    look: { all: 'Mom\'s nightstand drawer.' },
    open: k => openDrawer(k, 'mom'), close: k => closeDrawer(k, 'mom'), pull: k => openDrawer(k, 'mom'),
  }),
  bedroomSpot('flashlight3', "Mom's flashlight", [366, 270, 36, 22], [384, 378], 'pickup', {
    look: { all: 'A flashlight!' },
    pickup: takeFlashlight,
  }, { when: () => S.doors.momDrawer > 0.5 && S.flashlight === 'drawer' }),
  bedroomSpot('bed3', () => (S.duvetPulled ? 'bed' : 'lump under the covers'), [400, 230, 320, 104], [560, 370], 'pull', {
    look: k => say(k, S.duvetPulled ? 'The bed. Pillows and pajamas. No sister.' : 'A big lump under the covers. It MOVES.'),
    pull: pullDuvet, open: pullDuvet, pickup: pullDuvet,
  }),
  bedroomSpot('chick3', "Negev's wind-up chick", () => [480 + Math.sin(G.t * 1.5) * 20, 270, 40, 34], [520, 370], 'pickup', {
    look: { all: 'Negev\'s wind-up chick. Still hopping.' },
    pickup: takeChick,
  }, { when: () => S.duvetPulled && S.chick === 'bed' }),
  bedroomSpot('dadLamp3', 'lamp', [714, 196, 44, 46], [736, 372], 'use', {
    look: { all: 'Dad\'s lamp.' },
    use: k => toggleLamp(k, 'dad'), push: k => toggleLamp(k, 'dad'), pull: k => toggleLamp(k, 'dad'),
  }),
  bedroomSpot('dadDrawer3', "Dad's drawer", [712, 266, 48, 30], [736, 378], 'open', {
    look: { all: 'Dad\'s nightstand drawer.' },
    open: k => openDrawer(k, 'dad'), close: k => closeDrawer(k, 'dad'), pull: k => openDrawer(k, 'dad'),
  }),
  bedroomSpot('earplugs3', "Dad's earplugs", [718, 270, 36, 22], [736, 378], 'pickup', {
    look: { all: 'Earplugs.' },
    pickup: takeEarplugs,
  }, { when: () => S.doors.dadDrawer > 0.5 && S.earplugs === 'drawer' }),
  bedroomSpot('wardrobe3b', 'wardrobe', [770, 42, 130, 284], [836, 368], 'open', {
    look: { all: 'Mom and Dad\'s wardrobe. The classic hiding place.' },
    open: openWardrobe, close: k => swing('wardrobe', 0, 'squeak'),
  }),
  bedroomSpot('slippers3', "Alma's slippers", [972, 324, 100, 30], [1000, 372, 1], 'look', {
    look: { all: 'Alma\'s fluffy slippers! She always takes them off before the bathroom. She is IN there.' },
    pickup: { all: 'If I take her slippers, she will hunt me down. Slowly.' },
  }),
  bedroomSpot('paperUnder3', 'newspaper under the door', [962, 324, 110, 24], [1000, 372, 1], 'pull', {
    look: k => say(k, S.key === 'paper' ? 'The key is on the newspaper! On the other side!' : 'The newspaper. Waiting under the door.'),
    pull: pullPaper, pickup: pullPaper,
  }, { when: () => S.paper }),
  bedroomSpot('keyhole3', 'keyhole', [964, 216, 22, 30], [1000, 372, 1], 'look', {
    look: k => say(k, S.key === 'lock' ? 'I peek in... Dark. There is a key in it. On the other side.' : 'I peek in... A shower curtain. And purple socks under it.'),
    useWith: { wand: pokeKeyhole, newspaper: slidePaper },
  }),
  bedroomSpot('bathDoor3', 'bathroom door', [944, 66, 142, 258], [1000, 372, 1], 'open', {
    look: k => say(k, S.knocked ? 'Alma is in there. Humming. Reading. Winning.' : 'The bathroom door. Closed. Somebody is humming in there.'),
    open: openBathDoor, talk: knockBath, push: openBathDoor, pull: openBathDoor,
    useWith: { newspaper: slidePaper, wand: pokeKeyhole, bathKey: useBathKey },
  }, { when: () => !S.almaFound }),
  bedroomSpot('toBath3', 'bathroom', [944, 66, 142, 258], [1000, 372, 1], 'open', {
    walk: goBath3, open: goBath3, use: goBath3,
    look: { all: 'The bathroom. Unlocked now. Thanks to magic.' },
  }, { when: () => S.almaFound }),

  bath3Spot('toBedroom3b', 'bedroom', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: goBedroom3FromBath, open: goBedroom3FromBath, use: goBedroom3FromBath,
    look: { all: 'Back to Mom and Dad\'s room.' },
  }),
  bath3Spot('curtain3', 'shower curtain', [716, 20, 206, 306], [680, 372, 1], 'look', {
    look: { all: 'The curtain Alma hid behind. A classic.' },
  }),

  hall3Spot('toKitchen3', 'kitchen', [12, 62, 138, 260], [90, 368, -1], 'walk', {
    walk: goKitchen3FromHall, use: goKitchen3FromHall, open: goKitchen3FromHall,
    look: { all: 'The kitchen. Mom is cooking. Mom sees everything.' },
  }),
  hall3Spot('cupboard3', 'cupboard under the stairs', [252, 190, 86, 132], [296, 372], 'open', {
    look: { all: 'The cupboard under the stairs. The secret ladder goes up to the landing.' },
    open: passageRefuse, use: passageRefuse,
  }),
  hall3Spot('hallStairs3', 'stairs up', [224, 40, 380, 150], [560, 368, -1], 'walk', {
    walk: goLanding3FromStairs, use: goLanding3FromStairs,
    look: { all: 'The stairs up to our room and Mom and Dad\'s room.' },
  }),
  hall3Spot('coats3', 'coats', [636, 112, 160, 160], [712, 366], 'look', {
    look: { all: 'Coats. I looked behind them. Just a lot of scarves.' },
    open: { all: 'Scarf. Scarf. Scarf. Omer\'s lost glove. No Alma.' },
  }),
  hall3Spot('shoeRack3', 'shoe rack', [636, 272, 166, 52], [712, 372], 'look', {
    look: k => spotSneakers(k),
  }),
  hall3Spot('hallPhotos3', 'photos', [826, 48, 200, 128], [920, 364], 'look', {
    look: { all: 'Us at the zoo. Negev is hiding behind a goat. He has always been good at this.' },
  }),
  hall3Spot('frontDoor3', 'front door', [1076, 52, 156, 274], [1140, 368, 1], 'open', {
    look: { all: 'The front door. Mom said nobody hides outside. Rules are rules.' },
    open: { all: 'Mom said nobody hides outside. Not even me.' },
  }),

  spot('toLaundry3', 'kitchen3', 'laundry room', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: goLaundry3, open: goLaundry3, use: goLaundry3,
    look: { all: 'The laundry room. It smells like soap and secrets.' },
  }),
  kitchen3Spot('toHall3', 'hall', [1212, 62, 148, 260], [1290, 368, 1], 'walk', {
    walk: goHall3FromKitchen, use: goHall3FromKitchen, open: goHall3FromKitchen,
    look: { all: 'The hall. The stairs and the front door are there.' },
  }),
  kitchen3Spot('pantry3', 'pantry', [14, 66, 124, 258], [90, 366, -1], 'open', {
    look: { all: 'The pantry. Alma would never hide with food. Omer would. And he would eat his way out.' },
    open: openPantry, close: closePantry,
  }),
  kitchen3Spot('kitchenChute3', 'laundry chute', [190, 176, 72, 90], [227, 366], 'look', {
    look: { all: 'The bottom of the laundry chute. My slide lands right here, in the basket.' },
    use: { all: 'Up the chute? Mom is right there. She would say no. I would say please. She would say no.' },
    open: { all: 'Up the chute? Mom is right there. She would say no. I would say please. She would say no.' },
  }),
  kitchen3Spot('basket3', 'laundry basket', [180, 288, 96, 60], [227, 372], 'look', {
    look: { all: 'The chute basket. It catches the laundry. And sometimes me.' },
  }),
  kitchen3Spot('fridge3', 'fridge', [290, 40, 144, 290], [362, 366], 'open', {
    look: { all: 'The fridge. Alma does not fit. I checked anyway.' },
    open: openFridge,
  }),
  kitchen3Spot('kitchenWindow3', 'window', [542, 54, 148, 142], [616, 366], 'look', {
    look: k => say(k, S.almaFound && !S.omerFound ? 'The backyard. There is a sneaker hanging from the treehouse. Interesting.' : 'The backyard. The trampoline. The treehouse. Nobody hides outside, Mom said.'),
  }),
  kitchen3Spot('sink3', 'sink', [560, 224, 100, 30], [560, 366, 1], 'use', {
    look: { all: 'The sink. Full of carrot peels.' },
    use: runSink,
  }),
  kitchen3Spot('kettle3', 'kettle', [700, 186, 52, 52], [722, 366], 'look', {
    look: { all: 'The kettle. It whistles when it is happy.' },
    use: async () => say('mom', 'Hot! Not for magicians under ten.'),
    pickup: async () => say('mom', 'Hot! Not for magicians under ten.'),
  }),
  kitchen3Spot('mom3', 'Mom', [0, 0, 0, 0], [440, 368, 1], 'talk', {
    look: { all: 'Mom. Cooking. She knows where everybody is. She is not telling.' },
    talk: momTalk3,
    give: {
      tablecloth: swapTablecloth,
      wetTablecloth: async () => say('mom', 'It is soaking! Dry it first, please. The dryer is next to the washing machine.'),
      magicHat: k => magicShow(k),
      popcornBag: async () => say('mom', 'Popcorn? After dinner, sweetie.'),
      popcorn: async () => say('mom', 'Popcorn?! Before dinner?! ...Give it to whoever it is for. Quickly.'),
      any: async () => say('mom', 'No thank you, sweetie. My hands are full of onion.'),
    },
    useWith: { magicHat: k => magicShow(k), any: async () => say('mom', 'No thank you, sweetie. My hands are full of onion.') },
  }, { rect: () => [actors.mom.x - 34, actors.mom.y - 290, 68, 290], walk: () => [actors.mom.x - 120, 368, 1] }),
  kitchen3Spot('clock3', 'clock', [974, 64, 72, 72], [1010, 364], 'look', {
    look: { all: 'Ten minutes to dinner. I have to find them fast.' },
  }),
  kitchen3Spot('table3', () => (S.newspaper === 'table' ? 'newspaper' : 'kitchen table'), [876, 236, 248, 54], [1000, 366], 'pickup', {
    look: k => say(k, S.newspaper === 'table' ? 'Dad\'s newspaper, under Negev\'s play-dough. He made a horse. Or a potato.' : 'Mom\'s tablecloth. With a play-dough potato horse on it.'),
    pickup: takeNewspaper, pull: takeNewspaper,
    useWith: {
      tablecloth: swapTablecloth,
      wetTablecloth: { all: 'A wet tablecloth on the table? Mom would cry. Then she would make ME cry.' },
    },
  }),
  kitchen3Spot('aprons3', 'aprons', [1056, 118, 130, 114], [1120, 366], 'look', {
    look: { all: 'Mom\'s aprons. Pink, blue and the one with the tomato stain.' },
    pickup: async k => {
      await say(k, 'I put on an apron. Now I am a chef.');
      return say('mom', 'Chefs wash their hands first. Put it back, please.');
    },
  }),

  laundrySpot('toKitchen3b', 'kitchen', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: goKitchen3FromLaundry, open: goKitchen3FromLaundry, use: goKitchen3FromLaundry,
    look: { all: 'Back to the kitchen.' },
  }),
  laundrySpot('shelf3', 'soap shelf', [180, 50, 330, 64], [340, 372], 'look', {
    look: { all: 'Soap. Soap. More soap. Mom LOVES soap.' },
    pickup: { all: 'If I take the soap, Mom makes me use it.' },
  }),
  laundrySpot('washer3', 'washing machine', [190, 200, 140, 130], [260, 372], 'open', {
    look: k => say(k, S.tablecloth === 'washer' ? 'The washing machine is done. Something red and white is inside.' : 'The washing machine. One lonely sock lives here.'),
    open: openWasher, close: k => swing('washer', 0, 'squeak'),
  }),
  laundrySpot('washerCloth3', 'wet tablecloth', [226, 236, 68, 52], [260, 372], 'pickup', {
    look: { all: 'Mom\'s tablecloth. Soaking wet.' },
    pickup: takeWetCloth,
  }, { when: () => S.doors.washer > 0.5 && S.tablecloth === 'washer' }),
  laundrySpot('filter3', 'dryer filter', [360, 176, 56, 36], [420, 372], 'pull', {
    look: k => say(k, S.filter === 'full' ? 'A red light blinks: FILTER. The filter is stuffed with something grey.' : 'A green light. READY.'),
    pull: pullFilter, open: pullFilter, pickup: pullFilter,
  }),
  laundrySpot('dryerButton3', 'dryer button', [448, 172, 30, 28], [440, 372], 'push', {
    look: { all: 'The big ON button.' },
    push: pressDryerButton, use: pressDryerButton,
  }),
  laundrySpot('dryer3', 'dryer', [350, 214, 140, 116], [420, 372], 'open', {
    look: k => say(k, { empty: 'The dryer. Empty.', wet: 'The tablecloth is in. Now the button.', dry: 'The dryer is done. The tablecloth is dry.' }[S.dryer]),
    open: openDryer, close: k => swing('dryer', 0, 'squeak'),
    pickup: { all: 'Pick up the whole dryer? I am strong, but not dryer strong.' },
    useWith: { wetTablecloth: loadDryer, tablecloth: { all: 'It is already dry. Any drier and it turns into a cracker.' } },
  }),
  laundrySpot('dryerCloth3', 'tablecloth', [386, 236, 68, 52], [420, 372], 'pickup', {
    look: k => say(k, S.dryer === 'dry' ? 'Warm and dry.' : 'Wet. Waiting for a spin.'),
    pickup: takeDryCloth,
  }, { when: () => S.doors.dryer > 0.5 && S.dryer !== 'empty' }),
  laundrySpot('basket3l', 'laundry basket', [630, 278, 114, 58], [690, 378], 'look', {
    look: { all: 'Clean laundry. Mom will fold it "later". Later never comes.' },
    pickup: { all: 'Too big. And if I tip it over, I fold it. That is the rule.' },
  }),
  laundrySpot('cat3', 'cat', () => ({ dryer: [370, 140, 80, 50], floor: [508, 300, 64, 50], playing: [520, 300, 90, 46] }[S.cat]), [600, 376, -1], 'look', {
    look: k => say(k, {
      dryer: 'The cat. Asleep on the warm dryer. Hugging my WAND.',
      floor: 'The cat is awake. And she will not let go of my wand.',
      playing: 'She is on her back, playing with Fluffy. Fluffy is having the worst day of his life.',
    }[S.cat]),
    pickup: k => say(k, S.cat === 'dryer' ? 'Too high.' : 'She does not like being picked up. She likes being admired.'),
    talk: { all: 'Kitty, kitty. Give me my wand. ...She yawned at me.' },
    give: { fluffy: { all: 'She sniffed it. It does not move. Boring, she says.' }, any: { all: 'She does not want it. She wants my wand.' } },
    useWith: { magicHat: catTrick, fluffy: { all: 'She sniffed it. It does not move. Boring, she says.' }, wand: { all: 'I do not have it. SHE has it.' } },
  }),
  laundrySpot('catWand3', 'magic wand', () => (S.cat === 'dryer' ? [428, 130, 40, 30] : [516, 312, 40, 26]), [600, 376, -1], 'pickup', {
    look: { all: 'MY wand! The cat is hugging it like a teddy.' },
    pickup: grabWand, pull: grabWand,
  }, { when: () => S.wand === 'cat' && (S.cat === 'dryer' || S.cat === 'floor') }),
  laundrySpot('wand3', 'magic wand', [446, 336, 50, 30], [500, 380, -1], 'pickup', {
    look: { all: 'My wand! Free at last!' },
    pickup: takeWand,
  }, { when: () => S.wand === 'floor' }),
  laundrySpot('laundryWindow3', 'window', [560, 60, 144, 134], [632, 372], 'look', {
    look: k => say(k, S.almaFound && !S.omerFound ? 'The treehouse ladder is pulled up. And a sneaker is hanging from it. Omer\'s sneaker!' : 'The backyard. The trampoline is bouncing a little. By itself. Hmm.'),
  }),
  laundrySpot('backDoor3', 'back door', [784, 60, 146, 266], [840, 370, 1], 'look', {
    look: { all: 'The back door to the yard. Locked. The key hangs up there. Way up there.' },
    open: { all: 'Locked. Mom said nobody hides outside anyway.' },
    useWith: { backKey: k => unlockBackDoor(k) },
  }, { when: () => !S.backDoor }),
  laundrySpot('keyHook3', 'keys', [726, 70, 44, 78], [760, 370, 1], 'look', {
    look: { all: 'The back door key. Way up high. It needs somebody tall.' },
    pickup: k => takeBackKey(k),
  }, { when: () => S.backKey === 'hook' }),
);

const sparkleProp = { y: 999, draw: drawSparkle };

Object.assign(ROOMS, {
  kids3: {
    width: 1300,
    minX: 60,
    maxX: 1180,
    back: kidsBack,
    props: [ROOMS.kids.props[0], ROOMS.kids.props[1], ROOMS.kids.props[2], ROOMS.kids.props[3], { y: 335, draw: drawMagicKit }],
    light: ROOMS.kids.light,
  },
  landing3: {
    width: 1200,
    minX: 60,
    maxX: 880,
    back: landingBack,
    props: [{ y: 1, draw: drawSecretBookcase }],
    light: ROOMS.landing.light,
  },
  bedroom3: {
    width: 1120,
    minX: 60,
    maxX: 1060,
    back: bedroomBack,
    props: [
      { y: 1, draw: drawBedroomCurtains },
      { y: 2, draw: drawWardrobeInside },
      { y: 299, draw: drawNightstands },
      { y: 300, draw: drawBedroomBed },
      { y: 330, draw: drawBathroomThreshold },
      sparkleProp,
    ],
    light() {},
  },
  bath3: {
    width: 960,
    minX: 60,
    maxX: 900,
    back: bath3Back,
    props: [{ y: 331, draw: drawBath3Curtain }],
    light() {},
  },
  hall3: {
    width: 1240,
    minX: 60,
    maxX: 1200,
    back: hallBack,
    props: [],
    light() {},
  },
  kitchen3: {
    width: 1400 + KITCHEN_SHIFT,
    minX: 60,
    maxX: 1340 + KITCHEN_SHIFT,
    back: kitchen3Back,
    props: [
      { y: 2, draw: (c, t) => at(c, KITCHEN_SHIFT, 0, () => drawKitchenFridge(c, t)) },
      { y: 3, draw: c => at(c, KITCHEN_SHIFT, 0, () => drawKitchenPantry(c)) },
      { y: 4, draw: c => at(c, KITCHEN_SHIFT, 0, () => drawKitchenSink(c)) },
      { y: 320, draw: c => at(c, KITCHEN_SHIFT, 0, () => drawKitchenTable(c)) },
      { y: 330, draw: (c, t) => at(c, KITCHEN_SHIFT, 0, () => ROOMS.kitchen.props[1].draw(c, t)) },
    ],
    light: (c, t) => at(c, KITCHEN_SHIFT, 0, () => ROOMS.kitchen.light(c, t)),
  },
  laundry3: {
    width: 960,
    minX: 60,
    maxX: 900,
    back: laundryBack,
    props: [
      { y: 2, draw: drawLaundryMachines },
      { y: 300, draw: (c, t) => drawLaundryCat(c, t) },
      { y: 336, draw: c => drawLaundryBasket(c, 690, 336) },
      { y: 340, draw: drawLaundryWand },
      sparkleProp,
    ],
    light() {},
  },
});

Object.assign(ROOM_LABELS, {
  kids3: "kids' room", landing3: 'landing', bedroom3: "Mom and Dad's room", bath3: 'bathroom', hall3: 'hall', kitchen3: 'kitchen', laundry3: 'laundry room',
});

function hintText3() {
  if (S.almaFound) return hintText3Omer();
  if (!S.knocked) return ['Somebody is humming upstairs.', "Yanai should TALK TO the bathroom door in Mom and Dad's room."];
  if (has('yanai', 'bathKey')) return ['You have the key!', 'USE the key with the bathroom door.'];
  if (S.key === 'paper') return ['The key is on the paper. Pull gently.', 'PULL the newspaper under the bathroom door.'];
  const wand = S.wand === 'taken';
  const paper = S.paper || has('yanai', 'newspaper');
  if (paper && wand) {
    if (!S.paper) return ['Something flat could go under the door first.', 'USE the newspaper with the bathroom door.'];
    return ['Abracadabra!', 'USE the magic wand with the keyhole.'];
  }
  if (!paper) {
    if (!S.askedPaper) return ['Something flat could slide under the door.', 'PICK UP the newspaper on the kitchen table.'];
    if (has('yanai', 'tablecloth')) return ['Mom wants that.', 'GIVE the tablecloth to Mom.'];
    if (S.tablecloth === 'washer') {
      if (S.doors.washer < 1) return ['Mom wants her tablecloth.', 'OPEN the washing machine in the laundry room.'];
      return ['There it is.', 'PICK UP the wet tablecloth in the washing machine.'];
    }
    if (has('yanai', 'wetTablecloth')) return ['Too wet for Mom.', 'USE the wet tablecloth with the dryer.'];
    if (S.dryer === 'dry') {
      if (S.doors.dryer < 1) return ['BEEP. It is done.', 'OPEN the dryer.'];
      return ['Warm and dry.', 'PICK UP the tablecloth in the dryer.'];
    }
    if (S.filter === 'full') return ['The dryer is complaining about something.', 'PULL the dryer filter.'];
    return ['Round and round.', 'PUSH the dryer button.'];
  }
  if (!S.wandMissing) return ['A magician needs his kit.', "OPEN the magic kit in the kids' room."];
  if (S.hat === 'kit') return ['A magician never goes anywhere without his hat.', "PICK UP the top hat in the kids' room."];
  if (!S.knowsCat) return ['Somebody saw the wand this morning.', 'TALK TO Mom in the kitchen.'];
  if (S.wand === 'floor') return ['It rolled away!', 'PICK UP the magic wand.'];
  if (S.cat === 'dryer') {
    if (S.filter === 'full') return ['The dryer is complaining about something.', 'PULL the dryer filter.'];
    return ['A rumble would wake her.', 'PUSH the dryer button.'];
  }
  if (S.hatLoaded) return ['Time for a show!', 'USE the magic hat with the cat.'];
  if (has('yanai', 'fluffy')) return ['Cats love things that pop out of hats.', 'USE Fluffy with the magic hat.'];
  return ['She likes things that move.', 'PULL the dryer filter.'];
}

async function intro3() {
  Object.assign(actors.alma, { room: 'hall3', x: 900, y: 372, face: -1 });
  Object.assign(actors.omer, { room: 'hall3', x: 990, y: 366, face: -1 });
  Object.assign(actors.yanai, { room: 'hall3', x: 1070, y: 380, face: -1 });
  Object.assign(actors.mom, { room: 'hall3', x: 760, y: 364, face: 1 });
  Object.assign(actors.negev, { room: 'hall3', x: 640, y: 380 });
  S.active = 'yanai';
  G.camTarget = 860;
  snapCam();
  G.fade = 1;
  Sound.play('door');
  await fadeTo(0);
  await say('mom', 'Hello, my loves! How was school?');
  await say('omer', 'Long.');
  await say('alma', 'Educational.');
  await say('yanai', 'I lost a tooth. Not today. But I remember it.');
  await say('negev', 'HIDE SEEK! HIDE SEEK!');
  await say('mom', 'One round before dinner. Who is it?');
  await say('alma', 'Not me. I was it last time.');
  await say('omer', 'Not me. I am too fast to be it.');
  await say('yanai', '...Why is everybody looking at me?');
  await say('mom', 'Yanai is it! Count to fifty in your room. No peeking.');
  await say('mom', 'I will be in the kitchen. And no spoilers from me!');
  await fadeTo(1);
  for (const k of ['alma', 'omer', 'negev']) actors[k].room = 'away';
  Object.assign(actors.mom, { room: 'kitchen3', x: 900, y: 364, face: 1 });
  Object.assign(actors.yanai, { room: 'kids3', x: 1150, y: 384, face: 1 });
  G.camTarget = 1000;
  snapCam();
  await fadeTo(0);
  await say('yanai', 'One... two... three... skip a few...');
  await say('yanai', 'Forty-nine... FIFTY! READY OR NOT!');
  actors.yanai.face = -1;
  G.camTarget = null;
  await say('yanai', 'Everybody is gone. I am the seeker. This is my moment.');
}
