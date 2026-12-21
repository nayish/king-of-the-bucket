const VIEW_W = 960;
const VIEW_H = 420;

function nightSky(c, x, y, w, h, moonX, moonY, moonR, seed) {
  const r = rng(seed);
  c.fillStyle = lin(c, 0, y, 0, y + h, '#120b3a', '#3a1c6e', '#8a3d8f', '#e0708a');
  c.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / 420; i++) {
    c.fillStyle = `rgba(255,255,230,${0.3 + r() * 0.7})`;
    const z = 0.7 + r() * 1.5;
    c.fillRect(x + r() * w, y + r() * h * 0.7, z, z);
  }
  glow(c, moonX, moonY, moonR * 3, 'rgba(255,220,150,.55)');
  oval(c, moonX, moonY, moonR, moonR, rad(c, moonX - moonR * 0.3, moonY - moonR * 0.3, moonR * 1.5, '#fffbe0', '#ffe9a0', '#e8b25c'), null);
  for (const [a, b, q] of [[-0.35, -0.2, 0.2], [0.3, 0.25, 0.26], [0.25, -0.45, 0.13], [-0.25, 0.45, 0.14]]) {
    oval(c, moonX + a * moonR, moonY + b * moonR, q * moonR, q * moonR * 0.9, 'rgba(200,140,60,.35)', null);
  }
}

function drawBook(c, x, y, w, h, color, lean) {
  at(c, x, y, () => {
    poly(c, [0, 0, 0, -h, w, -h, w, 0], color, INK, 1.8);
    line(c, [2, -h + 5, w - 2, -h + 5], 'rgba(255,255,255,.5)', 1.6);
    line(c, [2, -5, w - 2, -5], 'rgba(0,0,0,.3)', 1.6);
  }, 1, 1, lean);
}

function livingBack(c) {
  const r = rng(77);
  c.fillStyle = lin(c, 0, 0, 0, 320, '#0f3a4c', '#1f6570', '#2f837f');
  c.fillRect(0, 0, 1300, 330);
  for (let x = -20; x < 1320; x += 52) {
    path(c, `M${x},0 C${x + 12},80 ${x - 10},160 ${x + 4},240 L${x + 26},240 C${x + 12},160 ${x + 34},80 ${x + 22},0Z`, 'rgba(140,230,210,.10)', null);
    for (let y = 22; y < 230; y += 44) {
      at(c, x + 39 + Math.sin(y) * 3, y + (x % 104 ? 0 : 22), () => {
        path(c, 'M0,-8 C5,-3 5,3 0,8 C-5,3 -5,-3 0,-8Z', 'rgba(255,209,110,.30)', null);
        oval(c, 0, 12, 1.6, 1.6, 'rgba(255,209,110,.30)', null);
        oval(c, 0, -12, 1.6, 1.6, 'rgba(255,209,110,.30)', null);
      });
    }
  }
  poly(c, [0, 0, 1300, 0, 1300, 12, 860, 18, 420, 10, 0, 16], '#4a2145');
  line(c, [0, 10, 420, 5, 860, 12, 1300, 6], '#8a4a72', 2);

  poly(c, [0, 236, 430, 232, 900, 238, 1300, 231, 1300, 322, 0, 322], lin(c, 0, 232, 0, 320, '#7a3552', '#51203f'));
  for (let x = 8; x < 1300; x += 74) {
    const k = r() * 6 - 3;
    poly(c, [x, 250 + k, x + 60, 248 - k, x + 62, 304, x - 2, 306], lin(c, x, 0, x + 60, 0, '#8d4460', '#6a2c4c'), '#3b1532', 2);
    line(c, [x + 4, 254 + k, x + 56, 252 - k], 'rgba(255,190,190,.28)', 2);
  }
  poly(c, [0, 232, 430, 228, 900, 234, 1300, 227, 1300, 238, 900, 244, 430, 238, 0, 242], '#a35a6c');

  c.fillStyle = lin(c, 0, 318, 0, 420, '#8a4428', '#c5703a', '#a5532e');
  c.fillRect(0, 318, 1300, 102);
  for (let i = -8; i < 30; i++) {
    const x = i * 62;
    line(c, [x, 318, 650 + (x - 650) * 1.45, 420], '#5e2a1e', 2);
    for (let j = 0; j < 2; j++) {
      const t = r();
      const px = lerp(x, 650 + (x - 650) * 1.45, t);
      line(c, [px, 318 + t * 102, px + 62 * (1 + t * 0.45), 318 + t * 102], '#5e2a1e', 1.6);
    }
    const t = 0.2 + r() * 0.6;
    const gx = lerp(x, 650 + (x - 650) * 1.45, t) + 26;
    line(c, [gx, 318 + t * 102, gx + 5, 326 + t * 102, gx + 10, 336 + t * 96], 'rgba(255,200,130,.3)', 2);
  }
  poly(c, [0, 312, 1300, 312, 1300, 322, 0, 322], '#3d1731');

  oval(c, 660, 382, 290, 31, '#6b1f5c', INK, 3);
  oval(c, 660, 381, 272, 26, '#e8578c', null);
  oval(c, 660, 381, 236, 21, '#ffc65c', null);
  oval(c, 660, 381, 200, 17, '#2d9c9a', null);
  oval(c, 660, 381, 120, 9, '#ffe9b0', null);
  for (let x = 376; x <= 944; x += 14) {
    const q = Math.sqrt(Math.max(0, 1 - ((x - 660) / 290) ** 2));
    line(c, [x, 382 + q * 31, x + (x - 660) * 0.02, 389 + q * 31], '#ffc65c', 2);
  }

  drawBookcase(c, r);
  drawWindow(c);
  drawLampTable(c);
  drawPainting(c);
  drawCouch(c);
  drawTv(c);
  drawClock(c);
  drawDoorway(c);

  at(c, 1022, 360, () => {
    for (const [x, y, col] of [[0, 0, '#ffd34e'], [26, 7, '#49b4e8'], [-22, 8, '#e2503f']]) {
      poly(c, [x - 10, y - 8, x + 10, y - 8, x + 11, y + 4, x - 11, y + 4], col, INK, 2);
      oval(c, x - 5, y - 9, 3.4, 2, col, INK, 1.6);
      oval(c, x + 5, y - 9, 3.4, 2, col, INK, 1.6);
    }
  });

  c.save();
  c.globalCompositeOperation = 'lighter';
  poly(c, [250, 322, 400, 322, 520, 420, 300, 420], lin(c, 0, 320, 0, 420, 'rgba(120,110,220,.28)', 'rgba(120,110,220,.06)'), null);
  poly(c, [1140, 322, 1240, 322, 1290, 420, 1080, 420], lin(c, 0, 320, 0, 420, 'rgba(255,170,130,.35)', 'rgba(255,170,130,.04)'), null);
  c.restore();
  glow(c, 448, 168, 230, 'rgba(255,190,90,.42)');
}

