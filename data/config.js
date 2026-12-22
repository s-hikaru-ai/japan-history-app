/* ══════════════════════════════════════════════════════════════
   アプリの設定（時代・都道府県・分類・地図データの取得先）
   ══════════════════════════════════════════════════════════════ */

/* 正確な都道府県の形（TopoJSON / GeoJSON）の取得先。上から順に試し、最初に読めたものを使う。
   object  : TopoJSON の中のオブジェクト名（省略すると最初のもの）
   都道府県は、feature の id（"01"〜"47"）か、name / nam_ja などの県名で見分ける。
   tools/fetch-map.mjs を実行すると data/map/prefectures.topo.js ができ、以後はそちらを使う（ネット不要になる） */
var MAP_SOURCES = [
  { url: "https://cdn.jsdelivr.net/npm/japan-choropleth@0.1.0/data/topojson/prefectures.topojson", object: "prefectures" },
  { url: "https://unpkg.com/japan-choropleth@0.1.0/data/topojson/prefectures.topojson", object: "prefectures" }
];
var MAP_CREDIT = {
  text: "「国土数値情報（行政区域データ）」2025年版（国土交通省）をもとに共同通信社が作成したデータ（CC BY 4.0）を加工して作成",
  url: "https://github.com/kyodo-official/japan-choropleth"
};

/* 時代の一覧。データのファイルがまだ無い時代も、ここに書いてあれば「データ未登録」として表示される */
var ERA_LIST = [
  { id: "jomon", name: "旧石器・縄文", start: -36000, end: -1000 },
  { id: "yayoi", name: "弥生・古墳", start: -1000, end: 592 },
  { id: "nara", name: "飛鳥・奈良", start: 592, end: 794 },
  { id: "heian", name: "平安", start: 794, end: 1185 },
  { id: "kamakura", name: "鎌倉", start: 1185, end: 1333 },
  { id: "sengoku", name: "室町・戦国", start: 1333, end: 1573 },
  { id: "azuchi", name: "安土桃山", start: 1573, end: 1603 },
  { id: "edo", name: "江戸", start: 1603, end: 1853 },
  { id: "meiji", name: "幕末・明治", start: 1853, end: 1912 },
  { id: "modern", name: "大正〜現代", start: 1912, end: 2026 }
];
/* 都道府県データの eraId に使える別名（左の名前で書いても、右の時代として扱う） */
var ERA_ALIAS = { paleolithic: "jomon", kofun: "yayoi", asuka: "nara", muromachi: "sengoku", momoyama: "azuchi", bakumatsu: "meiji", taisho: "modern", showa: "modern", gendai: "modern" };

/* 分類フィルター。words は、出来事の category がどの分類に入るか（複数の分類に入ってもよい）。
   出来事に groups: ["bunka","keizai"] と書けば、category に関係なく直接指定できる */
var CATEGORY_GROUPS = [
  { id: "seiji",   name: "政治", words: ["政治", "政変", "政策", "下剋上", "大名の台頭", "外交・貿易"] },
  { id: "kassen",  name: "合戦", words: ["合戦", "一揆"] },
  { id: "bunka",   name: "文化", words: ["文化", "文化・都市"] },
  { id: "keizai",  name: "経済", words: ["経済", "外交・貿易"] },
  { id: "jinbutsu", name: "人物", words: ["人物", "大名の台頭", "下剋上"] },
  { id: "saigai",  name: "災害", words: ["災害"] }
];

