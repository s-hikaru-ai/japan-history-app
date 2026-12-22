/* 江戸 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "edo", name: "江戸", start: 1603, end: 1853, placeNames: "provinces",
  events: [
    { id: "edobakufu", category: "政変", year: 1603, title: "江戸幕府の成立", importance: 3,
      description: "徳川家康が征夷大将軍となり、江戸に幕府を開いた。大名は親藩・譜代・外様に分けて配置され、要地は幕府や一門が押さえた。265年に及ぶ政権の始まりである。",
      background: "関ヶ原の戦いに勝って全国の大名を動かす力を手にした家康は、豊臣氏とは別の権威として、武家の棟梁である征夷大将軍の地位を得た。大坂には、なお豊臣秀頼が健在だった。",
      keyPersons: ["徳川家康", "徳川秀忠", "豊臣秀頼", "淀殿", "天海"],
      impact: "1615年に豊臣氏が滅びると武家諸法度が定められ、大名の統制が固まった。大きな戦いのない世が250年以上続き、町人の文化や産業が大きく育つ。",
      trivia: "家康はわずか2年で将軍の座を息子の秀忠に譲り、徳川家が代々受け継ぐことを天下に示した。自らは駿府で「大御所」として政治を動かした。",
      relatedPrefIds: ["tokyo", "shizuoka", "osaka", "tochigi", "aichi"] },
    { id: "sakoku", category: "外交・貿易", year: 1641, title: "出島とオランダ商館", importance: 2,
      description: "ポルトガル船の来航禁止に続き、平戸のオランダ商館が長崎の出島へ移された。以後の対外関係は、長崎・対馬・薩摩・松前の「四つの口」を通じて管理された。",
      background: "キリスト教の広がりと、大名が貿易で力をつけることを幕府は警戒した。1637年の島原・天草一揆の衝撃が大きく、布教と結びつくポルトガル船の来航を禁じ、布教をしないオランダとの貿易だけを残した。",
      keyPersons: ["徳川家光", "天草四郎", "松平信綱", "フランソワ・カロン"],
      impact: "貿易と海外の情報を幕府が握り、国内の安定が続いた。オランダ商館長が届ける「風説書」で世界の動きは伝えられ、のちの蘭学の広まりにもつながる。",
      trivia: "出島の広さは約1.5ヘクタール。自由に外へ出られないオランダ人は、ビリヤードやバドミントンを楽しんでいた。長崎の町では、復元された出島を歩くことができる。",
      relatedPrefIds: ["nagasaki", "kagoshima", "hokkaido", "kumamoto"] },
    { id: "ino", category: "文化・都市", year: 1821, title: "伊能図の完成", importance: 2,
      description: "伊能忠敬らが17年をかけて全国の沿岸を歩いて測った成果が『大日本沿海輿地全図』として幕府に納められた。忠敬は1818年に没しており、弟子たちが仕上げた。",
      background: "ロシア船が蝦夷地に現れ、幕府は北の正確な地図を必要としていた。一方の忠敬と師の高橋至時は、地球の大きさを知るために、緯度1度の長さを測りたいと願っていた。二つの目的が重なり、測量の旅が始まる。",
      keyPersons: ["伊能忠敬", "高橋至時", "高橋景保", "間宮林蔵"],
      impact: "驚くほど正確な地図は、幕府の秘密とされた。幕末に来たイギリスの測量船がその正しさに驚いて測量を簡略にしたといい、明治の地図づくりの基礎にもなった。",
      trivia: "忠敬が隠居して学び始めたのは50歳。19歳年下の至時を師と仰ぎ、遺言どおり上野の源空寺で師の隣に眠っている。歩いた距離は、地球一周分に近い。",
      relatedPrefIds: ["chiba", "tokyo", "hokkaido", "nagasaki"] }
  ],
  territories: [
    { name: "幕府領・親藩・譜代の中核", color: "#35506b", regions: ["kanto_s", "kanto_n", "tokai", "mikawa", "owari_mino", "kai", "shinano", "omi", "ise", "kinai", "kii"], description: "江戸・京・大坂を結ぶ要地。尾張・紀伊・水戸には御三家が置かれた。" },
    { name: "前田家", color: "#8c2332", regions: ["hokuriku"], description: "加賀藩。最大の外様大名で「加賀百万石」と呼ばれた。" },
    { name: "伊達家", color: "#4f6f5a", regions: ["mutsu"], description: "仙台藩62万石。図は会津藩なども含む概略。" },
    { name: "毛利家", color: "#7a5a7e", regions: ["suo_nagato"], description: "長州藩。関ヶ原の後、周防・長門の二国に減封された。" },
    { name: "山内家", color: "#3f6b5a", regions: ["tosa"], description: "土佐藩。" },
    { name: "黒田家ほか", color: "#6f7b46", regions: ["chikuzen", "hizen"], description: "福岡藩の黒田家、佐賀藩の鍋島家など。長崎の警備を交代で担った。" },
    { name: "島津家", color: "#a8742a", regions: ["satsuma"], description: "薩摩藩。1609年に琉球へ侵攻し、従属させた。" },
    { name: "琉球王国", color: "#a04a2a", regions: ["ryukyu"], description: "島津氏に従いながら、中国（明・清）への朝貢も続けた。奄美群島は薩摩藩の直轄とされた。" },
    { name: "蝦夷地 アイヌの人びと", color: "#4a6a7c", regions: ["ezo"], description: "アイヌの人びとが暮らす地。渡島半島南部の松前藩が交易を独占した。" }
  ],
  sites: [
    { name: "江戸城", x: 698.6, y: 525.5, type: "castle", description: "将軍の居城。城下は18世紀に人口100万ともいわれる大都市に育った。" },
    { name: "大坂", x: 526.9, y: 575.5, type: "port", description: "諸藩の米や特産物が集まり「天下の台所」と呼ばれた。" },
    { name: "日光東照宮", x: 692.5, y: 472, type: "temple", description: "家康をまつる社。1636年に家光が大規模に造り替えた。", from: 1630 },
    { name: "長崎・出島", x: 298.5, y: 673, type: "port", description: "扇形の人工島。オランダ商館を通じて世界の文物と情報が入った。", from: 1630 },
    { name: "松前", x: 713.2, y: 238.5, type: "castle", description: "アイヌとの交易を担った松前藩の本拠。" },
    { name: "佐渡金山", x: 638.3, y: 408, type: "ruins", description: "1601年に開かれたとされ、幕府の財政を支えた。" },
    { name: "首里城", x: 950.8, y: 694.9, type: "castle", description: "琉球王国の王城。" }
  ],
  routes: [
    { from: { x: 694.6, y: 530 }, to: { x: 542.7, y: 560 }, label: "東海道", color: "#1f3f63", curve: -0.25 },
    { from: { x: 698.6, y: 364 }, to: { x: 344.2, y: 600 }, label: "西廻り航路", color: "#1f4f6b", curve: 0.18, start: 1672 },
    { from: { x: 346.3, y: 617.5 }, to: { x: 520.4, y: 580 }, label: "", color: "#1f4f6b", curve: 0.2, start: 1672 },
    { from: { x: 263.2, y: 560 }, to: { x: 344.2, y: 607.5 }, label: "朝鮮通信使", color: "#8c2332", curve: -0.25, end: 1811 }
  ]
});
