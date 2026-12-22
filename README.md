# 日本史 勢力図と出来事アーカイブ

時代ごとの勢力図・出来事・47都道府県の歴史を、和紙の古地図風の地図でたどるWebアプリです。
ビルド作業は不要で、ファイルを置くだけで動きます。

## 1. 起動する

**いちばん簡単な方法**：`index.html` をダブルクリックして、ブラウザ（Chrome / Edge / Safari / Firefox の最近の版）で開きます。

**公開前の確認におすすめの方法**：フォルダの中で簡易サーバーを動かします。

```
cd nihonshi-archive
python3 -m http.server 8000        # Windows では  py -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開きます。止めるときは Ctrl + C です。

正確な都道府県の地図は、開いたあとにインターネット（CDN）から読み込みます（約1MB、2回目以降はブラウザに残った分を使います）。
届くまでの間と、つながらないときは、同梱の簡易地図を表示します。

### ネットなしで正確な地図を使う（任意）

Node.js 18 以上があれば、次の1回で地図データを取り込めます。

```
node tools/fetch-map.mjs
```

`data/map/prefectures.topo.js` ができ、`data/index.js` の一覧にも自動で加わります。
手元の TopoJSON / GeoJSON を使うときは `node tools/fetch-map.mjs ファイル名` です。

## 2. 公開する

フォルダの中身を、そのままWebサーバーへ置きます（レンタルサーバー、GitHub Pages、Netlify、Cloudflare Pages など）。
サーバー側のプログラムやデータベースは要りません。文字コードは UTF-8 です。

## 3. フォルダの構成

```
nihonshi-archive/
├─ index.html                 画面の骨組み
├─ style.css                  見た目
├─ app.js                     アプリの動き（歴史データは入っていない）
├─ data/
│  ├─ index.js                読み込むデータの一覧（ファイルを足したらここに1行足す）
│  ├─ config.js               時代・都道府県・分類・拠点の印・地図の取得先
│  ├─ eras/                   HISTORICAL_DATA：時代ごとの出来事・勢力・拠点・ルート
│  │  ├─ 01-jomon.js  …  10-modern.js
│  ├─ prefectures/            PREFECTURE_HISTORY：都道府県の歴史（地方ごと）
│  │  ├─ 01-hokkaido.js  …  08-kyushu-okinawa.js
│  ├─ map/                    背景・山河・地域区分・地名・予備の簡易地図
│  └─ _template/              データの型見本（読み込まれない）
├─ tools/fetch-map.mjs        地図データの取り込み（任意）
└─ vendor/d3.min.js           D3.js（CDNにつながらないときの予備）
```

データは `.js` ファイルです。`.json` にすると、ダブルクリックで開いたときにブラウザの制限で読み込めないためです。

## 4. データを足す

### 出来事を足す

`data/eras/` の該当する時代のファイルを開き、`events: [ ]` の中に足します。並び順は年月で自動的に整います。

```js
{ id: "meireki", year: 1657, month: 1, yearLabel: "1657年1月",
  title: "明暦の大火", category: "災害", importance: 3,
  desc: "短い説明。", background: "背景。", keyPersons: ["徳川家綱"],
  impact: "影響。", trivia: "豆知識。", relatedPrefIds: ["tokyo"] }
```

- `importance` は 3＝最重要、2＝主要、1＝その他。
- `id` は半角英数字で、同じ時代の中で重ならない名前にします。URLとしおりに使うので、公開後は変えないでください。
- `category` は `data/config.js` の `CATEGORY_GROUPS` にある言葉を使います。

### 都道府県の詳細を足す

`data/prefectures/` の項目に `background`・`keyPersons`・`impact`・`trivia`・`relatedPrefIds` を書き足します。
1つでも書いた県は、進捗表示で「詳細解説つき」に数えられます。

### ファイルを増やす

1. `data/_template/` の型見本をコピーして `data/eras/` か `data/prefectures/` に置く
2. `data/index.js` の `DATA_FILES` に1行足す

同じ時代のデータを複数のファイルに分けても、自動で1つにまとまります。

### 座標

拠点やルートの位置は、経度・緯度（`lon` / `lat`）でも、地図座標（`x` / `y`）でも書けます。
画面右上の「地図の表示」→「クリックした地点の座標を調べる」で、どちらの値も分かります。

### 登録していないデータと書き間違い

- ファイルや項目がない時代・都道府県は「データ未登録（今後追加予定）」と表示され、ほかの部分はそのまま動きます。
- 書き間違いのあるファイルだけが読み飛ばされます。ブラウザの開発者ツール（F12）のコンソールに、ファイル名などが出ます。

## 5. URLの形

```
#時代-出来事--都道府県--tab-r--imp-3--cat-kassen-saigai
```

例：`#meiji-ueno--tochigi--tab-r`（上野戦争と栃木県の歴史）、`#sengoku`（室町・戦国の最初）。
`tab-r`＝都道府県、`tab-m`＝しおり、`imp-2`／`imp-3`＝重要度、`cat-…`＝分類です。

## 6. しおり

見ている人のブラウザの `localStorage` に保存します。サーバーには送りません。
ブラウザのデータを消したり、別の端末で開いたりすると引き継がれません。

## 7. 出典と利用条件

- 都道府県の形：「国土数値情報（行政区域データ）」2025年版（国土交通省）をもとに共同通信社が作成したデータ（`japan-choropleth` 0.1.0、CC BY 4.0）。
  公開するときは出典の表示が必要です（解説パネルの下に自動で表示されます。消さないでください）。
- D3.js 7.9.0：ISC License（`vendor/d3-LICENSE.txt`）
- 勢力範囲は旧国をまとめた概略図で、史実の境界を正確に示すものではありません。
- 小笠原諸島・硫黄島・沖ノ鳥島・南鳥島・大東諸島は、地図の範囲の外にあるため描いていません。
