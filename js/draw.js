const TAU = Math.PI * 2;
const INK = '#2a1430';
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const pick = list => list[Math.floor(Math.random() * list.length)];

function rng(seed) {
  let n = seed;
  return () => {
    n = (n * 16807) % 2147483647;
    return (n - 1) / 2147483646;
  };
}

function paint(c, fill, stroke, width, p) {
  c.lineJoin = 'round';
  c.lineCap = 'round';
  if (fill) {
    c.fillStyle = fill;
    p ? c.fill(p) : c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    p ? c.stroke(p) : c.stroke();
  }
}

const pathCache = new Map();
function path(c, d, fill, stroke = INK, width = 2.5) {
  if (!pathCache.has(d)) {
    if (pathCache.size > 3000) pathCache.clear();
    pathCache.set(d, new Path2D(d));
  }
  paint(c, fill, stroke, width, pathCache.get(d));
}

function poly(c, p, fill, stroke = INK, width = 2.5) {
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  paint(c, fill, stroke, width);
}

function oval(c, x, y, rx, ry, fill, stroke = INK, width = 2.5, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
  paint(c, fill, stroke, width);
}

function line(c, p, stroke = INK, width = 2.5) {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  if (p.length === 6) c.quadraticCurveTo(p[2], p[3], p[4], p[5]);
  else for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  paint(c, null, stroke, width);
}

function limb(c, p, width, color) {
  line(c, p, INK, width + 5);
  line(c, p, color, width);
}

function curls(c, list, color, shine) {
  for (const [x, y, r] of list) oval(c, x, y, r, r, INK, INK, 5);
  for (const [x, y, r] of list) oval(c, x, y, r, r, color, null);
  if (shine) {
    for (const [x, y, r] of list) {
      c.beginPath();
      c.arc(x, y, r * 0.55, 3.4, 5.4);
      paint(c, null, shine, 1.6);
    }
  }
}

function lin(c, x0, y0, x1, y1, ...stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}

function rad(c, x, y, r, ...stops) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}

function at(c, x, y, fn, sx = 1, sy = sx, rot = 0) {
  c.save();
  c.translate(x, y);
  if (rot) c.rotate(rot);
  c.scale(sx, sy);
  fn(c);
  c.restore();
}

function glow(c, x, y, r, color, alpha = 1) {
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = alpha;
  c.fillStyle = rad(c, x, y, r, color, 'rgba(0,0,0,0)');
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}
