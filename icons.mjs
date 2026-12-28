import { chromium } from 'playwright';
import fs from 'fs';
const svg = fs.readFileSync('public/brand/ds-mark-gold.svg','utf8');
const b = await chromium.launch({ channel:'chrome' });
async function shot(size, path, opts={}) {
  const p = await b.newPage({ viewport:{width:size,height:size} });
  const pad = opts.pad ?? 0.18;
  const inner = Math.round(size * (1 - pad*2));
  await p.setContent(`<body style="margin:0;background:#063D40;display:flex;align-items:center;justify-content:center;height:${size}px;width:${size}px">
    <div style="width:${inner}px;height:${inner}px">${svg.replace('<svg ', `<svg style="width:100%;height:100%" `)}</div></body>`);
  await p.waitForTimeout(200);
  await p.screenshot({ path });
  await p.close();
}
await shot(32, '/tmp/icon-32.png');
await shot(180, 'src/app/apple-icon.png', {pad:0.2});
await shot(512, 'src/app/icon.png', {pad:0.16});
// 16px readability sheet
const p = await b.newPage({ viewport:{width:260,height:80} });
const small = fs.readFileSync('/tmp/icon-32.png').toString('base64');
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:24px;align-items:center;padding:16px">
  <img src="data:image/png;base64,${small}" width="16" height="16">
  <img src="data:image/png;base64,${small}" width="24" height="24">
  <img src="data:image/png;base64,${small}" width="32" height="32">
  <img src="data:image/png;base64,${small}" width="64" height="64"></body>`);
await p.waitForTimeout(200);
await p.screenshot({ path:'/tmp/icon-16-check.png' });
// social preview 1200x630, stacked lockup
const p2 = await b.newPage({ viewport:{width:1200,height:630} });
await p2.setContent(`<body style="margin:0;background:#063D40;display:flex;flex-direction:column;align-items:center;justify-content:center;height:630px;width:1200px;font-family:Helvetica,Arial,sans-serif">
  <div style="width:190px;height:230px">${svg.replace('<svg ', '<svg style="width:100%;height:100%" ')}</div>
  <div style="margin-top:36px;color:#F4DCAE;font-size:44px;letter-spacing:0.13em;font-weight:500">DESERT SOUL</div>
  <div style="margin-top:18px;color:#FCF9F1;opacity:.8;font-size:20px;letter-spacing:0.18em">RED SEA · EGYPT</div></body>`);
await p2.waitForTimeout(250);
await p2.screenshot({ path:'src/app/opengraph-image.png' });
await b.close();
console.log('icons done');
