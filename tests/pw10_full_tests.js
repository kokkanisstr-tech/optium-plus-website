'use strict';

const assert = require('assert');
const optium = require('../app.js');

const cases = [];
function tc(id, name, fn) {
  cases.push({ id, name, fn });
}

// --- 1. File Classification & Exclusions ---
tc('TC-01', 'C# file classification (valid data)', () => {
  const res = optium.classifyLocally({ name: 'MatrixSolver.cs', size: 4096 }, 'namespace Optium; public class MatrixSolver {}');
  assert.strictEqual(res.category, 'Programming/CSharp');
  assert.strictEqual(res.status, 'Sorted');
  assert.ok(res.confidence >= 0.85);
});

tc('TC-02', 'Oversized file (>256 MB) routed to Quarantine (boundary)', () => {
  const res = optium.classifyLocally({ name: 'huge_video.mp4', size: 300 * 1024 * 1024 }, '');
  assert.strictEqual(res.category, 'Quarantine');
  assert.strictEqual(res.status, 'Quarantine');
});

tc('TC-03', 'Classify file with undefined text content (edge case)', () => {
  const res = optium.classifyLocally({ name: 'README.MD', size: 512 }, undefined);
  assert.strictEqual(res.category, 'Documents/Work');
  assert.ok(res.confidence > 0);
});

tc('TC-04', 'Exclusion glob masks block .tmp/.crdownload and allow .pdf/.docx', () => {
  assert.strictEqual(optium.matchesExclusion('download.crdownload'), true);
  assert.strictEqual(optium.matchesExclusion('cache.TMP'), true);
  assert.strictEqual(optium.matchesExclusion('Optium_Report.docx'), false);
});

// --- 2. Favorites & Tags ---
tc('TC-05', 'Toggle favorite on file and normalize legacy file without favorite/tags', () => {
  const legacy = { id: 'old1', name: 'legacy.py', size: 300 };
  optium.ensureFileMeta(legacy);
  assert.strictEqual(legacy.favorite, false);
  assert.deepStrictEqual(legacy.tags, []);
  const res = optium.toggleFavorite(legacy);
  assert.strictEqual(res.ok, true);
  assert.strictEqual(legacy.favorite, true);
});

tc('TC-06', 'Add valid Cyrillic/Kazakh tag #Емтихан_2026 and remove it', () => {
  const f = { id: 'f1', name: 'notes.txt', size: 200 };
  const add = optium.addTagToFile(f, '#Емтихан_2026');
  assert.strictEqual(add.ok, true);
  assert.strictEqual(add.tag, 'Емтихан_2026');
  const rem = optium.removeTagFromFile(f, 'емтихан_2026');
  assert.strictEqual(rem.ok, true);
  assert.strictEqual(f.tags.length, 0);
});

tc('TC-07', 'Reject invalid, empty, duplicate, and >8 tags (error data)', () => {
  const f = { id: 'f2', name: 'a.txt', size: 100 };
  assert.strictEqual(optium.addTagToFile(f, '').ok, false);
  assert.strictEqual(optium.addTagToFile(f, 'bad tag!@#').ok, false);
  assert.strictEqual(optium.addTagToFile(f, 'a'.repeat(25)).ok, false);
  assert.strictEqual(optium.addTagToFile(f, 'Exam').ok, true);
  assert.strictEqual(optium.addTagToFile(f, '#exam').ok, false);
  for (let i = 2; i <= 8; i++) assert.strictEqual(optium.addTagToFile(f, `t${i}`).ok, true);
  assert.strictEqual(optium.addTagToFile(f, 't9').ok, false);
});

// --- 3. Storage Analytics ---
tc('TC-08', 'Storage analytics calculates totals, favorites, tags, and percentages', () => {
  const files = [
    { id: '1', category: 'Programming/CSharp', size: 800, favorite: true, tags: ['core'] },
    { id: '2', category: 'Documents/Study', size: 200, favorite: false, tags: [] }
  ];
  const s = optium.computeStorageAnalytics(files);
  assert.strictEqual(s.totalFiles, 2);
  assert.strictEqual(s.totalBytes, 1000);
  assert.strictEqual(s.favoritesCount, 1);
  assert.strictEqual(s.taggedFilesCount, 1);
  assert.strictEqual(s.categories[0].percent, 80);
  assert.strictEqual(s.categories[1].percent, 20);
});

