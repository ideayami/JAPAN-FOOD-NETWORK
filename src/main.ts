import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const PRODUCERS = ['農業生産者','畜産事業者','漁業・水産事業者','生産法人','農業協同組合','漁業協同組合','直売所','地域ブランド'];
const FOODS = ['農産物','畜産物','水産物','加工食品','冷凍食品','飲料','調味料','食品原材料','地域特産品','伝統食品'];
const PROCESSORS = ['食品加工会社','食品メーカー','OEM・ODM対応','小ロット製造','冷凍・冷蔵加工','乾燥・粉末加工','発酵・醸造','食品包装','食品検査機関'];
const DISTRIBUTION = ['食品卸売業者','食品商社','食品物流会社','冷蔵倉庫','冷凍倉庫','共同配送','食品販売店','直売所','飲食店','食品EC事業者'];
const LOSS = ['規格外農産物','余剰食品','フードバンク','フードドライブ','食品副産物','食品再資源化事業者','食品ロス削減事例'];

const SOURCES = [
  { name: '農林水産省', url: 'https://www.maff.go.jp/', note: '食料・食品産業の公式情報' },
  { name: '消費者庁', url: 'https://www.caa.go.jp/', note: '食品表示・食品ロスの公式情報' },
  { name: '環境省', url: 'https://www.env.go.jp/', note: '食品リサイクルの公式情報' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '食品産業統計' },
  { name: '農林水産省 第99次農林水産省統計表', url: 'https://www.maff.go.jp/j/tokei/kikaku/nenji/99nennji/index.html', note: '都道府県別農業産出額（2023年）・食品製造業の構造を実データとして組み込み済み。出典明記（政府標準利用規約準拠）、取得日2026-12-20' },
  { name: '農林水産省 地理的表示（GI）登録産品一覧', url: 'https://www.maff.go.jp/j/shokusan/gi_act/register/index.html', note: 'GI登録産品176件を実データとして組み込み済み。出典明記（政府標準利用規約準拠）、取得日2026-12-20、2026-12-21に公式一覧を再確認し登録番号の最大が第179号・現行176件で変更なし' },
  { name: '総務省統計局 統計ダッシュボード', url: 'https://dashboard.e-stat.go.jp/', note: '食料自給率・飲食料品小売店数・食品営業施設数など24指標11,018件を実データとして組み込み済み。公共データ利用規約（PDL1.0）、取得日2026-12-20' },
  { name: 'data.go.jp（e-Govデータポータル）', url: 'https://data.e-gov.go.jp/data/', note: '食品関連データセットのカタログ122件（メタデータのみ）。本体の利用条件は個別確認が必要。取得日2026-12-20' },
  { name: '環境省 食品ロスの発生量の推計値（令和5年度）', url: 'https://www.env.go.jp/press/press_00002.html', note: '食品ロス発生量の推計（平成24年度〜令和5年度、事業系・家庭系内訳）を食品ロス分析ページに組み込み済み。2025年6月27日公表、2026-12-23確認' },
  { name: 'OpenStreetMap', url: 'https://www.openstreetmap.org/', note: '市場・直売所・パン屋・菓子店・酒類販売店など食品関連施設32,631件の位置情報。© OpenStreetMap contributors、ODbL 1.0。取得日2026-12-20、追加取得2026-12-21' },
];


