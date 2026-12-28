import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
for (const path of ['/en','/en/trips/marsa-snorkel-1']) {
  const p = await b.newPage({ viewport:{width:768,height:1024} });
  await p.goto(`http://localhost:3100${path}`, { waitUntil:'networkidle' });
  await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120));} });
  await p.waitForTimeout(800);
  const bad = await p.evaluate(()=>Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).map(i=>({src:i.currentSrc||i.src, alt:i.alt})));
  console.log(path, JSON.stringify(bad));
  await p.close();
}
await b.close();