tc('TC-09', 'Storage analytics handles empty list and negative sizes safely (boundary/error)', () => {
  const empty = optium.computeStorageAnalytics([]);
  assert.strictEqual(empty.totalFiles, 0);
  assert.strictEqual(empty.totalBytes, 0);
  assert.deepStrictEqual(empty.categories, []);

  const neg = optium.computeStorageAnalytics([
    { id: 'n1', category: 'Other', size: -500 },
    { id: 'n2', category: 'Archives', size: 1000 }
  ]);
  assert.strictEqual(neg.totalBytes, 1000);
  assert.strictEqual(neg.categories[0].percent, 100);
});

// --- 4. JSON Profile Backup & Restore ---
tc('TC-10', 'Export & import JSON backup preserves files, favorites, tags, and rules', () => {
  const src = optium.createDefaultState();
  optium.toggleFavorite(src.files[0]);
  optium.addTagToFile(src.files[0], 'AITU');
  src.filenameRules['report.docx'] = 'Documents/Study';
  const raw = optium.exportProfileBackupJson(src);

  const dst = optium.createDefaultState();
  dst.files = [];
  const res = optium.importProfileBackupJson(raw, dst);
  assert.strictEqual(res.ok, true);
  assert.strictEqual(dst.files.length, src.files.length);
  assert.strictEqual(dst.files[0].favorite, true);
  assert.deepStrictEqual(dst.files[0].tags, ['AITU']);
  assert.strictEqual(dst.filenameRules['report.docx'], 'Documents/Study');
});

tc('TC-11', 'Reject empty, corrupt, oversized, and wrong-app JSON backups', () => {
  assert.strictEqual(optium.validateBackupPayload('').ok, false);
  assert.strictEqual(optium.validateBackupPayload('{corrupt').ok, false);
  assert.strictEqual(optium.validateBackupPayload('{"app":"Fake","files":[],"history":[]}').ok, false);
  assert.strictEqual(optium.validateBackupPayload('{"app":"OptiumPlusFileManager","files":"not-array","history":[]}').ok, false);
});

tc('TC-12', 'Import JSON sanitizes malformed file entries (missing id/name/negative size)', () => {
  const payload = JSON.stringify({
    app: 'OptiumPlusFileManager',
    schemaVersion: 1,
    files: [{ name: '', size: -100, category: 'Other' }],
    history: []
  });
  const dst = optium.createDefaultState();
  const res = optium.importProfileBackupJson(payload, dst);
  assert.strictEqual(res.ok, true);
  assert.ok(dst.files[0].id && dst.files[0].id.length > 0);
  assert.strictEqual(dst.files[0].name, 'unnamed_file');
  assert.strictEqual(dst.files[0].size, 0);
});

// --- 5. Auth Password Policy & Email Validation ---
tc('TC-13', 'Password policy accepts strong >8-char password and rejects <=8 or weak passwords', () => {
  assert.strictEqual(optium.evaluatePassword('Optium#2026!', 'batyr', 'b@mail.kz').valid, true);
  assert.strictEqual(optium.evaluatePassword('Abc12345', 'batyr', 'b@mail.kz').valid, false); // 8 chars (must be >8)
  assert.strictEqual(optium.evaluatePassword('123456789', 'batyr', 'b@mail.kz').valid, false); // weak
  assert.strictEqual(optium.evaluatePassword('batyr2026!', 'batyr', 'b@mail.kz').valid, false); // contains login
});

tc('TC-14', 'Email validation accepts valid addresses and rejects malformed ones', () => {
  assert.strictEqual(optium.isValidEmail('student@astanait.edu.kz'), true);
  assert.strictEqual(optium.isValidEmail('invalid-email'), false);
  assert.strictEqual(optium.isValidEmail('user@domain'), false);
  assert.strictEqual(optium.isValidEmail(''), false);
});

// --- 6. Regression ---
tc('TC-15', 'Regression: Python, SQL, and Archive local classification intact', () => {
  const py = optium.classifyLocally({ name: 'script.py', size: 1000 }, 'def run(): pass');
  const sql = optium.classifyLocally({ name: 'query.sql', size: 800 }, 'SELECT * FROM students');
  const zip = optium.classifyLocally({ name: 'archive.zip', size: 50000 }, '');
  assert.strictEqual(py.category, 'Programming/Python');
  assert.strictEqual(sql.category, 'Programming/SQL');
  assert.strictEqual(zip.category, 'Archives');
});

let passed = 0;
for (const c of cases) {
  try {
    c.fn();
    console.log(`PASS [${c.id}] ${c.name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL [${c.id}] ${c.name} -> ${err.message}`);
    process.exitCode = 1;
  }
}
console.log(`\nPW10 Summary: ${passed}/${cases.length} passed.`);
