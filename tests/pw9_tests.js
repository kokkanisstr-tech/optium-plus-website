'use strict';

const assert = require('assert');
const optium = require('../app.js');

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

// 1. Favorites toggle
test('1. Toggle favorite on file', () => {
  const f = { id: 't1', name: 'Solver.cs', size: 1200, category: 'Programming/CSharp' };
  const r1 = optium.toggleFavorite(f);
  assert.strictEqual(r1.ok, true);
  assert.strictEqual(f.favorite, true);
  const r2 = optium.toggleFavorite(f);
  assert.strictEqual(r2.ok, true);
  assert.strictEqual(f.favorite, false);
});

// 2. Valid tag add & remove (#Экзамен_2026)
test('2. Add valid tag #Экзамен_2026 and remove it', () => {
  const f = { id: 't2', name: 'notes.md', size: 500 };
  const add = optium.addTagToFile(f, '#Экзамен_2026');
  assert.strictEqual(add.ok, true);
  assert.strictEqual(add.tag, 'Экзамен_2026');
  assert.deepStrictEqual(f.tags, ['Экзамен_2026']);
  const rem = optium.removeTagFromFile(f, 'Экзамен_2026');
  assert.strictEqual(rem.ok, true);
  assert.deepStrictEqual(f.tags, []);
});

// 3. Invalid tag rejected (bad tag!@#)
test('3. Reject invalid tag with spaces or special chars (bad tag!@#)', () => {
  const f = { id: 't3', name: 'a.txt', size: 100 };
  const res = optium.addTagToFile(f, 'bad tag!@#');
  assert.strictEqual(res.ok, false);
  assert.deepStrictEqual(f.tags, []);
});

// 4. Duplicate tag rejected
test('4. Reject duplicate tag (case-insensitive)', () => {
  const f = { id: 't4', name: 'a.txt', size: 100 };
  assert.strictEqual(optium.addTagToFile(f, 'Exam').ok, true);
  const dup = optium.addTagToFile(f, '#exam');
  assert.strictEqual(dup.ok, false);
  assert.strictEqual(f.tags.length, 1);
});

// 5. Empty tag rejected
test('5. Reject empty tag input', () => {
  const f = { id: 't5', name: 'a.txt', size: 100 };
  assert.strictEqual(optium.addTagToFile(f, '   ###  ').ok, false);
});

// 6. Max 8 tags limit enforced
test('6. Enforce maximum 8 tags per file', () => {
  const f = { id: 't6', name: 'a.txt', size: 100 };
  for (let i = 1; i <= 8; i++) {
    assert.strictEqual(optium.addTagToFile(f, `tag${i}`).ok, true);
  }
  const ninth = optium.addTagToFile(f, 'tag9');
  assert.strictEqual(ninth.ok, false);
  assert.strictEqual(f.tags.length, 8);
});

// 7. Storage analytics with files
test('7. Storage analytics computes totals, favorites, tags, and percentages', () => {
  const files = [
    { id: '1', category: 'Programming/CSharp', size: 750, favorite: true, tags: ['exam'] },
    { id: '2', category: 'Documents/Study', size: 250, favorite: false, tags: [] }
  ];
  const stats = optium.computeStorageAnalytics(files);
  assert.strictEqual(stats.totalFiles, 2);
  assert.strictEqual(stats.totalBytes, 1000);
  assert.strictEqual(stats.favoritesCount, 1);
  assert.strictEqual(stats.taggedFilesCount, 1);
  assert.strictEqual(stats.categories[0].name, 'Programming/CSharp');
  assert.strictEqual(stats.categories[0].percent, 75);
});

// 8. Storage analytics with 0 files (zero-division protection)
test('8. Storage analytics handles empty file list without NaN', () => {
  const stats = optium.computeStorageAnalytics([]);
  assert.strictEqual(stats.totalFiles, 0);
  assert.strictEqual(stats.totalBytes, 0);
  assert.deepStrictEqual(stats.categories, []);
});

// 9. Corrupt & empty JSON backup rejected without modifying state
test('9. Reject empty, corrupt, and wrong-signature JSON backups', () => {
  assert.strictEqual(optium.validateBackupPayload('').ok, false);
  assert.strictEqual(optium.validateBackupPayload('{broken json').ok, false);
  assert.strictEqual(optium.validateBackupPayload('{"app":"OtherApp","files":[],"history":[]}').ok, false);
});

// 10. JSON backup round-trip preserves files, favorites & tags
test('10. Export and import JSON backup round-trip preserves favorites & tags', () => {
  const srcState = optium.createDefaultState();
  optium.toggleFavorite(srcState.files[0]);
  optium.addTagToFile(srcState.files[0], 'Экзамен_2026');
  const json = optium.exportProfileBackupJson(srcState);

  const dstState = optium.createDefaultState();
  dstState.files = [];
  const res = optium.importProfileBackupJson(json, dstState);
  assert.strictEqual(res.ok, true);
  assert.strictEqual(dstState.files.length, srcState.files.length);
  assert.strictEqual(dstState.files[0].favorite, true);
  assert.deepStrictEqual(dstState.files[0].tags, ['Экзамен_2026']);
});

// 11. Regression: C# local classification still works
test('11. Regression: Solver.cs classifies to Programming/CSharp', () => {
  const cls = optium.classifyLocally({ name: 'Solver.cs', size: 500 }, 'namespace App; public class Solver {}');
  assert.strictEqual(cls.category, 'Programming/CSharp');
  assert.strictEqual(cls.status, 'Sorted');
});

// 12. Regression: Exclusion masks (.crdownload blocked, .docx allowed)
test('12. Regression: .crdownload excluded, .docx allowed', () => {
  assert.strictEqual(optium.matchesExclusion('file.crdownload'), true);
  assert.strictEqual(optium.matchesExclusion('report.docx'), false);
});

let passed = 0;
for (const t of tests) {
  try {
    t.fn();
    console.log(`PASS: ${t.name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL: ${t.name} -> ${err.message}`);
    process.exitCode = 1;
  }
}
console.log(`\nTotal: ${passed}/${tests.length} tests passed.`);