function drawBookcase(c, r) {
  oval(c, 136, 324, 112, 9, 'rgba(30,5,30,.45)', null);
  poly(c, [46, 322, 34, 70, 214, 62, 226, 322], lin(c, 34, 0, 226, 0, '#7d3b1f', '#b96a35', '#7a3a20'), INK, 3);
  poly(c, [58, 312, 48, 82, 202, 75, 212, 312], '#2c1226', INK, 2);
  const colors = ['#e2503f', '#f3b340', '#49b4e8', '#58b368', '#b565d8', '#ff8fb5', '#f5e8c8', '#2d9c9a'];
  for (let s = 0; s < 5; s++) {
    const y = 126 + s * 46;
    const x0 = 55 + (y - 82) * 0.042;
    const x1 = 204 + (y - 82) * 0.042;
    let x = x0 + 4;
    while (x < x1 - 16) {
      if ((s === 1 && x > 120 && x < 170) || (s === 3 && x < 100) || (s === 2 && x > 160)) {
        x += 8;
        continue;
      }
      const w = 7 + r() * 8;
      drawBook(c, x, y - 2, w, 22 + r() * 15, colors[Math.floor(r() * colors.length)], r() > 0.86 ? 0.16 : 0);
      x += w + 1.5;
    }
    poly(c, [x0, y - 2, x1, y - 5, x1 + 1, y + 5, x0 + 1, y + 8], '#a65c2e', INK, 2);
  }
  at(c, 146, 152, () => {
    oval(c, 0, 0, 14, 14, '#49b4e8', INK, 2);
    path(c, 'M-10,-5 C-4,-10 2,-4 -2,2 C-6,6 -10,2 -10,-5Z', '#7fd06a', null);
    path(c, 'M3,2 C9,-2 12,4 6,9 C2,10 1,5 3,2Z', '#7fd06a', null);
    line(c, [0, 14, 0, 19], INK, 3);
  });
  at(c, 80, 258, () => {
    path(c, 'M-14,-22 L14,-22 C14,-6 6,-2 3,0 L3,8 L10,12 L-10,12 L-3,8 L-3,0 C-6,-2 -14,-6 -14,-22Z', lin(c, -14, 0, 14, 0, '#e09a1c', '#fff0a0', '#d98f18'), INK, 2);
    line(c, [-14, -18, -24, -16, -12, -6], '#e09a1c', 3);
    line(c, [14, -18, 24, -16, 12, -6], '#e09a1c', 3);
  });
  at(c, 187, 215, () => drawItem(c, 'duck'), 0.72);
  poly(c, [22, 74, 18, 58, 222, 48, 232, 64], lin(c, 20, 0, 230, 0, '#a65c2e', '#dd8f4d', '#a65c2e'), INK, 3);
  line(c, [26, 62, 220, 53], 'rgba(255,225,170,.55)', 2);
}

function drawWindow(c) {
  c.save();
  c.beginPath();
  for (const [x, y] of [[276, 198], [268, 50], [400, 42], [410, 202]]) c.lineTo(x, y);
  c.closePath();
  c.clip();
  nightSky(c, 262, 36, 156, 172, 352, 92, 30, 9);
  path(c, 'M262,206 L262,170 C290,150 310,176 334,164 C360,148 390,172 418,158 L418,206Z', '#2a1550', null);
  for (const [x, h] of [[286, 22], [300, 30], [372, 26], [388, 18]]) {
    poly(c, [x, 180, x, 180 - h, x + 11, 180 - h, x + 11, 180], '#1b0c3c', null);
    c.fillStyle = '#ffd76e';
    c.fillRect(x + 3, 184 - h, 2.5, 4);
    c.fillRect(x + 6, 190 - h, 2.5, 4);
  }
  c.restore();
  poly(c, [276, 198, 268, 50, 400, 42, 410, 202], null, INK, 13);
  poly(c, [276, 198, 268, 50, 400, 42, 410, 202], null, '#f1dcb4', 8);
  line(c, [334, 46, 342, 200], INK, 8);
  line(c, [334, 46, 342, 200], '#f1dcb4', 4);
  poly(c, [262, 198, 420, 202, 424, 213, 258, 209], '#f1dcb4', INK, 2.5);
  path(c, 'M246,36 L306,34 C304,84 286,120 256,150 C262,176 262,200 252,224 L238,222 C248,160 238,90 246,36Z', lin(c, 240, 0, 306, 0, '#a3214f', '#e8476e', '#b52a58'));
  path(c, 'M370,32 L432,28 C430,90 440,160 438,222 L424,224 C416,196 418,172 422,150 C394,118 374,84 370,32Z', lin(c, 370, 0, 438, 0, '#b52a58', '#e8476e', '#96204a'));
  for (const d of ['M262,40 C262,80 256,110 250,140', 'M282,38 C280,70 268,100 256,124', 'M394,34 C396,76 412,106 422,128', 'M414,34 C416,80 426,110 430,140']) path(c, d, null, 'rgba(90,10,50,.5)', 2);
  limb(c, [232, 34, 446, 24], 5, '#e8b04a');
  oval(c, 230, 34, 7, 7, '#ffd15c');
  oval(c, 448, 24, 7, 7, '#ffd15c');
}

