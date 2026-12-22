/* 正確な都道府県の地図データを取り込み、ネットなしでも使えるようにする（任意）
   使い方：  node tools/fetch-map.mjs            … 既定のデータをダウンロードする
            node tools/fetch-map.mjs my.topojson … 手元の TopoJSON / GeoJSON を取り込む
   できるもの： data/map/prefectures.topo.js（data/index.js の一覧にも自動で書き足す）  要 Node.js 18 以上 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const url = "https://cdn.jsdelivr.net/npm/japan-choropleth@0.1.0/data/topojson/prefectures.topojson";
const src = process.argv[2];
const out = fileURLToPath(new URL("../data/map/prefectures.topo.js", import.meta.url));

let text;
if (src) text = await readFile(src, "utf8");
else {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`ダウンロードできませんでした（${r.status}）: ${url}`);
  text = await r.text();
}
const data = JSON.parse(text);
const list = data.type === "Topology" ? Object.values(data.objects)[0].geometries : data.features;
if (list?.length !== 47) throw new Error(`都道府県が47件ではありません（${list?.length}件）`);
await writeFile(out, `/* tools/fetch-map.mjs が作成。出典は data/config.js の MAP_CREDIT を参照 */\nvar JAPAN_TOPO = ${JSON.stringify(data)};\n`);
/* 読み込むファイルの一覧に加える */
const index = fileURLToPath(new URL("../data/index.js", import.meta.url)), name = '"data/map/prefectures.topo.js"';
const list0 = await readFile(index, "utf8");
if (!list0.includes(name)) await writeFile(index, list0.replace("var DATA_FILES = [\n", `var DATA_FILES = [\n  ${name},\n`));
console.log(`保存しました: ${out}（${(text.length / 1e6).toFixed(2)} MB）`);
