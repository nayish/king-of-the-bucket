const SKIN = '#efb487';
const SKIN_DARK = '#d18c62';
const HAIR = '#33191d';
const HAIR_SHINE = '#6b3f3c';

function drawEyes(c, s, o = {}) {
  const { x1 = -4, x2 = 16, y = -3, rx = 7.2, ry = 8.8, lash = false, rim = 2 } = o;
  for (const x of [x1, x2]) {
    if (s.blink) {
      line(c, [x - rx, y, x, y + 5, x + rx, y], INK, 2.4);
      continue;
    }
    oval(c, x, y, rx, ry, '#fffdf6', INK, rim);
    const px = x + 1.6 + (s.lookX || 0) * 2;
    const py = y + 1 + (s.lookY || 0) * 2;
    c.save();
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.clip();
    oval(c, px - 0.4, py, 5.4, 6.4, '#5a2f1a', null);
    oval(c, px - 0.4, py + 2.6, 3.6, 2.8, '#8a5330', null);
    oval(c, px - 0.4, py, 3.2, 4, '#1a0c12', null);
    oval(c, px + 1.6, py - 2.6, 2, 2, '#fff', null);
    oval(c, px - 2.2, py + 2.4, 1, 1, '#fff', null);
    c.restore();
    if (lash) line(c, [x - rx, y - 3, x, y - ry - 2.5, x + rx + 1, y - 4], INK, 3);
  }
}

function drawBrows(c, y, x1 = -5, x2 = 17, lift = 0, width = 3.2) {
  line(c, [x1 - 7, y + 2, x1, y - 4 - lift, x1 + 7, y], HAIR, width);
  line(c, [x2 - 6, y, x2 + 1, y - 4 - lift, x2 + 7, y + 2], HAIR, width);
}

function drawMouth(c, s, o = {}) {
  const { x = 7, y = 14, w = 12, gap = false } = o;
  const open = s.mouth || 0;
  const tw = w * (1 - open * 0.2);
  const deep = y + 9.5 + open * 11;
  const p = new Path2D(`M${x - tw},${y - 1} Q${x},${y + 4.5 - open * 3} ${x + tw},${y - 2} C${x + tw - 1},${deep * 0.5 + y * 0.5} ${x + tw * 0.5},${deep} ${x},${deep} C${x - tw * 0.6},${deep} ${x - tw + 0.5},${deep * 0.5 + y * 0.5} ${x - tw},${y - 1}Z`);
  c.save();
  c.fillStyle = '#7c1f38';
  c.fill(p);
  c.save();
  c.clip(p);
  if (open > 0.15) oval(c, x + 1, deep + 1, tw * 0.62, 3 + open * 4.5, '#f47d88', null);
  c.beginPath();
  c.moveTo(x - w, y - 4);
  c.lineTo(x + w, y - 5);
  c.lineTo(x + w, y + 2.5);
  c.quadraticCurveTo(x, y + (open > 0.15 ? 9 : 10.5), x - w, y + 3);
  c.fillStyle = '#fffdf6';
  c.fill();
  for (const i of [-1.5, -0.5, 0.5, 1.5]) line(c, [x + i * 5, y, x + i * 5, y + 5.5], 'rgba(150,110,120,.28)', 0.8);
  if (gap) {
    c.fillStyle = '#5a1530';
    c.fillRect(x - 2.4, y - 2, 4.9, 14);
  }
  c.restore();
  paint(c, null, INK, 2, p);
  c.restore();
  line(c, [x - tw - 2, y - 3.4, x - tw - 2, y - 1, x - tw + 0.5, y], '#a85a3e', 1.8);
  line(c, [x + tw + 2, y - 4.4, x + tw + 2, y - 2, x + tw - 0.5, y - 1], '#a85a3e', 1.8);
}

const FACE = 'M-29,-8 C-31,-43 31,-45 32,-6 C33,14 21,32 4,32.5 C-15,32.5 -28,16 -29,-8Z';
function drawFace(c) {
  path(c, FACE, lin(c, -30, -10, 30, 20, SKIN_DARK, SKIN, '#f7c297', '#f7c297'));
  c.save();
  c.globalAlpha = 0.3;
  oval(c, -9, 11, 6.5, 4.5, '#e8605a', null);
  oval(c, 22, 10, 5, 4.5, '#e8605a', null);
  c.restore();
}

function drawNose(c, x = 8, y = 6) {
  line(c, [x - 3, y - 0.5, x + 1.5, y + 4.5, x + 4.5, y - 1], '#b5684a', 2.2);
}

function drawEar(c, x, y, rx, ry) {
  oval(c, x, y, rx, ry, SKIN, INK, 2.4);
  line(c, [x - rx * 0.4, y - ry * 0.3, x + rx * 0.4, y, x - rx * 0.3, y + ry * 0.4], SKIN_DARK, 1.8);
}

function drawKippah(c, x, y, rot, size = 1) {
  at(c, x, y, () => {
    path(c, 'M-21,5 C-17,-14 15,-15 21,4 C10,-2 -10,-1 -21,5Z', '#efe3c4', INK, 2.2);
    path(c, 'M-19,2 C-9,-4 9,-5 19,1', null, '#b69b63', 1.8);
    for (let i = -2; i <= 2; i++) oval(c, i * 5.5, -5 + Math.abs(i) * 1.1, 0.9, 0.9, '#b69b63', null);
  }, size, size, rot);
}

const BABY_HAIR = '#4a2c26';
const BABY_CURL = '#7a5145';
const BABY_SKIN = '#f7c49a';
const BABY_SOFT = '#c47a58';
const BABY_FACE = 'M-38,-4 C-38,-31 -20,-43 1,-43 C22,-43 40,-31 40,-4 C45,8 43,23 31,31.5 C22,37 12,38 1,38 C-10,38 -20,37 -29,31.5 C-41,23 -43,8 -38,-4Z';

function drawBabyEyes(c, s) {
  for (const x of [-17, 19]) {
    const y = 7;
    if (s.blink) {
      path(c, `M${x - 7},${y + 2} C${x - 4},${y - 5} ${x + 4},${y - 5} ${x + 7},${y + 2}`, null, '#3b2019', 3);
      continue;
    }
    const px = x + (s.lookX || 0) * 1.4;
    oval(c, px, y, 7.8, 9.6, '#3b2019', null);
    oval(c, px, y + 5, 5.2, 3.4, '#7d4c32', null);
    oval(c, px + 2.5, y - 3.8, 3.1, 3.4, '#fff', null);
    oval(c, px - 2.6, y + 2.8, 1.4, 1.4, '#fff', null);
  }
  path(c, 'M-22,-8.5 C-19,-11.5 -15,-11.5 -12,-9.5', null, '#8a5a48', 2.4);
  path(c, 'M14,-9.5 C17,-11.5 21,-11.5 24,-8.5', null, '#8a5a48', 2.4);
}

