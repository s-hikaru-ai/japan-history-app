/* 飛鳥・奈良 の歴史データ（出来事・勢力・拠点・ルート）。書き方は README.md と data/_template/era.js を参照 */
HISTORICAL_DATA.eras.push({
  id: "nara", name: "飛鳥・奈良", start: 592, end: 794, placeNames: "provinces",
  events: [
    { id: "taika", category: "政変", year: 645, title: "乙巳の変", importance: 3,
      description: "中大兄皇子と中臣鎌足らが、飛鳥板蓋宮で蘇我入鹿を討った。続いて都を難波へ移し、天皇を中心とする国づくり、いわゆる大化の改新が始まる。",
      background: "蘇我氏は、蝦夷・入鹿の父子の代に天皇をしのぐほどの力をもち、643年には聖徳太子の子の山背大兄王を滅ぼした。強大な唐の動きも伝わり、国をまとめ直す必要が高まっていた。",
      keyPersons: ["中大兄皇子", "中臣鎌足", "蘇我入鹿", "蘇我蝦夷", "皇極天皇"],
      impact: "蘇我氏の本家が滅び、土地と人びとを国が直接治める方針が打ち出された。中臣鎌足は死の直前に藤原の姓を授かり、その子孫が長く朝廷を動かすことになる。",
      trivia: "二人の出会いは、飛鳥寺での蹴鞠のような遊びの場。皇子の脱げた沓を鎌足が拾ったのが縁になったと『日本書紀』は伝える。",
      relatedPrefIds: ["nara", "osaka"] },
    { id: "hakusukinoe", category: "合戦", year: 663, title: "白村江の戦い", importance: 2,
      description: "滅亡した百済の復興を助けるため倭国は大軍を送ったが、朝鮮半島の白村江で唐・新羅の連合軍に敗れた。侵攻に備えて大宰府に水城や山城が築かれ、九州に防人が置かれた。",
      background: "660年に唐と新羅が百済を滅ぼした。長く交流のあった百済の遺臣から助けを求められ、斉明天皇と中大兄皇子は大軍を送ることを決める。天皇は遠征の途中、筑紫で亡くなった。",
      keyPersons: ["中大兄皇子", "斉明天皇", "鬼室福信", "余豊璋", "阿倍比羅夫"],
      impact: "敗戦の危機感が、国づくりを一気に進めた。水城や山城の築造、近江への遷都、初めての全国的な戸籍を経て、律令国家への道が開かれる。",
      trivia: "対馬の金田城、福岡の大野城、熊本の鞠智城など、この時の山城は今も歩ける。百済から逃れた人びとの技術が、築城を支えた。",
      relatedPrefIds: ["fukuoka", "nagasaki", "kumamoto", "saga", "kagawa", "shiga"] },
    { id: "heijo", category: "政策", year: 710, title: "平城京への遷都", importance: 3,
      description: "元明天皇が藤原京から平城京へ都を移した。唐の長安にならった碁盤目の都には貴族・役人・僧が集い、都と諸国を結ぶ官道が整えられて、律令国家の中心となった。",
      background: "藤原京は南が高く、水はけが悪かったうえ、都の形も唐の長安と大きく違っていた。遣唐使がもたらした最新の情報をもとに、藤原不比等らが新しい都を計画したとみられる。",
      keyPersons: ["元明天皇", "藤原不比等", "聖武天皇", "光明皇后"],
      impact: "『古事記』『日本書紀』が完成し、大仏造立や遣唐使によって国際色豊かな天平文化が花開いた。だが、大きくなった寺院の力が政治に及び、のちの遷都の理由の一つになる。",
      trivia: "平城宮の跡からは、荷札や役人の勤務評定を記した木簡が大量に見つかっている。字を練習した跡や落書きもあり、役人の素顔がのぞく。",
      relatedPrefIds: ["nara", "kyoto", "gunma"] }
  ],
  territories: [
    { name: "倭王権の中枢", color: "#8c2332", regions: ["kinai", "omi", "kii", "ise", "harima", "tamba"], to: 700, description: "飛鳥・難波・近江と、宮は畿内とその周辺を移った。" },
    { name: "地方豪族の国々", color: "#a8742a", regions: ["shinano", "owari_mino", "mikawa", "tokai", "kai", "hokuriku", "kanto_n", "kanto_s", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga"], to: 700, description: "国造などの豪族が治めた地域。やがて国・評（のちの郡）に再編される。" },
    { name: "律令国家", color: "#8c2332", regions: ["kinai", "omi", "ise", "kii", "tamba", "harima", "hokuriku", "echigo", "shinano", "owari_mino", "mikawa", "tokai", "kai", "kanto_n", "kanto_s", "kibi", "aki", "suo_nagato", "sanin", "sanuki_awa", "iyo", "tosa", "chikuzen", "hizen", "higo", "bungo", "hyuga", "mutsu", "dewa"], from: 701, description: "大宝律令（701年）のもと、畿内と七道に国が置かれ、国司が派遣された。" },
    { name: "隼人", color: "#a8742a", regions: ["satsuma"], description: "南九州に暮らした人びと。720年には大きな反乱が起きた。" },
    { name: "蝦夷", color: "#35506b", regions: ["tohoku_n"], description: "東北北部に暮らし、朝廷の支配の外にあった人びと。" }
  ],
  sites: [
    { name: "飛鳥", x: 539.5, y: 586.5, type: "capital", description: "飛鳥板蓋宮など、歴代の宮が営まれた政治の中心地。", to: 700 },
    { name: "難波宮", x: 527.3, y: 576, type: "capital", description: "乙巳の変の後に都が移された、海に開かれた宮。", to: 660 },
    { name: "大宰府", x: 324.8, y: 634.5, type: "castle", description: "九州の統治と外交・防衛を担った役所。北に水城、背後に大野城が築かれた。", from: 660 },
    { name: "白村江", x: 170.1, y: 510, type: "battle", description: "錦江の河口付近とされる海戦の地。倭・百済復興軍が唐・新羅軍に敗れた。", from: 660, to: 670 },
    { name: "平城京", x: 538.2, y: 575.5, type: "capital", description: "710年からの都。752年には東大寺で大仏の開眼供養が行われた。", from: 710 },
    { name: "出雲大社", x: 412.7, y: 540, type: "temple", description: "『古事記』（712年）の国譲り神話に創建が語られる古社。", from: 710 }
  ],
  routes: [
    { from: { x: 311.8, y: 625 }, to: { x: 166, y: 520 }, label: "百済救援の水軍", color: "#8c2332", curve: 0.25, start: 660, end: 670 },
    { from: { x: 518.4, y: 582.5 }, to: { x: 328, y: 625 }, label: "遣唐使の海路", color: "#1f4f6b", curve: 0.2, start: 710 },
    { from: { x: 291.6, y: 640 }, to: { x: -12.1, y: 710 }, label: "唐へ", color: "#1f4f6b", curve: 0.15, start: 710 }
  ]
});