/* 47都道府県の一覧（code は JIS の都道府県コード） */
var PREF_INFO = {
  hokkaido:   { code: "01", name: "北海道", oldNames: "蝦夷地" },
  aomori:     { code: "02", name: "青森県", oldNames: "陸奥国" },
  iwate:      { code: "03", name: "岩手県", oldNames: "陸奥国" },
  miyagi:     { code: "04", name: "宮城県", oldNames: "陸奥国" },
  akita:      { code: "05", name: "秋田県", oldNames: "出羽国・陸奥国" },
  yamagata:   { code: "06", name: "山形県", oldNames: "出羽国" },
  fukushima:  { code: "07", name: "福島県", oldNames: "陸奥国" },
  ibaraki:    { code: "08", name: "茨城県", oldNames: "常陸国・下総国" },
  tochigi:    { code: "09", name: "栃木県", oldNames: "下野国" },
  gunma:      { code: "10", name: "群馬県", oldNames: "上野国" },
  saitama:    { code: "11", name: "埼玉県", oldNames: "武蔵国・下総国" },
  chiba:      { code: "12", name: "千葉県", oldNames: "下総国・上総国・安房国" },
  tokyo:      { code: "13", name: "東京都", oldNames: "武蔵国・下総国・伊豆国" },
  kanagawa:   { code: "14", name: "神奈川県", oldNames: "相模国・武蔵国" },
  niigata:    { code: "15", name: "新潟県", oldNames: "越後国・佐渡国" },
  toyama:     { code: "16", name: "富山県", oldNames: "越中国" },
  ishikawa:   { code: "17", name: "石川県", oldNames: "加賀国・能登国" },
  fukui:      { code: "18", name: "福井県", oldNames: "越前国・若狭国" },
  yamanashi:  { code: "19", name: "山梨県", oldNames: "甲斐国" },
  nagano:     { code: "20", name: "長野県", oldNames: "信濃国" },
  gifu:       { code: "21", name: "岐阜県", oldNames: "美濃国・飛騨国" },
  shizuoka:   { code: "22", name: "静岡県", oldNames: "駿河国・遠江国・伊豆国" },
  aichi:      { code: "23", name: "愛知県", oldNames: "尾張国・三河国" },
  mie:        { code: "24", name: "三重県", oldNames: "伊勢国・伊賀国・志摩国・紀伊国" },
  shiga:      { code: "25", name: "滋賀県", oldNames: "近江国" },
  kyoto:      { code: "26", name: "京都府", oldNames: "山城国・丹後国・丹波国" },
  osaka:      { code: "27", name: "大阪府", oldNames: "摂津国・河内国・和泉国" },
  hyogo:      { code: "28", name: "兵庫県", oldNames: "播磨国・但馬国・淡路国・摂津国・丹波国" },
  nara:       { code: "29", name: "奈良県", oldNames: "大和国" },
  wakayama:   { code: "30", name: "和歌山県", oldNames: "紀伊国" },
  tottori:    { code: "31", name: "鳥取県", oldNames: "因幡国・伯耆国" },
  shimane:    { code: "32", name: "島根県", oldNames: "出雲国・石見国・隠岐国" },
  okayama:    { code: "33", name: "岡山県", oldNames: "備前国・備中国・美作国" },
  hiroshima:  { code: "34", name: "広島県", oldNames: "安芸国・備後国" },
  yamaguchi:  { code: "35", name: "山口県", oldNames: "周防国・長門国" },
  tokushima:  { code: "36", name: "徳島県", oldNames: "阿波国" },
  kagawa:     { code: "37", name: "香川県", oldNames: "讃岐国" },
  ehime:      { code: "38", name: "愛媛県", oldNames: "伊予国" },
  kochi:      { code: "39", name: "高知県", oldNames: "土佐国" },
  fukuoka:    { code: "40", name: "福岡県", oldNames: "筑前国・筑後国・豊前国" },
  saga:       { code: "41", name: "佐賀県", oldNames: "肥前国" },
  nagasaki:   { code: "42", name: "長崎県", oldNames: "肥前国・壱岐国・対馬国" },
  kumamoto:   { code: "43", name: "熊本県", oldNames: "肥後国" },
  oita:       { code: "44", name: "大分県", oldNames: "豊後国・豊前国" },
  miyazaki:   { code: "45", name: "宮崎県", oldNames: "日向国" },
  kagoshima:  { code: "46", name: "鹿児島県", oldNames: "薩摩国・大隅国" },
  okinawa:    { code: "47", name: "沖縄県", oldNames: "琉球王国" }
};
/* 地方のまとまり。「地方」ボタンのズームと、都道府県を選ぶ一覧の見出しに使う */
var PREF_AREAS = [
  { name: "北海道", prefs: ["hokkaido"] },
  { name: "東北", prefs: ["aomori", "iwate", "miyagi", "akita", "yamagata", "fukushima"] },
  { name: "関東", prefs: ["ibaraki", "tochigi", "gunma", "saitama", "chiba", "tokyo", "kanagawa"] },
  { name: "甲信越", prefs: ["niigata", "yamanashi", "nagano"] },
  { name: "北陸", prefs: ["toyama", "ishikawa", "fukui"] },
  { name: "東海", prefs: ["gifu", "shizuoka", "aichi", "mie"] },
  { name: "近畿", prefs: ["shiga", "kyoto", "osaka", "hyogo", "nara", "wakayama"] },
  { name: "中国", prefs: ["tottori", "shimane", "okayama", "hiroshima", "yamaguchi"] },
  { name: "四国", prefs: ["tokushima", "kagawa", "ehime", "kochi"] },
  { name: "九州", prefs: ["fukuoka", "saga", "nagasaki", "kumamoto", "oita", "miyazaki", "kagoshima"] },
  { name: "沖縄", prefs: ["okinawa"] }
];