function drawBabySmile(c, s) {
  const open = s.mouth || 0;
  const deep = 28.5 + open * 5;
  const lips = new Path2D(`M-9,18.6 C-3,21.2 6,21.2 12,18.2 C11.5,${deep - 3.5} 7,${deep} 1.6,${deep} C-3.8,${deep} -8.5,${deep - 3.5} -9,18.6Z`);
  c.save();
  c.fillStyle = '#a53a4d';
  c.fill(lips);
  c.clip(lips);
  oval(c, 1.6, deep + 0.4, 5.4, 2.6 + open * 2.2, '#ff9aa2', null);
  c.beginPath();
  c.roundRect(-2.2, 18, 3.7, 5, 1.5);
  c.roundRect(1.9, 18, 3.7, 5, 1.5);
  paint(c, '#fff');
  c.restore();
  paint(c, null, '#8f4a3c', 2, lips);
}

function drawBabyCurls(c, sway) {
  curls(c, [[-38, -13, 6], [-43 + sway, -6, 4.8], [40, -13, 6], [45 + sway, -6, 4.8]], BABY_HAIR, BABY_CURL);
}

function drawRinglet(c) {
  path(c, 'M-4,-30 C8,-31 12,-23 6,-18 C1,-14 4,-9 8,-11 C10,-12.4 9,-15 6.6,-14.4', null, BABY_HAIR, 3);
}

const HEADS = {
  alma(c, s) {
    const sway = Math.sin(s.t * 2.2) * 1.5 + (s.walk == null ? 0 : Math.sin(s.walk) * 3);
    curls(c, [[-31, -16, 11], [-41 + sway * 0.4, -5, 12], [-45 + sway * 0.7, 10, 12], [-42 + sway, 25, 11], [-46 + sway * 1.3, 37, 8], [-34 + sway, 35, 7]], HAIR, HAIR_SHINE);
    oval(c, -27, -20, 4, 7, '#ff6fb0', INK, 2, 0.5);
    drawFace(c);
    path(c, 'M-28,6 C-40,-34 -16,-52 6,-49 C28,-47 37,-26 31,-6 C29,-18 22,-28 9,-30 C-6,-29 -17,-18 -19,-3 C-20,5 -26,11 -28,6Z', HAIR);
    line(c, [-25, -14, -14, -36, 8, -36], HAIR_SHINE, 2);
    line(c, [-20, -22, -8, -42, 14, -42], HAIR_SHINE, 1.6);
    path(c, 'M30,-8 C36,-2 28,4 32,9 C36,14 29,17 31,22', null, HAIR, 3);
    path(c, 'M-22,4 C-28,10 -19,14 -23,20 C-27,25 -20,27 -22,31', null, HAIR, 3);
    drawEar(c, -20, 4, 5, 7);
    oval(c, -20, 17, 4, 6, null, '#8a5a12', 3.4);
    oval(c, -20, 17, 4, 6, null, '#ffd15c', 1.8);
    drawBrows(c, -19, -5, 17, 1, 2.8);
    drawEyes(c, s, { lash: true, rx: 6.8, ry: 7.6, rim: 1.2 });
    drawNose(c);
    for (const x of [-4, 16.5]) {
      oval(c, x, -2, 10, 10, 'rgba(210,240,255,.05)', '#7d4c10', 3.2);
      oval(c, x, -2, 10, 10, null, '#f3bb58', 1.8);
      line(c, [x - 6, -6, x - 2, -10], 'rgba(255,255,255,.75)', 1.8);
    }
    line(c, [-14, -3, -20, -1], '#f3bb58', 2);
    drawMouth(c, s);
  },
  omer(c, s) {
    drawFace(c);
    drawEar(c, -24, 5, 6, 8.5);
    drawEyes(c, s);
    drawBrows(c, -15, -5, 17, 0, 3.4);
    path(c, 'M-27,11 C-41,-30 -21,-53 4,-52 C30,-51 39,-26 32,-3 L28,-13 L25,-20 L20,-12 L15,-22 L8,-11 L3,-22 L-5,-11 L-10,-21 L-17,-4 L-21,-8 L-23,5 Z', HAIR);
    line(c, [-25, -12, -20, -34, -4, -40], HAIR_SHINE, 2);
    line(c, [4, -40, 22, -38, 27, -22], HAIR_SHINE, 2);
    line(c, [-4, -34, 6, -32, 9, -18], HAIR_SHINE, 1.5);
    drawKippah(c, -7, -47, -0.22, 1.05);
    drawNose(c);
    drawMouth(c, s, { w: 13 });
    oval(c, 24, 8, 0.9, 0.9, '#8a4a30', null);
    oval(c, -10, 17, 0.9, 0.9, '#8a4a30', null);
  },
  yanai(c, s) {
    drawEar(c, 30, 4, 7, 10);
    drawFace(c);
    path(c, 'M-28,4 C-37,-32 -18,-48 4,-47 C26,-46 35,-26 30,-9 C27,-17 24,-22 19,-25 C8,-22 -4,-27 -15,-22 C-21,-16 -21,-4 -23,6 Z', '#3d2220');
    curls(c, [[-4, -27, 5], [4, -26, 5.5], [12, -27, 5.5], [19, -25, 4.5]], '#3d2220', HAIR_SHINE);
    line(c, [-24, -10, -22, -30, -8, -37], HAIR_SHINE, 2);
    drawKippah(c, -14, -42, -0.5, 0.92);
    drawEar(c, -28, 5, 8.5, 11.5);
    drawEyes(c, s, { rx: 7.6, ry: 9.2 });
    drawBrows(c, -17, -5, 17, 2, 2.8);
    drawNose(c, 8, 6.5);
    drawMouth(c, s, { w: 14, y: 14, gap: true });
  },
  negev(c, s) {
    const sway = Math.sin(s.t * 3) * 1;
    const fringe = 'C38,-15 35,-22 29,-23 C26,-20 20,-21 18,-26 C13,-22 6,-24 4,-29 C-1,-24 -8,-24 -11,-28 C-14,-22 -20,-20 -25,-23 C-32,-21 -36,-15 -38,-5Z';
    drawBabyCurls(c, sway);
    if (!s.bare) {
      const strap = 'M-45,-27 C-54,2 -48,45 1,45 C50,45 56,2 47,-33';
      path(c, strap, null, INK, 9);
      path(c, strap, null, '#2fb3cb', 4.8);
    }
    for (const side of [-1, 1]) {
      oval(c, 1 + side * 42, 8, 7, 8, BABY_SKIN, INK, 2.5);
      oval(c, 1 + side * 42, 8.5, 3.2, 4, '#eda07c', null);
    }
    path(c, BABY_FACE, lin(c, 0, -30, 0, 38, '#fbcfa8', BABY_SKIN));
    oval(c, -27, 18, 7.5, 5.2, 'rgba(255,120,118,.42)', null);
    oval(c, 29, 18, 7.5, 5.2, 'rgba(255,120,118,.42)', null);
    if (s.bare) {
      path(c, `M-38,-5 C-46,-30 -28,-53 -5,-53 C-5,-60 3,-62 8,-57 C5,-57 5,-55 7,-53 C32,-52 48,-30 40,-5 ${fringe}`, BABY_HAIR);
      path(c, 'M-29,-29 C-25,-39 -17,-45 -8,-46', null, BABY_CURL, 2.6);
      path(c, 'M-22,-29 C-20,-34 -16,-38 -11,-39', null, BABY_CURL, 2);
    } else {
      path(c, `M-38,-5 C-39,-20 -34,-32 -28,-36 L30,-36 C36,-32 41,-20 40,-5 ${fringe}`, BABY_HAIR);
    }
    drawBabyEyes(c, s);
    path(c, 'M-0.8,13.6 C0.4,15.6 2.8,15.6 4,13.6', null, BABY_SOFT, 2.2);
    drawBabySmile(c, s);
    drawRinglet(c);
    if (!s.bare) at(c, 1, -16, () => drawBucket(c, s.foam), 0.9, 0.84, -0.07);
  },
};