// カテゴリ別確認済み情報（公式ページで2026-12-20に確認）
interface CategoryInfo { desc: string; source: string; url: string }
const MAFF = { source: '農林水産省', url: 'https://www.maff.go.jp/' };
const MAFF_FOOD = { source: '農林水産省 新事業・食品産業部', url: 'https://www.maff.go.jp/j/shokusan/' };
const MAFF_STATS = { source: '農林水産省 統計情報', url: 'https://www.maff.go.jp/j/tokei/' };
const JFA = { source: '水産庁', url: 'https://www.jfa.maff.go.jp/' };
const CAA_LABEL = { source: '消費者庁 食品表示', url: 'https://www.caa.go.jp/policies/policy/food_labeling/' };
const CAA_LOSS = { source: '消費者庁 食品ロス削減', url: 'https://www.caa.go.jp/policies/policy/consumer_policy/information/food_loss/' };
const MHLW = { source: '厚生労働省 食品', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/index.html' };
const MHLW_HACCP = { source: '厚生労働省 HACCP', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/haccp/index.html' };
const MAFF_LOSS = { source: '農林水産省 食品ロス・食品リサイクル', url: 'https://www.maff.go.jp/j/shokusan/recycle/syoku_loss/' };
const MAFF_GI = { source: '農林水産省 地理的表示(GI)保護制度', url: 'https://www.maff.go.jp/j/shokusan/gi_act/' };
const ENV_RECYCLE = { source: '環境省 食品リサイクル関連', url: 'https://www.env.go.jp/recycle/food/' };

const CATEGORY_INFO: Record<string, CategoryInfo> = {
  '農業生産者': { desc: '米・野菜・果実などの農産物を生産する農家・経営体。生産量や産出額は農林水産省の統計で都道府県別に確認できます（実データ統計ページ）。', ...MAFF_STATS },
  '畜産事業者': { desc: '肉用牛・乳用牛・豚・鶏などを飼養し、食肉・乳製品・鶏卵を供給する事業者。畜産物の産出額は公式統計で確認できます。', ...MAFF_STATS },
  '漁業・水産事業者': { desc: '海面・内水面で漁業や養殖業を営む事業者。漁業生産や水産政策の公式情報は水産庁が公表しています。', ...JFA },
  '生産法人': { desc: '会社形態で農業・漁業などを営む法人。農地所有適格法人などの制度は農林水産省が案内しています。', ...MAFF },
  '農業協同組合': { desc: '農家が組合員となり、販売・購買・信用・共済などの事業を行う協同組合（JA）。全国組織はJA全中です。', source: 'JA全中', url: 'https://www.zenchu-ja.or.jp/' },
  '漁業協同組合': { desc: '漁業者が組合員となり、販売・購買などの事業を行う協同組合（JF）。全国組織はJF全漁連です。', source: 'JF全漁連', url: 'https://www.zengyoren.or.jp/' },
  '直売所': { desc: '生産者が農産物などを消費者へ直接販売する施設。本サイトの食品施設検索に全国の直売所等を掲載しています。', ...MAFF_FOOD },
  '地域ブランド': { desc: '産地と結びついた農林水産物・食品のブランド。地理的表示(GI)保護制度では、産地と品質の結びつきが認められた産品が登録・保護されます。', ...MAFF_GI },
  '農産物': { desc: '米・野菜・果実・花きなど農業で生産される産物。表示は食品表示基準に基づき、原産地などが表示されます。', ...CAA_LABEL },
  '畜産物': { desc: '食肉・乳製品・鶏卵など畜産から得られる食品。衛生管理は食品衛生法などの法令に基づきます。', ...MHLW },
  '水産物': { desc: '魚介類やその加工品。漁獲・養殖の状況は水産庁の公式情報で確認できます。', ...JFA },
  '加工食品': { desc: '原材料を加工して製造された食品。名称・原材料名・アレルゲンなどの表示は食品表示基準で定められています。', ...CAA_LABEL },
  '冷凍食品': { desc: '凍結して保存・流通する食品。保存温度などの表示は食品表示基準に基づきます。', ...CAA_LABEL },
  '飲料': { desc: '茶・清涼飲料・酒類などの飲み物。酒類は酒税法、一般の飲料は食品表示基準などの対象です。', ...CAA_LABEL },
  '調味料': { desc: 'しょうゆ・みそ・酢・ソースなど味付けに使う食品。原材料やアレルゲンの表示は食品表示基準に基づきます。', ...CAA_LABEL },
  '食品原材料': { desc: '食品製造に使う原料・添加物。食品添加物は食品衛生法に基づき使用基準などが定められています。', ...MHLW },
  '地域特産品': { desc: '特定の地域で生産される特色ある食品。地理的表示(GI)登録産品は農林水産省のページで確認できます。', ...MAFF_GI },
  '伝統食品': { desc: '地域で受け継がれてきた製法による食品。農林水産省は食文化の保護・継承に関する情報を公表しています。', ...MAFF },
  '食品加工会社': { desc: '原材料を加工して食品を製造する会社。食品製造業の事業所数・出荷額は公式統計で確認できます（実データ統計ページ）。', ...MAFF_STATS },
  '食品メーカー': { desc: '食品を製造・販売する事業者。衛生管理はHACCPに沿った衛生管理が制度化されています。', ...MHLW_HACCP },
  'OEM・ODM対応': { desc: '他社ブランドの製品を受託製造する形態。委託・受託の条件は事業者間の契約で決まるため、公式情報と自己申告を区別して確認します。', ...MAFF_FOOD },
  '小ロット製造': { desc: '少量生産に対応する製造形態。対応数量や条件は事業者ごとに異なるため、各社の公式情報で確認します。', ...MAFF_FOOD },
  '冷凍・冷蔵加工': { desc: '低温で保存・加工する食品製造。温度管理などの衛生基準は食品衛生法関係法令に基づきます。', ...MHLW },
  '乾燥・粉末加工': { desc: '水分を除いて保存性を高める加工方法。表示や衛生管理は食品表示基準・食品衛生法に基づきます。', ...CAA_LABEL },
  '発酵・醸造': { desc: '微生物の働きを利用する食品製造（みそ・しょうゆ・酒など）。酒類の製造は酒税法の免許制度の対象です。', ...MAFF_FOOD },
  '食品包装': { desc: '食品を包む容器包装。食品に触れる器具・容器包装は食品衛生法に基づく規格基準の対象です。', ...MHLW },
  '食品検査機関': { desc: '食品の成分・衛生状態などを検査する機関。登録検査機関の制度は厚生労働省が所管しています。', ...MHLW },
  '食品卸売業者': { desc: '生産者・メーカーから仕入れて小売店や飲食店へ販売する事業者。卸売市場制度は農林水産省が所管しています。', ...MAFF_FOOD },
  '食品商社': { desc: '食品・原材料の売買や輸出入を扱う商社。輸出入の制度情報は農林水産省などが公表しています。', ...MAFF },
  '食品物流会社': { desc: '食品の輸送・保管を担う事業者。食品物流の効率化に関する政策情報は農林水産省が公表しています。', ...MAFF_FOOD },
  '冷蔵倉庫': { desc: '低温で食品などを保管する倉庫。倉庫業は倉庫業法に基づく登録制度の対象です。', ...MAFF_FOOD },
  '冷凍倉庫': { desc: '冷凍食品などを保管する倉庫。温度管理と衛生管理が求められます。', ...MAFF_FOOD },
  '共同配送': { desc: '複数事業者が配送を共同化して効率化する取組。物流効率化の政策情報は関係省庁が公表しています。', ...MAFF_FOOD },
  '食品販売店': { desc: '食品を消費者へ販売する店舗。本サイトの食品施設検索に青果店・鮮魚店・精肉店などを掲載しています。', ...MAFF_FOOD },
  '飲食店': { desc: '食品を調理して提供する営業。営業には食品衛生法に基づく許可・届出が必要です。', ...MHLW },
  '食品EC事業者': { desc: 'インターネットで食品を販売する事業者。表示は食品表示基準や景品表示法などの対象です。', ...CAA_LABEL },
  '規格外農産物': { desc: '大きさや形などの規格に合わない農産物。食品ロス削減の観点から活用の取組が進められています。', ...MAFF_LOSS },
  '余剰食品': { desc: '販売・消費されずに余った食品。食品寄附のガイドラインなどが農林水産省から公表されています。', source: '農林水産省 食品寄附', url: 'https://www.maff.go.jp/j/shokusan/recycle/syoku_loss/foodbank.html' },
  'フードバンク': { desc: '食品企業などから寄贈された食品を、支援団体を通じて必要な人へ届ける活動。農林水産省が食品寄附の情報を公表しています。', source: '農林水産省 食品寄附', url: 'https://www.maff.go.jp/j/shokusan/recycle/syoku_loss/foodbank.html' },
  'フードドライブ': { desc: '家庭で余った食品を持ち寄って寄付する活動。消費者庁が食品ロス削減の取組として紹介しています。', ...CAA_LOSS },
  '食品副産物': { desc: '食品製造の過程で生じる副産物。飼料・肥料などへの再生利用は食品リサイクル法の枠組みで進められています。', ...ENV_RECYCLE },
  '食品再資源化事業者': { desc: '食品廃棄物を飼料・肥料・エネルギーなどに再生利用する事業者。登録再生利用事業者の制度があります。', ...ENV_RECYCLE },
  '食品ロス削減事例': { desc: '事業者や自治体による食品ロス削減の取組事例。農林水産省と消費者庁が事例や施策を公表しています。', ...MAFF_LOSS },
};

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN FOOD NETWORK</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/producers">生産者</a>
        <a href="#/foods">食品・食材</a>
        <a href="#/processors">食品加工</a>
        <a href="#/distribution">卸売・物流・販売</a>
        <a href="#/loss">食品ロス</a>
        <a href="#/loss-analysis">食品ロス分析</a>
        <a href="#/data">実データ統計</a>
        <a href="#/facilities">食品施設検索</a>
        <a href="#/extra">GI産品・食料統計</a>
        <a href="#/dashboard">需給ダッシュボード</a>
        <a href="#/map">全国食品マップ</a>
        <a href="#/register">事業者登録（下書き）</a>
        <a href="#/matching">マッチング候補</a>
        <a href="#/regions">地域別</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AI食相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN FOOD NETWORK — 全国生産・食品加工・流通・販売・消費統合プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '食品の安全性をAIが保証しません。アレルゲンや原産地を推測で補完せず、回収情報は公式発表を優先します。初期段階では決済や契約の仲介は扱いません。');
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-food-network:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function hashQuery(): URLSearchParams {
  const q = location.hash.split('?')[1] ?? '';
  return new URLSearchParams(q);
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：利用条件を確認できたものは実データとして組み込み済み（実データ統計・食品施設検索）。その他は公式ページへのリンク'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本の食を、生産から消費までつなぐ'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['生産者・産地検索', '農業・畜産・水産の生産者', '#/producers'],
    ['食品・食材検索', '食品・原材料・地域特産品', '#/foods'],
    ['食品加工会社検索', '加工・OEM・小ロット製造', '#/processors'],
    ['卸売・物流・販売検索', '卸売・物流・販売店・飲食店', '#/distribution'],
    ['食品ロス・資源循環', '規格外農産物・フードバンク', '#/loss'],
    ['食品ロス分析', '環境省公表の食品ロス発生量推計（令和5年度464万トン）の推移', '#/loss-analysis'],
    ['地域別食品産業情報', '47都道府県の食品産業', '#/regions'],
    ['実データ統計', '都道府県別農業産出額・食品製造業統計（農林水産省）', '#/data'],
    ['食品施設検索', '市場・直売所・青果店・鮮魚店など全国の食品関連施設', '#/facilities'],
    ['GI産品・食料統計', '地理的表示（GI）登録産品176件、食料自給率など公式統計24指標、食品関連データセット122件', '#/extra'],
    ['需給ダッシュボード', '農業産出額・食品製造業・施設数・GI産品を実データで要約', '#/dashboard'],
    ['全国食品マップ', '食品関連施設32,631件の緯度経度分布（簡易プロット）', '#/map'],
    ['事業者登録（下書き）', '自己申告情報をこのブラウザ内に下書き保存（まだ公開されません）', '#/register'],
    ['マッチング候補整理', '施設・GI産品・登録下書きから候補を整理（契約・決済の仲介はしません）', '#/matching'],
    ['ブックマーク', '事業者・食品を保存（このブラウザ内）', '#/bookmarks'],
    ['AI食相談', '調達・マッチング候補の整理補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', '食品安全配慮と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  page.append(relatedProjectsSection());
  root.replaceChildren(page);
}

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      const info = CATEGORY_INFO[item];
      if (info) {
        const link = el('a', 'button secondary', '出典の公式ページを開く');
        link.href = info.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
        card.append(el('h3', '', item), el('p', '', info.desc),
          el('p', 'meta', `出典：${info.source}／確認日：2026-12-20／確認状態：公式情報で確認。個別の事業者・商品情報は食品施設検索と各公式ページで確認してください。`),
          link);
      } else {
        card.append(el('h3', '', item), el('p', '', '公式情報で確認できる内容がまだありません。'));
      }
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別食品産業情報'), notice(),
    el('p', '', '地域の食品産業は公表統計に基づいて表示し、古い営業状況・価格・在庫を最新情報として扱いません。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const agri = new Map<string, AgriRow>();
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      const r = agri.get(pref);
      card.append(el('h3', '', pref), r
        ? el('p', '', `農業産出額（2023年）：${fmt(r.total)}億円（米 ${fmt(r.rice)}／野菜 ${fmt(r.vegetables)}／果実 ${fmt(r.fruits)}／畜産 ${fmt(r.livestock)}）`)
        : el('p', '', '農業産出額：読み込み中または未取得'));
      if (r) card.append(el('p', 'meta', '出典：農林水産省「生産農業所得統計」（第99次農林水産省統計表）、取得日2026-12-20'));
      const link = el('a', 'button secondary', '施設を検索');
      link.href = `#/facilities?q=${encodeURIComponent(pref)}`;
      const giLink = el('a', 'button secondary', 'GI産品を見る');
      giLink.href = `#/extra?q=${encodeURIComponent(pref)}`;
      const matchLink = el('a', 'button secondary', 'マッチング候補');
      matchLink.href = `#/matching?pref=${encodeURIComponent(pref)}`;
      card.append(link, giLink, matchLink);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
  loadStats().then(d => { for (const r of d.agriByPrefecture2023) agri.set(r.prefecture, r); draw(); }).catch(() => undefined);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。非公開の取引情報や個人住所は登録しないでください。'));
  const key = 'japan-food-network:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '事業者・食品の名称';
  const kind = el('select', 'input');
  for (const k of ['生産者', '食品', '加工会社', '卸売・物流', '販売店', 'その他']) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AI食相談'), notice(),
    el('p', '', 'AIは取引先候補を提示するだけとし、契約成立や品質適合を保証しません。価格・在庫・供給量を推測で確定しません。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：小ロット加工できる会社を探したい）';
  input.setAttribute('aria-label', '食の相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：品目、所在地、供給時期、対応加工方法、対応地域、取引規模、輸送条件、認証・品質条件、公式情報の更新日。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、候補整理の補助に使えます。安全性や契約成立を保証させないでください。'),
      el('p', '', `次の食に関する相談について、調達・マッチング候補の確認項目と整理だけを行ってください。食品の安全性や価格・在庫を断定せず、公式情報で確認すべき点を明示してください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '農林水産省、消費者庁、環境省、自治体の公開情報を優先して調査します。利用規約とライセンスを確認し、無断スクレイピングはしません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '食品の安全性・保存状態・期限を確認できない食品は、譲渡や販売の対象として扱いません。'),
    el('p', '', '法的確認が必要な取引・仲介機能は、確認が完了するまで公開しません。'));
  root.replaceChildren(page);
}

// ===== 実データ（農林水産省統計・OpenStreetMap） =====
interface AgriRow { prefecture: string; total: number|null; crops: number|null; rice: number|null; vegetables: number|null; fruits: number|null; livestock: number|null; beef: number|null; dairy: number|null; pork: number|null; chicken: number|null; eggs: number|null; processed: number|null; income: number|null }
interface StatsData { meta: Record<string,string>; agriByPrefecture2023: AgriRow[]; agriNationalTrend: Array<Record<string,number|null>>; foodManufacturing: Array<{industry:string; establishments:Array<number|null>; employees:Array<number|null>; shipmentsMillionYen:Array<number|null>}>; mfgYears: number[] }
type Facility = [string,string,string,number,number,string,string];

let statsCache: StatsData | null = null;
async function loadStats(): Promise<StatsData> {
  if (statsCache) return statsCache;
  const res = await fetch('./data/stats.json');
  if (!res.ok) throw new Error(`統計データ取得失敗: ${res.status}`);
  statsCache = await res.json() as StatsData;
  return statsCache;
}
function fmt(v: number|null|undefined): string { return v == null ? '未表示' : v.toLocaleString('ja-JP'); }
function table(headers: string[], rows: string[][]): HTMLElement {
  const wrap = el('div', 'table-wrap');
  const t = el('table', 'data-table');
  const thead = el('thead'); const htr = el('tr');
  for (const h of headers) htr.append(el('th', '', h));
  thead.append(htr);
  const tbody = el('tbody');
  for (const row of rows) { const tr = el('tr'); for (const c of row) tr.append(el('td', '', c)); tbody.append(tr); }
  t.append(thead, tbody); wrap.append(t);
  return wrap;
}

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ統計'), notice(), el('p', '', '統計データを読み込んでいます…'));
  root.replaceChildren(page);
  let data: StatsData;
  try { data = await loadStats(); } catch { page.append(el('p', '', '統計データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  page.replaceChildren(el('h1', '', '実データ統計'), notice());
  page.append(el('p', 'meta', `出典：${data.meta.agriSource}／取得日：${data.meta.retrievedAt}／対象：${data.meta.agriPeriod}／利用条件：${data.meta.license}`));

  page.append(el('h2', '', '都道府県別農業産出額（2023年・単位：億円）'));
  const search = el('input', 'input'); search.placeholder = '都道府県名で検索'; search.setAttribute('aria-label', '都道府県名で検索');
  const sort = el('select', 'input');
  const sortKeys: Array<[keyof AgriRow, string]> = [['total','農業産出額'],['rice','米'],['vegetables','野菜'],['fruits','果実'],['livestock','畜産'],['beef','肉用牛'],['dairy','乳用牛'],['pork','豚'],['eggs','鶏卵'],['income','生産農業所得']];
  for (const [k,label] of sortKeys) { const o = el('option', '', `${label}の多い順`); o.value = k; sort.append(o); }
  const agriBox = el('div');
  const drawAgri = () => {
    const q = search.value.trim();
    const key = sort.value as keyof AgriRow;
    const rows = data.agriByPrefecture2023.filter(r => !q || r.prefecture.includes(q))
      .slice().sort((a,b) => ((b[key] as number|null) ?? -1) - ((a[key] as number|null) ?? -1));
    const max = Math.max(...rows.map(r => r.total ?? 0), 1);
    agriBox.replaceChildren(
      el('p', 'meta', `${rows.length}都道府県を表示（全47都道府県）。秘匿・該当なしは「未表示」で、推測補完していません。`),
      table(['順位','都道府県','農業産出額','耕種','米','野菜','果実','畜産','肉用牛','乳用牛','豚','鶏卵','加工農産物','生産農業所得','規模'],
        rows.map((r,i) => [String(i+1), r.prefecture, fmt(r.total), fmt(r.crops), fmt(r.rice), fmt(r.vegetables), fmt(r.fruits), fmt(r.livestock), fmt(r.beef), fmt(r.dairy), fmt(r.pork), fmt(r.eggs), fmt(r.processed), fmt(r.income), '█'.repeat(Math.max(1, Math.round((r.total ?? 0)/max*20)))])));
  };
  search.addEventListener('input', drawAgri); sort.addEventListener('change', drawAgri); drawAgri();
  page.append(search, sort, agriBox);

  page.append(el('h2', '', '農業総産出額の全国推移（単位：億円）'));
  page.append(table(['年','農業総産出額','耕種','米','野菜','果実','畜産'],
    data.agriNationalTrend.map(r => [String(r.year), fmt(r.total), fmt(r.crops), fmt(r.rice), fmt(r.vegetables), fmt(r.fruits), fmt(r.livestock)])));
  page.append(el('p', 'meta', '全国推計値です。都道府県別推計値の合計とは一致しない場合があります。'));

  page.append(el('h2', '', '食品製造業の構造（事業所数・従業者数・製造品出荷額等）'));
  page.append(el('p', 'meta', `出典：${data.meta.mfgSource}／対象：${data.meta.mfgPeriod}`));
  const yearSel = el('select', 'input');
  data.mfgYears.forEach((y,i) => { const o = el('option', '', `${y}年`); o.value = String(i); if (i === data.mfgYears.length-1) o.selected = true; yearSel.append(o); });
  const mfgBox = el('div');
  const drawMfg = () => {
    const i = Number(yearSel.value);
    mfgBox.replaceChildren(table(['産業区分',`事業所数（${data.mfgYears[i]}年）`,`従業者数（人）`,`製造品出荷額等（100万円）`],
      data.foodManufacturing.map(r => [r.industry, fmt(r.establishments[i]), fmt(r.employees[i]), fmt(r.shipmentsMillionYen[i])])));
  };
  yearSel.addEventListener('change', drawMfg); drawMfg();
  page.append(yearSel, mfgBox);
  const srcLink = el('a', 'button secondary', '農林水産省の公式ページを開く');
  srcLink.href = data.meta.agriUrl ?? ''; srcLink.target = '_blank'; srcLink.rel = 'noopener noreferrer';
  page.append(srcLink);
}

let facilitiesCache: Facility[] | null = null;
async function renderFacilities(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '食品施設検索（市場・直売所・食品関連店舗）'), notice(), el('p', '', '施設データを読み込んでいます…'));
  root.replaceChildren(page);
  let meta: { total:number; chunks:number; categories:Record<string,number>; source:string; license:string; retrievedAt:string; note:string };
  try {
    meta = await (await fetch('./data/facilities-meta.json')).json();
    if (!facilitiesCache) {
      const parts = await Promise.all(Array.from({length: meta.chunks}, (_,i) => fetch(`./data/facilities-${i}.json`).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Facility[]>; })));
      facilitiesCache = parts.flat();
    }
  } catch { page.append(el('p', '', '施設データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  const all = facilitiesCache;
  page.replaceChildren(el('h1', '', '食品施設検索（市場・直売所・食品関連店舗）'), notice());
  page.append(el('p', 'meta', `全${meta.total.toLocaleString('ja-JP')}件／出典：${meta.source}／利用条件：${meta.license}／取得日：${meta.retrievedAt}。${meta.note}`));
  const search = el('input', 'input'); search.placeholder = '施設名・住所で検索（例：直売所、青森）'; search.setAttribute('aria-label', '施設名・住所で検索');
  search.value = hashQuery().get('q') ?? '';
  const cat = el('select', 'input');
  const allOpt = el('option', '', 'すべての分類'); allOpt.value = ''; cat.append(allOpt);
  for (const [name,count] of Object.entries(meta.categories)) { const o = el('option', '', `${name}（${count.toLocaleString('ja-JP')}件）`); o.value = name; cat.append(o); }
  const initialCat = hashQuery().get('cat') ?? '';
  if (initialCat && initialCat in meta.categories) cat.value = initialCat;
  const sortSel = el('select', 'input'); sortSel.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['name', '並び順：施設名順'], ['category', '並び順：分類・施設名順'], ['info', '並び順：住所・営業時間・公式サイトの記載が多い順']] as Array<[string, string]>) {
    const o = el('option', '', label); o.value = v; sortSel.append(o);
  }
  const infoWrap = el('label', 'field');
  const infoOnly = document.createElement('input'); infoOnly.type = 'checkbox';
  infoWrap.append(infoOnly, el('span', '', '営業時間または公式サイトの記載がある施設のみ（記載は投稿データで未確認の場合があります）'));
  const csvBtn = el('button', 'button secondary', '絞り込み結果を出典付きCSVで保存'); csvBtn.type = 'button';
  const box = el('div');
  const pager = el('div', 'row');
  let pageNo = 0; const PER = 50;
  const filtered = (): Facility[] => {
    const q = search.value.trim();
    const rows = all.filter(r => (!cat.value || r[1] === cat.value) && (!q || r[0].includes(q) || r[2].includes(q)) && (!infoOnly.checked || r[5] || r[6]));
    const infoScore = (r: Facility) => (r[2] ? 1 : 0) + (r[5] ? 1 : 0) + (r[6] ? 1 : 0);
    if (sortSel.value === 'category') rows.sort((a, b) => a[1].localeCompare(b[1], 'ja') || a[0].localeCompare(b[0], 'ja'));
    else if (sortSel.value === 'info') rows.sort((a, b) => infoScore(b) - infoScore(a) || a[0].localeCompare(b[0], 'ja'));
    else rows.sort((a, b) => a[0].localeCompare(b[0], 'ja'));
    return rows;
  };
  csvBtn.addEventListener('click', () => {
    const rows = filtered();
    const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
    const lines = [['施設名', '分類', '住所（未確認の場合あり）', '緯度', '経度', '営業時間（未確認の場合あり）', '公式サイト（投稿データ）', '出典', '取得日'].join(',')];
    for (const r of rows) lines.push([r[0], r[1], r[2] || '未確認', r[3], r[4], r[5] || '未確認', r[6] || '', 'OpenStreetMap contributors（ODbL 1.0）', meta.retrievedAt].map(esc).join(','));
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'japan-food-network-facilities.csv'; a.click();
    URL.revokeObjectURL(a.href);
  });
  const draw = () => {
    const rows = filtered();
    const pages = Math.max(1, Math.ceil(rows.length / PER));
    pageNo = Math.min(pageNo, pages - 1);
    const slice = rows.slice(pageNo*PER, pageNo*PER+PER);
    const grid = el('div', 'card-grid');
    for (const r of slice) {
      const card = el('article', 'card');
      card.append(el('h3', '', r[0]), el('p', '', `分類：${r[1]}`),
        el('p', '', `住所：${r[2] || '未確認（地図で確認）'}`),
        el('p', 'meta', `営業時間：${r[5] || '未確認'}／出典：OpenStreetMap（ODbL）`));
      const map = el('a', 'button secondary', '地図で見る');
      map.href = `https://www.openstreetmap.org/?mlat=${r[3]}&mlon=${r[4]}#map=16/${r[3]}/${r[4]}`;
      map.target = '_blank'; map.rel = 'noopener noreferrer';
      card.append(map);
      if (r[6]) { const web = el('a', 'button secondary', '公式サイト'); web.href = r[6]; web.target = '_blank'; web.rel = 'noopener noreferrer'; card.append(web); }
      const bm = el('button', 'button secondary', 'ブックマークに保存'); bm.type = 'button';
      bm.addEventListener('click', () => {
        const key = 'japan-food-network:bookmarks';
        const items = loadBookmarks();
        if (!items.some(i => i.title === r[0] && i.kind === r[1])) {
          items.unshift({ title: r[0], kind: r[1], note: r[2] || '住所未確認（食品施設検索から保存）' });
          localStorage.setItem(key, JSON.stringify(items));
        }
        bm.textContent = '保存済み（このブラウザ内）'; bm.disabled = true;
      });
      card.append(bm);
      grid.append(card);
    }
    if (!slice.length) grid.append(el('p', '', '該当する施設がありません。'));
    box.replaceChildren(el('p', 'meta', `${rows.length.toLocaleString('ja-JP')}件が該当（${pageNo+1} / ${pages}ページ）`), grid);
    pager.replaceChildren();
    const prev = el('button', 'button secondary', '前へ'); prev.type = 'button'; prev.disabled = pageNo === 0;
    prev.addEventListener('click', () => { pageNo--; draw(); window.scrollTo(0,0); });
    const next = el('button', 'button secondary', '次へ'); next.type = 'button'; next.disabled = pageNo >= pages-1;
    next.addEventListener('click', () => { pageNo++; draw(); window.scrollTo(0,0); });
    pager.append(prev, el('span', '', `${pageNo+1} / ${pages}`), next);
  };
  search.addEventListener('input', () => { pageNo = 0; draw(); });
  cat.addEventListener('change', () => { pageNo = 0; draw(); });
  sortSel.addEventListener('change', () => { pageNo = 0; draw(); });
  infoOnly.addEventListener('change', () => { pageNo = 0; draw(); });
  draw();
  page.append(search, cat, sortSel, infoWrap, csvBtn, box, pager);
}


interface GiProduct { number: number; name: string; area: string; registered: string; url: string }
interface ExtraIndicator { code: string; name: string; unit: string; stat: string }
interface ExtraDataset { title: string; organization: string | null; license: string | null; modified: string; url: string; notes: string }
interface ExtraMeta {
  meta: Record<string, string>; giProducts: GiProduct[]; indicators: ExtraIndicator[];
  regions: string[]; datasets: ExtraDataset[]; chunks: string[]; recordTotal: number;
  counts: { gi: number; indicators: number; records: number; datasets: number };
}
type ExtraRecord = [number, number, number, number, number, number];
let extraCache: { meta: ExtraMeta; records: ExtraRecord[] } | null = null;

async function renderExtra(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', 'GI産品・食料統計（実データ）'), notice(), el('p', '', 'データを読み込んでいます…'));
  root.replaceChildren(page);
  let meta: ExtraMeta; let records: ExtraRecord[];
  try {
    if (!extraCache) {
      const m = await (await fetch('./data/extra-meta.json')).json() as ExtraMeta;
      const parts = await Promise.all(m.chunks.map(c => fetch(`./data/${c}`).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExtraRecord[]>; })));
      extraCache = { meta: m, records: parts.flat() };
    }
    meta = extraCache.meta; records = extraCache.records;
  } catch { page.append(el('p', '', 'データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  const md = meta.meta;
  page.replaceChildren(el('h1', '', 'GI産品・食料統計（実データ）'), notice());
  page.append(el('p', 'meta', `地理的表示（GI）登録産品${meta.counts.gi}件／公式統計${meta.counts.indicators}指標・${meta.counts.records.toLocaleString('ja-JP')}件／食品関連データセット${meta.counts.datasets}件。取得日：${md.retrievedAt}`));

  page.append(el('h2', '', '地理的表示（GI）登録産品'));
  page.append(el('p', 'meta', `出典：${md.giSource}／利用条件：${md.giLicense} ${md.giNote}`));
  const giSearch = el('input', 'input'); giSearch.placeholder = '産品名・都道府県で検索（例：夕張、牛、沖縄県）'; giSearch.setAttribute('aria-label', 'GI産品を検索');
  giSearch.value = hashQuery().get('q') ?? '';
  const giBox = el('div');
  const drawGi = () => {
    const q = giSearch.value.trim();
    const rows = meta.giProducts.filter(g => !q || g.name.includes(q) || g.area.includes(q));
    const grid = el('div', 'card-grid');
    for (const g of rows.slice(0, 100)) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = g.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', g.name), el('p', '', `登録番号：第${g.number}号／地域：${g.area}`),
        el('p', 'meta', `登録年月日：${g.registered}／出典：農林水産省 GI登録産品一覧`), link);
      grid.append(card);
    }
    giBox.replaceChildren(el('p', 'meta', `${rows.length}件が該当${rows.length > 100 ? '（先頭100件を表示。検索で絞り込んでください）' : ''}`), grid);
  };
  giSearch.addEventListener('input', drawGi); drawGi();
  page.append(giSearch, giBox);

  page.append(el('h2', '', '食料自給率の要約（全国・最新年）'));
  const selfRows: string[][] = [];
  for (let idx = 0; idx <= 6; idx++) {
    const ind = meta.indicators[idx]; if (!ind) continue;
    const nat = records.filter(r => r[0] === idx && r[1] === 0).sort((a, b) => a[2] - b[2]);
    const last = nat[nat.length - 1]; const prevR = nat[nat.length - 2];
    if (!last) { selfRows.push([ind.name, '未取得', '未取得', '未取得']); continue; }
    const diff = prevR ? `${last[3] - prevR[3] >= 0 ? '+' : ''}${(last[3] - prevR[3]).toFixed(1)}ポイント（加工計算）` : '未取得';
    selfRows.push([ind.name, `${last[2]}${last[5] === 1 ? '年度' : '年'}`, `${last[3].toLocaleString('ja-JP')}${ind.unit}${last[4] ? '（速報）' : ''}`, diff]);
  }
  page.append(table(['指標', '最新年', '全国の値', '前年との差'], selfRows));
  page.append(el('p', 'meta', `出典：${md.dashSource}（食料需給表）／利用条件：${md.dashLicense}／取得日：${md.retrievedAt}。前年との差は公式数値から加工計算した値で、将来の見通しではありません。品目別の算出方法は公式ページで確認してください。`));

  page.append(el('h2', '', '食料・食品関連の公式統計'));
  page.append(el('p', 'meta', `出典：${md.dashSource}／利用条件：${md.dashLicense} ${md.dashNote}`));
  const indSel = el('select', 'input'); indSel.setAttribute('aria-label', '統計指標を選択');
  meta.indicators.forEach((ind, i) => { const o = el('option', '', `${ind.name}（${ind.unit || '単位表示なし'}）`); o.value = String(i); indSel.append(o); });
  const statBox = el('div');
  const drawStat = () => {
    const idx = Number(indSel.value); const ind = meta.indicators[idx] ?? meta.indicators[0]!;
    const rows = records.filter(r => r[0] === idx);
    const national = rows.filter(r => r[1] === 0).sort((a, b) => a[2] - b[2]);
    const latestYear = Math.max(...rows.map(r => r[2]));
    const latest = rows.filter(r => r[2] === latestYear).sort((a, b) => b[3] - a[3]);
    const period = rows[0]?.[5] === 1 ? '年度' : '年';
    const val = (r: ExtraRecord) => `${r[3].toLocaleString('ja-JP')}${ind.unit}${r[4] ? '（速報）' : ''}`;
    statBox.replaceChildren(
      el('p', 'meta', `${ind.name}／単位：${ind.unit || '表示なし'}／統計調査：${ind.stat || '表示なし'}／収録${rows.length.toLocaleString('ja-JP')}件。値がない年・地域は掲載していません。`),
      el('h3', '', `最新${period}（${latestYear}${period}）の地域別`),
      table(['順位', '地域', `値（${ind.unit || '単位表示なし'}）`], latest.map((r, i) => [String(i + 1), meta.regions[r[1]] ?? '地域表示なし', val(r)])),
      el('h3', '', '全国の推移'),
      table([period, `全国（${ind.unit || '単位表示なし'}）`], national.map(r => [`${r[2]}${period}`, val(r)])));
  };
  indSel.addEventListener('change', drawStat); drawStat();
  page.append(indSel, statBox);

  page.append(el('h2', '', '食品関連データセット・カタログ'));
  page.append(el('p', 'meta', `出典：${md.catalogSource}／利用条件：${md.catalogLicense} ${md.catalogNote}`));
  const dsSearch = el('input', 'input'); dsSearch.placeholder = 'データセット名・機関名で検索'; dsSearch.setAttribute('aria-label', 'データセットを検索');
  const dsBox = el('div');
  const drawDs = () => {
    const q = dsSearch.value.trim();
    const rows = meta.datasets.filter(d => !q || (d.title ?? '').includes(q) || (d.organization ?? '').includes(q));
    const grid = el('div', 'card-grid');
    for (const d of rows.slice(0, 50)) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', 'カタログを開く');
      link.href = d.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', d.title ?? '名称表示なし'),
        el('p', '', `機関：${d.organization ?? '表示なし'}／更新日：${d.modified || '表示なし'}`),
        el('p', 'meta', `ライセンス表示：${d.license ?? '表示なし（本体の利用条件は個別確認が必要）'}`), link);
      grid.append(card);
    }
    dsBox.replaceChildren(el('p', 'meta', `${rows.length}件が該当${rows.length > 50 ? '（先頭50件を表示。検索で絞り込んでください）' : ''}。メタデータのみで、本体データは取り込んでいません。`), grid);
  };
  dsSearch.addEventListener('input', drawDs); drawDs();
  page.append(dsSearch, dsBox);
}