function drawLampTable(c) {
  oval(c, 450, 326, 40, 6, 'rgba(30,5,30,.45)', null);
  limb(c, [432, 250, 426, 322], 5, '#8a4828');
  limb(c, [468, 250, 474, 322], 5, '#8a4828');
  oval(c, 450, 248, 36, 8, '#c0713b', INK, 2.5);
  path(c, 'M440,246 C432,228 446,222 446,206 L454,206 C454,222 468,228 460,246Z', lin(c, 436, 0, 464, 0, '#1597ab', '#7be6ea', '#1597ab'));
  path(c, 'M424,206 L436,160 L464,158 L480,204 C462,212 442,212 424,206Z', lin(c, 0, 158, 0, 208, '#ffb43d', '#fff3b8'));
  for (const d of ['M434,208 L443,160', 'M450,210 L451,159', 'M468,208 L458,159']) path(c, d, null, 'rgba(200,110,20,.45)', 2);
}

function drawPainting(c) {
  at(c, 662, 92, () => {
    line(c, [-30, -50, 0, -74, 34, -50], INK, 2);
    poly(c, [-66, -50, 66, -50, 66, 50, -66, 50], lin(c, -66, -50, 66, 50, '#ffe08a', '#b97718', '#ffd15c'), INK, 3);
    c.fillStyle = lin(c, 0, -40, 0, 40, '#2d9c9a', '#c9f0a8');
    c.fillRect(-55, -39, 110, 78);
    path(c, 'M-19,30 C-27,4 -20,-28 2,-31 C24,-32 27,0 20,30 C14,42 -12,42 -19,30Z', lin(c, -22, 0, 24, 0, '#3f8f3a', '#9bd35a', '#3c8238'), INK, 2.4);
    for (const [x, y] of [[-14, -8], [15, -14], [-13, 22], [16, 20], [2, 30], [-4, -24]]) oval(c, x, y, 2.4, 1.8, '#d6f59a', INK, 1);
    for (const x of [-6, 10]) {
      oval(c, x, -8, 5.5, 6, '#fff', INK, 1.8);
      oval(c, x + 1, -7, 2.2, 2.8, INK, null);
    }
    oval(c, 10, -8, 8, 8.5, null, '#ffd15c', 2);
    line(c, [17, -4, 22, 12, 18, 24], '#ffd15c', 1.4);
    path(c, 'M2,5 C-4,0 -14,2 -17,9 C-10,11 -3,11 2,8 C7,11 14,11 21,8 C18,1 8,0 2,5Z', '#4a2a1c', INK, 1.6);
    poly(c, [-55, -39, 55, -39, 55, 39, -55, 39], null, INK, 2);
    line(c, [-46, -32, -30, -16], 'rgba(255,255,255,.4)', 5);
  }, 1, 1, -0.06);
}

function drawCouch(c) {
  oval(c, 680, 342, 222, 13, 'rgba(30,5,30,.5)', null);
  path(c, 'M470,330 L476,212 C486,176 560,172 680,174 C800,170 880,178 888,214 L892,330Z', lin(c, 0, 174, 0, 330, '#7a3fc0', '#4d2388'), INK, 3);
  for (let i = 0; i < 4; i++) {
    const x = 520 + i * 108;
    path(c, `M${x - 42},262 C${x - 50},200 ${x - 36},186 ${x},184 C${x + 42},184 ${x + 58},200 ${x + 56},262Z`, lin(c, x - 40, 180, x + 50, 262, '#9a5be0', '#6a35ac'), '#3d1a70', 2);
    oval(c, x + 6, 222, 4, 4, '#ffc65c', INK, 1.6);
    line(c, [x - 30, 206, x - 16, 194, x + 8, 192], 'rgba(255,220,255,.35)', 3);
  }
  path(c, 'M476,270 C560,262 800,262 884,270 L888,322 L472,322Z', lin(c, 0, 264, 0, 322, '#8d4fd6', '#5a2a98'), INK, 3);
  line(c, [680, 268, 682, 320], '#3d1a70', 2.5);
  line(c, [490, 276, 680, 270, 870, 276], 'rgba(255,220,255,.35)', 2.5);
  c.fillStyle = '#150820';
  c.fillRect(482, 322, 396, 24);
  for (const x of [484, 870]) path(c, `M${x - 7},320 L${x + 8},320 L${x + 5},347 L${x - 4},347Z`, '#e8b04a', INK, 2);
  for (const [x, f] of [[478, 1], [884, -1]]) {
    at(c, x, 0, () => {
      path(c, 'M-34,328 L-34,236 C-38,204 12,202 14,234 L12,328Z', lin(c, -34, 0, 14, 0, '#8d4fd6', '#b27af0', '#6a35ac'), INK, 3);
      path(c, 'M-18,232 C-18,220 0,220 0,232 C0,242 -16,242 -16,234', null, '#4d2388', 2.4);
    }, f, 1);
  }
}