function drawBucket(c, foam) {
  path(c, 'M-44,-18 L-35,-70 L-35,-84 L-21,-86 L-20,-75 L-8,-76 L-8,-88 L9,-88 L9,-76 L21,-75 L22,-86 L36,-83 L35,-70 L45,-19Z', lin(c, -45, 0, 45, 0, '#1a93ad', '#59d9ea', '#2fbbd2', '#128aa5'));
  path(c, 'M-14,-21 L-13,-48 C-12,-65 14,-65 15,-48 L16,-21Z', 'rgba(8,110,140,.45)', '#0e7f99', 2);
  line(c, [-33, -66, -30, -44, -36, -26], 'rgba(255,255,255,.65)', 3.5);
  line(c, [27, -64, 31, -42, 33, -30], 'rgba(255,255,255,.25)', 2.5);
  path(c, 'M-52,-17 C-52,-27 52,-29 52,-19 C52,-9 -52,-6 -52,-17Z', lin(c, -50, 0, 50, 0, '#1a93ad', '#6fe4f2', '#1692ab'));
  if (foam) {
    const blobs = [[-34, -30, 9], [-22, -24, 11], [-6, -28, 12], [12, -25, 11], [28, -29, 10], [40, -23, 8], [-44, -20, 7], [-18, -84, 9], [0, -90, 11], [16, -85, 9], [30, -60, 7], [-30, -52, 6]];
    for (const [x, y, r] of blobs) oval(c, x, y, r, r, '#b9e6f2', '#7fb9cf', 3);
    for (const [x, y, r] of blobs) oval(c, x - 1, y - 1, r - 1, r - 1, '#f6fdff', null);
  }
}

function drawArm(c, sx, sy, hx, hy, bend, shirt, hold) {
  const mx = (sx + hx) / 2 + bend;
  const my = (sy + hy) / 2 + Math.abs(bend) * 0.3;
  limb(c, [sx, sy, mx, my, hx, hy], 8, SKIN);
  oval(c, hx, hy, 5.6, 5.6, SKIN, INK, 2.4);
  oval(c, hx - (hx - mx) * 0.12, hy - (hy - my) * 0.12, 4.2, 4.2, SKIN, null);
  if (hold) at(c, hx + 4, hy - 8, () => drawItem(c, hold), 0.6);
  const t = 0.42;
  const qx = (1 - t) ** 2 * sx + 2 * (1 - t) * t * mx + t * t * hx;
  const qy = (1 - t) ** 2 * sy + 2 * (1 - t) * t * my + t * t * hy;
  limb(c, [sx, sy, (sx + qx) / 2 + bend * 0.2, (sy + qy) / 2, qx, qy], 12, shirt);
}

function drawShoe(c, x, y, color, rot = 0) {
  at(c, x, y, () => {
    path(c, 'M-8,0 C-10,-12 2,-13 5,-8 C12,-7 17,-4 16,1 Z', color, INK, 2.4);
    line(c, [-8, 1, 16, 1], '#fff8e8', 3);
    line(c, [-9, 3, 17, 3], INK, 2);
    line(c, [2, -7, 6, -4], '#fff', 1.6);
  }, 1, 1, rot);
}

function feet(s, stride) {
  if (s.pose === 'kick') return { a: [40, -34, -0.7], b: [-8, 0, 0] };
  if (s.walk == null) return { a: [-9, 0, 0], b: [9, 0, 0] };
  const p = s.walk;
  const f = q => [Math.sin(q) * stride, -Math.max(0, Math.cos(q)) * stride * 0.5, Math.cos(q) > 0 ? -0.15 + Math.sin(q) * -0.2 : 0];
  return { a: f(p), b: f(p + Math.PI) };
}

const BUILD = {
  alma: { head: -166, shoulder: -130, hip: -92, stride: 17, shirt: '#fbf9ff', shoe: '#f07aa6', height: 218, size: 1 },
  omer: { head: -141, shoulder: -104, hip: -57, stride: 24, shirt: '#a9bedb', shorts: '#2c2838', shoe: '#3f7fd6', height: 198, size: 1 },
  yanai: { head: -119, shoulder: -83, hip: -44, stride: 20, shirt: '#eadfc6', shorts: '#6f86a3', shoe: '#e2503f', height: 172, size: 1 },
};

