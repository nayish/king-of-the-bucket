(() => {
  const hash = (a, b) => {
    const h = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return h - Math.floor(h);
  };
  const SHADE = 'rgba(150,110,200,.55)';
  const SHINE = 'rgba(255,246,228,.3)';
  const boxCache = new Map();
  const base = { paint, path, poly, oval, line };
  let plain = 0;

  function sizeOfPath(d) {
    if (!boxCache.has(d)) {
      const n = (d.match(/-?\d*\.?\d+/g) || []).map(Number);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i + 1 < n.length; i += 2) {
        x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
        y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
      }
      boxCache.set(d, Math.min(x1 - x0, y1 - y0));
    }
    return boxCache.get(d);
  }

  function addShape(c, shape, dx = 0, dy = 0) {
    if (shape instanceof Path2D) return;
    c.save();
    c.translate(dx, dy);
    shape(c);
    c.restore();
  }

  function crescent(c, shape, dx, dy, color) {
    c.save();
    if (shape instanceof Path2D) {
      c.clip(shape);
      const p = new Path2D();
      p.rect(-1e4, -1e4, 2e4, 2e4);
      p.addPath(shape, new DOMMatrix().translate(dx, dy));
      c.fillStyle = color;
      if (color === SHADE) c.globalCompositeOperation = 'multiply';
      c.fill(p, 'evenodd');
    } else {
      c.beginPath();
      shape(c);
      c.clip();
      c.beginPath();
      c.rect(-1e4, -1e4, 2e4, 2e4);
      addShape(c, shape, dx, dy);
      c.fillStyle = color;
      if (color === SHADE) c.globalCompositeOperation = 'multiply';
      c.fill('evenodd');
    }
    c.restore();
  }

  function draw(c, shape, mode) {
    if (shape instanceof Path2D) {
      mode === 'fill' ? c.fill(shape) : c.stroke(shape);
      return;
    }
    c.beginPath();
    shape(c);
    mode === 'fill' ? c.fill() : c.stroke();
  }

  function inked(c, fill, stroke, width, shape, size) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    if (fill) {
      c.fillStyle = fill;
      draw(c, shape, 'fill');
      if (stroke && size > 5) {
        const d = clamp(size * 0.12, 1.2, 6);
        crescent(c, shape, -d, -d * 1.15, SHADE);
        crescent(c, shape, d * 0.45, d * 0.55, SHINE);
      }
    }
    if (stroke) {
      c.strokeStyle = stroke;
      if (stroke === INK && width >= 1.2 && width <= 4) {
        c.save();
        c.translate(width * 0.28, width * 0.42);
        c.lineWidth = width * 1.15;
        draw(c, shape, 'stroke');
        c.restore();
        c.lineWidth = width * 0.8;
      } else c.lineWidth = width;
      draw(c, shape, 'stroke');
    }
  }

  function bowTo(c, x0, y0, x1, y1) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 14) return c.lineTo(x1, y1);
    const bow = clamp((hash(x0 + x1, y0 + y1) - 0.5) * len * 0.05, -5, 5);
    const nx = -(y1 - y0) / len;
    const ny = (x1 - x0) / len;
    c.quadraticCurveTo((x0 + x1) / 2 + nx * bow, (y0 + y1) / 2 + ny * bow, x1, y1);
  }

  paint = (c, fill, stroke, width, p) => plain ? base.paint(c, fill, stroke, width, p) : inked(c, fill, stroke, width, p || (() => {}), 8);

  path = (c, d, fill, stroke = INK, width = 2.5) => {
    if (plain) return base.path(c, d, fill, stroke, width);
    if (!pathCache.has(d)) {
      if (pathCache.size > 3000) pathCache.clear();
      pathCache.set(d, new Path2D(d));
    }
    inked(c, fill, stroke, width, pathCache.get(d), sizeOfPath(d));
  };

  poly = (c, p, fill, stroke = INK, width = 2.5) => {
    if (plain) return base.poly(c, p, fill, stroke, width);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < p.length; i += 2) {
      x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]);
      y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]);
    }
    const shape = cc => {
      cc.moveTo(p[0], p[1]);
      for (let i = 2; i <= p.length; i += 2) bowTo(cc, p[i - 2], p[i - 1], p[i % p.length], p[(i + 1) % p.length]);
      cc.closePath();
    };
    inked(c, fill, stroke, width, shape, Math.min(x1 - x0, y1 - y0));
  };

  oval = (c, x, y, rx, ry, fill, stroke = INK, width = 2.5, rot = 0) => {
    if (plain) return base.oval(c, x, y, rx, ry, fill, stroke, width, rot);
    inked(c, fill, stroke, width, cc => cc.ellipse(x, y, rx, ry, rot, 0, TAU), Math.min(rx, ry) * 2);
  };

  line = (c, p, stroke = INK, width = 2.5) => {
    if (plain) return base.line(c, p, stroke, width);
    const shape = cc => {
      cc.moveTo(p[0], p[1]);
      if (p.length === 6) cc.quadraticCurveTo(p[2], p[3], p[4], p[5]);
      else for (let i = 2; i < p.length; i += 2) bowTo(cc, p[i - 2], p[i - 1], p[i], p[i + 1]);
    };
    inked(c, null, stroke, width, shape, 0);
  };

  const drawnPlain = draw => function (...args) {
    plain++;
    try {
      return draw.apply(this, args);
    } finally {
      plain--;
    }
  };
  const drawnStyled = draw => function (...args) {
    const outer = plain;
    plain = 0;
    try {
      return draw.apply(this, args);
    } finally {
      plain = outer;
    }
  };
  drawKid = drawnPlain(drawKid);
  drawMom = drawnPlain(drawMom);
  drawMomHead = drawnPlain(drawMomHead);
  drawDad = drawnPlain(drawDad);
  drawDadHead = drawnPlain(drawDadHead);
  drawDadStanding = drawnPlain(drawDadStanding);
  drawDadFairy = drawnPlain(drawDadFairy);
  drawDadBack = drawnPlain(drawDadBack);
  drawNegev = drawnPlain(drawNegev);
  for (const id of Object.keys(HEADS)) HEADS[id] = drawnPlain(HEADS[id]);
  drawItem = drawnStyled(drawItem);

  let grain;
  function grainPattern(c) {
    if (!grain) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 160;
      const g = cv.getContext('2d');
      const img = g.createImageData(160, 160);
      const r = rng(9);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 110 + r() * 60;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      for (let i = 0; i < 260; i++) {
        g.strokeStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 240 : 0},${200},.06)`;
        g.lineWidth = 0.6 + r();
        g.beginPath();
        const x = r() * 160, y = r() * 160;
        g.moveTo(x, y);
        g.lineTo(x + (r() - 0.5) * 30, y + (r() - 0.5) * 8);
        g.stroke();
      }
      grain = cv;
    }
    return c.createPattern(grain, 'repeat');
  }

  const baseVignette = vignette;
  vignette = (c, w) => {
    c.save();
    c.globalCompositeOperation = 'multiply';
    c.fillStyle = lin(c, 0, 250, 0, 340, 'rgba(120,80,140,0)', 'rgba(120,80,140,.35)', 'rgba(120,80,140,.1)');
    c.fillRect(0, 250, w, 90);
    c.fillStyle = lin(c, 0, 0, 0, 90, 'rgba(110,70,130,.4)', 'rgba(110,70,130,0)');
    c.fillRect(0, 0, w, 90);
    c.globalCompositeOperation = 'soft-light';
    c.fillStyle = rad(c, w * 0.45, 120, w * 0.6, 'rgba(255,214,150,.55)', 'rgba(255,214,150,0)');
    c.fillRect(0, 0, w, VIEW_H);
    c.globalCompositeOperation = 'overlay';
    c.globalAlpha = 0.22;
    c.fillStyle = grainPattern(c);
    c.fillRect(0, 0, w, VIEW_H);
    c.restore();
    baseVignette(c, w);
  };
})();
