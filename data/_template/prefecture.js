/* 都道府県データの型見本。data/prefectures/ のファイルに書き足すか、
   新しいファイルを作って data/index.js の一覧に1行足す。（このファイル自体は読み込まれない） */
Object.assign(PREFECTURE_HISTORY, {
  "tochigi": {                     // data/config.js の PREF_INFO のキー
    name: "栃木県", oldNames: "下野国",
    events: [
      {
        eraId: "edo",              // 時代の id（ERA_ALIAS の別名も可）
        year: "1617年", title: "日光東照宮の創建",
        desc: "一覧に見える短い説明。",
        eventId: "nikko",          // 省略可。クリックしたときに移る全国の出来事の id
        // ここから下を1つでも書くと「詳細解説つき」として進捗に数えられる
        background: "背景・きっかけ。",
        keyPersons: ["徳川家康", "天海"],
        impact: "その後への影響。",
        trivia: "豆知識。",
        relatedPrefIds: ["shizuoka", "tokyo"]
      }
    ]
  }
});