function drawKid(c, id, s) {
  const b = BUILD[id];
  const { shoulder: sh, hip } = b;
  if (s.pose === 'crawl') return drawCrawl(c, b, s);
  if (s.pose === 'fall') {
    c.translate(0, -14);
    c.rotate(-1.35);
  }
  const bob = s.walk == null ? Math.sin(s.t * 2.4) * 0.9 : -Math.abs(Math.cos(s.walk)) * 3.5;
  const foot = feet(s, b.stride);
  const swing = s.walk == null ? 0 : Math.sin(s.walk);

  if (id !== 'alma') {
    for (const [key, hx] of [['b', 8], ['a', -8]]) {
      const [fx, fy, rot] = foot[key];
      const kneeX = (hx + fx) / 2 + (s.walk == null ? 1 : 6);
      const kneeY = (hip + fy) / 2;
      limb(c, [hx, hip + bob, kneeX, kneeY, fx, fy - 6], 9, SKIN);
      limb(c, [fx, fy - 12, fx, fy - 8], 9, '#fff');
      drawShoe(c, fx, fy, b.shoe, rot);
      limb(c, [hx, hip + 2 + bob, (hx + kneeX) / 2, hip * 0.72, lerp(hx, kneeX, 0.85), hip * 0.48], 17, b.shorts);
    }
  } else {
    for (const key of ['b', 'a']) {
      const [fx, fy, rot] = foot[key];
      limb(c, [fx * 0.9, -22, fx, fy - 6], 8, SKIN);
      drawShoe(c, fx, fy, b.shoe, rot);
    }
  }

  c.save();
  c.translate(0, bob);

  const talkLift = s.talk ? Math.sin(s.t * 8) * 4 : 0;
  let front = [-19 - swing * 20 - 6, hip + 8 - Math.abs(swing) * 6, -5];
  let back = [17 + swing * 18 + 5, hip + 8 - Math.abs(swing) * 6, 5];
  if (s.talk) back = [36, sh + 22 + talkLift, 4];
  if (s.pose === 'reach') back = [46, sh - 6, 2];
  if (s.pose === 'push') {
    back = [44, sh + 26, 2];
    front = [38, sh + 34, 8];
  }
  if (s.pose === 'up') {
    back = [28, sh - 48, 6];
    front = [-30, sh - 44, -6];
  }
  if (s.hold) back = [34, sh + 14 + talkLift, 6];
  if (s.spin != null) back = [34, sh - 2, 4];

  drawArm(c, 15, sh + 9, back[0], back[1], back[2], b.shirt, s.hold);
  limb(c, [1, sh + 4, 2, sh - 8], 12, SKIN_DARK);

  if (id === 'alma') drawSkirt(c, hip, foot, bob, s);
  else path(c, `M-18,${hip - 4} L-17,${hip + 9} C-6,${hip + 14} 6,${hip + 14} 17,${hip + 9} L18,${hip - 4}Z`, b.shorts);

  path(c, `M-12,${sh} C-21,${sh} -22,${sh + 6} -22,${sh + 16} L-19,${hip + 3} C-8,${hip + 8} 8,${hip + 8} 19,${hip + 3} L21,${sh + 16} C21,${sh + 5} 18,${sh} 12,${sh} Q1,${sh + 9} -12,${sh}Z`, b.shirt);
  c.save();
  c.globalAlpha = 0.2;
  path(c, `M-21,${sh + 12} L-18,${hip + 3} C-13,${hip + 6} -8,${hip + 6} -5,${hip + 6} C-12,${hip - 10} -13,${sh + 20} -11,${sh + 6}Z`, '#4b3b86', null);
  c.restore();
  SHIRTS[id](c, sh, hip, s);

  at(c, 2, b.head - sh + sh + (s.talk ? Math.sin(s.t * 10) * 1 : 0), () => HEADS[id](c, s), 1, 1, (s.tilt || 0) + (s.talk ? Math.sin(s.t * 5) * 0.03 : 0));
  drawArm(c, -15, sh + 10, front[0], front[1], front[2], b.shirt);
  if (s.spin != null) at(c, back[0] + 2, back[1] - 15, () => drawSpinner(c, s.spin, s.spinBlur), 0.95, 0.95);
  c.restore();
}

function drawSkirt(c, hip, foot, bob, s) {
  const left = Math.min(-23, Math.min(foot.a[0], foot.b[0]) - 10);
  const right = Math.max(24, Math.max(foot.a[0], foot.b[0]) + 11);
  const hem = -15 - bob;
  const sway = Math.sin(s.t * 2) * 1;
  const d = `M-18,${hip - 4} C-24,${hip + 24} ${left - 1},${hem - 34} ${left + sway},${hem} Q${(left + right) / 2},${hem + 8} ${right + sway},${hem} C${right + 1},${hem - 34} 24,${hip + 24} 18,${hip - 4}Z`;
  const p = new Path2D(d);
  c.save();
  c.fillStyle = '#1d1826';
  c.fill(p);
  c.clip(p);
  for (let y = hip + 4; y < hem + 8; y += 8.6) line(c, [-60, y - 2, 0, y + 6, 60, y - 2], '#f7f3ff', 2.5);
  c.globalAlpha = 0.28;
  c.fillStyle = lin(c, left, 0, right, 0, '#3a1e6a', 'rgba(58,30,106,0)', 'rgba(58,30,106,0)');
  c.fillRect(-60, hip - 6, 120, 110);
  c.restore();
  paint(c, null, INK, 2.5, p);
}

const SHIRTS = {
  alma(c, sh) {
    path(c, `M-9,${sh + 1} L2,${sh + 16} L11,${sh + 1}`, SKIN_DARK, INK, 2);
    line(c, [-9, sh + 34, -2, sh + 30, 4, sh + 33], '#c9c3de', 1.6);
  },
  omer(c, sh, hip, s) {
    at(c, 3, sh + 21, () => {
      c.font = '900 9px "Arial Black", Impact, sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#f6f1df';
      c.fillText('HERO', 0, 0);
      for (const [x, y] of [[-6, 8], [0, 12], [6, 8], [-3, 16], [5, 17]]) oval(c, x, y, 2.4, 1.7, '#2d2a3d', null, 0, x);
    }, s.face || 1, 1);
  },
  yanai(c, sh) {
    at(c, 4, sh + 26, () => {
      oval(c, 4, -5, 4, 4, '#f3b340', null);
      line(c, [0, 8, 2, 0, 0, -7], '#4a372c', 2);
      for (const a of [-2.8, -2.2, -1, -0.3, 0.3]) line(c, [0, -7, Math.cos(a) * 6, -7 + Math.sin(a) * 6 - 1, Math.cos(a) * 9, -6 + Math.sin(a) * 5 + 2], '#35513f', 2);
      line(c, [-7, 9, 0, 6, 8, 9], '#b98a4a', 2);
    });
  },
};

function drawCrawl(c, b, s) {
  const k = Math.sin(s.t * 14) * 4;
  oval(c, 0, -13, 20, 14, b.shorts);
  line(c, [0, -22, 1, -14, 0, -5], INK, 1.8);
  limb(c, [-10, -8, -17, 2, -15 + k, 4], 10, SKIN);
  limb(c, [10, -8, 17, 2, 15 + k, 4], 10, SKIN);
  for (const x of [-15 + k, 15 + k]) {
    path(c, `M${x - 7},12 C${x - 9},-2 ${x + 9},-2 ${x + 7},12 C${x + 4},18 ${x - 4},18 ${x - 7},12Z`, b.shoe);
    for (let i = 0; i < 3; i++) line(c, [x - 4, 4 + i * 4, x + 4, 4 + i * 4], '#7d2018', 1.6);
  }
}

