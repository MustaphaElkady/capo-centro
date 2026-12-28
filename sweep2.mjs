import { chromium } from 'playwright';
const pages=[['/en','home'],['/en/trips','trips'],['/en/trips/marsa-snorkel-1','trip'],['/en/hotels','properties'],['/en/hotels/marsa-resort-1','property'],['/en/contact','contact']];
const sizes=[[1440,900,'1440'],[768,1024,'768'],[390,844,'390']];
const b = await chromium.launch({ channel:'chrome' });
for (const [path,name] of pages) {
  for (const [w,h,tag] of sizes) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    const r = await p.goto(`http://localhost:3100${path}`, { waitUntil:'networkidle' });
    await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0); });
    await p.waitForTimeout(300);
    const info = await p.evaluate(()=>({
      h1: document.querySelectorAll('h1').length,
      broken: Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      headerH: Math.round(document.querySelector('header')?.getBoundingClientRect().height ?? 0),
      mapPins: document.querySelectorAll('footer svg.lucide-map-pin').length
    }));
    console.log(`${name}-${tag}`, r.status(), JSON.stringify(info));
    await p.close();
  }
}
// keyboard focus check on home
const p = await b.newPage({ viewport:{width:1440,height:900} });
await p.goto('http://localhost:3100/en', { waitUntil:'networkidle' });
const focus=[];
for (let i=0;i<10;i++){
  await p.keyboard.press('Tab');
  focus.push(await p.evaluate(()=>{ const a=document.activeElement; const s=getComputedStyle(a); return `${a.tagName}:${(a.textContent||'').trim().slice(0,18)}:outline=${s.outlineStyle}/${s.outlineWidth}`; }));
}
console.log('focus', JSON.stringify(focus));
await b.close();
