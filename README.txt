Mohamed Sport Store - نسخة مربوطة بقاعدة بيانات Firebase Firestore مع تحسين التنسيق وإضافة شاشة ترحيبية

طريقة التشغيل:
1. شغّل المشروع عبر سيرفر محلي (مثل Live Server في VS Code) أو ارفع المجلد بالكامل إلى استضافة ويب (مثل GitHub Pages أو Firebase Hosting).
   ملاحظة: لا تفتح index.html بالضغط المزدوج (file://) لأن Firebase SDK يستخدم ES Modules ويتطلب بروتوكول HTTP/HTTPS.
2. تأكد من تفعيل Cloud Firestore في مشروع Firebase (mohamed-sport-store-d54ea) وضبط قواعد الأمان (Firestore Rules) للسماح بالقراءة والكتابة في مجموعة store_data.

أبرز التحسينات:
- شاشة ترحيبية (Welcome Screen) بتصميم ذهبي وكحلي مع اختصارات سريعة للأقسام، زر دخول فوري، زر فتح لوحة التحكم، وإمكانية إعادة عرضها من الشريط العلوي.
- تحسين التنسيق وضمان وضوح النصوص والأزرار على الموبايل والكمبيوتر.
- مزامنة لحظية كاملة مع Firebase Firestore.