function drawNegev(c, s) {
  const wave = s.talk ? Math.sin(s.t * 11) * 12 : Math.sin(s.t * 1.8) * 3;
  const cloth = '#ffd34e';
  limb(c, [16, -28, 40, -14, 55, -30 - wave], 14, cloth);
  at(c, 57, -34 - wave, () => {
    if (!s.bare) {
      limb(c, [0, 14, 2, -26], 3.5, '#f2f4f8');
      path(c, 'M-9,-50 C-7,-60 11,-60 12,-48 L11,-26 L-8,-26Z', '#fff', INK, 2.4);
      for (let i = 0; i < 3; i++) line(c, [-6, -46 + i * 7, 9, -45 + i * 7], '#8ed8ff', 3);
    }
    oval(c, 0, 1, 8, 7.5, BABY_SKIN);
  }, 1, 1, 0.14 + wave * 0.01);
  path(c, 'M-27,28 C-36,8 -28,-26 -14,-40 L15,-40 C29,-26 37,8 28,28Z', lin(c, -28, 0, 28, 0, '#f0b238', cloth, '#ffe68c'));
  for (const [x, y] of [[-18, -12], [19, -8], [-17, 10], [18, 13]]) {
    oval(c, x, y, 4.2, 3.2, '#fffbe8', null);
    oval(c, x + 3.2, y - 3.2, 2.6, 2.6, '#fffbe8', null);
    line(c, [x + 5.6, y - 3, x + 7.4, y - 2.6], '#ff9a3c', 1.8);
  }
  for (const y of [-22, -8, 6]) oval(c, 1, y, 2.5, 2.5, '#ff7f6e', INK, 1.2);
  limb(c, [-18, -28, -40, -14, -24 + wave * 0.2, -3], 14, cloth);
  oval(c, -22 + wave * 0.2, -2, 8, 7.5, BABY_SKIN);
  at(c, 0, -84, () => HEADS.negev(c, s), 1.24, 1.24, -0.05 + Math.sin(s.t * (s.talk ? 9 : 1.6)) * 0.035);
}

function drawDadHead(c, s) {
  drawEar(c, -24, 4, 6, 9);
  path(c, 'M-28,-10 C-30,-44 29,-46 30,-8 C31,10 27,28 16,36 C8,40 -2,40 -8,36 C-20,28 -27,12 -28,-10Z', lin(c, -30, -20, 30, 30, '#b87a54', '#dda074', '#e8b188'));
  c.save();
  c.globalAlpha = 0.34;
  path(c, 'M-25,8 C-18,12 -8,10 -4,12 C4,9 14,9 20,12 C26,10 28,8 29,4 C29,20 24,32 14,36 C4,40 -6,38 -12,33 C-20,26 -24,18 -25,8Z', '#3a2c38', null);
  c.restore();
  path(c, 'M-26,8 C-38,-30 -20,-53 6,-51 C28,-50 36,-28 30,-12 C28,-24 20,-31 8,-32 C-4,-29 -14,-30 -18,-18 C-20,-8 -22,0 -22,8Z', '#2f2329');
  line(c, [-25, -4, -27, -16, -20, -26], '#8d8790', 2.4);
  line(c, [-22, 0, -23, -10, -19, -18], '#8d8790', 1.6);
  line(c, [0, -44, 12, -46, 22, -36], '#5b4a50', 1.8);
  drawBrows(c, s.alarm ? -26 : -14, -5, 17, s.alarm ? 5 : -2, 4);
  if (s.alarm) {
    for (const x of [-4, 17]) {
      oval(c, x, -5, 9.5, 11.5, '#fffdf6', INK, 2.2);
      oval(c, x + 1, -4, 2.6, 2.6, '#150a10', null);
      line(c, [x - 8, -10, x - 4, -8], '#e7786f', 1);
      line(c, [x + 8, 0, x + 4, -1], '#e7786f', 1);
    }
  } else {
    line(c, [-12, -3, -4, 4, 4, -3], INK, 2.8);
    line(c, [10, -3, 18, 4, 25, -3], INK, 2.8);
  }
  path(c, 'M9,-4 C18,4 21,9 13,12 C8,13 5,11 5,9', '#dda074', '#8d4d33', 2.2);
  const m = s.mouth || 0;
  oval(c, 8, 24, 8 + m * 2, 4 + m * 7 + (s.alarm ? 5 : 0), '#6d1730', INK, 2.2);
  if (s.alarm || m > 0.4) path(c, 'M2,20 L14,20 L13,23 L3,23Z', '#fffdf3', null);
}

function drawDad(c, s) {
  const breathe = Math.sin(s.t * 1.7);
  const jeans = '#3f5f9c';
  const tee = '#83808f';
  limb(c, [700, 262, 770, 226, 838, 222], 21, jeans);
  limb(c, [700, 272, 770, 248, 846, 238], 21, jeans);
  at(c, 852, 214, () => {
    path(c, 'M-10,12 C-12,-6 -8,-24 4,-26 C14,-24 12,-8 10,12Z', '#e2503f');
    for (let i = 0; i < 3; i++) line(c, [-10, 6 - i * 9, 10, 6 - i * 9], '#ffe6a8', 3);
  }, 1, 1, 0.1);
  at(c, 872, 232, () => {
    path(c, 'M-10,12 C-12,-6 -8,-24 4,-26 C14,-24 12,-8 10,12Z', '#58b368');
    oval(c, 5, -23, 5, 5, SKIN, INK, 2);
    for (const [x, y] of [[-3, -8], [4, 0], [-4, 5]]) oval(c, x, y, 2, 2, '#fff', null);
  }, 1, 1, 0.22);

  if (s.alarm) {
    path(c, 'M560,276 C556,236 572,196 592,188 L640,188 C664,204 704,240 712,276Z', tee);
    const w = Math.sin(s.t * 26) * 5;
    limb(c, [588, 206, 556, 176, 548 + w, 132], 13, '#dda074');
    oval(c, 548 + w, 126, 10, 10, '#dda074');
    limb(c, [644, 206, 682, 176, 692 - w, 130], 13, '#dda074');
    oval(c, 692 - w, 124, 10, 10, '#dda074');
    limb(c, [590, 206, 570, 190], 20, tee);
    limb(c, [642, 206, 664, 190], 20, tee);
    at(c, 616, 150, () => drawDadHead(c, s), 1.12, 1.12, Math.sin(s.t * 22) * 0.05);
    return;
  }

  path(c, 'M470,276 C466,246 480,226 512,232 C536,238 548,256 544,278Z', '#ffe9b0');
  line(c, [486, 268, 492, 248, 508, 244], '#d6b76a', 2);
  path(c, `M560,276 C558,250 574,232 596,${226 - breathe} C622,${204 - breathe * 5} 668,${204 - breathe * 5} 690,232 C706,244 712,262 710,278Z`, tee);
  line(c, [602, 262, 640, 270, 684, 258], '#5f5c6e', 2);
  if (s.snack) at(c, 644, 196 - breathe * 4, () => drawItem(c, 'snack'), 1.05, 1.05, 0.3);
  limb(c, [590, 246, 606, 262 - breathe, 650, 226 - breathe * 4], 13, '#dda074');
  oval(c, 654, 224 - breathe * 4, 9, 8, '#dda074');
  limb(c, [582, 246, 592, 256, 606, 252], 19, tee);
  at(c, 532, 232, () => drawDadHead(c, { ...s, mouth: s.talk ? s.mouth : 0.35 + breathe * 0.35 }), 1.02, 1.02, -1.12 + breathe * 0.02);
}

