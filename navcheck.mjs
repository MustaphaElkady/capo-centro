import { chromium } from 'playwright';
const b = await chromium.launch({ channel:'chrome' });
const p = await b.newPage({ viewport:{width:390,height:844} });
await p.goto('http://localhost:3100/de', { waitUntil:'networkidle' });
await p.click('header button[aria-label]');
await p.waitForTimeout(400);
const items = await p.evaluate(()=>Array.from(document.querySelectorAll('header a, header button')).map(e=>(e.textContent||'').trim()).filter(Boolean).slice(0,14));
await p.screenshot({ path:'/tmp/nav-390.png' });
console.log(JSON.stringify(items));
// language switch check
await p.click('header button[aria-label]:last-of-type').catch(()=>{});
await b.close();
