import { chromium } from 'playwright';
const B='https://capo-centro-git-rebrand-identity-elkady4.vercel.app';
const pages=['/en','/en/contact','/en/faq','/en/trips','/en/hotels','/en/transfers','/it','/de','/pl'];
const b = await chromium.launch({ channel:'chrome' });
for (const path of pages) {
  const p = await b.newPage({ viewport:{width:1440,height:900} });
  await p.goto(`${B}${path}`, { waitUntil:'networkidle' });
  await p.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} });
  const txt = await p.evaluate(()=>document.body.innerText);
  const hits = ['licensed','licenza','licencjon','lizenz','corniche','insured','since 2009','seit 2009','dal 2009','od 2009','award','thousands','migliaia','tysiące','tausende'].filter(w=>new RegExp(w,'i').test(txt));
  console.log(path, hits.length? 'HITS='+JSON.stringify(hits) : 'clean');
  await p.close();
}
await b.close();
