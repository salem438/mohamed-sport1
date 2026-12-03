Mohamed Sport Store - نسخة مربوطة بقاعدة بيانات Firebase Firestore

طريقة التشغيل:
1. شغّل المشروع عبر سيرفر محلي (مثل Live Server في VS Code) أو ارفع المجلد بالكامل إلى استضافة ويب (مثل GitHub Pages أو Firebase Hosting).
   ملاحظة: لا تفتح index.html بالضغط المزدوج (file://) لأن Firebase SDK يستخدم ES Modules ويتطلب بروتوكول HTTP/HTTPS.
2. تأكد من تفعيل Cloud Firestore في مشروع Firebase (mohamed-sport-store-d54ea) وضبط قواعد الأمان (Firestore Rules) للسماح بالقراءة والكتابة في مجموعة store_data.

الملفات المحدثة:
- index.html: تم إضافة تهيئة Firebase v13.4.0 وربط Firestore.
- js/app.js: تم ربط جميع بيانات المتجر (المنتجات، الفواتير، المخزون، CRM، الإعدادات، والمستخدمين) بالمزامنة اللحظية مع Firestore.
- css/style.css: ملف التنسيقات.