function drawTv(c) {
  oval(c, 1012, 324, 100, 8, 'rgba(30,5,30,.45)', null);
  poly(c, [926, 320, 922, 270, 1100, 266, 1098, 320], lin(c, 0, 266, 0, 320, '#b0622f', '#6e3519'), INK, 3);
  poly(c, [936, 312, 934, 280, 1006, 278, 1006, 312], '#8a4828', INK, 2);
  poly(c, [1014, 312, 1014, 278, 1088, 276, 1086, 312], '#8a4828', INK, 2);
  oval(c, 996, 295, 3.5, 3.5, '#ffd15c', INK, 1.6);
  oval(c, 1024, 294, 3.5, 3.5, '#ffd15c', INK, 1.6);
  line(c, [1006, 164, 974, 112], INK, 3.5);
  line(c, [1010, 164, 1052, 104], INK, 3.5);
  oval(c, 973, 110, 4.5, 4.5, '#e2503f', INK, 2);
  oval(c, 1053, 102, 4.5, 4.5, '#e2503f', INK, 2);
  path(c, 'M936,268 C926,230 930,180 944,166 C980,158 1050,158 1082,164 C1094,190 1096,236 1086,266Z', lin(c, 0, 160, 0, 268, '#f08a3c', '#b54a20'), INK, 3);
  path(c, 'M948,254 C942,224 944,190 954,180 C980,174 1024,174 1044,180 C1052,200 1052,232 1046,254 C1020,260 972,260 948,254Z', '#14202c', INK, 3);
  oval(c, 1067, 192, 8, 8, '#ffe9b0', INK, 2);
  line(c, [1067, 192, 1071, 187], INK, 2);
  oval(c, 1068, 214, 6, 6, '#ffe9b0', INK, 2);
  for (let i = 0; i < 4; i++) line(c, [1061, 230 + i * 6, 1076, 229 + i * 6], '#6e2a10', 2);
}

function drawClock(c) {
  at(c, 872, 84, () => {
    poly(c, [-36, -14, 0, -48, 37, -12, 30, 36, -30, 34], lin(c, 0, -48, 0, 36, '#a8562a', '#6e3519'), INK, 3);
    poly(c, [-44, -8, 0, -54, 45, -6, 36, 0, 0, -36, -36, -1], '#58b368', INK, 2.5);
    oval(c, 0, 10, 19, 19, '#fff3d0', INK, 2.5);
    for (let i = 0; i < 12; i++) line(c, [Math.cos(i * TAU / 12) * 14, 10 + Math.sin(i * TAU / 12) * 14, Math.cos(i * TAU / 12) * 16.5, 10 + Math.sin(i * TAU / 12) * 16.5], INK, 1.6);
    line(c, [0, 10, -7, 16], INK, 3);
    line(c, [0, 10, -13, 13], INK, 2);
    oval(c, 0, 10, 2, 2, INK, null);
    path(c, 'M-7,-12 L-7,-22 C-7,-30 7,-30 7,-22 L7,-12Z', '#2c1226', INK, 2);
  }, 1, 1, 0.07);
}

function drawDoorway(c) {
  poly(c, [1122, 324, 1126, 66, 1254, 58, 1262, 324], '#f1dcb4', INK, 3);
  const d = [1136, 322, 1139, 80, 1242, 73, 1248, 322];
  poly(c, d, lin(c, 0, 76, 0, 322, '#ffb59a', '#ff8f86'), INK, 3);
  c.save();
  c.beginPath();
  for (let i = 0; i < 8; i += 2) c.lineTo(d[i], d[i + 1]);
  c.clip();
  for (let y = 90; y < 250; y += 24) line(c, [1130, y, 1250, y - 3], 'rgba(255,255,255,.4)', 2);
  for (let x = 1150; x < 1250; x += 24) line(c, [x, 70, x + 1, 250], 'rgba(255,255,255,.4)', 2);
  poly(c, [1130, 252, 1250, 248, 1250, 324, 1130, 324], '#7a4aa8', null);
  for (let i = 0; i < 5; i++) poly(c, [1136 + i * 24, 252, 1148 + i * 24, 252, 1140 + i * 30, 324, 1124 + i * 30, 324], '#f5e6ff', null);
  path(c, 'M1196,252 C1200,226 1250,226 1260,250 L1260,300 L1210,300 C1200,290 1196,270 1196,252Z', '#fff');
  at(c, 1228, 222, () => drawItem(c, 'duck'), 0.6);
  c.restore();
  glow(c, 1192, 200, 150, 'rgba(255,160,120,.4)');
  at(c, 1190, 46, () => {
    poly(c, [-56, -20, 54, -24, 58, 20, -54, 22], '#fff6dc', INK, 2.5);
    poly(c, [-66, -24, -48, -30, -44, -20, -62, -13], 'rgba(255,220,120,.85)', null);
    poly(c, [44, -30, 62, -24, 58, -14, 41, -20], 'rgba(255,220,120,.85)', null);
    c.textAlign = 'center';
    c.font = 'bold 17px "Chalkboard SE","Comic Sans MS",cursive';
    c.fillStyle = '#e2503f';
    c.fillText('KINGDOM', 0, -4);
    c.font = 'bold 12px "Chalkboard SE","Comic Sans MS",cursive';
    c.fillStyle = '#2b5fc0';
    c.fillText('no bath alowd', 0, 13);
  }, 1, 1, -0.05);
}

function bathBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 330, '#f0786e', '#ff9c84', '#ffc09a');
  c.fillRect(0, 0, 960, 330);
  const r = rng(31);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 24; x++) {
      const px = x * 42 - 10 + (y % 2) * 2;
      const py = y * 40 + 4;
      const v = r();
      if (v > 0.6) {
        c.fillStyle = v > 0.85 ? 'rgba(255,255,255,.14)' : 'rgba(190,40,90,.10)';
        c.fillRect(px + 1, py + 1, 40, 38);
      }
      line(c, [px + 5, py + 6, px + 14, py + 5], 'rgba(255,255,255,.35)', 2);
    }
  }
  for (let y = 4; y < 330; y += 40) line(c, [0, y, 480, y + 3, 960, y - 2], 'rgba(150,40,80,.38)', 2);
  for (let x = -10; x < 970; x += 42) line(c, [x, 0, x + 3, 330], 'rgba(150,40,80,.38)', 2);
  poly(c, [0, 214, 480, 210, 960, 216, 960, 238, 480, 232, 0, 236], '#1f8f9c', INK, 2.5);
  for (let x = 10; x < 960; x += 44) path(c, `M${x},228 C${x + 8},214 ${x + 20},214 ${x + 24},224 C${x + 16},219 ${x + 12},226 ${x + 20},230`, null, '#b8f5ee', 3);

  c.fillStyle = '#f5e6ff';
  c.fillRect(0, 318, 960, 102);
  const vp = x => 480 + (x - 480) * 1.6;
  const rows = [318, 334, 356, 384, 420];
  for (let j = 0; j < 4; j++) {
    for (let i = -6; i < 24; i++) {
      if ((i + j) % 2) continue;
      const f = y => (y - 318) / 102;
      const q = (x, y) => lerp(x, vp(x), f(y));
      poly(c, [q(i * 56, rows[j]), rows[j], q(i * 56 + 56, rows[j]), rows[j], q(i * 56 + 56, rows[j + 1]), rows[j + 1], q(i * 56, rows[j + 1]), rows[j + 1]], '#7a4aa8', null);
    }
  }
  c.fillStyle = lin(c, 0, 318, 0, 420, 'rgba(60,10,80,.35)', 'rgba(60,10,80,0)', 'rgba(60,10,80,.2)');
  c.fillRect(0, 318, 960, 102);
  poly(c, [0, 311, 960, 311, 960, 322, 0, 322], '#fff2e2', INK, 2.5);

  poly(c, [14, 326, 18, 72, 130, 66, 138, 326], '#f1dcb4', INK, 3);
  poly(c, [28, 324, 31, 86, 119, 81, 125, 324], lin(c, 0, 80, 0, 324, '#17414f', '#2f837f'), INK, 3);
  poly(c, [28, 324, 29, 262, 124, 260, 125, 324], '#b9693a', null);
  path(c, 'M70,264 C70,226 124,222 126,232 L126,296 L72,296Z', '#7a3fc0');
  glow(c, 76, 190, 110, 'rgba(255,190,90,.4)');

  oval(c, 424, 104, 46, 46, '#f1dcb4', INK, 3);
  c.save();
  c.beginPath();
  c.arc(424, 104, 35, 0, TAU);
  c.clip();
  nightSky(c, 386, 66, 76, 76, 434, 98, 17, 21);
  c.restore();
  oval(c, 424, 104, 35, 35, null, INK, 3);
  line(c, [389, 104, 459, 104], '#f1dcb4', 4);
  line(c, [424, 69, 424, 139], '#f1dcb4', 4);

  oval(c, 258, 336, 92, 8, 'rgba(50,5,60,.35)', null);
  poly(c, [184, 336, 180, 246, 338, 244, 334, 336], lin(c, 0, 244, 0, 336, '#37b3b0', '#1c7a86'), INK, 3);
  path(c, 'M168,238 L350,234 C352,246 350,250 346,252 L174,255 C168,252 166,246 168,238Z', lin(c, 0, 234, 0, 255, '#fff', '#d9d1ee'), INK, 3);
  path(c, 'M210,236 C212,222 306,220 308,234Z', '#ece6fb', INK, 2.5);
  path(c, 'M254,226 L254,204 C254,192 280,192 280,206', null, INK, 9);
  path(c, 'M254,226 L254,204 C254,192 280,192 280,206', null, '#cfd6e8', 4.5);
  oval(c, 240, 226, 6, 4, '#cfd6e8', INK, 2);
  oval(c, 268, 225, 6, 4, '#cfd6e8', INK, 2);
  path(c, 'M318,234 L316,212 L338,210 L337,233Z', '#ffb13d', INK, 2.4);
  for (const [x, col, a] of [[321, '#e2503f', -0.25], [327, '#49b4e8', 0], [333, '#58b368', 0.22]]) {
    at(c, x, 212, () => {
      line(c, [0, 0, 0, -22], INK, 5);
      line(c, [0, 0, 0, -22], col, 2.6);
      poly(c, [-3, -22, -3, -30, 4, -30, 4, -22], '#fff', INK, 1.6);
    }, 1, 1, a);
  }
  path(c, 'M186,70 C200,52 316,50 330,68 C342,100 340,160 328,186 C300,198 216,198 190,188 C176,160 176,100 186,70Z', lin(c, 180, 60, 336, 190, '#ffe08a', '#c98520', '#ffd15c'), INK, 3);

  at(c, 428, 0, () => {
    oval(c, 2, 340, 52, 7, 'rgba(50,5,60,.35)', null);
    path(c, 'M-34,224 L-32,172 C-30,166 34,164 36,170 L38,224Z', lin(c, -34, 0, 38, 0, '#d9d1ee', '#fff', '#cfc5e8'), INK, 3);
    path(c, 'M-40,172 L40,168 L41,177 L-40,181Z', '#fff', INK, 2.5);
    path(c, 'M-24,260 C-20,300 -26,320 -28,338 L34,338 C30,318 28,300 34,260Z', lin(c, -28, 0, 34, 0, '#d9d1ee', '#fff', '#cfc5e8'), INK, 3);
    path(c, 'M-42,236 C-44,270 -24,284 6,284 C36,284 50,268 46,234Z', lin(c, -42, 0, 48, 0, '#d9d1ee', '#fff', '#cfc5e8'), INK, 3);
    oval(c, 2, 235, 46, 13, '#b565d8', INK, 3);
    oval(c, 2, 236, 31, 7.5, '#3a1c6e', INK, 2);
    limb(c, [-22, 186, -10, 189], 4, '#ffd15c');
  });

  at(c, 876, 0, () => {
    line(c, [-30, 96, 60, 92], INK, 7);
    line(c, [-30, 96, 60, 92], '#cfd6e8', 3);
    path(c, 'M-18,94 L36,92 L38,170 C28,176 -8,178 -17,172Z', lin(c, 0, 92, 0, 174, '#58b368', '#2f8a4d'), INK, 2.5);
    for (const y of [112, 126, 154]) line(c, [-17, y, 10, y + 4, 37, y - 1], '#d8f7c8', 3.5);
  });

  at(c, 586, 120, () => {
    oval(c, 0, 0, 24, 24, rad(c, -8, -8, 40, '#fff', '#c3cbe0', '#7e86a6'), INK, 2.5);
    oval(c, 0, 0, 11, 11, rad(c, -4, -4, 18, '#fff', '#9aa3c2'), INK, 2);
    path(c, 'M6,8 C30,60 -40,60 -30,0 L-34,-58', null, INK, 8);
    path(c, 'M6,8 C30,60 -40,60 -30,0 L-34,-58', null, '#b9c1d8', 4);
    path(c, 'M-42,-58 L-44,-104 L-26,-106 L-26,-58Z', lin(c, -44, 0, -26, 0, '#8f98b8', '#fff', '#8f98b8'), INK, 2.5);
  });
  glow(c, 640, 30, 420, 'rgba(255,235,190,.30)');
}

