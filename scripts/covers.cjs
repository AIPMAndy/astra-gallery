// Optional. Run from the repository root with Playwright and Chromium available.
const { chromium } = require('playwright'),
  fs = require('node:fs');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
    await p.addScriptTag({ path: 'assets/projection.js' });
    fs.mkdirSync('assets/covers', { recursive: true });
    for (const [i, name] of ['orbits', 'dusk', 'chord', 'blocks'].entries()) {
      const url = await p.evaluate((i) => {
        const src = document.createElement('canvas');
        projection.render(src, i, 4.2, false, 0, 1200);
        const out = document.createElement('canvas');
        out.width = 1200;
        out.height = 630;
        const ctx = out.getContext('2d');
        ctx.drawImage(src, 0, -22);
        const grad = ctx.createLinearGradient(0, 385, 0, 630);
        grad.addColorStop(0, '#090a1000');
        grad.addColorStop(1, '#090a10ed');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 385, 1200, 245);
        ctx.fillStyle = '#ffd684';
        ctx.font = 'italic 45px Georgia, serif';
        ctx.fillText('Astra Gallery', 59, 517);
        ctx.fillStyle = '#fbf8f0';
        ctx.font = '500 35px sans-serif';
        ctx.fillText(
          ['02   /   Orbits', '01   /   Dusk', '03   /   Chord', '04   /   Blocks'][i],
          60,
          573,
        );
        ctx.textAlign = 'right';
        ctx.font = '500 30px sans-serif';
        ctx.fillText('GPT-6.3 Astra', 1140, 573);
        return out.toDataURL('image/jpeg', 0.9);
      }, i);
      fs.writeFileSync('assets/covers/' + name + '.jpg', Buffer.from(url.split(',')[1], 'base64'));
    }
  } finally {
    await b.close();
  }
})();
