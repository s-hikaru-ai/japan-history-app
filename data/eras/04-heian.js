/* 平安 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "heian", name: "平安", start: 794, end: 1185, placeNames: "provinces",
  events: [
    { id: "heiankyo", category: "政策", year: 794, title: "平安京への遷都", importance: 3,
      description: "桓武天皇が長岡京から平安京へ都を移した。東北では朝廷と蝦夷の戦いが続き、802年には坂上田村麻呂が胆沢城を築いて、指導者の阿弖流為が降伏した。",
      background: "長岡京の工事の責任者だった藤原種継が暗殺され、関わりを疑われた早良親王が抗議の死を遂げた。その後の疫病や不幸は親王の祟りと恐れられ、桓武天皇は新しい都へ移ることを決めた。",
      keyPersons: ["桓武天皇", "和気清麻呂", "坂上田村麻呂", "阿弖流為", "早良親王"],
      impact: "東北への遠征と都づくりは人びとに重い負担となり、805年に両方とも打ち切られた。都はその後1000年以上続き、日本の文化の中心となる。",
      trivia: "田村麻呂ゆかりの京都の清水寺には、1994年に阿弖流為と母礼の碑が建てられた。敵として戦った二人を、田村麻呂は助けようとしたと伝わる。",
      relatedPrefIds: ["kyoto", "iwate", "osaka"] },
    { id: "masakado", category: "合戦", year: 939, title: "平将門の乱", importance: 2,
      description: "関東の武士・平将門が国府を次々に攻め落とし、「新皇」を名乗った。同じ頃に瀬戸内海では藤原純友が蜂起。地方の武士の力を朝廷に見せつけた出来事となった。",
      background: "始まりは、土地や結婚をめぐる平氏の一族の争いだった。頼ってきた者をかばって国府と対立した将門は、常陸国府を攻め落としたことで、朝廷に背く立場となってしまう。",
      keyPersons: ["平将門", "平貞盛", "藤原秀郷", "藤原純友", "興世王"],
      impact: "朝廷は地方の武士の力を借りなければ乱を鎮められなかった。貞盛と秀郷の子孫は武家の名門となり、武士の時代への種がまかれる。",
      trivia: "東京・大手町の将門の首塚は、高層ビルの谷間で今も大切に守られている。乱の平定を祈ったのが始まりとされる成田山には、将門を慕う人は参らないという言い伝えもある。",
      relatedPrefIds: ["ibaraki", "tochigi", "chiba", "tokyo", "ehime"] },
    { id: "genpei", category: "合戦", year: 1183, title: "平家の都落ち", importance: 3,
      description: "倶利伽羅峠で平氏を破った木曽義仲が都へ迫り、平氏は安徳天皇を奉じて西国へ落ちた。鎌倉の源頼朝、北陸道から入京した義仲、西へ逃れた平氏、平泉の奥州藤原氏が並び立つ。",
      background: "平清盛が亡くなり、養和の飢饉が西日本を襲って、都の平氏は兵も食糧も集めにくくなっていた。倶利伽羅峠で大軍を失い、木曽義仲の進撃を止める力は残っていなかった。",
      keyPersons: ["木曽義仲", "平宗盛", "後白河法皇", "源頼朝", "平維盛", "藤原秀衡"],
      impact: "都に入った義仲は、兵の乱暴や皇位への口出しで孤立し、翌年に頼朝の送った義経らの軍に討たれた。平氏は屋島に拠点を築いて、もう一度力を盛り返そうとする。",
      trivia: "都落ちの途中、平忠度は引き返して歌の師の藤原俊成に自作の歌を託した。俊成は朝敵となった忠度の名を伏せ、「よみ人知らず」として勅撰集に載せたという。",
      relatedPrefIds: ["toyama", "ishikawa", "nagano", "kyoto", "hyogo", "iwate"] },
    { id: "dannoura", category: "合戦", year: 1185, title: "壇ノ浦の戦い", importance: 3,
      description: "一ノ谷、屋島と敗れた平氏は、関門海峡の壇ノ浦で源義経らの軍に追い詰められ滅亡した。幼い安徳天皇も入水し、武家が政治を担う時代へと移っていく。",
      background: "屋島を失った平氏に残されたのは、長門の彦島だけだった。源範頼の軍が九州を押さえて退路を断ち、義経は瀬戸内の水軍を味方につけて、海での決戦に臨んだ。",
      keyPersons: ["源義経", "平知盛", "平宗盛", "二位尼（平時子）", "安徳天皇", "建礼門院"],
      impact: "平氏は滅び、三種の神器の剣は海に沈んだとされる。頼朝と義経は対立し、義経の追討を理由に守護・地頭が置かれて、鎌倉の支配が全国に広がった。",
      trivia: "関門海峡のヘイケガニは、甲羅の模様が怒った人の顔に見え、平氏の無念が乗り移ったと語られてきた。潮の流れが勝敗を分けたという説も有名。",
      relatedPrefIds: ["yamaguchi", "fukuoka", "kagawa"] }
  ],
  territories: [
    { name: "朝廷の支配域", color: "#6b4a75", regions: ["kinai", "omi", "ise", "kii", "tamba", "harima", "hokuriku", "echigo", "shinano", "owari_mino", "mikawa", "tokai", "kai", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "satsuma"], to: 1000, description: "平安京を中心に、国司が諸国を治めた。" },
    { name: "朝廷下の東国", color: "#a8742a", regions: ["kanto_n", "kanto_s", "mutsu", "dewa"], to: 850, description: "東北への遠征の拠点となった地域。" },
    { name: "蝦夷", color: "#35506b", regions: ["tohoku_n"], to: 850, description: "阿弖流為らが朝廷軍に抵抗した。" },
    { name: "平将門", color: "#8c2332", regions: ["kanto_n", "kanto_s"], from: 939, to: 940, description: "常陸・下野・上野などの国府を制圧。翌940年に討たれた。" },
    { name: "平氏", color: "#8c2332", regions: ["aki", "suo_nagato", "kibi", "sanuki_awa", "iyo", "chikuzen"], from: 1180, description: "瀬戸内海と日宋貿易を基盤に栄え、都落ちの後は屋島や彦島に拠った。" },
    { name: "源頼朝", color: "#35506b", regions: ["kanto_s", "kanto_n", "tokai", "kai"], from: 1180, to: 1184, description: "鎌倉を本拠に、東国の武士をまとめ上げた。" },
    { name: "木曽義仲", color: "#6f7b46", regions: ["shinano", "echigo", "hokuriku"], from: 1180, to: 1184, description: "信濃で挙兵し、北陸道を進んで入京。翌1184年に敗死した。" },
    { name: "源氏", color: "#35506b", regions: ["kanto_s", "kanto_n", "tokai", "kai", "shinano", "echigo", "hokuriku", "mikawa", "owari_mino", "omi", "kinai", "harima"], from: 1185, description: "頼朝の代官として、弟の範頼・義経が西国へ進軍した。" },
    { name: "奥州藤原氏", color: "#b08a2e", regions: ["tohoku_n", "mutsu", "dewa"], from: 1180, description: "金と馬を背景に平泉で栄えた。1189年に頼朝に滅ぼされる。" }
  ],
  sites: [
    { name: "平安京", x: 536.6, y: 559, type: "capital", description: "794年からの都。以後、明治維新まで長く天皇の居所となった。" },
    { name: "胆沢城", x: 754.9, y: 351, type: "castle", description: "802年に坂上田村麻呂が築いた、東北経営の拠点。", to: 850 },
    { name: "将門の本拠", x: 705.9, y: 506.5, type: "battle", description: "下総国（現在の茨城県坂東市周辺）。将門は940年に藤原秀郷・平貞盛の軍に敗れた。", from: 939, to: 940 },
    { name: "平泉", x: 753.7, y: 360.5, type: "temple", description: "中尊寺金色堂（1124年上棟）に代表される、奥州藤原氏の都。", from: 1180 },
    { name: "鎌倉", x: 690.5, y: 544, type: "capital", description: "1180年に頼朝が入り、武家政権の本拠となった。", from: 1180 },
    { name: "厳島神社", x: 397.7, y: 595, type: "temple", description: "平清盛が篤く信仰し、海上に浮かぶ社殿を整えた。", from: 1180 },
    { name: "倶利伽羅峠", x: 580, y: 476.5, type: "battle", description: "1183年、木曽義仲が平氏の大軍を破った越中・加賀国境の峠。", from: 1183, to: 1183 },
    { name: "屋島", x: 469.8, y: 592, type: "battle", description: "1185年2月、義経が平氏の拠点を急襲した。", from: 1184 },
    { name: "壇ノ浦", x: 342.6, y: 612, type: "battle", description: "1185年3月、源平最後の海戦の地。", from: 1184 }
  ],
  routes: [
    { from: { x: 708.8, y: 440 }, to: { x: 749.2, y: 357.5 }, label: "田村麻呂の北征", color: "#6b2f5a", curve: 0.2, end: 850 },
    { from: { x: 615.6, y: 510 }, to: { x: 542.7, y: 552.5 }, label: "義仲の入京", color: "#4d5a28", curve: 0.75, start: 1183, end: 1183 },
    { from: { x: 514.3, y: 580 }, to: { x: 344.2, y: 620 }, label: "平家の都落ち", color: "#8c2332", curve: -0.2, start: 1183, end: 1183 },
    { from: { x: 522.5, y: 580 }, to: { x: 473.8, y: 595 }, label: "", color: "#1f3f63", curve: -0.3, start: 1185 },
    { from: { x: 465.8, y: 590 }, to: { x: 348.3, y: 614 }, label: "義経の追撃", color: "#1f3f63", curve: -0.2, start: 1185 }
  ]
});
