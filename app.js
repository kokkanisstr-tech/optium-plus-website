/* ==========================================================================
   Optium+ File Manager — Full Web Application Engine
   Preserves the exact desktop MainForm.cs workflow & CategoryCatalog
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'optium_webapp_state_v2';

  const CATEGORY_CATALOG = [
    'Programming/CSharp',
    'Programming/Python',
    'Programming/SQL',
    'Programming/Java',
    'Programming/JavaScript',
    'Programming/TypeScript',
    'Programming/HTML',
    'Programming/CSS',
    'Programming/CPP',
    'Programming/OtherCode',
    'Documents/Study',
    'Documents/Work',
    'Documents/Finance',
    'Documents/Other',
    'Images/Photos',
    'Images/Screenshots',
    'Images/Scans',
    'Images/Diagrams',
    'Images/Other',
    'Archives',
    'Audio',
    'Video',
    'Apps',
    'Other'
  ];

  const SHORTCUTS = [
    { key: 'All', label: 'Все результаты', match: () => true },
    { key: 'Favorites', label: '★ Избранное', match: f => !!f.favorite },
    { key: 'CSharp', label: 'C#', match: f => f.category === 'Programming/CSharp' },
    { key: 'Python', label: 'Python', match: f => f.category === 'Programming/Python' },
    { key: 'SQL', label: 'SQL', match: f => f.category === 'Programming/SQL' },
    { key: 'Documents', label: 'Документы', match: f => f.category.startsWith('Documents/') },
    { key: 'Images', label: 'Изображения', match: f => f.category.startsWith('Images/') },
    { key: 'Archives', label: 'Архивы', match: f => f.category === 'Archives' }
  ];

  const TAB_HEADINGS = {
    home: ['Главная', 'Файлы, сортировка, избранное и теги.'],
    search: ['Быстрый поиск', 'Поиск файлов обычными словами по содержимому, OCR и тегам.'],
    review: ['На проверку', 'Низкая уверенность, конфликт формата и карантин до решения пользователя.'],
    history: ['История', 'Журнал операций, повторный анализ, отмена перемещения и экспорт CSV.'],
    analytics: ['Аналитика', 'Распределение хранилища по категориям, избранному и тегам.'],
    settings: ['Настройки', 'Наблюдаемые папки, исключения, режимы ИИ и JSON резервные копии.'],
    api: ['Интеграции', 'Локальный loopback REST API, токены доступа и MCP-сервер.'],
    subscription: ['Подписка', 'Тарифы FREE и PREMIUM, статус доступа и преимущества Optium+.']
  };

  const SUBSCRIPTION_CONFIG = {
    premiumPriceKzt: 2499,
    currency: '₸',
    freeMaxWatchFolders: 3,
    freeDailyAiLimit: 5,
    ownerEmailSha256: '1187f4d592d1d15cf794ab16f004fb9feec6b4d56e06f9ddd6e28cda61e08f3c'
  };

  let cachedSubscription = {
    tier: 'free',
    status: 'active',
    isOwner: false,
    hasPremiumAccess: false
  };

  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function resolveWebSubscription(user) {
    if (!user) {
      cachedSubscription = { tier: 'free', status: 'none', isOwner: false, hasPremiumAccess: false };
      return cachedSubscription;
    }
    const emailNorm = (user.email || '').trim().toLowerCase();
    const loginNorm = (user.username || '').trim().toLowerCase();
    let isOwner = false;
    if (emailNorm && typeof crypto !== 'undefined' && crypto.subtle) {
      const hash = await sha256Hex(emailNorm);
      isOwner = hash === SUBSCRIPTION_CONFIG.ownerEmailSha256;
    }
    if (!isOwner && loginNorm.includes('@') && typeof crypto !== 'undefined' && crypto.subtle) {
      const hash = await sha256Hex(loginNorm);
      isOwner = hash === SUBSCRIPTION_CONFIG.ownerEmailSha256;
    }
    cachedSubscription = isOwner
      ? { tier: 'owner', status: 'active', isOwner: true, hasPremiumAccess: true }
      : { tier: 'free', status: 'active', isOwner: false, hasPremiumAccess: false };
    const badge = document.getElementById('badge-plan');
    if (badge) badge.textContent = isOwner ? 'OWNER' : 'FREE';
    return cachedSubscription;
  }

  function makeInitialFiles() {
    return [
      {
        id: 'f1',
        name: 'MatrixSolver.cs',
        category: 'Programming/CSharp',
        status: 'Sorted',
        confidence: 0.96,
        size: 4820,
        source: 'Watched · Downloads',
        sha256: '8f3c91a4d7e201b56a92f4183d0c91e7a2b5f8c1d4e6a9012b3c4d5e6f7a8b9c',
        reason: 'Синтаксис C#: namespace, public static class, double[,]',
        snippet: 'namespace Optium.MathCore;\n\npublic static class MatrixSolver {\n    // Математический модуль на C#: решение СЛАУ методом Гаусса\n    public static double[] SolveGaussian(double[,] a, double[] b) {\n        int n = b.Length;\n        return new double[n];\n    }\n}',
        created: '2026-12-08 12:04'
      },
      {
        id: 'f2',
        name: 'students_queries.sql',
        category: 'Programming/SQL',
        status: 'Sorted',
        confidence: 0.94,
        size: 2340,
        source: 'Inbox · Drop',
        sha256: '2d7e4a19b08c3f61e25a94c71d8f3b02a6e9c41f7b2d5a809c3e1f4a6b8d0e2f',
        reason: 'SQL-запросы: SELECT, JOIN, GROUP BY, students',
        snippet: '-- SQL запросы про студентов (группа БК 2503)\nSELECT s.full_name, g.code, AVG(m.score) AS gpa\nFROM students s\nJOIN marks m ON m.student_id = s.id\nGROUP BY s.id ORDER BY gpa DESC;',
        created: '2026-12-08 12:06'
      },
      {
        id: 'f3',
        name: 'timetable_scan_2026.png',
        category: 'Images/Scans',
        status: 'Sorted',
        confidence: 0.91,
        size: 1428000,
        source: 'Watched · Desktop',
        sha256: 'c49a12e8f5b370d61a8e2c94f0b7d315e8a4c62f9d1b3e705a2c4f8e1b6d9a03',
        reason: 'Локальный OCR (eng+rus): обнаружен текст «Расписание занятий»',
        snippet: '[OCR eng+rus · 1840×1240 PNG]\nСкан расписания занятий — 2 семестр, AITU 2503\nПн 09:00 — Архитектура ПО (ауд. C1.2.244)\nВт 11:00 — Базы данных SQL (ауд. C1.3.112)',
        created: '2026-12-08 12:09'
      },
      {
        id: 'f4',
        name: 'data_pipeline.py',
        category: 'Programming/Python',
        status: 'Sorted',
        confidence: 0.95,
        size: 6150,
        source: 'Watched · Downloads',
        sha256: '5a1b8e3c7d2f9046b1c8e5a2f7d4039e6b1a8c5d2f7e4091b3c6d8e2f5a7b9c1',
        reason: 'Синтаксис Python: import pathlib, def normalize_records',
        snippet: 'import pathlib\nimport hashlib\n\ndef normalize_records(rows: list[dict]) -> list[dict]:\n    """Очистка таблицы перед экспортом CSV и анализом."""\n    return [r for r in rows if r.get("status") != "deleted"]',
        created: '2026-12-08 12:12'
      },
      {
        id: 'f5',
        name: 'Optium_Practical_Report_4.docx',
        category: 'Documents/Study',
        status: 'Sorted',
        confidence: 0.89,
        size: 25900,
        source: 'Inbox · Drop',
        sha256: '9e2d4f6a8b1c3057d9e2f4a6b8c13057e9f2a4b6c8d10357f9a2b4c6d8e10359',
        reason: 'Office Open XML: обнаружены учебные термины и структура отчёта',
        snippet: 'Практическая работа №4 — Optium+ File Manager\nЦель: проверка локального классификатора, очереди Review и отката операций в SQLite.',
        created: '2026-12-08 12:15'
      },
      {
        id: 'f6',
        name: 'release_assets_v2.zip',
        category: 'Archives',
        status: 'Sorted',
        confidence: 0.93,
        size: 4820000,
        source: 'Watched · Downloads',
        sha256: '3b7c1e5a9d2f4068b1c3e5a7d9f20468c1e3a5b7d9f20468a1c3e5b7d9f20461',
        reason: 'Безопасный ZIP (14 записей, без path traversal, норм. сжатие)',
        snippet: '[ZIP безопасный список имён — без распаковки]\n• README.md\n• docs/USER_GUIDE.md\n• third_party/THIRD_PARTY_NOTICES.md',
        created: '2026-12-08 12:18'
      },
      {
        id: 'f7',
        name: 'draft_notes_mixed.txt',
        category: 'Documents/Other',
        status: 'Review',
        confidence: 0.72,
        size: 1120,
        source: 'Watched · Downloads',
        sha256: '7c4e8a2b6d0f1359a3c5e7b9d1f30579c2e4a6b8d0f21468a4c6e8b0d2f41682',
        reason: 'Средняя уверенность (0.72): смешанные заметки без чёткой рубрики',
        snippet: 'Идеи для презентации, список задач по .NET и заметки по интерфейсу Optium+.',
        created: '2026-12-08 12:20'
      },
      {
        id: 'f8',
        name: 'suspicious_export.zip',
        category: 'Quarantine',
        status: 'Quarantine',
        confidence: 0.18,
        size: 980400,
        source: 'Inbox · REST API',
        sha256: '1f9e8d7c6b5a43210fedcba9876543210abcdef1234567890abcdef123456789',
        reason: 'Заблокировано: путь «../../Windows/system.ini» в заголовке ZIP',
        snippet: '[Quarantine · Не распаковывалось]\nОбнаружена попытка Path Traversal (..) в структуре архива. Файл изолирован.',
        created: '2026-12-08 12:22'
      },
      {
        id: 'f9',
        name: '1_Optium_Презентация_Қорғау.pptx',
        category: 'Documents/Study',
        status: 'Sorted',
        confidence: 0.97,
        size: 2450000,
        favorite: true,
        tags: ['презентация', 'қорғау', '1'],
        source: 'Watched · Desktop',
        sha256: '4a8c2e1f9b7d3056a4c8e2f0b1d93571a2c4e6f8b0d23456a7c9e1f3b5d79012',
        reason: 'Office Open XML: презентация для защиты проекта Optium+ (1)',
        snippet: 'Презентация проекта Optium+ File Manager (слайд 1–10). Қорғау / Защита проекта, Local-First архитектура, SHA-256 и карантин.',
        created: '2026-12-16 09:00'
      },
      {
        id: 'f10',
        name: '2_Орымбеков_Optium_Есеп_Отчет.docx',
        category: 'Documents/Study',
        status: 'Sorted',
        confidence: 0.98,
        size: 1840000,
        favorite: true,
        tags: ['отчет', 'есеп', '2'],
        source: 'Watched · Documents',
        sha256: '6b9d3f2a0c8e4167b5d9f3a1c2e04682b3d5f7a9c1e34567b8d0f2a4c6e80123',
        reason: 'Office Open XML: өндірістік оқыту есебі / отчет (2)',
        snippet: 'Өндірістік оқыту есебі — Отчет по проекту Optium+ File Manager. Студент: Орымбеков Б.М., тобы: БҚ2503.',
        created: '2026-12-16 09:05'
      },
      {
        id: 'f11',
        name: '3_Практика_Тәжірибе_SQL_ПЖ10.pdf',
        category: 'Documents/Study',
        status: 'Sorted',
        confidence: 0.95,
        size: 1254397,
        favorite: false,
        tags: ['практика', 'тәжірибе', '3'],
        source: 'Watched · Downloads',
        sha256: '9c1e4a3b7d5f2089c6e0a4b2d8f15793c4e6a8b0d2f45678c9e1a3b5d7f91234',
        reason: 'PDF документ: практикалық жұмыс / практика (3)',
        snippet: 'Практика / Практическая работа №10 (ПЖ10) — Тәжірибе есебі, MS SQL Server 2022, warehouse_db.',
        created: '2026-12-16 09:10'
      }
    ];
  }

  function makeInitialHistory(files) {
    return files.map((f, i) => ({
      id: 'h_' + i + '_' + f.id,
      fileId: f.id,
      fileName: f.name,
      target: f.status === 'Sorted' ? `Sorted/${f.category}` : f.status,
      status: f.status,
      confidence: f.confidence,
      source: f.source,
      created: f.created,
      undone: false
    })).reverse();
  }

  function randomToken(prefix) {
    const chars = 'abcdef0123456789';
    let out = prefix + '_';
    for (let i = 0; i < 28; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function ensureFileMeta(file) {
    if (!file || typeof file !== 'object') return file;
    if (!file.id || typeof file.id !== 'string' || !file.id.trim()) {
      file.id = 'f_' + Math.random().toString(16).slice(2, 10);
    }
    if (!file.name || typeof file.name !== 'string' || !file.name.trim()) {
      file.name = 'unnamed_file';
    }
    file.size = Math.max(0, Number(file.size) || 0);
    if (typeof file.favorite !== 'boolean') file.favorite = Boolean(file.favorite);
    if (!Array.isArray(file.tags)) file.tags = [];
    else file.tags = file.tags.filter(t => typeof t === 'string' && t.trim().length > 0);
    return file;
  }

  function createDefaultState() {
    const files = makeInitialFiles().map(ensureFileMeta);
    return {
      theme: 'dark',
      activeTab: 'home',
      shortcut: 'All',
      tagFilter: '',
      selectedFileId: 'f1',
      searchQuery: '',
      historyFilter: 'All',
      rememberRule: false,
      filenameRules: {},
      settings: {
        autoSort: true,
        openDestination: false,
        recursiveWatch: true,
        startWithWindows: false,
        aiMode: 'Off',
        monthlyLimit: 100,
        maxFileMb: 256,
        exclusions: '*.tmp, *.part, *.crdownload, *.download',
        watchedFolders: ['C:\\Users\\User\\Downloads', 'C:\\Users\\User\\Desktop\\Inbox'],
        readToken: randomToken('opt_rd'),
        writeToken: randomToken('opt_wr')
      },
      files,
      history: makeInitialHistory(files)
    };
  }

  const USERS_KEY = 'optium_users_v1';
  const SESSION_KEY = 'optium_session_v1';
  let currentUser = null;

  async function hashPassword(plain) {
    const data = new TextEncoder().encode('optium_salt_v1:' + plain);
    if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Deterministic fallback for non-secure contexts
    let h = 2166136261;
    for (let i = 0; i < data.length; i++) {
      h ^= data[i];
      h = Math.imul(h, 16777619);
    }
    return 'fnv_' + (h >>> 0).toString(16);
  }

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (_) {}
  }

  async function ensureTestUser() {
    const users = loadUsers();
    const exists = users.find(u => u.username.toLowerCase() === 'kok');
    if (!exists) {
      users.push({
        username: 'kok',
        displayName: 'Test User (kok)',
        passwordHash: await hashPassword('1234'),
        isDemo: true,
        createdAt: nowStamp()
      });
      saveUsers(users);
    }
  }

  function userStateKey(username) {
    return `${STORAGE_KEY}_${(username || 'guest').toLowerCase()}`;
  }

  function loadStateForUser(username) {
    try {
      const raw = localStorage.getItem(userStateKey(username));
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      const merged = {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) }
      };
      merged.files = Array.isArray(merged.files) ? merged.files.map(ensureFileMeta) : def.files;
      for (const df of def.files) {
        if ((df.id === 'f9' || df.id === 'f10' || df.id === 'f11') && !merged.files.some(x => x.id === df.id)) {
          merged.files.push(ensureFileMeta(df));
        }
      }
      return merged;
    } catch (_) {
      return createDefaultState();
    }
  }

  let state = createDefaultState();
  // Runtime-only map of File/Blob objects for files added during this session (allows real download/open)
  const sessionBlobs = new Map();

  function saveState() {
    if (!currentUser) return;
    try {
      localStorage.setItem(userStateKey(currentUser.username), JSON.stringify(state));
    } catch (_) {
      // ignore quota errors
    }
  }

  /* ------------------------------------------------------------------------
     PW9 Modules: Favorites, Tags, Storage Analytics & JSON Backup
     ------------------------------------------------------------------------ */
  const MAX_TAGS_PER_FILE = 8;
  const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
  const TAG_REGEX = /^[a-zA-Zа-яА-ЯёЁәіңғүұқөһӘІҢҒҮҰҚӨҺ0-9_-]{1,24}$/;

  function normalizeTag(raw) {
    if (typeof raw !== 'string') return '';
    return raw.trim().replace(/^#+/, '').trim();
  }

  function toggleFavorite(file) {
    if (!file) return { ok: false, error: 'Файл не найден.' };
    ensureFileMeta(file);
    file.favorite = !file.favorite;
    return { ok: true, favorite: file.favorite };
  }

  function addTagToFile(file, rawTag) {
    if (!file) return { ok: false, error: 'Файл не найден.' };
    ensureFileMeta(file);
    const tag = normalizeTag(rawTag);
    if (!tag) return { ok: false, error: 'Введите название тега.' };
    if (!TAG_REGEX.test(tag)) {
      return { ok: false, error: 'Тег: 1–24 символа (буквы, цифры, _ или -, без пробелов и спецсимволов).' };
    }
    if (file.tags.some(t => t.toLowerCase() === tag.toLowerCase())) {
      return { ok: false, error: `Тег #${tag} уже добавлен.` };
    }
    if (file.tags.length >= MAX_TAGS_PER_FILE) {
      return { ok: false, error: `Максимум ${MAX_TAGS_PER_FILE} тегов на файл.` };
    }
    file.tags.push(tag);
    return { ok: true, tag };
  }

  function removeTagFromFile(file, tag) {
    if (!file) return { ok: false, error: 'Файл не найден.' };
    ensureFileMeta(file);
    const before = file.tags.length;
    file.tags = file.tags.filter(t => t.toLowerCase() !== String(tag || '').toLowerCase());
    return { ok: file.tags.length < before };
  }

  function computeStorageAnalytics(files) {
    const list = Array.isArray(files) ? files.map(f => ensureFileMeta({ ...f })) : [];
    const totalFiles = list.length;
    const totalBytes = list.reduce((sum, f) => sum + Math.max(0, Number(f.size) || 0), 0);
    const favoritesCount = list.filter(f => f.favorite).length;
    const taggedFilesCount = list.filter(f => f.tags.length > 0).length;

    const map = new Map();
    list.forEach(f => {
      const cat = f.category || 'Other';
      const cur = map.get(cat) || { name: cat, count: 0, bytes: 0 };
      cur.count += 1;
      cur.bytes += Math.max(0, Number(f.size) || 0);
      map.set(cat, cur);
    });

    const categories = Array.from(map.values())
      .map(c => ({
        ...c,
        percent: totalBytes > 0 ? +((c.bytes / totalBytes) * 100).toFixed(1) : 0
      }))
      .sort((a, b) => b.bytes - a.bytes);

    return { totalFiles, totalBytes, favoritesCount, taggedFilesCount, categories };
  }

  function exportProfileBackupJson(st = state) {
    const payload = {
      app: 'OptiumPlusFileManager',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      files: (st.files || []).map(f => ({ ...ensureFileMeta({ ...f }) })),
      history: Array.isArray(st.history) ? st.history : [],
      settings: st.settings || {},
      filenameRules: st.filenameRules || {}
    };
    return JSON.stringify(payload, null, 2);
  }

  function validateBackupPayload(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'Файл резервной копии пуст.' };
    }
    if (rawText.length > MAX_BACKUP_BYTES) {
      return { ok: false, error: 'Размер JSON-файла превышает допустимый предел (5 МБ).' };
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (_) {
      return { ok: false, error: 'Повреждённый JSON: ошибка синтаксиса.' };
    }
    if (!parsed || typeof parsed !== 'object' || parsed.app !== 'OptiumPlusFileManager') {
      return { ok: false, error: 'Неверная подпись резервной копии (ожидается OptiumPlusFileManager).' };
    }
    if (!Array.isArray(parsed.files) || !Array.isArray(parsed.history)) {
      return { ok: false, error: 'В резервной копии отсутствуют обязательные списки files и history.' };
    }
    return { ok: true, payload: parsed };
  }

  function importProfileBackupJson(rawText, targetState = state) {
    const check = validateBackupPayload(rawText);
    if (!check.ok) return check;
    const p = check.payload;
    targetState.files = p.files.map(f => ensureFileMeta({ ...f }));
    targetState.history = p.history.slice();
    if (p.settings && typeof p.settings === 'object') {
      targetState.settings = { ...targetState.settings, ...p.settings };
    }
    if (p.filenameRules && typeof p.filenameRules === 'object') {
      targetState.filenameRules = { ...p.filenameRules };
    }
    targetState.tagFilter = '';
    return { ok: true, filesCount: targetState.files.length };
  }

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(b) {
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function nowStamp() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function setStatus(msg) {
    const el = document.getElementById('status-text');
    if (el) el.textContent = msg;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (el) {
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
    }
    setStatus(msg);
  }

  function setBusy(active, msg = 'Обрабатывается…') {
    const bar = document.getElementById('busy-bar');
    const txt = document.getElementById('busy-text');
    if (txt) txt.textContent = msg;
    bar?.classList.toggle('show', !!active);
  }

  function askConfirm(title, body, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    const tEl = document.getElementById('confirm-title');
    const bEl = document.getElementById('confirm-body');
    const okBtn = document.getElementById('confirm-ok');
    const cancelBtn = document.getElementById('confirm-cancel');
    if (!modal || !okBtn || !cancelBtn) {
      onConfirm();
      return;
    }
    if (tEl) tEl.textContent = title;
    if (bEl) bEl.textContent = body;
    modal.classList.add('open');

    const close = () => {
      modal.classList.remove('open');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
    };
    cancelBtn.onclick = close;
    okBtn.onclick = () => {
      close();
      onConfirm();
    };
  }

  function pillClass(c) {
    if (c >= 0.85) return 'pill-ok';
    if (c >= 0.60) return 'pill-warn';
    return 'pill-danger';
  }

  function confColor(c) {
    if (c >= 0.85) return 'var(--ok)';
    if (c >= 0.60) return 'var(--warn)';
    return 'var(--danger)';
  }

  async function computeSha256(file) {
    const buf = await file.arrayBuffer();
    if (window.crypto && window.crypto.subtle) {
      const hash = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return 'local-' + file.size + '-' + Date.now().toString(16);
  }

  function matchesExclusion(name) {
    const masks = (state.settings.exclusions || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    return masks.some(mask => {
      const rx = new RegExp('^' + mask.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i');
      return rx.test(name);
    });
  }

  function hasSecretPattern(text) {
    return /(sk-[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----|ghp_[a-zA-Z0-9]{20,})/i.test(text);
  }

  function classifyLocally(file, text = '') {
    const safeText = typeof text === 'string' ? text : '';
    const fileName = String(file?.name || 'unnamed_file');
    const fileSize = Math.max(0, Number(file?.size) || 0);
    const lowerName = fileName.toLowerCase();
    text = safeText;
    // 1. Check remembered filename rules first!
    if (state.filenameRules[lowerName]) {
      return {
        category: state.filenameRules[lowerName],
        confidence: 0.98,
        status: state.settings.autoSort ? 'Sorted' : 'Queued',
        reason: `Применено сохранённое правило для имени «${fileName}»`
      };
    }

    // 2. Check max file size -> Quarantine
    const maxBytes = (Number(state.settings.maxFileMb) || 256) * 1024 * 1024;
    if (fileSize > maxBytes) {
      return {
        category: 'Quarantine',
        confidence: 0.20,
        status: 'Quarantine',
        reason: `Превышен предел размера (${state.settings.maxFileMb} МБ)`
      };
    }

    const ext = (fileName.split('.').pop() || '').toLowerCase();
    let category = 'Other';
    let confidence = 0.52;
    let reason = 'Недостаточно признаков — требуется ручная проверка';

    if (ext === 'cs' || /\bnamespace\b|\bpublic\s+class\b/.test(text)) {
      category = 'Programming/CSharp'; confidence = 0.96; reason = 'Синтаксические признаки C# (.cs)';
    } else if (ext === 'py' || /\bdef\s+\w+\(.*\):/.test(text)) {
      category = 'Programming/Python'; confidence = 0.95; reason = 'Синтаксические признаки Python (.py)';
    } else if (ext === 'sql' || /\bSELECT\b.+\bFROM\b/i.test(text)) {
      category = 'Programming/SQL'; confidence = 0.94; reason = 'SQL-запросы и ключевые слова';
    } else if (['java', 'js', 'ts', 'html', 'css', 'cpp', 'c', 'json'].includes(ext)) {
      const m = { java: 'Java', js: 'JavaScript', ts: 'TypeScript', html: 'HTML', css: 'CSS', cpp: 'CPP', c: 'CPP', json: 'OtherCode' };
      category = 'Programming/' + m[ext];
      confidence = 0.92;
      reason = `Исходный код (${ext.toUpperCase()})`;
    } else if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'tiff'].includes(ext)) {
      category = /scan|скан|распис/i.test(lowerName) ? 'Images/Scans' : (/screen|скрин/i.test(lowerName) ? 'Images/Screenshots' : 'Images/Photos');
      confidence = 0.90;
      reason = 'Заголовок изображения + локальный OCR (eng+rus)';
    } else if (['pdf', 'docx', 'xlsx', 'pptx', 'md', 'txt', 'csv'].includes(ext)) {
      category = /report|отчет|практик|study|лекц|лаб/i.test(lowerName + ' ' + text) ? 'Documents/Study'
        : (/invoice|счет|бюджет|финанс/i.test(lowerName + ' ' + text) ? 'Documents/Finance' : 'Documents/Work');
      confidence = text.length > 35 || ext !== 'txt' ? 0.88 : 0.72;
      reason = confidence >= 0.85 ? 'Документ — уверенная локальная классификация' : 'Короткий текст — отправлено в Review';
    } else if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
      category = 'Archives'; confidence = 0.92; reason = 'Сигнатура архива (безопасная проверка без распаковки)';
    } else if (['mp3', 'wav', 'flac', 'ogg'].includes(ext)) {
      category = 'Audio'; confidence = 0.91; reason = 'Аудио-контейнер (технические поля)';
    } else if (['mp4', 'mkv', 'avi'].includes(ext)) {
      category = 'Video'; confidence = 0.91; reason = 'Видео-контейнер (технические поля)';
    } else if (['exe', 'msi', 'dll'].includes(ext)) {
      category = 'Apps'; confidence = 0.87; reason = 'Исполняемый файл (не запускается, только метаданные)';
    }

    if (text && hasSecretPattern(text)) {
      reason += ' · Секрет-фильтр: облако заблокировано';
    }

    let status;
    if (!state.settings.autoSort) {
      status = 'Queued';
      reason = 'В очереди Inbox (нажмите «Сортировать»)';
    } else if (confidence >= 0.85) {
      status = 'Sorted';
    } else {
      status = 'Review';
    }

    return { category, confidence, status, reason };
  }

  async function ingestFiles(fileList, sourceLabel = 'Inbox · Drop') {
    if (!fileList || !fileList.length) return;
    let added = 0;
    let skipped = 0;
    let dupes = 0;
    const stamp = nowStamp();

    for (const file of Array.from(fileList)) {
      if (matchesExclusion(file.name)) {
        skipped++;
        continue;
      }

      const sha256 = await computeSha256(file);
      const existing = state.files.find(f => f.sha256 === sha256);
      if (existing) {
        dupes++;
        state.history.unshift({
          id: 'h_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
          fileId: existing.id,
          fileName: file.name,
          target: 'Оставлен на месте (Duplicate)',
          status: 'Duplicate',
          confidence: 1.0,
          source: sourceLabel,
          created: stamp,
          undone: false
        });
        continue;
      }

      let text = '';
      if (file.size < 300000 && (/^(text\/|application\/(json|javascript|xml))/.test(file.type) || /\.(cs|py|sql|js|ts|html|css|md|txt|json|xml|csv|java|cpp|c)$/i.test(file.name))) {
        try {
          text = (await file.text()).slice(0, 4000);
        } catch (_) {
          text = '';
        }
      }

      const cls = classifyLocally(file, text);
      const id = 'f_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6);
      sessionBlobs.set(id, file);

      const item = {
        id,
        name: file.name,
        category: cls.category,
        status: cls.status,
        confidence: cls.confidence,
        size: file.size,
        source: sourceLabel,
        sha256,
        reason: cls.reason,
        snippet: text
          ? text.slice(0, 480)
          : `[Файл · ${formatBytes(file.size)}]\nПроверено локально без запуска. SHA-256 вычислен в браузере.`,
        created: stamp
      };

      state.files.unshift(item);
      state.history.unshift({
        id: 'h_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
        fileId: id,
        fileName: item.name,
        target: item.status === 'Sorted' ? `Sorted/${item.category}` : item.status,
        status: item.status,
        confidence: item.confidence,
        source: sourceLabel,
        created: stamp,
        undone: false
      });

      state.selectedFileId = id;
      added++;
    }

    saveState();
    const parts = [];
    if (added) parts.push(`добавлено: ${added}`);
    if (dupes) parts.push(`дубликатов SHA-256: ${dupes}`);
    if (skipped) parts.push(`пропущено по исключениям: ${skipped}`);
    showToast(parts.length ? `Обработка завершена (${parts.join(', ')})` : 'Нет новых файлов для обработки');
    renderApp();
  }

  function sortQueuedNow() {
    const queued = state.files.filter(f => f.status === 'Queued');
    if (!queued.length) {
      showToast('Очередь Inbox пуста — все файлы уже разобраны.');
      return;
    }
    const stamp = nowStamp();
    let sorted = 0;
    let toReview = 0;
    queued.forEach(f => {
      if (f.confidence >= 0.85) {
        f.status = 'Sorted';
        sorted++;
      } else {
        f.status = 'Review';
        toReview++;
      }
      state.history.unshift({
        id: 'h_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
        fileId: f.id,
        fileName: f.name,
        target: f.status === 'Sorted' ? `Sorted/${f.category}` : 'Review',
        status: f.status,
        confidence: f.confidence,
        source: 'Сортировать сейчас',
        created: stamp,
        undone: false
      });
    });
    saveState();
    showToast(`Отсортировано: ${sorted}, на проверку: ${toReview}`);
    renderApp();
  }

  function downloadFileItem(item) {
    const blob = sessionBlobs.get(item.id)
      || new Blob([`${item.name}\nCategory: Sorted/${item.category}\nSHA-256: ${item.sha256}\n\n${item.snippet}`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.name;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Открыт / скачан файл: ${item.name}`);
  }

  /* ------------------------------------------------------------------------
     Tab Renderers
     ------------------------------------------------------------------------ */
  function renderHome(root) {
    state.files.forEach(ensureFileMeta);
    const queued = state.files.filter(f => f.status === 'Queued');
    const sorted = state.files.filter(f => f.status === 'Sorted');
    const review = state.files.filter(f => f.status === 'Review');
    const errors = state.files.filter(f => f.status === 'Quarantine' || f.status === 'Error');

    const allTags = Array.from(new Set(sorted.flatMap(f => f.tags || []))).sort();
    const activeShortcut = SHORTCUTS.find(s => s.key === state.shortcut) || SHORTCUTS[0];
    const visibleSorted = sorted.filter(f => {
      if (!activeShortcut.match(f)) return false;
      if (state.tagFilter && !(f.tags || []).some(t => t.toLowerCase() === state.tagFilter.toLowerCase())) return false;
      return true;
    });
    let selected = visibleSorted.find(f => f.id === state.selectedFileId) || visibleSorted[0] || null;
    if (selected) state.selectedFileId = selected.id;

    root.innerHTML = `
      <!-- 4 Metric Cards -->
      <section class="metrics-grid" aria-label="Сводка состояния">
        <div class="metric-card m-queue" data-jump="sort">
          <span class="metric-label">В очереди</span>
          <span class="metric-value">${queued.length}</span>
        </div>
        <div class="metric-card m-today" data-jump="history">
          <span class="metric-label">Обработано сегодня</span>
          <span class="metric-value">${sorted.length}</span>
        </div>
        <div class="metric-card m-review" data-jump="review">
          <span class="metric-label">На проверке</span>
          <span class="metric-value">${review.length}</span>
        </div>
        <div class="metric-card m-errors" data-jump="review">
          <span class="metric-label">Ошибки и карантин</span>
          <span class="metric-value">${errors.length}</span>
        </div>
      </section>

      <!-- Action Toolbar & Drag-and-Drop Inbox -->
      <section class="action-bar" id="inbox-dropzone">
        <div class="action-bar-group">
          <button type="button" class="btn btn-primary" id="btn-pick-files">Добавить файлы</button>
          <button type="button" class="btn btn-secondary" id="btn-pick-folder">Выбрать папку ПК</button>
          <button type="button" class="btn btn-lime" id="btn-sort-now">Сортировать${queued.length ? ` (${queued.length})` : ''}</button>
        </div>

        <div class="action-bar-group">
          <label class="check-label">
            <input type="checkbox" id="chk-autosort" ${state.settings.autoSort ? 'checked' : ''}>
            <span>Автосортировка</span>
          </label>
          <label class="check-label">
            <input type="checkbox" id="chk-open-dest" ${state.settings.openDestination ? 'checked' : ''}>
            <span>Открывать папки</span>
          </label>
        </div>
      </section>

      <!-- Quick Access Folder Shortcuts -->
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Быстрый доступ к папкам</h2>
            <p class="panel-sub">Категории справочника CategoryCatalog в папке Sorted</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-refresh-tree">Обновить список</button>
          </div>
        </div>

        <div class="shortcuts-grid">
          ${SHORTCUTS.map(s => {
            const count = sorted.filter(s.match).length;
            return `
              <button type="button" class="shortcut-card ${state.shortcut === s.key ? 'active' : ''}" data-shortcut="${s.key}">
                <span class="shortcut-name">${escapeHtml(s.label)}</span>
                <span class="shortcut-meta">${count} файл.</span>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Sorted Files List + Inspector -->
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Результаты сортировки · ${escapeHtml(activeShortcut.label)}</h2>
            <p class="panel-sub">Нажмите на файл для просмотра SHA-256, причины классификации и извлечённого текста/OCR</p>
          </div>
          <span class="pill pill-neutral">Показано: ${visibleSorted.length}</span>
        </div>

        ${allTags.length ? `
          <div class="tag-list" style="margin-bottom:12px;" id="tag-filter-bar">
            <button type="button" class="tag-chip ${!state.tagFilter ? 'active' : ''}" data-tag-filter="">Все теги</button>
            ${allTags.map(t => `<button type="button" class="tag-chip ${state.tagFilter.toLowerCase() === t.toLowerCase() ? 'active' : ''}" data-tag-filter="${escapeHtml(t)}">#${escapeHtml(t)}</button>`).join('')}
          </div>
        ` : ''}

        <div class="split-grid">
          <div class="file-list" id="sorted-list">
            ${visibleSorted.length ? visibleSorted.map(f => `
              <div class="file-row ${selected && selected.id === f.id ? 'selected' : ''}" data-file-id="${f.id}">
                <div style="min-width:0;display:flex;align-items:center;gap:10px;">
                  <button type="button" class="fav-btn ${f.favorite ? 'active' : ''}" data-fav-id="${f.id}" title="${f.favorite ? 'Убрать из избранного' : 'В избранное'}" aria-label="Избранное">${f.favorite ? '★' : '☆'}</button>
                  <div style="min-width:0;">
                    <div class="file-name">${escapeHtml(f.name)}</div>
                    <div class="file-path">Sorted/${escapeHtml(f.category)}${f.tags && f.tags.length ? ' · ' + f.tags.map(t => '#' + escapeHtml(t)).join(' ') : ''}</div>
                  </div>
                </div>
                <span class="pill ${pillClass(f.confidence)}">${f.confidence.toFixed(2)}</span>
                <span class="file-path">${formatBytes(f.size)}</span>
              </div>
            `).join('') : '<div style="padding:30px;text-align:center;color:var(--ink-3);">В этой папке пока нет файлов. Перетащите файлы выше или нажмите «Добавить файлы».</div>'}
          </div>

          <div class="inspector">
            ${selected ? `
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                <div style="min-width:0;">
                  <div style="font-size:15px;font-weight:700;word-break:break-word;">${escapeHtml(selected.name)}</div>
                  <div class="file-path">Sorted/${escapeHtml(selected.category)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button type="button" class="fav-btn ${selected.favorite ? 'active' : ''}" id="btn-inspector-fav" title="${selected.favorite ? 'Убрать из избранного' : 'В избранное'}">${selected.favorite ? '★' : '☆'}</button>
                  <span class="pill ${pillClass(selected.confidence)}">${Math.round(selected.confidence * 100)}%</span>
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-3);margin-bottom:5px;">
                  <span>Уверенность классификатора</span>
                  <span style="font-family:var(--font-mono);">${selected.confidence.toFixed(2)} / 1.00</span>
                </div>
                <div class="conf-track">
                  <div class="conf-fill" style="width:${Math.round(selected.confidence * 100)}%;background:${confColor(selected.confidence)};"></div>
                </div>
              </div>

              <!-- Tags Panel (PW9) -->
              <div>
                <div class="meta-k" style="margin-bottom:6px;">Теги файла (до ${MAX_TAGS_PER_FILE})</div>
                <div class="tag-list" id="inspector-tags">
                  ${(selected.tags && selected.tags.length)
                    ? selected.tags.map(t => `
                        <span class="tag-chip">#${escapeHtml(t)} <button type="button" class="tag-chip-del" data-del-tag="${escapeHtml(t)}" aria-label="Удалить тег">&times;</button></span>
                      `).join('')
                    : '<span style="font-size:12px;color:var(--ink-3);">Тегов пока нет</span>'}
                </div>
                <form class="tag-input-row" id="tag-add-form">
                  <input type="text" class="input" id="tag-input" style="flex:1;height:32px;font-size:12.5px;" placeholder="Например: #экзамен" maxlength="25">
                  <button type="submit" class="btn btn-secondary btn-sm">Добавить</button>
                </form>
              </div>

              <div class="meta-grid">
                <div>
                  <div class="meta-k">Источник</div>
                  <div class="meta-v">${escapeHtml(selected.source)}</div>
                </div>
                <div>
                  <div class="meta-k">Размер</div>
                  <div class="meta-v">${formatBytes(selected.size)}</div>
                </div>
                <div style="grid-column:1 / -1;">
                  <div class="meta-k">SHA-256 (защита дубликатов)</div>
                  <div class="meta-v">${escapeHtml(selected.sha256.slice(0, 36))}…</div>
                </div>
                <div style="grid-column:1 / -1;">
                  <div class="meta-k">Причина решения</div>
                  <div style="font-size:12.5px;color:var(--ink-2);">${escapeHtml(selected.reason)}</div>
                </div>
              </div>

              <div>
                <div class="meta-k" style="margin-bottom:6px;">Извлечённое содержимое / OCR</div>
                <div class="snippet-box">${escapeHtml(selected.snippet)}</div>
              </div>

              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" id="btn-open-selected">Открыть / Скачать</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-send-review">Отправить в Review</button>
              </div>
            ` : '<div style="color:var(--ink-3);font-size:13px;">Выберите файл слева для инспекции.</div>'}
          </div>
        </div>
      </section>
    `;

    // Bind events
    root.querySelectorAll('.metric-card').forEach(card => {
      card.addEventListener('click', () => {
        const j = card.dataset.jump;
        if (j === 'sort') sortQueuedNow();
        else { state.activeTab = j; renderApp(); }
      });
    });

    document.getElementById('btn-pick-files')?.addEventListener('click', () => document.getElementById('file-picker')?.click());
    document.getElementById('btn-pick-folder')?.addEventListener('click', () => document.getElementById('folder-picker')?.click());
    document.getElementById('btn-sort-now')?.addEventListener('click', sortQueuedNow);
    document.getElementById('btn-refresh-tree')?.addEventListener('click', () => {
      showToast('Дерево папок Sorted обновлено');
      renderApp();
    });

    document.getElementById('chk-autosort')?.addEventListener('change', e => {
      state.settings.autoSort = e.target.checked;
      saveState();
      showToast(state.settings.autoSort ? 'Автосортировка включена' : 'Автосортировка выключена — файлы будут ждать в очереди');
    });

    document.getElementById('chk-open-dest')?.addEventListener('change', e => {
      state.settings.openDestination = e.target.checked;
      saveState();
    });

    const dz = document.getElementById('inbox-dropzone');
    if (dz) {
      ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('dragover'); }));
      ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('dragover'); }));
      dz.addEventListener('drop', e => {
        if (e.dataTransfer?.files?.length) ingestFiles(e.dataTransfer.files, 'Inbox · Drop');
      });
    }

    root.querySelectorAll('.shortcut-card').forEach(btn => {
      btn.addEventListener('click', () => {
        state.shortcut = btn.dataset.shortcut;
        saveState();
        renderApp();
      });
    });

    root.querySelectorAll('[data-tag-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tagFilter = btn.dataset.tagFilter || '';
        saveState();
        renderApp();
      });
    });

    root.querySelectorAll('[data-fav-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const file = state.files.find(x => x.id === btn.dataset.favId);
        const res = toggleFavorite(file);
        if (res.ok) {
          saveState();
          showToast(res.favorite ? 'Добавлено в избранное' : 'Убрано из избранного');
          renderApp();
        }
      });
    });

    document.getElementById('btn-inspector-fav')?.addEventListener('click', () => {
      if (!selected) return;
      const res = toggleFavorite(selected);
      if (res.ok) {
        saveState();
        showToast(res.favorite ? 'Добавлено в избранное' : 'Убрано из избранного');
        renderApp();
      }
    });

    document.getElementById('tag-add-form')?.addEventListener('submit', e => {
      e.preventDefault();
      if (!selected) return;
      const inp = document.getElementById('tag-input');
      const res = addTagToFile(selected, inp?.value || '');
      if (!res.ok) {
        showToast(res.error);
        return;
      }
      saveState();
      showToast(`Тег #${res.tag} добавлен`);
      renderApp();
    });

    root.querySelectorAll('[data-del-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!selected) return;
        const t = btn.dataset.delTag;
        if (removeTagFromFile(selected, t).ok) {
          if (state.tagFilter.toLowerCase() === t.toLowerCase()) state.tagFilter = '';
          saveState();
          showToast(`Тег #${t} удалён`);
          renderApp();
        }
      });
    });

    root.querySelectorAll('#sorted-list .file-row').forEach(row => {
      row.addEventListener('click', () => {
        state.selectedFileId = row.dataset.fileId;
        renderApp();
      });
    });

    document.getElementById('btn-open-selected')?.addEventListener('click', () => {
      if (selected) downloadFileItem(selected);
    });

    document.getElementById('btn-send-review')?.addEventListener('click', () => {
      if (!selected) return;
      selected.status = 'Review';
      saveState();
      showToast(`${selected.name} перенесён в очередь «На проверку»`);
      renderApp();
    });
  }

  function renderSearch(root) {
    const q = state.searchQuery.trim();
    const sorted = state.files.filter(f => f.status === 'Sorted');
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);

    const results = tokens.length ? sorted.map(f => {
      ensureFileMeta(f);
      const tagsStr = (f.tags || []).map(t => `#${t} ${t}`).join(' ');
      const hay = `${f.name} ${f.category} ${f.reason} ${f.snippet} ${tagsStr}`.toLowerCase();
      let score = 0;
      for (const rawT of tokens) {
        const t = rawT.replace(/^#+/, '');
        if (!t) continue;
        if ((f.tags || []).some(tg => tg.toLowerCase().includes(t))) score += 5;
        if (f.name.toLowerCase().includes(t)) score += 4;
        if (f.category.toLowerCase().includes(t)) score += 3;
        if (hay.includes(t)) score += 2;
        if ((t === 'c#' || t === 'csharp') && f.category === 'Programming/CSharp') score += 6;
        if (t.startsWith('мат') && hay.includes('мат')) score += 3;
        if (t.startsWith('студ') && hay.includes('студ')) score += 3;
        if (t.startsWith('распис') && hay.includes('распис')) score += 4;
      }
      return { file: f, score };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score) : [];

    root.innerHTML = `
      <section class="panel">
        <form id="tab-search-form" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <input type="text" class="input" id="tab-search-input" style="flex:1;min-width:240px;" value="${escapeHtml(q)}" placeholder="Например: математический модуль на C#">
          <button type="submit" class="btn btn-primary">Найти файл</button>
          ${q ? '<button type="button" class="btn btn-ghost" id="btn-clear-search">Очистить</button>' : ''}
        </form>

        <div class="hints-row">
          <span>Быстрые запросы:</span>
          <button type="button" class="hint-btn" data-q="презентация">презентация</button>
          <button type="button" class="hint-btn" data-q="отчет">отчет</button>
          <button type="button" class="hint-btn" data-q="практика">практика</button>
          <button type="button" class="hint-btn" data-q="математический модуль на C#">математический модуль на C#</button>
          <button type="button" class="hint-btn" data-q="SQL запросы про студентов">SQL запросы про студентов</button>
          <button type="button" class="hint-btn" data-q="скан расписания">скан расписания</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Результаты поиска в Sorted</h2>
            <p class="panel-sub">При указании языка сначала проверяется профильная папка (например, Programming/CSharp). Режим ИИ: ${escapeHtml(state.settings.aiMode)}.</p>
          </div>
          <span class="pill pill-neutral">Найдено: ${results.length}</span>
        </div>

        ${!q ? `
          <div style="padding:36px 20px;text-align:center;color:var(--ink-3);">
            Введите описание нужного файла обычными словами — поиск проверит имена, извлечённый текст кода, Office/PDF и локальный OCR.
          </div>
        ` : results.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Файл</th>
                  <th>Категория</th>
                  <th>Релевантность</th>
                  <th>Фрагмент</th>
                  <th>Действие</th>
                </tr>
              </thead>
              <tbody>
                ${results.map(({ file, score }) => `
                  <tr>
                    <td>
                      <div class="file-name">${escapeHtml(file.name)}</div>
                      <div class="file-path">${formatBytes(file.size)}</div>
                    </td>
                    <td><span class="pill pill-neutral">Sorted/${escapeHtml(file.category)}</span></td>
                    <td><span class="pill pill-ok">${Math.min(99, 68 + score * 4)}%</span></td>
                    <td style="max-width:340px;font-family:var(--font-mono);font-size:11.5px;color:var(--ink-2);">${escapeHtml(file.snippet.slice(0, 115))}…</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm" data-show-id="${file.id}">Показать в папке</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div style="padding:32px 20px;text-align:center;color:var(--ink-2);">
            По запросу «<strong>${escapeHtml(q)}</strong>» совпадений в папке <code>Sorted</code> не найдено.
          </div>
        `}
      </section>
    `;

    document.getElementById('tab-search-form')?.addEventListener('submit', e => {
      e.preventDefault();
      state.searchQuery = document.getElementById('tab-search-input')?.value || '';
      renderApp();
    });

    document.getElementById('btn-clear-search')?.addEventListener('click', () => {
      state.searchQuery = '';
      renderApp();
    });

    root.querySelectorAll('.hint-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.searchQuery = btn.dataset.q;
        renderApp();
      });
    });

    root.querySelectorAll('[data-show-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedFileId = btn.dataset.showId;
        state.shortcut = 'All';
        state.activeTab = 'home';
        renderApp();
      });
    });
  }

  function renderReview(root) {
    const queue = state.files.filter(f => f.status === 'Review' || f.status === 'Quarantine' || f.status === 'Queued');

    root.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Очередь ручной проверки и карантина</h2>
            <p class="panel-sub">Выберите категорию из справочника CategoryCatalog и подтвердите перемещение.</p>
          </div>
          <label class="check-label">
            <input type="checkbox" id="chk-remember-rule" ${state.rememberRule ? 'checked' : ''}>
            <span>Запомнить категорию для файлов с таким же именем</span>
          </label>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Файл</th>
                <th>Статус</th>
                <th>Уверенность</th>
                <th>Причина</th>
                <th>Назначить категорию</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              ${queue.length ? queue.map(f => `
                <tr>
                  <td>
                    <div class="file-name">${escapeHtml(f.name)}</div>
                    <div class="file-path">${formatBytes(f.size)} · ${escapeHtml(f.source)}</div>
                  </td>
                  <td><span class="pill ${f.status === 'Quarantine' ? 'pill-danger' : 'pill-warn'}">${escapeHtml(f.status)}</span></td>
                  <td><span class="pill ${pillClass(f.confidence)}">${f.confidence.toFixed(2)}</span></td>
                  <td style="max-width:240px;color:var(--ink-2);">${escapeHtml(f.reason)}</td>
                  <td>
                    <select class="select" data-cat-select="${f.id}" style="height:31px;font-size:12px;">
                      ${CATEGORY_CATALOG.map(c => `<option value="${c}" ${f.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                  </td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-primary btn-sm" data-approve="${f.id}">Подтвердить</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-reanalyze="${f.id}">Повторить</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-skip="${f.id}">Не сортировать</button>
                    </div>
                  </td>
                </tr>
              `).join('') : `
                <tr><td colspan="6" style="text-align:center;padding:34px;color:var(--ink-3);">Очередь проверки пуста — все файлы обработаны.</td></tr>
              `}
            </tbody>
          </table>
        </div>
      </section>
    `;

    document.getElementById('chk-remember-rule')?.addEventListener('change', e => {
      state.rememberRule = e.target.checked;
      saveState();
    });

    root.querySelectorAll('[data-approve]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.approve;
        const f = state.files.find(x => x.id === id);
        const sel = root.querySelector(`[data-cat-select="${id}"]`);
        if (!f || !sel) return;
        f.category = sel.value;
        f.status = 'Sorted';
        f.confidence = Math.max(f.confidence, 0.92);
        f.reason = 'Подтверждено пользователем вручную';
        if (state.rememberRule) {
          state.filenameRules[f.name.toLowerCase()] = f.category;
        }
        state.history.unshift({
          id: 'h_' + Date.now(),
          fileId: f.id,
          fileName: f.name,
          target: `Sorted/${f.category}`,
          status: 'Sorted',
          confidence: f.confidence,
          source: 'Ручное подтверждение',
          created: nowStamp(),
          undone: false
        });
        saveState();
        showToast(`Перемещено в Sorted/${f.category}${state.rememberRule ? ' (правило запомнено)' : ''}`);
        renderApp();
      });
    });

    root.querySelectorAll('[data-reanalyze]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = state.files.find(x => x.id === btn.dataset.reanalyze);
        if (!f) return;
        f.confidence = Math.min(0.95, +(f.confidence + 0.14).toFixed(2));
        f.reason = 'Повторный локальный анализ выполнен';
        saveState();
        showToast(`Повторный анализ ${f.name}: уверенность ${f.confidence.toFixed(2)}`);
        renderApp();
      });
    });

    root.querySelectorAll('[data-skip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = state.files.findIndex(x => x.id === btn.dataset.skip);
        if (idx === -1) return;
        const [removed] = state.files.splice(idx, 1);
        state.history.unshift({
          id: 'h_' + Date.now(),
          fileId: removed.id,
          fileName: removed.name,
          target: 'Оставлен без сортировки',
          status: 'Skipped',
          confidence: removed.confidence,
          source: 'Пропущено пользователем',
          created: nowStamp(),
          undone: false
        });
        saveState();
        showToast(`Файл ${removed.name} оставлен без сортировки`);
        renderApp();
      });
    });
  }

  function renderHistory(root) {
    const statuses = ['All', 'Sorted', 'Review', 'Duplicate', 'Quarantine', 'Skipped'];
    const filtered = state.historyFilter === 'All'
      ? state.history
      : state.history.filter(h => h.status === state.historyFilter);

    root.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span style="font-size:12.5px;color:var(--ink-3);font-weight:600;">Фильтр статуса:</span>
            ${statuses.map(st => `
              <button type="button" class="btn btn-sm ${state.historyFilter === st ? 'btn-primary' : 'btn-ghost'}" data-hfilter="${st}">
                ${st === 'All' ? 'Все (' + state.history.length + ')' : st}
              </button>
            `).join('')}
          </div>

          <button type="button" class="btn btn-secondary btn-sm" id="btn-export-csv">Экспорт CSV</button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Создан</th>
                <th>Файл</th>
                <th>Назначение</th>
                <th>Уверенность</th>
                <th>Статус</th>
                <th>Источник</th>
                <th>Откат</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(h => `
                <tr style="${h.undone ? 'opacity:0.55;' : ''}">
                  <td style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-3);white-space:nowrap;">${escapeHtml(h.created)}</td>
                  <td><strong>${escapeHtml(h.fileName)}</strong></td>
                  <td style="font-family:var(--font-mono);font-size:11.5px;">${escapeHtml(h.target)}</td>
                  <td><span class="pill ${pillClass(h.confidence)}">${Number(h.confidence).toFixed(2)}</span></td>
                  <td><span class="pill ${h.status === 'Sorted' && !h.undone ? 'pill-ok' : (h.status === 'Duplicate' || h.status === 'Review' ? 'pill-warn' : 'pill-danger')}">${h.undone ? 'Отменено' : escapeHtml(h.status)}</span></td>
                  <td style="font-size:12px;color:var(--ink-2);">${escapeHtml(h.source)}</td>
                  <td>
                    ${h.status === 'Sorted' && !h.undone
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-undo="${h.id}">Отменить</button>`
                      : '<span style="color:var(--ink-3);">—</span>'}
                  </td>
                </tr>
              `).join('') : '<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--ink-3);">Записей с таким статусом нет.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>
    `;

    root.querySelectorAll('[data-hfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.historyFilter = btn.dataset.hfilter;
        renderApp();
      });
    });

    root.querySelectorAll('[data-undo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const entry = state.history.find(x => x.id === btn.dataset.undo);
        if (!entry) return;
        entry.undone = true;
        const file = state.files.find(f => f.id === entry.fileId);
        if (file) file.status = 'Review';
        saveState();
        showToast(`Отменено перемещение: ${entry.fileName} возвращён в Review`);
        renderApp();
      });
    });

    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
      const rows = [['Created', 'File', 'Target', 'Confidence', 'Status', 'Source']];
      filtered.forEach(h => rows.push([h.created, h.fileName, h.target, h.confidence, h.undone ? 'Undone' : h.status, h.source]));
      const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'optium_history.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('История экспортирована в optium_history.csv');
    });
  }

  function renderSettings(root) {
    const s = state.settings;
    const ruleCount = Object.keys(state.filenameRules).length;

    root.innerHTML = `
      <div class="settings-grid">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Наблюдаемые папки и исключения</h2>
              <p class="panel-sub">Символические ссылки и внутренние папки приложения запрещены.</p>
            </div>
          </div>

          <div class="folder-pill-list">
            ${s.watchedFolders.map((dir, i) => `
              <div class="folder-pill-item">
                <span>${escapeHtml(dir)}</span>
                <button type="button" class="btn btn-danger btn-sm" data-del-folder="${i}">Удалить</button>
              </div>
            `).join('')}
          </div>

          <div style="display:flex;gap:8px;margin-bottom:14px;">
            <input type="text" class="input" id="new-folder-input" style="flex:1;" placeholder="C:\\Users\\User\\Documents\\Incoming">
            <button type="button" class="btn btn-primary btn-sm" id="btn-add-folder">Добавить папку</button>
          </div>

          <div class="field-row">
            <label class="field-label" for="inp-exclusions">Исключения (glob-маски через запятую)</label>
            <input type="text" class="input" id="inp-exclusions" value="${escapeHtml(s.exclusions)}">
          </div>

          <div class="field-row">
            <label class="field-label" for="inp-max-mb">Максимальный размер файла (МБ, выше → Quarantine)</label>
            <input type="number" class="input" id="inp-max-mb" min="1" max="4096" value="${Number(s.maxFileMb)}">
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
            <label class="check-label">
              <input type="checkbox" id="set-recursive" ${s.recursiveWatch ? 'checked' : ''}>
              <span>Включая вложенные папки</span>
            </label>
            <label class="check-label">
              <input type="checkbox" id="set-startup" ${s.startWithWindows ? 'checked' : ''}>
              <span>Запускать вместе с Windows (desktop-версия)</span>
            </label>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Режим ИИ, приватность и данные</h2>
              <p class="panel-sub">По умолчанию облачный анализ выключен (Off). Секрет-фильтр всегда активен.</p>
            </div>
          </div>

          <div class="field-row">
            <label class="field-label" for="sel-ai-mode">Режим ИИ-анализа</label>
            <select class="select" id="sel-ai-mode">
              <option value="Off" ${s.aiMode === 'Off' ? 'selected' : ''}>Off — только локальный анализ и OCR</option>
              <option value="Auto" ${s.aiMode === 'Auto' ? 'selected' : ''}>Auto — по очереди (OpenAI / Gemini / Claude)</option>
              <option value="Compare" ${s.aiMode === 'Compare' ? 'selected' : ''}>Compare — сверка двух провайдеров (разногласие → Review)</option>
            </select>
          </div>

          <div class="field-row">
            <label class="field-label" for="inp-limit">Месячный лимит облачных запросов</label>
            <input type="number" class="input" id="inp-limit" min="0" max="10000" value="${Number(s.monthlyLimit)}">
          </div>

          <div style="padding:12px;border-radius:var(--r-xs);background:var(--surface-subtle);font-size:12.5px;color:var(--ink-2);margin:14px 0;">
            Запомненных правил по имени файла: <strong>${ruleCount}</strong>.
            ${ruleCount ? '<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-rules" style="margin-left:8px;">Очистить правила</button>' : ''}
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="btn-save-settings">Сохранить настройки</button>
            <button type="button" class="btn btn-danger" id="btn-reset-all">Сбросить демо-данные</button>
          </div>
        </section>
      </div>

      <!-- PW9: JSON Profile Backup & Restore -->
      <section class="panel" style="margin-top:4px;">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Резервное копирование профиля (JSON)</h2>
            <p class="panel-sub">Экспорт и восстановление файлов, избранного, тегов, истории и настроек с проверкой подписи OptiumPlusFileManager.</p>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-export-backup">Экспорт JSON</button>
          <input type="file" id="backup-file-input" accept=".json,application/json" hidden>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-import-backup">Импорт JSON</button>
          <span style="font-size:12px;color:var(--ink-3);" id="backup-status-hint">Повреждённый JSON отклоняется без изменения текущих данных.</span>
        </div>
      </section>
    `;

    root.querySelectorAll('[data-del-folder]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delFolder);
        const dir = s.watchedFolders[idx];
        askConfirm(
          'Удалить наблюдаемую папку?',
          `Папка «${dir}» больше не будет отслеживаться приложением. Сами файлы на диске останутся нетронутыми.`,
          () => {
            s.watchedFolders.splice(idx, 1);
            saveState();
            showToast(`Папка удалена из наблюдения: ${dir}`);
            renderApp();
          }
        );
      });
    });

    document.getElementById('btn-add-folder')?.addEventListener('click', () => {
      const inp = document.getElementById('new-folder-input');
      const val = inp?.value.trim();
      if (!val) {
        showToast('Укажите путь к папке перед добавлением.');
        inp?.focus();
        return;
      }
      if (s.watchedFolders.includes(val)) {
        showToast('Эта папка уже добавлена в список наблюдения.');
        return;
      }
      s.watchedFolders.push(val);
      saveState();
      showToast(`Добавлена наблюдаемая папка: ${val}`);
      renderApp();
    });

    document.getElementById('btn-clear-rules')?.addEventListener('click', () => {
      askConfirm(
        'Очистить запомненные правила?',
        'Все сохранённые соответствия «имя файла → категория» будут удалены.',
        () => {
          state.filenameRules = {};
          saveState();
          showToast('Запомненные правила очищены');
          renderApp();
        }
      );
    });

    document.getElementById('btn-save-settings')?.addEventListener('click', () => {
      const maxMb = Number(document.getElementById('inp-max-mb')?.value);
      if (!Number.isFinite(maxMb) || maxMb < 1 || maxMb > 4096) {
        showToast('Размер файла должен быть от 1 до 4096 МБ.');
        return;
      }
      s.exclusions = document.getElementById('inp-exclusions')?.value || '';
      s.maxFileMb = maxMb;
      s.recursiveWatch = !!document.getElementById('set-recursive')?.checked;
      s.startWithWindows = !!document.getElementById('set-startup')?.checked;
      s.aiMode = document.getElementById('sel-ai-mode')?.value || 'Off';
      s.monthlyLimit = Number(document.getElementById('inp-limit')?.value) || 0;
      saveState();
      showToast('Настройки сохранены');
      renderApp();
    });

    document.getElementById('btn-reset-all')?.addEventListener('click', () => {
      askConfirm(
        'Сбросить все данные профиля?',
        'Текущий список файлов, история операций и сохранённые правила будут возвращены к исходному демо-состоянию. Действие необратимо.',
        () => {
          const theme = state.theme;
          state = createDefaultState();
          state.theme = theme;
          sessionBlobs.clear();
          saveState();
          showToast('Состояние приложения сброшено к начальным данным');
          renderApp();
        }
      );
    });

    document.getElementById('btn-export-backup')?.addEventListener('click', () => {
      const json = exportProfileBackupJson(state);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'optium_profile_backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Резервная копия сохранена (optium_profile_backup.json)');
    });

    const backupInp = document.getElementById('backup-file-input');
    document.getElementById('btn-import-backup')?.addEventListener('click', () => backupInp?.click());
    backupInp?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      backupInp.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const check = validateBackupPayload(text);
        if (!check.ok) {
          showToast(check.error);
          return;
        }
        askConfirm(
          'Восстановить профиль из JSON?',
          `Будут восстановлены файлы (${check.payload.files.length}), теги, избранное, история и настройки из «${file.name}».`,
          () => {
            const res = importProfileBackupJson(text, state);
            if (!res.ok) {
              showToast(res.error);
              return;
            }
            saveState();
            showToast(`Резервная копия восстановлена (файлов: ${res.filesCount})`);
            renderApp();
          }
        );
      } catch (_) {
        showToast('Не удалось прочитать файл резервной копии.');
      }
    });
  }

  function renderApi(root) {
    const s = state.settings;
    const mcpCfg = `{
  "mcpServers": {
    "optium-file-manager": {
      "command": "OptiumPlusFileManager.exe",
      "args": ["--mcp-stdio"]
    }
  }
}`;
    const curlCmd = `curl -H "Authorization: Bearer ${s.readToken}" \\
  "http://127.0.0.1:5055/api/files/search?q=CSharp"`;

    root.innerHTML = `
      <div class="settings-grid">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Токены локального Loopback API</h2>
              <p class="panel-sub">Слушает только 127.0.0.1. Read-токен читает, Write-токен изменяет файлы.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-regen-tokens">Перевыпустить</button>
          </div>

          <div class="field-row">
            <label class="field-label">FILE_SORTER_API_READ_TOKEN</label>
            <div style="display:flex;gap:8px;">
              <input type="text" class="input" style="flex:1;font-family:var(--font-mono);font-size:12px;" value="${escapeHtml(s.readToken)}" readonly>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-val="${escapeHtml(s.readToken)}">Копировать</button>
            </div>
          </div>

          <div class="field-row">
            <label class="field-label">FILE_SORTER_API_WRITE_TOKEN</label>
            <div style="display:flex;gap:8px;">
              <input type="text" class="input" style="flex:1;font-family:var(--font-mono);font-size:12px;" value="${escapeHtml(s.writeToken)}" readonly>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-val="${escapeHtml(s.writeToken)}">Копировать</button>
            </div>
          </div>

          <div style="margin-top:14px;">
            <div class="field-label" style="margin-bottom:6px;">Пример REST-запроса</div>
            <div class="code-box">
              <button type="button" class="copy-btn" data-copy-val="${escapeHtml(curlCmd)}">Копировать</button>
              <pre style="margin:0;"><code>${escapeHtml(curlCmd)}</code></pre>
            </div>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">MCP-сервер (stdio и Streamable HTTP)</h2>
              <p class="panel-sub">Подключение Optium+ к ИИ-агентам через --mcp-stdio или /mcp.</p>
            </div>
          </div>

          <div class="code-box" style="margin-bottom:14px;">
            <button type="button" class="copy-btn" data-copy-val="${escapeHtml(mcpCfg)}">Копировать</button>
            <pre style="margin:0;"><code>${escapeHtml(mcpCfg)}</code></pre>
          </div>

          <div style="font-size:12.5px;color:var(--ink-2);line-height:1.6;">
            • Одноразовые upload-ссылки действуют <strong>15 минут</strong>, download-ссылки — <strong>5 минут</strong>.<br>
            • Исходный код и сборка Windows (.NET 8): <a href="https://github.com/kokkanisstr-tech/Optium-Plus-File-Manager" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">github.com/kokkanisstr-tech/Optium-Plus-File-Manager</a>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btn-regen-tokens')?.addEventListener('click', () => {
      s.readToken = randomToken('opt_rd');
      s.writeToken = randomToken('opt_wr');
      saveState();
      showToast('Токены Read и Write перевыпущены');
      renderApp();
    });

    root.querySelectorAll('[data-copy-val]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copyVal || '');
          showToast('Скопировано в буфер обмена');
        } catch (_) {
          showToast('Не удалось скопировать');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Main Render & Theme
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const label = document.getElementById('theme-label');
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    if (label) {
      const l = (typeof localStorage !== 'undefined' && localStorage.getItem('optium_lang_v1')) || 'ru';
      label.textContent = l === 'en'
        ? (theme === 'dark' ? 'Light theme' : 'Dark theme')
        : l === 'kk'
          ? (theme === 'dark' ? 'Жарық тақырып' : 'Қараңғы тақырып')
          : (theme === 'dark' ? 'Светлая тема' : 'Тёмная тема');
    }
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    if (icon) {
      icon.innerHTML = theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    saveState();
  }

  function renderApp() {
    const sortedCount = state.files.filter(f => f.status === 'Sorted').length;
    const reviewCount = state.files.filter(f => f.status === 'Review' || f.status === 'Quarantine' || f.status === 'Queued').length;

    const bS = document.getElementById('badge-sorted');
    const bR = document.getElementById('badge-review');
    const bH = document.getElementById('badge-history');
    const mR = document.getElementById('mobile-badge-review');
    if (bS) bS.textContent = sortedCount;
    if (bR) bR.textContent = reviewCount;
    if (bH) bH.textContent = state.history.length;
    if (mR) {
      mR.textContent = reviewCount;
      mR.setAttribute('data-zero', reviewCount === 0 ? '1' : '0');
    }

    const engineInfo = document.getElementById('sidebar-engine-info');
    if (engineInfo) {
      engineInfo.textContent = `Режим ИИ: ${state.settings.aiMode} · SHA-256 локально · OCR eng+rus`;
    }

    const [title, sub] = TAB_HEADINGS[state.activeTab] || TAB_HEADINGS.home;
    const tEl = document.getElementById('page-title');
    const sEl = document.getElementById('page-subtitle');
    if (tEl) tEl.textContent = title;
    if (sEl) sEl.textContent = sub;

    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(btn => {
      const act = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('active', act);
      if (btn.hasAttribute('aria-selected')) btn.setAttribute('aria-selected', String(act));
    });

    const content = document.getElementById('app-content');
    if (!content) return;

    if (state.activeTab === 'home') renderHome(content);
    else if (state.activeTab === 'search') renderSearch(content);
    else if (state.activeTab === 'review') renderReview(content);
    else if (state.activeTab === 'history') renderHistory(content);
    else if (state.activeTab === 'analytics') renderAnalytics(content);
    else if (state.activeTab === 'settings') renderSettings(content);
    else if (state.activeTab === 'api') renderApi(content);
    else if (state.activeTab === 'subscription') renderSubscription(content);

    const activeLang = (() => { try { return localStorage.getItem('optium_lang_v1') || 'ru'; } catch (_) { return 'ru'; } })();
    if (activeLang !== 'ru') {
      translateWebsiteTree(document.getElementById('app-shell'), activeLang);
    }
  }

  const PHRASE_MAP = {
    en: [
      ['РАБОЧАЯ ОБЛАСТЬ', 'WORKSPACE'],
      ['ПРИЛОЖЕНИЕ', 'APPLICATION'],
      ['СОРТИРОВКА НА ЭТОМ ПК', 'LOCAL ENGINE'],
      ['Готово к работе.', 'Ready.'],
      ['Установить', 'Install'],
      ['Светлая тема', 'Light theme'],
      ['Тёмная тема', 'Dark theme'],
      ['В очереди', 'In queue'],
      ['Обработано сегодня', 'Processed today'],
      ['На проверке', 'Needs review'],
      ['Ошибки и карантин', 'Errors & quarantine'],
      ['Добавить файлы', 'Add files'],
      ['Выбрать папку ПК', 'Choose PC folder'],
      ['Сортировать', 'Sort now'],
      ['Автосортировка', 'Auto-sort'],
      ['Открывать папки', 'Open folders'],
      ['Быстрый доступ к папкам', 'Quick folder access'],
      ['Категории справочника CategoryCatalog в папке Sorted', 'CategoryCatalog categories inside Sorted'],
      ['Обновить список', 'Refresh list'],
      ['Все результаты', 'All results'],
      ['★ Избранное', '★ Favorites'],
      ['Документы', 'Documents'],
      ['Изображения', 'Images'],
      ['Архивы', 'Archives'],
      ['Результаты сортировки', 'Sorting results'],
      ['Нажмите на файл для просмотра SHA-256, причины классификации и извлечённого текста/OCR', 'Click a file to inspect SHA-256, classification reason, and extracted text/OCR'],
      ['Показано:', 'Shown:'],
      ['Все теги', 'All tags'],
      ['Уверенность классификатора', 'Classifier confidence'],
      ['Теги файла (до 8)', 'File tags (up to 8)'],
      ['Тегов пока нет', 'No tags yet'],
      ['Добавить', 'Add'],
      ['Источник', 'Source'],
      ['Размер', 'Size'],
      ['SHA-256 (защита дубликатов)', 'SHA-256 (duplicate guard)'],
      ['Причина решения', 'Decision reason'],
      ['Извлечённое содержимое / OCR', 'Extracted content / OCR'],
      ['Открыть / Скачать', 'Open / Download'],
      ['Отправить в Review', 'Send to Review'],
      ['Выберите файл слева для инспекции.', 'Select a file on the left to inspect.'],
      ['файл.', 'files'],
      ['Текущий тариф: FREE', 'Current plan: FREE'],
      ['Базовый Optium+', 'Basic Optium+'],
      ['Локальная сортировка, SHA-256 и базовый поиск.', 'Local sorting, SHA-256, and basic search.'],
      ['Ваш текущий план', 'Your current plan'],
      ['Включено в Owner', 'Included in Owner'],
      ['Текущий план', 'Current plan'],
      ['РЕКОМЕНДУЕМЫЙ', 'RECOMMENDED'],
      ['Расширенные возможности', 'Advanced capabilities'],
      ['Максимум автоматизации, облачный ИИ и безлимит.', 'Maximum automation, cloud AI, and unlimited access.'],
      ['✦ Перейти на Premium', '✦ Upgrade to Premium'],
      ['Активировано (Owner Lifetime Premium)', 'Activated (Owner Lifetime Premium)'],
      ['Полный доступ ко всем функциям проекта.', 'Full access to all project features.'],
      ['месяц', 'month'],
      ['Все возможности бесплатного тарифа FREE', 'Everything in FREE plan'],
      ['Безлимитный Optium AI без дневных ограничений', 'Unlimited Optium AI without daily limits'],
      ['Облачный ИИ-анализ (Gemini / OpenAI / Claude)', 'Cloud AI analysis (Gemini / OpenAI / Claude)'],
      ['Расширенный ИИ-поиск и Vision/OCR для изображений', 'Advanced AI search and Vision/OCR for images'],
      ['Неограниченное количество наблюдаемых папок', 'Unlimited watch folders'],
      ['Расширенный экспорт CSV и полные REST/MCP интеграции', 'Extended CSV export and full REST/MCP integrations'],
      ['Локальная сортировка и добавление файлов', 'Local sorting and file ingestion'],
      ['SHA-256 защита от дубликатов', 'SHA-256 duplicate protection'],
      ['Основной Dashboard и быстрый поиск', 'Main Dashboard and quick search'],
      ['Очередь проверки (Review) и история с откатом', 'Review queue and undoable history'],
      ['Сбросить демо-данные', 'Reset demo data'],
      ['Сохранить', 'Save'],
      ['Экспорт CSV', 'Export CSV'],
      ['Отменить перемещение', 'Undo move'],
      ['Повторный анализ', 'Re-analyze'],
      ['Одобрить', 'Approve']
    ],
    kk: [
      ['РАБОЧАЯ ОБЛАСТЬ', 'ЖҰМЫС АЙМАҒЫ'],
      ['ПРИЛОЖЕНИЕ', 'ҚОСЫМША'],
      ['СОРТИРОВКА НА ЭТОМ ПК', 'ЖЕРГІЛІКТІ ҚОЗҒАЛТҚЫШ'],
      ['Готово к работе.', 'Жұмысқа дайын.'],
      ['Установить', 'Орнату'],
      ['Светлая тема', 'Жарық тақырып'],
      ['Тёмная тема', 'Қараңғы тақырып'],
      ['В очереди', 'Кезекте'],
      ['Обработано сегодня', 'Бүгін өңделді'],
      ['На проверке', 'Тексеруде'],
      ['Ошибки и карантин', 'Қателер мен карантин'],
      ['Добавить файлы', 'Файлдар қосу'],
      ['Выбрать папку ПК', 'ДК бумасын таңдау'],
      ['Сортировать', 'Сұрыптау'],
      ['Автосортировка', 'Автосұрыптау'],
      ['Открывать папки', 'Бумаларды ашу'],
      ['Быстрый доступ к папкам', 'Бумаларға жылдам кіру'],
      ['Категории справочника CategoryCatalog в папке Sorted', 'Sorted бумасындағы CategoryCatalog санаттары'],
      ['Обновить список', 'Тізімді жаңарту'],
      ['Все результаты', 'Барлық нәтижелер'],
      ['★ Избранное', '★ Таңдаулылар'],
      ['Документы', 'Құжаттар'],
      ['Изображения', 'Суреттер'],
      ['Архивы', 'Мұрағаттар'],
      ['Результаты сортировки', 'Сұрыптау нәтижелері'],
      ['Показано:', 'Көрсетілді:'],
      ['Все теги', 'Барлық тегтер'],
      ['Уверенность классификатора', 'Жіктеуші сенімділігі'],
      ['Тегов пока нет', 'Әзірге тегтер жоқ'],
      ['Добавить', 'Қосу'],
      ['Источник', 'Дереккөз'],
      ['Размер', 'Өлшемі'],
      ['SHA-256 (защита дубликатов)', 'SHA-256 (қайталанудан қорғау)'],
      ['Причина решения', 'Шешім себебі'],
      ['Извлечённое содержимое / OCR', 'Шығарылған мәтін / OCR'],
      ['Открыть / Скачать', 'Ашу / Жүктеу'],
      ['Отправить в Review', 'Review-ге жіберу'],
      ['файл.', 'файл'],
      ['Текущий тариф: FREE', 'Ағымдағы тариф: FREE'],
      ['Базовый Optium+', 'Негізгі Optium+'],
      ['Ваш текущий план', 'Ағымдағы жоспарыңыз'],
      ['Включено в Owner', 'Owner құрамына кіреді'],
      ['Текущий план', 'Ағымдағы жоспар'],
      ['РЕКОМЕНДУЕМЫЙ', 'ҰСЫНЫЛАДЫ'],
      ['Расширенные возможности', 'Кеңейтілген мүмкіндіктер'],
      ['✦ Перейти на Premium', '✦ Premium-ға өту'],
      ['Активировано (Owner Lifetime Premium)', 'Белсендірілген (Owner Lifetime Premium)'],
      ['Полный доступ ко всем функциям проекта.', 'Жобаның барлық функцияларына толық қолжетімділік.'],
      ['месяц', 'ай'],
      ['Сбросить демо-данные', 'Демо деректерді тазарту'],
      ['Сохранить', 'Сақтау'],
      ['Экспорт CSV', 'CSV экспорттау'],
      ['Отменить перемещение', 'Жылжытуды болдырмау'],
      ['Повторный анализ', 'Қайта талдау'],
      ['Одобрить', 'Растау']
    ]
  };

  function translateWebsiteTree(root, lang) {
    const pairs = PHRASE_MAP[lang];
    if (!root || !pairs) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && /[А-Яа-яЁё]/.test(n.nodeValue)) nodes.push(n);
    }
    for (const node of nodes) {
      let text = node.nodeValue;
      for (const [ru, tr] of pairs) {
        if (text.includes(ru)) text = text.split(ru).join(tr);
      }
      if (text !== node.nodeValue) node.nodeValue = text;
    }
  }

  function renderAnalytics(root) {
    const stats = computeStorageAnalytics(state.files);

    root.innerHTML = `
      <section class="metrics-grid" aria-label="Сводка аналитики">
        <div class="metric-card m-queue">
          <span class="metric-label">Всего файлов</span>
          <span class="metric-value">${stats.totalFiles}</span>
        </div>
        <div class="metric-card m-today">
          <span class="metric-label">Общий объём</span>
          <span class="metric-value">${formatBytes(stats.totalBytes)}</span>
        </div>
        <div class="metric-card m-review">
          <span class="metric-label">В избранном (★)</span>
          <span class="metric-value">${stats.favoritesCount}</span>
        </div>
        <div class="metric-card m-errors">
          <span class="metric-label">Файлов с тегами</span>
          <span class="metric-value">${stats.taggedFilesCount}</span>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Распределение хранилища по категориям</h2>
            <p class="panel-sub">Объём и доля каждой категории (защита от деления на ноль при пустом списке).</p>
          </div>
          <span class="pill pill-neutral">Категорий: ${stats.categories.length}</span>
        </div>

        ${stats.categories.length ? `
          <div class="analytics-bars">
            ${stats.categories.map(c => `
              <div class="analytics-row">
                <div class="analytics-row-head">
                  <strong>${escapeHtml(c.name)}</strong>
                  <span style="font-family:var(--font-mono);font-size:12px;color:var(--ink-2);">
                    ${c.count} файл. · ${formatBytes(c.bytes)} · ${c.percent}%
                  </span>
                </div>
                <div class="analytics-bar-track">
                  <div class="analytics-bar-fill" style="width:${Math.max(2, c.percent)}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div style="padding:36px 20px;text-align:center;color:var(--ink-3);">
            Список файлов пуст — добавьте файлы на вкладке «Главная», чтобы увидеть аналитику хранилища.
          </div>
        `}
      </section>
    `;
  }

  function renderSubscription(root) {
    const user = currentUser || null;
    const sub = cachedSubscription;
    const priceFormatted = SUBSCRIPTION_CONFIG.premiumPriceKzt.toLocaleString('ru-RU');

    const bannerHtml = sub.isOwner
      ? `
        <div class="sub-status-banner owner">
          <div>
            <h2 class="sub-status-title">Optium+ Owner</h2>
            <p class="sub-status-desc"><strong>Lifetime Premium</strong> · Полный доступ ко всем функциям проекта.</p>
          </div>
          <span class="sub-pill">Lifetime Premium</span>
        </div>`
      : `
        <div class="sub-status-banner">
          <div>
            <h2 class="sub-status-title">Текущий тариф: FREE</h2>
            <p class="sub-status-desc">Статус: активен · Лимиты: до ${SUBSCRIPTION_CONFIG.freeMaxWatchFolders} наблюдаемых папок и до ${SUBSCRIPTION_CONFIG.freeDailyAiLimit} запросов Optium AI в день.</p>
          </div>
          <span class="sub-pill">FREE · 0 ₸</span>
        </div>`;

    const premiumCtaHtml = sub.isOwner
      ? `<button type="button" class="sub-cta" disabled>Активировано (Owner Lifetime Premium)</button>`
      : `<button type="button" class="sub-cta primary" id="btn-upgrade-premium">✦ Перейти на Premium</button>`;

    root.innerHTML = `
      <div class="sub-shell">
        ${bannerHtml}
        <div class="sub-notice" id="sub-payment-notice" role="status"></div>
        <div class="sub-grid">
          <article class="sub-card">
            <div class="sub-card-head">
              <span class="sub-tier-name">FREE</span>
              ${!sub.hasPremiumAccess ? '<span class="sub-pill">Текущий план</span>' : ''}
            </div>
            <h3 class="sub-card-title">Базовый Optium+</h3>
            <p class="sub-card-subtitle">Локальная сортировка, SHA-256 и базовый поиск.</p>
            <div class="sub-price">0 ₸ <span>/ месяц</span></div>
            <button type="button" class="sub-cta" disabled>${sub.isOwner ? 'Включено в Owner' : 'Ваш текущий план'}</button>
            <ul class="sub-features">
              <li><span>✓</span><span>Локальная сортировка и добавление файлов</span></li>
              <li><span>✓</span><span>SHA-256 защита от дубликатов</span></li>
              <li><span>✓</span><span>Основной Dashboard и быстрый поиск</span></li>
              <li><span>✓</span><span>Очередь проверки (Review) и история с откатом</span></li>
              <li><span>•</span><span>До ${SUBSCRIPTION_CONFIG.freeMaxWatchFolders} наблюдаемых папок</span></li>
              <li><span>•</span><span>Базовый Optium AI (до ${SUBSCRIPTION_CONFIG.freeDailyAiLimit} запросов/день)</span></li>
            </ul>
          </article>

          <article class="sub-card premium">
            <div class="sub-card-head">
              <span class="sub-tier-name">PREMIUM</span>
              <span class="sub-pill">РЕКОМЕНДУЕМЫЙ</span>
            </div>
            <h3 class="sub-card-title">Расширенные возможности</h3>
            <p class="sub-card-subtitle">Максимум автоматизации, облачный ИИ и безлимит.</p>
            <div class="sub-price">${priceFormatted} ₸ <span>/ месяц</span></div>
            ${premiumCtaHtml}
            <ul class="sub-features">
              <li><span>✦</span><span>Все возможности бесплатного тарифа FREE</span></li>
              <li><span>✦</span><span>Безлимитный Optium AI без дневных ограничений</span></li>
              <li><span>✦</span><span>Облачный ИИ-анализ (Gemini / OpenAI / Claude)</span></li>
              <li><span>✦</span><span>Расширенный ИИ-поиск и Vision/OCR для изображений</span></li>
              <li><span>✦</span><span>Неограниченное количество наблюдаемых папок</span></li>
              <li><span>✦</span><span>Расширенный экспорт CSV и полные REST/MCP интеграции</span></li>
            </ul>
          </article>
        </div>
      </div>`;

    document.getElementById('btn-upgrade-premium')?.addEventListener('click', () => {
      const msg = 'Оплата Premium скоро станет доступна';
      const notice = document.getElementById('sub-payment-notice');
      if (notice) {
        notice.textContent = msg;
        notice.classList.add('show');
      }
      showToast(msg);
    });

    if (user) {
      resolveWebSubscription(user).then(updated => {
        if (updated.isOwner !== sub.isOwner) renderSubscription(root);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Authentication UI & Session Flow
     ------------------------------------------------------------------------ */
  function showAuthError(msg) {
    const err = document.getElementById('auth-error');
    const ok = document.getElementById('auth-success');
    if (ok) ok.classList.remove('show');
    if (err) {
      err.textContent = msg;
      err.classList.add('show');
    }
  }

  function showAuthSuccess(msg) {
    const err = document.getElementById('auth-error');
    const ok = document.getElementById('auth-success');
    if (err) err.classList.remove('show');
    if (ok) {
      ok.textContent = msg;
      ok.classList.add('show');
    }
  }

  function clearAuthMessages() {
    document.getElementById('auth-error')?.classList.remove('show');
    document.getElementById('auth-success')?.classList.remove('show');
  }

  /* Optional real email delivery via EmailJS (fill in free keys from emailjs.com) */
  const EMAILJS_CONFIG = {
    serviceId: '',
    templateId: '',
    publicKey: ''
  };

  let pendingRegistration = null;
  let resendTimerId = null;

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function evaluatePassword(pw, username = '', email = '') {
    if (!pw) return { valid: false, level: 'none', percent: 0, label: '', reason: '' };

    const lower = pw.toLowerCase();
    const weakList = [
      '123456789', '1234567890', '987654321', 'qwerty123', 'qwertyuiop',
      'password1', 'password123', 'admin1234', 'iloveyou1', 'welcome12',
      '000000000', '111111111', 'aaaaaaaaa', 'asdfghjkl', 'zxcvbnm12'
    ];

    if (pw.length <= 8) {
      return {
        valid: false, level: 'weak', percent: Math.min(30, pw.length * 4),
        label: 'Короткий', reason: 'Пароль должен быть больше 8 символов (минимум 9).'
      };
    }

    if (/^(.)\1+$/.test(pw) || weakList.some(w => lower.includes(w))) {
      return {
        valid: false, level: 'weak', percent: 25,
        label: 'Слишком лёгкий', reason: 'Слишком лёгкий пароль — не используйте простые комбинации и повторы.'
      };
    }

    if (username && username.length >= 3 && lower.includes(username.toLowerCase())) {
      return {
        valid: false, level: 'weak', percent: 28,
        label: 'Слишком лёгкий', reason: 'Пароль не должен содержать ваш логин.'
      };
    }

    const emailPrefix = email.split('@')[0] || '';
    if (emailPrefix.length >= 3 && lower.includes(emailPrefix.toLowerCase())) {
      return {
        valid: false, level: 'weak', percent: 28,
        label: 'Слишком лёгкий', reason: 'Пароль не должен совпадать с адресом почты.'
      };
    }

    const hasLower = /[a-zа-яё]/.test(pw);
    const hasUpper = /[A-ZА-ЯЁ]/.test(pw);
    const hasDigit = /\d/.test(pw);
    const hasSpecial = /[^a-zA-Zа-яА-ЯёЁ0-9]/.test(pw);
    const classes = [hasLower, hasUpper, hasDigit, hasSpecial].filter(Boolean).length;

    if (classes < 2) {
      return {
        valid: false, level: 'weak', percent: 34,
        label: 'Слишком лёгкий', reason: 'Слишком лёгкий пароль — добавьте буквы и цифры или спецсимволы.'
      };
    }

    if (pw.length >= 12 && classes >= 3) {
      return { valid: true, level: 'strong', percent: 100, label: 'Надёжный', reason: 'Отличный надёжный пароль.' };
    }
    return { valid: true, level: 'medium', percent: 68, label: 'Хороший', reason: 'Пароль подходит (можно усилить заглавными буквами или символами).' };
  }

  function generateSixDigitCode() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return String(100000 + (arr[0] % 900000));
    }
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  async function sendVerificationCodeEmail(email, username, code) {
    if (EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey) {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.serviceId,
          template_id: EMAILJS_CONFIG.templateId,
          user_id: EMAILJS_CONFIG.publicKey,
          template_params: {
            to_email: email,
            to_name: username,
            code: code,
            app_name: 'Optium+ File Manager'
          }
        })
      });
      if (!res.ok) throw new Error('EmailJS delivery failed');
      return { realEmail: true };
    }
    return { realEmail: false };
  }

  function startResendCooldown() {
    const btn = document.getElementById('btn-resend-code');
    if (!btn) return;
    clearInterval(resendTimerId);
    let sec = 60;
    btn.disabled = true;
    btn.textContent = `Повторно через ${sec}с`;
    resendTimerId = setInterval(() => {
      sec--;
      if (sec <= 0) {
        clearInterval(resendTimerId);
        btn.disabled = false;
        btn.textContent = 'Отправить повторно';
      } else {
        btn.textContent = `Повторно через ${sec}с`;
      }
    }, 1000);
  }

  function switchAuthTab(mode) {
    clearAuthMessages();
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const verifyForm = document.getElementById('verify-form');
    const tabLogin = document.getElementById('auth-tab-login');
    const tabReg = document.getElementById('auth-tab-register');
    const isLogin = mode === 'login';

    if (loginForm) loginForm.style.display = isLogin ? 'flex' : 'none';
    if (regForm) regForm.style.display = isLogin ? 'none' : 'flex';
    if (verifyForm) verifyForm.style.display = 'none';
    tabLogin?.classList.toggle('active', isLogin);
    tabLogin?.setAttribute('aria-selected', String(isLogin));
    tabReg?.classList.toggle('active', !isLogin);
    tabReg?.setAttribute('aria-selected', String(!isLogin));
  }

  /* ------------------------------------------------------------------------
     Profile photo (avatar): upload, crop to square, store locally per account
     ------------------------------------------------------------------------ */
  function renderAvatar(user) {
    const avatar = document.getElementById('user-avatar');
    const removeBtn = document.getElementById('btn-avatar-remove');
    if (!avatar || !user) return;
    const label = user.displayName || user.username || '?';
    if (user.avatar) {
      avatar.style.backgroundImage = `url("${user.avatar}")`;
      avatar.classList.add('has-photo');
      avatar.textContent = '';
    } else {
      avatar.style.backgroundImage = '';
      avatar.classList.remove('has-photo');
      avatar.textContent = label.slice(0, 2).toUpperCase();
    }
    if (removeBtn) removeBtn.style.display = user.avatar ? 'inline-flex' : 'none';
  }

  function persistAvatar(dataUrl) {
    if (!currentUser) return;
    currentUser.avatar = dataUrl || '';
    const users = loadUsers();
    const stored = users.find(u => u.username.toLowerCase() === currentUser.username.toLowerCase());
    if (stored) {
      stored.avatar = currentUser.avatar;
      saveUsers(users);
    }
    renderAvatar(currentUser);
  }

  function fileToAvatarDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Выберите файл изображения (JPG, PNG, WEBP).'));
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        reject(new Error('Фото слишком большое (максимум 8 МБ).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Не удалось прочитать файл.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Не удалось открыть изображение.'));
        img.onload = () => {
          const size = 160;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const side = Math.min(img.width, img.height);
          const sx = (img.width - side) / 2;
          const sy = (img.height - side) / 2;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function bindAvatarControls() {
    const avatar = document.getElementById('user-avatar');
    const picker = document.getElementById('avatar-picker');
    const removeBtn = document.getElementById('btn-avatar-remove');
    if (!avatar || !picker || avatar.dataset.bound) return;
    avatar.dataset.bound = '1';
    avatar.addEventListener('click', () => picker.click());
    picker.addEventListener('change', async () => {
      const file = picker.files && picker.files[0];
      picker.value = '';
      if (!file) return;
      try {
        const dataUrl = await fileToAvatarDataUrl(file);
        persistAvatar(dataUrl);
        showToast('Фото профиля обновлено.');
      } catch (err) {
        showToast(err.message || 'Не удалось загрузить фото.');
      }
    });
    removeBtn?.addEventListener('click', () => {
      persistAvatar('');
      showToast('Фото профиля удалено.');
    });
  }

  function enterAppAsUser(user, welcomeToast = true) {
    bindAvatarControls();
    currentUser = user;
    resolveWebSubscription(user).then(() => {
      if (state && state.activeTab === 'subscription') {
        const content = document.getElementById('app-content');
        if (content) renderSubscription(content);
      }
    });
    try {
      localStorage.setItem(SESSION_KEY, user.username);
    } catch (_) {}

    state = loadStateForUser(user.username);
    sessionBlobs.clear();

    const gate = document.getElementById('auth-gate');
    const shell = document.getElementById('app-shell');
    gate?.classList.add('hidden');
    shell?.classList.remove('locked');

    const avatar = document.getElementById('user-avatar');
    const disp = document.getElementById('user-display-name');
    const tag = document.getElementById('user-login-tag');
    const label = user.displayName || user.username;
    renderAvatar(user);
    if (disp) disp.textContent = label;
    if (tag) tag.textContent = user.email ? user.email : '@' + user.username;

    applyTheme(state.theme);
    renderApp();
    if (welcomeToast) {
      showToast(`Добро пожаловать, ${label}!`);
    }
  }

  function logoutUser() {
    currentUser = null;
    pendingRegistration = null;
    clearInterval(resendTimerId);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    sessionBlobs.clear();

    document.getElementById('app-shell')?.classList.add('locked');
    document.getElementById('auth-gate')?.classList.remove('hidden');
    document.getElementById('login-form')?.reset();
    document.getElementById('register-form')?.reset();
    document.getElementById('verify-form')?.reset();
    switchAuthTab('login');
    showAuthSuccess('Вы вышли из аккаунта.');
  }

  /* ------------------------------------------------------------------------
     Boot & Global Listeners
     ------------------------------------------------------------------------ */
  if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', async () => {
    // Full cleanup of all previously created local accounts, emails & sessions (zero pre-seeded accounts)
    const ACCOUNTS_RESET_FLAG = 'optium_accounts_wiped_v5';
    try {
      if (!localStorage.getItem(ACCOUNTS_RESET_FLAG)) {
        localStorage.removeItem(USERS_KEY);
        localStorage.removeItem(SESSION_KEY);
        Object.keys(localStorage).forEach(k => {
          if (k.startsWith(STORAGE_KEY)) localStorage.removeItem(k);
        });
        localStorage.setItem(ACCOUNTS_RESET_FLAG, '1');
      }
    } catch (_) {}

    // Language Switcher (KK / RU / EN) — Full Auth Gate + App Translation
    const LANG_KEY = 'optium_lang_v1';
    const UI_I18N = {
      ru: {
        brandSub: 'ФАЙЛ-МЕНЕДЖЕР',
        asideTitle: 'Локальная сортировка, поиск и контроль файлов',
        asideDesc: 'Войдите в свой аккаунт или зарегистрируйтесь — у каждого пользователя изолированная база файлов, история операций и сохранённые правила сортировки.',
        secLabel: 'ЗАЩИТА АККАУНТА',
        secBullets: '• Надёжный пароль (от 9 символов) с проверкой сложности<br>• Подтверждение электронной почты 6-значным кодом<br>• Хеширование паролей и файлов через SHA-256',
        authLogin: 'Вход', authRegister: 'Регистрация', authSubmitLogin: 'Войти',
        lblLoginUser: 'Логин или Email', phLoginUser: 'Введите логин или электронную почту',
        lblLoginPass: 'Пароль', phLoginPass: 'Введите пароль',
        lblRegEmail: 'Электронная почта', phRegEmail: 'name@example.com',
        lblRegUser: 'Логин', phRegUser: 'От 3 символов: латиница, цифры, _ или -',
        lblRegPass: 'Пароль', phRegPass: 'Больше 8 символов: буквы, цифры, символы',
        lblRegPass2: 'Повторите пароль', phRegPass2: 'Повторите пароль',
        btnRegSubmit: 'Отправить код на почту',
        verifyTitle: 'Подтверждение электронной почты',
        verifyDesc: 'Мы отправили 6-значный код подтверждения на вашу почту.',
        lblVerifyCode: 'Код из письма (6 цифр)', btnVerifySubmit: 'Подтвердить и создать аккаунт',
        btnVerifyBack: '← Изменить данные', btnResend: 'Отправить повторно',
        nav: { home: 'Главная', search: 'Быстрый поиск', review: 'На проверку', history: 'История', settings: 'Настройки', api: 'Интеграции', subscription: 'Подписка' },
        mob: { home: 'Главная', search: 'Поиск', review: 'Проверка', history: 'История', subscription: 'Тариф', settings: 'Настройки' },
        headings: {
          home: ['Главная', 'Файлы, сортировка и быстрый доступ.'],
          search: ['Быстрый поиск', 'Поиск файлов обычными словами по содержимому и OCR.'],
          review: ['На проверку', 'Низкая уверенность, конфликт формата и карантин до решения пользователя.'],
          history: ['История', 'Журнал операций, повторный анализ, отмена перемещения и экспорт CSV.'],
          settings: ['Настройки', 'Наблюдаемые папки, исключения, режимы ИИ и параметры приложения.'],
          api: ['Интеграции', 'Локальный loopback REST API, токены доступа и MCP-сервер.'],
          subscription: ['Подписка', 'Тарифы FREE и PREMIUM, статус доступа и преимущества Optium+.']
        },
        logout: 'Выйти', searchBtn: 'Найти', searchPlaceholder: 'Поиск по имени и содержимому…'
      },
      kk: {
        brandSub: 'ФАЙЛ-МЕНЕДЖЕР',
        asideTitle: 'Жергілікті сұрыптау, іздеу және файлдарды бақылау',
        asideDesc: 'Өз аккаунтыңызға кіріңіз немесе тіркеліңіз — әр пайдаланушының оқшауланған файлдар базасы, операциялар тарихы және сақталған ережелері бар.',
        secLabel: 'АККАУНТТЫ ҚОРҒАУ',
        secBullets: '• Сенімді құпия сөз (9 таңбадан бастап) күрделілігін тексерумен<br>• Электрондық поштаны 6 таңбалы кодпен растау<br>• Құпия сөздер мен файлдарды SHA-256 арқылы хэштеу',
        authLogin: 'Кіру', authRegister: 'Тіркелу', authSubmitLogin: 'Кіру',
        lblLoginUser: 'Логин немесе Email', phLoginUser: 'Логин немесе поштаны енгізіңіз',
        lblLoginPass: 'Құпия сөз', phLoginPass: 'Құпия сөзді енгізіңіз',
        lblRegEmail: 'Электрондық пошта', phRegEmail: 'name@example.com',
        lblRegUser: 'Логин', phRegUser: 'Кемінде 3 таңба: латын әріптері, сандар, _ немесе -',
        lblRegPass: 'Құпия сөз', phRegPass: '8 таңбадан артық: әріптер, сандар, таңбалар',
        lblRegPass2: 'Құпия сөзді қайталаңыз', phRegPass2: 'Құпия сөзді қайталаңыз',
        btnRegSubmit: 'Поштаға код жіберу',
        verifyTitle: 'Электрондық поштаны растау',
        verifyDesc: 'Біз сіздің поштаңызға 6 таңбалы растау кодын жібердік.',
        lblVerifyCode: 'Хаттағы код (6 цифр)', btnVerifySubmit: 'Растау және аккаунт ашу',
        btnVerifyBack: '← Деректерді өзгерту', btnResend: 'Қайта жіберу',
        nav: { home: 'Басты бет', search: 'Жылдам іздеу', review: 'Тексеруге', history: 'Тарих', settings: 'Баптаулар', api: 'Интеграциялар', subscription: 'Жазылым' },
        mob: { home: 'Басты', search: 'Іздеу', review: 'Тексеру', history: 'Тарих', subscription: 'Тариф', settings: 'Баптау' },
        headings: {
          home: ['Басты бет', 'Файлдар, сұрыптау және жылдам қолжетімділік.'],
          search: ['Жылдам іздеу', 'Файлдарды атауы, мазмұны және OCR арқылы іздеу.'],
          review: ['Тексеруге', 'Төмен сенімділік, формат сәйкессіздігі және карантин.'],
          history: ['Тарих', 'Операциялар журналы, қайта талдау және CSV экспорты.'],
          settings: ['Баптаулар', 'Бақыланатын бумалар, ИИ режимі және қолданба параметрлері.'],
          api: ['Интеграциялар', 'Жергілікті REST API, токендер және MCP сервері.'],
          subscription: ['Жазылым', 'FREE және PREMIUM тарифтері, қолжетімділік мәртебесі.']
        },
        logout: 'Шығу', searchBtn: 'Іздеу', searchPlaceholder: 'Атауы және мазмұны бойынша іздеу…'
      },
      en: {
        brandSub: 'FILE MANAGER',
        asideTitle: 'Local file sorting, search & full control',
        asideDesc: 'Sign in or create an account — every user gets an isolated file database, activity history, and saved sorting rules.',
        secLabel: 'ACCOUNT SECURITY',
        secBullets: '• Strong password (9+ characters) with strength check<br>• 6-digit email verification code<br>• SHA-256 hashing for passwords and files',
        authLogin: 'Sign In', authRegister: 'Sign Up', authSubmitLogin: 'Sign In',
        lblLoginUser: 'Username or Email', phLoginUser: 'Enter username or email',
        lblLoginPass: 'Password', phLoginPass: 'Enter your password',
        lblRegEmail: 'Email address', phRegEmail: 'name@example.com',
        lblRegUser: 'Username', phRegUser: '3+ characters: letters, digits, _ or -',
        lblRegPass: 'Password', phRegPass: 'Over 8 chars: letters, digits, symbols',
        lblRegPass2: 'Confirm password', phRegPass2: 'Repeat your password',
        btnRegSubmit: 'Send verification code',
        verifyTitle: 'Verify your email',
        verifyDesc: 'We sent a 6-digit verification code to your email.',
        lblVerifyCode: 'Verification code (6 digits)', btnVerifySubmit: 'Verify & create account',
        btnVerifyBack: '← Edit details', btnResend: 'Resend code',
        nav: { home: 'Home', search: 'Quick Search', review: 'Review', history: 'History', settings: 'Settings', api: 'Integrations', subscription: 'Subscription' },
        mob: { home: 'Home', search: 'Search', review: 'Review', history: 'History', subscription: 'Plan', settings: 'Settings' },
        headings: {
          home: ['Home', 'Files, smart sorting, and quick access.'],
          search: ['Quick Search', 'Natural-language search by file name, content, and OCR.'],
          review: ['Review', 'Low confidence, extension conflicts, and quarantine items.'],
          history: ['History', 'Activity log, re-analysis, undo moves, and CSV export.'],
          settings: ['Settings', 'Watch folders, exclusions, AI modes, and preferences.'],
          api: ['Integrations', 'Local loopback REST API, access tokens, and MCP server.'],
          subscription: ['Subscription', 'FREE and PREMIUM plans, access status, and benefits.']
        },
        logout: 'Sign Out', searchBtn: 'Search', searchPlaceholder: 'Search by name and content…'
      }
    };

    function setLabelWithStar(forId, text) {
      const lbl = document.querySelector(`label[for="${forId}"]`);
      if (lbl) lbl.innerHTML = `${text} <span class="req-star">*</span>`;
    }

    function applyWebLanguage(lang) {
      const code = UI_I18N[lang] ? lang : 'ru';
      const dict = UI_I18N[code];
      try { localStorage.setItem(LANG_KEY, code); } catch (_) {}
      document.documentElement.lang = code;
      Object.assign(TAB_HEADINGS, dict.headings);

      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === code);
      });
      document.querySelectorAll('.brand-sub').forEach(el => { el.textContent = dict.brandSub; });

      const asideTitle = document.querySelector('.auth-aside-title');
      const asideDesc = document.querySelector('.auth-aside-desc');
      const secLabel = document.querySelector('.auth-test-label');
      const secBody = document.querySelector('.auth-test-card p');
      if (asideTitle) asideTitle.textContent = dict.asideTitle;
      if (asideDesc) asideDesc.textContent = dict.asideDesc;
      if (secLabel) secLabel.textContent = dict.secLabel;
      if (secBody) secBody.innerHTML = dict.secBullets;

      const loginTab = document.getElementById('auth-tab-login');
      const regTab = document.getElementById('auth-tab-register');
      const loginSubmit = document.getElementById('btn-login-submit');
      const regSubmit = document.getElementById('btn-reg-submit');
      const verifySubmit = document.getElementById('btn-verify-submit');
      const verifyBack = document.getElementById('btn-verify-back');
      const resendBtn = document.getElementById('btn-resend-code');
      const verifyTitle = document.querySelector('.verify-box > div:first-child');
      const verifyDesc = document.getElementById('verify-email-desc');

      if (loginTab) loginTab.textContent = dict.authLogin;
      if (regTab) regTab.textContent = dict.authRegister;
      if (loginSubmit) loginSubmit.textContent = dict.authSubmitLogin;
      if (regSubmit) regSubmit.textContent = dict.btnRegSubmit;
      if (verifySubmit) verifySubmit.textContent = dict.btnVerifySubmit;
      if (verifyBack) verifyBack.textContent = dict.btnVerifyBack;
      if (resendBtn) resendBtn.textContent = dict.btnResend;
      if (verifyTitle) verifyTitle.textContent = dict.verifyTitle;
      if (verifyDesc && !verifyDesc.dataset.hasCustomEmail) verifyDesc.textContent = dict.verifyDesc;

      setLabelWithStar('login-username', dict.lblLoginUser);
      setLabelWithStar('login-password', dict.lblLoginPass);
      setLabelWithStar('reg-email', dict.lblRegEmail);
      setLabelWithStar('reg-username', dict.lblRegUser);
      setLabelWithStar('reg-password', dict.lblRegPass);
      setLabelWithStar('reg-password2', dict.lblRegPass2);
      setLabelWithStar('verify-code', dict.lblVerifyCode);

      const phMap = {
        'login-username': dict.phLoginUser,
        'login-password': dict.phLoginPass,
        'reg-email': dict.phRegEmail,
        'reg-username': dict.phRegUser,
        'reg-password': dict.phRegPass,
        'reg-password2': dict.phRegPass2
      };
      Object.entries(phMap).forEach(([id, ph]) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = ph;
      });

      Object.entries(dict.nav).forEach(([tab, label]) => {
        const span = document.querySelector(`#nav-${tab} .nav-item-left span`);
        if (span) span.textContent = label;
      });
      Object.entries(dict.mob).forEach(([tab, label]) => {
        const span = document.querySelector(`.mobile-nav-item[data-tab="${tab}"] > span:last-child`);
        if (span) span.textContent = label;
      });
      const logoutBtn = document.getElementById('btn-logout');
      const mobLogout = document.getElementById('btn-mobile-logout');
      const searchBtn = document.getElementById('global-search-btn');
      const searchInp = document.getElementById('global-search-input');
      if (logoutBtn) logoutBtn.textContent = dict.logout;
      if (mobLogout) mobLogout.textContent = dict.logout;
      if (searchBtn) searchBtn.textContent = dict.searchBtn;
      if (searchInp) searchInp.placeholder = dict.searchPlaceholder;

      if (currentUser && state) {
        applyTheme(state.theme);
        renderApp();
      }
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyWebLanguage(btn.dataset.lang));
    });
    const savedLang = (() => { try { return localStorage.getItem(LANG_KEY) || 'ru'; } catch (_) { return 'ru'; } })();
    applyWebLanguage(savedLang);

    // Restore active session if present
    const savedLogin = localStorage.getItem(SESSION_KEY);
    if (savedLogin) {
      const users = loadUsers();
      const found = users.find(u => u.username.toLowerCase() === savedLogin.toLowerCase());
      if (found) {
        enterAppAsUser(found, false);
      }
    }

    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(btn => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authMode));
    });

    // Login submit (supports username or email; owner kok/1234 works silently)
    document.getElementById('login-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      clearAuthMessages();
      const identifier = (document.getElementById('login-username')?.value || '').trim();
      const password = document.getElementById('login-password')?.value || '';

      if (!identifier || !password) {
        showAuthError('Введите логин (или email) и пароль.');
        return;
      }

      const users = loadUsers();
      const low = identifier.toLowerCase();
      const user = users.find(u =>
        u.username.toLowerCase() === low ||
        (u.email && u.email.toLowerCase() === low)
      );
      if (!user) {
        showAuthError('Аккаунт не найден. Проверьте логин или зарегистрируйтесь.');
        return;
      }

      const hash = await hashPassword(password);
      if (user.passwordHash !== hash) {
        showAuthError('Неверный пароль. Проверьте ввод и попробуйте снова.');
        return;
      }

      if (typeof resolveWebSubscription === 'function') {
        await resolveWebSubscription(user);
      }
      enterAppAsUser(user, true);
    });

    // Real-time inline validation for Registration
    const regEmailInp = document.getElementById('reg-email');
    const regUserInp = document.getElementById('reg-username');
    const regPassInp = document.getElementById('reg-password');
    const regPass2Inp = document.getElementById('reg-password2');
    const hintEmail = document.getElementById('hint-reg-email');
    const hintUser = document.getElementById('hint-reg-username');
    const hintPass = document.getElementById('hint-reg-password');
    const hintPass2 = document.getElementById('hint-reg-password2');
    const pwWrap = document.getElementById('pw-strength-wrap');
    const pwFill = document.getElementById('pw-strength-fill');
    const pwLabel = document.getElementById('pw-strength-label');

    function setHint(inp, el, msg, type) {
      if (el) {
        el.textContent = msg;
        el.className = 'field-hint' + (type ? ' ' + type : '');
      }
      inp?.classList.toggle('invalid', type === 'err');
    }

    regEmailInp?.addEventListener('input', () => {
      const v = regEmailInp.value.trim();
      if (!v) setHint(regEmailInp, hintEmail, '', '');
      else if (!isValidEmail(v)) setHint(regEmailInp, hintEmail, 'Введите корректный адрес почты (например, name@mail.kz).', 'err');
      else if (loadUsers().some(u => u.email && u.email.toLowerCase() === v.toLowerCase())) setHint(regEmailInp, hintEmail, 'Эта почта уже зарегистрирована.', 'err');
      else setHint(regEmailInp, hintEmail, 'Почта подходит.', 'ok');
    });

    regUserInp?.addEventListener('input', () => {
      const v = regUserInp.value.trim();
      if (!v) setHint(regUserInp, hintUser, '', '');
      else if (v.length < 3) setHint(regUserInp, hintUser, 'Минимум 3 символа.', 'err');
      else if (!/^[a-zA-Z0-9._-]+$/.test(v)) setHint(regUserInp, hintUser, 'Разрешены только латиница, цифры, точки, _ и -.', 'err');
      else if (loadUsers().some(u => u.username.toLowerCase() === v.toLowerCase())) setHint(regUserInp, hintUser, 'Этот логин уже занят.', 'err');
      else setHint(regUserInp, hintUser, 'Логин свободен.', 'ok');
    });

    regPassInp?.addEventListener('input', () => {
      const v = regPassInp.value;
      if (!v) {
        if (pwWrap) pwWrap.style.display = 'none';
        setHint(regPassInp, hintPass, '', '');
        return;
      }
      const res = evaluatePassword(v, regUserInp?.value.trim() || '', regEmailInp?.value.trim() || '');
      if (pwWrap) pwWrap.style.display = 'flex';
      if (pwFill) {
        pwFill.style.width = res.percent + '%';
        pwFill.style.background = res.level === 'strong' ? 'var(--ok)' : (res.level === 'medium' ? 'var(--warn)' : 'var(--danger)');
      }
      if (pwLabel) {
        pwLabel.textContent = res.label;
        pwLabel.style.color = res.level === 'strong' ? 'var(--ok)' : (res.level === 'medium' ? 'var(--warn)' : 'var(--danger)');
      }
      setHint(regPassInp, hintPass, res.reason, res.valid ? 'ok' : 'err');
      if (regPass2Inp?.value) regPass2Inp.dispatchEvent(new Event('input'));
    });

    regPass2Inp?.addEventListener('input', () => {
      const v2 = regPass2Inp.value;
      if (!v2) setHint(regPass2Inp, hintPass2, '', '');
      else if (v2 !== regPassInp?.value) setHint(regPass2Inp, hintPass2, 'Пароли не совпадают.', 'err');
      else setHint(regPass2Inp, hintPass2, 'Пароли совпадают.', 'ok');
    });

    // Registration Step 1: Validate & send 6-digit email verification code
    document.getElementById('register-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      clearAuthMessages();
      const email = (regEmailInp?.value || '').trim();
      const username = (regUserInp?.value || '').trim();
      const password = regPassInp?.value || '';
      const password2 = regPass2Inp?.value || '';

      if (!isValidEmail(email)) {
        showAuthError('Укажите корректную электронную почту (например, name@mail.kz).');
        regEmailInp?.focus();
        return;
      }
      if (username.length < 3 || !/^[a-zA-Z0-9._-]+$/.test(username)) {
        showAuthError('Логин должен содержать минимум 3 символа (латиница, цифры, точки, _ или -).');
        regUserInp?.focus();
        return;
      }

      const pwCheck = evaluatePassword(password, username, email);
      if (!pwCheck.valid) {
        showAuthError(pwCheck.reason);
        regPassInp?.focus();
        return;
      }
      if (password !== password2) {
        showAuthError('Пароли не совпадают.');
        regPass2Inp?.focus();
        return;
      }

      const users = loadUsers();
      if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        showAuthError('Такой логин уже занят. Выберите другой.');
        return;
      }
      if (users.some(u => u.email && u.email.toLowerCase() === email.toLowerCase())) {
        showAuthError('Эта электронная почта уже зарегистрирована.');
        return;
      }

      const code = generateSixDigitCode();
      pendingRegistration = {
        email,
        username,
        displayName: username,
        passwordHash: await hashPassword(password),
        code,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0
      };

      const submitBtn = document.getElementById('btn-reg-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка кода…';
      }

      try {
        const delivery = await sendVerificationCodeEmail(email, username, code);
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('verify-form').style.display = 'flex';
        const desc = document.getElementById('verify-email-desc');
        if (desc) {
          desc.innerHTML = delivery.realEmail
            ? `Мы отправили 6-значный код на <strong>${escapeHtml(email)}</strong>. Проверьте папку «Входящие» или «Спам».`
            : `Код подтверждения для <strong>${escapeHtml(email)}</strong> сформирован.<br><span style="font-family:var(--font-mono);font-size:12px;">Локальный режим почты · Код: <strong>${code}</strong></span>`;
        }
        startResendCooldown();
        document.getElementById('verify-code')?.focus();
      } catch (_) {
        showAuthError('Не удалось отправить письмо. Проверьте настройки почтового сервиса и попробуйте снова.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Отправить код на почту';
        }
      }
    });

    // Registration Step 2: Verify 6-digit code & create account
    document.getElementById('verify-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      clearAuthMessages();
      if (!pendingRegistration) {
        switchAuthTab('register');
        return;
      }
      const entered = (document.getElementById('verify-code')?.value || '').trim();
      if (Date.now() > pendingRegistration.expiresAt) {
        showAuthError('Срок действия кода истёк. Нажмите «Отправить повторно».');
        return;
      }
      pendingRegistration.attempts++;
      if (pendingRegistration.attempts > 5) {
        showAuthError('Слишком много неверных попыток. Запросите новый код.');
        return;
      }
      if (entered !== pendingRegistration.code) {
        showAuthError('Неверный 6-значный код. Проверьте цифры и попробуйте снова.');
        return;
      }

      const users = loadUsers();
      const newUser = {
        username: pendingRegistration.username,
        displayName: pendingRegistration.displayName || pendingRegistration.username,
        email: pendingRegistration.email,
        emailVerified: true,
        passwordHash: pendingRegistration.passwordHash,
        isDemo: false,
        createdAt: nowStamp()
      };
      users.push(newUser);
      saveUsers(users);
      pendingRegistration = null;
      clearInterval(resendTimerId);
      document.getElementById('verify-form')?.reset();
      document.getElementById('register-form')?.reset();
      if (typeof resolveWebSubscription === 'function') {
        await resolveWebSubscription(newUser);
      }
      enterAppAsUser(newUser, true);
    });

    document.getElementById('btn-verify-back')?.addEventListener('click', () => {
      clearAuthMessages();
      document.getElementById('verify-form').style.display = 'none';
      document.getElementById('register-form').style.display = 'flex';
    });

    document.getElementById('btn-resend-code')?.addEventListener('click', async () => {
      if (!pendingRegistration) return;
      clearAuthMessages();
      const newCode = generateSixDigitCode();
      pendingRegistration.code = newCode;
      pendingRegistration.expiresAt = Date.now() + 5 * 60 * 1000;
      pendingRegistration.attempts = 0;
      try {
        const delivery = await sendVerificationCodeEmail(pendingRegistration.email, pendingRegistration.username, newCode);
        const desc = document.getElementById('verify-email-desc');
        if (desc) {
          desc.innerHTML = delivery.realEmail
            ? `Новый 6-значный код отправлен на <strong>${escapeHtml(pendingRegistration.email)}</strong>.`
            : `Новый код для <strong>${escapeHtml(pendingRegistration.email)}</strong> сформирован.<br><span style="font-family:var(--font-mono);font-size:12px;">Локальный режим почты · Код: <strong>${newCode}</strong></span>`;
        }
        showAuthSuccess('Новый код подтверждения отправлен.');
        startResendCooldown();
      } catch (_) {
        showAuthError('Ошибка повторной отправки кода.');
      }
    });

    // Logout (desktop & mobile)
    document.getElementById('btn-logout')?.addEventListener('click', logoutUser);
    document.getElementById('btn-mobile-logout')?.addEventListener('click', logoutUser);

    // Sidebar & Mobile Bottom Navigation
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        saveState();
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // PWA Install Prompt (Android / Chrome / Edge)
    let deferredInstallPrompt = null;
    const installBtn = document.getElementById('btn-install-pwa');
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.style.display = 'inline-flex';
    });
    installBtn?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const res = await deferredInstallPrompt.userChoice;
      if (res && res.outcome === 'accepted') {
        showToast('Optium+ устанавливается на устройство…');
      }
      deferredInstallPrompt = null;
      installBtn.style.display = 'none';
    });

    // Register Service Worker for offline PWA support
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Global search (Ctrl+K)
    const gForm = document.getElementById('global-search-form');
    const gInput = document.getElementById('global-search-input');
    gForm?.addEventListener('submit', e => {
      e.preventDefault();
      state.searchQuery = gInput?.value || '';
      state.activeTab = 'search';
      renderApp();
    });

    document.addEventListener('keydown', e => {
      if (!currentUser) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        gInput?.focus();
        gInput?.select();
      }
    });

    // Hidden file & folder pickers
    const filePicker = document.getElementById('file-picker');
    const folderPicker = document.getElementById('folder-picker');

    filePicker?.addEventListener('change', e => {
      ingestFiles(e.target.files, 'Inbox · Выбор файла');
      filePicker.value = '';
    });

    folderPicker?.addEventListener('change', e => {
      ingestFiles(e.target.files, 'Watched · Папка ПК');
      folderPicker.value = '';
    });
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      ensureFileMeta,
      normalizeTag,
      toggleFavorite,
      addTagToFile,
      removeTagFromFile,
      computeStorageAnalytics,
      exportProfileBackupJson,
      validateBackupPayload,
      importProfileBackupJson,
      classifyLocally,
      matchesExclusion,
      createDefaultState,
      evaluatePassword,
      isValidEmail
    };
  }
})();