function drawDadStanding(c, s) {
  const bob = s.walk == null ? Math.sin(s.t * 2) : -Math.abs(Math.cos(s.walk)) * 4;
  const foot = feet(s, 26);
  for (const [key, hx] of [['b', 10], ['a', -10]]) {
    const [fx, fy, rot] = foot[key];
    limb(c, [hx, -96 + bob, (hx + fx) / 2 + 4, -50, fx, fy - 8], 18, '#3f5f9c');
    drawShoe(c, fx, fy, key === 'a' ? '#e2503f' : '#58b368', rot);
  }
  c.save();
  c.translate(0, bob);
  drawArm(c, 24, -158, 58, -188 + Math.sin(s.t * 6) * 6, 8, '#83808f');
  limb(c, [2, -166, 2, -178], 16, '#b87a54');
  path(c, 'M-16,-170 C-30,-168 -32,-156 -32,-146 L-30,-92 C-10,-84 12,-84 32,-92 L31,-146 C31,-158 28,-168 16,-170 Q0,-160 -16,-170Z', '#83808f');
  at(c, 2, -204, () => {
    drawDadHead(c, { ...s, alarm: false });
    at(c, 1, 6, () => drawBucket(c), 1.02);
  }, 1.08);
  drawArm(c, -24, -156, -40, -104, -8, '#83808f');
  c.restore();
}

const SCRUBS = '#9cc0c6';
const SCRUBS_DARK = '#7a9fa7';
const MOM_HAIR = '#17131a';
const MOM_HAIR_SHINE = '#51465e';
const MOM_LOOKS = {
  a: { red: '#cf3a40', dark: '#8f2030', light: '#f0776c' },
  b: { red: '#b8222f', dark: '#7a1424', light: '#e45a5e' },
  c: { red: '#e23c3a', dark: '#a32030', light: '#ff9080' },
  d: { red: '#a51d34', dark: '#6c1022', light: '#d85a66' },
};
let MOM_LOOK = 'a';
const SCARF_BACK = 'M-33,-4 C-42,-40 -24,-64 3,-64 C30,-64 44,-40 35,-4 C30,-20 -28,-20 -33,-4Z';
const SCARF_BAND = 'M-33,-10 C-37,-40 -20,-59 2,-60 C24,-61 39,-40 35,-10 C29,-26 15,-35 2,-35 C-12,-35 -27,-26 -33,-10Z';
const SCARF_EDGE = 'M-33,-10 C-27,-26 -12,-35 2,-35 C15,-35 29,-26 35,-10 L35,-17 C29,-32 15,-41 2,-41 C-12,-41 -27,-32 -33,-17Z';

function drawTassel(c, x, y, rot, len, look) {
  at(c, x, y, () => {
    line(c, [0, 0, 0, len], INK, 3.6);
    for (const dx of [-2.4, 0, 2.4]) line(c, [0, len * 0.5, dx, len + 1], INK, 2.6);
    line(c, [0, 0, 0, len * 0.5], look.dark, 1.6);
    for (const dx of [-2.4, 0, 2.4]) line(c, [0, len * 0.5, dx, len + 1], look.light, 1.4);
    oval(c, 0, len * 0.5, 2, 1.7, look.red, null);
  }, 1, 1, rot);
}

function drawLace(c, d, look) {
  path(c, d, look.dark, INK, 2);
  c.save();
  c.clip(pathCache.get(d));
  for (let i = -130; i < 60; i += 4.2) {
    line(c, [i, -100, i + 100, 0], look.light, 1.1);
    line(c, [i + 100, -100, i, 0], look.light, 1.1);
  }
  c.restore();
  path(c, d, null, INK, 2);
}

function drawScarfFolds(c, look) {
  path(c, 'M-28,-22 C-18,-42 18,-44 30,-22', null, look.dark, 1.8);
  path(c, 'M-25,-36 C-12,-52 14,-54 28,-36', null, look.dark, 1.6);
  path(c, 'M-30,-30 C-24,-46 -12,-54 -2,-56', null, look.light, 1.6);
}

