import { chromium } from 'playwright';
const pages=[['/en','home'],['/en/trips','trips'],['/en/trips/marsa-snorkel-1','trip'],['/en/hotels','properties'],['/en/hotels/marsa-resort-1','property'],['/en/contact','contact'],['/en/faq','faq'],['/en/transfers','transfers']];
const b = await chromium.launch({ channel:'chrome' });
for (const [path,name] of pages) {
  const p = await b.newPage({ viewport:{width:768,height:1024} });
  const r = await p.goto(`http://localhost:3100${path}`, { waitUntil:'networkidle' });
  await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,80));} window.scrollTo(0,0); });
  await p.waitForTimeout(400);
  const info = await p.evaluate(()=>({
    h1: document.querySelectorAll('h1').length,
    broken: Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).length,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    headerH: document.querySelector('header')?.getBoundingClientRect().height
  }));
  await p.screenshot({ path:`/tmp/w768-${name}.png`, fullPage:false });
  console.log(name, r.status(), JSON.stringify(info));
  await p.close();
}
await b.close();
