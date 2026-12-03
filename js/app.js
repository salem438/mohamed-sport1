

/* ===== Script section 2 ===== */
const STORAGE = {
      PRODUCTS: 'ms_v3_products',
      CATEGORIES: 'ms_v3_categories',
      MATERIALS: 'ms_v3_materials',
      CART: 'ms_v3_cart',
      CUSTOMER_DRAFT: 'ms_v3_customer_draft',
      WISHLIST: 'ms_v3_wishlist',
      ORDERS: 'ms_v3_orders',
      STOCK_LOGS: 'ms_v3_stock_logs',
      SETTINGS: 'ms_v3_settings',
      USERS: 'ms_v3_users',
      SESSION: 'ms_v3_session',
      EXPENSES: 'ms_v3_expenses',
      LOYALTY: 'ms_v3_loyalty'
    };

    const BASE_CATEGORIES = [
      { id: 'all', label: 'الكل', icon: '🏆' },
      { id: 'cups', label: 'كؤوس رياضية', icon: '🥇' },
      { id: 'medals', label: 'ميداليات', icon: '🏅' },
      { id: 'plaques', label: 'دروع', icon: '💎' },
      { id: 'statues', label: 'مجسمات وباقات', icon: '⚽' }
    ];

    const DEFAULT_MATERIALS = ['بورسلين', 'معدن', 'كريستال', 'أكريليك وخشب'];

    const DEFAULT_SETTINGS = {
      storeName: 'محمد سبورت - كؤوس رياضية',
      storeSubtitle: 'MOHAMED SPORT • TROPHIES & MEDALS',
      whatsapp: '01100181646',
      defaultShipping: 85,
      defaultDiscount: 0,
      bannerText: 'متاح على الكؤوس والدروع وباقات البطولات • تجهيز سريع لكؤوس وميداليات البطولات'
    };

    const DEFAULT_USERS = [
      {
        id: 'admin',
        name: 'مدير عام',
        roleTitle: 'مدير عام (صلاحيات كاملة)',
        passcode: '1234',
        permissions: {
          products: true,
          addProduct: true,
          inventory: true,
          crm: true,
          reports: true,
          invoices: true,
          roles: true,
          settings: true,
          backup: true
        }
      },
      {
        id: 'stock_sales',
        name: 'مسؤول مخزون ومبيعات',
        roleTitle: 'مسؤول مخزون ومبيعات',
        passcode: '2222',
        permissions: {
          products: true,
          addProduct: true,
          inventory: true,
          crm: true,
          reports: true,
          invoices: false,
          roles: false,
          settings: false,
          backup: false
        }
      },
      {
        id: 'cashier',
        name: 'فواتير وCRM',
        roleTitle: 'فواتير وCRM',
        passcode: '3333',
        permissions: {
          products: false,
          addProduct: false,
          inventory: false,
          crm: true,
          reports: true,
          invoices: true,
          roles: false,
          settings: false,
          backup: false
        }
      }
    ];

    const INITIAL_PRODUCTS = [
      {
        id: 1,
        sku: 'MS-CUP-01',
        name: 'كأس بطولة النخبة الذهبي',
        category: 'cups',
        categoryLabel: 'كؤوس رياضية',
        material: 'معدن',
        size: '45 سم (كبير)',
        costPrice: 520,
        price: 890,
        stock: 18,
        badge: 'الأكثر مبيعاً',
        art: 'gold-cup',
        imageData: '',
        description: 'كأس بطولة معدني لامع بقاعدة ثابتة ومناسب لتكريم المركز الأول في البطولات مع إمكانية الحفر.'
      },
      {
        id: 2,
        sku: 'MS-CUP-02',
        name: 'كأس بورسلين ملكي مزخرف',
        category: 'cups',
        categoryLabel: 'كؤوس رياضية',
        material: 'بورسلين',
        size: '36 سم (وسط)',
        costPrice: 460,
        price: 790,
        stock: 12,
        badge: 'بورسلين فاخر',
        art: 'silver-cup',
        imageData: '',
        description: 'كأس بتشطيب بورسلين أنيق مع تفاصيل ذهبية ولمسة نهائية راقية للمناسبات والبطولات.'
      },
      {
        id: 3,
        sku: 'MS-MED-03',
        name: 'طقم ميداليات ذهبية وفضية وبرونزية',
        category: 'medals',
        categoryLabel: 'ميداليات',
        material: 'معدن',
        size: '6.5 سم قطر',
        costPrice: 310,
        price: 540,
        stock: 45,
        badge: '1 - 2 - 3',
        art: 'medals',
        imageData: '',
        description: 'ميداليات معدنية للمراكز الثلاثة الأولى بشرائط بطولات متينة.'
      },
      {
        id: 4,
        sku: 'MS-PLQ-04',
        name: 'درع بورسلين وكريستال للتكريم',
        category: 'plaques',
        categoryLabel: 'دروع',
        material: 'بورسلين',
        size: '24 × 18 سم',
        costPrice: 560,
        price: 980,
        stock: 9,
        badge: 'مميز',
        art: 'crystal',
        imageData: '',
        description: 'درع تكريم متين بخامة بورسلين مصقولة مناسب للشركات والأكاديميات والبطولات.'
      },
      {
        id: 5,
        sku: 'MS-ST-05',
        name: 'مجسم لاعب كرة قدم معدني',
        category: 'statues',
        categoryLabel: 'مجسمات وباقات',
        material: 'معدن',
        size: '30 سم',
        costPrice: 380,
        price: 670,
        stock: 4,
        badge: 'مخزون منخفض',
        art: 'statue',
        imageData: '',
        description: 'مجسم لاعب كرة قدم مثبّت على قاعدة مستقرة لجوائز أفضل لاعب والهداف.'
      },
      {
        id: 6,
        sku: 'MS-ST-06',
        name: 'مجسم بورسلين رياضي حديث',
        category: 'statues',
        categoryLabel: 'مجسمات وباقات',
        material: 'بورسلين',
        size: '28 سم',
        costPrice: 350,
        price: 610,
        stock: 15,
        badge: 'جديد',
        art: 'solo',
        imageData: '',
        description: 'مجسم بورسلين بتصميم عصري مناسب للبطولات الفردية والتكريمات الخاصة.'
      },
      {
        id: 7,
        sku: 'MS-PKG-07',
        name: 'باقة بطولة متكاملة (كؤوس + ميداليات)',
        category: 'statues',
        categoryLabel: 'مجسمات وباقات',
        material: 'معدن',
        size: 'باقة 24 لاعب',
        costPrice: 1550,
        price: 2450,
        stock: 7,
        badge: 'باقة بطولة',
        art: 'package',
        imageData: '',
        description: 'باقة متكاملة للدورات والبطولات تضم كؤوس المراكز وميداليات اللاعبين.'
      },
      {
        id: 8,
        sku: 'MS-CUP-08',
        name: 'كأس دوري معدني كلاسيكي',
        category: 'cups',
        categoryLabel: 'كؤوس رياضية',
        material: 'معدن',
        size: '32 سم',
        costPrice: 360,
        price: 630,
        stock: 0,
        badge: 'نفذت الكمية',
        art: 'bronze-cup',
        imageData: '',
        description: 'كأس كلاسيكي للمسابقات والدوريات المحلية؛ يمكن تزويد مخزونه بسهولة من لوحة التحكم.'
      }
    ];

    const appState = {
      products: [],
      categories: [],
      materials: [],
      cart: [],
      customerDraft: { name: '', phone: '', address: '', notes: '' },
      wishlist: [],
      orders: [],
      stockLogs: [],
      expenses: readJson('ms_v3_expenses', []),
      loyalty: readJson('ms_v3_loyalty', {}),
      settings: { ...DEFAULT_SETTINGS },
      users: [],
      session: null,
      activeCategory: 'all',
      activeMaterial: 'all',
      stockOnly: false,
      searchQuery: '',
      sortBy: 'featured',
      adminTab: 'products',
      editingProductId: null,
      uploadedProductImage: '',
      customCategoryInputOpen: false,
      activeBarcodeProductId: null,
      deferredPwaPrompt: null
    };

    const PRODUCTS_COLLECTION = 'store_products';

    const FIREBASE_SYNC_KEYS = new Set([
      STORAGE.CATEGORIES,
      STORAGE.MATERIALS,
      STORAGE.ORDERS,
      STORAGE.STOCK_LOGS,
      STORAGE.SETTINGS,
      STORAGE.USERS,
      STORAGE.EXPENSES,
      STORAGE.LOYALTY,
      'mss_returns_v1',
      'mss_quotes_v1',
      'mss_production_v1',
      'mss_treasury_v1',
      'mss_activity_v1',
      'mss_shipping_companies_v1',
      'mss_documents_v1',
      'mss_customizations_v1'
    ]);

    let __isRemoteApplying = false;

    function saveProductsLocalCache(products) {
      try {
        window.localStorage.setItem(STORAGE.PRODUCTS, JSON.stringify(products));
      } catch (_e) {
        try {
          // If localStorage quota is full due to base64 images, cache lightweight metadata locally
          const slim = products.map((p) => ({ ...p, imageData: '' }));
          window.localStorage.setItem(STORAGE.PRODUCTS, JSON.stringify(slim));
        } catch (_e2) {}
      }
    }

    function pushSingleProductToFirebase(product) {
      if (__isRemoteApplying || !product || product.id === undefined || product.id === null) return;
      if (!window.MS_FIREBASE || !window.MS_FIREBASE.ready) return;
      try {
        const { db, doc, setDoc } = window.MS_FIREBASE;
        setDoc(
          doc(db, PRODUCTS_COLLECTION, String(product.id)),
          {
            ...product,
            id: Number(product.id),
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        ).catch((err) => {
          console.warn('Firebase product save error:', product.id, err);
          showToast('⚠️ تعذر مزامنة المنتج سحابياً — تأكد من حجم الصورة أو الاتصال بالإنترنت');
        });
      } catch (e) {
        console.warn('Firebase product write exception:', e);
      }
    }

    function deleteSingleProductFromFirebase(productId) {
      if (__isRemoteApplying || productId === undefined || productId === null) return;
      if (!window.MS_FIREBASE || !window.MS_FIREBASE.ready) return;
      try {
        const { db, doc, deleteDoc } = window.MS_FIREBASE;
        deleteDoc(doc(db, PRODUCTS_COLLECTION, String(productId))).catch((err) => {
          console.warn('Firebase product delete error:', productId, err);
        });
      } catch (e) {
        console.warn('Firebase product delete exception:', e);
      }
    }

    function pushAllProductsIndividuallyToFirebase(products) {
      if (!Array.isArray(products)) return;
      products.forEach((p) => pushSingleProductToFirebase(p));
    }

    function pushKeyToFirebase(key, val) {
      if (__isRemoteApplying) return;
      if (key === STORAGE.PRODUCTS) {
        saveProductsLocalCache(val);
        pushAllProductsIndividuallyToFirebase(val);
        return;
      }
      if (!FIREBASE_SYNC_KEYS.has(key)) return;
      if (!window.MS_FIREBASE || !window.MS_FIREBASE.ready) return;
      try {
        const { db, doc, setDoc } = window.MS_FIREBASE;
        setDoc(
          doc(db, 'store_data', key),
          {
            value: JSON.stringify(val),
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        ).catch((err) => console.warn('Firebase sync error:', key, err));
      } catch (e) {
        console.warn('Firebase write exception:', e);
      }
    }

    function readJson(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
      } catch (_e) {
        return fallback;
      }
    }

    function writeJson(key, val) {
      if (key === STORAGE.PRODUCTS) {
        saveProductsLocalCache(val);
        return;
      }
      try {
        window.localStorage.setItem(key, JSON.stringify(val));
      } catch (_e) {}
      pushKeyToFirebase(key, val);
    }

    function setText(id, txt) {
      try {
        const el = document.getElementById(id);
        if (el) el.textContent = String(txt ?? '');
      } catch (_e) {}
    }

    function setHtml(id, html) {
      try {
        const el = document.getElementById(id);
        if (el) el.innerHTML = String(html ?? '');
      } catch (_e) {}
    }

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function escAttr(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function fmtMoney(num) {
      return `${Number(num || 0).toLocaleString('ar-EG')} ج.م`;
    }

    function normalizePhoneForWa(rawPhone) {
      let digits = String(rawPhone || '').replace(/\D/g, '');
      if (!digits) return '';
      if (digits.startsWith('00')) digits = digits.slice(2);
      if (digits.startsWith('0') && digits.length === 11) {
        digits = '20' + digits.slice(1);
      }
      return digits;
    }

    function dismissSplash() {
      try {
        const sp = document.getElementById('splashScreen');
        if (!sp) return;
        sp.classList.add('opacity-0', 'pointer-events-none');
        window.setTimeout(() => {
          try { sp.style.display = 'none'; } catch (_e) {}
        }, 450);
      } catch (_e) {}
    }

    // PWA Setup (Safe for sandboxed/iframe previews)
    function initPwaSupport() {
      try {
        const initialTopBtn = document.getElementById('pwaInstallTopBtn');
        if (initialTopBtn) {
          initialTopBtn.classList.remove('hidden');
          initialTopBtn.classList.add('inline-flex');
        }
        window.addEventListener('beforeinstallprompt', (e) => {
          e.preventDefault();
          appState.deferredPwaPrompt = e;
          const topBtn = document.getElementById('pwaInstallTopBtn');
          if (topBtn) {
            topBtn.classList.remove('hidden');
            topBtn.classList.add('inline-flex');
          }
        });

        const iconSvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="40" fill="#0F172A"/><path d="M54 52h84v28a42 42 0 0 1-84 0V52zm24 94h36v14H78v-14zm12-16h12v16H90v-16zM38 56h12v18a20 20 0 0 1-12-18zm104 0h12a20 20 0 0 1-12 18V56z" fill="#D4AF37"/></svg>`);
        const manifestData = {
          name: appState.settings.storeName || 'محمد سبورت - كؤوس رياضية',
          short_name: 'محمد سبورت',
          start_url: './',
          scope: './',
          display: 'standalone',
          background_color: '#0F172A',
          theme_color: '#0F172A',
          dir: 'rtl',
          lang: 'ar',
          icons: [
            {
              src: `data:image/svg+xml,${iconSvg}`,
              sizes: '192x192',
              type: 'image/svg+xml',
              purpose: 'any maskable'
            },
            {
              src: `data:image/svg+xml,${iconSvg}`,
              sizes: '512x512',
              type: 'image/svg+xml',
              purpose: 'any maskable'
            }
          ]
        };

        if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          const blob = new Blob([JSON.stringify(manifestData)], { type: 'application/manifest+json' });
          const mUrl = URL.createObjectURL(blob);
          const link = document.createElement('link');
          link.rel = 'manifest';
          link.href = mUrl;
          document.head.appendChild(link);
        }

        if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
          const swCode = `
            self.addEventListener('install', (e) => { self.skipWaiting(); });
            self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
          `;
          if (typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
            const swBlob = new Blob([swCode], { type: 'application/javascript' });
            const swUrl = URL.createObjectURL(swBlob);
            navigator.serviceWorker.register(swUrl).catch(() => {});
          }
        }
      } catch (_e) {}
    }

    function openPwaInstallGuideModal() {
      let guideModal = document.getElementById('pwaInstallGuideModal');
      if (!guideModal) {
        guideModal = document.createElement('div');
        guideModal.id = 'pwaInstallGuideModal';
        guideModal.className = 'fixed inset-0 z-[70] bg-slate-950/75 flex items-center justify-center p-4';
        guideModal.innerHTML = `
          <div class="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-modal-pop" dir="rtl">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 class="font-black text-base text-slate-900 flex items-center gap-2">
                <span>📲</span>
                <span>تثبيت تطبيق المتجر على الهاتف</span>
              </h3>
              <button type="button" onclick="document.getElementById('pwaInstallGuideModal')?.remove()" class="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs">✕</button>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              إذا لم تظهر نافذة التثبيت التلقائية من المتصفح مباشرة، يمكنك تثبيت التطبيق كتطبيق مستقل على الشاشة الرئيسية بسهولة:
            </p>
            <div class="space-y-2.5 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div><strong class="text-slate-900">• أندرويد (Chrome):</strong> اضغط على الثلاث نقاط <span class="font-black">(⋮)</span> بالأعلى ثم اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</div>
              <div><strong class="text-slate-900">• آيفون (Safari):</strong> اضغط على زر المشاركة <span class="font-black">(⬆️)</span> ثم اختر <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</div>
            </div>
            <button type="button" onclick="document.getElementById('pwaInstallGuideModal')?.remove()" class="w-full py-3 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-xs sm:text-sm transition">
              فهمت، إغلاق
            </button>
          </div>
        `;
        document.body.appendChild(guideModal);
      }
    }

    function triggerPwaInstall() {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        showToast('التطبيق مثبت ويعمل بالفعل على جهازك');
        return;
      }
      try {
        if (appState.deferredPwaPrompt && typeof appState.deferredPwaPrompt.prompt === 'function') {
          const promptEvt = appState.deferredPwaPrompt;
          promptEvt.prompt();
          promptEvt.userChoice.then((choiceResult) => {
            appState.deferredPwaPrompt = null;
            if (choiceResult && choiceResult.outcome === 'accepted') {
              showToast('تم بدء تثبيت التطبيق بنجاح');
            } else {
              openPwaInstallGuideModal();
            }
          }).catch(() => {
            openPwaInstallGuideModal();
          });
          return;
        }
      } catch (_e) {}
      openPwaInstallGuideModal();
    }

    function getCurrentUser() {
      if (!appState.session || !appState.session.userId) return null;
      return appState.users.find((u) => u.id === appState.session.userId) || null;
    }

    function hasPermission(permKey) {
      const user = getCurrentUser();
      if (!user || !user.permissions) return false;
      if (user.id === 'admin') return true;
      return Boolean(user.permissions[permKey]);
    }

    function logStockMovement(productId, productName, changeQty, reason) {
      appState.stockLogs.unshift({
        id: 'LOG-' + Date.now().toString().slice(-6),
        date: new Date().toLocaleString('ar-EG'),
        productId,
        productName,
        changeQty,
        reason
      });
      if (appState.stockLogs.length > 100) appState.stockLogs.length = 100;
      writeJson(STORAGE.STOCK_LOGS, appState.stockLogs);
    }

    function getArtSvg(art) {
      if (art === 'silver-cup') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><path d="M34 22h52v21c0 15-11 26-26 26s-26-11-26-26V22z" fill="#E2E8F0"/><path d="M34 28H22c0 14 6 22 15 24" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/><path d="M86 28h12c0 14-6 22-15 24" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/><rect x="55" y="69" width="10" height="19" rx="2" fill="#CBD5E1"/><rect x="35" y="92" width="50" height="14" rx="3" fill="#0F172A" stroke="#CBD5E1" stroke-width="1.5"/></svg>`;
      }
      if (art === 'bronze-cup') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><path d="M34 22h52v21c0 15-11 26-26 26s-26-11-26-26V22z" fill="#EA580C"/><path d="M34 28H22c0 14 6 22 15 24" fill="none" stroke="#FB923C" stroke-width="5" stroke-linecap="round"/><path d="M86 28h12c0 14-6 22-15 24" fill="none" stroke="#FB923C" stroke-width="5" stroke-linecap="round"/><rect x="55" y="69" width="10" height="19" rx="2" fill="#EA580C"/><rect x="35" y="92" width="50" height="14" rx="3" fill="#0F172A" stroke="#FB923C" stroke-width="1.5"/></svg>`;
      }
      if (art === 'medals') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><path d="M34 16l10 30h-7L27 16z" fill="#EF4444"/><path d="M86 16l-10 30h7l10-30z" fill="#3B82F6"/><circle cx="40" cy="66" r="17" fill="#FBBF24"/><circle cx="80" cy="66" r="17" fill="#CBD5E1"/><circle cx="60" cy="85" r="18" fill="#D97706" stroke="#FDE68A" stroke-width="1.5"/></svg>`;
      }
      if (art === 'crystal') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><polygon points="36,18 84,18 92,76 60,90 28,76" fill="#7DD3FC" fill-opacity="0.85" stroke="#E0F2FE" stroke-width="2"/><rect x="34" y="94" width="52" height="14" rx="3" fill="#0F172A" stroke="#7DD3FC" stroke-width="1.5"/></svg>`;
      }
      if (art === 'statue' || art === 'solo') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><circle cx="63" cy="24" r="8" fill="#FBBF24"/><path d="M55 36h16l6 20-10 6 4 24h-8l-2-18-10 10-6-5 12-15V36z" fill="#D4AF37"/><circle cx="40" cy="80" r="7" fill="#FDE68A"/><rect x="32" y="92" width="56" height="15" rx="3" fill="#0F172A" stroke="#D4AF37" stroke-width="1.5"/></svg>`;
      }
      if (art === 'package') {
        return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><path d="M22 34h26v12c0 8-6 14-13 14s-13-6-13-14V34z" fill="#D4AF37"/><rect x="22" y="70" width="28" height="8" rx="2" fill="#1E293B"/><polygon points="62,26 96,26 96,68 79,78 62,68" fill="#7DD3FC" stroke="#E0F2FE" stroke-width="1.5"/><circle cx="82" cy="89" r="11" fill="#FBBF24"/></svg>`;
      }
      return `<svg viewBox="0 0 120 120" class="w-16 h-16 sm:w-20 sm:h-20 mx-auto"><path d="M32 22h56v22c0 16-12 27-28 27s-28-11-28-27V22z" fill="#D4AF37"/><path d="M32 28H20c0 15 6 24 16 26" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/><path d="M88 28h12c0 15-6 24-16 26" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/><rect x="55" y="71" width="10" height="18" rx="2" fill="#D4AF37"/><rect x="34" y="94" width="52" height="14" rx="3" fill="#0F172A" stroke="#D4AF37" stroke-width="1.5"/></svg>`;
    }

    function renderProductMedia(prod) {
      if (prod.imageData && typeof prod.imageData === 'string' && prod.imageData.startsWith('data:image')) {
        return `<img src="${escAttr(prod.imageData)}" alt="${escAttr(prod.name)}" onerror="this.style.display='none'" class="product-card-img w-full h-56 sm:h-64 object-cover rounded-2xl mx-auto border border-trophy-gold/50 shadow-md" />`;
      }
      return getArtSvg(prod.art);
    }

    function applyBranding() {
      const s = appState.settings;
      document.title = `${s.storeName} — متجر ونظام إدارة`;
      setText('splashStoreTitle', s.storeName.split('-')[0].trim() || 'محمد سبورت');
      setText('splashStoreSub', s.storeSubtitle);
      setText('headerStoreName', s.storeName);
      setText('headerStoreSub', s.storeSubtitle);
      setText('sidebarStoreTitle', s.storeName);
      setText('footerStoreName', s.storeName);
      setText('footerCopyrightStore', s.storeName);
      setText('topBannerText', s.bannerText);
      setText('topWhatsappNumber', s.whatsapp);
      setText('sidebarWaText', s.whatsapp);
      setText('footerWhatsapp', s.whatsapp);
      setText('footerDevWa', s.whatsapp);

      const topWa = document.getElementById('topWhatsappLink');
      if (topWa) {
        const waClean = normalizePhoneForWa(s.whatsapp) || '201100181646';
        topWa.href = `https://wa.me/${waClean}`;
      }

      const topProd = appState.products[0];
      if (topProd) {
        setHtml('heroShowcaseBox', `
          <div class="mb-2">${renderProductMedia(topProd)}</div>
          <div class="text-sm font-black text-white">${esc(topProd.name)}</div>
          <div class="text-[11px] text-trophy-champagne mt-0.5">القسم: ${esc(topProd.categoryLabel)} • الخامة: ${esc(topProd.material)} • المقاس: ${esc(topProd.size)}</div>
          <div class="text-lg font-black text-trophy-gold mt-1">${fmtMoney(topProd.price)}</div>
        `);
      }
    }

    function renderNavigationAndFilters() {
      setHtml('categoryTabs', appState.categories.map((c) => {
        const active = appState.activeCategory === c.id;
        return `<button type="button" onclick="filterByCategory('${escAttr(c.id)}')" class="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${active ? 'bg-trophy-navy text-trophy-gold shadow-xs' : 'bg-white text-slate-700 hover:bg-amber-50 border border-slate-200'}"><span>${esc(c.icon || '🏷️')}</span><span>${esc(c.label)}</span></button>`;
      }).join(''));

      setHtml('sidebarCategoryShortcuts', appState.categories.filter((c) => c.id !== 'all').map((c) => {
        const cnt = appState.products.filter((p) => p.category === c.id).length;
        return `<button type="button" onclick="filterByCategory('${escAttr(c.id)}'); scrollToCatalog(); toggleSidebar(false);" class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:bg-amber-50 transition"><span>${esc(c.icon || '🏷️')} ${esc(c.label)}</span><span class="px-2 py-0.5 rounded-full bg-slate-100 text-xs">${cnt}</span></button>`;
      }).join(''));

      setHtml('footerCategoryLinks', appState.categories.filter((c) => c.id !== 'all').slice(0, 6).map((c) => `
        <li><button type="button" onclick="filterByCategory('${escAttr(c.id)}'); scrollToCatalog();" class="hover:text-trophy-gold transition">${esc(c.label)}</button></li>
      `).join(''));

      const mats = ['all', ...appState.materials];
      const matButtonsHtml = mats.map((m) => {
        const active = appState.activeMaterial === m;
        const label = m === 'all' ? 'الكل' : m;
        return `<button type="button" onclick="filterByMaterial('${escAttr(m)}')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${active ? 'bg-trophy-navy text-trophy-gold' : 'bg-slate-100 hover:bg-amber-50 text-slate-700'}">${esc(label)}</button>`;
      }).join('');
      setHtml('materialFilterPills', matButtonsHtml);
      setHtml('sidebarMaterialFilters', matButtonsHtml);
    }

    function getVisibleProducts() {
      let list = appState.products.slice();
      if (appState.activeCategory !== 'all') {
        list = list.filter((p) => p.category === appState.activeCategory);
      }
      if (appState.activeMaterial !== 'all') {
        list = list.filter((p) => p.material === appState.activeMaterial);
      }
      if (appState.stockOnly) {
        list = list.filter((p) => Number(p.stock) > 0);
      }
      if (appState.searchQuery.trim()) {
        const q = appState.searchQuery.trim().toLowerCase();
        list = list.filter((p) =>
          String(p.name).toLowerCase().includes(q) ||
          String(p.sku).toLowerCase().includes(q) ||
          String(p.material).toLowerCase().includes(q) ||
          String(p.size).toLowerCase().includes(q) ||
          String(p.categoryLabel).toLowerCase().includes(q) ||
          String(p.description).toLowerCase().includes(q)
        );
      }
      if (appState.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (appState.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (appState.sortBy === 'stock-desc') list.sort((a, b) => b.stock - a.stock);
      return list;
    }

    function renderCatalogGrid() {
      const list = getVisibleProducts();
      setText('resultsBadge', `عرض ${list.length} صنف`);

      const empty = document.getElementById('emptyState');
      if (list.length === 0) {
        setHtml('productsGrid', '');
        if (empty) empty.classList.remove('hidden');
        return;
      }
      if (empty) empty.classList.add('hidden');

      const html = list.map((p) => {
        const wished = appState.wishlist.includes(p.id);
        const inStock = Number(p.stock) > 0;
        return `
          <article class="bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-xl transition flex flex-col justify-between overflow-hidden">
            <div>
              <div class="bg-gradient-to-b from-slate-900 via-trophy-navy to-amber-950 p-3.5 sm:p-4 flex flex-col gap-3 text-white">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-trophy-gold text-slate-950">${esc(p.material)}</span>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/40 text-slate-200">${esc(p.sku)}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <button type="button" onclick="openBarcodeModal(${p.id})" title="طباعة باركود" aria-label="طباعة باركود" class="px-2 h-8 rounded-xl bg-white/15 hover:bg-trophy-gold text-white hover:text-slate-950 text-[10px] font-black flex items-center justify-center transition">
                      🏷️ باركود
                    </button>
                    <button type="button" onclick="toggleWishlist(${p.id})" aria-label="المفضلة" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white text-white hover:text-amber-600 flex items-center justify-center transition">
                      <svg class="w-4 h-4 ${wished ? 'fill-amber-400 text-amber-400' : ''}" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div class="w-full overflow-hidden rounded-2xl">${renderProductMedia(p)}</div>

                <div class="flex items-center justify-between text-[11px] pt-1">
                  <span class="px-2 py-0.5 rounded-md font-extrabold ${inStock ? 'bg-emerald-950/80 text-emerald-300' : 'bg-rose-950/80 text-rose-200'}">
                    ${inStock ? `المخزون: ${p.stock}` : 'نفذ من المخزون'}
                  </span>
                  <span class="text-trophy-champagne font-bold">${esc(p.size)}</span>
                </div>
              </div>

              <div class="p-3.5 sm:p-4 space-y-1.5 bg-white relative z-10">
                <span class="text-[11px] font-extrabold text-amber-800">${esc(p.categoryLabel)}</span>
                <h3 class="font-black text-sm sm:text-base text-slate-900 line-clamp-1">${esc(p.name)}</h3>
                <p class="text-xs text-slate-500 line-clamp-2">${esc(p.description)}</p>
              </div>
            </div>

            <div class="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-2.5 border-t border-slate-100 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-base sm:text-lg font-black text-slate-900">${fmtMoney(p.price)}</span>
                <span class="text-[11px] font-bold text-slate-500">خامة: ${esc(p.material)}</span>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="openProductDetails(${p.id})" class="py-2.5 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-trophy-gold/40 text-amber-950 font-black text-xs transition">
                  🔍 تفاصيل المنتج
                </button>
                <button
                  type="button"
                  ${!inStock ? 'disabled' : ''}
                  onclick="addToCart(${p.id})"
                  class="py-2.5 px-2.5 rounded-xl bg-trophy-navy hover:bg-trophy-gold disabled:bg-slate-300 disabled:cursor-not-allowed text-white hover:text-slate-950 font-black text-xs transition"
                >
                  + أضف للسلة
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      setHtml('productsGrid', html);
    }

    function filterByCategory(cat) {
      appState.activeCategory = cat;
      renderNavigationAndFilters();
      renderCatalogGrid();
    }

    function filterByMaterial(mat) {
      appState.activeMaterial = mat;
      renderNavigationAndFilters();
      renderCatalogGrid();
    }

    function toggleStockOnly(checked) {
      appState.stockOnly = Boolean(checked);
      renderCatalogGrid();
    }

    function handleSearch(val) {
      appState.searchQuery = String(val || '');
      const d = document.getElementById('desktopSearchInput');
      const m = document.getElementById('mobileSearchInput');
      const c = document.getElementById('clearSearchBtn');
      if (d && d.value !== appState.searchQuery) d.value = appState.searchQuery;
      if (m && m.value !== appState.searchQuery) m.value = appState.searchQuery;
      if (c) c.classList.toggle('hidden', appState.searchQuery.trim() === '');
      renderCatalogGrid();
    }

    function sortProducts(val) {
      appState.sortBy = val;
      const sel = document.getElementById('sortSelect');
      if (sel) sel.value = val;
      renderCatalogGrid();
    }

    function resetAllFilters() {
      appState.activeCategory = 'all';
      appState.activeMaterial = 'all';
      appState.stockOnly = false;
      appState.searchQuery = '';
      appState.sortBy = 'featured';
      handleSearch('');
      const cb = document.getElementById('stockOnlyCheckbox');
      if (cb) cb.checked = false;
      sortProducts('featured');
      renderNavigationAndFilters();
      renderCatalogGrid();
    }

    function scrollToCatalog() {
      try {
        const el = document.getElementById('catalogSection');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } catch (_e) {}
    }

    // Product Details Modal
    function openProductDetails(id) {
      const p = appState.products.find((item) => item.id === id);
      if (!p) return;
      setHtml('productDetailsBody', `
        <div class="bg-gradient-to-b from-slate-900 via-trophy-navy to-amber-950 p-6 text-white relative">
          <button type="button" onclick="closeModal('productDetailsModal')" aria-label="إغلاق" class="absolute top-4 left-4 p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white">✕</button>
          <div class="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right">
            <div class="shrink-0">${renderProductMedia(p)}</div>
            <div class="space-y-1">
              <span class="inline-block px-2.5 py-0.5 rounded-full bg-trophy-gold text-slate-950 text-[11px] font-black">${esc(p.sku)} • ${esc(p.categoryLabel)}</span>
              <h3 class="text-xl sm:text-2xl font-black">${esc(p.name)}</h3>
              <p class="text-xs sm:text-sm text-slate-200">${esc(p.description)}</p>
            </div>
          </div>
        </div>

        <div class="p-6 space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-400 block">السعر</span>
              <strong class="text-sm font-black text-slate-900">${fmtMoney(p.price)}</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-400 block">الخامة</span>
              <strong class="text-sm font-black text-amber-900">${esc(p.material)}</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-400 block">المقاس</span>
              <strong class="text-sm font-black text-slate-900">${esc(p.size)}</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-400 block">المخزون</span>
              <strong class="text-sm font-black ${Number(p.stock) > 0 ? 'text-emerald-700' : 'text-rose-600'}">${Number(p.stock) > 0 ? `${p.stock} قطعة` : 'نفذ'}</strong>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              ${Number(p.stock) <= 0 ? 'disabled' : ''}
              onclick="addToCart(${p.id}); closeModal('productDetailsModal'); toggleCart(true);"
              class="flex-1 py-3.5 rounded-xl bg-trophy-navy hover:bg-trophy-gold disabled:bg-slate-300 text-white hover:text-slate-950 font-black text-sm transition"
            >
              إضافة إلى السلة
            </button>
            <button type="button" onclick="closeModal('productDetailsModal'); openBarcodeModal(${p.id});" class="px-4 py-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-trophy-gold/40 text-amber-950 text-xs font-black">
              🏷️ باركود
            </button>
            <button type="button" onclick="toggleWishlist(${p.id}); openProductDetails(${p.id});" class="px-4 py-3.5 rounded-xl border border-slate-200 hover:bg-amber-50 text-xs font-extrabold">
              ${appState.wishlist.includes(p.id) ? '❤️ بالمفضلة' : '🤍 مفضلة'}
            </button>
          </div>
        </div>
      `);
      openModal('productDetailsModal');
    }

    // Barcode Modal
    function openBarcodeModal(productId) {
      const p = appState.products.find((item) => item.id === productId);
      if (!p) return;
      appState.activeBarcodeProductId = productId;
      setText('barcodeModalTitle', `باركود: ${p.name} (${p.sku})`);
      const inp = document.getElementById('barcodeCopiesInput');
      if (inp) inp.value = '2';
      renderBarcodeLabels();
      openModal('barcodeModal');
    }

    function renderBarcodeLabels() {
      const p = appState.products.find((item) => item.id === appState.activeBarcodeProductId);
      if (!p) return;
      const copies = Math.min(40, Math.max(1, Number(document.getElementById('barcodeCopiesInput')?.value || 1)));
      const cards = [];
      for (let i = 0; i < copies; i++) {
        cards.push(`
          <div class="p-3.5 rounded-2xl border border-slate-300 bg-white text-center space-y-1.5">
            <div class="text-[10px] font-black text-slate-500">${esc(appState.settings.storeName)}</div>
            <div class="text-xs font-black text-slate-900 truncate">${esc(p.name)}</div>
            <div class="barcode-bars w-full my-1"></div>
            <div class="text-xs font-mono font-black tracking-widest text-slate-900">${esc(p.sku)}</div>
            <div class="flex items-center justify-between text-[11px] font-extrabold text-slate-700 pt-1 border-t border-slate-100">
              <span>${esc(p.material)} • ${esc(p.size)}</span>
              <span class="text-amber-900 font-black">${fmtMoney(p.price)}</span>
            </div>
          </div>
        `);
      }
      setHtml('barcodeLabelsContainer', cards.join(''));
    }

    function printBarcodeZone() {
      const p = appState.products.find((item) => item.id === appState.activeBarcodeProductId);
      if (!p) return;
      const html = document.getElementById('barcodeLabelsContainer')?.innerHTML || '';
      setText('printZoneTag', 'ملصقات باركود');
      setText('printZoneHeading', `طباعة باركود — ${p.name}`);
      setHtml('printZoneContent', `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${html}</div>`);
      setHtml('printZoneActions', `
        <button type="button" onclick="window.print()" class="col-span-2 py-3 px-4 rounded-xl bg-trophy-navy hover:bg-slate-800 text-white font-black text-sm transition">
          🖨️ تأكيد الطباعة
        </button>
      `);
      openModal('printZoneModal');
    }

    // Cart, Clear Cart, Paid/Remaining & Checkout
    function addToCart(productId) {
      const p = appState.products.find((item) => item.id === productId);
      if (!p) return;
      if (Number(p.stock) <= 0) {
        showToast('هذا الصنف غير متوفر حالياً في المخزون');
        return;
      }

      const existing = appState.cart.find((item) => item.productId === productId);
      const currentInCart = existing ? existing.qty : 0;
      if (currentInCart + 1 > Number(p.stock)) {
        showToast(`الحد الأقصى المتاح في المخزون هو ${p.stock}`);
        return;
      }

      if (existing) {
        existing.qty += 1;
      } else {
        appState.cart.push({
          uid: `cart-${productId}`,
          productId: p.id,
          sku: p.sku,
          name: p.name,
          material: p.material,
          size: p.size,
          price: Number(p.price),
          costPrice: Number(p.costPrice || 0),
          qty: 1
        });
      }

      writeJson(STORAGE.CART, appState.cart);
      renderCartAndTotals();
      showToast(`تمت إضافة "${p.name}" للسلة`);
    }

    function updateItemQty(uid, delta) {
      const idx = appState.cart.findIndex((i) => i.uid === uid);
      if (idx === -1) return;
      const item = appState.cart[idx];
      const prod = appState.products.find((p) => p.id === item.productId);
      const maxStock = prod ? Number(prod.stock) : 9999;

      const nextQty = item.qty + delta;
      if (delta > 0 && nextQty > maxStock) {
        showToast(`الكمية المتاحة في المخزون: ${maxStock}`);
        return;
      }

      if (nextQty <= 0) {
        appState.cart.splice(idx, 1);
      } else {
        item.qty = nextQty;
      }

      writeJson(STORAGE.CART, appState.cart);
      renderCartAndTotals();
    }

    function deleteCartItem(uid) {
      appState.cart = appState.cart.filter((i) => i.uid !== uid);
      writeJson(STORAGE.CART, appState.cart);
      renderCartAndTotals();
      showToast('تم حذف الصنف من السلة');
    }

    function clearEntireCart() {
      if (appState.cart.length === 0) {
        showToast('السلة فارغة بالفعل');
        return;
      }
      appState.cart = [];
      writeJson(STORAGE.CART, appState.cart);
      const paidInp = document.getElementById('cartPaidInput');
      if (paidInp) paidInp.value = '0';
      renderCartAndTotals();
      showToast('تم إفراغ السلة بالكامل');
    }

    function syncCustomerDraft() {
      appState.customerDraft = {
        name: document.getElementById('cartCustName')?.value || '',
        phone: document.getElementById('cartCustPhone')?.value || '',
        address: document.getElementById('cartCustAddress')?.value || '',
        notes: document.getElementById('cartCustNotes')?.value || ''
      };
      writeJson(STORAGE.CUSTOMER_DRAFT, appState.customerDraft);
    }

    function payFullNetTotal() {
      const totals = recalcCartTotals();
      const paidInp = document.getElementById('cartPaidInput');
      if (paidInp) paidInp.value = String(totals.netTotal);
      recalcCartTotals();
    }

    function recalcCartTotals() {
      const subtotal = appState.cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
      const rawDiscount = Math.max(0, Number(document.getElementById('cartDiscountInput')?.value || 0));
      const discType = document.getElementById('cartDiscountType')?.value || 'amount';
      const shipping = Math.max(0, Number(document.getElementById('cartShippingInput')?.value || 0));
      const paidAmount = Math.max(0, Number(document.getElementById('cartPaidInput')?.value || 0));

      let discountValue = discType === 'percent' ? (subtotal * Math.min(100, rawDiscount)) / 100 : rawDiscount;
      discountValue = Math.min(subtotal, Math.round(discountValue));

      const netTotal = Math.max(0, subtotal - discountValue + shipping);
      const remaining = Math.max(0, netTotal - paidAmount);

      setText('cartSubtotalDisplay', fmtMoney(subtotal));
      setText('cartDiscountDisplay', `- ${fmtMoney(discountValue)}`);
      setText('cartShippingDisplay', fmtMoney(shipping));
      setText('cartPaidSummaryDisplay', fmtMoney(paidAmount));
      setText('cartNetTotalDisplay', fmtMoney(netTotal));
      setText('cartRemainingDisplay', fmtMoney(remaining));

      return { subtotal, discountValue, shipping, netTotal, paidAmount, remaining };
    }

    function renderCartAndTotals() {
      const totalQty = appState.cart.reduce((sum, i) => sum + Number(i.qty), 0);
      const subtotal = appState.cart.reduce((sum, i) => sum + Number(i.price) * Number(i.qty), 0);

      setText('cartBadge', totalQty);
      document.querySelectorAll('.cart-badge-sync').forEach((el) => { el.textContent = String(totalQty); });
      document.querySelectorAll('.header-cart-total-sync').forEach((el) => { el.textContent = fmtMoney(subtotal); });
      setText('mobileBottomCartCount', totalQty);
      setText('headerCartTotal', fmtMoney(subtotal));
      setText('cartSummaryText', `${totalQty} صنف في السلة`);

      const wBadge = document.getElementById('wishlistBadge');
      if (wBadge) {
        wBadge.textContent = String(appState.wishlist.length);
        wBadge.classList.toggle('hidden', appState.wishlist.length === 0);
      }

      const oBadge = document.getElementById('ordersBadge');
      if (oBadge) {
        const canSeeInvoices = Boolean(getCurrentUser() && hasPermission('invoices'));
        oBadge.textContent = String(appState.orders.length);
        oBadge.classList.toggle('hidden', !canSeeInvoices || appState.orders.length === 0);
      }

      if (appState.cart.length === 0) {
        setHtml('cartItemsList', `<div class="text-center py-7 px-3 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-xs sm:text-sm text-slate-500">السلة فارغة حالياً. أضف منتجات من المتجر.</div>`);
      } else {
        setHtml('cartItemsList', appState.cart.map((item) => `
          <div class="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <h4 class="font-black text-sm text-slate-900 truncate">${esc(item.name)}</h4>
              <p class="text-[11px] text-slate-500">خامة: ${esc(item.material)} • مقاس: ${esc(item.size)}</p>
              <p class="text-xs font-extrabold text-amber-800 mt-0.5">${fmtMoney(item.price * item.qty)}</p>
            </div>

            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="updateItemQty('${escAttr(item.uid)}', 1)" title="زيادة الكمية" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-900 font-black text-sm">+</button>
              <span class="w-6 text-center text-xs font-black">${item.qty}</span>
              <button type="button" onclick="updateItemQty('${escAttr(item.uid)}', -1)" title="إنقاص الكمية" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-900 font-black text-sm">-</button>
              <button type="button" onclick="deleteCartItem('${escAttr(item.uid)}')" title="حذف المنتج" aria-label="حذف المنتج" class="w-7 h-7 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white font-black text-xs transition mr-0.5">🗑</button>
            </div>
          </div>
        `).join(''));
      }

      const btn = document.getElementById('issueCartOrderBtn');
      if (btn) btn.disabled = appState.cart.length === 0;

      recalcCartTotals();
    }

    function processCartCheckout() {
      if (appState.cart.length === 0) return;

      const name = (document.getElementById('cartCustName')?.value || '').trim();
      const phone = (document.getElementById('cartCustPhone')?.value || '').trim();
      const address = (document.getElementById('cartCustAddress')?.value || '').trim();
      const notes = (document.getElementById('cartCustNotes')?.value || '').trim();
      const payment = document.getElementById('cartPaymentSelect')?.value || 'الدفع عند الاستلام';

      if (!name || !phone || !address) {
        showToast('يرجى إدخال اسم العميل ورقم الهاتف والعنوان داخل السلة');
        return;
      }

      for (const item of appState.cart) {
        const prod = appState.products.find((p) => p.id === item.productId);
        if (!prod || Number(prod.stock) < Number(item.qty)) {
          showToast(`الكمية المطلوبة من "${item.name}" غير متوفرة بالمخزون`);
          return;
        }
      }

      const totals = recalcCartTotals();

      appState.cart.forEach((item) => {
        const prod = appState.products.find((p) => p.id === item.productId);
        if (prod) {
          prod.stock = Math.max(0, Number(prod.stock) - Number(item.qty));
          logStockMovement(prod.id, prod.name, -Number(item.qty), 'بيع / إصدار فاتورة');
          pushSingleProductToFirebase(prod);
        }
      });
      saveProductsLocalCache(appState.products);

      const totalCost = appState.cart.reduce((sum, i) => sum + Number(i.costPrice || 0) * Number(i.qty), 0);
      const netProfit = (totals.subtotal - totals.discountValue) - totalCost;

      const order = {
        id: 'INV-' + Math.floor(100000 + Math.random() * 900000),
        dateIso: new Date().toISOString().slice(0, 10),
        dateDisplay: new Date().toLocaleString('ar-EG'),
        customer: { name, phone, address, notes },
        payment,
        items: appState.cart.map((i) => ({ ...i })),
        subtotal: totals.subtotal,
        discount: totals.discountValue,
        shipping: totals.shipping,
        total: totals.netTotal,
        paidAmount: totals.paidAmount,
        remainingAmount: totals.remaining,
        costTotal: totalCost,
        netProfit
      };

      order.status = order.status || 'جديد';
      saveNewOrder(order);

      appState.cart = [];
      writeJson(STORAGE.CART, appState.cart);

      appState.customerDraft = { name: '', phone: '', address: '', notes: '' };
      writeJson(STORAGE.CUSTOMER_DRAFT, appState.customerDraft);
      ['cartCustName', 'cartCustPhone', 'cartCustAddress', 'cartCustNotes'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      const paidInp = document.getElementById('cartPaidInput');
      if (paidInp) paidInp.value = '0';
      const shipInp = document.getElementById('cartShippingInput');
      if (shipInp) shipInp.value = '0';
      const discInp = document.getElementById('cartDiscountInput');
      if (discInp) discInp.value = '0';

      renderCatalogGrid();
      renderCartAndTotals();
      toggleCart(false);
      showToast(`تم إصدار الفاتورة ${order.id}`);
      openInvoiceModal(order.id);

      // Ask the store owner before opening WhatsApp with the invoice.
      const custWa = normalizePhoneForWa(phone);
      if (custWa && window.confirm(`تم إصدار الفاتورة ${order.id} بنجاح. هل تسمح بفتح واتساب لإرسال بيانات الفاتورة إلى العميل؟`)) {
        window.open(`https://wa.me/${custWa}?text=${formatInvoiceWhatsapp(order)}`, '_blank', 'noopener,noreferrer');
      }
    }

    function formatInvoiceWhatsapp(order) {
      const s = appState.settings;
      const lines = [
        `🏆 *فاتورة ${s.storeName}*`,
        `رقم الفاتورة: *${order.id}*`,
        `التاريخ: ${order.dateDisplay}`,
        `العميل: ${order.customer.name}`,
        `الهاتف: ${order.customer.phone}`,
        `العنوان: ${order.customer.address}`,
        order.customer.notes ? `ملاحظات/حفر: ${order.customer.notes}` : '',
        `طريقة الدفع: ${order.payment}`,
        `-------------------`,
        ...order.items.map((it, idx) => `${idx + 1}. ${it.name} (${it.material} - ${it.size}) × ${it.qty} = ${fmtMoney(it.price * it.qty)}`),
        `-------------------`,
        `إجمالي الأصناف: ${fmtMoney(order.subtotal)}`,
        `الخصم: - ${fmtMoney(order.discount)}`,
        `الشحن: ${fmtMoney(order.shipping)}`,
        `الصافي المطلوب: *${fmtMoney(order.total)}*`,
        `المدفوع: *${fmtMoney(order.paidAmount)}*`,
        `المتبقي: *${fmtMoney(order.remainingAmount)}*`
      ].filter(Boolean);
      return encodeURIComponent(lines.join('\n'));
    }

    function openInvoiceModal(orderId) {
      if (!getCurrentUser() || !hasPermission('invoices')) {
        showToast('🔒 الفواتير محمية — يرجى تسجيل الدخول بحساب لديه صلاحية الفواتير');
        appState.pendingPostLoginAction = { type: 'invoice', orderId };
        openAdminGate();
        return;
      }
      const order = appState.orders.find((o) => o.id === orderId);
      if (!order) return;

      setText('printZoneTag', 'فاتورة رسمية');
      setText('printZoneHeading', `فاتورة ${order.id}`);
      setHtml('printZoneContent', `
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
          <div class="font-black text-sm text-slate-900">${esc(appState.settings.storeName)}</div>
          <div><strong>رقم الفاتورة:</strong> ${esc(order.id)} • <strong>التاريخ:</strong> ${esc(order.dateDisplay)}</div>
          <div><strong>العميل:</strong> ${esc(order.customer.name)} • <strong>الهاتف:</strong> ${esc(order.customer.phone)}</div>
          <div><strong>العنوان:</strong> ${esc(order.customer.address)}</div>
          ${order.customer.notes ? `<div><strong>ملاحظات / حفر:</strong> ${esc(order.customer.notes)}</div>` : ''}
          <div><strong>طريقة الدفع:</strong> ${esc(order.payment)}</div>
        </div>

        <div class="border border-slate-200 rounded-2xl overflow-hidden">
          <table class="w-full text-right text-xs">
            <thead class="bg-slate-100 text-slate-700 font-black">
              <tr>
                <th class="p-2.5">الصنف</th>
                <th class="p-2.5">الخامة / المقاس</th>
                <th class="p-2.5">الكمية</th>
                <th class="p-2.5">الإجمالي</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${order.items.map((it) => `
                <tr>
                  <td class="p-2.5 font-bold text-slate-900">${esc(it.name)}</td>
                  <td class="p-2.5 text-slate-600">${esc(it.material)} • ${esc(it.size)}</td>
                  <td class="p-2.5 font-bold">${it.qty}</td>
                  <td class="p-2.5 font-black">${fmtMoney(it.price * it.qty)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="p-3.5 rounded-2xl bg-amber-50/70 border border-trophy-gold/40 space-y-1 text-xs">
          <div class="flex justify-between"><span>إجمالي الأصناف:</span><strong>${fmtMoney(order.subtotal)}</strong></div>
          <div class="flex justify-between text-emerald-700"><span>الخصم:</span><strong>- ${fmtMoney(order.discount)}</strong></div>
          <div class="flex justify-between"><span>مصاريف الشحن:</span><strong>${fmtMoney(order.shipping)}</strong></div>
          <div class="flex justify-between text-sm font-black text-slate-900 pt-1.5 border-t border-amber-200">
            <span>الصافي المطلوب:</span>
            <span class="text-amber-900">${fmtMoney(order.total)}</span>
          </div>
          <div class="flex justify-between text-emerald-800 font-black">
            <span>المدفوع:</span>
            <span>${fmtMoney(order.paidAmount)}</span>
          </div>
          <div class="flex justify-between text-rose-700 font-black">
            <span>المتبقي:</span>
            <span>${fmtMoney(Math.max(0, Number(order.total || 0) - Number(order.paidAmount || 0)))}</span>
          </div>
        </div>
      `);

      setHtml('printZoneActions', `
        <button id="invoiceWhatsappBtn" type="button" class="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition">
          💬 إرسال الفاتورة لواتساب العميل
        </button>
        <button type="button" onclick="window.print()" class="py-3 px-4 rounded-xl bg-trophy-navy hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm transition">
          🖨️ طباعة الفاتورة
        </button>
      `);

      const waBtn = document.getElementById('invoiceWhatsappBtn');
      if (waBtn) {
        const custWa = normalizePhoneForWa(order.customer.phone) || normalizePhoneForWa(appState.settings.whatsapp) || '201100181646';
        waBtn.onclick = () => {
          window.open(`https://wa.me/${custWa}?text=${formatInvoiceWhatsapp(order)}`, '_blank', 'noopener,noreferrer');
        };
      }

      openModal('printZoneModal');
    }

    // Admin Login, Roles, Add User & Dashboard
    function openAdminGate() {
      try {
        if (!Array.isArray(appState.users) || !appState.users.length) {
          appState.users = DEFAULT_USERS.map((u) => ({ ...u, permissions: { ...u.permissions } }));
          writeJson(STORAGE.USERS, appState.users);
        }

        const current = getCurrentUser();
        if (current) {
          openAdminDashboard();
          return;
        }
        populateLoginUsersSelect();
        const select = document.getElementById('loginUsername');
        if (select) select.value = appState.users[0]?.id || ''; 
        onLoginAccountChange();
        const pass = document.getElementById('loginPasscode');
        if (pass) pass.value = '';
        openModal('adminLoginModal');
      } catch (err) {
        console.error('Open admin gate error:', err);
        const modal = document.getElementById('adminLoginModal');
        if (modal) {
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
        const hint = document.getElementById('loginHintText');
        if (hint) hint.textContent = 'تعذر تجهيز الدخول. حدّث الصفحة ثم حاول مرة أخرى.';
      }
    }

    function populateLoginUsersSelect() {
      const sel = document.getElementById('loginUsername');
      if (!sel) return;
      sel.innerHTML = appState.users.map((u) => `<option value="${escAttr(u.id)}">${esc(u.name)} — ${esc(u.roleTitle)}</option>`).join('');
    }

    function onLoginAccountChange() {
      const selectedId = document.getElementById('loginUsername')?.value || 'admin';
      const user = appState.users.find((u) => u.id === selectedId);
      const passInput = document.getElementById('loginPasscode');
      if (passInput) passInput.value = '';
      setText('loginHintText', user ? `الصلاحية: ${user.roleTitle}` : 'لا يوجد مستخدم متاح؛ أعد تحميل الصفحة.');
    }

    function handleAdminLogin(event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      try {
        const userId = document.getElementById('loginUsername')?.value || 'admin';
        const code = String(document.getElementById('loginPasscode')?.value || '').trim();
        const user = appState.users.find((u) => u.id === userId);

        if (!user || user.passcode !== code) {
          setText('loginHintText', 'كلمة المرور غير صحيحة. جرّب 1234 لحساب مدير عام.');
          showToast('بيانات الدخول غير صحيحة');
          return false;
        }

        appState.session = { userId: user.id };
        writeJson(STORAGE.SESSION, appState.session);
        renderCartAndTotals();
        closeModal('adminLoginModal');
        showToast(`مرحباً ${user.name}`);
        if (appState.pendingPostLoginAction) {
          const act = appState.pendingPostLoginAction;
          appState.pendingPostLoginAction = null;
          if (act.type === 'orders') {
            openOrdersModal();
            return false;
          }
          if (act.type === 'invoice' && act.orderId) {
            openInvoiceModal(act.orderId);
            return false;
          }
        }
        openAdminDashboard();
        return false;
      } catch (err) {
        console.error('Admin login error:', err);
        setText('loginHintText', 'حدث خطأ أثناء تسجيل الدخول. أعد تحميل الصفحة وحاول مرة أخرى.');
        showToast('تعذر فتح لوحة التحكم؛ أعد تحميل الصفحة');
        return false;
      }
    }

    function logoutAdmin() {
      appState.session = null;
      writeJson(STORAGE.SESSION, null);
      renderCartAndTotals();
      closeModal('adminDashboardModal');
      showToast('تم تسجيل الخروج من لوحة التحكم');
    }

    function openAdminDashboard() {
      const user = getCurrentUser();
      if (!user) {
        openAdminGate();
        return;
      }
      setText('activeSessionLabel', `${user.name} (${user.roleTitle})`);
      const firstPermTab = ['products', 'inventory', 'crm', 'reports', 'invoices', 'roles', 'settings', 'backup', 'expenses', 'analytics', 'shipping', 'documents', 'orderflow', 'loyalty', 'returns', 'quotes', 'production', 'treasury', 'activity', 'customize'].find((t) => hasPermission(t)) || 'crm';
      switchAdminTab(firstPermTab);
      openModal('adminDashboardModal');
    }

    function switchAdminTab(tab) {
      if (!hasPermission(tab)) {
        showToast('ليس لديك صلاحية للوصول إلى هذا القسم');
        return;
      }
      appState.adminTab = tab;
      document.querySelectorAll('.adm-tab').forEach((btn) => {
        const isTarget = btn.id === `adm-tab-${tab}`;
        btn.className = isTarget
          ? 'adm-tab px-3.5 py-2 rounded-xl bg-trophy-navy text-trophy-gold shrink-0'
          : 'adm-tab px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-amber-50 shrink-0';
      });
      renderAdminTabContent();
    }

    function renderAdminTabContent() {
      const tab = appState.adminTab;
      if (tab === 'products') renderAdminProductsTab();
      else if (tab === 'inventory') renderAdminInventoryTab();
      else if (tab === 'crm') renderAdminCrmTab();
      else if (tab === 'reports') renderAdminReportsTab();
      else if (tab === 'invoices') renderAdminInvoicesTab();
      else if (tab === 'roles') renderAdminRolesTab();
      else if (tab === 'settings') renderAdminSettingsTab();
      else if (tab === 'backup') renderAdminBackupTab();
      else if (tab === 'expenses') renderAdminExpensesTab();
      else if (tab === 'analytics') renderAdminAnalyticsTab();
      else if (tab === 'shipping') renderShippingTab();
      else if (tab === 'documents') renderDocumentsTab();
      else if (tab === 'orderflow') renderAdminOrderflowTab();
      else if (tab === 'loyalty') renderAdminLoyaltyTab();
      else if (tab === 'returns') renderReturnsTab();
      else if (tab === 'quotes') renderQuotesTab();
      else if (tab === 'production') renderProductionTab();
      else if (tab === 'treasury') renderTreasuryTab();
      else if (tab === 'activity') renderActivityTab();
      else if (tab === 'customize') renderCustomizeTab();
    }

    // 1. Admin Products Tab (Standalone Add/Edit Product Modal + User Permission Check)
    function buildProductFormHtml() {
      const editing = appState.editingProductId ? appState.products.find((p) => p.id === appState.editingProductId) : null;
      const selectableCats = appState.categories.filter((c) => c.id !== 'all');
      const catOptionsHtml = selectableCats.map((c) => `<option value="${escAttr(c.id)}" ${(editing?.category || 'cups') === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
      const matOptionsHtml = appState.materials.map((m) => `<option value="${escAttr(m)}" ${(editing?.material || 'بورسلين') === m ? 'selected' : ''}>${esc(m)}</option>`).join('');

      return `
        <form onsubmit="saveAdminProduct(event)" class="space-y-3.5 text-xs">
          <div>
            <label class="block font-extrabold text-slate-700 mb-1">اسم المنتج *</label>
            <input id="admProdName" type="text" required value="${escAttr(editing?.name || '')}" placeholder="مثال: كأس بطولة ذهبي" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm outline-none" />
          </div>

          <div>
            <label for="admProdDescription" class="block font-extrabold text-slate-700 mb-1">وصف المنتج</label>
            <textarea id="admProdDescription" rows="3" placeholder="اكتب وصفاً يوضح خامة المنتج ومميزاته واستخدامه..." class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm outline-none resize-y">${esc(editing?.description || '')}</textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">السعر (ج.م) *</label>
              <input id="admProdPrice" type="number" min="1" required value="${escAttr(editing?.price ?? '')}" placeholder="750" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm font-bold outline-none" />
            </div>
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">تكلفة الشراء (ج.م)</label>
              <input id="admProdCost" type="number" min="0" value="${escAttr(editing?.costPrice ?? 0)}" placeholder="450" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm font-bold outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">المقاس *</label>
              <input id="admProdSize" type="text" required value="${escAttr(editing?.size || '35 سم')}" placeholder="مثال: 35 سم" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm outline-none" />
            </div>
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">الكمية بالمخزون *</label>
              <input id="admProdStock" type="number" min="0" required value="${escAttr(editing?.stock ?? 10)}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-trophy-gold text-sm font-bold outline-none" />
            </div>
          </div>

          <!-- Category Field + Button Next To It For Custom Category -->
          <div class="space-y-2">
            <label class="block font-extrabold text-slate-700">القسم</label>
            <div class="flex items-center gap-2">
              <select id="admProdCategory" class="flex-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-extrabold outline-none">
                ${catOptionsHtml}
              </select>
              <button type="button" onclick="toggleCustomCategoryBox()" class="px-3 py-2.5 rounded-xl bg-amber-100 hover:bg-trophy-gold text-amber-950 hover:text-slate-950 font-black text-xs shrink-0 transition">
                + قسم مخصص
              </button>
            </div>

            <div id="customCategoryBox" class="${appState.customCategoryInputOpen ? 'flex' : 'hidden'} items-center gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <input id="admCustomCategoryInput" type="text" placeholder="اكتب اسم قسم جديد..." class="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs outline-none" />
              <button type="button" onclick="createCustomCategory()" class="px-3 py-1.5 rounded-lg bg-trophy-navy text-trophy-gold font-black text-xs shrink-0">حفظ القسم</button>
            </div>
          </div>

          <!-- Material selector + Add custom material -->
          <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <label class="block font-extrabold text-slate-800">الخامة (بورسلين / معدن / إضافة خامة)</label>
            <select id="admProdMaterial" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold outline-none">
              ${matOptionsHtml}
            </select>
            <div class="flex items-center gap-2">
              <input id="admNewMaterialInput" type="text" placeholder="إضافة خامة جديدة..." class="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs outline-none" />
              <button type="button" onclick="addCustomMaterial()" class="px-3 py-1.5 rounded-lg bg-trophy-navy text-trophy-gold font-black text-xs shrink-0">+ إضافة خامة</button>
            </div>
          </div>

          <!-- Upload image from device -->
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <label for="admProdImageFile" class="block font-extrabold text-slate-800">تحميل صورة منتج من الجهاز</label>
            <input id="admProdImageFile" type="file" accept="image/*" onchange="handleProductImageUpload(event)" class="w-full text-xs text-slate-600 file:ml-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-trophy-navy file:text-trophy-gold file:font-black cursor-pointer" />
            <div id="admImagePreviewBox" class="pt-1">
              ${appState.uploadedProductImage ? `<img src="${escAttr(appState.uploadedProductImage)}" alt="معاينة" class="w-36 h-36 object-cover rounded-2xl border border-slate-300 shadow-xs" />` : `<span class="text-[11px] text-slate-400">لم يتم اختيار صورة (سيتم عرض رسم الجائزة الافتراضي)</span>`}
            </div>
          </div>

          <div class="flex items-center gap-2 pt-2">
            <button type="submit" class="flex-1 py-3 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-sm transition">
              ${editing ? 'حفظ التعديلات' : 'إضافة الصنف للمتجر'}
            </button>
            <button type="button" onclick="closeProductFormModal()" class="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm transition">
              إلغاء
            </button>
          </div>
        </form>
      `;
    }

    function openProductFormModal(productId = null) {
      if (!hasPermission('addProduct') && !hasPermission('products')) {
        showToast('⛔ ليس لديك صلاحية إضافة أو تعديل المنتجات');
        return;
      }
      if (productId) {
        const prod = appState.products.find((p) => p.id === productId);
        if (!prod) return;
        appState.editingProductId = productId;
        appState.uploadedProductImage = prod.imageData || '';
        setText('productFormModalTitle', `✏️ تعديل بيانات المنتج: ${prod.name}`);
      } else {
        appState.editingProductId = null;
        appState.uploadedProductImage = '';
        setText('productFormModalTitle', '➕ إضافة منتج جديد');
      }
      setHtml('productFormModalBody', buildProductFormHtml());
      openModal('productFormModal');
    }

    function closeProductFormModal() {
      appState.editingProductId = null;
      appState.uploadedProductImage = '';
      appState.customCategoryInputOpen = false;
      closeModal('productFormModal');
    }

    function renderAdminProductsTab() {
      const canAddOrEdit = hasPermission('addProduct') || hasPermission('products');
      setHtml('adminTabContent', `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 class="font-black text-base sm:text-lg text-slate-900">📦 إدارة المنتجات (${appState.products.length} صنف)</h3>
              <p class="text-xs text-slate-500 mt-0.5">إضافة منتجات جديدة أو تعديل الأسعار والمخزون والباركود</p>
            </div>
            ${canAddOrEdit ? `
              <button
                type="button"
                onclick="openProductFormModal()"
                class="px-5 py-2.5 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-xs sm:text-sm shadow-sm transition flex items-center gap-2 active:scale-95"
              >
                <span>➕</span>
                <span>إضافة منتج</span>
              </button>
            ` : `
              <span class="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-extrabold border border-rose-200">🔒 صلاحية عرض فقط</span>
            `}
          </div>

          <div class="space-y-2.5 max-h-[65vh] overflow-y-auto">
            ${appState.products.map((p) => `
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <div class="min-w-0 flex-1">
                  <div class="font-black text-sm text-slate-900 truncate">${esc(p.name)} <span class="text-[11px] text-slate-400">(${esc(p.sku)})</span></div>
                  <div class="text-[11px] text-slate-600 mt-0.5">قسم: <strong>${esc(p.categoryLabel)}</strong> • خامة: <strong>${esc(p.material)}</strong> • السعر: <strong>${fmtMoney(p.price)}</strong> • المخزون: <strong>${p.stock}</strong></div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="openBarcodeModal(${p.id})" class="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-trophy-gold text-slate-900 text-xs font-black">باركود</button>
                  ${canAddOrEdit ? `
                    <button type="button" onclick="startEditProduct(${p.id})" class="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold">تعديل</button>
                    <button type="button" onclick="deleteAdminProduct(${p.id})" class="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-extrabold transition">حذف</button>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `);
    }

    function toggleCustomCategoryBox() {
      appState.customCategoryInputOpen = !appState.customCategoryInputOpen;
      const box = document.getElementById('customCategoryBox');
      if (box) {
        box.classList.toggle('hidden', !appState.customCategoryInputOpen);
        box.classList.toggle('flex', appState.customCategoryInputOpen);
      }
      if (appState.customCategoryInputOpen) {
        const inp = document.getElementById('admCustomCategoryInput');
        if (inp) inp.focus();
      }
    }

    function createCustomCategory() {
      const inp = document.getElementById('admCustomCategoryInput');
      const label = (inp?.value || '').trim();
      if (!label) {
        showToast('اكتب اسم القسم المخصص أولاً');
        return;
      }

      let found = appState.categories.find((c) => c.label === label);
      if (!found) {
        const slug = 'cat_' + Date.now().toString().slice(-6);
        found = { id: slug, label, icon: '🏅' };
        appState.categories.push(found);
        writeJson(STORAGE.CATEGORIES, appState.categories);
      }

      appState.customCategoryInputOpen = false;
      renderNavigationAndFilters();
      if (document.getElementById('productFormModal') && !document.getElementById('productFormModal').classList.contains('hidden')) {
        setHtml('productFormModalBody', buildProductFormHtml());
      } else {
        renderAdminProductsTab();
      }
      const sel = document.getElementById('admProdCategory');
      if (sel) sel.value = found.id;
      showToast(`تمت إضافة القسم "${label}"`);
    }

    function addCustomMaterial() {
      const inp = document.getElementById('admNewMaterialInput');
      const val = (inp?.value || '').trim();
      if (!val) {
        showToast('اكتب اسم الخامة أولاً');
        return;
      }
      if (!appState.materials.includes(val)) {
        appState.materials.push(val);
        writeJson(STORAGE.MATERIALS, appState.materials);
      }
      renderNavigationAndFilters();
      if (document.getElementById('productFormModal') && !document.getElementById('productFormModal').classList.contains('hidden')) {
        setHtml('productFormModalBody', buildProductFormHtml());
      } else {
        renderAdminProductsTab();
      }
      const sel = document.getElementById('admProdMaterial');
      if (sel) sel.value = val;
      showToast(`تمت إضافة الخامة "${val}"`);
    }

    function compressImageDataUrl(dataUrl, maxDim = 800, quality = 0.78) {
      return new Promise((resolve) => {
        try {
          const img = new Image();
          img.onload = () => {
            try {
              let w = img.width || maxDim;
              let h = img.height || maxDim;
              if (w > maxDim || h > maxDim) {
                if (w >= h) {
                  h = Math.round((h * maxDim) / w);
                  w = maxDim;
                } else {
                  w = Math.round((w * maxDim) / h);
                  h = maxDim;
                }
              }
              const canvas = document.createElement('canvas');
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext('2d');
              if (!ctx) {
                resolve(dataUrl);
                return;
              }
              ctx.drawImage(img, 0, 0, w, h);
              const compressed = canvas.toDataURL('image/jpeg', quality);
              resolve(compressed && compressed.length < dataUrl.length ? compressed : dataUrl);
            } catch (_e) {
              resolve(dataUrl);
            }
          };
          img.onerror = () => resolve(dataUrl);
          img.src = dataUrl;
        } catch (_e) {
          resolve(dataUrl);
        }
      });
    }

    function handleProductImageUpload(event) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')) {
        showToast('يرجى اختيار ملف صورة صالح');
        return;
      }
      try {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const rawDataUrl = String(e?.target?.result || '');
          const optimized = await compressImageDataUrl(rawDataUrl, 800, 0.78);
          appState.uploadedProductImage = optimized;
          const box = document.getElementById('admImagePreviewBox');
          if (box && appState.uploadedProductImage) {
            box.innerHTML = `<img src="${escAttr(appState.uploadedProductImage)}" alt="معاينة الصورة" class="w-36 h-36 object-cover rounded-2xl border border-slate-300 shadow-xs" />`;
          }
        };
        reader.readAsDataURL(file);
      } catch (_e) {
        showToast('تعذر قراءة الصورة من الجهاز');
      }
    }

    function saveAdminProduct(event) {
      event.preventDefault();
      const name = (document.getElementById('admProdName')?.value || '').trim();
      const description = (document.getElementById('admProdDescription')?.value || '').trim();
      const price = Math.max(1, Number(document.getElementById('admProdPrice')?.value || 0));
      const costPrice = Math.max(0, Number(document.getElementById('admProdCost')?.value || 0));
      const size = (document.getElementById('admProdSize')?.value || '').trim();
      const stock = Math.max(0, Number(document.getElementById('admProdStock')?.value || 0));
      const category = document.getElementById('admProdCategory')?.value || 'cups';
      const material = document.getElementById('admProdMaterial')?.value || 'معدن';
      const catObj = appState.categories.find((c) => c.id === category);

      if (!name || !size) {
        showToast('يرجى إدخال اسم المنتج والمقاس');
        return;
      }

      if (appState.editingProductId) {
        const prod = appState.products.find((p) => p.id === appState.editingProductId);
        if (prod) {
          const diff = stock - Number(prod.stock);
          prod.name = name;
          prod.price = price;
          prod.costPrice = costPrice;
          prod.size = size;
          prod.stock = stock;
          prod.category = category;
          prod.categoryLabel = catObj ? catObj.label : category;
          prod.material = material;
          prod.description = description;
          if (appState.uploadedProductImage) prod.imageData = appState.uploadedProductImage;
          if (diff !== 0) logStockMovement(prod.id, prod.name, diff, 'تعديل مخزون الصنف');
          pushSingleProductToFirebase(prod);
        }
        appState.editingProductId = null;
        appState.uploadedProductImage = '';
        showToast('تم تحديث بيانات الصنف');
      } else {
        const newId = Date.now();
        const newProd = {
          id: newId,
          sku: `MS-${String(appState.products.length + 10).padStart(2, '0')}`,
          name,
          category,
          categoryLabel: catObj ? catObj.label : category,
          material,
          size,
          costPrice,
          price,
          stock,
          badge: 'جديد',
          art: category === 'medals' ? 'medals' : (category === 'plaques' ? 'crystal' : 'gold-cup'),
          imageData: appState.uploadedProductImage || '',
          description: description || `صنف ${name} (${catObj ? catObj.label : category}) بخامة ${material} ومقاس ${size}.`,
          createdAt: new Date().toISOString()
        };
        appState.products.unshift(newProd);
        logStockMovement(newProd.id, newProd.name, stock, 'رصيد افتتاحي لصنف جديد');
        pushSingleProductToFirebase(newProd);
        appState.uploadedProductImage = '';
        showToast('تمت إضافة الصنف الجديد بنجاح');
      }

      saveProductsLocalCache(appState.products);
      applyBranding();
      renderNavigationAndFilters();
      renderCatalogGrid();
      closeProductFormModal();
      renderAdminProductsTab();
    }

    function startEditProduct(id) {
      openProductFormModal(id);
    }

    function cancelEditProduct() {
      closeProductFormModal();
    }

    function deleteAdminProduct(id) {
      appState.products = appState.products.filter((p) => p.id !== id);
      saveProductsLocalCache(appState.products);
      deleteSingleProductFromFirebase(id);
      renderNavigationAndFilters();
      renderCatalogGrid();
      renderAdminProductsTab();
      showToast('تم حذف الصنف');
    }

    // 2. Admin Inventory Tab
    function renderAdminInventoryTab() {
      const lowStock = appState.products.filter((p) => Number(p.stock) <= 5);
      setHtml('adminTabContent', `
        <div class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">إجمالي الأصناف</span>
              <div class="text-2xl font-black text-slate-900 mt-1">${appState.products.length}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">إجمالي قطع المخزون</span>
              <div class="text-2xl font-black text-emerald-700 mt-1">${appState.products.reduce((s, p) => s + Number(p.stock), 0)}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">أصناف منخفضة / نفدت (≤ 5)</span>
              <div class="text-2xl font-black text-rose-600 mt-1">${lowStock.length}</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">تعديل أرصدة المخزون</h3>
            <div class="space-y-2">
              ${appState.products.map((p) => `
                <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span class="font-black text-sm text-slate-900">${esc(p.name)}</span>
                    <span class="text-slate-500 mr-2">(${esc(p.material)} • ${esc(p.sku)})</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" onclick="adjustStockDirect(${p.id}, -1)" class="w-7 h-7 rounded-lg bg-white border font-black">-</button>
                    <span class="min-w-[44px] text-center font-black text-sm ${Number(p.stock) <= 5 ? 'text-rose-600' : 'text-emerald-700'}">${p.stock}</span>
                    <button type="button" onclick="adjustStockDirect(${p.id}, 1)" class="w-7 h-7 rounded-lg bg-white border font-black">+</button>
                    <button type="button" onclick="adjustStockDirect(${p.id}, 10)" class="px-2.5 py-1 rounded-lg bg-trophy-navy text-trophy-gold font-black">+10</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `);
    }

    function adjustStockDirect(id, delta) {
      const prod = appState.products.find((p) => p.id === id);
      if (!prod) return;
      const next = Math.max(0, Number(prod.stock) + Number(delta));
      const actualDelta = next - Number(prod.stock);
      prod.stock = next;
      if (actualDelta !== 0) logStockMovement(prod.id, prod.name, actualDelta, 'تعديل مباشر من المخزون');
      saveProductsLocalCache(appState.products);
      pushSingleProductToFirebase(prod);
      renderCatalogGrid();
      renderAdminInventoryTab();
    }

    // 3. Customer CRM Statement Tab
    function getCustomersSummaryList() {
      const map = new Map();
      appState.orders.forEach((o) => {
        const phoneKey = String(o.customer?.phone || '').trim() || o.customer?.name || 'عميل';
        const key = `${o.customer?.name || 'عميل'}__${phoneKey}`;
        if (!map.has(key)) {
          map.set(key, {
            key,
            name: o.customer?.name || 'عميل',
            phone: o.customer?.phone || '',
            address: o.customer?.address || '',
            ordersCount: 0,
            totalBilled: 0,
            totalPaid: 0,
            totalRemaining: 0,
            invoices: []
          });
        }
        const entry = map.get(key);
        entry.ordersCount += 1;
        entry.totalBilled += Number(o.total || 0);
        entry.totalPaid += Number(o.paidAmount || 0);
        entry.totalRemaining += Number(o.remainingAmount || 0);
        entry.invoices.push(o);
      });
      return Array.from(map.values());
    }

    function renderAdminCrmTab() {
      const customers = getCustomersSummaryList();
      setHtml('adminTabContent', `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">📇 كشف حساب العملاء (CRM)</h3>
            <p class="text-xs text-slate-500">متابعة إجمالي مشتريات كل عميل، المدفوع، والمتبقي، مع طباعة كشف الحساب أو إرساله واتساب أو تحصيل المتبقي.</p>

            ${customers.length === 0 ? `<p class="text-xs text-slate-500 py-4">لا توجد فواتير مسجلة لعملاء بعد.</p>` : `
              <div class="space-y-3">
                ${customers.map((c) => `
                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
                    <div class="space-y-1">
                      <div class="font-black text-sm text-slate-900">${esc(c.name)} <span class="text-slate-500 font-bold">(${esc(c.phone)})</span></div>
                      <div class="text-slate-500">العنوان: ${esc(c.address || '—')} • عدد الفواتير: <strong>${c.ordersCount}</strong></div>
                      <div class="flex flex-wrap gap-3 pt-1">
                        <span class="font-black text-slate-800">الإجمالي: ${fmtMoney(c.totalBilled)}</span>
                        <span class="font-black text-emerald-700">المدفوع: ${fmtMoney(c.totalPaid)}</span>
                        <span class="font-black ${c.totalRemaining > 0 ? 'text-rose-600' : 'text-emerald-700'}">المتبقي: ${fmtMoney(c.totalRemaining)}</span>
                      </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2 shrink-0">
                      <button type="button" onclick="openCustomerStatementModal('${escAttr(c.key)}')" class="px-3 py-2 rounded-xl bg-trophy-navy text-trophy-gold font-black">كشف حساب وطباعة</button>
                      <button type="button" onclick="sendCustomerStatementWhatsapp('${escAttr(c.key)}')" class="px-3 py-2 rounded-xl bg-emerald-600 text-white font-black">واتساب</button>
                      ${c.totalRemaining > 0 ? `<button type="button" onclick="settleCustomerRemaining('${escAttr(c.key)}')" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black">تحصيل المتبقي</button>` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      `);
    }

    function settleCustomerRemaining(customerKey) {
      let settledCount = 0;
      appState.orders.forEach((o) => {
        const phoneKey = String(o.customer?.phone || '').trim() || o.customer?.name || 'عميل';
        const k = `${o.customer?.name || 'عميل'}__${phoneKey}`;
        if (k === customerKey && Number(o.remainingAmount || 0) > 0) {
          o.paidAmount = Number(o.total || 0);
          o.remainingAmount = 0;
          settledCount += 1;
        }
      });
      if (settledCount > 0) {
        writeJson(STORAGE.ORDERS, appState.orders);
        renderAdminCrmTab();
        showToast('تم تحصيل المتبقي وتحديث كشف حساب العميل');
      }
    }

    function buildCustomerStatementText(customer) {
      const lines = [
        `📇 *كشف حساب عميل — ${appState.settings.storeName}*`,
        `العميل: *${customer.name}*`,
        `الهاتف: ${customer.phone}`,
        `عدد الفواتير: ${customer.ordersCount}`,
        `إجمالي المشتريات: *${fmtMoney(customer.totalBilled)}*`,
        `المدفوع: *${fmtMoney(customer.totalPaid)}*`,
        `المتبقي: *${fmtMoney(customer.totalRemaining)}*`,
        `-------------------`,
        ...customer.invoices.map((inv) => `• ${inv.id} (${inv.dateIso}) — الصافي: ${fmtMoney(inv.total)} | مدفوع: ${fmtMoney(inv.paidAmount)} | متبقي: ${fmtMoney(inv.remainingAmount)}`)
      ];
      return lines.join('\n');
    }

    function sendCustomerStatementWhatsapp(customerKey) {
      const cust = getCustomersSummaryList().find((c) => c.key === customerKey);
      if (!cust) return;
      const waNum = normalizePhoneForWa(cust.phone) || normalizePhoneForWa(appState.settings.whatsapp) || '201100181646';
      window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(buildCustomerStatementText(cust))}`, '_blank', 'noopener,noreferrer');
    }

    function openCustomerStatementModal(customerKey) {
      const cust = getCustomersSummaryList().find((c) => c.key === customerKey);
      if (!cust) return;

      setText('printZoneTag', 'كشف حساب عميل CRM');
      setText('printZoneHeading', `كشف حساب: ${cust.name}`);
      setHtml('printZoneContent', `
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
          <div class="font-black text-sm text-slate-900">${esc(appState.settings.storeName)} — كشف حساب عميل</div>
          <div><strong>العميل:</strong> ${esc(cust.name)} • <strong>الهاتف:</strong> ${esc(cust.phone)}</div>
          <div><strong>العنوان:</strong> ${esc(cust.address || '—')}</div>
        </div>

        <div class="grid grid-cols-3 gap-2.5 text-center text-xs">
          <div class="p-3 rounded-2xl bg-slate-50 border">
            <span class="text-slate-500 block">إجمالي المشتريات</span>
            <strong class="text-sm font-black text-slate-900">${fmtMoney(cust.totalBilled)}</strong>
          </div>
          <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
            <span class="text-emerald-700 block">المدفوع</span>
            <strong class="text-sm font-black text-emerald-800">${fmtMoney(cust.totalPaid)}</strong>
          </div>
          <div class="p-3 rounded-2xl bg-rose-50 border border-rose-200">
            <span class="text-rose-700 block">المتبقي</span>
            <strong class="text-sm font-black text-rose-700">${fmtMoney(cust.totalRemaining)}</strong>
          </div>
        </div>

        <div class="border border-slate-200 rounded-2xl overflow-hidden">
          <table class="w-full text-right text-xs">
            <thead class="bg-slate-100 text-slate-700 font-black">
              <tr>
                <th class="p-2.5">الفاتورة</th>
                <th class="p-2.5">التاريخ</th>
                <th class="p-2.5">الصافي</th>
                <th class="p-2.5">المدفوع</th>
                <th class="p-2.5">المتبقي</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${cust.invoices.map((inv) => `
                <tr>
                  <td class="p-2.5 font-black">${esc(inv.id)}</td>
                  <td class="p-2.5 text-slate-500">${esc(inv.dateIso)}</td>
                  <td class="p-2.5 font-bold">${fmtMoney(inv.total)}</td>
                  <td class="p-2.5 text-emerald-700 font-bold">${fmtMoney(inv.paidAmount)}</td>
                  <td class="p-2.5 text-rose-600 font-black">${fmtMoney(inv.remainingAmount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `);

      setHtml('printZoneActions', `
        <button type="button" onclick="sendCustomerStatementWhatsapp('${escAttr(cust.key)}')" class="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition">
          💬 إرسال كشف الحساب واتساب
        </button>
        <button type="button" onclick="window.print()" class="py-3 px-4 rounded-xl bg-trophy-navy hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm transition">
          🖨️ طباعة كشف الحساب
        </button>
      `);

      openModal('printZoneModal');
    }

    // 4. Admin Accounting & Reports Tab
    function renderAdminReportsTab() {
      const totalSales = appState.orders.reduce((s, o) => s + Number(o.total || 0), 0);
      const totalPaid = appState.orders.reduce((s, o) => s + Number(o.paidAmount || 0), 0);
      const totalRemaining = appState.orders.reduce((s, o) => s + Number(o.remainingAmount || 0), 0);
      const totalProfit = appState.orders.reduce((s, o) => s + Number(o.netProfit || 0), 0);

      setHtml('adminTabContent', `
        <div class="space-y-6">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">إجمالي المبيعات</span>
              <div class="text-xl sm:text-2xl font-black text-slate-900 mt-1">${fmtMoney(totalSales)}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">المدفوع المحصل</span>
              <div class="text-xl sm:text-2xl font-black text-emerald-700 mt-1">${fmtMoney(totalPaid)}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">المتبقي عند العملاء</span>
              <div class="text-xl sm:text-2xl font-black text-rose-600 mt-1">${fmtMoney(totalRemaining)}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <span class="text-slate-500">تقدير صافي الربح</span>
              <div class="text-xl sm:text-2xl font-black text-amber-800 mt-1">${fmtMoney(totalProfit)}</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-black text-base text-slate-900">تقرير الفواتير والحسابات (${appState.orders.length})</h3>
              <button type="button" onclick="exportSalesCsv()" class="px-3.5 py-2 rounded-xl bg-trophy-navy text-trophy-gold text-xs font-black">تصدير CSV</button>
            </div>
            ${appState.orders.length === 0 ? `<p class="text-xs text-slate-500">لا توجد فواتير مسجلة حتى الآن.</p>` : `
              <div class="overflow-x-auto">
                <table class="w-full text-right text-xs">
                  <thead class="bg-slate-100 text-slate-700 font-black">
                    <tr>
                      <th class="p-2.5">الفاتورة</th>
                      <th class="p-2.5">العميل</th>
                      <th class="p-2.5">الصافي</th>
                      <th class="p-2.5">المدفوع</th>
                      <th class="p-2.5">المتبقي</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${appState.orders.map((o) => `
                      <tr>
                        <td class="p-2.5 font-black">${esc(o.id)}</td>
                        <td class="p-2.5">${esc(o.customer.name)}</td>
                        <td class="p-2.5 font-black text-slate-900">${fmtMoney(o.total)}</td>
                        <td class="p-2.5 text-emerald-700 font-bold">${fmtMoney(o.paidAmount)}</td>
                        <td class="p-2.5 text-rose-600 font-black">${fmtMoney(o.remainingAmount)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        </div>
      `);
    }

    function exportSalesCsv() {
      const headers = ['InvoiceID,Date,Customer,Phone,Subtotal,Discount,Shipping,Total,Paid,Remaining'];
      const rows = appState.orders.map((o) =>
        `"${o.id}","${o.dateDisplay}","${o.customer.name}","${o.customer.phone}",${o.subtotal},${o.discount},${o.shipping},${o.total},${o.paidAmount},${o.remainingAmount}`
      );
      const blob = new Blob(['﻿' + headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mohamed-sport-report-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('تم تصدير تقرير الحسابات CSV');
    }

    // 5. Admin Invoices & Barcode Tab
    function renderAdminInvoicesTab() {
      setHtml('adminTabContent', `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">الفواتير الصادرة وطباعتها</h3>
            ${appState.orders.length === 0 ? `<p class="text-xs text-slate-500">لا توجد فواتير بعد.</p>` : appState.orders.map((o) => `
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <div class="font-black text-sm text-slate-900">${esc(o.id)} — ${esc(o.customer.name)} (${esc(o.customer.phone)})</div>
                  <div class="text-slate-500">${esc(o.dateDisplay)} • الصافي: <strong class="text-amber-900">${fmtMoney(o.total)}</strong> • مدفوع: <strong class="text-emerald-700">${fmtMoney(o.paidAmount)}</strong> • متبقي: <strong class="text-rose-600">${fmtMoney(o.remainingAmount)}</strong></div>
                </div>
                <button type="button" onclick="openInvoiceModal('${escAttr(o.id)}')" class="px-3.5 py-2 rounded-xl bg-trophy-navy text-trophy-gold font-black">عرض وطباعة الفاتورة</button>
              </div>
            `).join('')}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">طباعة باركود الأصناف</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              ${appState.products.map((p) => `
                <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-black text-slate-900 truncate">${esc(p.name)}</div>
                    <div class="text-[11px] text-slate-500">${esc(p.sku)} • ${fmtMoney(p.price)}</div>
                  </div>
                  <button type="button" onclick="openBarcodeModal(${p.id})" class="px-2.5 py-1.5 rounded-xl bg-trophy-navy text-trophy-gold font-black shrink-0">🏷️ باركود</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `);
    }

    // 6. Admin Users & Roles Tab (Create New User + Edit Permissions)
    function renderAdminRolesTab() {
      const permItems = [
        ['products', 'عرض قسم المنتجات'],
        ['addProduct', 'إضافة وتعديل المنتجات'],
        ['inventory', 'المخزون'],
        ['crm', 'كشف حساب CRM'],
        ['reports', 'الحسابات والتقارير'],
        ['invoices', 'الفواتير والباركود'],
        ['roles', 'المستخدمين والصلاحيات'],
        ['settings', 'إعدادات المتجر'],
        ['backup', 'النسخ الاحتياطي'],
        ['expenses', 'المصروفات والأرباح'], ['analytics', 'تحليل المبيعات والأرباح'], ['shipping', 'شركات الشحن والتوصيل'], ['documents', 'أرشيف المستندات والمرفقات'], ['orderflow', 'متابعة الطلبات'], ['loyalty', 'ولاء العملاء']
      ];

      setHtml('adminTabContent', `
        <div class="space-y-6">
          <!-- Add New User Form -->
          <form onsubmit="createNewSystemUser(event)" class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 text-xs">
            <h3 class="font-black text-base text-slate-900">➕ إضافة مستخدم جديد وتحديد صلاحياته</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label for="newUserName" class="block font-extrabold text-slate-700 mb-1">اسم المستخدم *</label>
                <input id="newUserName" type="text" required placeholder="مثال: أحمد محمود" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold outline-none" />
              </div>
              <div>
                <label for="newUserRole" class="block font-extrabold text-slate-700 mb-1">المسمى الوظيفي *</label>
                <input id="newUserRole" type="text" required placeholder="مثال: محاسب فرع" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none" />
              </div>
              <div>
                <label for="newUserPass" class="block font-extrabold text-slate-700 mb-1">رمز الدخول *</label>
                <input id="newUserPass" type="text" required placeholder="مثال: 4444" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-black outline-none" />
              </div>
            </div>

            <div>
              <span class="block font-extrabold text-slate-700 mb-2">الصلاحيات الممنوحة للمستخدم الجديد:</span>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                ${permItems.map(([k, lbl]) => `
                  <label class="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-700 cursor-pointer">
                    <input id="newperm-${k}" type="checkbox" ${['crm', 'reports', 'invoices'].includes(k) ? 'checked' : ''} class="accent-amber-500" />
                    <span>${lbl}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <button type="submit" class="px-6 py-2.5 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-xs sm:text-sm transition">
              + إضافة المستخدم
            </button>
          </form>

          <!-- Existing Users & Permissions -->
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h3 class="font-black text-base text-slate-900">المستخدمون الحاليون وصلاحياتهم</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              ${appState.users.map((u) => `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <div>
                      <div class="font-black text-sm text-slate-900">${esc(u.name)}</div>
                      <div class="text-[11px] text-slate-500">${esc(u.roleTitle)}</div>
                    </div>
                    ${u.id !== 'admin' ? `<button type="button" onclick="deleteSystemUser('${escAttr(u.id)}')" class="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white font-black text-[11px]">حذف</button>` : `<button type="button" onclick="deleteSystemUser('admin')" class="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white font-black text-[11px]">حذف المدير العام بالكامل</button>`}
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">رمز الدخول</label>
                    <input id="pass-${escAttr(u.id)}" type="text" value="${escAttr(u.passcode)}" class="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-black outline-none" />
                  </div>
                  <div class="space-y-1.5">
                    ${permItems.map(([k, lbl]) => `
                      <label class="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                        <input id="perm-${escAttr(u.id)}-${k}" type="checkbox" ${u.permissions?.[k] ? 'checked' : ''} ${u.id === 'admin' && k === 'roles' ? 'checked' : ''} class="accent-amber-500" />
                        <span>${lbl}</span>
                      </label>
                    `).join('')}
                  </div>
                  <button type="button" onclick="saveUserPermissions('${escAttr(u.id)}')" class="w-full py-2 rounded-xl bg-trophy-navy text-trophy-gold font-black">حفظ صلاحيات الحساب</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `);
    }

    function createNewSystemUser(event) {
      event.preventDefault();
      const name = (document.getElementById('newUserName')?.value || '').trim();
      const roleTitle = (document.getElementById('newUserRole')?.value || '').trim();
      const passcode = (document.getElementById('newUserPass')?.value || '').trim();
      if (!name || !roleTitle || !passcode) {
        showToast('يرجى إكمال بيانات المستخدم الجديد');
        return;
      }

      const permissions = {};
      ['products', 'addProduct', 'inventory', 'crm', 'reports', 'invoices', 'roles', 'settings', 'backup', 'expenses', 'analytics', 'shipping', 'documents', 'orderflow', 'loyalty', 'returns', 'quotes', 'production', 'treasury', 'activity', 'customize'].forEach((k) => {
        permissions[k] = Boolean(document.getElementById(`newperm-${k}`)?.checked);
      });

      const newUser = {
        id: 'usr_' + Date.now().toString().slice(-6),
        name,
        roleTitle,
        passcode,
        permissions
      };

      appState.users.push(newUser);
      writeJson(STORAGE.USERS, appState.users);
      populateLoginUsersSelect();
      renderAdminRolesTab();
      showToast(`تمت إضافة المستخدم "${name}"`);
    }

    function deleteSystemUser(userId) {
      const target = appState.users.find((u) => u.id === userId);
      if (!target) return;
      if (userId === 'admin' && appState.session?.userId !== 'admin') {
        showToast('حذف حساب المدير العام مسموح للمدير العام فقط');
        return;
      }
      const message = userId === 'admin'
        ? 'تحذير: سيتم حذف حساب المدير العام بالكامل من قائمة المستخدمين، ولن يتم إنشاؤه تلقائياً مرة أخرى. هل تريد المتابعة؟'
        : `هل تريد حذف المستخدم "${target.name}" نهائياً؟`;
      if (!window.confirm(message)) return;
      appState.users = appState.users.filter((u) => u.id !== userId);
      writeJson(STORAGE.USERS, appState.users);
      if (appState.session?.userId === userId) {
        appState.session = null;
        writeJson(STORAGE.SESSION, null);
        closeModal('adminDashboardModal');
      }
      populateLoginUsersSelect();
      if (getCurrentUser() && hasPermission('roles')) renderAdminRolesTab();
      showToast(userId === 'admin' ? 'تم حذف حساب المدير العام بالكامل' : 'تم حذف المستخدم');
    }

    function saveUserPermissions(userId) {
      const user = appState.users.find((u) => u.id === userId);
      if (!user) return;
      const newPass = (document.getElementById(`pass-${userId}`)?.value || '').trim();
      if (newPass) user.passcode = newPass;
      ['products', 'addProduct', 'inventory', 'crm', 'reports', 'invoices', 'roles', 'settings', 'backup', 'expenses', 'analytics', 'shipping', 'documents', 'orderflow', 'loyalty', 'returns', 'quotes', 'production', 'treasury', 'activity', 'customize'].forEach((k) => {
        const cb = document.getElementById(`perm-${userId}-${k}`);
        if (cb) user.permissions[k] = Boolean(cb.checked);
      });
      writeJson(STORAGE.USERS, appState.users);
      showToast(`تم حفظ صلاحيات ${user.name}`);
    }

    // 7. Admin Store Settings Tab
    function renderAdminSettingsTab() {
      const s = appState.settings;
      setHtml('adminTabContent', `
        <form onsubmit="saveStoreSettings(event)" class="bg-white rounded-2xl border border-slate-200 p-5 max-w-2xl space-y-4 text-xs">
          <h3 class="font-black text-base text-slate-900">إعدادات المتجر</h3>
          <div>
            <label class="block font-extrabold text-slate-700 mb-1">اسم المتجر</label>
            <input id="setStoreName" type="text" value="${escAttr(s.storeName)}" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold outline-none" />
          </div>
          <div>
            <label class="block font-extrabold text-slate-700 mb-1">العنوان الفرعي</label>
            <input id="setStoreSub" type="text" value="${escAttr(s.storeSubtitle)}" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">رقم واتساب المتجر</label>
              <input id="setWhatsapp" type="text" value="${escAttr(s.whatsapp)}" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold outline-none" />
            </div>
            <div>
              <label class="block font-extrabold text-slate-700 mb-1">مصاريف الشحن الافتراضية (ج.م)</label>
              <input id="setDefaultShipping" type="number" min="0" value="${escAttr(s.defaultShipping)}" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold outline-none" />
            </div>
          </div>
          <div>
            <label class="block font-extrabold text-slate-700 mb-1">نص الشريط العلوي</label>
            <input id="setBannerText" type="text" value="${escAttr(s.bannerText)}" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none" />
          </div>
          <button type="submit" class="px-6 py-3 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-sm transition">
            حفظ إعدادات المتجر
          </button>
        </form>
      `);
    }

    function saveStoreSettings(event) {
      event.preventDefault();
      appState.settings.storeName = (document.getElementById('setStoreName')?.value || '').trim() || DEFAULT_SETTINGS.storeName;
      appState.settings.storeSubtitle = (document.getElementById('setStoreSub')?.value || '').trim() || DEFAULT_SETTINGS.storeSubtitle;
      appState.settings.whatsapp = (document.getElementById('setWhatsapp')?.value || '').trim() || DEFAULT_SETTINGS.whatsapp;
      appState.settings.defaultShipping = Math.max(0, Number(document.getElementById('setDefaultShipping')?.value || 0));
      appState.settings.bannerText = (document.getElementById('setBannerText')?.value || '').trim() || DEFAULT_SETTINGS.bannerText;

      writeJson(STORAGE.SETTINGS, appState.settings);
      const shipInp = document.getElementById('cartShippingInput');
      if (shipInp) shipInp.value = String(appState.settings.defaultShipping);
      recalcCartTotals();
      applyBranding();
      showToast('تم حفظ إعدادات المتجر');
    }

    // 8. Admin Backup & Restore Tab
    function renderAdminBackupTab() {
      setHtml('adminTabContent', `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">تصدير نسخة احتياطية (JSON)</h3>
            <p class="text-slate-500 leading-relaxed">احفظ نسخة كاملة من المنتجات، الأقسام، الخامات، المخزون، الفواتير، والصلاحيات والإعدادات على جهازك.</p>
            <button type="button" onclick="downloadJsonBackup()" class="w-full py-3 rounded-xl bg-trophy-navy hover:bg-trophy-gold text-white hover:text-slate-950 font-black text-sm transition">
              ⬇️ تحميل ملف النسخة الاحتياطية
            </button>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 class="font-black text-base text-slate-900">استعادة ملف نسخة احتياطية</h3>
            <p class="text-slate-500 leading-relaxed">اختر ملف النسخة الاحتياطية (.json) لاستعادة جميع بيانات المتجر بالكامل.</p>
            <input type="file" accept=".json,application/json" onchange="restoreJsonBackup(event)" class="w-full text-xs file:ml-2 file:py-2 file:px-3 file:rounded-xl file:border-0 file:bg-amber-100 file:text-amber-950 file:font-black cursor-pointer" />
          </div>
        </div>
      `);
    }

    function downloadJsonBackup() {
      const payload = {
        exportedAt: new Date().toISOString(),
        products: appState.products,
        categories: appState.categories,
        materials: appState.materials,
        orders: appState.orders,
        stockLogs: appState.stockLogs,
        settings: appState.settings,
        users: appState.users,
        shippingCompanies: extraRead('mss_shipping_companies_v1'), documents: extraRead('mss_documents_v1'), returns: extraRead('mss_returns_v1'), quotes: extraRead('mss_quotes_v1'), production: extraRead('mss_production_v1'), treasury: extraRead('mss_treasury_v1'), activity: extraRead('mss_activity_v1'), customizations: extraRead('mss_customizations_v1')
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mohamed-sport-backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('تم تحميل ملف النسخة الاحتياطية');
    }

    function restoreJsonBackup(event) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      try {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(String(e?.target?.result || '{}'));
            if (Array.isArray(data.products)) {
              const incomingIds = new Set(data.products.map((p) => String(p.id)));
              appState.products.forEach((oldP) => {
                if (!incomingIds.has(String(oldP.id))) deleteSingleProductFromFirebase(oldP.id);
              });
              appState.products = data.products;
              saveProductsLocalCache(appState.products);
              pushAllProductsIndividuallyToFirebase(appState.products);
            }
            if (Array.isArray(data.categories) && data.categories.length > 0) { appState.categories = data.categories; writeJson(STORAGE.CATEGORIES, appState.categories); }
            if (Array.isArray(data.materials)) { appState.materials = data.materials; writeJson(STORAGE.MATERIALS, appState.materials); }
            if (Array.isArray(data.orders)) { appState.orders = data.orders; writeJson(STORAGE.ORDERS, appState.orders); }
            if (Array.isArray(data.stockLogs)) { appState.stockLogs = data.stockLogs; writeJson(STORAGE.STOCK_LOGS, appState.stockLogs); }
            if (data.settings && typeof data.settings === 'object') { appState.settings = { ...DEFAULT_SETTINGS, ...data.settings }; writeJson(STORAGE.SETTINGS, appState.settings); }
            if (Array.isArray(data.users) && data.users.length > 0) { appState.users = data.users; writeJson(STORAGE.USERS, appState.users); }

            ['returns','quotes','production','treasury','activity'].forEach(k => { if (Array.isArray(data[k])) extraSave('mss_'+k+'_v1', data[k]); });
            if (Array.isArray(data.shippingCompanies)) extraSave('mss_shipping_companies_v1', data.shippingCompanies);
            if (Array.isArray(data.documents)) extraSave('mss_documents_v1', data.documents);
            if (Array.isArray(data.customizations)) extraSave('mss_customizations_v1', data.customizations);
            applyBranding();
            renderNavigationAndFilters();
            renderCatalogGrid();
            renderCartAndTotals();
            renderAdminTabContent();
            showToast('تمت استعادة البيانات بنجاح');
          } catch (_parseErr) {
            showToast('ملف النسخة الاحتياطية غير صالح');
          }
        };
        reader.readAsText(file);
      } catch (_e) {
        showToast('تعذر قراءة ملف النسخة الاحتياطية');
      }
    }

    // Wishlist & Orders Modals
    function toggleWishlist(id) {
      const idx = appState.wishlist.indexOf(id);
      if (idx > -1) appState.wishlist.splice(idx, 1);
      else appState.wishlist.push(id);
      writeJson(STORAGE.WISHLIST, appState.wishlist);
      renderCatalogGrid();
      renderCartAndTotals();
      renderWishlistModal();
    }

    function openWishlistModal() {
      renderWishlistModal();
      openModal('wishlistModal');
    }

    function renderWishlistModal() {
      const items = appState.products.filter((p) => appState.wishlist.includes(p.id));
      if (items.length === 0) {
        setHtml('wishlistList', `<div class="text-center py-8 text-xs sm:text-sm text-slate-500">لا توجد أصناف في المفضلة.</div>`);
        return;
      }
      setHtml('wishlistList', items.map((p) => `
        <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <div>
            <div class="font-black text-sm text-slate-900">${esc(p.name)}</div>
            <div class="text-xs font-bold text-amber-800">${fmtMoney(p.price)} • ${esc(p.material)}</div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="addToCart(${p.id}); closeModal('wishlistModal'); toggleCart(true);" class="px-3 py-1.5 rounded-xl bg-trophy-navy text-trophy-gold text-xs font-black">أضف للسلة</button>
            <button type="button" onclick="toggleWishlist(${p.id})" class="p-1.5 text-slate-400 hover:text-rose-600">✕</button>
          </div>
        </div>
      `).join(''));
    }

    function openOrdersModal() {
      const user = getCurrentUser();
      if (!user) {
        showToast('🔒 الفواتير محمية — يرجى تسجيل الدخول أولاً');
        appState.pendingPostLoginAction = { type: 'orders' };
        openAdminGate();
        return;
      }
      if (!hasPermission('invoices')) {
        showToast('⛔ ليس لديك صلاحية عرض الفواتير');
        return;
      }
      if (appState.orders.length === 0) {
        setHtml('ordersList', `<div class="text-center py-8 text-xs sm:text-sm text-slate-500">لا توجد فواتير أو طلبات سابقة.</div>`);
      } else {
        setHtml('ordersList', appState.orders.map((o) => `
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
            <div>
              <div class="font-black text-sm text-slate-900">${esc(o.id)} — ${esc(o.customer.name)}</div>
              <div class="text-slate-500">${esc(o.dateDisplay)} • الصافي: <strong class="text-amber-900">${fmtMoney(o.total)}</strong> • متبقي: <strong class="text-rose-600">${fmtMoney(o.remainingAmount)}</strong></div>
            </div>
            <button type="button" onclick="closeModal('ordersModal'); openInvoiceModal('${escAttr(o.id)}');" class="px-3 py-2 rounded-xl bg-trophy-navy text-trophy-gold font-black">عرض الفاتورة</button>
          </div>
        `).join(''));
      }
      openModal('ordersModal');
    }

    // Drawers, Modals & Toast
    function toggleSidebar(open) { return;
      const ov = document.getElementById('sidebarOverlay');
      const dr = document.getElementById('sidebarDrawer');
      if (!ov || !dr) return;
      if (open) {
        ov.classList.remove('opacity-0', 'pointer-events-none');
        ov.classList.add('opacity-100');
        dr.classList.remove('translate-x-full');
        dr.classList.add('translate-x-0');
        document.body.style.overflow = 'hidden';
      } else {
        ov.classList.add('opacity-0', 'pointer-events-none');
        ov.classList.remove('opacity-100');
        dr.classList.add('translate-x-full');
        dr.classList.remove('translate-x-0');
        document.body.style.overflow = '';
      }
    }

    function toggleCart(open) {
      const ov = document.getElementById('cartOverlay');
      const dr = document.getElementById('cartDrawer');
      if (!ov || !dr) return;
      if (open) {
        ov.classList.remove('opacity-0', 'pointer-events-none');
        ov.classList.add('opacity-100');
        dr.classList.remove('-translate-x-full');
        dr.classList.add('translate-x-0');
        document.body.style.overflow = 'hidden';
      } else {
        ov.classList.add('opacity-0', 'pointer-events-none');
        ov.classList.remove('opacity-100');
        dr.classList.add('-translate-x-full');
        dr.classList.remove('translate-x-0');
        document.body.style.overflow = '';
      }
    }

    function openModal(id) {
      try {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('hidden');
        el.classList.add('flex');
        document.body.style.overflow = 'hidden';
      } catch (_e) {}
    }

    function closeModal(id) {
      try {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('hidden');
        el.classList.remove('flex');
        document.body.style.overflow = '';
      } catch (_e) {}
    }

    function closeOnBackdrop(event, id) {
      if (event && event.target && event.target.id === id) {
        closeModal(id);
      }
    }

    function showToast(msg) {
      try {
        const box = document.getElementById('toastBox');
        if (!box) return;
        const item = document.createElement('div');
        item.className = 'bg-trophy-obsidian text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-2xl shadow-xl border border-trophy-gold/30 animate-modal-pop';
        item.textContent = String(msg);
        box.appendChild(item);
        window.setTimeout(() => {
          try { item.remove(); } catch (_e) {}
        }, 2800);
      } catch (_e) {}
    }

    // Explicit global references for inline HTML event handlers.
    window.openAdminGate = openAdminGate;
    window.onLoginAccountChange = onLoginAccountChange;
    window.handleAdminLogin = handleAdminLogin;
    window.openProductFormModal = openProductFormModal;

    function reopenSplash() {
      try {
        const sp = document.getElementById('splashScreen');
        if (!sp) return;
        sp.style.display = 'flex';
        window.requestAnimationFrame(() => {
          sp.classList.remove('opacity-0', 'pointer-events-none');
        });
      } catch (_e) {}
    }

    function welcomeGoToCategory(catId) {
      dismissSplash();
      filterByCategory(catId);
      scrollToCatalog();
    }

    window.reopenSplash = reopenSplash;
    window.welcomeGoToCategory = welcomeGoToCategory;

    window.closeProductFormModal = closeProductFormModal;

    // Attach the login action directly so the button works even when inline handlers are blocked.
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
      adminLoginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        handleAdminLogin(event);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleSidebar(false);
        toggleCart(false);
        ['productDetailsModal', 'productFormModal', 'barcodeModal', 'printZoneModal', 'adminLoginModal', 'adminDashboardModal', 'ordersModal', 'wishlistModal'].forEach(closeModal);
      }
    });

    document.addEventListener('DOMContentLoaded', () => {
      try {
        const savedProds = readJson(STORAGE.PRODUCTS, null);
        appState.products = Array.isArray(savedProds) && savedProds.length > 0 ? savedProds : INITIAL_PRODUCTS.slice();

        const savedCats = readJson(STORAGE.CATEGORIES, null);
        appState.categories = Array.isArray(savedCats) && savedCats.length > 0 ? savedCats : BASE_CATEGORIES.slice();

        const savedMats = readJson(STORAGE.MATERIALS, null);
        appState.materials = Array.isArray(savedMats) && savedMats.length > 0 ? savedMats : DEFAULT_MATERIALS.slice();

        appState.cart = readJson(STORAGE.CART, []);
        const draft = readJson(STORAGE.CUSTOMER_DRAFT, null);
        if (draft && typeof draft === 'object') appState.customerDraft = { ...appState.customerDraft, ...draft };

        appState.wishlist = readJson(STORAGE.WISHLIST, []);
        appState.orders = readJson(STORAGE.ORDERS, []);
        appState.stockLogs = readJson(STORAGE.STOCK_LOGS, []);
        appState.expenses = readJson(STORAGE.EXPENSES, []);
        appState.loyalty = readJson(STORAGE.LOYALTY, {});
        appState.orders.forEach(o => { if (!o.status) o.status = 'جديد'; });

        const savedSettings = readJson(STORAGE.SETTINGS, null);
        appState.settings = savedSettings && typeof savedSettings === 'object' ? { ...DEFAULT_SETTINGS, ...savedSettings } : { ...DEFAULT_SETTINGS };

        const savedUsers = readJson(STORAGE.USERS, null);
        // Keep the default administrator available even if an older saved users
        // list is incomplete or corrupted. Preserve other saved accounts.
        const usersToLoad = Array.isArray(savedUsers) ? savedUsers.filter(u => u && u.id) : [];
        appState.users = savedUsers === null ? DEFAULT_USERS.map(u => ({ ...u, permissions: { ...u.permissions } })) : usersToLoad;
        // Keep an existing default manager account compatible, but never recreate it after an intentional deletion.
        const adminUser = appState.users.find(u => u.id === 'admin');
        if (adminUser) {
          adminUser.name = adminUser.name || DEFAULT_USERS[0].name;
          adminUser.roleTitle = adminUser.roleTitle || DEFAULT_USERS[0].roleTitle;
          adminUser.permissions = adminUser.permissions && typeof adminUser.permissions === 'object' ? adminUser.permissions : { ...DEFAULT_USERS[0].permissions };
          ['expenses','analytics','shipping','documents','orderflow','loyalty','returns','quotes','production','treasury','activity','customize'].forEach(k => { if (!(k in adminUser.permissions)) adminUser.permissions[k] = true; });
        }
        writeJson(STORAGE.USERS, appState.users);

        const savedSession = readJson(STORAGE.SESSION, null);
        appState.session = savedSession && savedSession.userId ? savedSession : null;

        setText('footerYear', new Date().getFullYear());

        const nEl = document.getElementById('cartCustName');
        const pEl = document.getElementById('cartCustPhone');
        const aEl = document.getElementById('cartCustAddress');
        const noEl = document.getElementById('cartCustNotes');
        const shEl = document.getElementById('cartShippingInput');
        if (nEl) nEl.value = appState.customerDraft.name || '';
        if (pEl) pEl.value = appState.customerDraft.phone || '';
        if (aEl) aEl.value = appState.customerDraft.address || '';
        if (noEl) noEl.value = appState.customerDraft.notes || '';
        if (shEl) shEl.value = String(appState.settings.defaultShipping ?? 85);

        initPwaSupport();
        applyBranding();
        renderNavigationAndFilters();
        renderCatalogGrid();
        renderCartAndTotals();

        window.setTimeout(() => {
          dismissSplash();
        }, 1400);
      } catch (err) {
        console.warn('Init warning:', err);
        dismissSplash();
      }
    });

// Added business modules: stock alerts, expenses, analytics, order tracking and loyalty.
    function moneyNum(v) { return Number(v || 0); }
    function saveNewOrder(order) {
      appState.orders.unshift(order); writeJson(STORAGE.ORDERS, appState.orders);
      if (order.customer && order.customer.phone) {
        const key = String(order.customer.phone).replace(/\D/g, '');
        const earned = Math.floor(moneyNum(order.total) / 100);
        appState.loyalty[key] = appState.loyalty[key] || { name: order.customer.name, phone: order.customer.phone, points: 0, visits: 0, spent: 0 };
        appState.loyalty[key].name = order.customer.name; appState.loyalty[key].visits += 1;
        appState.loyalty[key].spent += moneyNum(order.total); appState.loyalty[key].points += earned;
        writeJson(STORAGE.LOYALTY, appState.loyalty);
      }
    }
    function renderAdminExpensesTab() {
      const total=appState.expenses.reduce((a,x)=>a+moneyNum(x.amount),0), gross=appState.orders.reduce((a,o)=>a+moneyNum(o.netProfit),0);
      setHtml('adminTabContent',`<div class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><div class="bg-white border rounded-2xl p-4"><small>إجمالي المصروفات</small><h3 class="text-xl font-black text-rose-600">${fmtMoney(total)}</h3></div><div class="bg-white border rounded-2xl p-4"><small>ربح الفواتير قبل المصروفات</small><h3 class="text-xl font-black text-emerald-700">${fmtMoney(gross)}</h3></div><div class="bg-white border rounded-2xl p-4"><small>صافي الربح التقديري</small><h3 class="text-xl font-black">${fmtMoney(gross-total)}</h3></div></div>
      <form onsubmit="addStoreExpense(event)" class="bg-white border rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"><input id="expenseTitle" required placeholder="بيان المصروف" class="p-3 border rounded-xl"><input id="expenseAmount" type="number" min="0.01" step="0.01" required placeholder="المبلغ" class="p-3 border rounded-xl"><input id="expenseDate" type="date" value="${new Date().toISOString().slice(0,10)}" class="p-3 border rounded-xl"><button class="sm:col-span-3 p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">تسجيل المصروف</button></form>
      <div class="bg-white border rounded-2xl p-5"><h3 class="font-black mb-3">سجل المصروفات</h3>${appState.expenses.map(x=>`<div class="flex justify-between border-b py-2"><span>${esc(x.title)} — ${esc(x.date)}</span><b>${fmtMoney(x.amount)}</b></div>`).join('')||'لا توجد مصروفات مسجلة.'}</div></div>`);
    }
    function addStoreExpense(e){e.preventDefault();appState.expenses.unshift({id:Date.now(),title:document.getElementById('expenseTitle').value.trim(),amount:moneyNum(document.getElementById('expenseAmount').value),date:document.getElementById('expenseDate').value});writeJson(STORAGE.EXPENSES,appState.expenses);renderAdminExpensesTab();showToast('تم تسجيل المصروف');}
    function renderAdminAnalyticsTab(){
      const orders=appState.orders||[], expenses=appState.expenses||[];
      const totalSales=orders.reduce((a,o)=>a+moneyNum(o.total),0);
      const cost=orders.reduce((a,o)=>a+moneyNum(o.costTotal),0);
      const grossProfit=orders.reduce((a,o)=>a+moneyNum(o.netProfit),0);
      const expenseTotal=expenses.reduce((a,x)=>a+moneyNum(x.amount),0);
      const netProfit=grossProfit-expenseTotal;
      const delivered=orders.filter(o=>o.status==='تم التسليم');
      const avg=orders.length?totalSales/orders.length:0;
      const monthMap={};
      orders.forEach(o=>{const key=String(o.dateIso||'غير محدد').slice(0,7);if(!monthMap[key])monthMap[key]={sales:0,profit:0,count:0};monthMap[key].sales+=moneyNum(o.total);monthMap[key].profit+=moneyNum(o.netProfit);monthMap[key].count++;});
      const months=Object.entries(monthMap).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,8);
      const products={};orders.forEach(o=>(o.items||[]).forEach(i=>{const k=i.name||'منتج';products[k]=(products[k]||0)+Number(i.qty||0);}));
      const top=Object.entries(products).sort((a,b)=>b[1]-a[1]).slice(0,7);
      const today=new Date().toISOString().slice(0,10), todayOrders=orders.filter(o=>o.dateIso===today);
      setHtml('adminTabContent',`<div class="space-y-4">
        <div class="bg-white border rounded-2xl p-4"><div class="flex flex-wrap justify-between gap-2 items-center"><div><h3 class="font-black text-lg">📊 تحليل المبيعات والأرباح</h3><p class="text-xs text-slate-500">النتائج محسوبة من الفواتير والمصروفات المسجلة داخل النظام</p></div><button onclick="renderAdminAnalyticsTab()" class="px-4 py-2 rounded-xl bg-slate-900 text-white">تحديث</button></div></div>
        <div class="grid grid-cols-2 xl:grid-cols-4 gap-3">${[['إجمالي المبيعات',fmtMoney(totalSales)],['تكلفة البضاعة',fmtMoney(cost)],['إجمالي الربح قبل المصروفات',fmtMoney(grossProfit)],['صافي الربح بعد المصروفات',fmtMoney(netProfit)],['إجمالي المصروفات',fmtMoney(expenseTotal)],['متوسط قيمة الفاتورة',fmtMoney(avg)],['عدد الفواتير',orders.length],['طلبات اليوم',todayOrders.length]].map(([a,b])=>`<div class="bg-white border rounded-2xl p-4"><div class="text-slate-500 text-xs">${a}</div><div class="text-lg sm:text-xl font-black mt-2">${b}</div></div>`).join('')}</div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4"><div class="bg-white border rounded-2xl p-4"><h4 class="font-black mb-3">ملخص المبيعات حسب الشهر</h4>${months.map(([m,v])=>`<div class="border-b py-2"><div class="flex justify-between text-sm"><b>${esc(m)}</b><b>${fmtMoney(v.sales)}</b></div><div class="text-xs text-slate-500 mt-1">${v.count} فاتورة • ربح ${fmtMoney(v.profit)}</div><div class="h-2 bg-slate-100 rounded-full mt-2 overflow-hidden"><div class="h-full bg-amber-400" style="width:${totalSales?Math.max(2,Math.min(100,v.sales/totalSales*100)):0}%"></div></div></div>`).join('')||'<p class="text-sm text-slate-500">لا توجد مبيعات مسجلة بعد.</p>'}</div>
        <div class="bg-white border rounded-2xl p-4"><h4 class="font-black mb-3">الأصناف الأكثر مبيعًا (بالكمية)</h4>${top.map(([n,q],i)=>`<div class="flex justify-between border-b py-2 text-sm"><span>${i+1}. ${esc(n)}</span><b>${q} قطعة</b></div>`).join('')||'<p class="text-sm text-slate-500">لا توجد تفاصيل أصناف في الفواتير بعد.</p>'}</div></div>
        <div class="bg-white border rounded-2xl p-4"><h4 class="font-black mb-3">آخر الفواتير</h4>${orders.slice(0,12).map(o=>`<div class="flex flex-wrap justify-between gap-2 border-b py-2 text-sm"><span>${esc(o.id)} — ${esc(o.customer?.name||'')} <small class="text-slate-500">${esc(o.dateIso||'')}</small></span><b>${fmtMoney(o.total)}</b></div>`).join('')||'<p class="text-sm text-slate-500">لا توجد بيانات مبيعات بعد.</p>'}</div>
        <p class="text-xs text-slate-500">ملاحظة: الربح تقديري وفق تكلفة الأصناف المسجلة وقت إصدار الفاتورة، ولا يشمل أي تكاليف لم يتم إدخالها في النظام.</p></div>`);
    }
    // إدارة شركات الشحن والتوصيل — تحفظ البيانات محليًا على هذا المتصفح
    function renderShippingTab(){
      const companies=extraRead('mss_shipping_companies_v1');
      const orders=appState.orders||[];
      setHtml('adminTabContent',`<div class="space-y-4"><div class="bg-white border rounded-2xl p-5"><h3 class="font-black text-lg mb-3">🚚 إدارة شركات الشحن والتوصيل</h3><form onsubmit="addShippingCompany(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"><input id="shipCompanyName" required class="p-3 border rounded-xl" placeholder="اسم شركة الشحن"><input id="shipCompanyPhone" class="p-3 border rounded-xl" placeholder="رقم التواصل"><input id="shipCompanyAccount" class="p-3 border rounded-xl" placeholder="رقم الحساب / كود العميل"><input id="shipCompanyNotes" class="p-3 border rounded-xl" placeholder="ملاحظات"><button class="sm:col-span-2 lg:col-span-4 p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">+ إضافة شركة شحن</button></form></div>
      <div class="bg-white border rounded-2xl p-5"><h4 class="font-black mb-3">شركات الشحن المسجلة</h4>${companies.map(c=>`<div class="flex flex-wrap justify-between items-center gap-2 border-b py-3"><div><b>${esc(c.name)}</b><div class="text-xs text-slate-500">${esc(c.phone||'بدون هاتف')} • ${esc(c.account||'')} • ${esc(c.notes||'')}</div></div><button onclick="deleteShippingCompany('${c.id}')" class="px-3 py-2 rounded-lg bg-rose-50 text-rose-700">حذف</button></div>`).join('')||'<p class="text-sm text-slate-500">لم تتم إضافة شركات شحن بعد.</p>'}</div>
      <div class="bg-white border rounded-2xl p-5"><h4 class="font-black mb-3">ربط شركة شحن بطلب</h4><form onsubmit="assignShippingToOrder(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><select id="shipOrderId" required class="p-3 border rounded-xl"><option value="">اختر الفاتورة</option>${orders.map(o=>`<option value="${escAttr(o.id)}">${esc(o.id)} — ${esc(o.customer?.name||'')} (${fmtMoney(o.total)})</option>`).join('')}</select><select id="shipCarrierId" required class="p-3 border rounded-xl"><option value="">اختر شركة الشحن</option>${companies.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select><input id="shipTracking" class="p-3 border rounded-xl" placeholder="رقم التتبع"><input id="shipCost" type="number" min="0" step=".01" class="p-3 border rounded-xl" placeholder="تكلفة الشحن"><select id="shipStatus" class="p-3 border rounded-xl"><option>بانتظار الاستلام</option><option>تم استلام الشحنة</option><option>في الطريق</option><option>تم التسليم</option><option>تعذر التسليم</option><option>مرتجع</option></select><button class="p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">حفظ بيانات الشحنة</button></form></div>
      <div class="bg-white border rounded-2xl p-5"><h4 class="font-black mb-3">سجل الشحنات</h4>${orders.filter(o=>o.shippingInfo).map(o=>`<div class="border-b py-3"><div class="flex flex-wrap justify-between gap-2"><b>${esc(o.id)} — ${esc(o.customer?.name||'')}</b><span class="text-sm">${esc(o.shippingInfo.status||'')}</span></div><div class="text-xs text-slate-500 mt-1">${esc(o.shippingInfo.companyName||'')} • تتبع: ${esc(o.shippingInfo.tracking||'غير مسجل')} • التكلفة: ${fmtMoney(o.shippingInfo.cost||0)}</div></div>`).join('')||'<p class="text-sm text-slate-500">لا توجد شحنات مرتبطة بالطلبات.</p>'}</div></div>`);
    }
    function addShippingCompany(e){e.preventDefault();const a=extraRead('mss_shipping_companies_v1');a.unshift({id:'SC-'+Date.now(),name:document.getElementById('shipCompanyName').value.trim(),phone:document.getElementById('shipCompanyPhone').value.trim(),account:document.getElementById('shipCompanyAccount').value.trim(),notes:document.getElementById('shipCompanyNotes').value.trim(),createdAt:new Date().toISOString()});extraSave('mss_shipping_companies_v1',a);logEmployeeAction('إضافة شركة شحن',a[0].name);renderShippingTab();showToast('تمت إضافة شركة الشحن');}
    function deleteShippingCompany(id){if(!confirm('هل تريد حذف شركة الشحن؟'))return;extraSave('mss_shipping_companies_v1',extraRead('mss_shipping_companies_v1').filter(c=>c.id!==id));renderShippingTab();showToast('تم حذف شركة الشحن');}
    function assignShippingToOrder(e){e.preventDefault();const id=document.getElementById('shipOrderId').value,carrierId=document.getElementById('shipCarrierId').value;const o=appState.orders.find(x=>String(x.id)===String(id)),c=extraRead('mss_shipping_companies_v1').find(x=>x.id===carrierId);if(!o||!c)return;o.shippingInfo={companyId:c.id,companyName:c.name,tracking:document.getElementById('shipTracking').value.trim(),cost:Number(document.getElementById('shipCost').value||0),status:document.getElementById('shipStatus').value,updatedAt:new Date().toISOString()};o.status='تم الشحن';writeJson(STORAGE.ORDERS,appState.orders);logEmployeeAction('تحديث بيانات شحنة',id+' - '+c.name);renderShippingTab();showToast('تم حفظ بيانات الشحنة');}

    // أرشيف المستندات والمرفقات: حد الملف 1.5MB لتقليل استهلاك مساحة المتصفح
    function renderDocumentsTab(){const docs=extraRead('mss_documents_v1');setHtml('adminTabContent',`<div class="space-y-4"><div class="bg-white border rounded-2xl p-5"><h3 class="font-black text-lg mb-2">🗂️ أرشيف المستندات والمرفقات</h3><p class="text-xs text-slate-500 mb-4">يمكن حفظ صور ومستندات PDF مرتبطة بالفواتير أو العملاء. الحد الأقصى للمرفق الواحد 1.5 ميجابايت.</p><form onsubmit="addArchiveDocument(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input id="docTitle" required class="p-3 border rounded-xl" placeholder="اسم المستند"><select id="docType" class="p-3 border rounded-xl"><option>فاتورة</option><option>إيصال</option><option>مستند عميل</option><option>مستند مورد</option><option>تصميم / موافقة تصنيع</option><option>أخرى</option></select><input id="docRelated" class="p-3 border rounded-xl" placeholder="رقم الفاتورة أو اسم العميل"><input id="docFile" required type="file" accept=".pdf,image/*" class="p-3 border rounded-xl bg-white"><textarea id="docNotes" class="p-3 border rounded-xl sm:col-span-2" rows="2" placeholder="ملاحظات"></textarea><button class="sm:col-span-2 p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">حفظ المستند والمرفق</button></form></div>
      <div class="bg-white border rounded-2xl p-5"><div class="flex flex-wrap justify-between gap-2"><h4 class="font-black">المستندات المحفوظة (${docs.length})</h4><input id="docSearch" oninput="filterArchiveDocuments()" class="p-2 border rounded-xl text-sm" placeholder="بحث بالاسم أو الرقم"></div><div id="archiveDocsList" class="mt-3 space-y-2">${archiveDocumentsHtml(docs)}</div></div></div>`);}
    function archiveDocumentsHtml(docs){return docs.map(d=>`<div class="archive-doc border rounded-xl p-3 flex flex-wrap justify-between gap-3" data-search="${escAttr((d.title+' '+d.related+' '+d.type).toLowerCase())}"><div class="min-w-0"><b>${esc(d.title)}</b><div class="text-xs text-slate-500">${esc(d.type)} • ${esc(d.related||'غير مرتبط')} • ${esc(d.date||'')}</div><div class="text-xs text-slate-500">${esc(d.fileName)} • ${esc(d.notes||'')}</div></div><div class="flex gap-2"><button onclick="openArchiveDocument('${d.id}')" class="px-3 py-2 rounded-lg bg-amber-50 text-amber-800">فتح</button><button onclick="deleteArchiveDocument('${d.id}')" class="px-3 py-2 rounded-lg bg-rose-50 text-rose-700">حذف</button></div></div>`).join('')||'<p class="text-sm text-slate-500">لا توجد مستندات محفوظة.</p>';}
    function addArchiveDocument(e){e.preventDefault();const f=document.getElementById('docFile').files[0];if(!f)return;if(f.size>1.5*1024*1024){showToast('حجم الملف أكبر من 1.5 ميجابايت');return;}if(!(f.type==='application/pdf'||f.type.startsWith('image/'))){showToast('نوع الملف غير مدعوم. اختر PDF أو صورة.');return;}const reader=new FileReader();reader.onload=()=>{try{const a=extraRead('mss_documents_v1');a.unshift({id:'DOC-'+Date.now(),title:document.getElementById('docTitle').value.trim(),type:document.getElementById('docType').value,related:document.getElementById('docRelated').value.trim(),notes:document.getElementById('docNotes').value.trim(),fileName:f.name,mime:f.type,dataUrl:String(reader.result),date:new Date().toLocaleString('ar-EG')});extraSave('mss_documents_v1',a);logEmployeeAction('إضافة مستند للأرشيف',a[0].title);renderDocumentsTab();showToast('تم حفظ المستند في الأرشيف');}catch(err){showToast('تعذر الحفظ: مساحة التخزين المحلية قد تكون ممتلئة');}};reader.onerror=()=>showToast('تعذر قراءة الملف');reader.readAsDataURL(f);}
    function openArchiveDocument(id){const d=extraRead('mss_documents_v1').find(x=>x.id===id);if(!d)return;const w=window.open('','_blank');if(!w){showToast('اسمح بفتح النوافذ المنبثقة لعرض المستند');return;}w.document.write('<title>'+String(d.fileName).replace(/[<>]/g,'')+'</title><iframe src="'+d.dataUrl+'" style="border:0;width:100%;height:100vh"></iframe>');w.document.close();}
    function deleteArchiveDocument(id){if(!confirm('هل تريد حذف المستند نهائيًا من الأرشيف؟'))return;extraSave('mss_documents_v1',extraRead('mss_documents_v1').filter(d=>d.id!==id));renderDocumentsTab();showToast('تم حذف المستند');}
    function filterArchiveDocuments(){const q=(document.getElementById('docSearch')?.value||'').toLowerCase();document.querySelectorAll('.archive-doc').forEach(el=>{el.style.display=el.dataset.search.includes(q)?'flex':'none';});}

    function renderAdminOrderflowTab(){setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-4"><h3 class="font-black text-lg mb-3">متابعة حالة الطلبات</h3>${appState.orders.map(o=>`<div class="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center border-b py-3"><div><b>${esc(o.id)}</b><div class="text-xs text-slate-500">${esc(o.customer?.name||'')}</div></div><div>${fmtMoney(o.total)}</div><select id="status-${escAttr(o.id)}" class="p-2 border rounded-xl"><option ${o.status==='جديد'?'selected':''}>جديد</option><option ${o.status==='قيد التجهيز'?'selected':''}>قيد التجهيز</option><option ${o.status==='جاهز'?'selected':''}>جاهز</option><option ${o.status==='تم الشحن'?'selected':''}>تم الشحن</option><option ${o.status==='تم التسليم'?'selected':''}>تم التسليم</option><option ${o.status==='ملغي'?'selected':''}>ملغي</option></select><button onclick="updateOrderStatus('${escAttr(o.id)}')" class="p-2 rounded-xl bg-trophy-navy text-trophy-gold">حفظ الحالة</button></div>`).join('')||'لا توجد طلبات حتى الآن.'}</div>`);}
    function updateOrderStatus(id){const o=appState.orders.find(x=>String(x.id)===String(id));if(!o)return;o.status=document.getElementById('status-'+id).value;writeJson(STORAGE.ORDERS,appState.orders);showToast('تم تحديث حالة الطلب');}
    function renderAdminLoyaltyTab(){const rows=Object.values(appState.loyalty);setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5"><h3 class="font-black text-lg mb-2">⭐ برنامج ولاء العملاء</h3><p class="text-sm text-slate-500 mb-4">يكتسب العميل نقطة واحدة تلقائيًا مقابل كل 100 جنيه من قيمة مشترياته المسجلة من الآن فصاعدًا.</p>${rows.map(c=>`<div class="flex flex-wrap justify-between gap-2 border-b py-3"><div><b>${esc(c.name)}</b><div class="text-xs text-slate-500">${esc(c.phone)} • ${c.visits} عملية شراء • إجمالي ${fmtMoney(c.spent)}</div></div><strong class="text-amber-600">${c.points} نقطة</strong></div>`).join('')||'ستظهر بيانات العملاء ونقاطهم بعد تسجيل مشتريات جديدة.'}</div>`);}
    function revokeGeneralManagerPermissions(){const u=appState.users.find(x=>x.id==='admin');if(!u)return;if(!confirm('تحذير: إزالة جميع صلاحيات المدير العام قد تمنعك من إدارة النظام. هل تريد المتابعة؟'))return;u.permissions={};writeJson(STORAGE.USERS,appState.users);showToast('تمت إزالة صلاحيات المدير العام. يلزم منح الصلاحيات من حساب مخول آخر.');if(appState.session?.userId==='admin'){appState.session=null;writeJson(STORAGE.SESSION,null);closeModal('adminDashboardModal');}}


    const EXTRA_KEYS = {returns:'mss_returns_v1',quotes:'mss_quotes_v1',production:'mss_production_v1',treasury:'mss_treasury_v1',activity:'mss_activity_v1'};
    function extraRead(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return []}}
    function extraSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_e){}pushKeyToFirebase(k,v)}
    function logEmployeeAction(action,details){const a=extraRead(EXTRA_KEYS.activity),u=typeof getCurrentUser==='function'?getCurrentUser():null;a.unshift({id:Date.now(),user:u?.name||'النظام',action,details,date:new Date().toLocaleString('ar-EG')});extraSave(EXTRA_KEYS.activity,a.slice(0,500))}
    function renderReturnsTab(){const a=extraRead(EXTRA_KEYS.returns);setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5 space-y-4"><h3 class="font-black text-lg">المرتجعات والاستبدال</h3><form onsubmit="addReturnRecord(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input id="retOrder" required class="p-3 border rounded-xl" placeholder="رقم الفاتورة / الطلب"><input id="retCustomer" class="p-3 border rounded-xl" placeholder="اسم العميل"><select id="retType" class="p-3 border rounded-xl"><option>استرجاع</option><option>استبدال</option></select><input id="retAmount" type="number" min="0" step=".01" class="p-3 border rounded-xl" placeholder="قيمة المبلغ"><input id="retReason" class="p-3 border rounded-xl sm:col-span-2" placeholder="سبب العملية"><button class="p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black sm:col-span-2">تسجيل العملية</button></form><h4 class="font-black">سجل العمليات</h4>${a.map(x=>`<div class="border-b py-3 flex justify-between gap-2"><span><b>${esc(x.type)}</b> — ${esc(x.order)} — ${esc(x.customer||'')}<small class="block text-slate-500">${esc(x.reason||'')} • ${esc(x.date)}</small></span><b>${fmtMoney(x.amount)}</b></div>`).join('')||'لا توجد عمليات مسجلة.'}</div>`)}
    function addReturnRecord(e){e.preventDefault();const a=extraRead(EXTRA_KEYS.returns);a.unshift({id:Date.now(),order:document.getElementById('retOrder').value.trim(),customer:document.getElementById('retCustomer').value.trim(),type:document.getElementById('retType').value,amount:Number(document.getElementById('retAmount').value||0),reason:document.getElementById('retReason').value.trim(),date:new Date().toLocaleString('ar-EG')});extraSave(EXTRA_KEYS.returns,a);logEmployeeAction('تسجيل مرتجع/استبدال',a[0].order);renderReturnsTab();showToast('تم تسجيل العملية')}
    function renderQuotesTab(){const a=extraRead(EXTRA_KEYS.quotes);setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5 space-y-4"><h3 class="font-black text-lg">عروض أسعار العملاء</h3><form onsubmit="addQuote(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input id="qCustomer" required class="p-3 border rounded-xl" placeholder="اسم العميل"><input id="qPhone" class="p-3 border rounded-xl" placeholder="رقم الهاتف"><input id="qItems" required class="p-3 border rounded-xl sm:col-span-2" placeholder="تفاصيل الأصناف والكميات"><input id="qTotal" type="number" min="0" step=".01" required class="p-3 border rounded-xl" placeholder="إجمالي العرض"><input id="qValid" type="date" class="p-3 border rounded-xl"><button class="p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black sm:col-span-2">حفظ عرض السعر</button></form>${a.map(x=>`<div class="border-b py-3"><div class="flex justify-between"><b>${esc(x.customer)}</b><strong>${fmtMoney(x.total)}</strong></div><p>${esc(x.items)}</p><small class="text-slate-500">${esc(x.phone||'')} • صالح حتى ${esc(x.valid||'غير محدد')} • ${esc(x.date)}</small></div>`).join('')||'لا توجد عروض أسعار.'}</div>`)}
    function addQuote(e){e.preventDefault();const a=extraRead(EXTRA_KEYS.quotes);a.unshift({id:Date.now(),customer:document.getElementById('qCustomer').value.trim(),phone:document.getElementById('qPhone').value.trim(),items:document.getElementById('qItems').value.trim(),total:Number(document.getElementById('qTotal').value),valid:document.getElementById('qValid').value,date:new Date().toLocaleDateString('ar-EG')});extraSave(EXTRA_KEYS.quotes,a);logEmployeeAction('إنشاء عرض سعر',a[0].customer);renderQuotesTab();showToast('تم حفظ عرض السعر')}
    function renderProductionTab(){const a=extraRead(EXTRA_KEYS.production);setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5 space-y-4"><h3 class="font-black text-lg">إدارة التصنيع والتجهيز</h3><form onsubmit="addProductionJob(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input id="pOrder" required class="p-3 border rounded-xl" placeholder="رقم الطلب"><input id="pProduct" required class="p-3 border rounded-xl" placeholder="نوع الكأس / الدرع"><input id="pText" class="p-3 border rounded-xl" placeholder="النص أو اسم الفائز"><input id="pDue" type="date" class="p-3 border rounded-xl"><select id="pStatus" class="p-3 border rounded-xl"><option>بانتظار التصميم</option><option>قيد التصميم</option><option>قيد التصنيع</option><option>التجهيز والتغليف</option><option>جاهز للتسليم</option></select><button class="p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">إضافة مهمة تصنيع</button></form>${a.map(x=>`<div class="border-b py-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center"><div><b>${esc(x.order)} — ${esc(x.product)}</b><small class="block text-slate-500">${esc(x.text||'')} • موعد ${esc(x.due||'غير محدد')}</small></div><select id="prod-${x.id}" class="p-2 border rounded-xl"><option ${x.status==='بانتظار التصميم'?'selected':''}>بانتظار التصميم</option><option ${x.status==='قيد التصميم'?'selected':''}>قيد التصميم</option><option ${x.status==='قيد التصنيع'?'selected':''}>قيد التصنيع</option><option ${x.status==='التجهيز والتغليف'?'selected':''}>التجهيز والتغليف</option><option ${x.status==='جاهز للتسليم'?'selected':''}>جاهز للتسليم</option></select><button onclick="updateProduction(${x.id})" class="p-2 bg-amber-100 rounded-xl">تحديث الحالة</button></div>`).join('')||'لا توجد مهام تصنيع.'}</div>`)}
    function addProductionJob(e){e.preventDefault();const a=extraRead(EXTRA_KEYS.production);a.unshift({id:Date.now(),order:document.getElementById('pOrder').value.trim(),product:document.getElementById('pProduct').value.trim(),text:document.getElementById('pText').value.trim(),due:document.getElementById('pDue').value,status:document.getElementById('pStatus').value});extraSave(EXTRA_KEYS.production,a);logEmployeeAction('إضافة مهمة تصنيع',a[0].order);renderProductionTab();showToast('تمت إضافة المهمة')}
    function updateProduction(id){const a=extraRead(EXTRA_KEYS.production),x=a.find(v=>v.id===id);if(!x)return;x.status=document.getElementById('prod-'+id).value;extraSave(EXTRA_KEYS.production,a);logEmployeeAction('تحديث التصنيع',x.order+' - '+x.status);renderProductionTab();showToast('تم تحديث الحالة')}
    function renderTreasuryTab(){const a=extraRead(EXTRA_KEYS.treasury),inc=a.filter(x=>x.type==='قبض').reduce((s,x)=>s+x.amount,0),out=a.filter(x=>x.type==='صرف').reduce((s,x)=>s+x.amount,0);setHtml('adminTabContent',`<div class="space-y-4"><div class="grid grid-cols-2 gap-3"><div class="bg-white border rounded-xl p-4">المقبوضات<h3 class="font-black text-xl text-emerald-700">${fmtMoney(inc)}</h3></div><div class="bg-white border rounded-xl p-4">المدفوعات<h3 class="font-black text-xl text-rose-600">${fmtMoney(out)}</h3></div><div class="bg-white border rounded-xl p-4 col-span-2">صافي الحركات<h3 class="font-black text-2xl">${fmtMoney(inc-out)}</h3></div></div><form onsubmit="addTreasuryEntry(event)" class="bg-white border rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"><select id="tType" class="p-3 border rounded-xl"><option>قبض</option><option>صرف</option></select><input id="tDesc" required class="p-3 border rounded-xl" placeholder="البيان"><input id="tAmount" type="number" min=".01" step=".01" required class="p-3 border rounded-xl" placeholder="المبلغ"><button class="sm:col-span-3 p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black">تسجيل الحركة</button></form><div class="bg-white border rounded-2xl p-5"><h3 class="font-black mb-3">حركات الخزينة</h3>${a.map(x=>`<div class="border-b py-2 flex justify-between"><span>${esc(x.type)} — ${esc(x.desc)}<small class="block text-slate-500">${esc(x.date)}</small></span><b>${fmtMoney(x.amount)}</b></div>`).join('')||'لا توجد حركات.'}<button onclick="closeTreasuryDay()" class="mt-4 p-3 rounded-xl bg-amber-100 font-black">إغلاق اليوم وحفظ ملخص</button></div></div>`)}
    function addTreasuryEntry(e){e.preventDefault();const a=extraRead(EXTRA_KEYS.treasury);a.unshift({id:Date.now(),type:document.getElementById('tType').value,desc:document.getElementById('tDesc').value.trim(),amount:Number(document.getElementById('tAmount').value),date:new Date().toLocaleString('ar-EG')});extraSave(EXTRA_KEYS.treasury,a);logEmployeeAction('حركة خزينة',a[0].type+' '+a[0].desc);renderTreasuryTab();showToast('تم تسجيل الحركة')}
    function closeTreasuryDay(){const a=extraRead(EXTRA_KEYS.treasury),d=new Date().toLocaleDateString('ar-EG'),rows=a.filter(x=>String(x.date).startsWith(d)),i=rows.filter(x=>x.type==='قبض').reduce((s,x)=>s+x.amount,0),o=rows.filter(x=>x.type==='صرف').reduce((s,x)=>s+x.amount,0);alert('إغلاق يوم '+d+'\\nالمقبوضات: '+fmtMoney(i)+'\\nالمدفوعات: '+fmtMoney(o)+'\\nالصافي: '+fmtMoney(i-o))}
    function renderActivityTab(){const a=extraRead(EXTRA_KEYS.activity);setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5"><h3 class="font-black text-lg mb-3">سجل حركة الموظفين</h3><p class="text-sm text-slate-500 mb-3">يسجل العمليات التي تتم من خلال الإضافات الجديدة.</p>${a.map(x=>`<div class="border-b py-3"><b>${esc(x.user)}</b> — ${esc(x.action)}<div class="text-sm text-slate-500">${esc(x.details)} • ${esc(x.date)}</div></div>`).join('')||'لا توجد حركات مسجلة بعد.'}</div>`)}
    function renderCustomizeTab(){const a=extraRead('mss_customizations_v1');setHtml('adminTabContent',`<div class="bg-white border rounded-2xl p-5"><h3 class="font-black text-lg mb-3">تخصيص الكؤوس والدروع</h3><form onsubmit="saveCustomization(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input id="cOrder" required class="p-3 border rounded-xl" placeholder="رقم الطلب"><input id="cWinner" required class="p-3 border rounded-xl" placeholder="اسم الفائز / المستلم"><input id="cEvent" class="p-3 border rounded-xl" placeholder="اسم البطولة أو المناسبة"><input id="cLogo" class="p-3 border rounded-xl" placeholder="الشعار أو وصفه"><textarea id="cText" class="p-3 border rounded-xl sm:col-span-2" placeholder="النص المطلوب طباعته أو نقشه"></textarea><button class="p-3 rounded-xl bg-trophy-navy text-trophy-gold font-black sm:col-span-2">حفظ بيانات التخصيص</button></form><div class="mt-4 text-sm text-slate-500">التخصيصات المسجلة: ${a.length}</div>${a.slice(0,20).map(x=>`<div class="border-b py-2"><b>${esc(x.order)} — ${esc(x.winner)}</b><div class="text-sm">${esc(x.event||'')} • ${esc(x.text||'')}</div></div>`).join('')}</div>`)}
    function saveCustomization(e){e.preventDefault();const a=extraRead('mss_customizations_v1');a.unshift({id:Date.now(),order:document.getElementById('cOrder').value.trim(),winner:document.getElementById('cWinner').value.trim(),event:document.getElementById('cEvent').value.trim(),logo:document.getElementById('cLogo').value.trim(),text:document.getElementById('cText').value.trim(),date:new Date().toLocaleString('ar-EG')});extraSave('mss_customizations_v1',a);logEmployeeAction('حفظ تخصيص كأس/درع',a[0].order);renderCustomizeTab();showToast('تم حفظ التخصيص')}

        // Safety fallback for the welcome screen.
    window.addEventListener('load', function () {
      window.setTimeout(function () {
        if (typeof window.dismissSplash === 'function') {
          window.dismissSplash();
        } else {
          const splash = document.getElementById('splashScreen');
          if (splash) splash.remove();
        }
      }, 1600);
    });

window.addEventListener('error', function (event) {
      console.error('Store JavaScript error:', event.error || event.message);
      const hint = document.getElementById('loginHintText');
      if (hint && document.getElementById('adminLoginModal') &&
          !document.getElementById('adminLoginModal').classList.contains('hidden')) {
        hint.textContent = 'حدث خطأ في تشغيل المتجر. أعد تحميل الصفحة، وإذا استمرت المشكلة أرسل صورة الشاشة.';
      }
    });


// =====================================================================
// FIREBASE REALTIME SYNC & INITIAL SEEDING (mohamed-sport-store-d54ea)
// =====================================================================
function applyRemoteKeyToState(key, parsed) {
  __isRemoteApplying = true;
  try {
    window.localStorage.setItem(key, JSON.stringify(parsed));
    if (key === STORAGE.PRODUCTS && Array.isArray(parsed)) appState.products = parsed;
    else if (key === STORAGE.CATEGORIES && Array.isArray(parsed)) appState.categories = parsed;
    else if (key === STORAGE.MATERIALS && Array.isArray(parsed)) appState.materials = parsed;
    else if (key === STORAGE.ORDERS && Array.isArray(parsed)) {
      appState.orders = parsed;
      appState.orders.forEach((o) => { if (!o.status) o.status = 'جديد'; });
    }
    else if (key === STORAGE.STOCK_LOGS && Array.isArray(parsed)) appState.stockLogs = parsed;
    else if (key === STORAGE.EXPENSES && Array.isArray(parsed)) appState.expenses = parsed;
    else if (key === STORAGE.LOYALTY && parsed && typeof parsed === 'object') appState.loyalty = parsed;
    else if (key === STORAGE.SETTINGS && parsed && typeof parsed === 'object') {
      appState.settings = { ...DEFAULT_SETTINGS, ...parsed };
    }
    else if (key === STORAGE.USERS && Array.isArray(parsed) && parsed.length > 0) {
      appState.users = parsed;
      if (typeof populateLoginUsersSelect === 'function') populateLoginUsersSelect();
    }

    if (typeof applyBranding === 'function') applyBranding();
    if (typeof renderNavigationAndFilters === 'function') renderNavigationAndFilters();
    if (typeof renderCatalogGrid === 'function') renderCatalogGrid();
    if (typeof renderCartAndTotals === 'function') renderCartAndTotals();
    if (
      document.getElementById('adminDashboardModal') &&
      !document.getElementById('adminDashboardModal').classList.contains('hidden') &&
      typeof renderAdminTabContent === 'function'
    ) {
      renderAdminTabContent();
    }
  } finally {
    __isRemoteApplying = false;
  }
}


function setFirebaseCloudStatus(state, message) {
  const badge = document.getElementById('firebaseCloudStatus');
  if (!badge) return;
  if (state === 'connected') {
    badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span><span>${message || 'متصل بقاعدة بيانات Firebase السحابية'}</span>`;
  } else if (state === 'error') {
    badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-black bg-rose-500/20 text-rose-300 border border-rose-400/40';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-400"></span><span>${message || 'تعذر الاتصال بـ Firebase السحابية'}</span>`;
  } else {
    badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-black bg-amber-500/15 text-amber-300 border border-amber-400/30';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span><span>${message || 'جاري الاتصال بـ Firebase...'}</span>`;
  }
}

function refreshUiAfterRemoteSync() {
  if (typeof applyBranding === 'function') applyBranding();
  if (typeof renderNavigationAndFilters === 'function') renderNavigationAndFilters();
  if (typeof renderCatalogGrid === 'function') renderCatalogGrid();
  if (typeof renderCartAndTotals === 'function') renderCartAndTotals();
  if (
    document.getElementById('adminDashboardModal') &&
    !document.getElementById('adminDashboardModal').classList.contains('hidden') &&
    typeof renderAdminTabContent === 'function'
  ) {
    renderAdminTabContent();
  }
}

let __productsCollectionInitialized = false;

function initFirebaseRealtimeSync() {
  if (!window.MS_FIREBASE || !window.MS_FIREBASE.ready) {
    setFirebaseCloudStatus('connecting', 'جاري تهيئة Firebase...');
    return;
  }
  setFirebaseCloudStatus('connected', 'متصل بقاعدة بيانات Firebase السحابية');
  const { db, collection, doc, getDocs, onSnapshot } = window.MS_FIREBASE;

  // 1. Real-time listener on 'store_products' collection (each product is an independent document)
  onSnapshot(
    collection(db, PRODUCTS_COLLECTION),
    async (querySnap) => {
      if (!querySnap.empty) {
        const remoteProducts = [];
        querySnap.forEach((docSnap) => {
          const data = docSnap.data();
          if (data && data.name) {
            remoteProducts.push({
              ...data,
              id: Number(data.id || docSnap.id)
            });
          }
        });
        // Sort newest added products first (by createdAt or descending id)
        remoteProducts.sort((a, b) => {
          const ta = a.createdAt ? Date.parse(a.createdAt) : Number(a.id || 0);
          const tb = b.createdAt ? Date.parse(b.createdAt) : Number(b.id || 0);
          return tb - ta;
        });

        __isRemoteApplying = true;
        try {
          appState.products = remoteProducts;
          saveProductsLocalCache(remoteProducts);
          refreshUiAfterRemoteSync();
        } finally {
          __isRemoteApplying = false;
        }
        __productsCollectionInitialized = true;
        return;
      }

      // First-time migration if 'store_products' collection is still empty
      if (!__productsCollectionInitialized) {
        __productsCollectionInitialized = true;
        try {
          const legacySnap = await getDocs(collection(db, 'store_data'));
          let legacyProducts = null;
          legacySnap.forEach((d) => {
            if (d.id === STORAGE.PRODUCTS && d.data() && d.data().value) {
              try {
                const parsed = JSON.parse(d.data().value);
                if (Array.isArray(parsed) && parsed.length > 0) legacyProducts = parsed;
              } catch (_e) {}
            }
          });
          const seedList = legacyProducts || appState.products;
          if (Array.isArray(seedList) && seedList.length > 0) {
            appState.products = seedList;
            saveProductsLocalCache(seedList);
            pushAllProductsIndividuallyToFirebase(seedList);
            refreshUiAfterRemoteSync();
          }
        } catch (migErr) {
          console.warn('Products migration warning:', migErr);
          pushAllProductsIndividuallyToFirebase(appState.products);
        }
      }
    },
    (err) => {
      console.warn('Firestore products collection listener error:', err);
      setFirebaseCloudStatus('error', 'خطأ في مزامنة المنتجات السحابية');
    }
  );

  // 2. Real-time listeners for store settings, orders, categories, etc.
  FIREBASE_SYNC_KEYS.forEach((key) => {
    onSnapshot(
      doc(db, 'store_data', key),
      (snap) => {
        if (snap.exists() && snap.data() && snap.data().value !== undefined) {
          try {
            const parsed = JSON.parse(snap.data().value);
            applyRemoteKeyToState(key, parsed);
          } catch (e) {
            console.warn('Invalid JSON from Firebase for', key, e);
          }
        } else {
          const localVal = readJson(key, null);
          if (localVal !== null) {
            pushKeyToFirebase(key, localVal);
          } else if (key === STORAGE.CATEGORIES) {
            pushKeyToFirebase(key, appState.categories);
          } else if (key === STORAGE.MATERIALS) {
            pushKeyToFirebase(key, appState.materials);
          } else if (key === STORAGE.SETTINGS) {
            pushKeyToFirebase(key, appState.settings);
          } else if (key === STORAGE.USERS) {
            pushKeyToFirebase(key, appState.users);
          }
        }
      },
      (err) => { console.warn('Firestore snapshot listener error:', key, err); setFirebaseCloudStatus('error', 'خطأ في مزامنة Firebase السحابية'); }
    );
  });
}

if (window.MS_FIREBASE && window.MS_FIREBASE.ready) {
  initFirebaseRealtimeSync();
} else {
  window.addEventListener('ms-firebase-ready', initFirebaseRealtimeSync);
}
