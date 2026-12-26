const SKIN = '#efb487';
const SKIN_DARK = '#d18c62';
const HAIR_SHINE = '#6b3f3c';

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
    if (s.hypno) {
      oval(c, x, y, 8.4, 9.6, '#fff', INK, 1.8);
      c.save();
      c.translate(x, y);
      c.rotate(s.t * 7 * (x < 0 ? 1 : -1));
      c.beginPath();
      for (let a = 0; a < 13; a += 0.25) c.lineTo(Math.cos(a) * a * 0.6, Math.sin(a) * a * 0.6);
      paint(c, null, '#7a3fc0', 1.8);
      c.restore();
      continue;
    }
    if (s.blink) {
      path(c, `M${x - 7},${y + 2} C${x - 4},${y - 5} ${x + 4},${y - 5} ${x + 7},${y + 2}`, null, '#3b2019', 3);
      continue;
    }
    const px = x + 1.5 + (s.lookX || 0) * 1.4;
    oval(c, x, y, 8, 9.4, '#fff', INK, 1.8);
    oval(c, px, y + 1, 5.6, 5.6, '#3a2418', null);
    oval(c, px + 2, y - 1.5, 2, 2, '#fff', null);
  }
  path(c, 'M-22,-8.5 C-19,-11.5 -15,-11.5 -12,-9.5', null, '#8a5a48', 2.4);
  path(c, 'M14,-9.5 C17,-11.5 21,-11.5 24,-8.5', null, '#8a5a48', 2.4);
}

function drawBabySmile(c, s) {
  const open = s.mouth || 0;
  const deep = 31 + open * 5;
  const lips = new Path2D(`M-8,21 C-6,${deep} 10,${deep} 12,21 C4,24 -2,24 -8,21Z`);
  c.save();
  c.fillStyle = '#7a1f2e';
  c.fill(lips);
  c.clip(lips);
  oval(c, 2, deep - 4, 4.5, 2 + open * 2, '#e86a7a', null);
  c.restore();
  paint(c, null, INK, 1.8, lips);
}

function drawBabyCurls(c, sway) {
  curls(c, [[-38, -13, 6], [-43 + sway, -6, 4.8], [40, -13, 6], [45 + sway, -6, 4.8]], BABY_HAIR, BABY_CURL);
}

function drawRinglet(c) {
  path(c, 'M-4,-30 C8,-31 12,-23 6,-18 C1,-14 4,-9 8,-11 C10,-12.4 9,-15 6.6,-14.4', null, BABY_HAIR, 3);
}

const PORTRAIT_FACES = { alma: { x: 0, y: -2, width: 43 }, omer: { x: 0, y: -5, width: 43 }, yanai: { x: 1, y: -11, width: 62 } };

function drawPortraitHead(c, id, s) {
  const face = PORTRAIT_FACES[id];
  const k = PORTRAIT_FACES.omer.width / face.width;
  at(c, -face.x * k, PORTRAIT_FACES.omer.y - face.y * k, () => HEADS[id](c, s), k);
}

const HEADS = {
  alma(c, s) {
    at(c, 0, 0, () => drawAlmaHead(c, s), 0.6);
  },
  omer(c, s) {
    at(c, 0, 0, () => drawOmerHead(c, s), 0.6);
  },
  yanai(c, s) {
    at(c, 0.5, -6, () => drawYanaiHead(c, s), 0.606);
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
      oval(c, 1 + side * 42, 8, 6.5, 7.5, BABY_SKIN, INK, 1.8);
      oval(c, 1 + side * 42, 8.5, 3, 3.8, '#eda07c', null);
    }
    path(c, BABY_FACE, '#fbcfa8', null);
    path(c, 'M-39,0 C-42,14 -40,26 -29,31.5 C-20,37 -10,38 1,38 C-14,32 -26,20 -28,0Z', BABY_SKIN, null);
    path(c, BABY_FACE, null, INK, 2.2);
    oval(c, -27, 18, 7.5, 5.2, 'rgba(255,120,118,.42)', null);
    oval(c, 29, 18, 7.5, 5.2, 'rgba(255,120,118,.42)', null);
    if (s.bare) {
      path(c, `M-38,-5 C-46,-30 -28,-53 -5,-53 C-5,-60 3,-62 8,-57 C5,-57 5,-55 7,-53 C32,-52 48,-30 40,-5 ${fringe}`, BABY_HAIR, INK, 2);
      path(c, 'M-29,-29 C-25,-39 -17,-45 -8,-46', null, BABY_CURL, 2.6);
      path(c, 'M-22,-29 C-20,-34 -16,-38 -11,-39', null, BABY_CURL, 2);
    } else {
      path(c, `M-38,-5 C-39,-20 -34,-32 -28,-36 L30,-36 C36,-32 41,-20 40,-5 ${fringe}`, BABY_HAIR, INK, 2);
    }
    drawBabyEyes(c, s);
    path(c, 'M-0.8,13.6 C0.4,15.6 2.8,15.6 4,13.6', null, BABY_SOFT, 2.2);
    drawBabySmile(c, s);
    drawRinglet(c);
    if (!s.bare) at(c, 1, -16, () => drawBucket(c, s.foam), 0.9, 0.84, -0.07);
  },
};

const ALMA_HAIR = '#2b1a1f';
const ALMA_PONYTAIL = [[-46, -16, 16], [-56, 8, 17], [-60, 34, 16], [-56, 60, 15], [-68, 70, 9]];

