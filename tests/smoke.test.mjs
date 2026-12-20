import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /maff\.go\.jp/);
  assert.match(main, /caa\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('実データUIと出典表示がある', () => {
  assert.match(main, /実データ統計/);
  assert.match(main, /食品施設検索/);
  assert.match(main, /OpenStreetMap/);
  assert.match(main, /ODbL/);
  assert.match(main, /農林水産省/);
});
test('GI産品・食料統計の実データがある', () => {
  assert.match(main, /GI産品・食料統計/);
  assert.match(main, /extra-meta\.json/);
  const meta = JSON.parse(readFileSync(new URL('../public/data/extra-meta.json', import.meta.url), 'utf8'));
  assert.equal(meta.counts.gi, 176);
  assert.equal(meta.counts.records, 11018);
  assert.equal(meta.counts.datasets, 122);
  assert.equal(meta.giProducts.length, 176);
  assert.ok(meta.giProducts.every(g => g.name && g.url.startsWith('https://www.maff.go.jp/')));
  let total = 0;
  for (const c of meta.chunks) total += JSON.parse(readFileSync(new URL(`../public/data/${c}`, import.meta.url), 'utf8')).length;
  assert.equal(total, meta.recordTotal);
});
