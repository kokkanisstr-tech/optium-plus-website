/* ==========================================================================
   Optium+ File Manager — Interactive Redesigned Studio & Site Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Translations (RU / KZ / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    ru: {
      nav_workspace: 'Интерфейс',
      nav_workflow: 'Как работает',
      nav_safety: 'Приватность',
      nav_specs: 'Форматы и ИИ',
      nav_download: 'Скачать',
      nav_cta: 'Скачать .exe',
      hero_eyebrow: 'WINDOWS DESKTOP · C# / .NET · LOCAL-FIRST',
      hero_title: 'Порядок в файлах. <em>Локально</em> и без лишнего шума.',
      hero_lead: 'Optium+ File Manager анализирует содержимое документов, исходного кода и сканов прямо на вашем компьютере, раскладывает их по категориям, находит нужный файл обычными словами и защищает от случайных удалений.',
      hero_try: 'Попробовать новый интерфейс',
      hero_github: 'Открыть на GitHub',
      fact_1: 'Облачный ИИ выключен по умолчанию (Off)',
      fact_2: 'Встроенное распознавание текста без сети',
      fact_3: 'Локальный API и интеграция с агентами',
      hero_caption: 'Справочник категорий + пороговый контроль уверенности',
      ws_eyebrow: 'РЕДИЗАЙН ИНТЕРФЕЙСА · ИНТЕРАКТИВНАЯ СТУДИЯ',
      ws_title: 'Новый интерфейс Optium+ — попробуйте прямо в браузере',
      ws_desc: 'Перетащите реальные файлы с компьютера или загрузите демо-набор: браузер вычислит настоящий SHA-256, определит категорию, проверит секреты и даст испытать ИИ-поиск и отмену операций.',
      tab_sorted: 'Обзор · Sorted',
      tab_search: 'ИИ-поиск',
      tab_review: 'На проверку',
      tab_history: 'История',
      tab_api: 'API и MCP',
      st_cloud: 'Облачный ИИ',
      st_autosort: 'Автосортировка',
      btn_add_files: 'Добавить файлы',
      btn_reset_demo: 'Сбросить демо',
      wf_eyebrow: 'БЕЗОПАСНЫЙ КОНВЕЙЕР',
      wf_title: 'Пять шагов — без зависаний и скрытых удалений',
      wf_desc: 'Архитектура разделена на Domain, Application, Infrastructure, Worker и Api. Долгий анализ выполняется в фоне, а любые изменения требуют прозрачных правил или явного подтверждения.',
      step1_t: 'Выбор источника',
      step1_d: 'Наблюдаемые папки, перетаскивание в Inbox или загрузка через локальный REST/MCP.',
      step2_t: 'Сигнатуры и SHA-256',
      step2_d: 'Проверка реального типа по байтам, защита от ZIP-бомб и мгновенный поиск дубликатов без удаления.',
      step3_t: 'Контент и OCR',
      step3_d: 'Извлечение текста PDF/Office, синтаксис кода и встроенный офлайн-OCR для изображений.',
      step4_t: 'Контроль уверенности',
      step4_d: 'При ≥0.85 файл попадает в Sorted. При сомнениях (0.60–0.85 или ниже) — в очередь Review.',
      step5_t: 'История и откат',
      step5_d: 'Каждое действие фиксируется в SQLite с возможностью отмены перемещения и экспорта в CSV.',
      safe_eyebrow: 'ПРИНЦИПЫ OPTIUM+',
      safe_title: 'Приватность и надёжность заложены в фундамент',
      safe_desc: 'Приложение создано для студентов, разработчиков и повседневной работы в Windows, где важны скорость, понятность и полный контроль над данными.',
      p1_tag: 'PRIVACY · LOCAL-FIRST',
      p1_t: 'Ни байта в облако без вашего разрешения',
      p1_d: 'Облачный анализ выключен по умолчанию (Off). Полные локальные пути никогда не отправляются, секрет-фильтр блокирует ключи, токены и пароли, а приватные папки остаются строго локальными.',
      p2_tag: 'SAFETY · ZERO SURPRISES',
      p2_t: 'Файлы не запускаются и не удаляются молча',
      p2_d: 'Принятые файлы никогда не исполняются. Дубликаты по SHA-256 помечаются статусом Duplicate и остаются на месте. Опасные ZIP-архивы с путями «..» или аномальным сжатием изолируются в карантин.',
      p3_tag: 'CLARITY · RU / KZ / EN',
      p3_t: 'Интуитивный интерфейс без сложных настроек',
      p3_d: 'Понятная структура каталогов, предсказуемый справочник CategoryCatalog, сохранение тёмной темы и прозрачные причины каждого решения классификатора.',
      p4_tag: 'AUTOMATION · API & MCP',
      p4_t: 'Готов к работе с ИИ-агентами и скриптами',
      p4_d: 'Локальный loopback HTTP API с разделением read/write токенов, одноразовые ссылки загрузки/скачивания и полноценный MCP-сервер через --mcp-stdio или Streamable HTTP /mcp.',
      sp_eyebrow: 'ТЕХНИЧЕСКАЯ СПЕЦИФИКАЦИЯ',
      sp_title: 'Форматы, пороги решений и провайдеры ИИ',
      sp_desc: 'Честные границы возможностей: если содержимое невозможно извлечь безопасно, Optium+ не угадывает вслепую, а отправляет файл на ручную проверку.',
      sp_k1: 'Исходный код и текст',
      sp_v1: 'Чтение до 250 000 символов. Локальные синтаксические признаки для <code>C#</code>, <code>Python</code>, <code>Java</code>, <code>JS/TS</code>, <code>SQL</code>, <code>C/C++</code>, <code>HTML/CSS</code>.',
      sp_k2: 'PDF и Office',
      sp_v2: 'Безопасное извлечение текста из <code>DOCX</code>, <code>XLSX</code>, <code>PPTX</code> и первых 40 страниц <code>PDF</code> (до 10 страниц без текстового слоя идут в локальный OCR).',
      sp_k3: 'Изображения и OCR',
      sp_v3: '<code>PNG</code>, <code>JPEG</code>, <code>WebP</code>, <code>GIF</code>, <code>BMP</code>, <code>TIFF</code> — встроенный Tesseract OCR <code>eng+rus</code> без сети (до 32 МБ / 12 МП).',
      sp_k4: 'Архивы и медиа',
      sp_v4: '<code>ZIP</code> до 256 МБ проверяется по списку имён без распаковки. Аудио/видео и PE-файлы читаются только по техническим заголовкам.',
      sp_k5: 'Облачные ИИ (опционально)',
      sp_v5: 'Режимы <code>Off</code>, <code>Auto</code> и <code>Compare</code> (сравнение двух провайдеров). Поддержка OpenAI, Gemini и Claude через переменные окружения с месячным лимитом запросов.',
      th_conf: 'Уверенность',
      th_action: 'Решение Optium+',
      td_high: 'Автоматическое перемещение в категорию <code>Sorted/…</code>',
      td_mid: 'Очередь ручной проверки <code>Review</code>',
      td_low: 'Изоляция в <code>Review/Unknown</code> без риска потери',
      td_quar: 'Несовпадение расширения или опасный ZIP → <code>Quarantine</code>',
      dl_eyebrow: 'WINDOWS 10 / 11 X64 · OPEN SOURCE',
      dl_title: 'Установите Optium+ File Manager на свой ПК',
      dl_desc: 'Скачайте исходный код или соберите единый self-contained исполняемый файл для Windows x64. Для встроенного офлайн-OCR требуется Microsoft Visual C++ 2015–2022 Redistributable x64.',
      dl_btn_repo: 'Репозиторий на GitHub',
      footer_copy: 'Разработано Орынбековым Батыржаном (AITU · БК 2503)'
    },
    kz: {
      nav_workspace: 'Интерфейс',
      nav_workflow: 'Қалай жұмыс істейді',
      nav_safety: 'Құпиялық',
      nav_specs: 'Форматтар және ЖИ',
      nav_download: 'Жүктеу',
      nav_cta: '.exe жүктеу',
      hero_eyebrow: 'WINDOWS DESKTOP · C# / .NET · LOCAL-FIRST',
      hero_title: 'Файлдардағы тәртіп. <em>Жергілікті</em> әрі қауіпсіз.',
      hero_lead: 'Optium+ File Manager құжаттар, бастапқы код және сканерленген суреттердің мазмұнын компьютеріңізде талдап, санаттарға бөледі, қарапайым сөзбен іздейді және кездейсоқ жоюдан қорғайды.',
      hero_try: 'Жаңа интерфейсті сынау',
      hero_github: 'GitHub-та ашу',
      fact_1: 'Бұлттық ЖИ әдепкі бойынша өшірулі (Off)',
      fact_2: 'Интернетсіз кіріктірілген OCR мәтін тану',
      fact_3: 'Жергілікті REST API және MCP қолдауы',
      hero_caption: 'Санаттар анықтамалығы + сенімділік шегін бақылау',
      ws_eyebrow: 'ИНТЕРФЕЙС РЕДИЗАЙНЫ · ИНТЕРАКТИВТІ СТУДИЯ',
      ws_title: 'Optium+ жаңа интерфейсі — браузерде дәл қазір тексеріңіз',
      ws_desc: 'Компьютерден нақты файлдарды сүйреп әкеліңіз немесе демо-жинақты қолданыңыз: браузер SHA-256 есептейді, санатты анықтайды және ЖИ-іздеуді көрсетеді.',
      tab_sorted: 'Шолу · Sorted',
      tab_search: 'ЖИ-іздеу',
      tab_review: 'Тексеруге',
      tab_history: 'Тарих',
      tab_api: 'API және MCP',
      st_cloud: 'Бұлттық ЖИ',
      st_autosort: 'Автосұрыптау',
      btn_add_files: 'Файл қосу',
      btn_reset_demo: 'Демоны қалпына келтіру',
      wf_eyebrow: 'ҚАУІПСІЗ КОНВЕЙЕР',
      wf_title: 'Бес қадам — жүйені баяулатпай және жасырын жоюсыз',
      wf_desc: 'Архитектура Domain, Application, Infrastructure, Worker және Api бөліктеріне бөлінген. Ұзақ талдау кезінде интерфейс қатып қалмайды.',
      step1_t: 'Қалтаны таңдау',
      step1_d: 'Бақыланатын қалталар, Inbox-қа сүйреу немесе жергілікті REST/MCP арқылы жүктеу.',
      step2_t: 'Сигнатура және SHA-256',
      step2_d: 'Байт бойынша нақты типті тексеру, ZIP-бомбадан қорғау және дубликаттарды анықтау.',
      step3_t: 'Мазмұн және OCR',
      step3_d: 'PDF/Office мәтінін оқу, код синтаксисін тану және суреттер үшін офлайн-OCR.',
      step4_t: 'Сенімділік бақылауы',
      step4_d: '≥0.85 болса Sorted-қа өтеді. Күмәнді файлдар (0.60–0.85) Review кезегіне түседі.',
      step5_t: 'Тарих және қайтару',
      step5_d: 'Барлық әрекет SQLite журналында сақталады, жылжытуды кері қайтаруға болады.',
      safe_eyebrow: 'OPTIUM+ ҚАҒИДАТТАРЫ',
      safe_title: 'Құпиялық пен тұрақтылық — басты негіз',
      safe_desc: 'Windows компьютерінің жадын тиімді басқарғысы келетін студенттер мен мамандарға арналған.',
      p1_tag: 'ҚҰПИЯЛЫҚ · LOCAL-FIRST',
      p1_t: 'Рұқсатсыз бірде-бір байт сыртқа кетпейді',
      p1_d: 'Бұлттық талдау әдепкі бойынша өшірулі (Off). Толық жолдар жіберілмейді, құпия сүзгісі кілттер мен құпиясөздерді бұғаттайды.',
      p2_tag: 'ҚАУІПСІЗДІК · ZERO SURPRISES',
      p2_t: 'Файлдар өздігінен іске қосылмайды және жойылмайды',
      p2_d: 'SHA-256 дубликаттары жойылмай орнында қалады. Қауіпті ZIP-мұрағаттар карантинге оқшауланады.',
      p3_tag: 'ТҮСІНІКТІЛІК · RU / KZ / EN',
      p3_t: 'Қазақша, орысша және ағылшынша ыңғайлы интерфейс',
      p3_d: 'Нақты CategoryCatalog құрылымы, қараңғы тақырыпты сақтау және әр шешімнің ашық түсіндірмесі.',
      p4_tag: 'АВТОМАТТАНДЫРУ · API & MCP',
      p4_t: 'ЖИ-агенттер мен скрипттерге толық дайын',
      p4_d: 'Read/write токендері бар жергілікті HTTP API және --mcp-stdio / Streamable HTTP /mcp сервері.',
      sp_eyebrow: 'ТЕХНИКАЛЫҚ СИПАТТАМА',
      sp_title: 'Форматтар, шешім шектері және ЖИ провайдерлері',
      sp_desc: 'Қауіпсіз оқылмайтын бинарлық файлдар болжанбайды — қолмен тексеруге жіберіледі.',
      sp_k1: 'Бастапқы код және мәтін',
      sp_v1: '250 000 таңбаға дейін оқу. <code>C#</code>, <code>Python</code>, <code>Java</code>, <code>JS/TS</code>, <code>SQL</code>, <code>HTML/CSS</code> синтаксисін анықтау.',
      sp_k2: 'PDF және Office',
      sp_v2: '<code>DOCX</code>, <code>XLSX</code>, <code>PPTX</code> және <code>PDF</code> алғашқы 40 бетінен мәтін алу (мәтінсіз 10 бетке дейін локалды OCR).',
      sp_k3: 'Суреттер және OCR',
      sp_v3: '<code>PNG</code>, <code>JPEG</code>, <code>WebP</code>, <code>GIF</code>, <code>BMP</code>, <code>TIFF</code> — интернетсіз Tesseract OCR <code>eng+rus</code>.',
      sp_k4: 'Мұрағаттар және медиа',
      sp_v4: '256 МБ дейінгі <code>ZIP</code> файлдары ашылмай атаулар тізімі бойынша тексеріледі.',
      sp_k5: 'Бұлттық ЖИ (қосымша)',
      sp_v5: '<code>Off</code>, <code>Auto</code> және <code>Compare</code> режимдері. OpenAI, Gemini, Claude қолдауы және айлық лимит.',
      th_conf: 'Сенімділік',
      th_action: 'Optium+ шешімі',
      td_high: '<code>Sorted/…</code> санатына автоматты жылжыту',
      td_mid: '<code>Review</code> қолмен тексеру кезегі',
      td_low: 'Жоғалту тәуекелінсіз <code>Review/Unknown</code> ішіне сақтау',
      td_quar: 'Кеңейтім сәйкессіздігі немесе қауіпті ZIP → <code>Quarantine</code>',
      dl_eyebrow: 'WINDOWS 10 / 11 X64 · OPEN SOURCE',
      dl_title: 'Optium+ File Manager-ді компьютеріңізге орнатыңыз',
      dl_desc: 'Бастапқы кодты жүктеп алыңыз немесе Windows x64 үшін бірыңғай self-contained файл жинаңыз.',
      dl_btn_repo: 'GitHub репозиторийі',
      footer_copy: 'Авторы: Орынбеков Батыржан (AITU · БК 2503)'
    },
    en: {
      nav_workspace: 'Interface',
      nav_workflow: 'How it works',
      nav_safety: 'Privacy',
      nav_specs: 'Formats & AI',
      nav_download: 'Download',
      nav_cta: 'Download .exe',
      hero_eyebrow: 'WINDOWS DESKTOP · C# / .NET · LOCAL-FIRST',
      hero_title: 'Calm order for your files. <em>Local</em> and deliberate.',
      hero_lead: 'Optium+ File Manager inspects documents, source code, and scanned images directly on your Windows PC — organizing them by content, searching in plain language, and preventing accidental deletion.',
      hero_try: 'Try the redesigned interface',
      hero_github: 'View on GitHub',
      fact_1: 'Cloud AI stays Off by default',
      fact_2: 'Built-in offline OCR (eng+rus)',
      fact_3: 'Loopback REST API & MCP server',
      hero_caption: 'Fixed CategoryCatalog + confidence-gated routing',
      ws_eyebrow: 'INTERFACE REDESIGN · INTERACTIVE STUDIO',
      ws_title: 'The new Optium+ workspace — try it live in your browser',
      ws_desc: 'Drop real files from your computer or explore the preloaded set: the browser computes real SHA-256 hashes, classifies content, runs secret checks, and lets you test natural-language search and undo.',
      tab_sorted: 'Browse · Sorted',
      tab_search: 'AI Search',
      tab_review: 'Review Queue',
      tab_history: 'History',
      tab_api: 'API & MCP',
      st_cloud: 'Cloud AI',
      st_autosort: 'Auto-sort',
      btn_add_files: 'Add files',
      btn_reset_demo: 'Reset demo',
      wf_eyebrow: 'SAFE PIPELINE',
      wf_title: 'Five clear stages — responsive UI, zero silent deletes',
      wf_desc: 'Cleanly layered across Domain, Application, Infrastructure, Worker, and Api. Heavy scans run asynchronously while every move remains transparent and reversible.',
      step1_t: 'Select source',
      step1_d: 'Watched folders, drag-and-drop into Inbox, or uploads via local REST/MCP.',
      step2_t: 'Signatures & SHA-256',
      step2_d: 'Magic-byte format checks, ZIP-bomb protection, and non-destructive duplicate detection.',
      step3_t: 'Content & OCR',
      step3_d: 'Safe PDF/Office text extraction, code syntax heuristics, and built-in offline OCR.',
      step4_t: 'Confidence gating',
      step4_d: '≥0.85 moves to Sorted. Uncertain items (0.60–0.85 or below) wait in Review.',
      step5_t: 'History & rollback',
      step5_d: 'SQLite audit log with one-click undo move and CSV export.',
      safe_eyebrow: 'OPTIUM+ PRINCIPLES',
      safe_title: 'Privacy and safety engineered into the core',
      safe_desc: 'Built for students, developers, and everyday Windows users who want speed, clarity, and total ownership of their files.',
      p1_tag: 'PRIVACY · LOCAL-FIRST',
      p1_t: 'Nothing leaves your machine without consent',
      p1_d: 'Cloud analysis defaults to Off. Full local paths are never uploaded, a secret filter blocks API keys and passwords, and private folders stay strictly local.',
      p2_tag: 'SAFETY · ZERO SURPRISES',
      p2_t: 'Files are never executed or silently deleted',
      p2_d: 'Incoming files are never run. SHA-256 duplicates are flagged as Duplicate and left untouched. Path-traversal or high-ratio ZIPs are quarantined.',
      p3_tag: 'CLARITY · RU / KZ / EN',
      p3_t: 'Intuitive experience without cluttered menus',
      p3_d: 'Predictable CategoryCatalog paths, persistent Dark Theme, and transparent reasoning for every classification score.',
      p4_tag: 'AUTOMATION · API & MCP',
      p4_t: 'Ready for AI agents and local scripts',
      p4_d: 'Loopback-only HTTP API with scoped read/write tokens, one-time upload/download tickets, and MCP via --mcp-stdio or Streamable HTTP /mcp.',
      sp_eyebrow: 'TECHNICAL SPECIFICATION',
      sp_title: 'Supported formats, thresholds, and AI providers',
      sp_desc: 'Honest boundaries: when content cannot be safely extracted, Optium+ routes the file to manual review instead of guessing.',
      sp_k1: 'Source code & text',
      sp_v1: 'Reads up to 250,000 chars. Local syntax detection for <code>C#</code>, <code>Python</code>, <code>Java</code>, <code>JS/TS</code>, <code>SQL</code>, <code>C/C++</code>, <code>HTML/CSS</code>.',
      sp_k2: 'PDF & Office',
      sp_v2: 'Safe XML text extraction for <code>DOCX</code>, <code>XLSX</code>, <code>PPTX</code> and first 40 pages of <code>PDF</code> (up to 10 image-only pages go to local OCR).',
      sp_k3: 'Images & OCR',
      sp_v3: '<code>PNG</code>, <code>JPEG</code>, <code>WebP</code>, <code>GIF</code>, <code>BMP</code>, <code>TIFF</code> — built-in offline Tesseract OCR <code>eng+rus</code> (up to 32 MB / 12 MP).',
      sp_k4: 'Archives & media',
      sp_v4: '<code>ZIP</code> up to 256 MB inspected by entry list without extracting. Media and PE binaries expose header metadata only.',
      sp_k5: 'Cloud AI (optional)',
      sp_v5: '<code>Off</code>, <code>Auto</code>, and <code>Compare</code> (dual-provider consensus). Supports OpenAI, Gemini, and Claude via env vars with monthly request caps.',
      th_conf: 'Confidence',
      th_action: 'Optium+ Action',
      td_high: 'Automatically move into <code>Sorted/…</code>',
      td_mid: 'Send to manual <code>Review</code> queue',
      td_low: 'Hold safely in <code>Review/Unknown</code>',
      td_quar: 'Extension mismatch or unsafe ZIP → <code>Quarantine</code>',
      dl_eyebrow: 'WINDOWS 10 / 11 X64 · OPEN SOURCE',
      dl_title: 'Install Optium+ File Manager on your PC',
      dl_desc: 'Clone the repository or publish a single-file self-contained Windows x64 binary. Offline OCR requires Microsoft Visual C++ 2015–2022 Redistributable x64.',
      dl_btn_repo: 'GitHub Repository',
      footer_copy: 'Created by Batyrzhan Orynbekov (AITU · BK 2503)'
    }
  };

  /* ------------------------------------------------------------------------
     2. Initial Demo Dataset (mirrors real Optium+ scenarios)
     ------------------------------------------------------------------------ */
  function createInitialFiles() {
    return [
      {
        id: 'f1',
        name: 'MatrixSolver.cs',
        category: 'Programming/CSharp',
        topGroup: 'Programming',
        status: 'Sorted',
        confidence: 0.96,
        size: 4820,
        source: 'Watched · Downloads',
        sha256: '8f3c91a4d7e201b56a92f4183d0c91e7a2b5f8c1d4e6a9012b3c4d5e6f7a8b9c',
        reason: 'Синтаксис C#: namespace, public static class, double[,]',
        snippet: 'namespace Optium.MathCore;\n\npublic static class MatrixSolver {\n    // Математический модуль на C#: решение СЛАУ методом Гаусса\n    public static double[] SolveGaussian(double[,] a, double[] b) { ... }\n}',
        time: '12:04'
      },
      {
        id: 'f2',
        name: 'students_queries.sql',
        category: 'Programming/SQL',
        topGroup: 'Programming',
        status: 'Sorted',
        confidence: 0.94,
        size: 2340,
        source: 'Inbox · Drop',
        sha256: '2d7e4a19b08c3f61e25a94c71d8f3b02a6e9c41f7b2d5a809c3e1f4a6b8d0e2f',
        reason: 'SQL-запросы: SELECT, JOIN, GROUP BY, students',
        snippet: '-- SQL запросы про студентов (успеваемость и группы БК 2503)\nSELECT s.full_name, g.code, AVG(m.score) AS gpa\nFROM students s\nJOIN marks m ON m.student_id = s.id\nGROUP BY s.id ORDER BY gpa DESC;',
        time: '12:06'
      },
      {
        id: 'f3',
        name: 'timetable_scan_2026.png',
        category: 'Images/Scans',
        topGroup: 'Images',
        status: 'Sorted',
        confidence: 0.91,
        size: 1428000,
        source: 'Watched · Desktop',
        sha256: 'c49a12e8f5b370d61a8e2c94f0b7d315e8a4c62f9d1b3e705a2c4f8e1b6d9a03',
        reason: 'Локальный OCR (eng+rus): обнаружен текст «Расписание занятий»',
        snippet: '[OCR eng+rus · 1840×1240 PNG]\nСкан расписания занятий — 2 семестр, AITU 2503\nПн 09:00 — Архитектура ПО (ауд. C1.2.244)\nВт 11:00 — Базы данных SQL (ауд. C1.3.112)',
        time: '12:09'
      },
      {
        id: 'f4',
        name: 'data_pipeline.py',
        category: 'Programming/Python',
        topGroup: 'Programming',
        status: 'Sorted',
        confidence: 0.95,
        size: 6150,
        source: 'Watched · Downloads',
        sha256: '5a1b8e3c7d2f9046b1c8e5a2f7d4039e6b1a8c5d2f7e4091b3c6d8e2f5a7b9c1',
        reason: 'Синтаксис Python: import pathlib, def normalize_records',
        snippet: 'import pathlib\nimport hashlib\n\ndef normalize_records(rows: list[dict]) -> list[dict]:\n    """Очистка таблицы перед экспортом CSV и анализом."""\n    return [r for r in rows if r.get("status") != "deleted"]',
        time: '12:12'
      },
      {
        id: 'f5',
        name: 'Optium_Practical_Report_4.docx',
        category: 'Documents/Study',
        topGroup: 'Documents',
        status: 'Sorted',
        confidence: 0.89,
        size: 25900,
        source: 'Inbox · Drop',
        sha256: '9e2d4f6a8b1c3057d9e2f4a6b8c13057e9f2a4b6c8d10357f9a2b4c6d8e10359',
        reason: 'Office Open XML: обнаружены учебные термины и структура отчёта',
        snippet: 'Практическая работа №4 — Optium+ File Manager\nЦель: проверка локального классификатора, очереди Review и отката операций в SQLite.',
        time: '12:15'
      },
      {
        id: 'f6',
        name: 'release_assets_v2.zip',
        category: 'Archives',
        topGroup: 'Archives',
        status: 'Sorted',
        confidence: 0.93,
        size: 4820000,
        source: 'Watched · Downloads',
        sha256: '3b7c1e5a9d2f4068b1c3e5a7d9f20468c1e3a5b7d9f20468a1c3e5b7d9f20461',
        reason: 'Безопасный ZIP (14 записей, без path traversal, норм. сжатие)',
        snippet: '[ZIP безопасный список имён — без распаковки]\n• README.md\n• docs/USER_GUIDE.md\n• third_party/THIRD_PARTY_NOTICES.md\n• OptiumPlusFileManager.ico',
        time: '12:18'
      },
      {
        id: 'f7',
        name: 'draft_notes_mixed.txt',
        category: 'Documents/Other',
        topGroup: 'Documents',
        status: 'Review',
        confidence: 0.72,
        size: 1120,
        source: 'Watched · Downloads',
        sha256: '7c4e8a2b6d0f1359a3c5e7b9d1f30579c2e4a6b8d0f21468a4c6e8b0d2f41682',
        reason: 'Средняя уверенность (0.72): смешанные заметки без чёткой рубрики',
        snippet: 'Идеи для презентации, список покупок и пара ссылок на документацию .NET 8.',
        time: '12:20'
      },
      {
        id: 'f8',
        name: 'suspicious_export.zip',
        category: 'Quarantine',
        topGroup: 'Quarantine',
        status: 'Quarantine',
        confidence: 0.18,
        size: 980400,
        source: 'Inbox · REST API',
        sha256: '1f9e8d7c6b5a43210fedcba9876543210abcdef1234567890abcdef123456789',
        reason: 'Заблокировано: путь «../../Windows/system.ini» в заголовке ZIP',
        snippet: '[Quarantine · Не распаковывалось]\nОбнаружена попытка Path Traversal (..) в структуре архива. Файл изолирован.',
        time: '12:22'
      }
    ];
  }

  /* ------------------------------------------------------------------------
     3. Application State
     ------------------------------------------------------------------------ */
  let state = {
    lang: localStorage.getItem('optium_lang') || 'ru',
    theme: localStorage.getItem('optium_theme') || 'light',
    activeTab: 'sorted',
    selectedCategory: 'All',
    selectedFileId: 'f1',
    searchQuery: '',
    autoSort: true,
    files: createInitialFiles(),
    history: []
  };

  function seedHistory() {
    state.history = state.files.map((f, idx) => ({
      id: 'h_' + idx + '_' + f.id,
      fileId: f.id,
      fileName: f.name,
      target: f.status === 'Sorted' ? `Sorted/${f.category}` : f.status,
      status: f.status,
      confidence: f.confidence,
      source: f.source,
      time: f.time,
      undone: false
    })).reverse();
  }
  seedHistory();

  /* ------------------------------------------------------------------------
     4. Utilities (SHA-256, Formatting, Toast, Local Classifier)
     ------------------------------------------------------------------------ */
  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  async function computeSha256(file) {
    const buffer = await file.arrayBuffer();
    if (window.crypto && window.crypto.subtle) {
      const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
      return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return 'local-' + file.size + '-' + Date.now().toString(16);
  }

  function hasSecretPattern(text) {
    return /(sk-[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----|ghp_[a-zA-Z0-9]{20,})/i.test(text);
  }

  function classifyFileLocally(file, textContent) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const lower = file.name.toLowerCase();
    const secretBlocked = textContent ? hasSecretPattern(textContent) : false;

    let category = 'Review/Unknown';
    let topGroup = 'Review';
    let confidence = 0.52;
    let reason = 'Недостаточно признаков — отправлено в Review/Unknown';

    if (['cs'].includes(ext) || /\bnamespace\b|\bpublic\s+class\b/.test(textContent)) {
      category = 'Programming/CSharp'; topGroup = 'Programming'; confidence = 0.95;
      reason = 'Синтаксические признаки C# (.cs)';
    } else if (['py'].includes(ext) || /\bdef\s+\w+\(.*\):/.test(textContent)) {
      category = 'Programming/Python'; topGroup = 'Programming'; confidence = 0.94;
      reason = 'Синтаксические признаки Python (.py)';
    } else if (['sql'].includes(ext) || /\bSELECT\b.+\bFROM\b/i.test(textContent)) {
      category = 'Programming/SQL'; topGroup = 'Programming'; confidence = 0.93;
      reason = 'SQL-запросы и ключевые слова';
    } else if (['js', 'ts', 'jsx', 'tsx', 'html', 'css', 'json', 'java', 'cpp', 'c'].includes(ext)) {
      const map = { js: 'JavaScript', ts: 'TypeScript', html: 'HTML', css: 'CSS', java: 'Java', cpp: 'CPP', c: 'C', json: 'OtherCode' };
      category = 'Programming/' + (map[ext] || 'OtherCode');
      topGroup = 'Programming';
      confidence = 0.91;
      reason = `Исходный код (${ext.toUpperCase()})`;
    } else if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp'].includes(ext)) {
      category = lower.includes('scan') || lower.includes('скан') ? 'Images/Scans' : (lower.includes('screen') ? 'Images/Screenshots' : 'Images/Photos');
      topGroup = 'Images';
      confidence = 0.90;
      reason = 'Заголовок изображения + готовность к локальному OCR (eng+rus)';
    } else if (['pdf', 'docx', 'xlsx', 'pptx', 'md', 'txt'].includes(ext)) {
      category = /report|отчет|практик|study|лекц/i.test(lower + ' ' + textContent) ? 'Documents/Study' : 'Documents/Work';
      topGroup = 'Documents';
      confidence = textContent.length > 40 ? 0.88 : 0.74;
      reason = confidence >= 0.85 ? 'Текстовый документ — уверенная классификация' : 'Короткий документ — рекомендована ручная проверка';
    } else if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
      category = 'Archives'; topGroup = 'Archives'; confidence = 0.92;
      reason = 'Сигнатура архива (проверка без распаковки)';
    } else if (['mp3', 'wav', 'flac', 'ogg'].includes(ext)) {
      category = 'Audio'; topGroup = 'Media'; confidence = 0.91;
      reason = 'Аудио-контейнер (технические метаданные)';
    } else if (['mp4', 'mkv', 'avi'].includes(ext)) {
      category = 'Video'; topGroup = 'Media'; confidence = 0.91;
      reason = 'Видео-контейнер (технические метаданные)';
    }

    if (secretBlocked) {
      reason += ' · Секрет-фильтр: облачная отправка заблокирована';
    }

    let status = 'Review';
    if (!state.autoSort) {
      status = 'Review';
      reason = 'Автосортировка выключена — ожидает подтверждения';
    } else if (confidence >= 0.85) {
      status = 'Sorted';
    } else {
      status = 'Review';
    }

    return { category, topGroup, confidence, status, reason, secretBlocked };
  }

  async function ingestBrowserFiles(fileList) {
    if (!fileList || !fileList.length) return;
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    let addedCount = 0;

    for (const file of Array.from(fileList)) {
      const sha256 = await computeSha256(file);
      const duplicate = state.files.find(f => f.sha256 === sha256);

      if (duplicate) {
        state.history.unshift({
          id: 'h_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
          fileId: duplicate.id,
          fileName: file.name,
          target: 'Оставлен на месте (Duplicate)',
          status: 'Duplicate',
          confidence: 1.0,
          source: 'Inbox · Drop',
          time: timeStr,
          undone: false
        });
        showToast(`Дубликат по SHA-256: ${file.name} не удалён`);
        continue;
      }

      let textContent = '';
      if (file.size < 300000 && /^(text\/|application\/(json|javascript|xml))/.test(file.type) || /\.(cs|py|sql|js|ts|html|css|md|txt|json|xml|csv)$/i.test(file.name)) {
        try {
          textContent = (await file.text()).slice(0, 4000);
        } catch (_) {
          textContent = '';
        }
      }

      const res = classifyFileLocally(file, textContent);
      const newItem = {
        id: 'f_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
        name: file.name,
        category: res.category,
        topGroup: res.topGroup,
        status: res.status,
        confidence: res.confidence,
        size: file.size,
        source: 'Inbox · Drop',
        sha256,
        reason: res.reason,
        snippet: textContent
          ? textContent.slice(0, 420)
          : `[Бинарный файл · ${formatBytes(file.size)}]\nПроверено локально без запуска. SHA-256 вычислен в браузере.`,
        time: timeStr
      };

      state.files.unshift(newItem);
      state.history.unshift({
        id: 'h_' + Date.now() + '_' + Math.random().toString(16).slice(2, 6),
        fileId: newItem.id,
        fileName: newItem.name,
        target: newItem.status === 'Sorted' ? `Sorted/${newItem.category}` : newItem.status,
        status: newItem.status,
        confidence: newItem.confidence,
        source: newItem.source,
        time: timeStr,
        undone: false
      });

      state.selectedFileId = newItem.id;
      addedCount++;
    }

    if (addedCount > 0) {
      showToast(`Обработано файлов: ${addedCount} (SHA-256 + локальный анализ)`);
    }
    renderStudio();
  }

  /* ------------------------------------------------------------------------
     5. Renderers for Studio Views
     ------------------------------------------------------------------------ */
  function confClass(c) {
    if (c >= 0.85) return 'conf-high';
    if (c >= 0.60) return 'conf-mid';
    return 'conf-low';
  }

  function confColor(c) {
    if (c >= 0.85) return 'var(--sage)';
    if (c >= 0.60) return 'var(--amber)';
    return 'var(--danger)';
  }

  function updateCounters() {
    const sorted = state.files.filter(f => f.status === 'Sorted');
    const review = state.files.filter(f => f.status === 'Review' || f.status === 'Quarantine');
    const elS = document.getElementById('count-sorted');
    const elR = document.getElementById('count-review');
    const elH = document.getElementById('count-history');
    if (elS) elS.textContent = sorted.length;
    if (elR) elR.textContent = review.length;
    if (elH) elH.textContent = state.history.length;
  }

  function renderSortedView(container) {
    const sortedFiles = state.files.filter(f => f.status === 'Sorted');
    const groups = ['All', ...Array.from(new Set(sortedFiles.map(f => f.topGroup)))];
    const filtered = state.selectedCategory === 'All'
      ? sortedFiles
      : sortedFiles.filter(f => f.topGroup === state.selectedCategory);

    let selected = filtered.find(f => f.id === state.selectedFileId) || filtered[0] || null;
    if (selected) state.selectedFileId = selected.id;

    container.innerHTML = `
      <div class="dropzone" id="studio-dropzone">
        <div class="dropzone-info">
          <div class="dropzone-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <div>
            <div class="dropzone-title">Перетащите файлы сюда (Inbox · локальный анализ)</div>
            <div class="dropzone-sub">Вычисляется реальный SHA-256 в браузере, файлы никуда не отправляются.</div>
          </div>
        </div>
        <div class="dropzone-actions">
          <button type="button" class="btn btn-primary btn-sm" id="dz-pick-btn">Выбрать с диска</button>
        </div>
      </div>

      <div class="filter-strip" id="category-filters">
        ${groups.map(g => `
          <button type="button" class="filter-chip ${state.selectedCategory === g ? 'active' : ''}" data-cat="${escapeHtml(g)}">
            ${g === 'All' ? 'Все категории (' + sortedFiles.length + ')' : escapeHtml(g)}
          </button>
        `).join('')}
      </div>

      <div class="workspace-split">
        <div class="file-list" id="sorted-file-list">
          ${filtered.length ? filtered.map(f => `
            <div class="file-row ${selected && selected.id === f.id ? 'selected' : ''}" data-file-id="${f.id}">
              <div style="min-width:0;">
                <div class="file-name">${escapeHtml(f.name)}</div>
                <div class="file-path">Sorted/${escapeHtml(f.category)}</div>
              </div>
              <span class="confidence-pill ${confClass(f.confidence)}">${f.confidence.toFixed(2)}</span>
              <span class="file-size">${formatBytes(f.size)}</span>
            </div>
          `).join('') : '<div style="padding:28px;text-align:center;color:var(--ink-muted);">В этой категории пока нет файлов.</div>'}
        </div>

        <div class="inspector">
          ${selected ? `
            <div class="inspector-head">
              <div>
                <div class="inspector-title">${escapeHtml(selected.name)}</div>
                <div class="file-path">Sorted/${escapeHtml(selected.category)}</div>
              </div>
              <span class="confidence-pill ${confClass(selected.confidence)}">${Math.round(selected.confidence * 100)}%</span>
            </div>

            <div class="confidence-bar-wrap">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-muted);">
                <span>Уверенность классификатора</span>
                <span style="font-family:var(--font-mono);">${selected.confidence.toFixed(2)} / 1.00</span>
              </div>
              <div class="confidence-bar-track">
                <div class="confidence-bar-fill" style="width:${Math.round(selected.confidence * 100)}%;background:${confColor(selected.confidence)};"></div>
              </div>
            </div>

            <div class="inspector-meta">
              <div>
                <div class="meta-label">Источник</div>
                <div class="meta-value">${escapeHtml(selected.source)}</div>
              </div>
              <div>
                <div class="meta-label">Размер</div>
                <div class="meta-value">${formatBytes(selected.size)}</div>
              </div>
              <div style="grid-column:1 / -1;">
                <div class="meta-label">SHA-256</div>
                <div class="meta-value">${escapeHtml(selected.sha256.slice(0, 32))}…</div>
              </div>
              <div style="grid-column:1 / -1;">
                <div class="meta-label">Причина решения</div>
                <div style="font-size:12.5px;color:var(--ink-secondary);">${escapeHtml(selected.reason)}</div>
              </div>
            </div>

            <div>
              <div class="meta-label" style="margin-bottom:6px;">Извлечённый фрагмент / OCR</div>
              <div class="snippet-box">${escapeHtml(selected.snippet)}</div>
            </div>
          ` : '<div style="color:var(--ink-muted);font-size:13.5px;">Выберите файл слева для просмотра метаданных и SHA-256.</div>'}
        </div>
      </div>
    `;

    // Wire dropzone & filters
    const dz = document.getElementById('studio-dropzone');
    const pickBtn = document.getElementById('dz-pick-btn');
    const fileInput = document.getElementById('real-file-input');
    if (pickBtn && fileInput) {
      pickBtn.addEventListener('click', () => fileInput.click());
    }
    if (dz) {
      ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => {
        e.preventDefault();
        dz.classList.add('dragover');
      }));
      ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => {
        e.preventDefault();
        dz.classList.remove('dragover');
      }));
      dz.addEventListener('drop', e => {
        if (e.dataTransfer && e.dataTransfer.files) {
          ingestBrowserFiles(e.dataTransfer.files);
        }
      });
    }

    container.querySelectorAll('#category-filters .filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedCategory = btn.dataset.cat;
        renderStudio();
      });
    });

    container.querySelectorAll('#sorted-file-list .file-row').forEach(row => {
      row.addEventListener('click', () => {
        state.selectedFileId = row.dataset.fileId;
        renderStudio();
      });
    });
  }

  function renderSearchView(container) {
    const q = state.searchQuery.trim();
    const sortedFiles = state.files.filter(f => f.status === 'Sorted');

    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const results = tokens.length ? sortedFiles.map(f => {
      const hay = `${f.name} ${f.category} ${f.reason} ${f.snippet}`.toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (f.category.toLowerCase().includes(t)) score += 3;
        if (f.name.toLowerCase().includes(t)) score += 3;
        if (hay.includes(t)) score += 2;
        if (t === 'c#' && f.category.toLowerCase().includes('csharp')) score += 5;
        if (t.startsWith('мат') && hay.includes('мат')) score += 3;
        if (t.startsWith('студ') && hay.includes('студ')) score += 3;
        if (t.startsWith('распис') && hay.includes('распис')) score += 4;
      }
      return { file: f, score };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score) : [];

    container.innerHTML = `
      <form class="search-bar-box" id="ai-search-form">
        <input type="text" class="search-input" id="ai-search-input" value="${escapeHtml(q)}" placeholder="Опишите файл обычными словами, например: математический модуль на C#">
        <button type="submit" class="btn btn-primary" id="ai-search-submit">Найти файл</button>
      </form>

      <div class="search-hints">
        <span>Примеры запросов:</span>
        <button type="button" class="hint-chip" data-q="математический модуль на C#">математический модуль на C#</button>
        <button type="button" class="hint-chip" data-q="SQL запросы про студентов">SQL запросы про студентов</button>
        <button type="button" class="hint-chip" data-q="скан расписания">скан расписания</button>
        <button type="button" class="hint-chip" data-q="практическая работа отчет">практическая работа отчёт</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        ${!q ? `
          <div style="padding:36px 20px;text-align:center;border:1px solid var(--border);border-radius:var(--r-md);color:var(--ink-muted);background:var(--bg);">
            Поиск проверяет только существующие файлы в <code>Sorted</code> с приоритетом языковых папок (например, <code>Programming/CSharp</code>) и использует кэшированный текст и локальный OCR.
          </div>
        ` : results.length ? results.map(({ file, score }) => `
          <div class="search-result-card">
            <div class="search-result-top">
              <div>
                <div class="file-name">${escapeHtml(file.name)}</div>
                <div class="file-path">Sorted/${escapeHtml(file.category)} · ${formatBytes(file.size)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="confidence-pill conf-high">Совпадение · ${Math.min(99, 68 + score * 4)}%</span>
                <button type="button" class="btn btn-secondary btn-sm" data-open-id="${file.id}">Открыть в Обзоре</button>
              </div>
            </div>
            <div class="snippet-box" style="max-height:92px;">${escapeHtml(file.snippet)}</div>
          </div>
        `).join('') : `
          <div style="padding:32px 20px;text-align:center;border:1px solid var(--border);border-radius:var(--r-md);color:var(--ink-secondary);background:var(--bg);">
            По запросу «<strong>${escapeHtml(q)}</strong>» совпадений в <code>Sorted</code> не найдено.
          </div>
        `}
      </div>
    `;

    const form = document.getElementById('ai-search-form');
    const input = document.getElementById('ai-search-input');
    if (form && input) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        state.searchQuery = input.value;
        renderStudio();
      });
    }

    container.querySelectorAll('.hint-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.searchQuery = btn.dataset.q;
        renderStudio();
      });
    });

    container.querySelectorAll('[data-open-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedFileId = btn.dataset.openId;
        state.selectedCategory = 'All';
        state.activeTab = 'sorted';
        renderStudio();
      });
    });
  }

  function renderReviewView(container) {
    const queue = state.files.filter(f => f.status === 'Review' || f.status === 'Quarantine');

    container.innerHTML = `
      <div style="font-size:13.5px;color:var(--ink-secondary);">
        Файлы с уверенностью ниже <code>0.85</code> или подозрительной структурой архива никогда не перемещаются молча — вы сами подтверждаете их судьбу.
      </div>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Файл</th>
              <th>Статус</th>
              <th>Уверенность</th>
              <th>Причина</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody>
            ${queue.length ? queue.map(f => `
              <tr>
                <td>
                  <div class="file-name">${escapeHtml(f.name)}</div>
                  <div class="file-path">${formatBytes(f.size)} · ${escapeHtml(f.source)}</div>
                </td>
                <td><span class="confidence-pill ${f.status === 'Quarantine' ? 'conf-low' : 'conf-mid'}">${escapeHtml(f.status)}</span></td>
                <td><span class="confidence-pill ${confClass(f.confidence)}">${f.confidence.toFixed(2)}</span></td>
                <td style="max-width:280px;color:var(--ink-secondary);">${escapeHtml(f.reason)}</td>
                <td>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" data-approve-id="${f.id}">В Sorted</button>
                    ${f.status !== 'Quarantine' ? `<button type="button" class="btn btn-ghost btn-sm" data-quar-id="${f.id}">В карантин</button>` : ''}
                  </div>
                </td>
              </tr>
            `).join('') : `
              <tr><td colspan="5" style="text-align:center;padding:30px;color:var(--ink-muted);">Очередь проверки пуста — все файлы разобраны.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll('[data-approve-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = state.files.find(x => x.id === btn.dataset.approveId);
        if (!f) return;
        f.status = 'Sorted';
        if (f.category === 'Quarantine' || f.category === 'Review/Unknown') {
          f.category = 'Documents/Other';
          f.topGroup = 'Documents';
        }
        f.confidence = Math.max(f.confidence, 0.90);
        state.history.unshift({
          id: 'h_' + Date.now(),
          fileId: f.id,
          fileName: f.name,
          target: `Sorted/${f.category}`,
          status: 'Sorted',
          confidence: f.confidence,
          source: 'Ручное подтверждение',
          time: new Date().toTimeString().slice(0, 5),
          undone: false
        });
        showToast(`Подтверждено: ${f.name} → Sorted/${f.category}`);
        renderStudio();
      });
    });

    container.querySelectorAll('[data-quar-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = state.files.find(x => x.id === btn.dataset.quarId);
        if (!f) return;
        f.status = 'Quarantine';
        f.category = 'Quarantine';
        showToast(`${f.name} помещён в Quarantine`);
        renderStudio();
      });
    });
  }

  function renderHistoryView(container) {
    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="font-size:13.5px;color:var(--ink-secondary);">
          Журнал операций SQLite. Любое перемещение можно безопасно откатить в исходную папку или <code>Inbox</code>.
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-export-csv">Экспорт CSV</button>
      </div>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Время</th>
              <th>Файл</th>
              <th>Назначение</th>
              <th>Статус</th>
              <th>Откат</th>
            </tr>
          </thead>
          <tbody>
            ${state.history.map(h => `
              <tr style="${h.undone ? 'opacity:0.55;' : ''}">
                <td style="font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);">${escapeHtml(h.time)}</td>
                <td><strong>${escapeHtml(h.fileName)}</strong></td>
                <td style="font-family:var(--font-mono);font-size:12px;">${escapeHtml(h.target)}</td>
                <td><span class="confidence-pill ${h.status === 'Sorted' ? 'conf-high' : (h.status === 'Duplicate' ? 'conf-mid' : 'conf-low')}">${h.undone ? 'Отменено' : escapeHtml(h.status)}</span></td>
                <td>
                  ${h.status === 'Sorted' && !h.undone
                    ? `<button type="button" class="btn btn-ghost btn-sm" data-undo-id="${h.id}">Отменить</button>`
                    : '<span style="color:var(--ink-muted);font-size:12px;">—</span>'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll('[data-undo-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const entry = state.history.find(x => x.id === btn.dataset.undoId);
        if (!entry) return;
        entry.undone = true;
        const file = state.files.find(f => f.id === entry.fileId);
        if (file) file.status = 'Review';
        showToast(`Откат выполнен: ${entry.fileName} возвращён из Sorted`);
        renderStudio();
      });
    });

    const csvBtn = document.getElementById('btn-export-csv');
    if (csvBtn) {
      csvBtn.addEventListener('click', () => {
        const rows = [['Time', 'File', 'Target', 'Status', 'Confidence', 'Source']];
        state.history.forEach(h => rows.push([h.time, h.fileName, h.target, h.undone ? 'Undone' : h.status, h.confidence, h.source]));
        const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'optium_history.csv';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Экспортирован файл optium_history.csv');
      });
    }
  }

  function renderApiView(container) {
    const mcpSnippet = `{
  "mcpServers": {
    "optium-file-manager": {
      "command": "OptiumPlusFileManager.exe",
      "args": ["--mcp-stdio"]
    }
  }
}`;
    const restSnippet = `# Локальный loopback API (read/write токены разделены)
curl -H "Authorization: Bearer $FILE_SORTER_API_READ_TOKEN" \\
  http://127.0.0.1:5055/api/files/search?q=CSharp

# Одноразовая загрузка в Inbox (тикет действует 15 минут)
curl -X POST -H "Authorization: Bearer $FILE_SORTER_API_WRITE_TOKEN" \\
  http://127.0.0.1:5055/api/uploads/tickets`;

    container.innerHTML = `
      <div style="font-size:13.5px;color:var(--ink-secondary);">
        Optium+ слушает только <code>127.0.0.1</code> (loopback). Поддерживает раздельные <code>read</code> и <code>write</code> токены, одноразовые ссылки и два транспорта MCP: <code>--mcp-stdio</code> и Streamable HTTP <code>/mcp</code>.
      </div>

      <div>
        <div class="meta-label" style="margin-bottom:8px;">Конфигурация MCP (stdio для ИИ-агентов)</div>
        <div class="code-block">
          <button type="button" class="copy-btn" data-copy="${escapeHtml(mcpSnippet)}">Копировать</button>
          <pre style="margin:0;"><code>${escapeHtml(mcpSnippet)}</code></pre>
        </div>
      </div>

      <div>
        <div class="meta-label" style="margin-bottom:8px;">Примеры локального REST API</div>
        <div class="code-block">
          <button type="button" class="copy-btn" data-copy="${escapeHtml(restSnippet)}">Копировать</button>
          <pre style="margin:0;"><code>${escapeHtml(restSnippet)}</code></pre>
        </div>
      </div>
    `;
    bindCopyButtons(container);
  }

  function renderStudio() {
    updateCounters();

    const titles = {
      sorted: ['Обзор · Sorted', 'Desktop\\OptiumPlusFileManagerData\\Sorted'],
      search: ['ИИ-поиск', 'Local Text + OCR Cache · Cloud: Off'],
      review: ['На проверку · Review & Quarantine', '%LOCALAPPDATA%\\OptiumPlusFileManager\\Review'],
      history: ['История операций', '%LOCALAPPDATA%\\OptiumPlusFileManager\\.data\\history.db'],
      api: ['Локальный REST API и MCP', 'http://127.0.0.1 · --mcp-stdio · /mcp']
    };

    const [t, p] = titles[state.activeTab] || titles.sorted;
    const titleEl = document.getElementById('studio-view-title');
    const pathEl = document.getElementById('studio-view-path');
    if (titleEl) titleEl.textContent = t;
    if (pathEl) pathEl.textContent = p;

    document.querySelectorAll('.studio-nav-item').forEach(btn => {
      const isAct = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const body = document.getElementById('studio-body');
    if (!body) return;

    if (state.activeTab === 'sorted') renderSortedView(body);
    else if (state.activeTab === 'search') renderSearchView(body);
    else if (state.activeTab === 'review') renderReviewView(body);
    else if (state.activeTab === 'history') renderHistoryView(body);
    else if (state.activeTab === 'api') renderApiView(body);
  }

  /* ------------------------------------------------------------------------
     6. Theme, Language, Copy & Reveal Setup
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('optium_theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.innerHTML = theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'ru';
    state.lang = lang;
    localStorage.setItem('optium_lang', lang);
    document.documentElement.lang = lang === 'kz' ? 'kk' : lang;

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  function bindCopyButtons(root = document) {
    root.querySelectorAll('.copy-btn').forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy || '';
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = 'Скопировано';
          setTimeout(() => (btn.textContent = orig), 1600);
        } catch (_) {
          showToast('Не удалось скопировать в буфер обмена');
        }
      });
    });
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ------------------------------------------------------------------------
     7. Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    applyLang(state.lang);
    bindCopyButtons(document);
    initReveal();
    renderStudio();

    // Theme button
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    // Studio tabs
    document.querySelectorAll('.studio-nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        renderStudio();
      });
    });

    // Autosort toggle
    const autoToggle = document.getElementById('autosort-toggle');
    const autoLabel = document.getElementById('autosort-label');
    if (autoToggle && autoLabel) {
      autoToggle.addEventListener('change', () => {
        state.autoSort = autoToggle.checked;
        autoLabel.textContent = state.autoSort ? 'Вкл' : 'Выкл';
        showToast(state.autoSort ? 'Автосортировка включена (≥0.85 → Sorted)' : 'Автосортировка выключена (новые файлы → Review)');
      });
    }

    // Add files & Reset demo
    const fileInput = document.getElementById('real-file-input');
    document.getElementById('btn-add-files')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', e => {
      ingestBrowserFiles(e.target.files);
      fileInput.value = '';
    });

    document.getElementById('btn-reset-demo')?.addEventListener('click', () => {
      state.files = createInitialFiles();
      state.selectedCategory = 'All';
      state.selectedFileId = 'f1';
      state.searchQuery = '';
      seedHistory();
      renderStudio();
      showToast('Демо-данные восстановлены');
    });
  });
})();