// ===== 需給ダッシュボード・全国食品マップ・事業者登録下書き =====
interface FacilitiesMeta { total:number; chunks:number; categories:Record<string,number>; source:string; license:string; retrievedAt:string; note:string }
let facilitiesMetaCache: FacilitiesMeta | null = null;
async function loadFacilitiesMeta(): Promise<FacilitiesMeta> {
  if (facilitiesMetaCache) return facilitiesMetaCache;
  const res = await fetch('./data/facilities-meta.json');
  if (!res.ok) throw new Error(`施設メタ取得失敗: ${res.status}`);
  facilitiesMetaCache = await res.json() as FacilitiesMeta;
  return facilitiesMetaCache;
}
async function loadFacilities(): Promise<Facility[]> {
  if (facilitiesCache) return facilitiesCache;
  const meta = await loadFacilitiesMeta();
  const parts = await Promise.all(Array.from({length: meta.chunks}, (_,i) => fetch(`./data/facilities-${i}.json`).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Facility[]>; })));
  facilitiesCache = parts.flat();
  return facilitiesCache;
}
function statCard(value: string, label: string): HTMLElement {
  const card = el('article', 'card stat-card');
  card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
  return card;
}

async function renderDashboard(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '需給ダッシュボード（実データ要約）'), notice(), el('p', '', 'データを読み込んでいます…'));
  root.replaceChildren(page);
  let stats: StatsData; let facMeta: FacilitiesMeta; let extraMeta: ExtraMeta;
  try {
    [stats, facMeta, extraMeta] = await Promise.all([
      loadStats(), loadFacilitiesMeta(),
      fetch('./data/extra-meta.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExtraMeta>; }),
    ]);
  } catch { page.append(el('p', '', 'データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  page.replaceChildren(el('h1', '', '需給ダッシュボード（実データ要約）'), notice());
  page.append(el('p', '', '既に組み込み済みの公的統計・公開データを要約表示します。前年比や割合は公式数値から加工計算した値で、価格・在庫・供給量の予測ではありません。'));

  const trend = stats.agriNationalTrend.slice().sort((a,b) => Number(a.year) - Number(b.year));
  const latest = trend[trend.length-1]; const prev = trend[trend.length-2];
  const yoy = latest && prev && latest.total != null && prev.total ? ((latest.total - prev.total) / prev.total * 100) : null;
  const mfgIdx = stats.mfgYears.length - 1;
  const foodMfg = stats.foodManufacturing.find(r => r.industry === '食料品製造業');
  const cards = el('div', 'card-grid');
  cards.append(
    statCard(latest?.total != null ? `${fmt(latest.total)}億円` : '未表示', `農業総産出額（${latest?.year ?? '年未表示'}年・全国推計）`),
    statCard(yoy == null ? '未表示' : `${yoy >= 0 ? '+' : ''}${yoy.toFixed(1)}%`, '農業総産出額の前年比（加工計算）'),
    statCard(foodMfg ? `${fmt(foodMfg.establishments[mfgIdx])}事業所` : '未表示', `食料品製造業の事業所数（${stats.mfgYears[mfgIdx]}年）`),
    statCard(foodMfg ? `${fmt(foodMfg.shipmentsMillionYen[mfgIdx])}百万円` : '未表示', `食料品製造業の製造品出荷額等（${stats.mfgYears[mfgIdx]}年調査・前年実績）`),
    statCard(`${facMeta.total.toLocaleString('ja-JP')}件`, '食品関連施設（市場・直売所・食品関連店舗）'),
    statCard(`${extraMeta.counts.gi}件`, '地理的表示（GI）登録産品'),
    statCard(`${FOOD_LOSS_TREND[FOOD_LOSS_TREND.length - 1]!.total}万トン`, `食品ロス発生量（${FOOD_LOSS_TREND[FOOD_LOSS_TREND.length - 1]!.fiscalYear}・環境省推計）`),
  );
  page.append(cards);
  page.append(el('p', 'meta', `出典：${stats.meta.agriSource}／${stats.meta.mfgSource}／取得日：${stats.meta.retrievedAt}。調査対象範囲が年により異なるため、食品製造業の単純比較には注意してください。`));

  page.append(el('h2', '', '農業産出額の多い都道府県（2023年・上位10）'));
  const prefRows = stats.agriByPrefecture2023.filter(r => r.total != null).slice().sort((a,b) => (b.total ?? 0) - (a.total ?? 0));
  const prefSum = prefRows.reduce((sum,r) => sum + (r.total ?? 0), 0);
  page.append(table(['順位','都道府県','農業産出額（億円）','都道府県合計に対する割合（加工計算）','畜産（億円）','野菜（億円）'],
    prefRows.slice(0,10).map((r,i) => [String(i+1), r.prefecture, fmt(r.total), prefSum ? `${((r.total ?? 0)/prefSum*100).toFixed(1)}%` : '未表示', fmt(r.livestock), fmt(r.vegetables)])));
  page.append(el('p', 'meta', '全国推計値と都道府県別推計値の合計は一致しない場合があるため、割合の分母は都道府県別推計値の合計です。秘匿・該当なしは推測補完していません。'));

  page.append(el('h2', '', '食品関連施設の分類別件数'));
  const catRows = Object.entries(facMeta.categories).sort((a,b) => b[1]-a[1]);
  page.append(table(['順位','分類','件数','全施設に対する割合（加工計算）'],
    catRows.map(([name,count],i) => [String(i+1), name, count.toLocaleString('ja-JP'), facMeta.total ? `${(count/facMeta.total*100).toFixed(1)}%` : '未表示'])));
  page.append(el('p', 'meta', `出典：${facMeta.source}／利用条件：${facMeta.license}／取得日：${facMeta.retrievedAt}。利用者投稿データのため営業状況は未確認の場合があります。`));

  page.append(el('h2', '', '詳しく見る'));
  const links = el('div', 'row');
  for (const [label, href] of [['実データ統計','#\/data'],['食品施設検索','#\/facilities'],['GI産品・食料統計','#\/extra'],['全国食品マップ','#\/map'],['食品ロス分析','#/loss-analysis']] as Array<[string,string]>) {
    const a = el('a', 'button secondary', label); a.href = href; links.append(a);
  }
  page.append(links);
}

async function renderFoodMap(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '全国食品マップ（簡易分布図）'), notice(), el('p', '', '施設データを読み込んでいます…'));
  root.replaceChildren(page);
  let meta: FacilitiesMeta; let all: Facility[];
  try { meta = await loadFacilitiesMeta(); all = await loadFacilities(); }
  catch { page.append(el('p', '', '施設データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  page.replaceChildren(el('h1', '', '全国食品マップ（簡易分布図）'), notice());
  page.append(el('p', '', '食品関連施設の緯度経度をプロットした簡易分布図です。地図タイルは使っておらず、正確な所在地・営業状況を示すものではありません。個別施設は食品施設検索から地図で確認してください。'));
  page.append(el('p', 'meta', `全${meta.total.toLocaleString('ja-JP')}件／出典：${meta.source}／利用条件：${meta.license}／取得日：${meta.retrievedAt}。${meta.note}`));
  const cat = el('select', 'input'); cat.setAttribute('aria-label', '分類を選択');
  const allOpt = el('option', '', 'すべての分類'); allOpt.value = ''; cat.append(allOpt);
  for (const [name,count] of Object.entries(meta.categories)) { const o = el('option', '', `${name}（${count.toLocaleString('ja-JP')}件）`); o.value = name; cat.append(o); }
  const countLine = el('p', 'meta');
  const canvas = document.createElement('canvas');
  canvas.width = 900; canvas.height = 760;
  canvas.style.width = '100%'; canvas.style.height = 'auto';
  canvas.style.background = '#fff'; canvas.style.border = '1px solid var(--border)'; canvas.style.borderRadius = '12px';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', '食品関連施設の緯度経度分布図');
  const draw = () => {
    const rows = all.filter(r => !cat.value || r[1] === cat.value);
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // 本土は固定範囲、沖縄・南西諸島は左下の別枠に描く（縮尺は本土と異なる）
    const lonMin=129, lonMax=146.5, latMin=30, latMax=46;
    const inset = { x: 16, y: 548, w: 248, h: 196, lonMin: 122.8, lonMax: 131.5, latMin: 24, latMax: 28.6 };
    ctx.fillStyle = '#ffffff'; ctx.fillRect(inset.x, inset.y, inset.w, inset.h);
    ctx.strokeStyle = '#94a3b8'; ctx.strokeRect(inset.x, inset.y, inset.w, inset.h);
    ctx.fillStyle = '#334155'; ctx.font = '14px sans-serif';
    ctx.fillText('沖縄・南西諸島（別枠・縮尺別）', inset.x + 8, inset.y + 20);
    let plotted = 0; let insetPlotted = 0;
    ctx.fillStyle = '#1d4ed8';
    for (const r of rows) {
      if (r[4] >= inset.lonMin && r[4] <= inset.lonMax && r[3] >= inset.latMin && r[3] <= inset.latMax) {
        const x = inset.x + (r[4]-inset.lonMin)/(inset.lonMax-inset.lonMin)*inset.w;
        const y = inset.y + (inset.latMax-r[3])/(inset.latMax-inset.latMin)*inset.h;
        ctx.fillRect(x, y, 2, 2); plotted++; insetPlotted++;
      } else if (r[4] >= lonMin && r[4] <= lonMax && r[3] >= latMin && r[3] <= latMax) {
        const x = (r[4]-lonMin)/(lonMax-lonMin)*canvas.width;
        const y = (latMax-r[3])/(latMax-latMin)*canvas.height;
        ctx.fillRect(x, y, 2, 2); plotted++;
      }
    }
    const outside = rows.length - plotted;
    countLine.textContent = `${rows.length.toLocaleString('ja-JP')}件のうち${plotted.toLocaleString('ja-JP')}件を描画しています（分類：${cat.value || 'すべて'}、沖縄・南西諸島の別枠 ${insetPlotted.toLocaleString('ja-JP')}件、描画範囲外 ${outside.toLocaleString('ja-JP')}件）。点の位置は投稿データの緯度経度で、営業状況・住所は未確認の場合があります。`;
  };
  cat.addEventListener('change', draw); draw();
  const link = el('a', 'button secondary', '食品施設検索で個別に確認する'); link.href = '#/facilities';
  page.append(cat, countLine, canvas, el('div', 'row'), link);
}

interface BusinessDraft { name: string; kind: string; prefecture: string; summary: string; url: string; publishConsent: boolean; savedAt: string }
function renderRegister(): void {
  const page = el('section', '');
  page.append(el('h1', '', '事業者登録（自己申告・下書き）'), notice(),
    el('p', 'lead', 'これは登録内容の下書きをこのブラウザ内にのみ保存する機能です。まだ公開されず、他者からは見えません。共有保存と公開審査は未実装です。'),
    el('p', '', '自己申告情報と公式に確認済みの情報は区別します。生産量・在庫量などの機密情報、個人住所、非公開の連絡先は入力しないでください。公開を選択した情報だけが、将来の公開審査の対象になります。決済や契約の仲介は扱いません。'));
  const key = 'japan-food-network:business-drafts';
  const load = (): BusinessDraft[] => { try { const v = JSON.parse(localStorage.getItem(key) ?? '[]') as BusinessDraft[]; return Array.isArray(v) ? v : []; } catch { return []; } };
  let items = load();
  const listCard = el('div', 'card');
  const draw = () => {
    listCard.replaceChildren(el('h2', '', `保存済み下書き（${items.length}件・このブラウザ内のみ）`));
    if (!items.length) listCard.append(el('p', '', '下書きはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除'); del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.name}」の下書きを削除しますか？`)) return;
        items = items.filter(x => x !== item);
        localStorage.setItem(key, JSON.stringify(items)); draw();
      });
      row.append(el('span', '', `${item.name}／${item.kind}／${item.prefecture}／公開選択：${item.publishConsent ? '公開を希望（未審査・未公開）' : '公開しない'}／保存日：${item.savedAt}`), del);
      listCard.append(row, el('p', 'meta', `自己申告（未確認）：${item.summary || '未入力'}${item.url ? `／公式URL（自己申告）：${item.url}` : ''}`));
    }
    if (items.length) {
      const exp = el('button', 'button secondary', '下書きをJSONで書き出す'); exp.type = 'button';
      exp.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'japan-food-network-business-drafts.json'; a.click();
        URL.revokeObjectURL(a.href);
      });
      listCard.append(exp);
    }
  };
  draw();
  const form = el('form', 'form');
  const name = el('input', 'input'); name.required = true; name.placeholder = '事業者名（公開可能な名称）'; name.setAttribute('aria-label', '事業者名');
  const kind = el('select', 'input'); kind.setAttribute('aria-label', '事業者の種類');
  for (const k of [...PRODUCERS, ...PROCESSORS, ...DISTRIBUTION]) { const o = el('option', '', k); o.value = k; kind.append(o); }
  const pref = el('select', 'input'); pref.setAttribute('aria-label', '都道府県');
  for (const pf of PREFECTURES) { const o = el('option', '', pf); o.value = pf; pref.append(o); }
  const summary = el('input', 'input'); summary.placeholder = '対応内容（自己申告・公開可能な範囲のみ）'; summary.setAttribute('aria-label', '対応内容');
  const url = el('input', 'input'); url.type = 'url'; url.placeholder = '公式URL（任意）'; url.setAttribute('aria-label', '公式URL');
  const consentWrap = el('label', 'field');
  const consent = document.createElement('input'); consent.type = 'checkbox';
  consentWrap.append(consent, el('span', '', '将来の公開審査で、この下書きの公開を希望します（現時点では公開されません）'));
  const submit = el('button', 'button', '下書きを保存する（このブラウザ内）'); submit.type = 'submit';
  form.append(name, kind, pref, summary, url, consentWrap, submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ name: name.value.trim(), kind: kind.value, prefecture: pref.value, summary: summary.value.trim(), url: url.value.trim(), publishConsent: consent.checked, savedAt: new Date().toISOString().slice(0,10) });
    localStorage.setItem(key, JSON.stringify(items));
    draw(); form.reset();
  });
  page.append(form, listCard);
  root.replaceChildren(page);
}


// ===== マッチング候補整理（ルールベース・仲介なし） =====
const MATCH_PURPOSES: Array<{ label: string; categories: string[]; note: string }> = [
  { label: '販売先・食品店舗を探す', categories: ['青果店','鮮魚店','精肉店','惣菜・デリ','パン屋','菓子店','酒類販売店','茶販売店','コーヒー販売店','飲料販売店','チーズ販売店','健康食品店'], note: '仕入・取引条件は各事業者の公式情報で確認してください。' },
  { label: '直売所・市場を探す', categories: ['農産物直売所・農場直売','市場'], note: '出荷条件・営業状況は未確認の場合があります。' },
  { label: '醸造・製造の手がかりを探す', categories: ['醸造所（ビール等）','ワイナリー','蒸留所','酒蔵（清酒醸造）'], note: 'OEM・小ロット受託の可否は掲載データでは未確認です。受託できると断定しません。' },
  { label: '地域特産品・GI産品を探す', categories: ['農産物直売所・農場直売','市場','青果店','鮮魚店','精肉店'], note: 'GI産品は農林水産省の公式一覧に基づきます。認証の有効性や安全性を保証しません。' },
  { label: '食品ロス活用の手がかりを探す', categories: ['農産物直売所・農場直売','市場','惣菜・デリ'], note: '安全性・保存状態・期限を確認できない食品は譲渡や販売の対象として扱いません。食品寄附は農林水産省の公式案内も確認してください。' },
];

async function renderMatching(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', 'マッチング候補整理'), notice(), el('p', '', '候補データを読み込んでいます…'));
  root.replaceChildren(page);
  let facMeta: FacilitiesMeta; let all: Facility[]; let extraMeta: ExtraMeta;
  try {
    facMeta = await loadFacilitiesMeta(); all = await loadFacilities();
    extraMeta = await fetch('./data/extra-meta.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExtraMeta>; });
  } catch { page.append(el('p', '', '候補データを取得できませんでした（未取得）。時間をおいて再度お試しください。')); return; }
  page.replaceChildren(el('h1', '', 'マッチング候補整理'), notice());
  page.append(el('p', 'lead', '既存の公開データ（食品関連施設・GI登録産品）と、このブラウザ内の事業者登録下書き（自己申告・未審査）から、条件に合う候補をルールベースで整理します。AIが適合性・安全性・契約成立を保証するものではなく、決済や契約の仲介も行いません。価格・在庫・供給量・受託可否は未確認のため、各事業者の公式情報で確認してください。'));
  page.append(el('p', 'meta', `施設${facMeta.total.toLocaleString('ja-JP')}件／出典：${facMeta.source}／利用条件：${facMeta.license}／取得日：${facMeta.retrievedAt}。GI登録産品${extraMeta.counts.gi}件／出典：農林水産省 地理的表示（GI）登録産品一覧。住所が未記載の施設は都道府県で絞り込むと候補から外れます（所在地を推測で補完しません）。`));

  const purpose = el('select', 'input'); purpose.setAttribute('aria-label', '目的を選択');
  MATCH_PURPOSES.forEach((mp, i) => { const o = el('option', '', mp.label); o.value = String(i); purpose.append(o); });
  const pref = el('select', 'input'); pref.setAttribute('aria-label', '都道府県を選択');
  const allPref = el('option', '', 'すべての都道府県'); allPref.value = ''; pref.append(allPref);
  for (const pf of PREFECTURES) { const o = el('option', '', pf); o.value = pf; pref.append(o); }
  const initialPref = hashQuery().get('pref') ?? '';
  if (PREFECTURES.includes(initialPref)) pref.value = initialPref;
  const keyword = el('input', 'input');
  keyword.placeholder = 'キーワード（任意：品目・施設名・産品名など）';
  keyword.setAttribute('aria-label', 'キーワード');
  keyword.value = hashQuery().get('q') ?? '';
  const box = el('div');

  const draw = () => {
    const mp = MATCH_PURPOSES[Number(purpose.value)] ?? MATCH_PURPOSES[0]!;
    const q = keyword.value.trim();
    const cats = new Set(mp.categories);
    const scored = all
      .filter(r => cats.has(r[1]) && (!pref.value || r[2].includes(pref.value)) && (!q || r[0].includes(q) || r[2].includes(q) || r[1].includes(q)))
      .map(r => ({ r, score: (r[2] ? 1 : 0) + (r[5] ? 1 : 0) + (r[6] ? 1 : 0) + (q && r[0].includes(q) ? 2 : 0) + (pref.value && r[2].includes(pref.value) ? 2 : 0) }))
      .sort((a, b) => b.score - a.score || a.r[0].localeCompare(b.r[0], 'ja'));
    const gi = extraMeta.giProducts.filter(g => (!pref.value || g.area.includes(pref.value)) && (!q || g.name.includes(q) || g.area.includes(q)));
    let drafts: BusinessDraft[] = [];
    try { const v = JSON.parse(localStorage.getItem('japan-food-network:business-drafts') ?? '[]') as BusinessDraft[]; drafts = Array.isArray(v) ? v : []; } catch { drafts = []; }
    const draftHits = drafts.filter(d => (!pref.value || d.prefecture === pref.value) && (!q || d.name.includes(q) || d.kind.includes(q) || d.summary.includes(q)));

    box.replaceChildren();
    box.append(el('p', 'meta', `目的：${mp.label}／対象分類：${mp.categories.join('・')}。${mp.note}`));
    box.append(el('h2', '', `施設候補（${scored.length.toLocaleString('ja-JP')}件中 上位${Math.min(30, scored.length)}件）`));
    box.append(el('p', 'meta', '並び順は住所・営業時間・公式サイトの記載の多さと条件一致による整理で、推薦順位や適合性の保証ではありません。'));
    const grid = el('div', 'card-grid');
    for (const { r } of scored.slice(0, 30)) {
      const card = el('article', 'card');
      card.append(el('h3', '', r[0]), el('p', '', `分類：${r[1]}／住所：${r[2] || '未確認（地図で確認）'}`),
        el('p', 'meta', `営業時間：${r[5] || '未確認'}／確認状態：公開投稿データ（未確認の場合あり）／出典：OpenStreetMap（ODbL）`));
      const map = el('a', 'button secondary', '地図で見る');
      map.href = `https://www.openstreetmap.org/?mlat=${r[3]}&mlon=${r[4]}#map=16/${r[3]}/${r[4]}`;
      map.target = '_blank'; map.rel = 'noopener noreferrer';
      card.append(map);
      if (r[6]) { const web = el('a', 'button secondary', '公式サイト'); web.href = r[6]; web.target = '_blank'; web.rel = 'noopener noreferrer'; card.append(web); }
      const bm = el('button', 'button secondary', 'ブックマークに保存'); bm.type = 'button';
      bm.addEventListener('click', () => {
        const items = loadBookmarks();
        if (!items.some(i => i.title === r[0] && i.kind === r[1])) {
          items.unshift({ title: r[0], kind: r[1], note: r[2] || '住所未確認（マッチング候補から保存）' });
          localStorage.setItem('japan-food-network:bookmarks', JSON.stringify(items));
        }
        bm.textContent = '保存済み（このブラウザ内）'; bm.disabled = true;
      });
      card.append(bm);
      grid.append(card);
    }
    if (!scored.length) grid.append(el('p', '', '条件に合う施設候補がありません。都道府県を「すべて」にするか、キーワードを変えてください。住所未記載の施設は都道府県絞り込みでは表示されません。'));
    box.append(grid);

    box.append(el('h2', '', `GI登録産品の候補（${gi.length}件）`));
    const giGrid = el('div', 'card-grid');
    for (const g of gi.slice(0, 20)) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = g.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', g.name), el('p', '', `登録番号：第${g.number}号／地域：${g.area}`),
        el('p', 'meta', '出典：農林水産省 GI登録産品一覧／確認状態：公式情報'), link);
      giGrid.append(card);
    }
    if (!gi.length) giGrid.append(el('p', '', '条件に合うGI登録産品がありません。'));
    box.append(giGrid);

    box.append(el('h2', '', `事業者登録下書き（自己申告・未審査・このブラウザ内のみ：${draftHits.length}件）`));
    if (!draftHits.length) box.append(el('p', '', '条件に合う下書きはありません。下書きは公開されておらず、他者の候補としては表示されません。'));
    for (const d of draftHits) {
      box.append(el('p', '', `${d.name}／${d.kind}／${d.prefecture}／自己申告（未確認）：${d.summary || '未入力'}／公開選択：${d.publishConsent ? '公開を希望（未審査・未公開）' : '公開しない'}`));
    }
    box.append(el('h2', '', '連絡前の確認項目'));
    box.append(el('p', '', '品目・数量・供給時期、所在地と配送条件、温度管理、認証・表示（アレルゲン・原産地は公式表示で確認）、価格と支払条件、公式情報の更新日を確認してください。本サイトは取引の仲介・保証を行いません。'));
  };
  purpose.addEventListener('change', draw);
  pref.addEventListener('change', draw);
  keyword.addEventListener('input', draw);
  draw();
  page.append(purpose, pref, keyword, box);
}


// ===== 食品ロス分析（環境省公表の推計値）・関連プロジェクト連携 =====
// 出典：環境省「我が国の食品ロスの発生量の推計値（令和５年度）の公表について」（2025年6月27日公表、2026-12-23確認）
// 事業系は食品リサイクル法に基づく事業者報告等、家庭系は市町村実態調査等をもとにした推計値。端数処理により合計と内訳が一致しない場合がある。
const FOOD_LOSS_TREND: Array<{ fiscalYear: string; total: number; business: number; household: number }> = [
  { fiscalYear: '平成24年度（2012年度）', total: 643, business: 331, household: 312 },
  { fiscalYear: '平成25年度（2013年度）', total: 632, business: 330, household: 302 },
  { fiscalYear: '平成26年度（2014年度）', total: 621, business: 339, household: 282 },
  { fiscalYear: '平成27年度（2015年度）', total: 646, business: 357, household: 289 },
  { fiscalYear: '平成28年度（2016年度）', total: 643, business: 352, household: 291 },
  { fiscalYear: '平成29年度（2017年度）', total: 612, business: 328, household: 284 },
  { fiscalYear: '平成30年度（2018年度）', total: 600, business: 324, household: 276 },
  { fiscalYear: '令和元年度（2019年度）', total: 570, business: 309, household: 261 },
  { fiscalYear: '令和2年度（2020年度）', total: 522, business: 275, household: 247 },
  { fiscalYear: '令和3年度（2021年度）', total: 523, business: 279, household: 244 },
  { fiscalYear: '令和4年度（2022年度）', total: 472, business: 236, household: 236 },
  { fiscalYear: '令和5年度（2023年度）', total: 464, business: 231, household: 233 },
];
const FOOD_LOSS_SOURCE_URL = 'https://www.env.go.jp/press/press_00002.html';

const RELATED_PROJECTS: Array<{ name: string; note: string; url: string }> = [
  { name: 'JAPAN AGRI INTELLIGENCE', note: '農業・生産側の全国データ（生産者・産地の確認に）', url: 'https://japan-agri-intelligence.pages.dev' },
  { name: 'JAPAN MARINE INTELLIGENCE', note: '水産・漁業の全国データ（水産物の確認に）', url: 'https://japan-marine-intelligence.pages.dev' },
  { name: 'JAPAN LOGISTICS INTELLIGENCE', note: '物流・配送の全国データ（食品輸送の確認に）', url: 'https://japan-logistics-intelligence.pages.dev' },
  { name: 'JAPAN CONSUMER INTELLIGENCE', note: '消費者保護・商品安全（回収情報は公式発表を優先）', url: 'https://japan-consumer-intelligence.pages.dev' },
  { name: 'JAPAN RESOURCE LOOP', note: '資源循環（食品副産物・再資源化の確認に）', url: 'https://japan-resource-loop.pages.dev' },
  { name: 'JAPAN TRADE INTELLIGENCE', note: '貿易の全国データ（食品輸出入の確認に）', url: 'https://japan-trade-intelligence.pages.dev' },
  { name: 'JAPAN ECO INTELLIGENCE', note: '環境の全国データ（食品ロスと環境負荷の確認に）', url: 'https://japan-eco-intelligence.pages.dev' },
];

function relatedProjectsSection(): HTMLElement {
  const wrap = el('section', '');
  wrap.append(el('h2', '', '関連プロジェクト連携'));
  wrap.append(el('p', '', '食に関係する全国プラットフォームへのリンクです。各サイトのデータ・出典・確認状態はリンク先で確認してください。本サイトが他サイトの内容の正確性や食品の安全性を保証するものではありません。'));
  const grid = el('div', 'card-grid');
  for (const proj of RELATED_PROJECTS) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', 'サイトを開く');
    link.href = proj.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', proj.name), el('p', '', proj.note), link);
    grid.append(card);
  }
  wrap.append(grid);
  return wrap;
}

