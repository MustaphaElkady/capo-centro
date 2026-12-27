import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
for (const [w,h,tag] of [[1440,900,'1440'],[390,844,'390']]) {
  const p = await b.newPage({ viewport:{width:w,height:h} });
  await p.goto('http://localhost:3100/en', { waitUntil:'networkidle' });
  await p.waitForTimeout(500);
  await p.screenshot({ path:`/tmp/brand-home-${tag}.png` });
  const info = await p.evaluate(()=>{
    const hd=document.querySelector('header'); const img=hd?.querySelector('img');
    const hero=document.querySelector('section'); const h1=document.querySelector('h1');
    return { headerH: hd?.getBoundingClientRect().height, logoW: img?.getBoundingClientRect().width,
             h1: h1?.textContent?.trim(), h1Top: Math.round(h1?.getBoundingClientRect().top ?? 0),
             ctas: [...document.querySelectorAll('a')].filter(a=>/Explore trips|Find a property/i.test(a.textContent)).map(a=>Math.round(a.getBoundingClientRect().top)) };
  });
  console.log(tag, JSON.stringify(info));
  await p.close();
}
await b.close();