const MOM_HAIRLINE = [[-23, -27, 5], [-14, -31, 5.5], [-4, -33, 5.5], [7, -33, 5.5], [17, -31, 5.5], [27, -26, 5]];
const MOM_SCARVES = {
  a: {
    hair: [[-30, -15, 4.5], [-32, -6, 4], [33, -15, 4.5], [35, -6, 4]],
    top(c, look) {
      drawScarfFolds(c, look);
      path(c, 'M-20,-54 C-27,-72 -7,-85 8,-77 C18,-71 16,-57 4,-55Z', lin(c, -22, -80, 10, -54, look.light, look.red));
      path(c, 'M-2,-57 C-5,-77 22,-84 31,-69 C36,-59 25,-51 12,-53Z', lin(c, 0, -80, 30, -52, look.red, look.dark));
      path(c, 'M-5,-61 C-3,-71 10,-73 12,-63 C13,-56 -1,-53 -5,-61Z', look.dark);
      path(c, 'M-14,-60 C-12,-70 -4,-76 4,-74', null, look.dark, 1.6);
      path(c, 'M16,-74 C24,-72 28,-66 26,-58', null, look.dark, 1.6);
      drawLace(c, 'M-25,-58 C-15,-75 8,-84 29,-75 L28,-67 C10,-75 -8,-69 -20,-52Z', look);
      for (const [x, y, rot] of [[-22, -54, 0.5], [-14, -62, 0.35], [-4, -67, 0.2], [7, -70, 0.05], [18, -70, -0.1], [27, -68, -0.3]]) drawTassel(c, x, y, rot, 8, look);
    },
  },
  b: {
    hair: [[-30, -15, 4.5], [-33, -5, 4.5], [-34, 6, 4.5], [-33, 17, 4], [-30, 26, 3.5], [33, -15, 4.5]],
    top(c, look) {
      drawScarfFolds(c, look);
      path(c, 'M32,-42 C43,-34 43,-14 38,2 L31,0 C35,-14 35,-30 28,-38Z', lin(c, 30, 0, 42, 0, look.red, look.dark));
      for (const x of [31.5, 34.5, 37.5]) drawTassel(c, x, 0, 0, 10, look);
      drawLace(c, 'M-34,-28 C-30,-52 -8,-67 13,-65 L13,-57 C-6,-58 -22,-47 -28,-24Z', look);
      for (const [x, y, rot] of [[-30, -27, 0.3], [-24, -40, 0.4], [-14, -50, 0.5], [-2, -56, 0.5]]) drawTassel(c, x, y, rot, 8, look);
      path(c, 'M6,-58 C2,-74 24,-82 36,-70 C44,-60 38,-46 24,-44 C12,-43 8,-50 6,-58Z', lin(c, 6, -78, 38, -46, look.light, look.red, look.dark));
      oval(c, 22, -60, 10, 9, look.red, INK, 2, 0.4);
      oval(c, 22, -60, 5, 4.5, look.dark, INK, 1.6, 0.4);
      path(c, 'M10,-62 C12,-72 28,-76 34,-66', null, look.dark, 1.6);
      path(c, 'M12,-52 C20,-46 32,-50 35,-58', null, look.dark, 1.6);
    },
  },
  c: {
    hair: [[-30, -15, 4.5], [-33, -5, 4.5], [-33, 6, 4], [33, -15, 4.5], [35, -5, 4.5], [35, 6, 4]],
    top(c, look) {
      path(c, 'M-34,-14 C-35,-44 -10,-62 14,-77 C23,-82 27,-71 18,-65 C0,-53 -18,-40 -24,-14Z', lin(c, -34, -20, 20, -76, look.red, look.light));
      path(c, 'M36,-14 C37,-44 12,-62 -10,-77 C-19,-82 -23,-71 -14,-65 C2,-53 20,-40 26,-14Z', lin(c, 36, -20, -16, -76, look.dark, look.red));
      path(c, 'M-28,-30 C-18,-48 -2,-58 12,-68', null, look.dark, 1.6);
      path(c, 'M30,-30 C20,-48 4,-58 -8,-68', null, look.light, 1.6);
      oval(c, 2, -76, 16, 10, lin(c, -14, -84, 16, -68, look.light, look.red), INK, 2.5);
      path(c, 'M-8,-78 C-2,-84 8,-84 12,-76', null, look.dark, 1.6);
      path(c, 'M-4,-72 C2,-76 8,-76 10,-72', null, look.dark, 1.4);
      drawLace(c, SCARF_EDGE, look);
      for (const [x, y, rot] of [[-32, -13, 0.25], [-28, -20, 0.2], [34, -13, -0.25], [30, -20, -0.2]]) drawTassel(c, x, y, rot, 10, look);
    },
  },
  d: {
    hair: [[-30, -15, 4.5], [-32, -6, 4], [-31, 20, 4], [-27, 28, 3.5], [33, -15, 4.5], [35, -6, 4], [34, 12, 4], [32, 21, 3.5]],
    back(c, look) {
      oval(c, -27, -52, 14, 13, lin(c, -40, -64, -14, -40, look.light, look.red, look.dark), INK, 2.5);
      path(c, 'M-36,-56 C-30,-64 -20,-62 -18,-54', null, look.dark, 1.6);
    },
    top(c, look) {
      drawScarfFolds(c, look);
      drawLace(c, 'M-18,-37 C-12,-58 16,-58 22,-37 C10,-44 -6,-44 -18,-37Z', look);
      for (const [x, y, rot] of [[-38, -46, 0.25], [-34, -42, 0.15], [-30, -40, 0.05], [-26, -41, -0.05]]) drawTassel(c, x, y, rot, 12, look);
      path(c, 'M24,-52 C30,-60 40,-56 38,-48 C36,-42 28,-44 24,-52Z', look.red, INK, 2);
      for (const [x, y, rot] of [[35, -46, -0.3], [38, -49, -0.6]]) drawTassel(c, x, y, rot, 8, look);
    },
  },
};

function drawMomHead(c, s) {
  const look = MOM_LOOKS[MOM_LOOK];
  const scarf = MOM_SCARVES[MOM_LOOK];
  path(c, SCARF_BACK, look.dark);
  if (scarf.back) scarf.back(c, look);
  drawFace(c);
  curls(c, [...MOM_HAIRLINE, ...scarf.hair], MOM_HAIR, MOM_HAIR_SHINE);
  drawEar(c, -21, 4, 5, 7);
  oval(c, -21, 18, 4.5, 6.5, null, '#8a5a12', 3.4);
  oval(c, -21, 18, 4.5, 6.5, null, '#ffd15c', 1.8);
  path(c, SCARF_BAND, lin(c, -34, -56, 34, -12, look.light, look.red, look.dark));
  scarf.top(c, look);
  drawBrows(c, -17, -5, 17, 1.5, 3);
  drawEyes(c, s, { lash: true, rx: 6.6, ry: 7.4, rim: 1.4 });
  drawNose(c);
  drawMouth(c, { ...s, mouth: s.talk ? s.mouth : 0.25 }, { w: 13 });
}

function drawMom(c, s) {
  const bob = s.walk == null ? Math.sin(s.t * 2) * 0.8 : -Math.abs(Math.cos(s.walk)) * 3.5;
  const foot = feet(s, 22);
  for (const [key, hx] of [['b', 9], ['a', -9]]) {
    const [fx, fy, rot] = foot[key];
    limb(c, [hx, -92 + bob, (hx + fx) / 2 + 3, -48, fx, fy - 9], 19, SCRUBS);
    drawShoe(c, fx, fy, '#1f2536', rot);
  }
  c.save();
  c.translate(0, bob);
  const wave = s.talk ? Math.sin(s.t * 6) * 6 : 0;
  drawArm(c, 22, -152, s.talk ? 50 : 40, s.talk ? -176 + wave : -100, 7, SCRUBS);
  limb(c, [2, -162, 2, -176], 12, SKIN_DARK);
  path(c, 'M-17,-166 C-29,-164 -31,-152 -31,-142 L-30,-80 C-10,-74 12,-74 31,-80 L30,-142 C30,-154 27,-164 17,-166 L2,-146Z', lin(c, -30, 0, 30, 0, SCRUBS_DARK, SCRUBS, '#b4d4d8'));
  path(c, 'M-9,-166 L2,-146 L11,-166Z', SKIN, INK, 2);
  line(c, [-24, -104, -10, -104, -10, -92], SCRUBS_DARK, 2);
  line(c, [12, -104, 26, -104, 26, -92], SCRUBS_DARK, 2);
  line(c, [12, -142, 24, -142], SCRUBS_DARK, 2);
  oval(c, 14, -146, 4, 4, '#2f5fd0', INK, 1.6);
  line(c, [14, -142, 14, -136], '#9aa', 1.4);
  path(c, 'M8,-136 L22,-136 L22,-118 L8,-118Z', '#fffdf6', INK, 1.6);
  path(c, 'M8,-136 L22,-136 L22,-131 L8,-131Z', '#ff9b3d', null);
  oval(c, 12, -124, 2.6, 3, '#c9a07c', null);
  at(c, 2, -200, () => drawMomHead(c, s), 1.06);
  drawArm(c, -22, -150, -36, -98, -8, SCRUBS);
  c.restore();
}

