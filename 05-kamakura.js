/* 鎌倉 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "kamakura", name: "鎌倉", start: 1185, end: 1333, placeNames: "provinces",
  events: [
    { id: "bakufu", category: "政変", year: 1192, title: "源頼朝、征夷大将軍に", importance: 3,
      description: "頼朝は1185年に守護・地頭を置く権限を得て、1192年に征夷大将軍に任じられた。東国の武家政権と京の朝廷が並び立つ時代が始まる。",
      background: "頼朝は1189年に奥州藤原氏を滅ぼして、対抗する武力をなくした。武士の頭にふさわしい官職を望んでいたが、後白河法皇の存命中は認められず、法皇が亡くなった年に任命が実現した。",
      keyPersons: ["源頼朝", "北条政子", "北条時政", "大江広元"],
      impact: "将軍と御家人が「御恩と奉公」で結ばれる仕組みが整い、約700年に及ぶ武家政権の始まりとなった。頼朝の死後は、北条氏が執権として実権を握っていく。",
      trivia: "「いい国つくろう」で覚えた人も多いが、今は守護・地頭を置いた1185年など、幕府が成立した時期には複数の考え方がある。",
      relatedPrefIds: ["kanagawa", "iwate", "shizuoka", "chiba"] },
    { id: "jokyu", category: "合戦", year: 1221, title: "承久の乱", importance: 3,
      description: "後鳥羽上皇が執権・北条義時の追討を命じたが、幕府軍は東海道・東山道・北陸道から攻め上り、約1か月で京を制圧した。上皇は隠岐へ流され、京に六波羅探題が置かれた。",
      background: "3代将軍の源実朝が暗殺され、源氏の将軍が絶えた。朝廷の力を取り戻そうとした後鳥羽上皇は、これを好機とみて、幕府の実権を握る北条義時を討つ命令を出した。",
      keyPersons: ["後鳥羽上皇", "北条義時", "北条政子", "北条泰時", "順徳上皇"],
      impact: "三人の上皇が流され、没収した3000か所余りの所領に東国の武士が地頭として入った。朝廷と幕府の力関係が逆転し、武家の優位が決まる。",
      trivia: "動揺する御家人を前に、政子は頼朝の恩を説いて結束させた。後鳥羽上皇は刀を愛して自ら焼き入れをしたといい、好んだ菊の紋は皇室の紋の始まりとされる。",
      relatedPrefIds: ["kyoto", "kanagawa", "shimane", "niigata"] },
    { id: "genko", category: "合戦", year: 1274, title: "文永の役", importance: 3,
      description: "元と高麗の軍が対馬・壱岐を襲い、博多湾に上陸した。御家人は集団戦法や火薬兵器に苦しみながら応戦し、元軍は撤退する。1281年の弘安の役と合わせて元寇と呼ばれる。",
      background: "モンゴル帝国を受け継いだクビライは、国交を求める国書を何度も日本へ送った。幕府は返事をせず、18歳で執権となった北条時宗のもとで、九州の守りを固めていった。",
      keyPersons: ["北条時宗", "クビライ", "竹崎季長", "宗資国", "少弐景資"],
      impact: "外国との戦いでは新しい土地が得られず、御家人は十分な恩賞をもらえなかった。生活に苦しむ武士の不満が積もり、幕府が倒れる遠い原因となる。",
      trivia: "『蒙古襲来絵詞』に描かれた「てつはう」は、実物が長崎県の鷹島の海底から見つかっている。同じ海で元の軍船の船底も発見され、調査が続く。",
      relatedPrefIds: ["fukuoka", "nagasaki", "kumamoto", "kanagawa"] }
  ],
  territories: [
    { name: "鎌倉幕府の基盤", color: "#35506b", regions: ["kanto_s", "kanto_n", "tokai", "kai", "shinano", "echigo", "mutsu", "dewa", "tohoku_n", "mikawa"], to: 1230, description: "将軍と御家人の主従関係で結ばれた東国。" },
    { name: "朝廷・西国", color: "#6b4a75", regions: ["kinai", "omi", "ise", "kii", "tamba", "harima", "hokuriku", "owari_mino", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "satsuma"], to: 1230, description: "公家や寺社の荘園が多く、朝廷の力がなお強かった。" },
    { name: "鎌倉幕府", color: "#35506b", regions: ["kanto_s", "kanto_n", "tokai", "kai", "shinano", "echigo", "mutsu", "dewa", "tohoku_n", "mikawa", "owari_mino", "hokuriku", "omi", "ise", "kinai", "kii", "tamba", "harima", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa"], from: 1231, description: "執権・北条時宗のもとで、支配が西国にも及んだ。" },
    { name: "九州の御家人", color: "#a8742a", regions: ["higo", "chikuzen", "hizen", "bungo", "hyuga", "satsuma"], from: 1231, description: "少弐・大友・島津らが元軍を迎え撃ち、博多湾の警備を担った。" }
  ],
  sites: [
    { name: "鎌倉", x: 690.5, y: 544, type: "capital", description: "武家政権の都。鶴岡八幡宮を中心に町が整えられた。" },
    { name: "京都", x: 537, y: 559.5, type: "capital", description: "朝廷の所在地。承久の乱の後は六波羅探題が監視にあたった。" },
    { name: "隠岐", x: 431.3, y: 500, type: "ruins", description: "後鳥羽上皇が流された島。上皇はここで生涯を終えた。", from: 1221, to: 1230 },
    { name: "博多", x: 320, y: 630, type: "battle", description: "元軍が上陸した激戦地。1276年から海岸に石築地（防塁）が築かれた。", from: 1231 }
  ],
  routes: [
    { from: { x: 684.5, y: 547.5 }, to: { x: 546.8, y: 562.5 }, label: "幕府軍の西上", color: "#1f3f63", curve: -0.22, start: 1221, end: 1230 },
    { from: { x: 530.5, y: 550 }, to: { x: 439.4, y: 502.5 }, label: "上皇の配流", color: "#6b2f5a", curve: 0.3, start: 1221, end: 1230 },
    { from: { x: 247, y: 555 }, to: { x: 313.9, y: 624 }, label: "元・高麗軍", color: "#8c2332", curve: 0.25, start: 1231 }
  ]
});