function bathTub(c) {
  oval(c, 712, 346, 206, 13, 'rgba(50,5,60,.4)', null);
  for (const [x, f] of [[566, 1], [856, -1]]) {
    at(c, x, 326, () => path(c, 'M-14,-10 C-22,6 -20,18 -8,22 L8,22 C2,14 12,2 16,-10Z', lin(c, 0, -10, 0, 22, '#ffe08a', '#c98520'), INK, 2.5), f, 1);
  }
  path(c, 'M520,236 C524,300 540,332 580,336 L846,336 C886,332 900,300 904,234Z', lin(c, 0, 234, 0, 336, '#ffffff', '#efe9ff', '#b9acdd'), INK, 3);
  path(c, 'M508,232 C508,220 524,220 530,226 C640,234 780,234 894,224 C904,216 918,220 916,232 C912,246 898,246 880,246 C760,254 640,254 544,247 C520,247 508,244 508,232Z', lin(c, 0, 220, 0, 250, '#fff', '#d4caee'), INK, 3);
  line(c, [548, 262, 552, 296, 572, 318], 'rgba(255,255,255,.95)', 6);
  at(c, 712, 0, () => {
    poly(c, [-118, 326, -124, 262, -96, 260, -96, 274, -64, 274, -64, 259, -34, 258, -34, 272, 0, 272, 0, 258, 32, 258, 32, 272, 64, 273, 64, 259, 96, 261, 96, 275, 122, 263, 118, 326], lin(c, 0, 258, 0, 326, '#d79a5a', '#a9692f'), INK, 3);
    for (let i = 0; i < 9; i++) line(c, [-104 + i * 26, 282, -102 + i * 25, 320], 'rgba(90,40,10,.22)', 2);
    c.textAlign = 'center';
    c.font = 'bold 22px "Chalkboard SE","Comic Sans MS",cursive';
    c.fillStyle = '#2b3fa8';
    at(c, -4, 306, () => c.fillText('KASTLE NEGEV', 0, 0), 1, 1, -0.02);
    path(c, 'M78,290 L84,300 L94,292 L92,310 L76,310 L74,294Z', '#ffd15c', '#8a5a12', 2);
  });
}

function vignette(c, w) {
  c.fillStyle = lin(c, 0, 0, w, 0, 'rgba(25,5,45,.55)', 'rgba(25,5,45,0)', 'rgba(25,5,45,0)', 'rgba(25,5,45,0)', 'rgba(25,5,45,.55)');
  c.fillRect(0, 0, w, VIEW_H);
  c.fillStyle = lin(c, 0, 0, 0, VIEW_H, 'rgba(25,5,45,.4)', 'rgba(25,5,45,0)', 'rgba(25,5,45,0)', 'rgba(25,5,45,.22)');
  c.fillRect(0, 0, w, VIEW_H);
}

const motes = Array.from({ length: 34 }, (_, i) => ({ x: (i * 97) % 1300, y: (i * 53) % 300, p: i * 1.7, r: 0.8 + (i % 4) * 0.5 }));

