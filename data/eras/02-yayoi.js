/* 弥生・古墳 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "yayoi", name: "弥生・古墳", start: -1000, end: 592, placeNames: "areas",
  events: [
    { id: "rice", category: "経済", year: -500, yearLabel: "紀元前10〜前5世紀頃", title: "水田稲作のはじまり", importance: 3,
      description: "朝鮮半島から北部九州へ水田稲作が伝わった。開始の時期には諸説あるが、稲作は数百年かけて東へ広がり、余剰の蓄えと土地をめぐる争いが、ムラをクニへと変えていった。",
      background: "大陸の戦乱や気候の変化を背景に、朝鮮半島の南部から水田の技術をもつ人びとが海を渡ってきたと考えられる。北部九州の低い土地は、水を引いて稲を育てるのに向いていた。",
      keyPersons: [],
      impact: "蓄えられる米は、豊かさと同時に貧富の差や争いを生んだ。ムラどうしが争い、まとまって「クニ」となり、やがて王が現れる。",
      trivia: "稲作の始まりは長く紀元前5世紀頃とされてきたが、2003年に炭素の年代測定をもとに約500年古いという説が発表され、大きな議論になった。",
      relatedPrefIds: ["saga", "fukuoka", "osaka", "aomori"] },
    { id: "himiko", category: "外交・貿易", year: 239, title: "卑弥呼、魏に使いを送る", importance: 3,
      description: "『魏志』倭人伝によれば、邪馬台国の女王・卑弥呼は魏へ使者を送り、「親魏倭王」の称号と銅鏡などを授かった。邪馬台国の場所には畿内説と九州説があり、決着していない。",
      background: "2世紀の後半に倭国が大きく乱れ、国々は一人の女性を王に立てることで争いを収めた。南の狗奴国との対立を抱え、卑弥呼は大国の魏の後ろ盾を求めたとみられる。",
      keyPersons: ["卑弥呼", "難升米", "台与", "卑弥弓呼"],
      impact: "卑弥呼の死後に男の王が立つと再び国が乱れ、13歳の台与が女王となって収まったという。その後、中国の史書から倭の記事が途絶え、「空白の4世紀」を経てヤマト王権が姿を現す。",
      trivia: "卑弥呼の墓は「径百余歩」と記される。奈良の箸墓古墳の後円部の大きさがこれに近いことから、卑弥呼の墓とする説がある。",
      relatedPrefIds: ["nara", "saga", "fukuoka", "nagasaki"] },
    { id: "wao", category: "外交・貿易", year: 478, title: "倭王武の上表文", importance: 2,
      description: "倭の五王の一人・武が中国南朝の宋へ使者を送り、国土の平定を述べた。武は雄略天皇にあたるとみられ、ワカタケルの名を刻んだ鉄剣・鉄刀が関東と九州の古墳から出土している。",
      background: "朝鮮半島では、高句麗が南へ勢力を伸ばして百済を圧迫していた。鉄や技術を半島に頼る倭王は、中国の皇帝から高い称号を得て、半島での立場を強めようとした。",
      keyPersons: ["倭王武（雄略天皇）", "ヲワケの臣", "ムリテ"],
      impact: "関東から九州までの豪族が大王に仕える形が見えてくる。この後、中国の王朝へ使いを送る記録はしばらく途絶え、遣隋使まで100年以上の間があく。",
      trivia: "稲荷山古墳の鉄剣の文字は、出土から10年後の1978年、さびを防ぐ作業のためのX線撮影で見つかった。",
      relatedPrefIds: ["saitama", "kumamoto", "osaka", "nara"] }
  ],
  territories: [
    { name: "初期稲作の地", color: "#a8742a", regions: ["chikuzen", "hizen"], to: 0, description: "玄界灘沿岸に、水路や畦を備えた初期の水田が営まれた。" },
    { name: "稲作が広がる西日本", color: "#6f7b46", regions: ["kinai", "harima", "kibi", "aki", "suo_nagato", "sanuki_awa", "iyo", "bungo", "higo"], to: 0, description: "瀬戸内海沿いを経て近畿へ。土器や農具も稲作とともに伝わった。" },
    { name: "邪馬台国 畿内説", color: "#8c2332", regions: ["kinai", "omi", "ise"], from: 200, to: 300, description: "纒向遺跡（奈良県）などを根拠に、大和を中心とする連合とみる説。" },
    { name: "邪馬台国 九州説", color: "#35506b", regions: ["chikuzen", "hizen", "higo"], from: 200, to: 300, description: "倭人伝の行程や大陸との近さから、北部九州に求める説。" },
    { name: "ヤマト王権", color: "#8c2332", regions: ["kinai", "omi", "ise", "kii", "tamba", "harima", "kibi", "owari_mino", "sanuki_awa"], from: 400, description: "大和・河内を中心に各地の豪族と結びつき、巨大な前方後円墳を築いた。" },
    { name: "王権と結ぶ東国の豪族", color: "#a8742a", regions: ["kanto_n", "kanto_s", "shinano", "tokai", "mikawa", "kai"], from: 400, description: "埼玉古墳群などの首長が王権に仕えた。" },
    { name: "筑紫・西国の豪族", color: "#35506b", regions: ["chikuzen", "higo", "hizen", "bungo", "hyuga", "suo_nagato", "aki", "sanin"], from: 400, description: "独自の勢力を保ちながら王権と連携。6世紀には筑紫君磐井が王権と戦う。" }
  ],
  sites: [
    { name: "菜畑遺跡", x: 302.1, y: 637.5, type: "ruins", description: "佐賀県唐津市。日本最古級とされる水田跡が見つかった。", to: 0 },
    { name: "板付遺跡", x: 322, y: 631.5, type: "ruins", description: "福岡市。初期の水田と環濠集落の跡。", to: 0 },
    { name: "纒向遺跡", x: 540.3, y: 582.5, type: "capital", description: "奈良県桜井市。3世紀の大規模集落跡で、畿内説の有力候補地。近くに箸墓古墳がある。", from: 200, to: 300 },
    { name: "吉野ヶ里遺跡", x: 319.1, y: 644, type: "ruins", description: "佐賀県。物見櫓や二重の環濠をもつ、弥生時代最大級の環濠集落跡。", from: 200, to: 300 },
    { name: "大仙陵古墳", x: 526.1, y: 582, type: "ruins", description: "大阪府堺市。全長約500メートル、日本最大の前方後円墳。仁徳天皇陵として宮内庁が管理する。", from: 400 },
    { name: "稲荷山古墳", x: 687.7, y: 503.5, type: "ruins", description: "埼玉県行田市。「獲加多支鹵大王」の名を刻んだ金錯銘鉄剣（国宝）が出土した。", from: 400 }
  ],
  routes: [
    { from: { x: 251.1, y: 557.5 }, to: { x: 303.8, y: 632.5 }, label: "稲作の伝来", color: "#7a5a1e", curve: 0.2, end: 0 },
    { from: { x: 352.3, y: 620 }, to: { x: 514.3, y: 585 }, label: "瀬戸内を東へ", color: "#7a5a1e", curve: 0.22, end: 0 },
    { from: { x: 303.8, y: 625 }, to: { x: 158, y: 440 }, label: "帯方郡を経て魏へ", color: "#8c2332", curve: 0.3, start: 200, end: 300 },
    { from: { x: 303.8, y: 625 }, to: { x: -12.1, y: 710 }, label: "宋へ", color: "#8c2332", curve: 0.18, start: 400 }
  ]
});
