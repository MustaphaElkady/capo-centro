import { chromium } from 'playwright';
import fs from 'fs';
const shots = [
  ['login', 'ADMIN_LOGIN', 'تسجيل الدخول: بريدك وكلمة المرور للدخول إلى لوحة التحكم.'],
  ['dashboard', '/downloads/cloud-browser-20261227-144359.png', 'لوحة التحكم: ملخص سريع للحجوزات والرحلات والرسائل.'],
  ['trips', '/downloads/cloud-browser-20261227-144322.png', 'الرحلات: كل رحلاتك مع السعر وعدد الصور، وزر التعديل لكل رحلة.'],
  ['trip-edit', '/downloads/cloud-browser-20261227-144331.png', 'تعديل الرحلة: السعر والمدة والعنوان والنصوص والصور.'],
  ['bookings', '/downloads/cloud-browser-20261227-144335.png', 'الحجوزات: كل طلب جديد، تؤكده أو ترفضه من هنا.'],
  ['hotels', '/downloads/cloud-browser-20261227-144339.png', 'العقارات: الاسم والسعر وأمنيات الغرف والصور.'],
  ['guides', '/downloads/cloud-browser-20261227-144343.png', 'المرشدون: الاسم والصورة، ولا يظهر المرشد قبل تأشير إذن النشر.'],
  ['faq', '/downloads/cloud-browser-20261227-144351.png', 'الأسئلة الشائعة: أضف سؤالاً وجوابه بكل اللغات.'],
  ['settings', '/downloads/cloud-browser-20261227-144412.png', 'الإعدادات: الاسم القانوني ورقم الترخيص والعنوان وأرقام التواصل.'],
];
const b = await chromium.launch({ channel:'chrome' });
// capture the sign-in page from the local build (same UI, pre-auth)
const lp = await b.newPage({ viewport:{width:1280,height:720} });
await lp.goto('http://localhost:3100/en/admin/login', { waitUntil:'networkidle' });
await lp.waitForTimeout(500);
await lp.screenshot({ path:'/tmp/login-shot.png' });
await lp.close();

for (const [name, src, caption] of shots) {
  const file = src === 'ADMIN_LOGIN' ? '/tmp/login-shot.png' : src;
  const b64 = fs.readFileSync(file).toString('base64');
  const p = await b.newPage({ viewport:{width:1280,height:800} });
  await p.setContent(`<body style="margin:0;background:#FCF9F1;font-family:'Noto Naskh Arabic','Segoe UI',Arial,sans-serif">
    <img src="data:image/png;base64,${b64}" style="display:block;width:1280px">
    <div dir="rtl" style="background:#063D40;color:#FCF9F1;padding:22px 28px;font-size:24px;line-height:1.5;border-top:6px solid #F4DCAE">${caption}</div>
  </body>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path:`/downloads/admin-ar-${name}.png`, fullPage:true });
  await p.close();
}
await b.close();
console.log('composed');
