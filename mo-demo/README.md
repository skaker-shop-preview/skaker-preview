# سكاكر — موقع تجريبي ORBIT × LOCAL × Gumdrop

موقع ثابت (HTML واحد + صور حقيقية من مكتبة سكاكر) للمعاينة فقط، مش متجر فعلي ومش مربوط بـEasy Orders.

## اللي فيه
- روح ORBIT: غامق، بينك صارخ، أخضر حمضي، حائط براندات، قصص كوريا/أمريكا/إيطاليا.
- تنظيم LOCAL: هيدر ثابت، بحث، فلاتر بلد/براند، شريط موبايل سفلي.
- Gumdrop: Build Your Box (6 منتجات) + رسالة هدية + شريط شحن مجاني فوق 999 ج.م.
- سلة جانبية بتحسب، والطلب بيتبعت واتساب (التجمع 201019980049 / مدينة نصر 201040677662).
- عربي RTL سليم، العملة «ج.م» بعد الرقم، أسعار تجريبية من معاينة 18/12/2026.

## تشغيل محلي
افتح `index.html` في المتصفح، أو:
```bash
python3 -m http.server 8000
# http://localhost:8000
```

## رفع GitHub Pages
GitHub مش مربوط عندنا، فالرفع يدوي:
1. اعمل repo جديد على GitHub (مثلًا `skaker-preview`)، Public.
2. ارفع محتويات المجلد ده (`index.html` + `assets/` + `README.md`) — من واجهة GitHub: Add file → Upload files، أو بالـgit:
```bash
git remote add origin https://github.com/<username>/skaker-preview.git
git branch -M main
git push -u origin main
```
3. في الـrepo: Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.
4. بعد دقيقة الموقع هيبقى على `https://<username>.github.io/skaker-preview/`.

## ملاحظات
- الصور حقيقية من `~/workspace/skaker-video-assets/` (منتجات ومحل)، مضغوطة WebP.
- إيلي ملهاش صورة منتج في المكتبة، فمستخدمة صورة رف القهوة الحقيقية مؤقتًا.
- قبل أي نشر فعلي: راجع الأسعار والأوزان والمخزون، واربط الدفع/الطلبات بالمتجر الحقيقي.
