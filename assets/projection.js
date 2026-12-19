// Four original Canvas studies. All geometry is rendered from a seed and time.
'use strict';
const projection = (() => {
  const { PI, sin, cos, pow, min, max, sqrt, floor, abs } = Math,
    tau = 2 * PI;
  const rand = (seed) => () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  function fill(c, ink, x = 0, y = 0, w = 800, h = 450) {
    c.fillStyle = ink;
    c.fillRect(x, y, w, h);
  }
  function fade(c, colors, y = 0, h = 450) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function glow(c, x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + '00');
    fill(c, g, x - r, y - r, r * 2, r * 2);
  }
  function stars(c, n, opacity = 1) {
    const rng = rand(712);
    for (let i = 0; i < n; i++) {
      const x = rng() * 800,
        y = rng() * 450,
        r = rng() ** 6 * 1.5 + 0.35;
      c.globalAlpha = opacity * (0.24 + 0.74 * rng());
      fill(c, '#fff5cc', x, y, r, r);
      if (r > 1.82) {
        glow(c, x, y, 11, '#eac9a14d');
        fill(c, '#fff8ed', x - 3, y + 0.6, 7, 0.5);
        fill(c, '#fff8ed', x + 0.6, y - 4, 0.55, 10);
      }
    }
    c.globalAlpha = 1;
  }
  // A tilted, precessing family of orbits, bright on the near side.
  function orbit(c, t, preview) {
    fill(c, '#090b11');
    glow(c, 420, 200, 342, '#3834646b');
    glow(c, 364, 265, 214, '#eb833326');
    stars(c, 820);
    c.save();
    c.translate(404, 220);
    c.rotate(-0.36 + 0.06 * sin(0.48 * t));
    c.globalCompositeOperation = 'lighter';
    const rng = rand(18),
      num = preview ? 72 : 140;
    for (let i = 0; i < num; i++) {
      let u = i / num,
        a = u * tau + 0.17 * t,
        R = 195 + 59 * sin(3 * a + t * 0.37),
        ax = R + 26 * cos(5 * a),
        ay = R * (0.46 + 0.24 * cos(2 * a + t * 0.32));
      c.save();
      c.rotate(0.43 * sin(a) + 0.18 * cos(2 * a));
      c.translate(58 * cos(a), 65 * sin(2 * a - 0.24 * t));
      c.strokeStyle = i % 4 === 0 ? '#9daaef' : '#ffba57';
      c.lineWidth = 0.54;
      c.globalAlpha = 0.24;
      c.beginPath();
      c.ellipse(0, 0, ax, ay, 0, 0, tau);
      c.stroke();
      c.fillStyle = i % 7 === 0 ? '#bfb6ff' : '#ffbf68';
      for (let j = 0; j < (preview ? 76 : 118); j++) {
        let b = tau * rng() + t * (0.18 + 0.21 * u),
          q = pow(rng(), 5),
          offset = (rng() - 0.5) * (3 + 42 * q),
          x = cos(b) * (ax + offset),
          y = sin(b) * (ay + offset);
        let r = 0.5 + 1.35 * q;
        c.globalAlpha = 0.13 + 0.78 * rng();
        c.fillRect(x, y, r, r);
        if (q > 0.976) {
          c.globalAlpha = 0.25;
          fill(c, '#ffc76b', x - 2, y - 2, 6, 6);
          c.fillStyle = '#ffbf68';
        }
      }
      c.restore();
    }
    c.restore();
  }
  // A ridge hides the mesh of all the more distant ridges.
  function dunes(c, t) {
    fill(c, fade(c, ['#281940', '#b84672', '#ff915b', '#fdc266']));
    stars(c, 180, 0.64);
    const sunX = 538 - 30 * sin(t * 0.28),
      sunY = 154 + 14 * sin(t * 0.5);
    glow(c, sunX, sunY, 172, '#ffc26680');
    c.save();
    c.beginPath();
    c.arc(sunX, sunY, 78, 0, tau);
    c.clip();
    fill(c, fade(c, ['#fffac4', '#ffbd69'], 80, 160));
    for (let k = 0; k < 10; k++) fill(c, '#de675a', 0, sunY + k * 8, 800, k * 0.52);
    c.restore();
    // Faint upper cloud ribbons and migrating silhouettes give a sense of scale.
    const weather = rand(523);
    for (let i = 0; i < 28; i++) {
      const x = weather() * 890 - 80 + t * 1.4,
        y = 80 + weather() * 100;
      const mist = c.createLinearGradient(x, y, x + 140, y);
      mist.addColorStop(0, '#ffe1bd00');
      mist.addColorStop(0.5, '#ffe1bd4d');
      mist.addColorStop(1, '#ffe1bd00');
      fill(c, mist, x, y, 140, weather() * 1.8 + 0.45);
    }
    for (let i = 0; i < 8; i++) {
      const x = 178 + weather() * 197 + 5 * t,
        y = 61 + weather() * 65 + 6 * sin(t * 0.65 + i),
        r = 1 + weather() * 4;
      c.beginPath();
      c.moveTo(x - r * 1.7, y - r * 0.7);
      c.quadraticCurveTo(x - r * 0.5, y - r * 0.4, x, y + r * 0.52);
      c.quadraticCurveTo(x + r * 0.3, y - r * 0.35, x + r * 1.7, y - r * 0.85);
      c.quadraticCurveTo(x + r * 0.8, y - r * 0.9, x, y + r * 0.06);
      c.quadraticCurveTo(x - r * 0.8, y - r * 0.95, x - r * 1.7, y - r * 0.7);
      c.fillStyle = '#260d2dcc';
      c.fill();
    }
    for (let j = 0; j < 70; j++) {
      let f = j / 69;
      c.beginPath();
      c.moveTo(-4, 460);
      for (let x = -5; x <= 810; x += 3) {
        let s = x * 0.009 + t * 0.105 * (1 + f) + f * 4.2;
        let y =
          205 +
          f * 273 +
          (32 + f * 22) * sin(s + f * 3) +
          18 * cos(s * 2 - f * 4) +
          11 * sin(s * 1.54 + f * 12) +
          3 * sin(s * 3.8 + f * 2 + t * 0.23);
        c.lineTo(x, y);
      }
      c.lineTo(810, 461);
      c.fillStyle = 'hsl(' + (326 - 85 * f) + ' 56% ' + (34 - 26 * f) + '%)';
      c.fill();
      c.strokeStyle = 'hsla(' + (21 - 70 * f) + ' 95% 77% / ' + (0.75 - f * 0.5) + ')';
      c.lineWidth = 1.5;
      c.stroke();
    }
  }
  function wave(c, t) {
    fill(c, '#07102b');
    glow(c, 440, 183, 408, '#4a3bb594');
    stars(c, 480, 0.65);
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 130; i++) {
      let f = i / 129;
      c.beginPath();
      for (let x = -5; x < 810; x += 4) {
        const p = (x - 400) / 375,
          r = p * 3.5 + f * 3 + t * 0.57;
        const y =
          229 +
          sin(r) * 112 * cos(1.2 * p) +
          sin(r * 1.48 + f * 3 + t * 0.41) * 35 +
          cos(p * 5 - f * 4) * 40 +
          36 * (f - 0.5);
        c.lineTo(x, y);
      }
      c.strokeStyle = 'hsla(' + (174 + f * 137) + ' 98% 67% / .43)';
      c.lineWidth = 1.25;
      c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
  }
  function city(c, t) {
    fill(c, fade(c, ['#071e27', '#156059', '#69cdaf']));
    stars(c, 160);
    glow(c, 400, 130, 270, '#59ffd574');
    const rng = rand(120);
    function face(color, xy) {
      c.beginPath();
      for (let j = 0; j < xy.length; j += 2) c.lineTo(xy[j], xy[j + 1]);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
    for (let n = 0; n < 36; n++)
      for (let x = -12; x <= 12; x++) {
        let a = 398 + 48 * x + 24 * (n % 2),
          b = 53 + 12 * n;
        let h =
          8 +
          pow(rng(), 3) * 98 +
          (135 + 35 * sin(t * 0.6 + x)) * Math.exp(-(((a - 407) / 180) ** 2 + ((b - 258) / 100) ** 2));
        let d = b - h + 4 * cos(t + x),
          lit = rng() > 0.88;
        if (a < -24 || a > 824) continue;
        face(lit ? '#ff8c49' : '#105353', [a - 23, d, a, d + 11, a, b + 11, a - 23, b]);
        face(lit ? '#af4546' : '#072c3f', [a, d + 11, a + 23, d, a + 23, b, a, b + 11]);
        face(lit ? '#ffdc8d' : '#68dfc3', [a - 23, d, a, d - 11, a + 23, d, a, d + 11]);
        for (let k = 8; k < h - 3; k += 7)
          for (let j = 0; j < 3; j++) {
            if (sin(k * 82 + j * 88 + n * 1.38 + x * 4 + t * 0.45) > 0.38)
              fill(c, lit ? '#ffdb9d' : '#78e1d5', a + 4 + j * 6, d + 6 + k - 3 * j, 3, 2);
          }
      }
  }
  // Thumbnails use the very same renderer as the film, sampled at a fixed time.
  function render(canvas, id, t = 0, preview = false, tone = 0, outputWidth = 0) {
    let width =
      outputWidth ||
      Math.min(
        Math.floor(canvas.clientWidth * min(window.devicePixelRatio || 1, 2)),
        preview ? 700 : 1680,
      );
    if (!width) return;
    const height = Math.round((width * 9) / 16);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const c = canvas.getContext('2d');
    c.setTransform(width / 800, 0, 0, height / 450, 0, 0);
    [orbit, dunes, wave, city][id](c, t, preview);
    if (tone) {
      c.save();
      c.globalCompositeOperation = 'color';
      c.globalAlpha = 0.82;
      fill(
        c,
        tone === 1
          ? fade(c, ['#728cfc', '#3e85d6', '#174753'])
          : fade(c, ['#ffca72', '#fe7942', '#db4433']),
      );
      c.restore();
    }
  }
  return { render };
})();
