/* 旧石器・縄文 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "jomon", name: "旧石器・縄文", start: -36000, end: -1000, placeNames: "areas",
  events: [
    { id: "obsidian", category: "文化・都市", year: -36000, yearLabel: "約3万8000年前", title: "海を渡った黒曜石", importance: 2,
      description: "後期旧石器時代の人びとは、鋭い石器になる黒曜石を求めて遠くまで移動した。伊豆諸島の神津島で採れた石が本州の遺跡から見つかっており、この頃すでに舟で海を往復していたと考えられている。",
      background: "黒曜石は、割るだけでカミソリのように鋭い刃になる天然のガラス。狩りの槍先や肉を切る道具に欠かせず、良い石を求めて人びとは遠くまで動いた。海面は今より低かったが、神津島と本州の間には海が残っていた。",
      keyPersons: ["相沢忠洋"],
      impact: "石を運ぶ人の動きは、離れた集団どうしを結ぶ最初のネットワークになった。のちの縄文時代には、産地から数百キロ離れたムラにも黒曜石が届くようになる。",
      trivia: "石に含まれる成分を調べると、どこの山で採れたかがわかる。神津島の石が本州で見つかったことは、人類が舟で海を往復した世界でも特に古い証拠の一つとされる。",
      relatedPrefIds: ["tokyo", "shizuoka", "nagano", "gunma", "hokkaido"] },
    { id: "sannai", category: "文化・都市", year: -3000, yearLabel: "紀元前3000年頃", title: "三内丸山の大きなムラ", importance: 3,
      description: "縄文時代中期、青森の三内丸山では大型の掘立柱建物や竪穴住居が並ぶ集落が長く営まれた。クリの利用や、遠方のヒスイ・黒曜石の出土から、定住と広い交易の姿が見えてくる。",
      background: "気候が暖かくなって、海が内陸まで入り込み、豊かな落葉樹の森が広がった。クリやドングリ、魚介に恵まれた青森の海辺では、移動しなくても一年を暮らせる条件がそろっていた。",
      keyPersons: [],
      impact: "狩りと採集だけで大きなムラを長く保った例として、世界的にも注目されている。寒冷化とともに集落は小さくなり、人びとは各地へ分かれて暮らすようになった。",
      trivia: "遺跡の本格的な調査は、県営野球場の建設がきっかけ。発見の大きさから、すでに始まっていた工事が中止され、遺跡の保存が決まった。",
      relatedPrefIds: ["aomori", "niigata", "hokkaido", "iwate", "akita"] }
  ],
  territories: [
    { name: "白滝産黒曜石の圏", color: "#4a6a7c", regions: ["ezo"], to: -10000, description: "北海道の白滝は国内最大級の黒曜石産地。良質な石材が道内各地へ運ばれた。" },
    { name: "信州・神津島産の圏", color: "#8c2332", regions: ["shinano", "kai", "kanto_n", "kanto_s", "tokai"], to: -10000, description: "和田峠周辺や神津島の黒曜石が、中部高地から関東へ行き渡った。" },
    { name: "九州産の圏", color: "#a8742a", regions: ["hizen", "chikuzen", "higo", "bungo", "hyuga", "satsuma"], to: -10000, description: "腰岳（佐賀県）などの石材が九州一帯で使われた。" },
    { name: "円筒土器文化圏", color: "#8c2332", regions: ["tohoku_n"], from: -4000, to: -2000, description: "筒形の土器を共有した、東北北部から北海道南部にかけての文化圏。" },
    { name: "中部高地の縄文文化", color: "#a8742a", regions: ["shinano", "kai", "kanto_s"], from: -4000, to: -2000, description: "立体的な装飾の土器や土偶が数多く作られ、八ヶ岳山麓に集落が密集した。" },
    { name: "西日本の縄文文化", color: "#3f6470", regions: ["aki", "suo_nagato", "kibi", "sanin", "harima", "kinai", "sanuki_awa", "iyo", "tosa", "chikuzen", "bungo", "hizen", "higo", "hyuga", "satsuma"], from: -4000, to: -2000, description: "東日本に比べて集落は小規模で、九州は朝鮮半島南部とも行き来があった。" }
  ],
  sites: [
    { name: "白滝遺跡群", x: 836.3, y: 115, type: "ruins", description: "北海道遠軽町。膨大な量の黒曜石製石器が出土し、出土品は国宝に指定されている。", to: -10000 },
    { name: "岩宿遺跡", x: 680, y: 490, type: "ruins", description: "群馬県みどり市。1946年に相沢忠洋が石器を見つけ、日本列島に旧石器時代があったことを示すきっかけとなった。", to: -10000 },
    { name: "神津島", x: 673.9, y: 600, type: "port", description: "伊豆諸島の黒曜石産地。約3万8000年前には本州へ石が運ばれていた。", to: -10000 },
    { name: "三内丸山遺跡", x: 737.1, y: 269.5, type: "ruins", description: "青森市。紀元前3900〜前2200年頃の大規模集落跡で、世界遺産「北海道・北東北の縄文遺跡群」の一つ。", from: -4000, to: -2000 },
    { name: "尖石遺跡", x: 637.1, y: 509, type: "ruins", description: "長野県茅野市。八ヶ岳西麓を代表する縄文中期の集落跡。", from: -4000, to: -2000 },
    { name: "糸魚川", x: 622.1, y: 458.5, type: "ruins", description: "ヒスイの原産地。ここで採れたヒスイの玉が列島各地へ運ばれた。", from: -4000, to: -2000 }
  ],
  routes: [
    { from: { x: 673.9, y: 597.5 }, to: { x: 664.2, y: 557.5 }, label: "黒曜石の舟路", color: "#8c2332", curve: -0.25, end: -10000 },
    { from: { x: 619.7, y: 455 }, to: { x: 731, y: 267.5 }, label: "ヒスイの道", color: "#2f6b57", curve: 0.28, start: -4000, end: -2000 }
  ]
});
