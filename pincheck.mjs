import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
const p = await b.newPage({ viewport:{width:1440,height:900} });
await p.goto('https://capo-centro-git-rebrand-identity-elkady4.vercel.app/en', { waitUntil:'networkidle' });
await p.evaluate(()=>window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(700);
const info = await p.evaluate(()=>{
  const foot=document.querySelector('footer');
  const lis=[...foot.querySelectorAll('ul li')].map(li=>li.innerText.replace(/\n/g,' | ').slice(0,40));
  return { lis, svgs: foot.querySelectorAll('svg').length };
});
console.log(JSON.stringify(info).slice(0,500));
await b.close();