function drawSpinner(c, angle = 0, blur = 0) {
  for (let i = 0; i < 3; i++) {
    const a = angle + (i * TAU) / 3;
    limb(c, [0, 0, Math.cos(a) * 14, Math.sin(a) * 14], 10, '#ff5fa2');
  }
  for (let i = 0; i < 3; i++) {
    const a = angle + (i * TAU) / 3;
    oval(c, Math.cos(a) * 15, Math.sin(a) * 15, 8.5, 8.5, '#ff5fa2', INK, 2.2);
    oval(c, Math.cos(a) * 15, Math.sin(a) * 15, 4.5, 4.5, '#ffe14d', INK, 1.4);
  }
  if (blur > 0) oval(c, 0, 0, 25, 25, `rgba(255,140,190,${blur * 0.55})`, null);
  oval(c, 0, 0, 7, 7, '#e9e6f5', INK, 2);
  oval(c, 0, 0, 2.6, 2.6, '#8a84a8', null);
}

const ITEMS = {
  spinner(c) {
    drawSpinner(c, 0.3);
  },
  phone(c) {
    at(c, 0, 0, () => {
      path(c, 'M-12,-21 Q-12,-25 -8,-25 L8,-25 Q12,-25 12,-21 L12,21 Q12,25 8,25 L-8,25 Q-12,25 -12,21Z', '#f0b9a6');
      path(c, 'M-8,-20 L8,-20 L8,19 L-8,19Z', lin(c, 0, -20, 0, 20, '#6e3bd1', '#ff7ab8'), INK, 1.8);
      oval(c, 0, -4, 4.5, 4.5, '#ffe14d', null);
      line(c, [-4, 10, 4, 10], '#fff', 2);
    }, 1, 1, 0.2);
  },
  ball(c) {
    oval(c, 0, 0, 21, 21, rad(c, -7, -8, 34, '#fff', '#f4f0ff', '#a89dc4'));
    poly(c, [0, -8, 8, -2, 5, 7, -5, 7, -8, -2], '#2c2838', INK, 1.5);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * TAU) / 5;
      line(c, [Math.cos(a) * 8, Math.sin(a) * 8, Math.cos(a) * 15, Math.sin(a) * 15], INK, 2);
      oval(c, Math.cos(a) * 18.5, Math.sin(a) * 18.5, 4, 2.6, '#2c2838', null, 0, a + Math.PI / 2);
    }
    oval(c, 0, 0, 21, 21, null, INK, 2.5);
  },
  snack(c) {
    path(c, 'M-18,-24 L-14,-21 L-9,-25 L-4,-21 L1,-25 L6,-21 L11,-25 L18,-22 C15,-8 15,8 19,23 L13,20 L8,24 L3,20 L-2,24 L-7,20 L-12,24 L-19,21 C-15,8 -15,-8 -18,-24Z', lin(c, -18, 0, 18, 0, '#d92f35', '#ff5b4e', '#c4212f'));
    path(c, 'M-15,-12 L15,-14 L15,0 L-15,2Z', '#ffe14d', INK, 1.6);
    c.font = '900 8.5px "Arial Black", Impact, sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#2b3fa8';
    at(c, 0, -3, () => c.fillText('BAMBA', 0, 0), 0.82, 1, -0.06);
    for (const [x, y, r] of [[-6, 11, 0.4], [3, 13, -0.5], [9, 9, 0.8]]) oval(c, x, y, 5.5, 3, '#eab45c', INK, 1.3, r);
    line(c, [-12, -17, -11, 0, -13, 15], 'rgba(255,255,255,.5)', 2);
  },
  shampoo(c) {
    path(c, 'M-12,-8 C-12,-14 12,-14 12,-8 L14,20 Q14,25 8,25 L-8,25 Q-14,25 -14,20Z', lin(c, -14, 0, 14, 0, '#49b65c', '#9bea7e', '#3f9f55'));
    path(c, 'M-6,-13 L-6,-18 L6,-18 L6,-13Z', '#fff');
    path(c, 'M-3,-18 L-3,-24 L13,-24 L13,-20 L4,-20 L4,-18Z', '#ffb13d', INK, 2);
    oval(c, 0, 6, 9, 9, '#fff', INK, 1.6);
    oval(c, -3, 4, 1.4, 2, INK, null);
    oval(c, 3, 4, 1.4, 2, INK, null);
    line(c, [-4, 9, 0, 13, 4, 9], INK, 1.6);
  },
  tooth(c) {
    path(c, 'M-14,-10 C-14,-22 -4,-20 0,-17 C4,-20 14,-22 14,-10 C14,0 10,4 9,16 C8,22 3,20 2,10 C1,6 -1,6 -2,10 C-3,20 -8,22 -9,16 C-10,4 -14,0 -14,-10Z', lin(c, 0, -20, 0, 20, '#fff', '#fff6dc', '#e8d6a8'));
    line(c, [-9, -12, -8, -16, -4, -15], '#fff', 2.5);
    line(c, [17, -17, 17, -23], '#ffe14d', 2);
    line(c, [14, -20, 20, -20], '#ffe14d', 2);
  },
  sandwich(c) {
    path(c, 'M-22,8 L-22,15 C-10,19 12,19 22,14 L22,7Z', '#dca35a');
    path(c, 'M-24,4 C-18,12 -14,2 -8,8 C-3,12 2,3 8,8 C14,12 18,3 24,5 L22,0 L-22,0Z', '#7fb848');
    path(c, 'M-22,-1 L22,-3 L22,2 L-22,4Z', '#ff9aa8', INK, 1.8);
    path(c, 'M-23,-2 C-24,-18 -8,-20 0,-19 C12,-20 24,-16 23,-3Z', '#eab76c');
    curls(c, [[-9, -14, 3.5], [-4, -16, 3], [9, -12, 4]], '#8fd0a0');
    line(c, [-10, -24, -8, -28, -10, -32], '#a6d35c', 2);
    line(c, [4, -25, 6, -29, 4, -33], '#a6d35c', 2);
  },
  duck(c) {
    path(c, 'M-20,4 C-24,-4 -18,-6 -10,-4 C-10,-20 14,-22 14,-8 C14,-4 12,-1 13,2 C20,16 -14,20 -20,4Z', lin(c, 0, -20, 0, 16, '#ffe86b', '#ffc21f'));
    path(c, 'M13,-9 L24,-7 L13,-3Z', '#ff8a2a', INK, 2);
    oval(c, 5, -10, 2.2, 2.8, INK, null);
    line(c, [-8, 4, 0, 10, 6, 3], '#c98a0c', 2);
  },
};

function drawItem(c, id) {
  ITEMS[id](c);
}
