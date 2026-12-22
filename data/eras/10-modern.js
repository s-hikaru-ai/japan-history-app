/* 大正〜現代 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "modern", name: "大正〜現代", start: 1912, end: 2026, placeNames: "areas",
  events: [
    { id: "kanto1923", category: "災害", year: 1923, title: "関東大震災", importance: 3,
      description: "9月1日、相模湾北部を震源とする大地震が関東を襲い、昼食時の火災も重なって約10万5000人が亡くなった。混乱の中で流言が広がり、多くの朝鮮人や中国人らが殺害された。",
      background: "相模湾の周辺で、海のプレートが陸の下に沈み込む境目が大きくずれ動いた。昼食の支度で火を使う時間に重なり、強い風にあおられて、木造の家が密集する町に火災が広がった。",
      keyPersons: ["後藤新平", "山本権兵衛", "今村明恒"],
      impact: "後藤新平らが進めた復興計画で、幹線道路や公園、鉄筋の小学校が整えられた。経済への打撃は大きく、のちの金融恐慌の原因の一つになる。流言による虐殺は、災害時の情報の怖さを今に伝える。",
      trivia: "9月1日が「防災の日」と定められたのは1960年。隅田公園や浜町公園、横浜の山下公園など、この時に生まれた公園の多くが今も親しまれている。",
      relatedPrefIds: ["tokyo", "kanagawa", "chiba", "saitama"] },
    { id: "end1945", category: "政変", year: 1945, title: "敗戦と占領", importance: 3,
      description: "沖縄での地上戦、各地への空襲、広島と長崎への原爆投下を経て、日本はポツダム宣言を受諾した。連合国軍の占領下で民主化が進み、1947年に日本国憲法が施行された。",
      background: "戦況が悪化する中で本土への空襲が激しさを増し、7月には連合国が降伏を求めるポツダム宣言を出した。広島と長崎への原爆投下とソ連の参戦を受け、昭和天皇の判断で受諾が決まった。",
      keyPersons: ["昭和天皇", "鈴木貫太郎", "ダグラス・マッカーサー", "幣原喜重郎", "吉田茂"],
      impact: "占領のもとで、女性の参政権、農地改革、財閥の解体、日本国憲法の制定が進んだ。1952年に独立を回復するが、沖縄は1972年まで米国の統治下に置かれる。",
      trivia: "降伏を伝える放送の前夜、反対する将校らが録音盤を奪おうと皇居に押し入った。職員が隠し通し、8月15日の正午に放送は無事に流れた。",
      relatedPrefIds: ["okinawa", "hiroshima", "nagasaki", "tokyo"] },
    { id: "tokyo1964", category: "文化・都市", year: 1964, title: "東京五輪と新幹線", importance: 3,
      description: "10月1日に東海道新幹線が開業し、10日にはアジアで初めてのオリンピックが東京で開幕した。高度経済成長のただ中で、太平洋岸の工業地帯へ人と物が集まった。",
      background: "戦後の復興と、国の経済を大きく伸ばす池田内閣の政策が背景にあった。1940年に返上した「幻の東京大会」の思いも重なり、国を挙げて開催の準備と交通網の整備が進められた。",
      keyPersons: ["池田勇人", "十河信二", "島秀雄", "丹下健三", "坂井義則"],
      impact: "新幹線と高速道路が人と物の流れを変え、高度経済成長を後押しした。一方で、東京への集中や公害、町の景観の変化といった課題も残す。",
      trivia: "聖火の最終走者の坂井義則は、1945年8月6日に広島県で生まれた青年だった。言葉がわからなくても通じる施設の絵文字が、本格的に使われた大会でもある。",
      relatedPrefIds: ["tokyo", "osaka", "hiroshima", "aichi", "shizuoka"] },
    { id: "tohoku2011", category: "災害", year: 2011, title: "東日本大震災", importance: 3,
      description: "3月11日、三陸沖を震源とするマグニチュード9.0の地震と巨大津波が東北・関東の沿岸を襲った。死者・行方不明者は2万人を超え（震災関連死を含む）、福島第一原子力発電所で重大な事故が起きた。",
      background: "日本海溝沿いのプレートの境目が、長さ約500キロにわたって一気にずれ動いた。揺れの後に押し寄せた津波は、多くの防潮堤を越え、想定されていた浸水の範囲を大きく上回った。",
      keyPersons: [],
      impact: "防災の考え方が、構造物で防ぐことから、避難を軸に命を守ることへ大きく変わった。エネルギー政策の見直しや、ふるさとに戻れない人びとの問題は、今も続いている。",
      trivia: "「津波てんでんこ」は、それぞれが迷わず高台へ逃げよという三陸の教え。釜石では、日ごろの訓練を生かした子どもたちが率先して避難し、多くの命が助かった。",
      relatedPrefIds: ["iwate", "miyagi", "fukushima", "ibaraki", "chiba"] }
  ],
  territories: [
    { name: "被害の大きい地域", color: "#8c2332", regions: ["kanto_s"], from: 1923, to: 1925, description: "東京・神奈川を中心に、建物の倒壊と火災が広がった。" },
    { name: "日本（本土）", color: "#b59a62", regions: ["shinano", "kai", "tokai", "echigo", "kanto_n", "mutsu", "dewa", "tohoku_n", "ezo", "mikawa", "owari_mino", "hokuriku", "omi", "ise", "kinai", "kii", "tamba", "harima", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "satsuma", "ryukyu"], to: 1944, description: "大正デモクラシーの時代。1925年には男子普通選挙が実現した。" },
    { name: "連合国軍の占領下", color: "#35506b", regions: ["shinano", "kai", "tokai", "echigo", "kanto_n", "kanto_s", "mutsu", "dewa", "tohoku_n", "ezo", "mikawa", "owari_mino", "hokuriku", "omi", "ise", "kinai", "kii", "tamba", "harima", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "satsuma"], from: 1945, to: 1951, description: "GHQの指令のもとで日本政府が統治した。1952年に独立を回復。" },
    { name: "米国の統治下", color: "#a04a2a", regions: ["ryukyu"], from: 1945, to: 1971, description: "沖縄は1972年に日本へ復帰した。奄美群島の復帰は1953年。" },
    { name: "太平洋ベルト", color: "#8c2332", regions: ["tokai", "kanto_s", "mikawa", "owari_mino", "ise", "kinai", "harima", "kibi", "aki", "suo_nagato", "chikuzen"], from: 1960, to: 1975, description: "京浜から北九州まで続く工業地帯。経済成長をけん引した。" },
    { name: "地方圏", color: "#6f7b46", regions: ["shinano", "ezo", "tohoku_n", "dewa", "mutsu", "echigo", "kanto_n", "kai", "hokuriku", "omi", "kii", "tamba", "sanin", "sanuki_awa", "iyo", "tosa", "hizen", "higo", "bungo", "hyuga", "satsuma"], from: 1960, to: 1975, description: "集団就職などで若者が都市へ向かい、過疎が課題となった。" },
    { name: "津波の大きな被災地", color: "#35506b", points: [[770,300],[800,300],[812,360],[795,412],[775,468],[738,466],[742,408],[758,352]], from: 2011, description: "岩手・宮城・福島の太平洋沿岸。広域に津波が押し寄せた。" },
    { name: "日本", color: "#b59a62", regions: ["shinano", "kai", "tokai", "echigo", "kanto_n", "kanto_s", "mutsu", "dewa", "tohoku_n", "ezo", "mikawa", "owari_mino", "hokuriku", "omi", "ise", "kinai", "kii", "tamba", "harima", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "satsuma", "ryukyu"], from: 2011, description: "全国から支援が集まり、復興と防災の見直しが進められた。" },
    { name: "北方四島", color: "#77706a", regions: ["chishima"], from: 1945, description: "1945年にソ連が占領し、現在はロシアが実効支配。日本は固有の領土として返還を求めている。" }
  ],
  sites: [
    { name: "東京", x: 698.6, y: 525.5, type: "modern", description: "震災、空襲、復興、五輪。近現代の節目が刻まれた首都。" },
    { name: "広島", x: 403, y: 590.5, type: "modern", description: "1945年8月6日、世界で初めて原子爆弾が実戦で投下された。原爆ドームは世界遺産。", from: 1945, to: 1951 },
    { name: "長崎", x: 298.5, y: 671.5, type: "modern", description: "1945年8月9日、2発目の原子爆弾が投下された。", from: 1945, to: 1951 },
    { name: "沖縄", x: 950.8, y: 695.8, type: "battle", description: "1945年、住民を巻き込んだ激しい地上戦で、日米合わせて約20万人が亡くなった。", from: 1945, to: 1951 },
    { name: "大阪", x: 526.5, y: 573.5, type: "modern", description: "新幹線の西の終点・新大阪駅が開業。1970年には万国博覧会が開かれた。", from: 1960, to: 1975 },
    { name: "仙台", x: 744.4, y: 397, type: "modern", description: "東北最大の都市。沿岸部が津波で大きな被害を受けた。", from: 2011 },
    { name: "福島第一原発", x: 750.5, y: 439, type: "modern", description: "津波で電源を失い炉心溶融に至った。廃炉作業は長期にわたって続いている。", from: 2011 }
  ],
  routes: [
    { from: { x: 692.5, y: 530 }, to: { x: 532.6, y: 572.5 }, label: "東海道新幹線", color: "#1f3f63", curve: -0.25, start: 1960, end: 1975 },
    { from: { x: 648, y: 520 }, to: { x: 733, y: 400 }, label: "全国からの支援", color: "#8c2332", curve: -0.2, start: 2011 }
  ]
});