const ROOMS = {
  living: {
    width: 1300,
    minX: 50,
    maxX: 1250,
    back: livingBack,
    props: [
      {
        y: 358,
        draw(c) {
          if (S.spinner !== 'floor') return;
          oval(c, 842, 366, 26, 6, 'rgba(30,5,30,.35)', null);
          at(c, 842, 360, () => drawSpinner(c, 0.4), 0.85, 0.36);
        },
      },
      {
        y: 2,
        draw(c, t) {
          const yan = actors[S.active].x;
          const lx = clamp((yan - 384) / 260, -1, 1);
          const tail = Math.sin(t * 1.4) * 10;
          path(c, `M396,200 C420,196 ${416 + tail},168 ${404 + tail},160`, null, '#12091f', 7);
          path(c, 'M364,202 C362,178 372,172 380,172 C394,172 400,186 399,202Z', '#12091f', null);
          path(c, 'M362,172 L361,154 L370,160 L378,160 L387,153 L387,172 C384,182 366,182 362,172Z', '#12091f', null);
          if (t % 4.3 > 0.15) {
            for (const x of [369, 380]) {
              oval(c, x, 168, 3.8, 4.2, '#d9ff5c', null);
              oval(c, x + lx * 1.8, 168, 1.2, 3.4, '#12091f', null);
            }
          }
        },
      },
      {
        y: 3,
        draw(c, t) {
          c.save();
          c.beginPath();
          c.ellipse(998, 217, 45, 37, 0, 0, TAU);
          c.clip();
          c.fillStyle = '#1b4a3a';
          c.fillRect(940, 170, 120, 100);
          c.fillStyle = '#45b35a';
          c.fillRect(940, 206, 120, 60);
          line(c, [998, 206, 998, 260], 'rgba(255,255,255,.6)', 2);
          oval(c, 998, 230, 15, 9, null, 'rgba(255,255,255,.6)', 2);
          for (let i = 0; i < 5; i++) {
            const x = 998 + Math.sin(t * (0.7 + i * 0.2) + i * 2) * 36;
            const y = 216 + i * 8;
            oval(c, x, y - 7, 2.6, 2.6, SKIN, null);
            line(c, [x, y - 4, x, y + 2], i % 2 ? '#e2503f' : '#ffe14d', 5);
          }
          oval(c, 998 + Math.sin(t * 1.3) * 38, 228 + Math.sin(t * 2.1) * 14, 2, 2, '#fff', null);
          c.fillStyle = 'rgba(255,255,255,.06)';
          for (let y = 178; y < 260; y += 4) c.fillRect(940, y + (t * 12) % 4, 120, 1.6);
          line(c, [964, 196, 980, 184], 'rgba(255,255,255,.5)', 5);
          c.restore();
          glow(c, 998, 218, 100, 'rgba(90,255,160,.22)', 0.8 + Math.sin(t * 17) * 0.1);
          const p = Math.sin(t * 3) * 9;
          line(c, [870, 120, 868 + p, 158], INK, 3);
          oval(c, 868 + p, 162, 7, 7, '#ffd15c', INK, 2.2);
        },
      },
      {
        y: 4,
        draw(c, t) {
          if (S.snack === 'shelf') at(c, 130, 28, () => drawItem(c, 'snack'), 1.15, 1.15, 0.08 + Math.sin(t * 1.2) * 0.015);
          if (S.ball === 'couch') {
            at(c, 566, 336, () => drawItem(c, 'ball'), 0.46);
            c.fillStyle = 'rgba(21,8,32,.35)';
            c.fillRect(550, 324, 34, 22);
          }
        },
      },
      {
        y: 5,
        draw(c, t) {
          drawDad(c, { t, alarm: S.dadAlarm, snack: S.snack === 'dad', mouth: mouthOf('dad'), talk: isTalking('dad') });
          if (!S.dadAlarm && !S.dadAway) {
            for (let i = 0; i < 3; i++) {
              const q = (t * 0.35 + i / 3) % 1;
              c.save();
              c.globalAlpha = Math.sin(q * Math.PI);
              c.font = `900 ${12 + q * 18}px "Arial Black",Impact,sans-serif`;
              c.lineWidth = 4;
              c.strokeStyle = INK;
              c.fillStyle = '#c8e6ff';
              const x = 556 + q * 46 + Math.sin(q * 8 + i) * 8;
              c.strokeText('Z', x, 196 - q * 90);
              c.fillText('Z', x, 196 - q * 90);
              c.restore();
            }
          }
        },
      },
      {
        y: 366,
        draw(c) {
          if (S.snack === 'floor') {
            oval(c, 712, 372, 24, 5, 'rgba(30,5,30,.4)', null);
            at(c, 712, 360, () => drawItem(c, 'snack'), 0.9, 0.9, 1.3);
          }
        },
      },
    ],
    light(c, t) {
      glow(c, 450, 180, 200, 'rgba(255,180,80,.20)', 0.9 + Math.sin(t * 2.3) * 0.08);
      for (const m of motes) {
        c.fillStyle = `rgba(255,230,170,${0.15 + 0.25 * Math.max(0, Math.sin(t + m.p))})`;
        c.fillRect((m.x + t * 6 + Math.sin(t * 0.6 + m.p) * 14) % 1300, m.y + Math.sin(t * 0.4 + m.p) * 16, m.r, m.r);
      }
    },
  },
  bath: {
    width: 960,
    minX: 60,
    maxX: 900,
    back: bathBack,
    props: [
      {
        y: 1,
        draw(c, t) {
          const p = new Path2D('M198,80 C210,66 306,64 318,78 C328,104 326,154 317,174 C294,184 222,184 201,176 C190,154 190,104 198,80Z');
          c.save();
          c.fillStyle = lin(c, 190, 70, 326, 184, '#bfeef2', '#7cc4d8', '#a9dff0');
          c.fill(p);
          c.clip(p);
          for (const id of KIDS) {
            const a = actors[id];
            if (a.room !== 'bath' || a.x > 400) continue;
            at(c, 258 + (a.x - 258) * 0.55, 148 + (id === 'yanai' ? 22 : id === 'omer' ? 10 : 0), () => HEADS[id](c, stateOf(a, t)), -a.face * 1.15, 1.15);
          }
          c.fillStyle = 'rgba(190,240,255,.25)';
          c.fillRect(180, 60, 160, 130);
          line(c, [206, 130, 246, 78], 'rgba(255,255,255,.7)', 9);
          line(c, [226, 140, 270, 82], 'rgba(255,255,255,.5)', 4);
          c.restore();
          paint(c, null, INK, 2.5, p);
        },
      },
      {
        y: 2,
        draw(c, t) {
          poly(c, [192, 326, 190, 262, 256, 260, 256, 326], '#2a96a0', INK, 2.4);
          oval(c, 246, 294, 3.5, 3.5, '#ffd15c', INK, 1.6);
          if (S.cabinet) {
            poly(c, [262, 326, 262, 260, 328, 258, 325, 326], '#10323f', INK, 2.4);
            poly(c, [325, 330, 328, 256, 356, 266, 352, 342], '#37b3b0', INK, 2.4);
            poly(c, [266, 320, 266, 300, 322, 299, 321, 320], '#1c5766', null);
            oval(c, 276, 312, 9, 9, '#fff', INK, 2);
            oval(c, 276, 312, 3, 3, '#c3b8dd', INK, 1.4);
            if (S.shampoo === 'cabinet') {
              glow(c, 302, 296, 34, 'rgba(160,255,140,.5)', 0.8 + Math.sin(t * 4) * 0.2);
              at(c, 302, 298, () => drawItem(c, 'shampoo'), 0.92);
            }
          } else {
            poly(c, [262, 326, 262, 260, 328, 258, 325, 326], '#2a96a0', INK, 2.4);
            oval(c, 258, 284, 10, 10, S.holder ? '#58d060' : '#e2503f', INK, 2.4);
            oval(c, 255, 281, 3, 3, 'rgba(255,255,255,.6)', null);
            line(c, [276, 284, 276, 304], INK, 6);
            line(c, [276, 284, 276, 304], '#ffd15c', 3);
            poly(c, [288, 268, 320, 267, 319, 286, 289, 287], '#fff6dc', INK, 1.6);
            for (let i = 0; i < 3; i++) line(c, [292, 273 + i * 5, 315 - i * 4, 272 + i * 5], '#7b6a92', 1.4);
          }
        },
      },
      {
        y: 3,
        draw(c, t) {
          const q = (t * 0.5) % 1;
          if (q > 0.5) oval(c, 279, 208 + (q - 0.5) * 44, 1.8, 2.8, '#8fe3ff', null);
        },
      },
      {
        y: 340,
        tub: true,
        draw(c, t) {
          for (const [x, y, z, f] of [[560, 222, 0.8, 1], [610, 226, 0.95, -1], [806, 226, 0.95, 1], [852, 220, 0.8, -1]]) {
            at(c, x, y + Math.sin(t * 2.4 + x) * 1.6, () => drawItem(c, 'duck'), z * f, z);
          }
          drawLayer('tub');
        },
      },
    ],
    light(c, t) {
      for (let i = 0; i < 12; i++) {
        const q = (t * (0.05 + (i % 4) * 0.014) + i / 12) % 1;
        const x = 530 + ((i * 83) % 370) + Math.sin(t + i) * 12;
        const y = 240 - q * 250;
        const r = 4 + (i % 4) * 2.6;
        c.save();
        c.globalAlpha = Math.sin(q * Math.PI) * 0.75;
        oval(c, x, y, r, r, 'rgba(220,250,255,.22)', 'rgba(255,255,255,.85)', 1.3);
        c.beginPath();
        c.arc(x, y, r * 0.6, 3.4, 4.6);
        paint(c, null, '#fff', 1.6);
        c.restore();
      }
    },
  },
};

