import { chromium } from 'playwright';
const B='https://capo-centro-git-rebrand-identity-elkady4.vercel.app';
const b = await chromium.launch({ channel:'chrome' });
for (const [w,h,tag] of [[1440,900,'1440'],[390,844,'390']]) {
  const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:2 });
  await p.goto(`${B}/en`, { waitUntil:'networkidle' });
  await p.waitForTimeout(700);
  await p.screenshot({ path:`/tmp/live-home-${tag}.png` });
  await p.close();
}
const p = await b.newPage({ viewport:{width:1440,height:900} });
await p.goto(`${B}/en`, { waitUntil:'networkidle' });
await p.evaluate(()=>window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(800);
await p.screenshot({ path:'/tmp/live-footer.png' });
await b.close();
console.log('ok');
