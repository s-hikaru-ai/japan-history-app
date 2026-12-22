/* 時代データの型見本。コピーして data/eras/ に置き、data/index.js の一覧に1行足す。
   （このファイル自体は読み込まれない）
   必須は id だけ。書いていない項目は、画面では表示されないか「準備中」になる。 */
HISTORICAL_DATA.eras.push({
  id: "edo",                       // data/config.js の ERA_LIST と同じ id
  name: "江戸", start: 1603, end: 1853,
  placeNames: "provinces",         // 地名の種類 "provinces"（旧国名）/ "areas"（地方名）
  events: [
    {
      id: "meireki",               // 半角英数字。時代の中で重ならない名前（しおりとURLに使う）
      year: 1657, month: 1,        // 紀元前はマイナス。month は省略可（同じ年の並び順に使う）
      yearLabel: "1657年1月",       // 表示用。省略すると「1657年」
      title: "明暦の大火",
      category: "災害",             // data/config.js の CATEGORY_GROUPS にある言葉
      importance: 3,               // 3=最重要 / 2=主要 / 1=その他
      desc: "最初に見える短い説明。",
      background: "背景・きっかけ。",
      keyPersons: ["徳川家綱", "保科正之"],
      impact: "その後への影響。",
      trivia: "豆知識。",
      relatedPrefIds: ["tokyo"]    // 検索やしおりから開いたとき、地図がこの県のある地方へ移動する
    }
  ],
  territories: [
    { name: "江戸幕府", color: "#35506b", description: "説明。",
      regions: ["kanto_s"],        // data/map/regions.js の地域キー。または points: [[x,y],…]
      from: 1603, to: 1853 }       // 省略すると時代の間ずっと。fromMonth / toMonth も書ける
  ],
  sites: [
    { name: "江戸城", lon: 139.75, lat: 35.69,   // 経度・緯度（地図座標の x / y でもよい）
      type: "castle", description: "説明。",
      only: ["meireki"] }          // この出来事のときだけ出す。importance: 3 なら全国表示でも必ず出る
  ],
  routes: [
    { from: { lon: 139.75, lat: 35.69 }, to: { lon: 135.76, lat: 35.01 },
      label: "東海道", color: "#8c2332", curve: 0.2, start: 1603, end: 1853 }
  ]
});