function drawAlmaHead(c, s) {
  const sway = Math.sin(s.t * 2.2) * 1.5 + (s.walk == null ? 0 : Math.sin(s.walk) * 3);
  const tail = ALMA_PONYTAIL.map(([x, y, r], i) => [x + sway * i * 0.4, y, r]);
  for (const [x, y, r] of tail) oval(c, x, y, r + 3.5, r + 3.5, INK, null);
  for (const [x, y, r] of tail) oval(c, x, y, r, r, ALMA_HAIR, null);
  for (const [x, y] of tail.slice(1, 4)) path(c, `M${x - 8},${y - 6} Q${x - 2},${y - 12} ${x + 6},${y - 8}`, null, '#6e4c50', 2.4);
  oval(c, -46, -28, 5, 9, '#ff6fb0', INK, 2.4, 0.52);
  path(c, 'M-36,-2 C-38,-38 -16,-52 2,-50 C26,-48 38,-28 36,0 C34,28 22,50 0,50 C-24,50 -34,26 -36,-2Z', SKIN, INK, 3.2);
  path(c, 'M-35,2 C-33,28 -20,50 0,50 C-16,40 -25,22 -26,0Z', SKIN_DARK, null);
  oval(c, -35, 8, 6, 9, SKIN, INK, 2.4);
  path(c, 'M-40,8 C-48,-34 -22,-60 4,-58 C32,-56 46,-32 40,-2 C34,-22 20,-36 2,-36 C-16,-34 -26,-20 -28,-2 C-29,6 -35,12 -40,8Z', ALMA_HAIR, INK, 3);
  path(c, 'M-28,-40 Q-10,-52 14,-48 M-22,-32 Q-4,-42 20,-36', null, '#6e4c50', 2.4);
  path(c, 'M40,-2 C46,6 38,12 42,20 C46,26 40,30 42,36', null, ALMA_HAIR, 3.4);
  oval(c, -35, 24, 7, 7, null, INK, 5);
  oval(c, -35, 24, 7, 7, null, '#e3b23c', 2.6);
  for (const x of [-15, 17]) {
    if (s.blink) {
      line(c, [x - 7, -6, x, -2, x + 7, -6], INK, 2.6);
      continue;
    }
    oval(c, x, -6, 7, 6, '#fff', null);
    oval(c, x + 3 + (s.lookX || 0) * 2, -5 + (s.lookY || 0) * 2, 3.4, 3.4, INK, null);
    path(c, `M${x - 8},-9 Q${x},-14 ${x + 8},-9 L${x + 8},-11 Q${x},-16 ${x - 8},-11Z`, SKIN, INK, 2.6);
  }
  for (const x of [-16, 18]) {
    oval(c, x, -8, 17, 17, null, INK, 7);
    oval(c, x, -8, 17, 17, null, '#e3b23c', 3.6);
    line(c, [x - 7, -20, x - 2, -24], '#fff', 2.4);
  }
  path(c, 'M-24,-28 Q-15,-33 -6,-28 M8,-30 Q18,-35 27,-30', null, INK, 3.4);
  path(c, 'M3,8 Q11,16 3,19', null, INK, 2.4);
  const open = s.mouth || 0;
  if (open > 0.15) {
    const deep = 34 + open * 14;
    path(c, `M-14,28 Q2,34 18,22 C16,${deep - 6} 6,${deep} -2,${deep} C-8,${deep} -13,${deep - 8} -14,28Z`, '#7a1f2e', INK, 2.6);
    path(c, 'M-12,28.5 Q2,33.5 16,23.5 L15.5,27 Q2,36 -11,31.5Z', '#fffdf6', null);
  } else if (s.pout) {
    oval(c, 5, 28, 8, 6.5, '#e06478', INK, 2.6);
    line(c, [-1, 28, 11, 28], '#8f2030', 1.8);
  } else path(c, 'M-14,29 Q1,36 18,22', null, INK, 3);
  c.save();
  c.globalAlpha = 0.55;
  oval(c, -22, 20, 8, 4.5, '#f08a8a', null);
  oval(c, 28, 18, 6, 4, '#f08a8a', null);
  c.restore();
}

const OMER_HAIR = '#3a2420';

function drawOmerHead(c, s) {
  oval(c, -34, 7, 8, 11, SKIN, INK, 2.6);
  path(c, 'M-36,3 C-38,-27 -16,-41 4,-39 C28,-37 40,-17 36,5 C34,27 18,39 -2,39 C-22,39 -34,25 -36,3Z', SKIN, INK, 3.2);
  path(c, 'M-35,7 C-32,25 -20,39 -2,39 C-14,31 -24,21 -26,5Z', SKIN_DARK, null);
  path(c, 'M-40,7 C-52,-31 -28,-57 2,-55 C32,-53 50,-29 42,-1 L36,-15 L31,-9 L25,-23 L19,-13 L11,-25 L6,-15 L-3,-27 L-8,-17 L-16,-27 L-20,-15 L-28,-21 L-30,-7 C-34,-5 -37,1 -40,7Z', OMER_HAIR, INK, 3);
  path(c, 'M-30,-31 Q-16,-45 6,-45 M4,-47 Q26,-45 36,-29 M-20,-25 Q-8,-35 8,-35', null, '#6e4c50', 2.4);
  drawKippah(c, -4, -51, -0.14, 0.85);
  for (const [x, y, rx, ry, r, px] of [[-8, -3, 8.5, 10.5, 4, 5], [17, -6, 10, 12.5, 4.6, 6]]) {
    if (s.blink) {
      line(c, [x - rx, y, x, y + 5, x + rx, y], INK, 3);
      continue;
    }
    oval(c, x, y, rx, ry, '#fff', INK, 2.2);
    const cx = x + px + (s.lookX || 0) * 2;
    const cy = y + (s.lookY || 0) * 2;
    oval(c, cx, cy, r, r, INK, null);
    oval(c, cx + 1.5, cy - 2, r * 0.3, r * 0.3, '#fff', null);
  }
  path(c, 'M-17,-16 Q-9,-21 -1,-17 M9,-20 Q18,-25 28,-21', null, INK, 3.6);
  path(c, 'M4,1 Q18,7 6,11', null, INK, 2.4);
  if (s.pout) {
    oval(c, 8, 20, 8, 6.5, '#e06478', INK, 2.6);
    line(c, [2, 20, 14, 20], '#8f2030', 1.8);
  } else {
    const deep = 36 + (s.mouth || 0) * 14;
    const mouth = new Path2D(`M-22,17 C-18,${deep} 22,${deep + 2} 32,11 C14,21 -4,21 -22,17Z`);
    c.save();
    c.fillStyle = '#7a1f2e';
    c.fill(mouth);
    c.clip(mouth);
    oval(c, 6, deep - 3, 8, 3.5, '#e86a7a', null);
    path(c, 'M-20,18 C-4,23 16,23 31,13 L29,20 C14,28 -4,28 -18,24Z', '#fffdf6', null);
    c.restore();
    paint(c, null, INK, 2.8, mouth);
  }
  for (const [x, y] of [[-14, 9], [-9, 12], [-18, 13], [23, 9], [28, 12]]) oval(c, x, y, 1.3, 1.3, '#7a3e2c', null);
}

const YANAI_HAIR = '#3d2220';
const YANAI_CURLS = [[-32, -42, 14], [-14, -54, 15], [4, -58, 15], [22, -54, 14], [38, -42, 13], [-42, -26, 10], [46, -26, 10]];
const YANAI_EYES = [{ x: -17, y: 4, rx: 10, ry: 12, r: 5, px: 4, py: -5 }, { x: 20, y: 1, rx: 12.5, ry: 14.5, r: 6, px: 6, py: -6 }];