function drawTitle(c, t) {
  nightSky(c, 0, 0, 960, 600, 700, 170, 108, 5);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU + t * 0.04;
    c.save();
    c.globalAlpha = 0.08;
    poly(c, [480, 400, 480 + Math.cos(a) * 1200, 400 + Math.sin(a) * 1200, 480 + Math.cos(a + 0.2) * 1200, 400 + Math.sin(a + 0.2) * 1200], '#ffd1f0', null);
    c.restore();
  }
  glow(c, 480, 430, 420, 'rgba(60,220,240,.38)', 0.8 + Math.sin(t * 1.6) * 0.15);
  at(c, 486, 560 + Math.sin(t * 1.1) * 6, () => drawNegev(c, { t, mouth: 0.4 + Math.sin(t * 2) * 0.2, talk: false }), 2.55, 2.55, Math.sin(t * 0.7) * 0.02);
  path(c, 'M-10,610 L-10,494 C120,440 260,500 400,506 C560,516 700,440 970,486 L970,610Z', lin(c, 0, 450, 0, 600, '#3b1763', '#190a35'), INK, 4);
  at(c, 820, 486, () => {
    poly(c, [-66, 20, -54, -84, 40, -92, 62, 18], '#2c1150', INK, 3);
    poly(c, [-78, -78, -18, -152, 66, -94], '#5a1f78', INK, 3);
    poly(c, [22, -118, 20, -154, 38, -156, 40, -108], '#2c1150', INK, 3);
    for (const [x, y] of [[-36, -62], [8, -66], [-32, -20]]) {
      poly(c, [x, y, x + 20, y - 2, x + 21, y + 22, x + 1, y + 23], '#ffd76e', INK, 2.5);
      line(c, [x + 10, y - 1, x + 11, y + 22], INK, 2);
    }
    poly(c, [16, 20, 14, -26, 38, -28, 42, 19], '#1fb6c9', INK, 2.5);
    glow(c, -10, -40, 90, 'rgba(255,210,100,.35)');
  });
  const run = t * 8;
  at(c, 214, 566, () => drawKid(c, 'alma', { t, mouth: 0.5, talk: false, walk: run, face: -1, pose: 'up' }), -1.04, 1.04);
  at(c, 112, 574, () => drawKid(c, 'omer', { t, mouth: 0.7, talk: false, walk: run + 1, face: -1, pose: 'up' }), -1.04, 1.04);
  at(c, 306, 580, () => drawKid(c, 'yanai', { t, mouth: 0.9, talk: false, walk: run + 2.2, face: -1, pose: 'up' }), -1.04, 1.04);
  const word = (text, y, size, spread, seed) => {
    c.font = `900 ${size}px "Arial Black",Impact,sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const widths = [...text].map(ch => c.measureText(ch).width * spread);
    let x = 480 - widths.reduce((a, b) => a + b, 0) / 2;
    [...text].forEach((ch, i) => {
      const w = widths[i];
      at(c, x + w / 2, y + Math.sin(i * 1.9 + seed) * size * 0.09 + Math.sin(t * 2 + i * 0.6) * 2.5, () => {
        c.lineJoin = 'round';
        for (let k = 9; k > 0; k--) {
          c.fillStyle = '#4a0f63';
          c.fillText(ch, k * 0.8, k);
        }
        c.lineWidth = 11;
        c.strokeStyle = INK;
        c.strokeText(ch, 0, 0);
        c.fillStyle = lin(c, 0, -size / 2, 0, size / 2, '#fffbc0', '#ffd23e', '#ff7a2f', '#f0335e');
        c.fillText(ch, 0, 0);
      }, 1, 1 + Math.sin(i * 2.7 + seed) * 0.13, Math.sin(i * 2.3 + seed) * 0.1);
      x += w;
    });
    c.textBaseline = 'alphabetic';
  };
  word('KING OF THE', 58, 44, 1.04, 1);
  word('BUCKET', 136, 104, 1.02, 3);
}
