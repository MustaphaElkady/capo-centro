import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
for (const [w,h,tag] of [[1440,900,'1440'],[390,844,'390']]) {
  const p = await b.newPage({ viewport:{width:w,height:h} });
  await p.goto('http://localhost:3100/en', { waitUntil:'networkidle' });
  await p.evaluate(()=>{ const h=[...document.querySelectorAll('h2')].find(e=>/Browse by Destination/.test(e.textContent)); h.scrollIntoView(); });
  await p.waitForTimeout(700);
  await p.screenshot({ path:`/tmp/dest-${tag}.png` });
  const r = await p.evaluate(()=>{ const h=[...document.querySelectorAll('h2')].find(e=>/Browse by Destination/.test(e.textContent)); const b=h.getBoundingClientRect(); const hd=document.querySelector('header').getBoundingClientRect(); return {headingTop:Math.round(b.top), headerBottom:Math.round(hd.bottom), alt:Array.from(document.images).filter(i=>i.alt.includes('turtle')||i.alt.includes('Umbrellas')||i.alt.includes('columns')).map(i=>i.alt)}; });
  console.log(tag, JSON.stringify(r));
  await p.close();
}
await b.close();