/* 拠点の種別と印（24×24、中心が 0,0）。種別を増やすときはここに1行足す */
var SITE_TYPES = {
  ruins:   { label: "遺跡・史跡", icon: '<path d="M1.6-6.6a5 5 0 1 1-2.9 9.2C-1.6 5-3.6 6.7-6 6.6-3.7 5.2-4.3 2.4-3.6-1A5.4 5.4 0 0 1 1.6-6.6Z" fill="currentColor"/><circle cx="1.8" cy="-2" r="1.5" fill="#f7f0de"/>' },
  capital: { label: "都",       icon: '<path d="M-8-6.5Q0-4.5 8-6.5V-4Q0-2.2-8-4ZM-6.5-1.6h13V.4h-13ZM-5-3h2.2V7.5H-5ZM2.8-3H5V7.5H2.8Z" fill="currentColor"/>' },
  castle:  { label: "城・館",    icon: '<path d="M0-8.5 5-4.6H3.6V-2.6L7.5.6H5.6V3H-5.6V.6H-7.5L-3.6-2.6V-4.6H-5ZM-7 4H7L8 7.5H-8Z" fill="currentColor"/>' },
  battle:  { label: "合戦・戦災", icon: '<path d="M-6.5-6.5 4 4M6.5-6.5-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M1.5 5.5 5.5 1.5M-1.5 5.5-5.5 1.5M4 4 6.8 6.8M-4 4-6.8 6.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  modern:  { label: "近現代",    icon: '<path d="M-7 7V-1h4.5V7ZM-1.5 7V-8h5V7ZM4.5 7V-3.5h3V7Z" fill="currentColor"/>' },
  temple:  { label: "寺社",      icon: '<path d="M-8-3Q-3-4 0-8 3-4 8-3L7-1H-7ZM-5 0h2V5h-2ZM-1 0h2V5h-2ZM3 0h2V5H3ZM-7 5.8H7V7.6H-7Z" fill="currentColor"/>' },
  port:    { label: "港・海",    icon: '<path d="M-.8-8H.8V1.5H-.8ZM1.8-7Q6.5-4 5.8 0H1.8ZM-1.8-6V0H-6.5ZM-8 2.5H8Q6.5 7 3.5 7H-3.5Q-6.5 7-8 2.5Z" fill="currentColor"/>' }
};
