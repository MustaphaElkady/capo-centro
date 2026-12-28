import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true, userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
for (const [path,name] of [['/en','m-home'],['/en/hotels','m-properties'],['/en/trips/marsa-snorkel-1','m-trip']]) {
  const page = await ctx.newPage();
  await page.goto(`http://localhost:3100${path}`, { waitUntil:'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path:`/tmp/${name}-top.png` });
  const box = await page.evaluate(()=>{ const h=document.querySelector('header'); const r=h?.getBoundingClientRect(); return r? {top:r.top,height:r.height,pos:getComputedStyle(h).position}: null; });
  console.log(name, JSON.stringify(box));
  await page.close();
}
await browser.close();
