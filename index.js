/* ══════════════════════════════════════════════════════════════
   歴史データの入口。
   app.js はこの一覧にあるファイルだけを読み込む。データを増やすときは、
   ファイルを作って一覧に1行足す。見つからないファイルがあっても、
   その部分が「データ未登録」と表示されるだけでアプリは止まらない。
   ══════════════════════════════════════════════════════════════ */
var HISTORICAL_DATA = { eras: [] };   // 時代ごとのデータ（data/eras/*.js が追加する）
var PREFECTURE_HISTORY = {};          // 都道府県ごとのデータ（data/prefectures/*.js が追加する）

var DATA_FILES = [
  "data/config.js",
  "data/map/backdrop.js",
  "data/map/nature.js",
  "data/map/regions.js",
  "data/map/places.js",
  "data/map/fallback-geo.js",
  "data/eras/01-jomon.js",
  "data/eras/02-yayoi.js",
  "data/eras/03-nara.js",
  "data/eras/04-heian.js",
  "data/eras/05-kamakura.js",
  "data/eras/06-sengoku.js",
  "data/eras/07-azuchi.js",
  "data/eras/08-edo.js",
  "data/eras/09-meiji.js",
  "data/eras/10-modern.js",
  "data/prefectures/01-hokkaido.js",
  "data/prefectures/02-tohoku.js",
  "data/prefectures/03-kanto.js",
  "data/prefectures/04-chubu.js",
  "data/prefectures/05-kinki.js",
  "data/prefectures/06-chugoku.js",
  "data/prefectures/07-shikoku.js",
  "data/prefectures/08-kyushu-okinawa.js"
];