function drawYanaiHead(c, s) {
  for (const side of [-1, 1]) {
    oval(c, side * 51, 10, 12, 16, SKIN, INK, 3);
    path(c, `M${side * 52},2 Q${side * 58},10 ${side * 52},18`, null, SKIN_DARK, 3);
  }
  path(c, 'M-50,0 C-52,-46 -24,-58 2,-56 C32,-54 54,-34 52,2 C50,36 28,58 0,58 C-28,58 -48,36 -50,0Z', SKIN, INK, 3.4);
  path(c, 'M-49,6 C-46,36 -26,58 0,58 C-18,48 -34,30 -36,4Z', SKIN_DARK, null);
  for (const [x, y, r] of YANAI_CURLS) oval(c, x, y, r + 3.5, r + 3.5, INK, null);
  for (const [x, y, r] of YANAI_CURLS) oval(c, x, y, r, r, YANAI_HAIR, null);
  path(c, 'M-22,-62 Q-14,-68 -6,-64 M-2,-68 Q6,-72 14,-68 M-38,-48 Q-32,-52 -26,-48', null, HAIR_SHINE, 2.4);
  drawKippah(c, 44, -58, 0.56, 1);
  for (const e of YANAI_EYES) {
    if (s.blink) {
      line(c, [e.x - e.rx, e.y, e.x, e.y + 6, e.x + e.rx, e.y], INK, 3.6);
      continue;
    }
    oval(c, e.x, e.y, e.rx, e.ry, '#fffdf6', INK, 2.4);
    const px = e.x + e.px + (s.lookX || 0) * 3;
    const py = e.y + e.py + (s.lookY || 0) * 3;
    c.save();
    c.beginPath();
    c.ellipse(e.x, e.y, e.rx, e.ry, 0, 0, TAU);
    c.clip();
    oval(c, px, py, e.r, e.r, '#1a0c12', null);
    oval(c, px + e.r * 0.35, py - e.r * 0.4, e.r * 0.3, e.r * 0.3, '#fff', null);
    c.restore();
  }
  if (s.fierce) path(c, 'M-32,-24 L-6,-12 M8,-13 L36,-28', null, INK, 4.4);
  else path(c, 'M-30,-14 Q-20,-22 -8,-16 M10,-18 Q22,-26 34,-18', null, INK, 3.6);
  oval(c, 2, 20, 6, 4.5, SKIN, INK, 2.2);
  if (s.fierce) drawYanaiRoar(c, s.mouth || 0);
  else drawYanaiGrin(c, s.mouth || 0);
  if (s.tongue) {
    const end = 46 + 20 * s.tongue;
    path(c, `M-6,44 C-9,${end} 15,${end} 12,44Z`, '#e86a7a', INK, 2.4);
    line(c, [3, 47, 3, end - 8], '#c84a5a', 1.6);
  }
  c.save();
  c.globalAlpha = 0.55;
  oval(c, -32, 24, 8, 4.5, '#f08a8a', null);
  oval(c, 38, 20, 7, 4, '#f08a8a', null);
  c.restore();
}

function drawYanaiGrin(c, open) {
  const deep = 54 + open * 14;
  const mouth = new Path2D(`M-32,28 C-24,${deep} 30,${deep} 38,24 C18,36 -12,36 -32,28Z`);
  c.save();
  c.fillStyle = '#7a1f2e';
  c.fill(mouth);
  c.clip(mouth);
  oval(c, 4, deep - 11, 11, 4 + open * 3, '#e86a7a', null);
  path(c, 'M-30,29 C-12,36 18,36 37,25 L35,33 C18,43 -12,43 -28,36Z', '#fffdf6', null);
  c.fillStyle = '#7a1f2e';
  c.fillRect(-1, 30, 8, 12);
  c.restore();
  paint(c, null, INK, 3, mouth);
}

function drawYanaiRoar(c, open) {
  const deep = 46 + open * 18;
  const mouth = new Path2D(`M-30,28 C-26,${deep} 32,${deep} 36,24 C16,34 -12,34 -30,28Z`);
  c.save();
  c.fillStyle = '#5a1020';
  c.fill(mouth);
  c.clip(mouth);
  oval(c, 4, deep - 6, 12, 5, '#e86a7a', null);
  c.fillStyle = '#fffdf6';
  for (let x = -26; x < 34; x += 9) {
    c.beginPath();
    c.moveTo(x, 24);
    c.lineTo(x + 9, 24);
    c.lineTo(x + 4.5, 36);
    c.fill();
  }
  c.restore();
  paint(c, null, INK, 3, mouth);
}

const YANAI_DINO = 'M-24,10 C-26,-2 -14,-8 -2,-4 L2,-16 C2,-24 14,-26 16,-18 C18,-12 12,-8 6,-9 L6,0 C14,0 20,4 26,10 C18,8 14,8 12,9 C6,14 -16,16 -24,10Z';

function drawBucket(c, foam) {
  path(c, 'M-44,-18 L-35,-70 L-35,-84 L-21,-86 L-20,-75 L-8,-76 L-8,-88 L9,-88 L9,-76 L21,-75 L22,-86 L36,-83 L35,-70 L45,-19Z', '#2fbbd2', INK, 2.4);
  path(c, 'M-44,-18 L-35,-70 L-35,-84 L-21,-86 L-20,-75 L-24,-75 L-28,-20Z', '#1a93ad', null);
  path(c, 'M-14,-21 L-13,-48 C-12,-65 14,-65 15,-48 L16,-21Z', 'rgba(14,127,153,.55)', INK, 1.6);
  line(c, [-31, -64, -28, -44, -33, -28], 'rgba(255,255,255,.65)', 3);
  path(c, 'M-52,-17 C-52,-27 52,-29 52,-19 C52,-9 -52,-6 -52,-17Z', '#6fe4f2', INK, 2.4);
  if (foam) {
    const blobs = [[-34, -30, 9], [-22, -24, 11], [-6, -28, 12], [12, -25, 11], [28, -29, 10], [40, -23, 8], [-44, -20, 7], [-18, -84, 9], [0, -90, 11], [16, -85, 9], [30, -60, 7], [-30, -52, 6]];
    for (const [x, y, r] of blobs) oval(c, x, y, r, r, '#b9e6f2', '#7fb9cf', 3);
    for (const [x, y, r] of blobs) oval(c, x - 1, y - 1, r - 1, r - 1, '#f6fdff', null);
  }
}

function drawArm(c, sx, sy, hx, hy, bend, shirt, hold, sleeve = 0.42) {
  const mx = (sx + hx) / 2 + bend;
  const my = (sy + hy) / 2 + Math.abs(bend) * 0.3;
  limb(c, [sx, sy, mx, my, hx, hy], 8, SKIN);
  oval(c, hx, hy, 5.6, 5.6, SKIN, INK, 2.4);
  oval(c, hx - (hx - mx) * 0.12, hy - (hy - my) * 0.12, 4.2, 4.2, SKIN, null);
  if (hold) at(c, hx + 4, hy - 8, () => drawItem(c, hold), 0.6);
  const t = sleeve;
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
  alma: { head: -183, shoulder: -145, hip: -94, stride: 17, shirt: '#fbf9ff', shoe: '#f07aa6', height: 218, size: 1, sleeve: 0.3, eyes: [-9, 10] },
  omer: { head: -164, shoulder: -137, hip: -89, stride: 24, shirt: '#8fb8e8', shorts: '#2e3350', shoe: '#3d6fd6', height: 198, size: 1, sleeve: 0.3, pants: true, eyes: [-5, 10] },
  yanai: { head: -119, shoulder: -83, hip: -44, stride: 20, shirt: '#efe6cf', shorts: '#6e8fb0', shoe: '#e2503f', height: 172, size: 1, sleeve: 0.26, eyes: [-10, 13] },
};

