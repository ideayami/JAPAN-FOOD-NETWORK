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
test('需給ダッシュボード・全国食品マップ・事業者登録下書きがある', () => {
  assert.match(main, /需給ダッシュボード/);
  assert.match(main, /全国食品マップ/);
  assert.match(main, /事業者登録（自己申告・下書き）/);
  assert.match(main, /まだ公開されず/);
  assert.match(main, /加工計算/);
  assert.match(main, /地図タイルは使っておらず/);
});
test('2026-12-21更新：施設検索の並び替え・CSV・自給率要約・説明文修正', () => {
  assert.match(main, /絞り込み結果を出典付きCSVで保存/);
  assert.match(main, /営業時間または公式サイトの記載がある施設のみ/);
  assert.match(main, /食料自給率の要約（全国・最新年）/);
  assert.match(main, /2026-12-21に公式一覧を再確認/);
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(index, /文化と記憶/);
  assert.match(index, /全国生産・食品加工・流通・販売・消費統合プラットフォーム/);
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(pkg.description, /JAPAN FOOD NETWORK/);
});
test('施設データ拡充（2026-12-21）', () => {
  const meta = JSON.parse(readFileSync(new URL('../public/data/facilities-meta.json', import.meta.url), 'utf8'));
  assert.equal(meta.total, 32631);
  assert.equal(meta.categories['パン屋'], 5775);
  assert.equal(meta.categories['菓子店'], 8066);
  assert.equal(meta.retrievedAt, '2026-12-21');
  let total = 0;
  for (let i = 0; i < meta.chunks; i++) total += JSON.parse(readFileSync(new URL(`../public/data/facilities-${i}.json`, import.meta.url), 'utf8')).length;
  assert.equal(total, meta.total);
  assert.match(main, /32,631件/);
});
test('2026-12-22更新：マッチング候補・マップ別枠・地域連携', () => {
  assert.match(main, /マッチング候補整理/);
  assert.match(main, /ルールベースで整理/);
  assert.match(main, /決済や契約の仲介も行いません/);
  assert.match(main, /自己申告・未審査・このブラウザ内のみ/);
  assert.match(main, /沖縄・南西諸島（別枠・縮尺別）/);
  assert.match(main, /描画範囲外/);
  assert.match(main, /#\/facilities\?q=/);
  assert.match(main, /#\/matching\?pref=/);
  assert.match(main, /hashQuery/);
});
test('2026-12-23更新：食品ロス分析・関連プロジェクト連携・ダッシュボード拡充', () => {
  assert.match(main, /食品ロス分析（公式推計）/);
  assert.match(main, /env\.go\.jp\/press\/press_00002\.html/);
  assert.match(main, /達成率はここでは計算しません/);
  assert.match(main, /推移表を出典付きCSVで保存/);
  assert.match(main, /関連プロジェクト連携/);
  assert.match(main, /japan-agri-intelligence\.pages\.dev/);
  assert.match(main, /japan-consumer-intelligence\.pages\.dev/);
  assert.match(main, /#\/loss-analysis/);
  const rows = [...main.matchAll(/fiscalYear: '[^']+', total: (\d+), business: (\d+), household: (\d+)/g)];
  assert.equal(rows.length, 12);
  for (const [, total, business, household] of rows) {
    assert.ok(Math.abs(Number(total) - Number(business) - Number(household)) <= 1);
  }
  assert.match(main, /total: 464, business: 231, household: 233/);
});
