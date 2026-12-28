import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
// slow scroll to settle lazy images at 390
for (const path of ['/en','/en/trips','/en/hotels','/en/trips/marsa-snorkel-1']) {
  const p = await b.newPage({ viewport:{width:390,height:844} });
  await p.goto(`http://localhost:3100${path}`, { waitUntil:'networkidle' });
  await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=300){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,150));} window.scrollTo(0,0); });
  await p.waitForTimeout(1200);
  const bad = await p.evaluate(()=>Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.currentSrc||i.src));
  console.log(path, 'broken', bad.length, bad.slice(0,2));
  await p.close();
}
// long labels: German nav at 768 and 1024
for (const w of [768,1024]) {
  const p = await b.newPage({ viewport:{width:w,height:900} });
  await p.goto('http://localhost:3100/de', { waitUntil:'networkidle' });
  const info = await p.evaluate(()=>{
    const nav=document.querySelector('header nav');
    const over = nav ? nav.scrollWidth - nav.clientWidth : -1;
    return { navOverflow: over, headerOverflow: document.documentElement.scrollWidth - window.innerWidth };
  });
  console.log('de', w, JSON.stringify(info));
  await p.close();
}
await b.close();