function drawKid(c, id, s) {
  const b = BUILD[id];
  const { shoulder: sh, hip } = b;
  if (s.pose === 'crawl') return drawCrawl(c, b, s);
  if (s.pose === 'fall') {
    c.translate(0, -14);
    c.rotate(-1.35);
  }
  const move = s.idle == null ? null : IDLE_MOVES[id][s.idleMove](s.idle, b);
  if (move) {
    c.translate(move.x || 0, move.y || 0);
    c.rotate(move.rot || 0);
    if (move.flip != null) c.scale(move.flip, 1);
  }
  const bob = s.walk == null ? Math.sin(s.t * 2.4) * 0.9 : -Math.abs(Math.cos(s.walk)) * 3.5;
  const foot = move && move.feet ? move.feet : feet(s, b.stride);
  if (move && move.dust) drawDust(c, move.dust, s.t);
  const swing = s.walk == null ? 0 : Math.sin(s.walk);

  if (id !== 'alma') {
    for (const [key, hx] of [['b', 8], ['a', -8]]) {
      const [fx, fy, rot] = foot[key];
      const kneeX = (hx + fx) / 2 + (s.walk == null ? 1 : 6);
      const kneeY = (hip + fy) / 2;
      limb(c, [hx, hip + bob, kneeX, kneeY, fx, fy - 6], b.pants ? 13 : 9, b.pants ? b.shorts : SKIN);
      if (!b.pants) limb(c, [fx, fy - 12, fx, fy - 8], 9, '#fff');
      if (s.socks) path(c, `M${fx - 8},${fy} C${fx - 10},${fy - 12} ${fx + 2},${fy - 13} ${fx + 5},${fy - 8} C${fx + 12},${fy - 7} ${fx + 15},${fy - 3} ${fx + 13},${fy + 1}Z`, '#f4f0ff', INK, 2.4);
      else drawShoe(c, fx, fy, b.shoe, rot);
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
  if (s.pose === 'talkie') back = [24, sh - 24, 3];
  if (s.pose === 'eat') back = [22, sh - 30 + Math.sin(s.t * 14) * 4, 3];
  if (s.pose === 'poke') back = [40 + Math.sin(s.t * 16) * 5, sh - 66 - Math.sin(s.t * 16) * 5, 2];
  if (s.pose === 'climb') {
    const reach = Math.sin(s.t * 9) * 12;
    back = [24, sh - 46 + reach, 6];
    front = [-26, sh - 46 - reach, -6];
  }
  if (s.spin != null) back = [34, sh - 2, 4];
  if (move) {
    back = blendArm(back, move.back, move.blend);
    front = blendArm(front, move.front, move.blend);
  }

  drawArm(c, 15, sh + 9, back[0], back[1], back[2], b.shirt, move && 'hold' in move ? move.hold : s.hold, b.sleeve);
  limb(c, [1, sh + 4, 2, sh - 8], 12, SKIN_DARK);

  if (id === 'alma') drawSkirt(c, hip, foot, bob, s);
  else path(c, `M-18,${hip - 4} L-17,${hip + 9} C-6,${hip + 14} 6,${hip + 14} 17,${hip + 9} L18,${hip - 4}Z`, b.shorts);

  path(c, `M-12,${sh} C-21,${sh} -22,${sh + 6} -22,${sh + 16} L-19,${hip + 3} C-8,${hip + 8} 8,${hip + 8} 19,${hip + 3} L21,${sh + 16} C21,${sh + 5} 18,${sh} 12,${sh} Q1,${sh + 9} -12,${sh}Z`, b.shirt);
  c.save();
  c.globalAlpha = 0.2;
  path(c, `M-21,${sh + 12} L-18,${hip + 3} C-13,${hip + 6} -8,${hip + 6} -5,${hip + 6} C-12,${hip - 10} -13,${sh + 20} -11,${sh + 6}Z`, '#4b3b86', null);
  c.restore();
  SHIRTS[id](c, sh, hip, s);
  if (s.crumbs) for (const [x, y] of [[-9, sh + 18], [7, sh + 26], [-2, sh + 38], [12, sh + 12], [-14, sh + 32]]) oval(c, x, y, 2.4, 2, '#f2d27a', INK, 0.8);

  const face = move ? { ...s, mouth: move.mouth ?? s.mouth, lookX: move.lookX ?? s.lookX, lookY: move.lookY ?? s.lookY, tongue: move.tongue, pout: move.pout, fierce: move.fierce } : s;
  at(c, 2, b.head - sh + sh + (s.talk ? Math.sin(s.t * 10) * 1 : 0), () => HEADS[id](c, face), 1, 1, (s.tilt || 0) + (move ? move.tilt || 0 : 0) + (s.talk ? Math.sin(s.t * 5) * 0.03 : 0));
  if (move && move.book) at(c, move.book.x, move.book.y, () => drawReadingBook(c, move.book.open), move.book.size, move.book.size);
  drawArm(c, -15, sh + 10, front[0], front[1], front[2], b.shirt, null, b.sleeve);
  if (move && move.stars) drawDizzyStars(c, b.head - 44, move.stars, s.t);
  if (move && move.swirl) drawSwirl(c, b, move.swirl, s.t);
  if (move && move.shout) drawShout(c, 84, b.head - 34, move.shout, s.t);
  if (move && move.claws) {
    drawClaws(c, back[0], back[1]);
    drawClaws(c, front[0], front[1]);
  }
  if (move && move.balls) {
    for (const [x, y, color] of move.balls) {
      oval(c, x, y, 7.5, 7.5, color, INK, 2.2);
      oval(c, x - 2.5, y - 2.5, 2.2, 1.6, 'rgba(255,255,255,.6)', null);
    }
  }
  if (move && move.peace) {
    drawPeace(c, back[0], back[1], 1);
    drawPeace(c, front[0], front[1], -1);
  }
  if (s.spin != null) at(c, back[0] + 2, back[1] - 15, () => drawSpinner(c, s.spin, s.spinBlur), 0.95, 0.95);
  c.restore();
}

function drawSkirt(c, hip, foot, bob, s) {
  const left = Math.min(-29, Math.min(foot.a[0], foot.b[0]) - 12);
  const right = Math.max(30, Math.max(foot.a[0], foot.b[0]) + 13);
  const hem = -15 - bob;
  const sway = Math.sin(s.t * 2) * 1;
  const d = `M-19,${hip - 4} C-27,${hip + 24} ${left - 1},${hem - 34} ${left + sway},${hem} Q${(left + right) / 2},${hem + 8} ${right + sway},${hem} C${right + 1},${hem - 34} 27,${hip + 24} 19,${hip - 4}Z`;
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

const IDLE_AFTER = [30, 40];
const IDLE_LENGTH = 6.5;

function idleBlend(t) {
  return clamp(t / 0.35, 0, 1) * clamp((IDLE_LENGTH - 0.2 - t) / 0.35, 0, 1);
}

function blendArm(rest, goal, k) {
  if (!goal) return rest;
  return rest.map((v, i) => lerp(v, goal[i], k));
}

const span = (t, from, to) => clamp((t - from) / (to - from), 0, 1);

const IDLE_MOVES = {
  yanai: {
    hop(t, b) {
      const k = idleBlend(t);
      return {
        blend: k,
        y: -Math.abs(Math.sin(t * Math.PI * 2.2)) * 16 * k,
        feet: { a: [lerp(-9, -3, k), -24 * k, 0.6 * k], b: [8, 0, 0] },
        back: [40, b.shoulder + 2, 8],
        front: [-38, b.shoulder, -8],
        mouth: 0.5 * k,
        tongue: k,
      };
    },
    dizzy(t, b) {
      const k = idleBlend(t);
      const spinning = t < 3;
      const angle = spinning ? t * 16 + t * t * 6 : 0;
      const wobble = spinning ? 0 : Math.sin(t * 5) * k;
      return {
        blend: k,
        flip: spinning && Math.cos(angle) < 0 ? -1 : 1,
        swirl: spinning ? span(t, 0, 0.6) * (1 - span(t, 2.6, 3)) : 0,
        rot: wobble * 0.16,
        x: wobble * 6,
        back: spinning ? [46, b.shoulder - 4, 6] : [36, b.shoulder + 10 + wobble * 6, 10],
        front: spinning ? [-40, b.shoulder - 4, -6] : [-34, b.shoulder + 12 - wobble * 6, -10],
        mouth: spinning ? 0.6 : 0.35 * k,
        lookX: spinning ? 0 : Math.sin(t * 7) * 1.3,
        lookY: spinning ? 0 : Math.cos(t * 7) * 1.3,
        stars: spinning ? 0 : k,
      };
    },
    rex(t, b) {
      const k = idleBlend(t);
      const stomping = t < 3.8 ? k : 0;
      const step = Math.sin(t * Math.PI / 0.45);
      const roar = span(t, 3.8, 4.2) * (1 - span(t, 5.8, 6.2));
      return {
        blend: k,
        x: step * 4 * stomping,
        rot: (step * 0.06 * stomping) + roar * 0.28,
        feet: { a: [-12, -16 * Math.max(0, step) * stomping, 0], b: [12, -16 * Math.max(0, -step) * stomping, 0] },
        back: [30, b.shoulder + 14, -14],
        front: [22, b.shoulder + 18, -14],
        mouth: Math.max(0.3 * k, roar),
        claws: k > 0.5,
        fierce: k > 0.3,
        shout: roar > 0.3 ? { text: 'GRRR!', amount: roar } : null,
      };
    },
  },
  omer: {
    juggle(t, b) {
      const k = idleBlend(t);
      const beat = 0.42;
      const hand = b.shoulder + 14;
      const left = -50;
      const right = 56;
      const wave = side => Math.sin(t / beat * Math.PI + (side > 0 ? 0 : Math.PI));
      const balls = ['#e2503f', '#ffd23e', '#3f8fd6'].map((color, i) => {
        const phase = (t / beat + i) % 3;
        const fromLeft = phase < 1.5;
        const q = (fromLeft ? phase : phase - 1.5) / 1.5;
        const [from, to] = fromLeft ? [left, right] : [right, left];
        return [lerp(from, to, q), hand - 8 - Math.sin(q * Math.PI) * 90, color];
      });
      return {
        blend: k,
        back: [right + wave(1) * 4, hand + Math.abs(wave(1)) * 6, 14],
        front: [left + wave(-1) * 4, hand + Math.abs(wave(-1)) * 6, -14],
        lookY: -1.2 * k,
        mouth: 0.25 * k,
        balls: k > 0.4 ? balls : null,
      };
    },
    sprint(t, b) {
      const k = idleBlend(t);
      const sh = b.shoulder;
      const running = span(t, 0.2, 0.5) * (1 - span(t, 4.2, 4.5));
      const proud = span(t, 4.3, 4.7) * k;
      if (running > 0) {
        const pump = Math.sin(t * 16);
        return {
          blend: running,
          y: -Math.abs(Math.cos(t * 16)) * 6 * running,
          feet: { a: [-8, -28 * Math.max(0, pump) * running, 0], b: [10, -28 * Math.max(0, -pump) * running, 0] },
          back: [28 + pump * 8, sh + 22 - pump * 14, 16],
          front: [-4 - pump * 8, sh + 22 + pump * 14, -16],
          mouth: 0.35,
          dust: running,
        };
      }
      return {
        blend: proud,
        tilt: -0.08 * proud,
        feet: { a: [-16, 0, 0], b: [16, 0, 0] },
        back: [20, b.hip - 2, 24],
        front: [-18, b.hip - 2, -24],
        lookY: -0.6 * proud,
        mouth: 0.15,
      };
    },
    karate(t, b) {
      const k = idleBlend(t);
      const sh = b.shoulder;
      const guard = { back: [30, sh + 30, 22], front: [12, sh + 24, -22] };
      const chop = q => [lerp(26, 58, q), lerp(sh - 44, sh + 6, q), lerp(30, 4, q)];
      const hit1 = span(t, 0.9, 1.1) * (1 - span(t, 1.4, 1.6));
      const hit2 = span(t, 1.8, 2.0) * (1 - span(t, 2.3, 2.5));
      const kick = span(t, 2.9, 3.1) * (1 - span(t, 3.6, 3.8));
      const bow = span(t, 4.3, 4.7) * (1 - span(t, 5.5, 5.9));
      let back = guard.back;
      let front = guard.front;
      if (t > 0.6 && t < 1.6) back = chop(span(t, 0.9, 1.05));
      if (t > 1.5 && t < 2.5) front = [lerp(20, 54, span(t, 1.8, 1.95)), lerp(sh - 40, sh + 10, span(t, 1.8, 1.95)), lerp(-30, -6, span(t, 1.8, 1.95))];
      if (t > 1.0 && t < 1.6) back = blendArm(back, guard.back, span(t, 1.4, 1.6));
      if (t > 2.2 && t < 2.5) front = blendArm(front, guard.front, span(t, 2.3, 2.5));
      if (bow > 0) {
        back = blendArm(back, [8, b.hip + 4, 6], bow);
        front = blendArm(front, [-6, b.hip + 4, -6], bow);
      }
      const stance = 1 - bow;
      return {
        blend: k,
        rot: 0.12 * bow - 0.1 * kick,
        tilt: 0.3 * bow,
        y: -6 * kick,
        feet: {
          a: [lerp(-18 * stance - 9 * bow, 44, kick), lerp(0, -38, kick), lerp(0, -0.8, kick)],
          b: [18 * stance + 9 * bow, 0, 0],
        },
        back,
        front,
        mouth: Math.max(hit1, hit2, kick) * 0.8,
        lookY: bow * 1.2,
        shout: kick > 0.3 ? { text: 'HI-YA!', amount: kick } : null,
      };
    },
  },
  alma: {
    pose(t, b) {
      const k = idleBlend(t);
      const dance = t > 2.2 ? Math.sin((t - 2.2) * Math.PI * 2) : 0;
      const step = t > 2.2 ? k : 0;
      return {
        blend: k,
        x: dance * 7 * step,
        rot: (dance * 0.05 - 0.03) * k,
        tilt: 0.1 * k,
        feet: { a: [-15, -8 * Math.max(0, dance) * step, -0.25 * k], b: [13, -8 * Math.max(0, -dance) * step, 0.25 * k] },
        back: [46, b.shoulder - 12 + dance * 6 * step, 18],
        front: [-42, b.shoulder - 14 - dance * 6 * step, -18],
        pout: k > 0.5,
        peace: k > 0.6,
      };
    },
    book(t, b) {
      const k = idleBlend(t);
      const pocket = [20, b.hip + 4];
      const face = [14, b.head + 4];
      const chest = [16, b.shoulder + 16];
      const pick = (from, to, q) => [lerp(from[0], to[0], q), lerp(from[1], to[1], q)];
      let at = pocket;
      let size = 0.4;
      if (t < 0.7) {
        const q = span(t, 0.1, 0.7);
        at = pick(pocket, face, q);
        size = lerp(0.4, 1.35, q);
      } else if (t < 4.2) {
        at = [face[0], face[1] + Math.sin(t * 2) * 2];
        size = 1.35;
      } else if (t < 5.2) {
        const q = span(t, 4.2, 4.35);
        at = pick(face, chest, q);
        size = lerp(1.35, 1, q);
      } else {
        const q = span(t, 5.2, 5.9);
        at = pick(chest, pocket, q);
        size = lerp(1, 0.3, q);
      }
      const shown = t > 0.1 && t < 5.9;
      return {
        blend: k,
        y: -8 * span(t, 4.2, 4.3) * (1 - span(t, 4.45, 4.6)),
        back: [at[0] + 22 * size, at[1] + 8, 10],
        front: [at[0] - 20 * size, at[1] + 10, -8],
        lookX: 0.3,
        lookY: -0.2,
        mouth: span(t, 4.2, 4.35) * (1 - span(t, 5.2, 5.6)),
        book: shown ? { open: t < 4.2, size, x: at[0], y: at[1] } : null,
      };
    },
    phone(t, b) {
      const k = idleBlend(t);
      const sh = b.shoulder;
      const look = t < 0.7 ? -1.4 : t < 1.4 ? 1.4 : 0;
      const using = t >= 1.4 && t < 4.2;
      const startled = span(t, 4.2, 4.35) * (1 - span(t, 4.5, 4.8));
      const hidden = t >= 4.2;
      const tap = using && Math.sin(t * 16) > 0.4 ? 3 : 0;
      return {
        blend: k,
        y: -12 * startled,
        back: hidden ? [-4, b.hip - 6, -6] : using ? [24, sh + 8 + tap, 10] : [18, b.hip + 2, 4],
        front: using ? [10, sh + 14, -6] : null,
        hold: using ? 'phone' : null,
        lookX: using ? 0.6 : look,
        lookY: using ? 1.2 : hidden ? -1.4 * (1 - startled) : 0,
        mouth: startled ? 1 : using ? 0.1 : 0,
        pout: hidden && startled < 0.2,
      };
    },
  },
};

function drawDust(c, amount, t) {
  c.save();
  c.globalAlpha = 0.5 * amount;
  for (let i = 0; i < 3; i++) {
    const q = (t * 2.5 + i / 3) % 1;
    oval(c, -18 - q * 30, -4 - q * 10, 5 + q * 7, 3 + q * 4, '#e8dcc8', null);
  }
  c.restore();
}

function drawSwirl(c, b, amount, t) {
  c.save();
  c.globalAlpha = 0.75 * amount;
  for (const [y, r] of [[b.shoulder + 4, 48], [b.hip - 4, 40], [-14, 30]]) {
    const start = (t * 14) % TAU;
    c.beginPath();
    c.ellipse(0, y, r, 10, 0, start, start + 2.4);
    c.strokeStyle = INK;
    c.lineWidth = 3.5;
    c.lineCap = 'round';
    c.stroke();
  }
  c.restore();
}

function drawShout(c, x, y, { text, amount }, t) {
  at(c, x + Math.sin(t * 40) * 1.5, y, () => {
    if (c.getTransform().a < 0) c.scale(-1, 1);
    c.font = `bold ${Math.round(20 + amount * 8)}px ${FONT}`;
    c.textAlign = 'center';
    c.lineJoin = 'round';
    c.lineWidth = 5;
    c.strokeStyle = '#fff6dc';
    c.strokeText(text, 0, 0);
    c.fillStyle = INK;
    c.fillText(text, 0, 0);
  }, 1, 1, -0.15);
}

function drawDizzyStars(c, y, amount, t) {
  c.save();
  c.globalAlpha = amount;
  for (let i = 0; i < 3; i++) {
    const a = t * 4 + (i * TAU) / 3;
    at(c, Math.cos(a) * 30, y + Math.sin(a) * 7, () => path(c, 'M0,-7 L2,-2 L7,-2 L3,1 L5,7 L0,3 L-5,7 L-3,1 L-7,-2 L-2,-2Z', '#ffd23e', INK, 1.6), Math.sin(a) > 0 ? 1 : 0.8);
  }
  c.restore();
}

function drawReadingBook(c, open) {
  if (open) {
    path(c, 'M-22,-13 L22,-13 L22,13 L-22,13Z', '#fff6dc', INK, 2);
    path(c, 'M-24,-14 L-1,-12 L-1,14 L-24,12Z', '#7a3fc0', INK, 2.4);
    path(c, 'M24,-14 L1,-12 L1,14 L24,12Z', '#7a3fc0', INK, 2.4);
    line(c, [0, -12, 0, 14], '#5a2a96', 3);
    oval(c, -12, 0, 4, 4, '#ffd23e', null);
    line(c, [6, -6, 18, -7], '#ffd23e', 1.6);
    line(c, [6, -1, 16, -2], '#ffd23e', 1.6);
  } else {
    path(c, 'M-12,-14 L12,-14 L12,14 L-12,14Z', '#7a3fc0', INK, 2.4);
    line(c, [-8, -14, -8, 14], '#5a2a96', 2);
    oval(c, 2, -2, 4, 4, '#ffd23e', null);
  }
}

function drawPeace(c, x, y, side) {
  limb(c, [x - 2 * side, y - 3, x - 6 * side, y - 17], 4, SKIN);
  limb(c, [x + 2 * side, y - 3, x + 5 * side, y - 18], 4, SKIN);
  oval(c, x, y, 5.6, 5.6, SKIN, INK, 2.4);
}

function drawClaws(c, x, y) {
  limb(c, [x + 2, y + 3, x + 6, y + 11], 3.5, SKIN);
  limb(c, [x + 5, y + 1, x + 10, y + 9], 3.5, SKIN);
  oval(c, x + 2, y + 1, 5.2, 5.2, SKIN, INK, 2.2);
}

const SHIRTS = {
  alma(c, sh) {
    path(c, `M-9,${sh + 1} L2,${sh + 16} L11,${sh + 1}`, SKIN_DARK, INK, 2);
    line(c, [-9, sh + 34, -2, sh + 30, 4, sh + 33], '#c9c3de', 1.6);
  },
  omer(c, sh) {
    at(c, 2, sh + 22, () => path(c, 'M-1,-22 L-11,-2 L-1,-2 L-11,22 L11,-6 L1,-6 L9,-22Z', '#ffd23e', INK, 2.2), 0.6, 0.6);
  },
  yanai(c, sh) {
    at(c, 2, sh + 25, () => {
      for (const x of [-16, 0]) {
        line(c, [x, 11, x, 18], INK, 4.5);
        line(c, [x, 11, x, 17], '#5cb85c', 2.4);
      }
      path(c, YANAI_DINO, '#5cb85c', INK, 2);
      line(c, [-16, -4, -14, -10, -10, -5, -7, -11, -4, -6], '#2f7a3a', 2);
      oval(c, 11, -19, 1.6, 1.6, INK, null);
    }, 0.52, 0.52);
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
  const wave = s.hypno ? 0 : s.talk ? Math.sin(s.t * 11) * 12 : Math.sin(s.t * 1.8) * 3;
  const cloth = s.cloth || '#ffd34e';
  limb(c, [16, -28, 40, -14, 55, -30 - wave], 14, cloth);
  at(c, 57, -34 - wave, () => {
    if (s.holding) at(c, 0, -14, () => drawItem(c, s.holding), 0.7, 0.7, -0.3);
    else if (!s.bare) {
      limb(c, [0, 14, 2, -26], 3.5, '#f2f4f8');
      path(c, 'M-9,-50 C-7,-60 11,-60 12,-48 L11,-26 L-8,-26Z', '#fff', INK, 2.4);
      for (let i = 0; i < 3; i++) line(c, [-6, -46 + i * 7, 9, -45 + i * 7], '#8ed8ff', 3);
    }
    oval(c, 0, 1, 7.5, 7, BABY_SKIN, INK, 2.2);
  }, 1, 1, 0.14 + wave * 0.01);
  for (const x of [-15, 17]) oval(c, x, 31, 13, 7, cloth, INK, 2.6);
  path(c, 'M-27,28 C-36,8 -28,-26 -14,-40 L15,-40 C29,-26 37,8 28,28 C14,34 -14,34 -27,28Z', cloth, INK, 3);
  path(c, 'M-14,-40 C-28,-26 -36,8 -27,28 C-24,29.5 -20,30.5 -16,31 C-24,8 -22,-22 -6,-40Z', s.cloth ? '#3f7fc0' : '#f0b238', null);
  for (const [x, y] of s.cloth ? [] : [[-18, -12], [19, -8], [-17, 10], [18, 13]]) {
    oval(c, x, y, 4.2, 3.2, '#fffbe8', null);
    oval(c, x + 3.2, y - 3.2, 2.6, 2.6, '#fffbe8', null);
    line(c, [x + 5.6, y - 3, x + 7.4, y - 2.6], '#ff9a3c', 1.8);
  }
  for (const y of [-22, -8, 6]) oval(c, 1, y, 2.5, 2.5, '#ff7f6e', INK, 1.2);
  limb(c, [-18, -28, -40, -14, -24 + wave * 0.2, -3], 14, cloth);
  oval(c, -22 + wave * 0.2, -2, 7.5, 7, BABY_SKIN, INK, 2.2);
  at(c, 0, -84, () => HEADS.negev(c, s), 1.24, 1.24, -0.05 + Math.sin(s.t * (s.talk ? 9 : 1.6)) * 0.035);
}

function drawDadHead(c, s) {
  at(c, 1, -3, () => {
    oval(c, -37, 8, 8, 11, '#dda074', INK, 2.6);
    path(c, 'M-36,2 Q-41,8 -36,14', null, '#b87a54', 2.4);
    path(c, 'M-37,4 C-39,-36 -21,-54 1,-54 C23,-54 39,-34 37,4 C37,34 23,54 1,54 C-21,54 -37,36 -37,4Z', '#dda074', INK, 3.4);
    path(c, 'M-36,8 C-35,34 -21,54 1,54 C-14,44 -25,28 -25,6Z', '#b87a54', null);
    if (!s.shaven) {
      c.save();
      c.globalAlpha = 0.28;
      path(c, 'M-34,18 C-26,24 -15,22 -9,26 C-1,22 13,22 23,26 C29,24 35,20 37,14 C35,38 21,54 1,54 C-19,54 -32,38 -34,18Z', '#3a2c38', null);
      c.restore();
    }
    path(c, 'M-39,8 C-47,-38 -23,-64 3,-62 C29,-60 45,-40 39,-6 C35,-22 25,-32 11,-32 C-5,-30 -19,-32 -27,-18 C-31,-8 -33,0 -33,8Z', '#2f2329', INK, 3);
    path(c, 'M-36,-2 L-38,-14 L-33,-24 M-33,2 L-34,-8 L-30,-16', null, '#8d8790', 2.4);
    at(c, 7, -60, () => {
      oval(c, 0, 0, 20, 7.5, '#2f5fc8', INK, 2.6);
      path(c, 'M-18,2 Q0,8 18,2', null, '#9ec0ff', 2.2);
      for (const x of [-8, 0, 8]) oval(c, x, -2, 1.4, 1.4, '#9ec0ff', null);
    }, 1, 1, -0.14);
    const lift = s.alarm ? 8 : 0;
    path(c, `M-26,${-12 - lift} Q-16,${-20 - lift} -4,${-14 - lift} M5,${-14 - lift} Q17,${-20 - lift} 27,${-12 - lift}`, null, INK, 4.6);
    for (const x of [-14, 15]) {
      if (s.alarm) {
        oval(c, x, -1, 10, 12, '#fffdf6', INK, 2.4);
        oval(c, x + 1, 0, 2.6, 2.6, INK, null);
      } else if (s.awake) {
        oval(c, x, 0, 6.5, 7.5, '#fff', INK, 2.2);
        oval(c, x + 2, 1, 3.4, 3.4, INK, null);
        oval(c, x + 3, -1, 1.1, 1.1, '#fff', null);
      } else line(c, [x - 7, 0, x, 5, x + 7, 0], INK, 3);
    }
    path(c, 'M1,2 C13,12 17,20 7,24 C1,26 -3,22 -3,20', '#dda074', '#8d4d33', 2.4);
    const m = s.mouth || 0;
    if (s.awake && !s.alarm) {
      const deep = 50 + m * 12;
      path(c, `M-22,34 C-16,${deep} 18,${deep} 24,32 C9,40 -7,40 -22,34Z`, '#6d1730', INK, 2.8);
      path(c, 'M-20,35 C-7,41 9,41 23,34 L21,40 C9,46 -7,46 -18,41Z', '#fffdf3', null);
    } else {
      oval(c, 1, 42, 9 + m * 2, 4 + m * 7 + (s.alarm ? 6 : 0), '#6d1730', INK, 2.4);
      if (s.alarm || m > 0.4) path(c, 'M-6,38 L8,38 L7,41 L-5,41Z', '#fffdf3', null);
    }
  }, 0.78, 0.78);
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
const MOM_SCARF = { red: '#cf3a40', dark: '#8f2030', light: '#f0776c' };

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


function drawScarfKnot(c, look) {
  path(c, 'M-20,-54 C-27,-72 -7,-85 8,-77 C18,-71 16,-57 4,-55Z', lin(c, -22, -80, 10, -54, look.light, look.red));
  path(c, 'M-2,-57 C-5,-77 22,-84 31,-69 C36,-59 25,-51 12,-53Z', lin(c, 0, -80, 30, -52, look.red, look.dark));
  path(c, 'M-5,-61 C-3,-71 10,-73 12,-63 C13,-56 -1,-53 -5,-61Z', look.dark);
  path(c, 'M-14,-60 C-12,-70 -4,-76 4,-74', null, look.dark, 1.6);
  path(c, 'M16,-74 C24,-72 28,-66 26,-58', null, look.dark, 1.6);
  drawLace(c, 'M-25,-58 C-15,-75 8,-84 29,-75 L28,-67 C10,-75 -8,-69 -20,-52Z', look);
  for (const [x, y, rot] of [[-22, -54, 0.5], [-14, -62, 0.35], [-4, -67, 0.2], [7, -70, 0.05], [18, -70, -0.1], [27, -68, -0.3]]) drawTassel(c, x, y, rot, 8, look);
}

function drawMomHead(c, s) {
  path(c, 'M-36,4 C-44,-44 -22,-72 0,-72 C26,-72 46,-44 36,4 C30,-18 -30,-18 -36,4Z', MOM_SCARF.dark, INK, 3);
  path(c, 'M-30,0 C-32,-34 -16,-50 0,-50 C20,-50 32,-34 30,0 C29,28 18,50 0,50 C-18,50 -29,28 -30,0Z', SKIN, INK, 3.2);
  path(c, 'M-29,4 C-28,30 -16,50 0,50 C-12,40 -20,24 -20,4Z', SKIN_DARK, null);
  for (const [x, y, r] of [[-28, -8, 7.5], [-20, -18, 7.5], [-10, -25, 7.5], [2, -27, 7.5], [14, -25, 7.5], [24, -18, 7.5], [30, -8, 7], [-31, 4, 6], [32, 4, 6]]) oval(c, x, y, r, r, MOM_HAIR, null);
  path(c, 'M-24,-14 Q-20,-18 -16,-16 M-2,-30 Q2,-33 6,-31 M20,-22 Q24,-24 28,-20', null, MOM_HAIR_SHINE, 2);
  oval(c, -29, 12, 5, 7.5, SKIN, INK, 2.2);
  oval(c, -29, 27, 4.5, 6.5, null, '#8a5a12', 3.6);
  oval(c, -29, 27, 4.5, 6.5, null, '#ffd15c', 1.8);
  path(c, 'M-34,-10 C-38,-46 -20,-68 0,-68 C22,-68 40,-46 34,-10 C26,-28 14,-36 0,-36 C-14,-36 -26,-28 -34,-10Z', MOM_SCARF.red, INK, 3);
  path(c, 'M-28,-24 C-18,-44 18,-46 30,-24 M-24,-42 C-12,-56 14,-56 26,-42', null, MOM_SCARF.dark, 2.4);
  path(c, 'M-28,-36 C-22,-52 -12,-60 -2,-62', null, MOM_SCARF.light, 2.4);
  path(c, 'M-20,-68 C-28,-86 -8,-98 6,-90 C14,-84 12,-72 2,-70Z', MOM_SCARF.light, INK, 2.8);
  path(c, 'M-2,-70 C-6,-90 22,-98 30,-82 C34,-72 24,-64 12,-66Z', MOM_SCARF.red, INK, 2.8);
  oval(c, 2, -72, 8, 6.5, MOM_SCARF.dark, INK, 2.4);
  path(c, 'M-24,-64 L-26,-54 M-16,-68 L-17,-58 M20,-68 L21,-58 M28,-64 L30,-54', null, INK, 2);
  for (const [x, y] of [[-26, -53], [-17, -57], [21, -57], [30, -53]]) oval(c, x, y, 2.4, 2.4, MOM_SCARF.red, INK, 1.2);
  for (const x of [-12, 14]) {
    if (s.blink) {
      line(c, [x - 7, 6, x, 10, x + 7, 6], INK, 2.4);
      continue;
    }
    oval(c, x, 6, 7, 8, '#fff', INK, 2);
    oval(c, x + 2 + (s.lookX || 0) * 2, 7, 4, 4, '#4a2a1a', null);
    oval(c, x + 3, 5, 1.3, 1.3, '#fff', null);
  }
  path(c, 'M-20,1 L-24,-3 M-18,-2 L-21,-7 M22,1 L26,-3 M20,-2 L23,-7', null, INK, 1.8);
  path(c, 'M-20,-8 Q-12,-12 -4,-8 M6,-8 Q14,-12 22,-8', null, MOM_HAIR, 2.6);
  path(c, 'M2,12 L7,22 L1,24', null, SKIN_DARK, 2.2);
  const open = s.talk ? s.mouth || 0 : 0;
  path(c, `M-13,31 Q1,41 15,29 Q${1},${36 + open * 12} -13,31Z`, '#b23a4a', INK, 2.4);
  c.save();
  c.globalAlpha = 0.5;
  oval(c, -18, 23, 6, 3.5, '#f08a8a', null);
  oval(c, 22, 23, 5, 3.5, '#f08a8a', null);
  c.restore();
}

function drawMom(c, s) {
  const bob = s.walk == null ? Math.sin(s.t * 2) * 0.8 : -Math.abs(Math.cos(s.walk)) * 3.5;
  const foot = feet(s, 20);
  for (const [key, hx] of [['b', 6], ['a', -6]]) {
    const [fx, fy, rot] = foot[key];
    limb(c, [hx, -92 + bob, (hx + fx) / 2 + 2, -48, fx * 0.8, fy - 9], 11, SCRUBS);
    drawShoe(c, fx * 0.8, fy, '#1f2536', rot);
  }
  c.save();
  c.translate(0, bob);
  const clap = s.pose === 'clap' ? Math.abs(Math.sin(s.t * 9)) : null;
  if (clap != null) c.rotate(0.05);
  const wave = s.talk ? Math.sin(s.t * 6) * 6 : 0;
  if (clap != null) drawArm(c, 15, -154, 30 + clap * 10, -150 - clap * 4, 6, SCRUBS);
  else drawArm(c, 15, -154, s.talk ? 42 : 30, s.talk ? -178 + wave : -102, 6, SCRUBS);
  limb(c, [2, -162, 2, -176], 8, SKIN_DARK);
  path(c, 'M-12,-166 C-20,-164 -22,-154 -22,-146 C-21,-128 -17,-116 -18,-102 L-20,-80 C-8,-75 10,-75 22,-80 L20,-102 C19,-116 23,-128 23,-146 C23,-155 21,-164 14,-166 L2,-148Z', lin(c, -22, 0, 22, 0, SCRUBS_DARK, SCRUBS, '#b4d4d8'));
  path(c, 'M-7,-166 L2,-148 L10,-166Z', SKIN, INK, 2);
  line(c, [-16, -100, -6, -100, -6, -90], SCRUBS_DARK, 2);
  line(c, [8, -100, 18, -100, 18, -90], SCRUBS_DARK, 2);
  oval(c, 11, -146, 3.4, 3.4, '#2f5fd0', INK, 1.6);
  line(c, [11, -142, 11, -137], '#9aa', 1.4);
  path(c, 'M5,-137 L17,-137 L17,-121 L5,-121Z', '#fffdf6', INK, 1.6);
  path(c, 'M5,-137 L17,-137 L17,-133 L5,-133Z', '#ff9b3d', null);
  oval(c, 9, -127, 2.2, 2.6, '#c9a07c', null);
  const laugh = clap != null ? { ...s, talk: true, mouth: 0.55 + clap * 0.3 } : s;
  at(c, 2, -208, () => drawMomHead(c, laugh), 0.85, 0.9, clap != null ? Math.sin(s.t * 4) * 0.05 : 0);
  if (clap != null) drawArm(c, -15, -152, 24 - clap * 10, -146 + clap * 4, -6, SCRUBS);
  else drawArm(c, -15, -152, -27, -100, -6, SCRUBS);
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
