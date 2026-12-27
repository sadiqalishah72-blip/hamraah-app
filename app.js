/* ==========================================================================
   ہمراہ PWA — Application Logic (Zero dependencies, 100% offline-ready)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'hamraah_pwa_v1';
  const THEME_KEY = 'hamraah_theme_v1';
  const INSTALL_DISMISSED_KEY = 'hamraah_install_dismissed';

  const ICONS = {
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    tasks: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="m9 12 2 2 4-4"/></svg>`,
    expenses: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
    routine: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    notes: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>`,
    settings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    pin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>`,
    droplet: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
    upload: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
    edit: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    cart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
    rotate: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    mic: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
    bell: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    volume: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
  };

  const NAV_ITEMS = [
    { id: 'home', label: 'آج کا دن', icon: ICONS.home },
    { id: 'tasks', label: 'کام', icon: ICONS.tasks },
    { id: 'expenses', label: 'اخراجات', icon: ICONS.expenses },
    { id: 'routine', label: 'معمول', icon: ICONS.routine },
    { id: 'notes', label: 'نوٹس', icon: ICONS.notes }
  ];

  const URDU_MONTHS = ['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'];
  const URDU_DAYS = ['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'];

  const DAILY_QUOTES = [
    'آج کا چھوٹا سا قدم کل کی بڑی کامیابی کی بنیاد بنتا ہے۔',
    'نیت صاف ہو اور محنت مسلسل ہو تو راستے خود بخود کھل جاتے ہیں۔',
    'وقت کی قدر کریں، کیونکہ گزرا ہوا لمحہ دوبارہ نہیں آتا۔',
    'شکر گزاری سکون کی سب سے بڑی کنجی ہے۔',
    'ہر مشکل کے ساتھ آسانی ہے، بس صبر اور مستقل مزاجی رکھیں۔',
    'اپنے دن کا آغاز اچھے ارادے اور مسکراہٹ سے کریں۔',
    'بے شمار کاموں کے بجائے ضروری کام پہلے مکمل کریں۔'
  ];

  const PRAYERS = [
    { id: 'fajr', name: 'فجر', hint: 'طلوعِ آفتاب سے پہلے' },
    { id: 'dhuhr', name: 'ظہر', hint: 'دوپہر کے بعد' },
    { id: 'asr', name: 'عصر', hint: 'سہ پہر' },
    { id: 'maghrib', name: 'مغرب', hint: 'غروبِ آفتاب کے فوراً بعد' },
    { id: 'isha', name: 'عشاء', hint: 'رات کی نماز' }
  ];

  const EXPENSE_CATEGORIES = [
    { id: 'راشن', color: 'var(--chart-1)' },
    { id: 'بلز', color: 'var(--chart-2)' },
    { id: 'سفر', color: 'var(--chart-3)' },
    { id: 'کھانا', color: 'var(--chart-4)' },
    { id: 'صحت', color: 'var(--chart-5)' },
    { id: 'تعلیم', color: 'var(--chart-6)' },
    { id: 'متفرق', color: 'var(--muted)' }
  ];

  const TASK_CATEGORIES = ['ذاتی', 'گھر', 'دفتر', 'خریداری', 'فیملی'];

  const ZIKR_PRESETS = [
    { id: 'subhanallah', text: 'سُبْحَانَ اللّٰہ', target: 33 },
    { id: 'alhamdulillah', text: 'اَلْحَمْدُ لِلّٰہ', target: 33 },
    { id: 'allahuakbar', text: 'اَللّٰہُ اَکْبَر', target: 34 },
    { id: 'istighfar', text: 'اَسْتَغْفِرُ اللّٰہ', target: 100 },
    { id: 'durood', text: 'اللّٰہُمَّ صَلِّ عَلٰی مُحَمَّدٍ', target: 100 }
  ];

  // =========================================================================
  //  Helpers
  // =========================================================================
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const currentMonthKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  };
  const formatUrduDate = (d = new Date()) =>
    `${URDU_DAYS[d.getDay()]}، ${d.getDate()} ${URDU_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
  const fmtPKR = (n) => `${(Number(n) || 0).toLocaleString('en-US')} روپے`;
  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'صبح بخیر';
    if (h < 16) return 'دوپہر بخیر';
    if (h < 20) return 'شام بخیر';
    return 'شب بخیر';
  };

  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

  // =========================================================================
  //  State
  // =========================================================================
  function getDefaultState() {
    const today = todayKey();
    return {
      userName: '',
      monthlyBudget: 50000,
      waterGoal: 8,
      tasks: [
        { id: uid(), title: 'بجلی اور گیس کے بل چیک کرنا', category: 'گھر', priority: 'ضروری', done: false, time: '10:00', date: today },
        { id: uid(), title: 'والدین کو فون کر کے خیریت معلوم کرنا', category: 'فیملی', priority: 'ضروری', done: false, time: '18:00', date: today },
        { id: uid(), title: 'شام کو 20 منٹ چہل قدمی', category: 'ذاتی', priority: 'عام', done: true, time: '17:30', date: today }
      ],
      transactions: [
        { id: uid(), type: 'expense', amount: 1850, category: 'راشن', note: 'دودھ، انڈے اور سبزیاں', date: today },
        { id: uid(), type: 'expense', amount: 600, category: 'سفر', note: 'پیٹرول', date: today },
        { id: uid(), type: 'expense', amount: 450, category: 'کھانا', note: 'دوپہر کا کھانا اور چائے', date: today }
      ],
      loans: [
        { id: uid(), kind: 'given', person: 'علی (مثال)', amount: 2500, note: 'ہفتے کو واپس ملیں گے', date: today, settled: false }
      ],
      dailyLogs: {
        [today]: {
          prayers: { fajr: true, dhuhr: true, asr: false, maghrib: false, isha: false },
          water: 3,
          habitsDone: ['walk']
        }
      },
      habits: [
        { id: 'walk', title: 'صبح یا شام چہل قدمی (20 منٹ)' },
        { id: 'quran', title: 'قرآنِ پاک کی تلاوت' },
        { id: 'reading', title: 'کم از کم 10 منٹ کتاب مطالعہ' },
        { id: 'sleep', title: 'رات کو وقت پر سونا' }
      ],
      tasbih: { zikrId: 'subhanallah', count: 0, target: 33, totalLifetime: 0 },
      notes: [
        { id: uid(), title: 'اہم یاد دہانی', content: 'اس ہفتے کے آخر میں گاڑی یا موٹرسائیکل کی سروس کروانی ہے۔', pinned: true, updatedAt: today },
        { id: uid(), title: 'ماہانہ بجٹ کا اصول', content: 'پہلے ضروری بل اور راشن الگ کریں، پھر باقی رقم میں سے کم از کم 10 فیصد بچت کریں۔', pinned: false, updatedAt: today }
      ],
      shopping: [
        { id: uid(), name: 'آٹا', qty: '10 کلو', category: 'راشن', bought: false },
        { id: uid(), name: 'ٹماٹر اور پیاز', qty: '2 کلو', category: 'سبزی و پھل', bought: false },
        { id: uid(), name: 'چائے کی پتی', qty: '1 پیکٹ', category: 'راشن', bought: true }
      ],
      alarmSettings: {
        enabled: true,
        sound: 'school-bell',
        volume: 100,
        speak: true,
        repeat: true
      },
      alarms: [
        { id: 'al_wake', title: 'صبح جاگنے کا وقت ہے', time: '06:30', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'morning' },
        { id: 'al_school', title: 'سکول جانے کا وقت ہو گیا ہے', time: '07:30', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'school' },
        { id: 'al_p1', title: 'پہلا پیریڈ شروع ہو گیا ہے', time: '08:00', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'period' },
        { id: 'al_p2', title: 'دوسرا پیریڈ شروع ہو گیا ہے', time: '08:40', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'period' },
        { id: 'al_p3', title: 'تیسرا پیریڈ شروع ہو گیا ہے', time: '09:20', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'period' },
        { id: 'al_break', title: 'بریک (ریسس) کا وقت ہو گیا ہے', time: '10:00', days: [1, 2, 3, 4, 5, 6], enabled: true, category: 'break' }
      ],
      reminders: []
    };
  }

  function loadState() {
    const def = getDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...def,
          ...parsed,
          alarmSettings: { ...def.alarmSettings, ...(parsed.alarmSettings || {}) },
          alarms: Array.isArray(parsed.alarms) ? parsed.alarms : def.alarms,
          reminders: Array.isArray(parsed.reminders) ? parsed.reminders : []
        };
      }
    } catch (_) {}
    return def;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getTodayLog() {
    const k = todayKey();
    if (!state.dailyLogs[k]) {
      state.dailyLogs[k] = {
        prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
        water: 0,
        habitsDone: []
      };
    }
    return state.dailyLogs[k];
  }

  let state = loadState();
  let currentView = 'home';
  let taskFilter = 'all';
  let taskSearch = '';
  let expenseSubTab = 'budget';
  let expenseFilter = 'all';
  let routineSubTab = 'alarms';
  let notesSubTab = 'notes';
  let noteSearch = '';
  let editingNoteId = null;

  // =========================================================================
  //  Theme
  // =========================================================================
  function getThemePref() {
    try { return localStorage.getItem(THEME_KEY) || 'auto'; } catch (_) { return 'auto'; }
  }

  function isDarkActive() {
    const t = getThemePref();
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme(pref) {
    document.documentElement.setAttribute('data-theme', pref);
    try { localStorage.setItem(THEME_KEY, pref); } catch (_) {}
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', isDarkActive() ? '#0c1413' : '#0f766e');
    const btn = document.getElementById('mobile-theme-btn');
    if (btn) btn.innerHTML = isDarkActive() ? ICONS.sun : ICONS.moon;
  }

  function toggleThemeQuick() {
    const next = isDarkActive() ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? 'ڈارک تھیم آن ہو گئی' : 'لائٹ تھیم آن ہو گئی');
    if (currentView === 'settings') renderMain();
  }

  // =========================================================================
  //  Toast & Modal
  // =========================================================================
  let toastTimer = null;
  function showToast(msg, icon = '✓') {
    const el = document.getElementById('toast');
    const inner = document.getElementById('toast-inner');
    inner.innerHTML = `<span class="text-success font-bold">${esc(icon)}</span><span>${esc(msg)}</span>`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function openModal({ title, bodyHTML, actions = [] }) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    const actEl = document.getElementById('modal-actions');
    actEl.innerHTML = '';
    actions.forEach((a) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = a.className || 'btn btn-outline btn-sm';
      btn.textContent = a.label;
      btn.addEventListener('click', () => {
        const res = a.onClick ? a.onClick() : true;
        if (res !== false) closeModal();
      });
      actEl.appendChild(btn);
    });
    const ov = document.getElementById('modal-overlay');
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const ov = document.getElementById('modal-overlay');
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  //  PWA Install & Service Worker
  // =========================================================================
  let deferredInstallPrompt = null;
  let waitingWorker = null;

  function updateNetworkPill() {
    const pill = document.getElementById('network-status-pill');
    if (!pill) return;
    if (navigator.onLine) {
      pill.textContent = '● آف لائن تیار';
      pill.classList.remove('offline');
    } else {
      pill.textContent = '● آف لائن موڈ';
      pill.classList.add('offline');
    }
  }

  function refreshInstallUI() {
    const banner = document.getElementById('install-banner');
    const sideBtn = document.getElementById('sidebar-install-btn');
    const bannerSub = document.getElementById('install-banner-sub');
    const dismissed = (() => {
      try { return sessionStorage.getItem(INSTALL_DISMISSED_KEY) === '1'; } catch (_) { return false; }
    })();

    if (isStandalone()) {
      banner.classList.add('hidden');
      sideBtn.classList.add('hidden');
      return;
    }

    if (deferredInstallPrompt) {
      sideBtn.classList.remove('hidden');
      if (!dismissed) banner.classList.remove('hidden');
    } else if (isIOS() && !dismissed) {
      bannerSub.textContent = 'Safari میں Share بٹن دبائیں اور "Add to Home Screen" منتخب کریں۔';
      document.getElementById('banner-install-btn').textContent = 'طریقہ دیکھیں';
      banner.classList.remove('hidden');
    }
  }

  async function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      refreshInstallUI();
      if (outcome === 'accepted') showToast('ماشاءاللہ! ہمراہ انسٹال ہو رہی ہے');
    } else if (isIOS()) {
      openModal({
        title: 'آئی فون (iPhone) پر انسٹال کرنے کا طریقہ',
        bodyHTML: `
          <ol style="padding-right: 18px; line-height: 1.9;">
            <li>یہ ایپ <strong>Safari</strong> براؤزر میں کھولیں۔</li>
            <li>نیچے موجود <strong>Share</strong> (اوپر تیر والا) بٹن دبائیں۔</li>
            <li>فہرست میں <strong>"Add to Home Screen"</strong> منتخب کریں۔</li>
            <li>اوپر دائیں طرف <strong>Add</strong> دبا دیں — آئیکن ہوم اسکرین پر آ جائے گا!</li>
          </ol>
        `,
        actions: [{ label: 'سمجھ گیا', className: 'btn btn-primary btn-sm' }]
      });
    } else {
      openModal({
        title: 'ایپ انسٹال کرنے کا طریقہ',
        bodyHTML: `
          <ol style="padding-right: 18px; line-height: 1.9;">
            <li>موبائل Chrome میں اوپر دائیں کونے کے <strong>تین نقطوں (⋮)</strong> پر کلک کریں۔</li>
            <li><strong>"Install app"</strong> یا <strong>"Add to Home screen"</strong> منتخب کریں۔</li>
            <li>کمپیوٹر Chrome / Edge میں ایڈریس بار کے اندر موجود <strong>Install</strong> آئیکن پر کلک کریں۔</li>
          </ol>
        `,
        actions: [{ label: 'ٹھیک ہے', className: 'btn btn-primary btn-sm' }]
      });
    }
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      if (reg.waiting) {
        waitingWorker = reg.waiting;
        document.getElementById('update-banner').classList.remove('hidden');
      }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            waitingWorker = nw;
            document.getElementById('update-banner').classList.remove('hidden');
          }
        });
      });
    }).catch(() => {});

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  }

  // =========================================================================
  //  Voice Reminders Engine (Urdu + English digits & word numbers + Speech)
  // =========================================================================
  const URDU_WORD_NUMS = {
    'ڈیڑھ': 1.5, 'آدھا': 0.5, 'آدھے': 0.5, 'سوا': 1.25,
    'ایک': 1, 'دو': 2, 'تین': 3, 'چار': 4, 'پانچ': 5, 'پانچوں': 5,
    'چھ': 6, 'سات': 7, 'آٹھ': 8, 'نو': 9, 'دس': 10,
    'گیارہ': 11, 'بارہ': 12, 'تیرہ': 13, 'چودہ': 14, 'پندرہ': 15,
    'بیس': 20, 'پچیس': 25, 'تیس': 30, 'چالیس': 40, 'پینتالیس': 45,
    'پچاس': 50, 'ساٹھ': 60,
    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'fifteen': 15, 'twenty': 20, 'thirty': 30, 'forty': 40, 'sixty': 60
  };

  let reminderTimers = new Map();
  let reminderInterval = null;
  let audioCtx = null;
  let activeRecognition = null;
  let isListeningMic = false;

  function normalizeDigits(text) {
    return String(text || '')
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  }

  function parseVoiceReminder(rawText) {
    const original = String(rawText || '').trim();
    if (!original) return null;

    const unitPattern = '(?:سیکنڈز?|سکنڈز?|سیکنڈ|سکنڈ|ثانیہ|ثانیے|منٹ|منٹس|گھنٹے|گھنٹہ|گھنٹوں|seconds?|secs?|minutes?|mins?|hours?|hrs?)';
    const wordKeys = Object.keys(URDU_WORD_NUMS).sort((a, b) => b.length - a.length);
    const wordAlt = wordKeys.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');

    // Convert number words ONLY when immediately followed by a time unit
    // so Urdu verbs like "کر دو" or "کہہ دو" are never turned into "کر 2"!
    const normalized = normalizeDigits(original).replace(
      new RegExp(`(^|\\s)(${wordAlt})(?=\\s+${unitPattern}(?:\\s|$|[،,۔.!?]))`, 'gi'),
      (_, pre, word) => `${pre}${URDU_WORD_NUMS[word.toLowerCase()] ?? URDU_WORD_NUMS[word]}`
    );

    const patterns = [
      // Urdu: "5 سیکنڈ بعد" / "5 سکنڈ کے بعد" / "5 منٹ میں"
      { re: /(\d+(?:\.\d+)?)\s*(سیکنڈز?|سکنڈز?|سیکنڈ|سکنڈ|ثانیہ|ثانیے)\s*(?:کے\s*)?(بعد|میں)/i, mult: 1000, label: 'سیکنڈ' },
      { re: /(\d+(?:\.\d+)?)\s*(منٹ|منٹس)\s*(?:کے\s*)?(بعد|میں)/i, mult: 60 * 1000, label: 'منٹ' },
      { re: /(\d+(?:\.\d+)?)\s*(گھنٹے|گھنٹہ|گھنٹوں)\s*(?:کے\s*)?(بعد|میں)/i, mult: 60 * 60 * 1000, label: 'گھنٹے' },
      // English: "5 seconds later/after/بعد"
      { re: /(\d+(?:\.\d+)?)\s*(seconds?|secs?)\s*(?:later|after|from\s+now|بعد|میں)/i, mult: 1000, label: 'سیکنڈ' },
      { re: /(\d+(?:\.\d+)?)\s*(minutes?|mins?)\s*(?:later|after|from\s+now|بعد|میں)/i, mult: 60 * 1000, label: 'منٹ' },
      { re: /(\d+(?:\.\d+)?)\s*(hours?|hrs?)\s*(?:later|after|from\s+now|بعد|میں)/i, mult: 60 * 60 * 1000, label: 'گھنٹے' },
      // English prefix: "in 5 seconds" / "after 10 mins"
      { re: /(?:in|after)\s+(\d+(?:\.\d+)?)\s*(seconds?|secs?)\b/i, mult: 1000, label: 'سیکنڈ' },
      { re: /(?:in|after)\s+(\d+(?:\.\d+)?)\s*(minutes?|mins?)\b/i, mult: 60 * 1000, label: 'منٹ' },
      { re: /(?:in|after)\s+(\d+(?:\.\d+)?)\s*(hours?|hrs?)\b/i, mult: 60 * 60 * 1000, label: 'گھنٹے' }
    ];

    let delayMs = 0;
    let matchedText = '';
    let unitLabel = '';
    let valueNum = 0;

    for (const p of patterns) {
      const m = normalized.match(p.re);
      if (m) {
        valueNum = parseFloat(m[1]);
        delayMs = Math.round(valueNum * p.mult);
        matchedText = m[0];
        unitLabel = p.label;
        break;
      }
    }

    if (!delayMs || delayMs <= 0) return null;

    // Clean the reminder message so spoken Urdu sounds warm and natural
    let message = normalized
      .replace(matchedText, ' ')
      .replace(/^\s*(مجھے|ذرا|براہ\s*کرم|پلیز|please|remind\s*me\s*(?:to)?)\s*/gi, '')
      .replace(/\s*(کے\s*(?:لیے|لئیے)\s*)?(کہو|کہنا|بتاؤ|بتانا|بولو|بولنا|یاد\s*دلاؤ|یاد\s*دلانا|یاد\s*دلا\s*دینا|کر\s*دینا)\s*[۔.!?]*$/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!message) message = original;

    let spokenMessage = message;
    if (/^سونے$/i.test(message)) {
      spokenMessage = 'سونے کا وقت ہو گیا ہے!';
    } else if (/[\u0600-\u06FF]/.test(message)) {
      spokenMessage = `یاد دہانی: ${message}`;
    } else {
      spokenMessage = `Reminder: ${message}`;
    }

    return {
      delayMs,
      valueNum,
      unitLabel,
      message,
      spokenMessage,
      remindAt: Date.now() + delayMs
    };
  }

  function unlockAudioAndSpeech() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      }
    } catch (_) {}
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    } catch (_) {}
  }

  const WEEKDAY_LABELS = [
    { d: 1, short: 'پیر' },
    { d: 2, short: 'منگل' },
    { d: 3, short: 'بدھ' },
    { d: 4, short: 'جمعرات' },
    { d: 5, short: 'جمعہ' },
    { d: 6, short: 'ہفتہ' },
    { d: 0, short: 'اتوار' }
  ];

  let activeAlarmLoop = null;
  let firedAlarmKeys = new Set();
  let wakeLockSentinel = null;
  let wakeLockWanted = false;
  let newAlarmDays = [1, 2, 3, 4, 5, 6];

  function getAlarmVol() {
    const v = Number(state.alarmSettings?.volume);
    return Number.isFinite(v) ? Math.max(0.1, Math.min(1, v / 100)) : 1;
  }

  function playAlarmSound(styleOverride, volOverride) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

      const style = styleOverride || state.alarmSettings?.sound || 'school-bell';
      const vol = typeof volOverride === 'number' ? volOverride : getAlarmVol();
      const now = audioCtx.currentTime;

      // Compressor boosts perceived loudness cleanly without harsh clipping
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-16, now);
      comp.knee.setValueAtTime(12, now);
      comp.ratio.setValueAtTime(8, now);
      comp.attack.setValueAtTime(0.002, now);
      comp.release.setValueAtTime(0.15, now);

      const master = audioCtx.createGain();
      master.gain.setValueAtTime(Math.min(1.0, vol * 0.95), now);
      comp.connect(master);
      master.connect(audioCtx.destination);

      if (style === 'school-bell') {
        // Metallic rapid-striking classic school bell (two bursts)
        for (let burst = 0; burst < 2; burst++) {
          const bStart = now + burst * 0.72;
          for (let strike = 0; strike < 10; strike++) {
            const t = bStart + strike * 0.055;
            [1180, 1770, 2650].forEach((freq, idx) => {
              const osc = audioCtx.createOscillator();
              const g = audioCtx.createGain();
              osc.type = idx === 0 ? 'triangle' : 'sine';
              osc.frequency.setValueAtTime(freq, t);
              const peak = idx === 0 ? 0.52 : idx === 1 ? 0.34 : 0.22;
              g.gain.setValueAtTime(0.001, t);
              g.gain.linearRampToValueAtTime(peak, t + 0.006);
              g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
              osc.connect(g);
              g.connect(comp);
              osc.start(t);
              osc.stop(t + 0.095);
            });
          }
        }
      } else if (style === 'loud-alarm') {
        // Sharp high-visibility wake-up alarm beeps
        for (let i = 0; i < 6; i++) {
          const t = now + i * 0.22;
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(i % 2 === 0 ? 960 : 1280, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.42, t + 0.01);
          g.gain.setValueAtTime(0.42, t + 0.13);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
          osc.connect(g);
          g.connect(comp);
          osc.start(t);
          osc.stop(t + 0.18);
        }
      } else {
        // Gentle chime (louder with compressor)
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const t = now + i * 0.14;
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(0.38, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
          osc.connect(g);
          g.connect(comp);
          osc.start(t);
          osc.stop(t + 0.5);
        });
      }
    } catch (_) {}
  }

  function playGentleChime() {
    playAlarmSound();
  }

  function speakReminder(message) {
    if (state.alarmSettings && state.alarmSettings.speak === false) return;
    if (!('speechSynthesis' in window)) return;
    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices() || [];
      const utterance = new SpeechSynthesisUtterance(message);
      const hasUrduScript = /[\u0600-\u06FF]/.test(message);
      const urduVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ur'));

      if (urduVoice) {
        utterance.voice = urduVoice;
        utterance.lang = urduVoice.lang;
      } else {
        utterance.lang = hasUrduScript ? 'ur-PK' : 'en-US';
      }
      utterance.volume = getAlarmVol();
      utterance.rate = 0.94;
      utterance.pitch = 1.0;

      synth.cancel();
      synth.speak(utterance);
    } catch (_) {}
  }

  function stopLoudAlarmLoop() {
    if (activeAlarmLoop) {
      clearInterval(activeAlarmLoop);
      activeAlarmLoop = null;
    }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function fireAlarmRingCycle(spokenMessage) {
    playAlarmSound();
    if (navigator.vibrate) try { navigator.vibrate([300, 120, 300, 120, 300]); } catch (_) {}
    setTimeout(() => speakReminder(spokenMessage), 1450);
  }

  function startLoudAlarmLoop(spokenMessage, subtitleText, alarmId = null) {
    stopLoudAlarmLoop();
    fireAlarmRingCycle(spokenMessage);
    showBrowserNotification('ہمراہ — الارم / گھنٹی', spokenMessage);

    if (state.alarmSettings?.repeat !== false) {
      let rounds = 0;
      activeAlarmLoop = setInterval(() => {
        rounds += 1;
        if (rounds >= 12) { stopLoudAlarmLoop(); return; }
        fireAlarmRingCycle(spokenMessage);
      }, 4800);
    }

    openModal({
      title: '🔔 الارم بج رہا ہے!',
      bodyHTML: `
        <div style="text-align:center;padding:8px 0;">
          <div class="reminder-hero-icon ringing">${ICONS.bell}</div>
          <div class="text-lg font-bold" style="color:var(--fg);margin-bottom:6px;">${esc(spokenMessage)}</div>
          <div class="text-xs muted">${esc(subtitleText || '')}</div>
        </div>
      `,
      actions: [
        {
          label: '5 منٹ اسنوز',
          className: 'btn btn-outline btn-sm',
          onClick: () => {
            stopLoudAlarmLoop();
            createReminderFromParsed({
              delayMs: 5 * 60 * 1000,
              valueNum: 5,
              unitLabel: 'منٹ',
              message: spokenMessage,
              spokenMessage,
              remindAt: Date.now() + 5 * 60 * 1000
            }, spokenMessage);
          }
        },
        {
          label: 'الارم بند کریں',
          className: 'btn btn-danger btn-sm',
          onClick: () => {
            stopLoudAlarmLoop();
          }
        }
      ]
    });
  }

  async function toggleWakeLock() {
    if (!('wakeLock' in navigator)) {
      showToast('یہ فیچر آپ کے براؤزر میں دستیاب نہیں', '!');
      return;
    }
    try {
      if (wakeLockSentinel) {
        wakeLockWanted = false;
        await wakeLockSentinel.release();
        wakeLockSentinel = null;
        showToast('اسکرین نارمل موڈ میں آ گئی', '•');
      } else {
        wakeLockWanted = true;
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
          if (currentView === 'routine' && routineSubTab === 'alarms') renderMain();
        });
        showToast('اسکرین جاگتی رہے گی — گھنٹی وقت پر بجے گی!');
      }
      if (currentView === 'routine' && routineSubTab === 'alarms') renderMain();
    } catch (_) {
      wakeLockWanted = false;
      showToast('اسکرین لاک آن نہیں ہو سکا', '!');
    }
  }

  document.addEventListener('visibilitychange', async () => {
    if (wakeLockWanted && document.visibilityState === 'visible' && 'wakeLock' in navigator && !wakeLockSentinel) {
      try { wakeLockSentinel = await navigator.wakeLock.request('screen'); } catch (_) {}
    }
  });

  function formatTime12h(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return hhmm || '';
    const [hStr, mStr] = hhmm.split(':');
    const h = Number(hStr);
    const suffix = h >= 12 ? 'شام' : 'صبح';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${mStr} ${suffix}`;
  }

  function formatDaysShort(days) {
    if (!Array.isArray(days) || days.length === 0) return 'کوئی دن نہیں';
    if (days.length === 7) return 'ہر روز';
    if (days.length === 6 && !days.includes(0)) return 'پیر تا ہفتہ';
    return WEEKDAY_LABELS.filter((w) => days.includes(w.d)).map((w) => w.short).join('، ');
  }

  function getNextAlarmInfo() {
    if (state.alarmSettings?.enabled === false) return null;
    const alarms = (state.alarms || []).filter((a) => a.enabled && a.time && Array.isArray(a.days) && a.days.length);
    if (!alarms.length) return null;
    const now = new Date();
    let best = null;
    for (const alarm of alarms) {
      const [hh, mm] = alarm.time.split(':').map(Number);
      for (let offset = 0; offset <= 7; offset++) {
        const cand = new Date(now);
        cand.setDate(now.getDate() + offset);
        cand.setHours(hh, mm, 0, 0);
        if (cand <= now) continue;
        if (!alarm.days.includes(cand.getDay())) continue;
        const diffMs = cand - now;
        if (!best || diffMs < best.diffMs) {
          best = { alarm, diffMs, isToday: offset === 0, at: cand };
        }
        break;
      }
    }
    return best;
  }

  function checkDailyAlarms() {
    if (state.alarmSettings?.enabled === false) return;
    const alarms = state.alarms || [];
    if (!alarms.length) return;
    const now = new Date();
    const day = now.getDay();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = todayKey();
    // Only trigger in the first 30 seconds of the matching minute
    if (now.getSeconds() > 30) return;
    for (const alarm of alarms) {
      if (!alarm.enabled || alarm.time !== hhmm) continue;
      if (!Array.isArray(alarm.days) || !alarm.days.includes(day)) continue;
      const key = `${today}_${alarm.id}_${alarm.time}`;
      if (firedAlarmKeys.has(key)) continue;
      firedAlarmKeys.add(key);
      startLoudAlarmLoop(alarm.title, `مقررہ وقت: ${formatTime12h(alarm.time)}`, alarm.id);
      break;
    }
  }

  function generateSchoolTimetable({ startTime, periodMins, count, breakAfter, breakMins, morningWake, schoolGo }) {
    const [sh, sm] = String(startTime || '08:00').split(':').map(Number);
    const toHHMM = (totalMins) => {
      const m = ((totalMins % 1440) + 1440) % 1440;
      return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    };
    const startTotal = sh * 60 + sm;
    const days = [1, 2, 3, 4, 5, 6]; // پیر تا ہفتہ
    const urduOrd = ['پہلا', 'دوسرا', 'تیسرا', 'چوتھا', 'پانچواں', 'چھٹا', 'ساتواں', 'آٹھواں', 'نواں', 'دسواں'];
    const generated = [];

    if (morningWake) {
      generated.push({ id: uid(), title: 'صبح جاگنے کا وقت ہے', time: toHHMM(startTotal - 90), days, enabled: true, category: 'morning' });
    }
    if (schoolGo) {
      generated.push({ id: uid(), title: 'سکول جانے کا وقت ہو گیا ہے', time: toHHMM(startTotal - 30), days, enabled: true, category: 'school' });
    }

    let cursor = startTotal;
    for (let i = 1; i <= count; i++) {
      generated.push({
        id: uid(),
        title: `${urduOrd[i - 1] || i} پیریڈ شروع ہو گیا ہے`,
        time: toHHMM(cursor),
        days,
        enabled: true,
        category: 'period'
      });
      cursor += periodMins;
      if (breakAfter > 0 && i === breakAfter && breakMins > 0) {
        generated.push({
          id: uid(),
          title: 'بریک (ریسس) کا وقت ہو گیا ہے',
          time: toHHMM(cursor),
          days,
          enabled: true,
          category: 'break'
        });
        cursor += breakMins;
      }
    }
    generated.push({
      id: uid(),
      title: 'چھٹی کا وقت ہو گیا ہے',
      time: toHHMM(cursor),
      days,
      enabled: true,
      category: 'school'
    });
    return generated;
  }

  // Run daily alarm checker every second
  setInterval(checkDailyAlarms, 1000);

  function showBrowserNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then((reg) => {
          reg.showNotification(title, {
            body,
            icon: './icons/icon-192.png',
            badge: './icons/icon-192.png',
            dir: 'rtl',
            lang: 'ur',
            vibrate: [200, 100, 200]
          });
        }).catch(() => {});
      } else {
        new Notification(title, { body, icon: './icons/icon-192.png', dir: 'rtl', lang: 'ur' });
      }
    } catch (_) {}
  }

  function formatRemaining(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    if (totalSec < 60) return `${totalSec} سیکنڈ`;
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins < 60) return `${mins}:${String(secs).padStart(2, '0')} منٹ`;
    const hrs = Math.floor(mins / 60);
    const remM = mins % 60;
    return `${hrs} گھنٹہ ${remM} منٹ`;
  }

  function getActiveReminders() {
    return (state.reminders || []).filter((r) => r && r.remindAt);
  }

  function ensureReminderTicker() {
    const strip = document.getElementById('active-reminders-strip');
    const active = getActiveReminders();
    if (!active.length) {
      if (reminderInterval) { clearInterval(reminderInterval); reminderInterval = null; }
      if (strip) strip.innerHTML = '';
      return;
    }
    if (reminderInterval) return;
    reminderInterval = setInterval(() => {
      const list = getActiveReminders();
      if (!list.length) {
        clearInterval(reminderInterval);
        reminderInterval = null;
        return;
      }
      renderActiveRemindersStrip();
    }, 1000);
  }

  function renderActiveRemindersStrip() {
    const strip = document.getElementById('active-reminders-strip');
    if (!strip) return;
    const active = getActiveReminders().sort((a, b) => a.remindAt - b.remindAt);
    if (!active.length) {
      strip.innerHTML = '';
      return;
    }
    strip.innerHTML = active.map((r) => {
      const leftMs = Math.max(0, r.remindAt - Date.now());
      return `
        <div class="reminder-bar">
          <div class="reminder-bar-main">
            <span>⏰</span>
            <span class="truncate font-medium">${esc(r.message)}</span>
          </div>
          <div class="row-nowrap" style="gap:6px;flex-shrink:0;">
            <span class="reminder-countdown" dir="ltr">${formatRemaining(leftMs)}</span>
            <button type="button" class="icon-btn icon-btn-sm" data-action="cancel-reminder" data-id="${r.id}" aria-label="یاد دہانی منسوخ">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function triggerReminder(reminder) {
    if (reminderTimers.has(reminder.id)) {
      clearTimeout(reminderTimers.get(reminder.id));
      reminderTimers.delete(reminder.id);
    }
    state.reminders = (state.reminders || []).filter((r) => r.id !== reminder.id);
    saveState();
    renderActiveRemindersStrip();
    ensureReminderTicker();

    playGentleChime();
    if (navigator.vibrate) try { navigator.vibrate([220, 100, 220]); } catch (_) {}
    speakReminder(reminder.spokenMessage);
    showBrowserNotification('ہمراہ — یاد دہانی', reminder.spokenMessage);

    openModal({
      title: '⏰ یاد دہانی کا وقت ہو گیا!',
      bodyHTML: `
        <div style="text-align:center;padding:8px 0;">
          <div class="reminder-hero-icon">${ICONS.bell}</div>
          <div class="text-lg font-bold" style="color:var(--fg);margin-bottom:6px;">${esc(reminder.spokenMessage)}</div>
          <div class="text-xs muted">آپ نے کہا تھا: "${esc(reminder.rawText)}"</div>
        </div>
      `,
      actions: [
        {
          label: 'دوبارہ سنیں',
          className: 'btn btn-outline btn-sm',
          onClick: () => {
            unlockAudioAndSpeech();
            playGentleChime();
            speakReminder(reminder.spokenMessage);
            return false;
          }
        },
        {
          label: '1 منٹ بعد',
          className: 'btn btn-outline btn-sm',
          onClick: () => {
            createReminderFromParsed({
              delayMs: 60000,
              valueNum: 1,
              unitLabel: 'منٹ',
              message: reminder.message,
              spokenMessage: reminder.spokenMessage,
              remindAt: Date.now() + 60000
            }, reminder.rawText);
          }
        },
        { label: 'ٹھیک ہے', className: 'btn btn-primary btn-sm' }
      ]
    });
  }

  function armReminderTimer(reminder) {
    if (reminderTimers.has(reminder.id)) {
      clearTimeout(reminderTimers.get(reminder.id));
    }
    const remaining = reminder.remindAt - Date.now();
    if (remaining <= 0) {
      // Trigger immediately if overdue within last 5 minutes
      if (remaining > -5 * 60 * 1000) {
        setTimeout(() => triggerReminder(reminder), 300);
      } else {
        state.reminders = (state.reminders || []).filter((r) => r.id !== reminder.id);
        saveState();
      }
      return;
    }
    const timer = setTimeout(() => triggerReminder(reminder), remaining);
    reminderTimers.set(reminder.id, timer);
  }

  function createReminderFromParsed(parsed, rawText) {
    if (!state.reminders) state.reminders = [];
    const reminder = {
      id: uid(),
      rawText,
      message: parsed.message,
      spokenMessage: parsed.spokenMessage,
      remindAt: parsed.remindAt
    };
    state.reminders.push(reminder);
    saveState();
    armReminderTimer(reminder);
    renderActiveRemindersStrip();
    ensureReminderTicker();
    showToast(`${parsed.valueNum} ${parsed.unitLabel} بعد یاد دہانی لگا دی گئی!`, '⏰');
    return reminder;
  }

  function scheduleVoiceTask(taskText) {
    unlockAudioAndSpeech();
    const parsed = parseVoiceReminder(taskText);
    if (!parsed) return false;
    // Ask notification permission softly on user gesture if not yet decided
    if ('Notification' in window && Notification.permission === 'default') {
      try { Notification.requestPermission().catch(() => {}); } catch (_) {}
    }
    createReminderFromParsed(parsed, taskText);
    return parsed;
  }

  function restoreScheduledReminders() {
    if (!Array.isArray(state.reminders)) state.reminders = [];
    [...state.reminders].forEach((r) => armReminderTimer(r));
    renderActiveRemindersStrip();
    ensureReminderTicker();
  }

  function startVoiceInput(targetInputId, formId) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast('آپ کے براؤزر میں مائیک سپورٹ نہیں — ٹائپ کر کے لکھیں', '!');
      return;
    }
    if (isListeningMic && activeRecognition) {
      try { activeRecognition.stop(); } catch (_) {}
      return;
    }

    unlockAudioAndSpeech();
    const recognition = new SR();
    activeRecognition = recognition;
    recognition.lang = 'ur-PK';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const setMicUI = (listening) => {
      isListeningMic = listening;
      document.querySelectorAll('[data-action="voice-input"]').forEach((btn) => {
        btn.classList.toggle('listening', listening);
        btn.setAttribute('aria-label', listening ? 'سن رہا ہوں، بند کریں' : 'آواز سے بولیں');
      });
    };

    recognition.onstart = () => {
      setMicUI(true);
      showToast('بولیے... سن رہا ہوں', '🎤');
    };

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim();
      if (!spoken) return;
      const input = document.getElementById(targetInputId);
      if (input) {
        input.value = spoken;
        const form = document.getElementById(formId);
        if (form) {
          form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }
      }
    };

    recognition.onerror = () => {
      setMicUI(false);
      showToast('آواز سمجھ نہیں آئی، دوبارہ کوشش کریں یا ٹائپ کریں', '!');
    };

    recognition.onend = () => {
      setMicUI(false);
      activeRecognition = null;
    };

    try {
      recognition.start();
    } catch (_) {
      setMicUI(false);
    }
  }

  // Warm up voices list asynchronously on supported browsers
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', () => window.speechSynthesis.getVoices()); } catch (_) {}
  }

  // =========================================================================
  //  Shell & Routing
  // =========================================================================
  function renderShell() {
    const dateStr = formatUrduDate();
    document.getElementById('sidebar-date').textContent = dateStr;
    document.getElementById('mobile-header-date').textContent = dateStr;
    document.getElementById('icon-settings-sidebar').innerHTML = ICONS.settings;
    document.getElementById('mobile-settings-btn').innerHTML = ICONS.settings;
    document.getElementById('mobile-theme-btn').innerHTML = isDarkActive() ? ICONS.sun : ICONS.moon;

    document.getElementById('desktop-nav').innerHTML = NAV_ITEMS.map((item) => `
      <button type="button" class="nav-btn ${currentView === item.id ? 'active' : ''}" data-action="navigate" data-view="${item.id}">
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `).join('');

    const dSet = document.getElementById('desktop-nav-settings');
    dSet.classList.toggle('active', currentView === 'settings');

    document.getElementById('mobile-nav').innerHTML = NAV_ITEMS.map((item) => `
      <button type="button" class="mobile-nav-btn ${currentView === item.id ? 'active' : ''}" data-action="navigate" data-view="${item.id}">
        <span>${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `).join('');

    updateNetworkPill();
  }

  function navigate(view) {
    currentView = view;
    if (window.location.hash !== `#${view}`) {
      try { history.replaceState(null, '', `#${view}`); } catch (_) {}
    }
    renderShell();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMain() {
    const main = document.getElementById('app-main');
    let html = '';
    if (currentView === 'home') html = renderHome();
    else if (currentView === 'tasks') html = renderTasks();
    else if (currentView === 'expenses') html = renderExpenses();
    else if (currentView === 'routine') html = renderRoutine();
    else if (currentView === 'notes') html = renderNotes();
    else if (currentView === 'settings') html = renderSettings();
    main.innerHTML = `<div id="active-reminders-strip" class="active-reminders-strip"></div><div class="view-enter">${html}</div>`;
    renderActiveRemindersStrip();
  }

  // =========================================================================
  //  Views
  // =========================================================================
  function renderHome() {
    const today = todayKey();
    const log = getTodayLog();
    const doneTasks = state.tasks.filter((t) => t.done).length;
    const totalTasks = state.tasks.length;
    const pendingTasks = state.tasks.filter((t) => !t.done).slice(0, 4);
    const todayExpenses = state.transactions
      .filter((tr) => tr.type === 'expense' && tr.date === today)
      .reduce((s, tr) => s + Number(tr.amount), 0);
    const prayersDone = PRAYERS.filter((p) => log.prayers[p.id]).length;
    const waterGoal = Number(state.waterGoal) || 8;
    const waterPct = Math.min(100, Math.round((log.water / waterGoal) * 100));
    const quote = DAILY_QUOTES[new Date().getDate() % DAILY_QUOTES.length];
    const namePart = state.userName ? `، ${esc(state.userName)}` : '';

    return `
      <div class="stack-lg">
        <section class="card card-hero">
          <div class="row-between">
            <div>
              <div class="text-xs muted">${formatUrduDate()}</div>
              <h1 class="text-2xl font-bold" style="margin: 2px 0 4px;">${getGreeting()}${namePart}!</h1>
              <p class="text-sm muted" style="margin:0;">${esc(quote)}</p>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn btn-primary" data-action="navigate" data-view="tasks">${ICONS.plus}<span>نیا کام</span></button>
              <button type="button" class="btn btn-outline" data-action="navigate" data-view="expenses">خرچہ لکھیں</button>
            </div>
          </div>
        </section>

        <section class="grid grid-auto-4">
          <button type="button" class="stat-card" data-action="navigate" data-view="tasks">
            <div class="row-between">
              <span class="text-xs muted">آج کے کام</span>
              <span class="badge badge-primary tabular">${totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0}%</span>
            </div>
            <div class="stat-value tabular" dir="ltr" style="display:inline-block;">${doneTasks} / ${totalTasks}</div>
            <div class="text-xs muted">${totalTasks - doneTasks} کام باقی ہیں</div>
          </button>

          <button type="button" class="stat-card" data-action="navigate" data-view="expenses">
            <div class="text-xs muted">آج کے اخراجات</div>
            <div class="stat-value tabular">${Number(todayExpenses).toLocaleString('en-US')}</div>
            <div class="text-xs muted">روپے خرچ ہوئے</div>
          </button>

          <button type="button" class="stat-card" data-action="navigate" data-view="routine">
            <div class="text-xs muted">نمازیں</div>
            <div class="stat-value tabular" dir="ltr" style="display:inline-block;">${prayersDone} / 5</div>
            <div class="text-xs muted">${prayersDone === 5 ? 'ماشاءاللہ، مکمل!' : `${5 - prayersDone} باقی ہیں`}</div>
          </button>

          <div class="stat-card">
            <div class="row-between">
              <span class="text-xs muted">پانی کے گلاس</span>
              <div class="row-nowrap" style="gap:4px;">
                <button type="button" class="inline-mini-btn" data-action="water-delta" data-delta="-1" aria-label="کم کریں">−</button>
                <button type="button" class="inline-mini-btn plus" data-action="water-delta" data-delta="1" aria-label="بڑھائیں">+</button>
              </div>
            </div>
            <div class="stat-value tabular" dir="ltr" style="display:inline-block;">${log.water} / ${waterGoal}</div>
            <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:${waterPct}%"></div></div>
          </div>
        </section>

        <section class="card card-compact">
          <form id="quick-task-form" class="form-row">
            <div class="quick-add-row grow">
              <input id="quick-task-input" class="input" type="text" placeholder="مثلاً: پانچ سکنڈ بعد مجھے سونے کے لیے کہو" />
              <button type="button" class="mic-btn ${isListeningMic ? 'listening' : ''}" data-action="voice-input" data-input="quick-task-input" data-form="quick-task-form" aria-label="آواز سے بولیں" title="آواز سے یاد دہانی لگائیں">${ICONS.mic}</button>
            </div>
            <button type="submit" class="btn btn-primary auto">شامل کریں</button>
          </form>
          <div class="text-xs muted" style="margin-top:6px;">ٹپ: لکھ کر یا مائیک دبا کر کہیں "5 سیکنڈ بعد..." یا "پانچ منٹ بعد..." — وقت پر آواز کے ساتھ یاد دلایا جائے گا!</div>
        </section>

        ${(() => {
          const next = getNextAlarmInfo();
          if (!next) return `
            <section class="next-alarm-card">
              <div>
                <div class="text-xs muted">اسکول پیریڈز اور صبح کا الارم</div>
                <div class="text-sm font-bold">کوئی فعال الارم نہیں ہے</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-action="open-alarms">الارم سیٹ کریں</button>
            </section>
          `;
          const minsLeft = Math.max(1, Math.round(next.diffMs / 60000));
          const hrsLeft = Math.floor(minsLeft / 60);
          const remM = minsLeft % 60;
          const remainLabel = hrsLeft > 0 ? `${hrsLeft} گھنٹہ ${remM} منٹ بعد` : `${minsLeft} منٹ بعد`;
          return `
            <section class="next-alarm-card">
              <div style="min-width:0;flex:1;">
                <div class="text-xs muted">🔔 اگلا الارم / پیریڈ (${next.isToday ? 'آج' : 'آنے والا'}) • ${remainLabel}</div>
                <div class="text-sm font-bold truncate" style="margin-top:2px;">${esc(next.alarm.title)}</div>
              </div>
              <div class="row-nowrap" style="gap:8px;flex-shrink:0;">
                <span class="alarm-time-badge">${formatTime12h(next.alarm.time)}</span>
                <button type="button" class="btn btn-outline btn-sm" data-action="open-alarms">شیڈول</button>
              </div>
            </section>
          `;
        })()}

        <section class="grid grid-split">
          <div class="card">
            <div class="row-between" style="margin-bottom:12px;">
              <h2 class="text-base font-bold" style="margin:0;">باقی ضروری کام</h2>
              <button type="button" class="link-btn" data-action="navigate" data-view="tasks">سب دیکھیں ←</button>
            </div>
            ${pendingTasks.length === 0 ? `<div class="empty-state">ماشاءاللہ! کوئی باقی کام نہیں۔</div>` : `
              <div class="stack-sm">
                ${pendingTasks.map((t) => `
                  <div class="list-item">
                    <button type="button" class="check-circle" data-action="toggle-task" data-id="${t.id}" aria-label="مکمل"></button>
                    <div style="flex:1;min-width:0;">
                      <div class="text-sm font-medium truncate">${esc(t.title)}</div>
                      <div class="text-xs muted">${esc(t.category)}${t.time ? ` • <span class="tabular">${esc(t.time)}</span>` : ''}</div>
                    </div>
                    ${t.priority === 'ضروری' ? `<span class="badge badge-error">ضروری</span>` : ''}
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="card">
            <div class="row-between" style="margin-bottom:12px;">
              <h2 class="text-base font-bold" style="margin:0;">آج کی نمازیں اور خریداری</h2>
              <button type="button" class="link-btn" data-action="open-tasbih">تسبیح کاؤنٹر ←</button>
            </div>
            <div class="grid grid-5" style="gap:5px;margin-bottom:14px;">
              ${PRAYERS.map((p) => {
                const done = !!log.prayers[p.id];
                return `
                  <button type="button" class="prayer-tile ${done ? 'done' : ''}" data-action="toggle-prayer" data-id="${p.id}">
                    <span>${p.name}</span>
                    <span class="text-xs" style="margin-top:2px;">${done ? '✓' : '○'}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <div style="border-top:1px solid var(--card-border);padding-top:10px;">
              <div class="text-xs muted" style="margin-bottom:6px;">خریداری کی یاد دہانی</div>
              ${state.shopping.filter((i) => !i.bought).slice(0, 3).map((i) => `
                <div class="row-between" style="padding:4px 0;">
                  <button type="button" class="row-nowrap text-sm" data-action="toggle-shop" data-id="${i.id}" style="min-width:0;">
                    <span class="check-circle" style="width:18px;height:18px;"></span>
                    <span class="truncate">${esc(i.name)}</span>
                  </button>
                  <span class="text-xs muted">${esc(i.qty)}</span>
                </div>
              `).join('') || `<div class="text-xs muted">خریداری کی فہرست خالی ہے۔</div>`}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderTasks() {
    const filtered = state.tasks.filter((t) => {
      if (taskFilter === 'pending' && t.done) return false;
      if (taskFilter === 'done' && !t.done) return false;
      if (taskFilter === 'urgent' && t.priority !== 'ضروری') return false;
      if (taskSearch && !t.title.toLowerCase().includes(taskSearch.toLowerCase()) && !t.category.includes(taskSearch)) return false;
      return true;
    });
    const doneCount = state.tasks.filter((t) => t.done).length;
    const total = state.tasks.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    return `
      <div class="stack-md">
        <div class="row-between">
          <div>
            <h1 class="text-2xl font-bold" style="margin:0;">روزمرہ کے کام</h1>
            <p class="text-sm muted" style="margin:2px 0 0;">اپنے کام ترتیب دیں اور مکمل ہونے پر نشان لگائیں۔</p>
          </div>
          ${doneCount > 0 ? `<button type="button" class="btn btn-outline btn-sm" data-action="clear-done-tasks">مکمل شدہ صاف کریں (${doneCount})</button>` : ''}
        </div>

        <div class="card card-compact">
          <div class="row-between text-xs" style="margin-bottom:6px;">
            <span class="muted">مجموعی پیش رفت</span>
            <span class="font-bold tabular">${doneCount} / ${total} مکمل (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:var(--success);"></div></div>
        </div>

        <form id="add-task-form" class="card card-compact stack-sm">
          <div class="form-row">
            <div class="quick-add-row grow">
              <input id="task-title" class="input" type="text" placeholder="کام یا یاد دہانی لکھیں (مثلاً: 10 سیکنڈ بعد چائے بند کرو)..." required />
              <button type="button" class="mic-btn ${isListeningMic ? 'listening' : ''}" data-action="voice-input" data-input="task-title" data-form="add-task-form" aria-label="آواز سے بولیں" title="آواز سے یاد دہانی لگائیں">${ICONS.mic}</button>
            </div>
            <select id="task-category" class="select auto" style="min-width:120px;">
              ${TASK_CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div class="row-between">
            <div class="row-wrap">
              <select id="task-priority" class="select select-sm" style="width:auto;">
                <option value="عام">اہمیت: عام</option>
                <option value="ضروری">اہمیت: ضروری</option>
                <option value="معمولی">اہمیت: معمولی</option>
              </select>
              <input id="task-time" type="time" class="input input-sm tabular" style="width:auto;" />
            </div>
            <button type="submit" class="btn btn-primary btn-sm">${ICONS.plus}<span>کام شامل کریں</span></button>
          </div>
        </form>

        <div class="row-between">
          <div class="scroll-chips">
            ${[
              { id: 'all', label: 'سب' },
              { id: 'pending', label: 'باقی' },
              { id: 'done', label: 'مکمل' },
              { id: 'urgent', label: 'ضروری' }
            ].map((f) => `<button type="button" class="chip ${taskFilter === f.id ? 'active' : ''}" data-action="task-filter" data-value="${f.id}">${f.label}</button>`).join('')}
          </div>
          <input id="task-search-input" type="search" class="input input-sm" style="max-width:220px;" value="${esc(taskSearch)}" placeholder="تلاش کریں..." />
        </div>

        <div class="stack-sm">
          ${filtered.length === 0 ? `<div class="card empty-state">اس فہرست میں کوئی کام موجود نہیں ہے۔</div>` : filtered.map((t) => `
            <div class="list-item-card ${t.done ? 'list-item-done' : ''}">
              <button type="button" class="check-circle ${t.done ? 'checked' : ''}" data-action="toggle-task" data-id="${t.id}" aria-label="مکمل">${t.done ? ICONS.check : ''}</button>
              <div style="flex:1;min-width:0;">
                <div class="text-sm font-medium ${t.done ? 'line-through' : ''}">${esc(t.title)}</div>
                <div class="row-wrap" style="margin-top:4px;gap:6px;">
                  <span class="badge badge-muted">${esc(t.category)}</span>
                  ${t.priority === 'ضروری' ? `<span class="badge badge-error">ضروری</span>` : ''}
                  ${t.time ? `<span class="text-xs muted tabular">وقت: ${esc(t.time)}</span>` : ''}
                </div>
              </div>
              <button type="button" class="icon-action delete" data-action="delete-task" data-id="${t.id}" aria-label="حذف">${ICONS.trash}</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderExpenses() {
    const month = currentMonthKey();
    const monthTx = state.transactions.filter((tr) => (tr.date || '').startsWith(month));
    const totalExpense = monthTx.filter((tr) => tr.type === 'expense').reduce((s, tr) => s + Number(tr.amount), 0);
    const totalIncome = monthTx.filter((tr) => tr.type === 'income').reduce((s, tr) => s + Number(tr.amount), 0);
    const budgetBase = totalIncome > 0 ? totalIncome : (Number(state.monthlyBudget) || 0);
    const remaining = budgetBase - totalExpense;
    const budgetPct = budgetBase > 0 ? Math.min(100, Math.round((totalExpense / budgetBase) * 100)) : 0;

    const catTotals = {};
    monthTx.filter((tr) => tr.type === 'expense').forEach((tr) => {
      catTotals[tr.category] = (catTotals[tr.category] || 0) + Number(tr.amount);
    });
    const catList = EXPENSE_CATEGORIES.map((c) => ({ ...c, amount: catTotals[c.id] || 0 })).filter((c) => c.amount > 0).sort((a, b) => b.amount - a.amount);
    const filteredTx = state.transactions.filter((tr) => expenseFilter === 'all' || tr.type === expenseFilter);

    const loans = state.loans || [];
    const totalGiven = loans.filter((l) => !l.settled && l.kind === 'given').reduce((s, l) => s + Number(l.amount), 0);
    const totalTaken = loans.filter((l) => !l.settled && l.kind === 'taken').reduce((s, l) => s + Number(l.amount), 0);

    return `
      <div class="stack-md">
        <div class="row-between">
          <div>
            <h1 class="text-2xl font-bold" style="margin:0;">اخراجات اور بجٹ</h1>
            <p class="text-sm muted" style="margin:2px 0 0;">آمدنی، روزمرہ اخراجات اور ادھار کھاتہ ایک ہی جگہ۔</p>
          </div>
          ${expenseSubTab === 'budget' ? `
            <button type="button" class="btn btn-outline btn-sm" data-action="edit-budget">ماہانہ بجٹ: ${Number(state.monthlyBudget).toLocaleString('en-US')} روپے</button>
          ` : ''}
        </div>

        <div class="scroll-chips">
          <button type="button" class="chip ${expenseSubTab === 'budget' ? 'active' : ''}" data-action="expense-tab" data-value="budget">بجٹ اور اخراجات</button>
          <button type="button" class="chip ${expenseSubTab === 'loans' ? 'active' : ''}" data-action="expense-tab" data-value="loans">ادھار / قرض کھاتہ (${loans.filter((l) => !l.settled).length})</button>
        </div>

        ${expenseSubTab === 'budget' ? `
          <div class="grid grid-auto-3">
            <div class="stat-card">
              <div class="text-xs muted">${totalIncome > 0 ? 'اس ماہ کی آمدنی' : 'مقررہ ماہانہ بجٹ'}</div>
              <div class="stat-value tabular">${fmtPKR(budgetBase)}</div>
            </div>
            <div class="stat-card">
              <div class="text-xs muted">کل اخراجات</div>
              <div class="stat-value tabular text-error">${fmtPKR(totalExpense)}</div>
            </div>
            <div class="stat-card">
              <div class="text-xs muted">بقیہ رقم</div>
              <div class="stat-value tabular ${remaining < 0 ? 'text-error' : 'text-success'}">${fmtPKR(remaining)}</div>
            </div>
          </div>

          <div class="card card-compact">
            <div class="row-between text-xs" style="margin-bottom:6px;">
              <span class="muted">بجٹ کا استعمال</span>
              <span class="font-bold tabular">${budgetPct}%</span>
            </div>
            <div class="progress-track progress-track-lg">
              <div class="progress-fill" style="width:${budgetPct}%;background:${budgetPct > 85 ? 'var(--error)' : budgetPct > 65 ? 'var(--warning)' : 'var(--primary)'};"></div>
            </div>
          </div>

          <form id="add-tx-form" class="card card-compact stack-sm">
            <div class="text-sm font-bold">نیا اندراج شامل کریں</div>
            <div class="grid grid-auto-4">
              <select id="tx-type" class="select">
                <option value="expense">خرچہ (−)</option>
                <option value="income">آمدنی (+)</option>
              </select>
              <input id="tx-amount" class="input tabular" type="number" min="1" placeholder="رقم (روپے)" required />
              <select id="tx-category" class="select">
                ${EXPENSE_CATEGORIES.map((c) => `<option value="${c.id}">${c.id}</option>`).join('')}
                <option value="تنخواہ">تنخواہ</option>
                <option value="کاروبار">کاروبار</option>
              </select>
              <input id="tx-date" class="input tabular" type="date" value="${todayKey()}" />
            </div>
            <div class="form-row">
              <input id="tx-note" class="input grow" type="text" placeholder="مختصر تفصیل (مثلاً: سبزی منڈی، پیٹرول)" />
              <button type="submit" class="btn btn-primary auto">محفوظ کریں</button>
            </div>
          </form>

          <div class="grid grid-expenses">
            <div class="card">
              <h2 class="text-base font-bold" style="margin:0 0 12px;">زمرہ کے لحاظ سے خرچ</h2>
              ${catList.length === 0 ? `<div class="empty-state">ابھی اس ماہ کا کوئی خرچہ نہیں۔</div>` : `
                <div class="stack-sm">
                  ${catList.map((c) => {
                    const pct = totalExpense ? Math.round((c.amount / totalExpense) * 100) : 0;
                    return `
                      <div>
                        <div class="row-between text-xs" style="margin-bottom:4px;">
                          <span class="font-medium">${esc(c.id)}</span>
                          <span class="muted tabular">${c.amount.toLocaleString('en-US')} (${pct}%)</span>
                        </div>
                        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${c.color};"></div></div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            </div>

            <div class="card">
              <div class="row-between" style="margin-bottom:10px;">
                <h2 class="text-base font-bold" style="margin:0;">حالیہ لین دین</h2>
                <div class="row-wrap" style="gap:5px;">
                  ${[{ id: 'all', label: 'سب' }, { id: 'expense', label: 'خرچہ' }, { id: 'income', label: 'آمدنی' }]
                    .map((f) => `<button type="button" class="chip ${expenseFilter === f.id ? 'active' : ''}" style="padding:4px 10px;font-size:12px;" data-action="expense-filter" data-value="${f.id}">${f.label}</button>`).join('')}
                </div>
              </div>
              ${filteredTx.length === 0 ? `<div class="empty-state">کوئی لین دین موجود نہیں ہے۔</div>` : `
                <div class="divider-list">
                  ${filteredTx.map((tr) => `
                    <div class="tx-row">
                      <div style="min-width:0;">
                        <div class="text-sm font-medium truncate">${esc(tr.note || tr.category)}</div>
                        <div class="text-xs muted">${esc(tr.category)} • <span class="tabular">${esc(tr.date)}</span></div>
                      </div>
                      <div class="row-nowrap" style="gap:6px;flex-shrink:0;">
                        <span class="text-sm font-bold tabular ${tr.type === 'income' ? 'text-success' : 'text-error'}">
                          ${tr.type === 'income' ? '+' : '−'}${Number(tr.amount).toLocaleString('en-US')}
                        </span>
                        <button type="button" class="icon-action delete" data-action="delete-tx" data-id="${tr.id}" aria-label="حذف">${ICONS.trash}</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          </div>
        ` : `
          <div class="grid grid-2">
            <div class="stat-card">
              <div class="text-xs muted">آپ نے لینے ہیں</div>
              <div class="stat-value tabular text-success">${fmtPKR(totalGiven)}</div>
            </div>
            <div class="stat-card">
              <div class="text-xs muted">آپ نے دینے ہیں</div>
              <div class="stat-value tabular text-error">${fmtPKR(totalTaken)}</div>
            </div>
          </div>

          <form id="add-loan-form" class="card card-compact stack-sm">
            <div class="text-sm font-bold">نیا ادھار درج کریں</div>
            <div class="grid grid-auto-3">
              <select id="loan-kind" class="select">
                <option value="given">میں نے دیے (لینے ہیں)</option>
                <option value="taken">میں نے لیے (دینے ہیں)</option>
              </select>
              <input id="loan-person" class="input" type="text" placeholder="شخص کا نام" required />
              <input id="loan-amount" class="input tabular" type="number" min="1" placeholder="رقم (روپے)" required />
            </div>
            <div class="form-row">
              <input id="loan-note" class="input grow" type="text" placeholder="تفصیل یا واپسی کی تاریخ (اختیاری)" />
              <button type="submit" class="btn btn-primary auto">کھاتے میں لکھیں</button>
            </div>
          </form>

          <div class="stack-sm">
            ${loans.length === 0 ? `<div class="card empty-state">ادھار کھاتہ صاف ہے۔ کوئی رقم باقی نہیں۔</div>` : loans.map((l) => `
              <div class="list-item-card ${l.settled ? 'list-item-done' : ''}">
                <button type="button" class="check-circle ${l.settled ? 'checked' : ''}" data-action="toggle-loan" data-id="${l.id}" aria-label="حساب برابر">${l.settled ? ICONS.check : ''}</button>
                <div style="flex:1;min-width:0;">
                  <div class="text-sm font-bold ${l.settled ? 'line-through' : ''}">${esc(l.person)}</div>
                  <div class="text-xs muted">
                    ${l.kind === 'given' ? 'لینے ہیں' : 'دینے ہیں'}${l.note ? ` • ${esc(l.note)}` : ''} • <span class="tabular">${esc(l.date)}</span>
                  </div>
                </div>
                <span class="text-sm font-bold tabular ${l.kind === 'given' ? 'text-success' : 'text-error'}">${Number(l.amount).toLocaleString('en-US')}</span>
                <button type="button" class="icon-action delete" data-action="delete-loan" data-id="${l.id}" aria-label="حذف">${ICONS.trash}</button>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderRoutine() {
    const log = getTodayLog();
    const prayersDone = PRAYERS.filter((p) => log.prayers[p.id]).length;
    const waterGoal = Number(state.waterGoal) || 8;
    const waterPct = Math.min(100, Math.round((log.water / waterGoal) * 100));
    const activeZikr = ZIKR_PRESETS.find((z) => z.id === state.tasbih.zikrId) || ZIKR_PRESETS[0];
    const target = Number(state.tasbih.target) || 33;
    const r = 88;
    const circ = 2 * Math.PI * r;
    const frac = state.tasbih.count > 0 && state.tasbih.count % target === 0 ? 1 : (state.tasbih.count % target) / target;
    const offset = circ * (1 - frac);

    return `
      <div class="stack-md">
        <div>
          <h1 class="text-2xl font-bold" style="margin:0;">معمول، نماز اور صحت</h1>
          <p class="text-sm muted" style="margin:2px 0 0;">نمازوں، ذکر و اذکار، پانی اور اچھی عادات کا روزانہ خیال رکھیں۔</p>
        </div>

        <div class="scroll-chips">
          ${[
            { id: 'alarms', label: 'اسکول و الارم' },
            { id: 'prayers', label: 'نماز اور عادات' },
            { id: 'tasbih', label: 'ڈیجیٹل تسبیح' },
            { id: 'water', label: 'پانی اور صحت' }
          ].map((t) => `<button type="button" class="chip ${routineSubTab === t.id ? 'active' : ''}" data-action="routine-tab" data-value="${t.id}">${t.label}</button>`).join('')}
        </div>

        ${routineSubTab === 'alarms' ? (() => {
          const aset = state.alarmSettings || { enabled: true, sound: 'school-bell', volume: 100, speak: true, repeat: true };
          const sortedAlarms = [...(state.alarms || [])].sort((a, b) => String(a.time).localeCompare(String(b.time)));
          return `
            <div class="stack-md">
              <!-- Loudness & Sound Controls -->
              <div class="card stack-sm">
                <div class="row-between">
                  <div>
                    <h2 class="text-base font-bold" style="margin:0;">تیز آواز اور گھنٹی کی سیٹنگز</h2>
                    <p class="text-xs muted" style="margin:2px 0 0;">صبح سکول جانے اور ہر پیریڈ کے وقت تیز گھنٹی + اردو آواز میں یاد دہانی۔</p>
                  </div>
                  <label class="toggle-switch" title="تمام الارم آن / آف">
                    <input type="checkbox" id="alarm-master-toggle" ${aset.enabled !== false ? 'checked' : ''} />
                    <span class="toggle-slider"></span>
                  </label>
                </div>

                <div class="row-wrap">
                  ${[
                    { id: 'school-bell', label: '🔔 تیز اسکول گھنٹی' },
                    { id: 'loud-alarm', label: '🚨 تیز الارم سائرن' },
                    { id: 'chime', label: '🎵 نرم گھنٹی' }
                  ].map((s) => `<button type="button" class="chip ${aset.sound === s.id ? 'active' : ''}" data-action="set-alarm-sound" data-value="${s.id}">${s.label}</button>`).join('')}
                </div>

                <div class="volume-row">
                  <span class="text-xs muted" style="white-space:nowrap;">آواز:</span>
                  <input type="range" id="alarm-volume-range" min="20" max="100" step="5" value="${Number(aset.volume) || 100}" />
                  <span id="alarm-volume-readout" class="text-xs font-bold tabular" style="min-width:38px;text-align:left;" dir="ltr">${Number(aset.volume) || 100}%</span>
                </div>

                <div class="row-wrap">
                  <button type="button" class="btn btn-primary btn-sm" data-action="test-loud-alarm">${ICONS.volume}<span>تیز گھنٹی ٹیسٹ کریں</span></button>
                  <button type="button" class="btn btn-outline btn-sm" data-action="toggle-wakelock">${wakeLockSentinel ? '🟢 اسکرین کھلی ہے (بند کریں)' : '📱 اسکرین جاگتی رکھیں'}</button>
                  <button type="button" class="chip ${aset.repeat !== false ? 'active' : ''}" data-action="toggle-alarm-repeat">${aset.repeat !== false ? 'دہرانا: آن' : 'دہرانا: آف'}</button>
                </div>

                <div class="text-xs muted" style="padding-top:6px;border-top:1px solid var(--card-border);">
                  <strong>اہم مشورہ:</strong> فون کی میڈیا/رنگ والیم فل رکھیں۔ ویب ایپ ہونے کی وجہ سے مقررہ وقت پر پکی گھنٹی کے لیے ایپ اسکرین پر کھلی رکھیں (<strong>"اسکرین جاگتی رکھیں"</strong> بٹن آن کر سکتے ہیں)۔
                </div>
              </div>

              <!-- 1-Click Pakistani School Timetable Generator -->
              <form id="school-gen-form" class="card card-compact stack-sm">
                <div class="row-between">
                  <h2 class="text-base font-bold" style="margin:0;">⚡ خودکار اسکول پیریڈز شیڈول بنائیں</h2>
                  <span class="badge badge-primary">پیر تا ہفتہ</span>
                </div>
                <div class="grid grid-auto-4">
                  <div>
                    <label class="field-label" for="sg-start">پہلا پیریڈ وقت</label>
                    <input id="sg-start" class="input input-sm tabular" type="time" value="08:00" required />
                  </div>
                  <div>
                    <label class="field-label" for="sg-len">پیریڈ (منٹ)</label>
                    <input id="sg-len" class="input input-sm tabular" type="number" min="15" max="120" value="40" required />
                  </div>
                  <div>
                    <label class="field-label" for="sg-count">کل پیریڈز</label>
                    <input id="sg-count" class="input input-sm tabular" type="number" min="1" max="10" value="6" required />
                  </div>
                  <div>
                    <label class="field-label" for="sg-break-after">بریک کس کے بعد؟</label>
                    <input id="sg-break-after" class="input input-sm tabular" type="number" min="0" max="9" value="3" />
                  </div>
                </div>
                <div class="row-between">
                  <div class="row-wrap">
                    <label class="text-xs muted row-nowrap" style="gap:5px;">
                      <span>بریک (منٹ):</span>
                      <input id="sg-break-mins" class="input input-sm tabular" style="width:68px;" type="number" min="0" max="60" value="20" />
                    </label>
                    <label class="text-xs row-nowrap" style="gap:5px;cursor:pointer;">
                      <input type="checkbox" id="sg-morning" checked />
                      <span>صبح جاگنے و سکول جانے کا الارم</span>
                    </label>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">پورا شیڈول بنائیں</button>
                </div>
              </form>

              <!-- Add Single Custom Alarm -->
              <form id="add-alarm-form" class="card card-compact stack-sm">
                <div class="text-sm font-bold">نیا ذاتی الارم یا پیریڈ شامل کریں</div>
                <div class="form-row">
                  <input id="alarm-title" class="input grow" type="text" placeholder="مثلاً: ریاضی کا پیریڈ / سکول وین کا وقت" required />
                  <input id="alarm-time" class="input auto tabular" type="time" value="07:30" required />
                  <button type="submit" class="btn btn-primary auto">${ICONS.plus}<span>شامل کریں</span></button>
                </div>
                <div class="row-wrap" style="gap:6px;">
                  ${WEEKDAY_LABELS.map((w) => `<button type="button" class="day-chip ${newAlarmDays.includes(w.d) ? 'active' : ''}" data-action="toggle-new-alarm-day" data-value="${w.d}">${w.short}</button>`).join('')}
                </div>
              </form>

              <!-- Saved Alarms List -->
              <div class="stack-sm">
                ${sortedAlarms.length === 0 ? `<div class="card empty-state">ابھی کوئی الارم شامل نہیں۔ اوپر سے نیا الارم یا خودکار اسکول شیڈول بنائیں۔</div>` : sortedAlarms.map((a) => `
                  <div class="alarm-card ${a.enabled ? '' : 'disabled'}">
                    <div style="min-width:0;flex:1;">
                      <div class="row-wrap" style="gap:8px;">
                        <span class="alarm-time-badge">${formatTime12h(a.time)}</span>
                        <span class="text-sm font-bold truncate">${esc(a.title)}</span>
                      </div>
                      <div class="text-xs muted" style="margin-top:3px;">${formatDaysShort(a.days)}</div>
                    </div>
                    <div class="row-nowrap" style="gap:6px;flex-shrink:0;">
                      <button type="button" class="icon-action" data-action="ring-alarm-now" data-id="${a.id}" title="ابھی ٹیسٹ کریں">${ICONS.volume}</button>
                      <label class="toggle-switch" title="آن / آف">
                        <input type="checkbox" data-action="toggle-alarm-item" data-id="${a.id}" ${a.enabled ? 'checked' : ''} />
                        <span class="toggle-slider"></span>
                      </label>
                      <button type="button" class="icon-action delete" data-action="delete-alarm" data-id="${a.id}" aria-label="حذف">${ICONS.trash}</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        })() : ''}

        ${routineSubTab === 'prayers' ? `
          <div class="grid grid-split">
            <div class="card">
              <div class="row-between" style="margin-bottom:12px;">
                <h2 class="text-base font-bold" style="margin:0;">پنجگانہ نماز</h2>
                <span class="badge badge-success tabular">${prayersDone} / 5 مکمل</span>
              </div>
              <div class="stack-sm">
                ${PRAYERS.map((p) => {
                  const done = !!log.prayers[p.id];
                  return `
                    <button type="button" class="prayer-row ${done ? 'done' : ''}" data-action="toggle-prayer" data-id="${p.id}">
                      <div>
                        <div class="text-sm font-bold">${p.name}</div>
                        <div class="text-xs muted">${p.hint}</div>
                      </div>
                      <span class="check-circle ${done ? 'checked' : ''}">${done ? ICONS.check : ''}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="card" style="display:flex;flex-direction:column;">
              <h2 class="text-base font-bold" style="margin:0 0 12px;">روزانہ کی اچھی عادات</h2>
              <div class="stack-sm" style="flex:1;">
                ${state.habits.map((h) => {
                  const done = log.habitsDone.includes(h.id);
                  return `
                    <div class="list-item">
                      <button type="button" class="check-circle ${done ? 'checked' : ''}" data-action="toggle-habit" data-id="${h.id}" aria-label="مکمل">${done ? ICONS.check : ''}</button>
                      <span class="text-sm ${done ? 'line-through' : 'font-medium'}" style="flex:1;">${esc(h.title)}</span>
                      <button type="button" class="icon-action delete" data-action="delete-habit" data-id="${h.id}" aria-label="حذف">${ICONS.trash}</button>
                    </div>
                  `;
                }).join('') || `<div class="empty-state">کوئی عادت شامل نہیں۔</div>`}
              </div>
              <form id="add-habit-form" class="row-nowrap" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--card-border);">
                <input id="habit-input" class="input input-sm" type="text" placeholder="نئی عادت لکھیں..." style="flex:1;" />
                <button type="submit" class="btn btn-primary btn-sm">شامل</button>
              </form>
            </div>
          </div>
        ` : ''}

        ${routineSubTab === 'tasbih' ? `
          <div class="card tasbih-wrap stack-md">
            <div class="row-wrap" style="justify-content:center;">
              ${ZIKR_PRESETS.map((z) => `<button type="button" class="chip ${state.tasbih.zikrId === z.id ? 'active' : ''}" data-action="select-zikr" data-id="${z.id}">${z.text}</button>`).join('')}
            </div>
            <div class="text-2xl font-bold">${activeZikr.text}</div>
            <div class="tasbih-stage">
              <svg width="210" height="210" viewBox="0 0 210 210" class="tasbih-svg">
                <circle cx="105" cy="105" r="${r}" fill="none" stroke="var(--content)" stroke-width="11"/>
                <circle class="tasbih-ring" cx="105" cy="105" r="${r}" fill="none" stroke="var(--primary)" stroke-width="11"
                  stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
              </svg>
              <button type="button" class="tasbih-tap-btn" data-action="tasbih-tap" aria-label="تسبیح پڑھیں">
                <span class="tasbih-count tabular">${state.tasbih.count}</span>
                <span class="text-xs muted">ہدف: ${target}</span>
              </button>
            </div>
            <div class="row-wrap" style="justify-content:center;">
              <button type="button" class="btn btn-outline btn-sm" data-action="tasbih-reset">${ICONS.rotate}<span>صفر کریں</span></button>
              <select id="tasbih-target-select" class="select select-sm" style="width:auto;">
                ${[33, 34, 99, 100].map((v) => `<option value="${v}" ${target === v ? 'selected' : ''}>ہدف: ${v}</option>`).join('')}
              </select>
            </div>
            <div class="text-xs muted">کل تسبیحات: <strong class="tabular" style="color:var(--fg);">${state.tasbih.totalLifetime || 0}</strong></div>
          </div>
        ` : ''}

        ${routineSubTab === 'water' ? `
          <div class="card tasbih-wrap stack-md">
            <div class="water-hero-icon">${ICONS.droplet}</div>
            <div>
              <h2 class="text-xl font-bold" style="margin:0;">آج کا پانی کا حساب</h2>
              <p class="text-sm muted" style="margin:4px 0 0;">صحت مند زندگی کے لیے روزانہ کم از کم ${waterGoal} گلاس پانی پئیں۔</p>
            </div>
            <div class="text-2xl font-bold tabular">${log.water} <span class="text-base muted">/ ${waterGoal} گلاس</span></div>
            <div class="grid grid-water" style="gap:8px;">
              ${Array.from({ length: waterGoal }).map((_, i) => `
                <button type="button" class="water-glass-btn ${i < log.water ? 'filled' : ''}" data-action="set-water" data-value="${i + 1}">${i + 1}</button>
              `).join('')}
            </div>
            <div class="progress-track progress-track-lg"><div class="progress-fill" style="width:${waterPct}%"></div></div>
            <div class="row-wrap" style="justify-content:center;">
              <button type="button" class="btn btn-outline" data-action="water-delta" data-delta="-1">− ایک کم کریں</button>
              <button type="button" class="btn btn-primary" data-action="water-delta" data-delta="1">+ ایک گلاس پیا</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderNotes() {
    const filteredNotes = state.notes
      .filter((n) => !noteSearch || n.title.toLowerCase().includes(noteSearch.toLowerCase()) || n.content.toLowerCase().includes(noteSearch.toLowerCase()))
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    const boughtCount = state.shopping.filter((i) => i.bought).length;

    return `
      <div class="stack-md">
        <div>
          <h1 class="text-2xl font-bold" style="margin:0;">نوٹس اور خریداری</h1>
          <p class="text-sm muted" style="margin:2px 0 0;">ضروری باتیں، خیالات اور گھر کی خریداری کی فہرست محفوظ رکھیں۔</p>
        </div>

        <div class="row-wrap">
          <button type="button" class="chip ${notesSubTab === 'notes' ? 'active' : ''}" data-action="notes-tab" data-value="notes">فوری نوٹس (${state.notes.length})</button>
          <button type="button" class="chip ${notesSubTab === 'shopping' ? 'active' : ''}" data-action="notes-tab" data-value="shopping">خریداری کی فہرست (${state.shopping.filter((i) => !i.bought).length})</button>
        </div>

        ${notesSubTab === 'notes' ? `
          <form id="save-note-form" class="card card-compact stack-sm">
            <div class="row-between">
              <div class="text-sm font-bold">${editingNoteId ? 'نوٹ میں تبدیلی' : 'نیا نوٹ لکھیں'}</div>
              ${editingNoteId ? `<button type="button" class="link-btn" data-action="cancel-edit-note">منسوخ کریں</button>` : ''}
            </div>
            <input id="note-title" class="input" type="text" placeholder="عنوان (مثلاً: ضروری فون نمبر)" required />
            <textarea id="note-content" class="textarea" placeholder="تفصیل لکھیں..." required></textarea>
            <div class="row-between" style="justify-content:flex-end;">
              <button type="submit" class="btn btn-primary btn-sm">${editingNoteId ? 'تبدیلی محفوظ کریں' : 'نوٹ محفوظ کریں'}</button>
            </div>
          </form>

          <div style="display:flex;justify-content:flex-end;">
            <input id="note-search-input" type="search" class="input input-sm" style="max-width:260px;" value="${esc(noteSearch)}" placeholder="نوٹس میں تلاش کریں..." />
          </div>

          <div class="grid grid-notes">
            ${filteredNotes.length === 0 ? `<div class="card empty-state" style="grid-column:1/-1;">کوئی نوٹ موجود نہیں ہے۔</div>` : filteredNotes.map((n) => `
              <div class="note-card ${n.pinned ? 'pinned' : ''}">
                <div class="row-between" style="align-items:flex-start;flex-wrap:nowrap;">
                  <h3 class="text-sm font-bold" style="margin:0;">${n.pinned ? '📌 ' : ''}${esc(n.title)}</h3>
                  <div class="row-nowrap" style="gap:2px;flex-shrink:0;">
                    <button type="button" class="icon-action ${n.pinned ? 'pinned' : ''}" data-action="pin-note" data-id="${n.id}" title="پن کریں">${ICONS.pin}</button>
                    <button type="button" class="icon-action" data-action="edit-note" data-id="${n.id}" title="ترمیم">${ICONS.edit}</button>
                    <button type="button" class="icon-action delete" data-action="delete-note" data-id="${n.id}" title="حذف">${ICONS.trash}</button>
                  </div>
                </div>
                <p class="note-body">${esc(n.content)}</p>
                <div class="note-footer tabular">آخری اپڈیٹ: ${esc(n.updatedAt || todayKey())}</div>
              </div>
            `).join('')}
          </div>
        ` : `
          <form id="add-shop-form" class="card card-compact form-row">
            <input id="shop-name" class="input grow" type="text" placeholder="چیز کا نام (مثلاً: چینی، صابن)" required />
            <input id="shop-qty" class="input auto qty-input" type="text" placeholder="مقدار" />
            <select id="shop-cat" class="select auto" style="min-width:120px;">
              <option value="راشن">راشن</option>
              <option value="سبزی و پھل">سبزی و پھل</option>
              <option value="دوائیاں">دوائیاں</option>
              <option value="گھر کی اشیاء">گھر کی اشیاء</option>
            </select>
            <button type="submit" class="btn btn-primary auto">شامل کریں</button>
          </form>

          ${boughtCount > 0 ? `
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-outline btn-sm" data-action="clear-bought-shop">خریدی گئی اشیاء صاف کریں (${boughtCount})</button>
            </div>
          ` : ''}

          <div class="card card-compact divider-list">
            ${state.shopping.length === 0 ? `<div class="empty-state">خریداری کی فہرست خالی ہے۔</div>` : state.shopping.map((item) => `
              <div class="tx-row ${item.bought ? 'list-item-done' : ''}">
                <div class="row-nowrap" style="flex:1;min-width:0;">
                  <button type="button" class="check-circle ${item.bought ? 'checked' : ''}" data-action="toggle-shop" data-id="${item.id}" aria-label="خرید لیا">${item.bought ? ICONS.check : ''}</button>
                  <div style="min-width:0;">
                    <div class="text-sm font-medium ${item.bought ? 'line-through' : ''}">${esc(item.name)}</div>
                    <div class="text-xs muted">${esc(item.category)}${item.qty ? ` • ${esc(item.qty)}` : ''}</div>
                  </div>
                </div>
                <button type="button" class="icon-action delete" data-action="delete-shop" data-id="${item.id}" aria-label="حذف">${ICONS.trash}</button>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderSettings() {
    const themePref = getThemePref();
    return `
      <div class="stack-md" style="max-width:680px;">
        <div>
          <h1 class="text-2xl font-bold" style="margin:0;">سیٹنگز اور بیک اپ</h1>
          <p class="text-sm muted" style="margin:2px 0 0;">ذاتی ترجیحات، تھیم، موبائل انسٹالیشن اور ڈیٹا بیک اپ منظم کریں۔</p>
        </div>

        <div class="card stack-sm">
          <h2 class="text-base font-bold" style="margin:0;">ایپ انسٹال کریں (PWA)</h2>
          <p class="text-xs muted" style="margin:0;">
            ${isStandalone() ? 'یہ ایپ پہلے ہی آپ کے آلے پر انسٹال شدہ ہے!' : 'اسے اپنے موبائل یا کمپیوٹر کی ہوم اسکرین پر انسٹال کریں تاکہ انٹرنیٹ کے بغیر بھی ایک ٹیپ پر کھلے۔'}
          </p>
          ${isStandalone() ? `<span class="badge badge-success" style="align-self:flex-start;">✓ انسٹال شدہ</span>` : `
            <div><button type="button" class="btn btn-primary btn-sm" data-action="install-app">ہوم اسکرین پر انسٹال کرنے کا طریقہ / بٹن</button></div>
          `}
        </div>

        <div class="card stack-sm">
          <h2 class="text-base font-bold" style="margin:0;">آواز والی یاد دہانی (ٹیسٹ کریں)</h2>
          <p class="text-xs muted" style="margin:0;">کسی بھی کام میں <strong>"5 سیکنڈ بعد..."</strong>، <strong>"پانچ سکنڈ بعد..."</strong> یا <strong>"10 منٹ بعد..."</strong> لکھیں یا مائیک دبا کر بولیں — وقت ہونے پر ایپ گھنٹی اور آواز کے ساتھ یاد دلائے گی۔</p>
          <div class="row-wrap">
            <button type="button" class="btn btn-outline btn-sm" data-action="test-voice">${ICONS.volume}<span>آواز اور گھنٹی ٹیسٹ کریں</span></button>
            <button type="button" class="btn btn-primary btn-sm" data-action="quick-test-5s">5 سیکنڈ کا ٹیسٹ یاد دہانی</button>
          </div>
        </div>

        <div class="card stack-sm">
          <h2 class="text-base font-bold" style="margin:0;">تھیم (لائٹ / ڈارک)</h2>
          <div class="row-wrap">
            ${[
              { id: 'auto', label: 'خودکار (سسٹم کے مطابق)' },
              { id: 'light', label: 'لائٹ موڈ' },
              { id: 'dark', label: 'ڈارک موڈ' }
            ].map((t) => `<button type="button" class="chip ${themePref === t.id ? 'active' : ''}" data-action="set-theme" data-value="${t.id}">${t.label}</button>`).join('')}
          </div>
        </div>

        <form id="profile-form" class="card stack-sm">
          <h2 class="text-base font-bold" style="margin:0;">ذاتی ترجیحات</h2>
          <div class="grid grid-auto-2">
            <div>
              <label class="field-label" for="set-name">آپ کا نام</label>
              <input id="set-name" class="input" type="text" value="${esc(state.userName)}" placeholder="مثلاً: احمد" />
            </div>
            <div>
              <label class="field-label" for="set-budget">ماہانہ بجٹ (روپے)</label>
              <input id="set-budget" class="input tabular" type="number" min="0" value="${Number(state.monthlyBudget) || 0}" />
            </div>
            <div>
              <label class="field-label" for="set-water">روزانہ پانی کا ہدف (گلاس)</label>
              <input id="set-water" class="input tabular" type="number" min="1" max="20" value="${Number(state.waterGoal) || 8}" />
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">ترجیحات محفوظ کریں</button>
          </div>
        </form>

        <div class="card stack-sm">
          <h2 class="text-base font-bold" style="margin:0;">ڈیٹا کا بیک اپ</h2>
          <p class="text-xs muted" style="margin:0;">آپ کا تمام ڈیٹا آپ کے اپنے موبائل / کمپیوٹر میں محفوظ رہتا ہے۔ احتیاط کے طور پر بیک اپ فائل محفوظ کر سکتے ہیں۔</p>
          <div class="row-wrap">
            <button type="button" class="btn btn-outline btn-sm" data-action="export-backup">${ICONS.download}<span>بیک اپ ڈاؤن لوڈ کریں</span></button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              ${ICONS.upload}<span>بیک اپ واپس لائیں</span>
              <input type="file" accept="application/json" id="import-backup-input" class="hidden" />
            </label>
          </div>
        </div>

        <div class="card stack-sm">
          <h2 class="text-base font-bold text-error" style="margin:0;">ڈیٹا ری سیٹ کرنا</h2>
          <p class="text-xs muted" style="margin:0;">نئے سرے سے آغاز کرنے کے لیے تمام کام، اخراجات، ادھار اور نوٹس صاف کریں۔</p>
          <div><button type="button" class="btn btn-danger-soft btn-sm" data-action="reset-all">تمام ڈیٹا ری سیٹ کریں</button></div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  //  Event Delegation
  // =========================================================================
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id, value, view, delta } = target.dataset;

    switch (action) {
      case 'navigate': navigate(view); break;
      case 'open-tasbih': routineSubTab = 'tasbih'; navigate('routine'); break;
      case 'open-alarms': routineSubTab = 'alarms'; navigate('routine'); break;
      case 'set-alarm-sound':
        if (!state.alarmSettings) state.alarmSettings = { enabled: true, sound: 'school-bell', volume: 100, speak: true, repeat: true };
        state.alarmSettings.sound = value;
        saveState();
        unlockAudioAndSpeech();
        playAlarmSound(value);
        renderMain();
        break;
      case 'test-loud-alarm':
        unlockAudioAndSpeech();
        startLoudAlarmLoop('یہ تیز گھنٹی اور آواز کا ٹیسٹ ہے! اب سکول جانے یا پیریڈ کا وقت ہو گیا ہے۔', 'ٹیسٹ موڈ — بند کرنے کے لیے نیچے بٹن دبائیں');
        break;
      case 'toggle-wakelock':
        toggleWakeLock();
        break;
      case 'toggle-alarm-repeat':
        if (!state.alarmSettings) state.alarmSettings = { enabled: true, sound: 'school-bell', volume: 100, speak: true, repeat: true };
        state.alarmSettings.repeat = state.alarmSettings.repeat === false;
        saveState();
        renderMain();
        break;
      case 'toggle-new-alarm-day': {
        const dNum = Number(value);
        const idx = newAlarmDays.indexOf(dNum);
        if (idx >= 0) { if (newAlarmDays.length > 1) newAlarmDays.splice(idx, 1); }
        else newAlarmDays.push(dNum);
        renderMain();
        break;
      }
      case 'ring-alarm-now': {
        const a = (state.alarms || []).find((x) => x.id === id);
        if (a) {
          unlockAudioAndSpeech();
          startLoudAlarmLoop(a.title, `مقررہ وقت: ${formatTime12h(a.time)} (ٹیسٹ)`, a.id);
        }
        break;
      }
      case 'delete-alarm':
        state.alarms = (state.alarms || []).filter((x) => x.id !== id);
        saveState();
        showToast('الارم حذف ہو گیا', '•');
        renderMain();
        break;
      case 'toggle-alarm-item':
        break;
      case 'install-app': triggerInstall(); break;
      case 'set-theme': applyTheme(value); renderMain(); showToast('تھیم تبدیل ہو گئی'); break;
      case 'voice-input': startVoiceInput(target.dataset.input, target.dataset.form); break;
      case 'cancel-reminder': {
        if (reminderTimers.has(id)) {
          clearTimeout(reminderTimers.get(id));
          reminderTimers.delete(id);
        }
        state.reminders = (state.reminders || []).filter((r) => r.id !== id);
        saveState();
        renderActiveRemindersStrip();
        ensureReminderTicker();
        showToast('یاد دہانی منسوخ ہو گئی', '•');
        break;
      }
      case 'test-voice':
        unlockAudioAndSpeech();
        playGentleChime();
        speakReminder('السلام علیکم! آپ کی آواز والی یاد دہانی بالکل درست کام کر رہی ہے۔');
        showToast('گھنٹی اور آواز چلا دی گئی', '🔊');
        break;
      case 'quick-test-5s':
        scheduleVoiceTask('5 سیکنڈ بعد مجھے سونے کے لیے کہو');
        break;
      case 'toggle-task': {
        const t = state.tasks.find((x) => x.id === id);
        if (t) { t.done = !t.done; saveState(); showToast(t.done ? 'شاباش! کام مکمل ہو گیا' : 'کام باقی فہرست میں آ گیا'); renderMain(); }
        break;
      }
      case 'delete-task': state.tasks = state.tasks.filter((x) => x.id !== id); saveState(); showToast('کام حذف ہو گیا', '•'); renderMain(); break;
      case 'task-filter': taskFilter = value; renderMain(); break;
      case 'clear-done-tasks':
        openModal({
          title: 'مکمل شدہ کام صاف کریں؟',
          bodyHTML: 'تمام مکمل شدہ کام فہرست سے ہٹا دیے جائیں گے۔',
          actions: [
            { label: 'منسوخ' },
            { label: 'جی، صاف کریں', className: 'btn btn-danger btn-sm', onClick: () => { state.tasks = state.tasks.filter((t) => !t.done); saveState(); showToast('مکمل کام صاف ہو گئے'); renderMain(); } }
          ]
        });
        break;
      case 'expense-tab': expenseSubTab = value; renderMain(); break;
      case 'expense-filter': expenseFilter = value; renderMain(); break;
      case 'delete-tx': state.transactions = state.transactions.filter((x) => x.id !== id); saveState(); showToast('اندراج حذف ہو گیا', '•'); renderMain(); break;
      case 'edit-budget':
        openModal({
          title: 'ماہانہ بجٹ مقرر کریں',
          bodyHTML: `<label class="field-label" for="modal-budget-input">ماہانہ بجٹ (روپے)</label><input id="modal-budget-input" class="input tabular" type="number" min="0" value="${Number(state.monthlyBudget) || 0}" />`,
          actions: [
            { label: 'منسوخ' },
            { label: 'محفوظ کریں', className: 'btn btn-primary btn-sm', onClick: () => {
              const v = Number(document.getElementById('modal-budget-input').value);
              if (v >= 0) { state.monthlyBudget = v; saveState(); showToast('بجٹ اپڈیٹ ہو گیا'); renderMain(); }
            }}
          ]
        });
        break;
      case 'toggle-loan': {
        const l = (state.loans || []).find((x) => x.id === id);
        if (l) { l.settled = !l.settled; saveState(); showToast(l.settled ? 'حساب برابر ہو گیا' : 'ادھار دوبارہ فعال ہو گیا'); renderMain(); }
        break;
      }
      case 'delete-loan': state.loans = (state.loans || []).filter((x) => x.id !== id); saveState(); showToast('اندراج حذف ہو گیا', '•'); renderMain(); break;
      case 'routine-tab': routineSubTab = value; renderMain(); break;
      case 'toggle-prayer': {
        const log = getTodayLog();
        log.prayers[id] = !log.prayers[id];
        saveState();
        if (log.prayers[id]) showToast('ماشاءاللہ! اللہ قبول فرمائے');
        renderMain();
        break;
      }
      case 'toggle-habit': {
        const log = getTodayLog();
        const idx = log.habitsDone.indexOf(id);
        if (idx >= 0) log.habitsDone.splice(idx, 1);
        else { log.habitsDone.push(id); showToast('عادت مکمل! شاباش'); }
        saveState();
        renderMain();
        break;
      }
      case 'delete-habit': state.habits = state.habits.filter((h) => h.id !== id); saveState(); renderMain(); break;
      case 'select-zikr': {
        const p = ZIKR_PRESETS.find((z) => z.id === id);
        state.tasbih.zikrId = id; state.tasbih.count = 0; if (p) state.tasbih.target = p.target;
        saveState(); renderMain(); break;
      }
      case 'tasbih-tap': {
        state.tasbih.count += 1;
        state.tasbih.totalLifetime = (state.tasbih.totalLifetime || 0) + 1;
        if (navigator.vibrate) try { navigator.vibrate(15); } catch (_) {}
        saveState();
        if (state.tasbih.count === Number(state.tasbih.target)) showToast(`ماشاءاللہ! ${state.tasbih.target} مرتبہ مکمل`);
        renderMain();
        break;
      }
      case 'tasbih-reset': state.tasbih.count = 0; saveState(); showToast('تسبیح صفر ہو گئی', '•'); renderMain(); break;
      case 'water-delta': {
        const log = getTodayLog();
        const d = Number(delta) || 0;
        log.water = Math.max(0, Math.min((Number(state.waterGoal) || 8) + 8, log.water + d));
        saveState();
        if (d > 0 && log.water === Number(state.waterGoal)) showToast('بہترین! آج پانی کا ہدف پورا ہو گیا');
        renderMain();
        break;
      }
      case 'set-water': getTodayLog().water = Number(value) || 0; saveState(); renderMain(); break;
      case 'notes-tab': notesSubTab = value; editingNoteId = null; renderMain(); break;
      case 'pin-note': {
        const n = state.notes.find((x) => x.id === id);
        if (n) { n.pinned = !n.pinned; saveState(); renderMain(); }
        break;
      }
      case 'edit-note': {
        const n = state.notes.find((x) => x.id === id);
        if (!n) return;
        editingNoteId = id; renderMain();
        document.getElementById('note-title').value = n.title;
        document.getElementById('note-content').value = n.content;
        document.getElementById('note-title').focus();
        break;
      }
      case 'cancel-edit-note': editingNoteId = null; renderMain(); break;
      case 'delete-note': state.notes = state.notes.filter((x) => x.id !== id); if (editingNoteId === id) editingNoteId = null; saveState(); showToast('نوٹ حذف ہو گیا', '•'); renderMain(); break;
      case 'toggle-shop': {
        const it = state.shopping.find((x) => x.id === id);
        if (it) { it.bought = !it.bought; saveState(); renderMain(); }
        break;
      }
      case 'delete-shop': state.shopping = state.shopping.filter((x) => x.id !== id); saveState(); renderMain(); break;
      case 'clear-bought-shop': state.shopping = state.shopping.filter((x) => !x.bought); saveState(); showToast('خریدی گئی اشیاء صاف ہو گئیں'); renderMain(); break;
      case 'export-backup': {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `hamraah-backup-${todayKey()}.json`; a.click();
        URL.revokeObjectURL(url);
        showToast('بیک اپ فائل تیار ہو گئی');
        break;
      }
      case 'reset-all':
        openModal({
          title: 'تمام ڈیٹا صاف کریں؟',
          bodyHTML: 'اس عمل سے تمام کام، اخراجات، ادھار، نوٹس اور معمول کا ڈیٹا حذف ہو جائے گا۔ پہلے بیک اپ ڈاؤن لوڈ کر لیں۔',
          actions: [
            { label: 'منسوخ' },
            { label: 'جی، ری سیٹ کریں', className: 'btn btn-danger btn-sm', onClick: () => { state = getDefaultState(); saveState(); showToast('ڈیٹا ری سیٹ ہو گیا'); navigate('home'); } }
          ]
        });
        break;
    }
  });

  document.addEventListener('submit', (e) => {
    const id = e.target.id;
    if (id === 'school-gen-form') {
      e.preventDefault();
      unlockAudioAndSpeech();
      const startTime = document.getElementById('sg-start').value || '08:00';
      const periodMins = Math.max(15, Math.min(120, Number(document.getElementById('sg-len').value) || 40));
      const count = Math.max(1, Math.min(10, Number(document.getElementById('sg-count').value) || 6));
      const breakAfter = Math.max(0, Math.min(9, Number(document.getElementById('sg-break-after').value) || 0));
      const breakMins = Math.max(0, Math.min(60, Number(document.getElementById('sg-break-mins').value) || 0));
      const includeMorning = document.getElementById('sg-morning').checked;
      state.alarms = generateSchoolTimetable({
        startTime, periodMins, count, breakAfter, breakMins,
        morningWake: includeMorning, schoolGo: includeMorning
      });
      saveState();
      showToast(`پورا اسکول شیڈول (${state.alarms.length} گھنٹیاں) تیار ہو گیا!`, '🔔');
      renderMain();
      return;
    } else if (id === 'add-alarm-form') {
      e.preventDefault();
      unlockAudioAndSpeech();
      const title = document.getElementById('alarm-title').value.trim();
      const time = document.getElementById('alarm-time').value;
      if (!title || !time) return;
      if (!Array.isArray(state.alarms)) state.alarms = [];
      state.alarms.push({
        id: uid(),
        title,
        time,
        days: [...newAlarmDays],
        enabled: true,
        category: 'custom'
      });
      saveState();
      showToast(`الارم (${formatTime12h(time)}) محفوظ ہو گیا!`, '🔔');
      renderMain();
      return;
    } else if (id === 'quick-task-form') {
      e.preventDefault();
      const input = document.getElementById('quick-task-input');
      const title = input.value.trim();
      if (!title) return;
      state.tasks.unshift({ id: uid(), title, category: 'ذاتی', priority: 'عام', done: false, time: '', date: todayKey() });
      saveState();
      const scheduled = scheduleVoiceTask(title);
      if (!scheduled) showToast('نیا کام شامل ہو گیا');
      renderMain();
    } else if (id === 'add-task-form') {
      e.preventDefault();
      const title = document.getElementById('task-title').value.trim();
      if (!title) return;
      state.tasks.unshift({
        id: uid(), title,
        category: document.getElementById('task-category').value,
        priority: document.getElementById('task-priority').value,
        time: document.getElementById('task-time').value,
        done: false, date: todayKey()
      });
      saveState();
      const scheduled = scheduleVoiceTask(title);
      if (!scheduled) showToast('کام شامل کر دیا گیا');
      renderMain();
    } else if (id === 'add-tx-form') {
      e.preventDefault();
      const amount = Number(document.getElementById('tx-amount').value);
      if (!amount || amount <= 0) return;
      state.transactions.unshift({
        id: uid(),
        type: document.getElementById('tx-type').value,
        amount,
        category: document.getElementById('tx-category').value,
        date: document.getElementById('tx-date').value || todayKey(),
        note: document.getElementById('tx-note').value.trim()
      });
      saveState(); showToast('اندراج محفوظ ہو گیا'); renderMain();
    } else if (id === 'add-loan-form') {
      e.preventDefault();
      const person = document.getElementById('loan-person').value.trim();
      const amount = Number(document.getElementById('loan-amount').value);
      if (!person || !amount || amount <= 0) return;
      if (!state.loans) state.loans = [];
      state.loans.unshift({
        id: uid(),
        kind: document.getElementById('loan-kind').value,
        person, amount,
        note: document.getElementById('loan-note').value.trim(),
        date: todayKey(), settled: false
      });
      saveState(); showToast('ادھار کھاتے میں محفوظ ہو گیا'); renderMain();
    } else if (id === 'add-habit-form') {
      e.preventDefault();
      const title = document.getElementById('habit-input').value.trim();
      if (!title) return;
      state.habits.push({ id: uid(), title });
      saveState(); showToast('نئی عادت شامل ہو گئی'); renderMain();
    } else if (id === 'save-note-form') {
      e.preventDefault();
      const title = document.getElementById('note-title').value.trim();
      const content = document.getElementById('note-content').value.trim();
      if (!title || !content) return;
      if (editingNoteId) {
        const n = state.notes.find((x) => x.id === editingNoteId);
        if (n) { n.title = title; n.content = content; n.updatedAt = todayKey(); }
        editingNoteId = null; showToast('نوٹ اپڈیٹ ہو گیا');
      } else {
        state.notes.unshift({ id: uid(), title, content, pinned: false, updatedAt: todayKey() });
        showToast('نیا نوٹ محفوظ ہو گیا');
      }
      saveState(); renderMain();
    } else if (id === 'add-shop-form') {
      e.preventDefault();
      const name = document.getElementById('shop-name').value.trim();
      if (!name) return;
      state.shopping.unshift({
        id: uid(), name,
        qty: document.getElementById('shop-qty').value.trim(),
        category: document.getElementById('shop-cat').value,
        bought: false
      });
      saveState(); showToast('فہرست میں شامل ہو گیا'); renderMain();
    } else if (id === 'profile-form') {
      e.preventDefault();
      state.userName = document.getElementById('set-name').value.trim();
      state.monthlyBudget = Math.max(0, Number(document.getElementById('set-budget').value) || 0);
      state.waterGoal = Math.max(1, Math.min(20, Number(document.getElementById('set-water').value) || 8));
      saveState(); showToast('سیٹنگز محفوظ ہو گئیں'); renderMain();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'alarm-volume-range') {
      const val = Number(e.target.value) || 100;
      if (!state.alarmSettings) state.alarmSettings = { enabled: true, sound: 'school-bell', volume: 100, speak: true, repeat: true };
      state.alarmSettings.volume = val;
      saveState();
      const rd = document.getElementById('alarm-volume-readout');
      if (rd) rd.textContent = `${val}%`;
    } else if (e.target.id === 'task-search-input') {
      taskSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderMain();
      const el = document.getElementById('task-search-input');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    } else if (e.target.id === 'note-search-input') {
      noteSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderMain();
      const el = document.getElementById('note-search-input');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'alarm-master-toggle') {
      if (!state.alarmSettings) state.alarmSettings = { enabled: true, sound: 'school-bell', volume: 100, speak: true, repeat: true };
      state.alarmSettings.enabled = !!e.target.checked;
      saveState();
      showToast(state.alarmSettings.enabled ? 'تمام الارم آن ہو گئے' : 'تمام الارم عارضی طور پر بند');
      renderMain();
    } else if (e.target.dataset?.action === 'toggle-alarm-item') {
      const a = (state.alarms || []).find((x) => x.id === e.target.dataset.id);
      if (a) {
        a.enabled = !!e.target.checked;
        saveState();
        showToast(a.enabled ? `الارم (${formatTime12h(a.time)}) آن ہو گیا` : 'الارم بند کر دیا گیا', '•');
        renderMain();
      }
    } else if (e.target.id === 'tasbih-target-select') {
      state.tasbih.target = Number(e.target.value) || 33;
      saveState(); renderMain();
    } else if (e.target.id === 'import-backup-input') {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && typeof parsed === 'object') {
            state = { ...getDefaultState(), ...parsed };
            saveState(); showToast('ڈیٹا کامیابی سے بحال ہو گیا'); navigate('home');
          }
        } catch (_) {
          showToast('فائل درست نہیں ہے', '!');
        }
      };
      reader.readAsText(file);
    }
  });

  // Fixed shell listeners
  document.getElementById('mobile-settings-btn').addEventListener('click', () => navigate('settings'));
  document.getElementById('mobile-theme-btn').addEventListener('click', toggleThemeQuick);
  document.getElementById('sidebar-install-btn').addEventListener('click', triggerInstall);
  document.getElementById('banner-install-btn').addEventListener('click', triggerInstall);
  document.getElementById('banner-dismiss-btn').addEventListener('click', () => {
    document.getElementById('install-banner').classList.add('hidden');
    try { sessionStorage.setItem(INSTALL_DISMISSED_KEY, '1'); } catch (_) {}
  });
  document.getElementById('update-reload-btn').addEventListener('click', () => {
    if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  });
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    refreshInstallUI();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    refreshInstallUI();
    showToast('ہمراہ آپ کی ہوم اسکرین پر انسٹال ہو گئی!');
  });
  window.addEventListener('online', updateNetworkPill);
  window.addEventListener('offline', updateNetworkPill);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getThemePref() === 'auto') applyTheme('auto');
  });

  // Boot route from hash shortcut
  function applyInitialHash() {
    const h = (window.location.hash || '').replace('#', '');
    if (h === 'tasbih') {
      routineSubTab = 'tasbih';
      currentView = 'routine';
    } else if (h === 'alarms') {
      routineSubTab = 'alarms';
      currentView = 'routine';
    } else if (['home', 'tasks', 'expenses', 'routine', 'notes', 'settings'].includes(h)) {
      currentView = h;
    }
  }

  applyTheme(getThemePref());
  applyInitialHash();
  renderShell();
  renderMain();
  restoreScheduledReminders();
  refreshInstallUI();
  registerSW();
})();
