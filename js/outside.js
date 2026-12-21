function mixColor(a, b, q) {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(lerp(v, pb[i], q)).toString(16).padStart(2, '0')).join('')}`;
}

function along(keys, p) {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
  const [p0, c0] = keys[i];
  const [p1, c1] = keys[i + 1];
  return mixColor(c0, c1, clamp((p - p0) / (p1 - p0), 0, 1));
}

const ramp = (p, from, to) => clamp((p - from) / (to - from), 0, 1);
const easeOut = q => 1 - (1 - q) ** 3;

const SKY_TOP = [[0, '#3f4fa8'], [0.12, '#4a3f96'], [0.24, '#2a2168'], [0.36, '#0a0a2a'], [0.6, '#0a0a2a'], [0.7, '#2b2f7a'], [0.8, '#5a7fd6'], [0.9, '#4f9ff0'], [1, '#49a6f5']];
const SKY_MID = [[0, '#f58a6a'], [0.12, '#e8607a'], [0.24, '#6a3a8a'], [0.36, '#141446'], [0.6, '#16164a'], [0.7, '#7a5aa8'], [0.8, '#f0a0a8'], [0.9, '#a8d4f8'], [1, '#9fd6fa']];
const SKY_LOW = [[0, '#ffd27a'], [0.12, '#ff9a5a'], [0.24, '#c0527a'], [0.36, '#2a2466'], [0.6, '#2c2a6e'], [0.7, '#f08a7a'], [0.8, '#ffd98a'], [0.9, '#e6f4ff'], [1, '#eaf7ff']];
const CLOUD_BASE = [[0, '#c9608a'], [0.2, '#5a3a7a'], [0.36, '#1c1c4c'], [0.6, '#1c1c4c'], [0.74, '#c87a9a'], [0.86, '#eef4ff'], [1, '#ffffff']];
const CLOUD_LIT = [[0, '#ffc88a'], [0.2, '#c8607a'], [0.36, '#30306c'], [0.6, '#30306c'], [0.74, '#ffd29a'], [0.86, '#ffffff'], [1, '#ffffff']];
const FAR_HILLS = [[0, '#8a5a96'], [0.24, '#4a3470'], [0.36, '#1a1c4c'], [0.6, '#1a1c4c'], [0.74, '#9a7ab0'], [1, '#9cc4d8']];
const NEAR_HILLS = [[0, '#6a3f7c'], [0.24, '#34285c'], [0.36, '#12143a'], [0.6, '#12143a'], [0.74, '#74588e'], [1, '#6fae9a']];
const TOWN = [[0, '#4a2c5c'], [0.24, '#241c48'], [0.36, '#0c0e2c'], [0.6, '#0c0e2c'], [0.74, '#54406c'], [1, '#5f8f8a']];

const OUTSIDE_STARS = (() => {
  const r = rng(404);
  return Array.from({ length: 170 }, (_, i) => ({ d: 60 + r() * 900, a: r() * TAU, size: i < 12 ? 2.4 : 0.7 + r() * 1.3, phase: r() * 6 }));
})();
const OUTSIDE_CLOUDS = [[40, 70, 1.2, 0.5], [330, 40, 0.8, 0.8], [560, 96, 1, 0.62], [800, 52, 1.3, 0.42], [1010, 120, 0.7, 0.9], [200, 150, 0.6, 1.1]];
const TOWN_HOUSES = [[30, 20, 16], [58, 26, 22], [92, 18, 14], [118, 30, 20], [156, 22, 26], [196, 18, 15], [222, 28, 19], [272, 20, 14], [300, 24, 18]];
const TOWN_LIGHTS = (() => {
  const r = rng(91);
  return Array.from({ length: 22 }, () => ({ x: 34 + r() * 290, y: 290 + r() * 12, off: 0.3 + r() * 0.26, phase: r() * 6 }));
})();
const FIREFLIES = (() => {
  const r = rng(12);
  return Array.from({ length: 18 }, () => ({ x: 220 + r() * 700, y: 300 + r() * 90, phase: r() * 6, speed: 0.5 + r() }));
})();

const BATH_WINDOW = { x: 566, y: 240, r: 22, on: -1, off: 0.3 };
const ATTIC_WINDOW = { x: 681, y: 152, r: 15 };
const DAD_WINDOW = { x: 474, y: 180, w: 26, h: 46, on: -1, off: 0.41, morning: 0.88 };
const KITCHEN_WINDOW = { x: 544, y: 300, w: 50, h: 52, on: -1, off: 0.28, morning: 0.93 };
const HOUSE_WINDOWS = [
  DAD_WINDOW,
  { x: 474, y: 290, w: 26, h: 46, on: -1, off: 0.26 },
  { x: 612, y: 214, w: 46, h: 50, on: -1, off: 0.34 },
  { x: 690, y: 214, w: 46, h: 50, on: -1, off: 0.38 },
  { x: 768, y: 214, w: 46, h: 50, on: -1, off: 0.33 },
  KITCHEN_WINDOW,
  { x: 770, y: 300, w: 50, h: 52, on: -1, off: 0.31 },
];
const NIGHT_WALK = [HOUSE_WINDOWS[1], KITCHEN_WINDOW, HOUSE_WINDOWS[6], HOUSE_WINDOWS[3], HOUSE_WINDOWS[2]];
const isLit = (w, p) => (p > w.on && p < w.off) || (w.morning != null && p > w.morning);
const lightsOutAt = [BATH_WINDOW, ...HOUSE_WINDOWS].map(w => w.off);

const HILLS = 'M0,300 C60,236 130,222 190,262 C240,228 330,210 420,270 C500,244 600,250 700,280 C800,256 900,262 960,284 L960,330 L0,330Z';
const TREE_CROWN = [[360, 238, 36], [404, 224, 40], [384, 190, 36], [344, 206, 26], [426, 252, 24]];
const LAND = (() => {
  const land = new Path2D(`M0,296 L960,296 L960,420 L0,420Z M440,154 L487,62 L534,154Z M452,150 L522,150 L522,300 L452,300Z M520,192 L842,192 L842,300 L520,300Z M500,196 L681,92 L862,196Z M764,96 L800,96 L800,160 L764,160Z ${HILLS}`);
  for (const [x, y, r] of TREE_CROWN) {
    land.moveTo(x + r + 3, y);
    land.arc(x, y, r + 3, 0, Math.PI * 2);
  }
  return land;
})();

const nightOf = p => (p < 0.6 ? ramp(p, 0.2, 0.36) : 1 - ramp(p, 0.6, 0.78));
const sunsetSun = p => [170, lerp(190, 350, p / 0.3)];
const sunriseSun = p => [905, lerp(400, 118, easeOut(ramp(p, 0.66, 1)))];

function drawSun(c, x, y, warm) {
  glow(c, x, y, 190, warm ? 'rgba(255,150,80,.4)' : 'rgba(255,220,150,.38)');
  glow(c, x, y, 80, 'rgba(255,220,140,.75)');
  oval(c, x, y, 30, 30, rad(c, x - 8, y - 8, 36, '#fffbe0', '#ffdc6a', warm ? '#ff8a3d' : '#ffb84a'), null);
}

function drawRays(c, x, y, t, strength) {
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = `rgba(255,214,140,${0.07 * strength})`;
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i - 4) * 0.24 + Math.sin(t * 0.4 + i) * 0.03 + 0.5;
    const spread = 0.045 + (i % 3) * 0.02;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(a - spread) * 1300, y + Math.sin(a - spread) * 1300);
    c.lineTo(x + Math.cos(a + spread) * 1300, y + Math.sin(a + spread) * 1300);
    c.fill();
  }
  c.restore();
}

function drawSky(c, t, p) {
  const night = nightOf(p);
  c.fillStyle = lin(c, 0, 0, 0, 330, along(SKY_TOP, p), along(SKY_MID, p), along(SKY_LOW, p));
  c.fillRect(0, 0, 960, VIEW_H);
  if (night > 0) {
    c.save();
    c.globalAlpha = night * 0.13;
    for (const [x, y, rx] of [[250, 90, 190], [470, 30, 230], [120, 170, 150]]) oval(c, x, y, rx, 34, '#8f8fe0', null, 0, -0.5);
    c.restore();
    const turn = (p - 0.45) * 0.5;
    for (const s of OUTSIDE_STARS) {
      const x = 620 + Math.cos(s.a + turn) * s.d;
      const y = -140 + Math.sin(s.a + turn) * s.d;
      if (x < 0 || x > 960 || y < 0 || y > 320) continue;
      const shine = night ** 1.5 * (0.45 + 0.55 * Math.sin(t * 3 + s.phase) ** 2);
      c.fillStyle = `rgba(255,250,225,${shine})`;
      c.fillRect(x, y, s.size, s.size);
      if (s.size > 2) {
        line(c, [x - 4, y + 1, x + 6, y + 1], `rgba(255,250,225,${shine * 0.7})`, 1);
        line(c, [x + 1, y - 4, x + 1, y + 6], `rgba(255,250,225,${shine * 0.7})`, 1);
      }
    }
    const fall = ramp(p, 0.44, 0.475);
    if (fall > 0 && fall < 1) {
      const x = lerp(360, 150, fall);
      const y = lerp(30, 150, fall);
      c.strokeStyle = lin(c, x, y, x + 70, y - 40, `rgba(255,255,240,${Math.sin(fall * Math.PI)})`, 'rgba(255,255,240,0)');
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 70, y - 40);
      c.stroke();
    }
    const u = ramp(p, 0.2, 0.76);
    const mx = lerp(500, 950, u);
    const my = 50 + u ** 3 * 260 - Math.sin(u * Math.PI) * 20;
    const moon = ramp(p, 0.2, 0.3) * (1 - ramp(p, 0.7, 0.76));
    glow(c, mx, my, 110, 'rgba(200,210,255,.3)', moon);
    c.save();
    c.globalAlpha = moon;
    oval(c, mx, my, 24, 24, rad(c, mx - 6, my - 6, 28, '#fffdf0', '#f4ecc4', '#d8cc9c'), null);
    for (const [dx, dy, r] of [[-8, -5, 5], [6, 4, 7], [-2, 11, 3.5], [9, -10, 3]]) oval(c, mx + dx, my + dy, r, r, 'rgba(180,170,130,.45)', null);
    c.restore();
  }
  if (p < 0.34) drawSun(c, ...sunsetSun(p), true);
  if (p > 0.64) {
    const [x, y] = sunriseSun(p);
    drawRays(c, x, y, t, ramp(p, 0.7, 0.82));
    drawSun(c, x, y, p < 0.8);
  }
  const base = along(CLOUD_BASE, p);
  const lit = along(CLOUD_LIT, p);
  const side = p < 0.5 ? -1 : 1;
  c.save();
  c.globalAlpha = 0.92;
  for (const [x0, y, size, speed] of OUTSIDE_CLOUDS) {
    const x = ((x0 + p * 900 * speed + t * 4) % 1240) - 140;
    for (const [color, dx, dy, k] of [[base, 0, 0, 1], [lit, side * 5, 4, 0.82]]) {
      for (const [ox, oy, rx, ry] of [[0, 0, 46, 15], [-30, 5, 28, 11], [32, 4, 30, 12], [-8, -11, 26, 14], [16, -8, 22, 12]]) {
        oval(c, x + (ox + dx) * size, y + (oy + dy) * size, rx * size * k, ry * size * k, color, null);
      }
    }
  }
  c.restore();
}

function drawLake(c, t, p) {
  const night = nightOf(p);
  path(c, 'M0,306 L470,306 L470,390 L0,390Z', lin(c, 0, 306, 0, 380, mixColor(along(SKY_LOW, p), '#20306a', 0.3), mixColor(along(SKY_MID, p), '#16205a', 0.45)), null);
  for (let i = 0; i < 7; i++) {
    const y = 314 + i * 9;
    const x = ((t * (6 + i * 2) + i * 137) % 520) - 40;
    line(c, [x, y, x + 30 + i * 6, y], 'rgba(255,255,255,.16)', 1.5);
  }
  const streak = (x, color, strength) => {
    for (let i = 0; i < 9; i++) {
      const w = 5 + i * 4 + Math.sin(t * 3 + i * 1.7) * 4;
      line(c, [x - w, 311 + i * 7, x + w, 311 + i * 7], `rgba(${color},${strength * (1 - i / 11)})`, 2.6);
    }
  };
  const [sx, sy] = sunsetSun(p);
  if (p < 0.3) streak(sx, '255,214,140', clamp((300 - sy) / 60, 0, 1) * 0.9 + 0.1 * (1 - p / 0.3));
  for (const l of TOWN_LIGHTS) {
    if (night < 0.3 || p > l.off) continue;
    for (let i = 0; i < 4; i++) line(c, [l.x + Math.sin(t * 2 + l.phase + i) * 1.5, 308 + i * 6, l.x + Math.sin(t * 2 + l.phase + i + 1) * 1.5, 312 + i * 6], `rgba(255,214,130,${0.5 - i * 0.1})`, 1.6);
  }
  at(c, 150 + Math.sin(t * 0.5) * 16, 346 + Math.sin(t * 1.7) * 1.4, () => drawItem(c, 'duck'), 0.3, 0.3, Math.sin(t * 1.7) * 0.08);
}

function drawTown(c, p) {
  const color = along(TOWN, p);
  for (const [x, w, h] of TOWN_HOUSES) {
    path(c, `M${x},306 L${x},${306 - h} L${x + w / 2},${298 - h} L${x + w},${306 - h} L${x + w},306Z`, color, null);
  }
  path(c, 'M246,306 L250,278 L246,278 L246,268 L262,268 L262,278 L258,278 L262,306Z', color, null);
  for (const x of [20, 84, 148, 214, 336, 352]) oval(c, x, 300, 9, 11, color, null);
}

function drawGlass(c, w, lit, p) {
  const glass = lit ? lin(c, 0, w.y, 0, w.y + w.h, '#fff3b0', '#ffc65a') : mixColor(along(SKY_MID, p), '#0e1840', 0.55);
  path(c, `M${w.x},${w.y} L${w.x + w.w},${w.y} L${w.x + w.w},${w.y + w.h} L${w.x},${w.y + w.h}Z`, glass, INK, 2);
  if (lit) {
    path(c, `M${w.x},${w.y} L${w.x + w.w * 0.42},${w.y} C${w.x + w.w * 0.3},${w.y + w.h * 0.5} ${w.x + w.w * 0.12},${w.y + w.h * 0.7} ${w.x},${w.y + w.h * 0.8}Z`, 'rgba(240,110,120,.55)', null);
    path(c, `M${w.x + w.w},${w.y} L${w.x + w.w * 0.58},${w.y} C${w.x + w.w * 0.7},${w.y + w.h * 0.5} ${w.x + w.w * 0.88},${w.y + w.h * 0.7} ${w.x + w.w},${w.y + w.h * 0.8}Z`, 'rgba(240,110,120,.55)', null);
  } else {
    line(c, [w.x + 5, w.y + w.h * 0.45, w.x + w.w * 0.4, w.y + 5], 'rgba(255,255,255,.3)', 2.5);
  }
  line(c, [w.x + w.w / 2, w.y, w.x + w.w / 2, w.y + w.h], '#fffaf0', 3);
  line(c, [w.x, w.y + w.h / 2, w.x + w.w, w.y + w.h / 2], '#fffaf0', 3);
}

function drawBathGlass(c, t, lit, p) {
  const { x, y, r } = BATH_WINDOW;
  oval(c, x, y, r, r, lit ? rad(c, x, y - 4, r + 6, '#fff6c0', '#ffd66a', '#ffb84a') : mixColor(along(SKY_MID, p), '#0e1840', 0.55), INK, 2);
  if (lit) {
    c.save();
    c.beginPath();
    c.arc(x, y, r - 1, 0, TAU);
    c.clip();
    const shade = 'rgba(96,44,40,.6)';
    const nod = Math.sin(t * 5) * 0.6;
    at(c, x + 8, y + 9 + nod, () => {
      path(c, 'M-7,16 L-6,2 C-8,-2 -6,-8 0,-8 C6,-8 8,-2 6,2 L7,16Z', shade, null);
      path(c, 'M-6.5,-6 L-5.5,-15 L-5.5,-18 L-3,-18 L-3,-16 L-1.2,-16 L-1.2,-18 L1.2,-18 L1.2,-16 L3,-16 L3,-18 L5.5,-18 L5.5,-15 L6.5,-6Z', 'rgba(30,110,140,.8)', null);
    });
    at(c, x - 9, y + 11 - nod, () => {
      path(c, 'M-6,14 L-5,2 C-7,-2 -5,-7 0,-7 C5,-7 7,-2 5,2 L6,14Z', shade, null);
      path(c, 'M-6,-3 C-9,-12 -5,-20 1,-20 C7,-20 9,-12 6,-3Z', 'rgba(170,44,54,.85)', null);
    });
    for (const dx of [-3, 2, 15]) oval(c, x + dx - 1, y + 19 + Math.sin(t * 6 + dx) * 0.8, 3.4, 3.6, shade, null);
    c.restore();
    oval(c, x, y, r, r, null, INK, 2);
  }
  line(c, [x - r, y, x + r, y], '#fffaf0', 3);
  line(c, [x, y - r, x, y + r], '#fffaf0', 3);
}

function drawCat(c, t) {
  path(c, 'M-8,0 C-10,-12 -6,-18 -5,-22 L-6,-28 L-2,-25 L2,-25 L6,-28 L5,-21 C8,-14 9,-6 8,0Z', '#12091f', null);
  path(c, `M7,-2 C16,-2 ${18 + Math.sin(t * 1.6) * 4},-12 ${14 + Math.sin(t * 1.6) * 5},-18`, null, '#12091f', 3.4);
  for (const x of [-2.4, 2.6]) oval(c, x, -20, 1.5, 1.8, '#d9ff5c', null);
}

function drawRooster(c, crow) {
  at(c, 0, 0, () => {
    path(c, 'M-12,-8 C-22,-14 -22,-28 -14,-30 C-16,-22 -10,-18 -6,-14Z', '#2f6f6a', INK, 1.6);
    path(c, 'M-10,-2 C-12,-14 -2,-16 4,-14 L6,-26 C8,-32 16,-30 14,-22 L12,-10 C12,-2 4,2 -10,-2Z', '#f4ead2', INK, 1.8);
    path(c, 'M7,-29 C6,-35 10,-35 10,-31 C11,-36 15,-35 13,-30 C16,-33 18,-29 14,-27Z', '#e2403f', INK, 1.4);
    poly(c, [14, -25, 21, -24 - crow * 3, 14, -22], '#ffb13d', INK, 1.4);
    if (crow > 0.2) poly(c, [14, -22, 20, -20 + crow * 2, 14, -20], '#ffb13d', INK, 1.4);
    oval(c, 11, -26, 1.1, 1.1, INK, null);
    oval(c, 12, -19, 2.2, 3, '#e2403f', INK, 1.2);
    line(c, [-2, -2, -2, 4], '#ffb13d', 2);
    line(c, [3, -2, 3, 4], '#ffb13d', 2);
  }, 1, 1, -crow * 0.35);
  if (crow > 0.2) {
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(22, -30, 8 + i * 7, -0.9, 0.5);
      paint(c, null, `rgba(42,20,48,${0.7 - i * 0.2})`, 2);
    }
  }
}

function drawHouse(c, t, p) {
  path(c, 'M768,104 L796,104 L796,160 L768,160Z', '#b5574e');
  path(c, 'M764,104 L800,104 L800,96 L764,96Z', '#8f3f39');
  path(c, 'M452,150 L522,150 L522,372 L452,372Z', lin(c, 452, 0, 522, 0, '#e6c79c', '#f6dfbd'));
  path(c, 'M440,154 L487,62 L534,154Z', lin(c, 440, 0, 534, 0, '#a8433d', '#d2665a'));
  line(c, [487, 62, 487, 44], INK, 2);
  poly(c, [487, 44, 502, 49, 487, 54], '#ffd23e', INK, 1.6);
  path(c, 'M520,192 L842,192 L842,372 L520,372Z', lin(c, 520, 0, 842, 0, '#efd3ac', '#f8e4c6', '#e7c79c'));
  path(c, 'M500,196 L681,92 L862,196Z', lin(c, 500, 0, 862, 0, '#a8433d', '#d2665a', '#b24b44'));
  for (let i = 1; i < 6; i++) line(c, [500 + i * 30, 196 - i * 17 + 17, 862 - i * 30, 196 - i * 17 + 17], 'rgba(90,25,25,.3)', 1.5);
  line(c, [520, 282, 842, 282], '#fffaf0', 5);
  path(c, 'M648,372 L714,372 L720,384 L642,384Z', '#d9c7b0', INK, 2);
  path(c, 'M656,372 L656,326 C656,298 706,298 706,326 L706,372Z', '#7a3b2b', INK, 2.5);
  path(c, 'M664,330 C664,310 698,310 698,330Z', '#ffd98a', INK, 1.6);
  oval(c, 698, 346, 3, 3, '#ffd15c', INK, 1.2);
  path(c, 'M717,312 L727,312 L725,326 L719,326Z', '#fff3b0', INK, 1.6);
  for (const w of HOUSE_WINDOWS) {
    path(c, `M${w.x - 4},${w.y - 4} L${w.x + w.w + 4},${w.y - 4} L${w.x + w.w + 4},${w.y + w.h + 4} L${w.x - 4},${w.y + w.h + 4}Z`, '#fffaf0', INK, 2);
    drawGlass(c, w, false, p);
    path(c, `M${w.x - 7},${w.y + w.h + 4} L${w.x + w.w + 7},${w.y + w.h + 4} L${w.x + w.w + 5},${w.y + w.h + 10} L${w.x - 5},${w.y + w.h + 10}Z`, '#fffaf0', INK, 1.8);
  }
  oval(c, BATH_WINDOW.x, BATH_WINDOW.y, BATH_WINDOW.r + 5, BATH_WINDOW.r + 5, '#fffaf0', INK, 2);
  drawBathGlass(c, t, false, p);
  oval(c, ATTIC_WINDOW.x, ATTIC_WINDOW.y, ATTIC_WINDOW.r + 4, ATTIC_WINDOW.r + 4, '#fffaf0', INK, 2);
  oval(c, ATTIC_WINDOW.x, ATTIC_WINDOW.y, ATTIC_WINDOW.r, ATTIC_WINDOW.r, mixColor(along(SKY_MID, p), '#0e1840', 0.55), INK, 2);
  curls(c, [[540, 368, 13], [562, 364, 16], [588, 368, 13], [612, 366, 14], [742, 366, 14], [768, 364, 16], [796, 368, 13], [822, 366, 14]], '#4fa05a', '#8fd88a');
  for (const [x, y, color] of [[548, 360, '#ff7ab8'], [570, 354, '#ffe14d'], [600, 360, '#ff7ab8'], [752, 358, '#ffe14d'], [780, 354, '#ff7ab8'], [812, 360, '#fff']]) oval(c, x, y, 2.6, 2.6, color, null);
}

function drawGarden(c, t, p) {
  path(c, 'M0,380 C120,374 280,364 380,346 C420,338 440,328 470,322 C600,316 800,328 960,342 L960,420 L0,420Z', lin(c, 0, 320, 0, 420, '#7fd07a', '#4fa05a'));
  path(c, 'M0,404 L960,404 L960,420 L0,420Z', '#70748c', INK, 2);
  for (let x = 20; x < 960; x += 70) line(c, [x, 413, x + 34, 413], '#fff3c4', 2.5);
  poly(c, [650, 384, 712, 384, 744, 404, 636, 404], '#ecd8b0', INK, 2);
  limb(c, [385, 374, 389, 300, 380, 252], 15, '#6b4a33');
  limb(c, [384, 282, 408, 268, 424, 262], 7, '#6b4a33');
  const swing = Math.sin(t * 1.5) * 7;
  line(c, [418, 264, 418 + swing, 322], '#5a4030', 2);
  oval(c, 418 + swing, 331, 9, 10, null, '#2a1430', 5);
  curls(c, TREE_CROWN, '#3f8f52', '#8fd88a');
}

function drawFront(c, t, p) {
  for (let x = 6; x < 960; x += 30) {
    if (x > 626 && x < 746) continue;
    poly(c, [x, 404, x, 386, x + 6, 379, x + 12, 386, x + 12, 404], '#fffaf0', INK, 1.8);
  }
  line(c, [0, 392, 632, 392], INK, 1.6);
  line(c, [750, 392, 960, 392], INK, 1.6);
  limb(c, [300, 404, 300, 322], 4, '#8a8f99');
  path(c, 'M284,322 L316,322 L316,298 L284,298Z', '#ffd23e', INK, 2);
  path(c, 'M289,316 L311,316 L311,305 Q311,302 308,302 L292,302 Q289,302 289,305Z', '#2a1430', null);
  oval(c, 294, 317, 2.2, 2.2, '#ffd23e', null);
  oval(c, 306, 317, 2.2, 2.2, '#ffd23e', null);
  const cat = ramp(p, 0.26, 0.32) * (1 - ramp(p, 0.66, 0.72));
  if (cat > 0) {
    c.save();
    c.globalAlpha = cat;
    at(c, 582, 381, () => drawCat(c, t));
    c.restore();
  }
  if (p > 0.74) at(c, 822, 381, () => drawRooster(c, ramp(p, 0.8, 0.83) * (1 - ramp(p, 0.93, 0.97)) * (0.7 + 0.3 * Math.sin(t * 9))), 0.9);
}

function drawLights(c, t, p) {
  const night = nightOf(p);
  for (const w of HOUSE_WINDOWS) {
    if (!isLit(w, p)) continue;
    drawGlass(c, w, true, p);
    glow(c, w.x + w.w / 2, w.y + w.h / 2, 58, 'rgba(255,200,90,.42)', 0.4 + night * 0.6);
    if (w.y > 280) at(c, w.x + w.w / 2, 392, () => glow(c, 0, 0, 80, 'rgba(255,190,90,.3)', night), 1, 0.3);
  }
  if (isLit(BATH_WINDOW, p)) {
    drawBathGlass(c, t, true, p);
    glow(c, BATH_WINDOW.x, BATH_WINDOW.y, 52, 'rgba(255,200,90,.42)', 0.4 + night * 0.6);
  }
  if (night > 0.1) {
    path(c, 'M717,312 L727,312 L725,326 L719,326Z', '#fff3b0', INK, 1.6);
    glow(c, 722, 320, 46, 'rgba(255,214,130,.6)', night);
    at(c, 690, 392, () => glow(c, 0, 0, 90, 'rgba(255,200,110,.3)', night), 1, 0.3);
  }
  const step = Math.floor((p - 0.44) / 0.028);
  if (p > 0.44 && step < NIGHT_WALK.length) {
    const w = NIGHT_WALK[step];
    const part = ((p - 0.44) / 0.028) % 1;
    const x = w.x + lerp(4, w.w - 4, part);
    c.save();
    c.beginPath();
    c.rect(w.x, w.y, w.w, w.h);
    c.clip();
    glow(c, x, w.y + w.h - 12, 34, 'rgba(255,236,170,.95)');
    at(c, x, w.y + w.h - 3 + Math.sin(t * 10) * 1.2, () => {
      path(c, 'M-6,0 L-5,-9 C-7,-13 -5,-17 0,-17 C5,-17 7,-13 5,-9 L6,0Z', '#1b1440', null);
      path(c, 'M-7,-14 L-5.5,-24 L-5.5,-27 L-3,-27 L-3,-25 L-1.2,-25 L-1.2,-27 L1.2,-27 L1.2,-25 L3,-25 L3,-27 L5.5,-27 L5.5,-24 L7,-14Z', '#1b1440', null);
    });
    c.restore();
  }
  for (const l of TOWN_LIGHTS) {
    if (night < 0.3 || p > l.off) continue;
    c.fillStyle = `rgba(255,214,130,${night * (0.7 + 0.3 * Math.sin(t * 2 + l.phase))})`;
    c.fillRect(l.x, l.y, 2.2, 2.2);
  }
  for (const f of FIREFLIES) {
    const shine = night * Math.max(0, Math.sin(t * f.speed * 2 + f.phase));
    if (shine < 0.05) continue;
    glow(c, f.x + Math.sin(t * f.speed + f.phase) * 26, f.y + Math.cos(t * f.speed * 0.8 + f.phase) * 12, 7, 'rgba(210,255,120,.95)', shine);
  }
  for (let i = 0; i < 5; i++) {
    const q = ((t * 14 + i * 20) % 100) / 100;
    oval(c, 782 + Math.sin(q * 6 + i) * 9 + q * 16, 96 - q * 78, 6 + q * 13, 5 + q * 10, `rgba(232,232,244,${0.45 * (1 - q)})`, null);
  }
  const day = ramp(p, 0.76, 0.9);
  if (day > 0) {
    c.save();
    c.globalAlpha = day;
    for (let i = 0; i < 6; i++) {
      const x = ((t * 46 + i * 62 + (i % 2) * 20) % 1160) - 100;
      const y = 150 + (i % 3) * 16 + Math.sin(t * 2.4 + i) * 7;
      const flap = Math.sin(t * 11 + i * 1.3) * 5;
      line(c, [x - 9, y - flap, x - 3, y, x, y + 2.5], INK, 2.2);
      line(c, [x, y + 2.5, x + 3, y, x + 9, y - flap], INK, 2.2);
    }
    c.restore();
    const [sx, sy] = sunriseSun(p);
    glow(c, sx, sy, 420, 'rgba(255,214,150,.22)', day);
  }
}

function drawOutside(c, t, p) {
  const night = nightOf(p);
  const warm = Math.max(1 - ramp(p, 0, 0.28), 1 - Math.abs(p - 0.76) / 0.1, 0);
  drawSky(c, t, p);
  path(c, HILLS, along(FAR_HILLS, p), null);
  path(c, 'M0,306 C100,280 220,288 340,300 C420,286 470,292 560,306 L960,306 L960,340 L0,340Z', along(NEAR_HILLS, p), null);
  drawTown(c, p);
  drawLake(c, t, p);
  drawGarden(c, t, p);
  drawHouse(c, t, p);
  drawFront(c, t, p);
  c.save();
  c.clip(LAND);
  c.fillStyle = `rgba(14,12,58,${night * 0.66})`;
  c.fillRect(0, 0, 960, VIEW_H);
  c.fillStyle = `rgba(255,120,60,${warm * 0.16})`;
  c.fillRect(0, 0, 960, VIEW_H);
  c.restore();
  drawLights(c, t, p);
}

function drawOutro(c, t, o) {
  c.save();
  if (o.iris != null) {
    c.beginPath();
    c.arc(o.cx, o.cy, o.iris, 0, TAU);
    c.clip();
  }
  c.translate(o.cx, o.cy);
  c.scale(o.z, o.z);
  c.translate(-o.fx, -o.fy);
  drawOutside(c, t, o.p);
  if (o.scene) o.scene(c, t, o);
  c.restore();
  if (o.iris != null && o.veil > 0) {
    c.save();
    c.beginPath();
    c.arc(o.cx, o.cy, o.iris, 0, TAU);
    c.fillStyle = `rgba(74,44,120,${o.veil})`;
    c.fill();
    c.restore();
  }
}