function renderLossAnalysis(): void {
  const page = el('section', '');
  page.append(el('h1', '', '食品ロス分析（公式推計）'), notice());
  page.append(el('p', '', '環境省が公表した食品ロス発生量の推計値（事業系は食品リサイクル法に基づく事業者からの報告等、家庭系は市町村に対する実態調査等がもと）を表示します。推計値であり、個別の事業者・食品の安全性や廃棄状況を示すものではありません。'));
  const latest = FOOD_LOSS_TREND[FOOD_LOSS_TREND.length - 1]!;
  const prev = FOOD_LOSS_TREND[FOOD_LOSS_TREND.length - 2]!;
  const first = FOOD_LOSS_TREND[0]!;
  const pct = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
  const cards = el('div', 'card-grid');
  cards.append(
    statCard(`${latest.total}万トン`, `食品ロス発生量（${latest.fiscalYear}・推計）`),
    statCard(`${latest.business}万トン`, 'うち事業系食品ロス（推計）'),
    statCard(`${latest.household}万トン`, 'うち家庭系食品ロス（推計）'),
    statCard(pct((latest.total - prev.total) / prev.total * 100), '前年度比（加工計算）'),
    statCard(pct((latest.total - first.total) / first.total * 100), `${first.fiscalYear}比（加工計算）`),
  );
  page.append(cards);
  page.append(el('p', 'meta', '出典：環境省「我が国の食品ロスの発生量の推計値（令和５年度）の公表について」（2025年6月27日公表、2026-12-23確認）。端数処理により合計と内訳の計が一致しない場合があります。前年度比・基準年度比は公表値からの加工計算です。'));
  page.append(el('h2', '', '食品ロス発生量の推移（単位：万トン）'));
  const max = Math.max(...FOOD_LOSS_TREND.map(r => r.total), 1);
  page.append(table(['年度', '計', 'うち事業系', 'うち家庭系', '前年度差（加工計算）', '事業系の割合（加工計算）', '規模'],
    FOOD_LOSS_TREND.map((r, i) => [
      r.fiscalYear, String(r.total), String(r.business), String(r.household),
      i === 0 ? '—' : `${r.total - FOOD_LOSS_TREND[i - 1]!.total >= 0 ? '+' : ''}${r.total - FOOD_LOSS_TREND[i - 1]!.total}`,
      `${(r.business / r.total * 100).toFixed(1)}%`,
      '█'.repeat(Math.max(1, Math.round(r.total / max * 20))),
    ])));
  page.append(el('h2', '', '削減目標（公式方針）'));
  page.append(el('p', '', '食品ロス削減推進法に基づく基本的な方針（令和7年3月25日閣議決定）では、家庭系食品ロスは2000年度比で2030年度までに半減（早期達成を目指す）、事業系食品ロスは2000年度比で2030年度までに60％削減の目標が定められています。2000年度の数値はこのページの推計表には含まれていないため、達成率はここでは計算しません（未確認として扱い、推測補完しません）。'));
  const csvBtn = el('button', 'button secondary', '推移表を出典付きCSVで保存');
  csvBtn.type = 'button';
  csvBtn.addEventListener('click', () => {
    const lines = [
      '# 出典：環境省「我が国の食品ロスの発生量の推計値（令和５年度）の公表について」（2025年6月27日公表）',
      `# ${FOOD_LOSS_SOURCE_URL}`,
      '# 推計値。端数処理により合計と内訳の計が一致しない場合があります。前年度差・事業系割合は加工計算です。',
      '年度,計（万トン）,うち事業系（万トン）,うち家庭系（万トン）,前年度差（万トン・加工計算）,事業系の割合（%・加工計算）',
      ...FOOD_LOSS_TREND.map((r, i) => [r.fiscalYear, r.total, r.business, r.household,
        i === 0 ? '' : r.total - FOOD_LOSS_TREND[i - 1]!.total,
        (r.business / r.total * 100).toFixed(1)].join(',')),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'japan-food-loss-trend.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const srcLink = el('a', 'button secondary', '環境省の公式ページを開く');
  srcLink.href = FOOD_LOSS_SOURCE_URL; srcLink.target = '_blank'; srcLink.rel = 'noopener noreferrer';
  const lossLink = el('a', 'button secondary', '食品ロス・資源循環のカテゴリを見る');
  lossLink.href = '#/loss';
  const links = el('div', 'row');
  links.append(csvBtn, srcLink, lossLink);
  page.append(links);
  page.append(relatedProjectsSection());
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/producers')) categorySearch('生産者・産地検索', '生産量や在庫量などの機密情報は、事業者本人が公開を選択した場合のみ取り扱います。', PRODUCERS, '生産者で検索（例：漁業）');
  else if (hash.startsWith('#/foods')) categorySearch('食品・食材検索', '用途・加工方法・原材料・産地・供給時期から検索できる構造を目指します。', FOODS, '食品で検索（例：水産物）');
  else if (hash.startsWith('#/processors')) categorySearch('食品加工・製造ネットワーク', '事業者が公開した対応可能な加工内容を中心に掲載します。', PROCESSORS, '加工で検索（例：OEM）');
  else if (hash.startsWith('#/distribution')) categorySearch('卸売・物流・販売ネットワーク', '温度管理や輸送品質は、事業者の申告内容と確認済み情報を区別します。', DISTRIBUTION, '流通で検索（例：冷蔵）');
  else if (hash.startsWith('#/loss-analysis')) renderLossAnalysis();
  else if (hash.startsWith('#/loss')) categorySearch('食品ロス・資源循環', '食品の安全性・保存状態・期限を確認できない場合は、譲渡や販売の対象として扱いません。', LOSS, '食品ロスで検索（例：フードバンク）');
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/facilities')) void renderFacilities();
  else if (hash.startsWith('#/extra')) void renderExtra();
  else if (hash.startsWith('#/dashboard')) void renderDashboard();
  else if (hash.startsWith('#/map')) void renderFoodMap();
  else if (hash.startsWith('#/register')) renderRegister();
  else if (hash.startsWith('#/matching')) void renderMatching();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
