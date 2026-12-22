/* ══════════════════════════════════════════════════════════════
   日本史 勢力図と出来事アーカイブ ― アプリ本体
   歴史データはこのファイルには書かない（data/ フォルダに分けてある）。
   流れ： データを読み込む → 欠けや誤りを補う → 地図・年表・解説を描く → 正確な地図へ差し替える
   目次： 1.読み込み 2.データの整え 3.地図の形 4.地図の描画 5.視点(D3) 6.解説 7.都道府県
         8.年表 9.絞り込み 10.検索 11.しおり 12.URL 13.起動
   ══════════════════════════════════════════════════════════════ */
(async () => {
"use strict";
const $ = id => document.getElementById(id), NS = "http://www.w3.org/2000/svg";
const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const narrow = () => innerWidth <= 900;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const col = c => /^#[0-9a-f]{3,8}$/i.test(c) ? c : "#5a5044";
const deep = c => { const h = col(c).slice(1), f = h.length < 6 ? [...h].map(x => x + x).join("") : h; return `rgb(${[0, 2, 4].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * .6))})`; }; // 地図上の文字用に暗くする
const yearText = ev => ev.yearLabel || (ev.year < 0 ? `紀元前${-ev.year}年` : `${ev.year}年`);
const inYear = (o, y, a, b, month) => (o[a] ?? -Infinity) <= y && y <= (o[b] ?? Infinity)
  && !(o.fromMonth && month && y === o[a] && month < o.fromMonth)
  && !(o.toMonth && month && y === o[b] && month > o.toMonth);
let toastTimer = 0;
const toast = s => { clearTimeout(toastTimer); $("toast").textContent = s; toastTimer = setTimeout(() => $("toast").textContent = "", 3600); };

/* ══ 1. 読み込み ══ data/index.js の一覧にあるファイルを、書いた順に実行する */
if (!window.d3) { $("boot").textContent = "地図の部品（D3.js）を読み込めませんでした。vendor フォルダがあるか確かめてください。"; return; }
const failed = [];
addEventListener("error", e => { const f = /data\/.*\.js/.exec(e.filename || ""); if (f) { failed.push(f[0]); console.error(`データの書き間違い: ${f[0]} の ${e.lineno} 行目付近 ― ${e.message}`); } });
const loadScript = src => new Promise(done => {
  const s = document.createElement("script"); s.src = src; s.async = false;
  s.onload = () => done(true); s.onerror = () => done(false); document.head.append(s);
});
await Promise.all((window.DATA_FILES || []).map(async f => { if (!await loadScript(f)) { failed.push(f); console.warn("データのファイルが見つかりません（未登録として表示します）:", f); } }));

/* ══ 2. データの整え ══ 書かれていない項目を補い、使えない項目は除く。ここを通ったデータだけを画面で使う */
const list = v => Array.isArray(v) ? v.filter(x => x && typeof x === "object") : [];
const arr = v => Array.isArray(v) ? v.filter(Boolean) : v ? [v] : []; // 1つだけ書いてあっても配列として扱う
const num = v => typeof v === "number" && isFinite(v);
const PREF = window.PREF_INFO || {}, PREF_AREAS = list(window.PREF_AREAS), ERA_ALIAS = window.ERA_ALIAS || {}, GROUPS = list(window.CATEGORY_GROUPS);
const SITE_TYPES = { ruins: { label: "史跡", icon: "" }, ...window.SITE_TYPES };
const REGIONS = window.REGIONS || {}, MOUNTAINS = list(window.MOUNTAINS), RIVERS = list(window.RIVERS), LAKES = list(window.LAKES);
const BACKDROP = { neighbors: "", fuji: [658, 542], insetBox: { x: 770, y: 552, w: 282, h: 252, label: "沖縄・南西諸島" }, ...window.BACKDROP };
const FALLBACK_GEO = { japan: "", inset: "", prefs: {}, ...window.FALLBACK_GEO };
/* 経度・緯度 → 地図座標（横1120×縦820）。本土は北緯36度付近で縦横比が正しくなる正距円筒図法、南西諸島は別枠 */
const toMain = (lon, lat) => [(lon - 122.5) * 40.5, (46.2 - lat) * 50];
const toInset = (lon, lat) => [778 + (lon - 123.4) * 40, 581 + (28.75 - lat) * 45];
const isInset = (lon, lat) => lat < 28.9 && lon < 132;
const place = o => { // {x,y} または {lon,lat} を受けつける
  if (num(o?.x) && num(o?.y)) return o;
  if (!num(o?.lon) || !num(o?.lat)) return null;
  const [x, y] = (isInset(o.lon, o.lat) ? toInset : toMain)(o.lon, o.lat); return { ...o, x, y };
};
const PLACE_LABELS = Object.fromEntries(["major", "provinces", "areas"].map(k => [k, list(window.PLACE_LABELS?.[k]).map(place).filter(Boolean)]));
const eraId = id => ERA_ALIAS[id] || id;
const SOON = "データ未登録（今後追加予定）";
const eras = (() => {
  const src = list(window.HISTORICAL_DATA?.eras), base = list(window.ERA_LIST), known = new Set(base.map(b => b.id));
  const all = [...base.map(b => { const parts = src.filter(s => s.id === b.id); // 同じ時代を複数のファイルに分けて書いてもよい
    return Object.assign({}, b, ...parts, Object.fromEntries(["events", "territories", "sites", "routes"].map(k => [k, parts.flatMap(p => list(p[k]))]))); }),
    ...src.filter(s => s.id && !known.has(s.id))];
  return all.map(e => {
    const seen = new Set(), start = num(e.start) ? e.start : 0;
    const events = list(e.events).map((v, i) => {
      let id = String(v.id || `${e.id}${i + 1}`); if (seen.has(id)) { console.warn(`出来事の id が重なっています: ${e.id} / ${id}`); id += "-" + (i + 1); } seen.add(id);
      return { ...v, id, year: num(v.year) ? v.year : start, title: v.title || "（題名なし）", desc: v.desc ?? v.description ?? "解説は準備中です（今後追加予定）。", importance: [1, 2, 3].includes(v.importance) ? v.importance : 1,
        groups: Array.isArray(v.groups) ? v.groups : GROUPS.filter(g => g.words?.includes(v.category)).map(g => g.id) };
    }).sort((a, b) => a.year - b.year || (a.month || 0) - (b.month || 0));
    if (!events.length) events.push({ id: "none", blank: true, year: start, yearLabel: "未登録", title: "データ未登録", desc: `「${e.name || e.id}」の出来事は、まだ登録されていません。今後追加予定です。`, groups: [] });
    return { ...e, name: e.name || e.id, start, events,
      territories: list(e.territories).filter(t => t.name && (list(t.points).length > 2 || arr(t.regions).some(k => REGIONS[k]))),
      sites: list(e.sites).map(place).filter(s => s && s.name),
      routes: list(e.routes).map(r => ({ ...r, from: place(r.from), to: place(r.to) })).filter(r => r.from && r.to) };
  }).sort((a, b) => a.start - b.start);
})();
if (!eras.length) { $("boot").textContent = "時代のデータがありません。data/index.js と data/config.js を確かめてください。"; return; }
const eraAt = id => eras.findIndex(e => e.id === eraId(id));
const HISTORY = Object.fromEntries(Object.keys(PREF).map(k => { // 47都道府県すべてに、空でも入れ物を用意する
  const p = window.PREFECTURE_HISTORY?.[k] || {};
  return [k, { ...PREF[k], ...p, events: list(p.events).filter(e => e.title && (eraAt(e.eraId) >= 0 || console.warn(`未定義の eraId: ${k} / ${e.eraId}`))).map(e => ({ year: "", desc: "", ...e })).sort((a, b) => eraAt(a.eraId) - eraAt(b.eraId)) }];
}));
const isDetailed = e => !!(e.background || e.impact || e.trivia || arr(e.keyPersons).length);
const flat = eras.flatMap((era, ei) => era.events.map(ev => ({ era, ev, ei })));
const evKey = i => flat[i].era.id + "-" + flat[i].ev.id;
const evAt = key => flat.findIndex((f, i) => evKey(i) === key);

/* ── 状態 ── */
const LAYERS = [["territory", "勢力範囲", ["lTerr", "lTerrLb"]], ["site", "拠点", ["lSite", "lSiteLb"]], ["route", "進軍・交流", ["lRoute", "lRouteLb"]], ["area", "都道府県", ["lArea", "lPrefLb"]], ["nature", "山河", ["lNature", "lNatLb"]], ["place", "地名", ["lPlaceLb"]]];
const on = { territory: true, site: true, route: true, area: true, nature: true, place: true };
let tab = "E", region = null; // 右パネルのタブ（E=出来事 / R=都道府県 / M=しおり）と、選択中の都道府県
let hotKey = null, cur = 0, picked = null, timer = null, picking = false;
let panned = false, focusOff = false, showAll = false; // 全国表示のまま動かしたか / リセットで県の強調を外したか / 細部を常に出すか
let box = { w: 1212, h: 820, px: 0, py: 0, cx: 585 }, zoom = 1, cx = 585, cy = 410, u = 1;
const inside = (p, x, y) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };

/* ══ 3. 地図の形 ══ 地図データを { land, isles, prefs } にそろえる。SHP は都道府県ごとの形
   d=描く線 / rings=輪郭 / center=県名の位置 / box=[左,上,右,下] / inset=別枠でのクリック範囲 */
let SHP = {}, exact = false;
const ringPath = rs => rs.map(p => "M" + p.join("L") + "Z").join("");
const fallbackGeo = () => ({ land: FALLBACK_GEO.japan, isles: FALLBACK_GEO.inset, clip: true,
  prefs: Object.fromEntries(Object.entries(FALLBACK_GEO.prefs).filter(([k]) => PREF[k]).map(([k, p]) => [k, { ...p, d: ringPath([...p.rings, ...(p.inset ? [p.inset] : [])]) }])) });

/* TopoJSON → GeoJSON の地物。境界線（arc）ごとに間引くので、隣の県とのすき間はできない */
const thin = (pts, tol) => { // Ramer–Douglas–Peucker
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length), stack = [[0, pts.length - 1]]; keep[0] = keep[pts.length - 1] = 1;
  if (pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) { let far = 0, m = 0; pts.forEach((p, i) => { const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (d > m) { m = d; far = i; } }); keep[far] = 1; stack.splice(0, 1, [0, far], [far, pts.length - 1]); }
  while (stack.length) {
    const [a, b] = stack.pop(), [x0, y0] = pts[a], dx = pts[b][0] - x0, dy = pts[b][1] - y0, L = dx * dx + dy * dy; let m = tol, at = 0;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - x0, py = pts[i][1] - y0, k = L ? Math.max(0, Math.min(1, (px * dx + py * dy) / L)) : 0, d = Math.hypot(px - k * dx, py - k * dy);
      if (d > m) { m = d; at = i; }
    }
    if (at) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
};
const TOL = { fine: .0026, rough: .011 }; // 間引きの細かさ（度）。fine は拡大して止まっているとき、rough は動いている間と全国表示のとき
const features = (data, object, tol) => {
  if (data.type !== "Topology") return data.features;
  const { scale: [sx, sy], translate: [tx, ty] } = data.transform || { scale: [1, 1], translate: [0, 0] };
  const arcs = data.arcs.map(a => { let x = 0, y = 0; return thin(a.map(p => data.transform ? [(x += p[0]) * sx + tx, (y += p[1]) * sy + ty] : p), tol); });
  const ring = ids => { const o = []; for (const i of ids) { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; for (let j = o.length ? 1 : 0; j < a.length; j++) o.push(a[j]); } return o; };
  const obj = data.objects[object] || Object.values(data.objects)[0];
  return obj.geometries.map(g => ({ type: "Feature", id: g.id, properties: g.properties || {}, geometry: { type: "MultiPolygon", coordinates: (g.type === "Polygon" ? [g.arcs] : g.arcs || []).map(p => p.map(ring)) } }));
};
const buildGeo = (data, object, tol = TOL.fine) => {
  const byCode = new Map(Object.entries(PREF).map(([k, p]) => [p.code, k])), byName = new Map(Object.entries(PREF).map(([k, p]) => [p.name, k]));
  /* D3 の投影。平面の座標変換なので、輪郭の向き（時計回りか）に左右されない */
  const drawer = f => d3.geoPath(d3.geoTransform({ point(lon, lat) { this.stream.point(...f(lon, lat)); } })).digits(2);
  const main = drawer(toMain), isle = drawer(toInset), prefs = {}; let land = "", isles = "";
  for (const f of features(data, object, tol)) {
    const q = f.properties || {}, id = f.id ?? q.id ?? q.code ?? q.N03_007, k = byCode.get(String(id ?? "").padStart(2, "0").slice(0, 2)) || [q.name, q.nam_ja, q.N03_001].map(n => byName.get(n)).find(Boolean);
    if (!k || !f.geometry) continue;
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates, A = [], I = [];
    for (const p of polys) {
      const [w, s, e, n] = p[0].reduce((b, c) => [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[0]), Math.max(b[3], c[1])], [999, 999, -999, -999]);
      if (e - w < .008 && n - s < .008) continue;       // 800mに満たない岩礁は省く
      if (isInset(w, n)) { if (e < 130.3) I.push(p); }  // 奄美・沖縄は別枠へ（大東諸島は枠の外）
      else if (n > 30 || w < 135) A.push(p);            // 小笠原・硫黄島・沖ノ鳥島・南鳥島は遠いので描かない
    }
    const geo = c => ({ type: "MultiPolygon", coordinates: c }), dA = A.length ? main(geo(A)) : "", dI = I.length ? isle(geo(I)) : "";
    const rings = A.map(p => p[0].map(c => toMain(...c))), old = FALLBACK_GEO.prefs[k] || {};
    let center = old.center, bx = old.box;
    if (rings.length) {
      const big = rings.reduce((a, b) => Math.abs(d3.polygonArea(b)) > Math.abs(d3.polygonArea(a)) ? b : a), xs = d3.extent(big, p => p[0]), ys = d3.extent(big, p => p[1]);
      center = d3.polygonCentroid(big); bx = [xs[0], ys[0], xs[1], ys[1]];
    }
    prefs[k] = { d: dA + dI, rings, center, box: bx, inset: old.inset }; land += dA; isles += dI;
  }
  const miss = Object.keys(PREF).filter(k => !prefs[k]?.d); if (miss.length) throw new Error("形が足りない都道府県: " + miss.join(" "));
  return { land, isles, prefs, clip: false };
};
const buildBoth = (data, object) => ({ ...buildGeo(data, object), rough: buildGeo(data, object, TOL.rough) });
/* 輪郭の細かさを切り替える（形そのものは変わらない） */
let geoNow = null, level = "", idle = 0;
const setLevel = want => {
  const v = geoNow?.rough ? want : "fine"; if (!geoNow || v === level) return; level = v; const g = v === "rough" ? geoNow.rough : geoNow;
  $("pClip").setAttribute("d", g.land + g.isles);
  for (const [c, d] of [[".land", g.land], [".isle", g.isles], [".coast", g.land + g.isles]]) document.querySelectorAll("#svg " + c).forEach(p => p.setAttribute("d", d));
  document.querySelectorAll("#lArea .area").forEach(a => { for (const p of a.children) p.setAttribute("d", g.prefs[a.dataset.pref].d); });
};
const settle = () => { clearTimeout(idle); idle = setTimeout(() => setLevel(zoom >= 1.9 ? "fine" : "rough"), 260); };
const applyGeo = geo => { // 地図の形を差し替える（簡易 → 正確）
  SHP = geo.prefs; exact = !geo.clip;
  const ks = Object.keys(PREF).filter(k => SHP[k]), attr = k => `data-pref="${esc(k)}" data-name="${esc(PREF[k].name)}"`;
  $("lArea").innerHTML = `<g${geo.clip ? ' clip-path="url(#cLand)"' : ""}>${ks.map(k => `<g class="area" ${attr(k)}><path class="f"/><path class="g"/><path class="l"/></g>`).join("")}</g>`
    + ks.filter(k => SHP[k].inset).map(k => `<path class="hit" ${attr(k)} d="${ringPath([SHP[k].inset])}"/>`).join("") // 島が小さいので、別枠の海もクリックできるようにする
    + (REGIONS.ezo && PREF.hokkaido ? `<path class="hit" ${attr("hokkaido")} d="${ringPath([REGIONS.ezo.points])}"/>` : "");
  hotKey = null; geoNow = geo; level = ""; setLevel(zoom >= 1.9 ? "fine" : "rough");
  $("credit").innerHTML = exact ? `地図：<a href="${esc(window.MAP_CREDIT?.url || "#")}" target="_blank" rel="noopener">${esc(window.MAP_CREDIT?.text || "")}</a>。` : "都道府県の境界は、いま簡易地図で表示しています。";
};
/* 正確な地図データを探す：取り込み済みのファイル → CDN の順 */
const loadExact = async () => {
  if (window.JAPAN_TOPO) return buildBoth(window.JAPAN_TOPO);
  for (const s of list(window.MAP_SOURCES)) try {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000), r = await fetch(s.url, { signal: stop.signal });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const data = await r.json(); clearTimeout(t); return buildBoth(data, s.object);
  } catch (e) { console.warn("地図データを読み込めませんでした:", s.url, e.message); }
  return null;
};

/* ══ 4. 地図の描画 ══ */
/* ── 下地 ── */
{
  const S = BACKDROP, b = S.insetBox, coast = FALLBACK_GEO.japan; // 海のぼかしは簡易地図の海岸線で描く（軽くするため）
  let grid = "";
  for (let i = -12; i <= 24; i++) grid += `M${i * 81} -200V1100`;
  for (let i = -2; i <= 10; i++) grid += `M-1000 ${i * 100 + 10}H2200`;
  const wave = (x, y) => `M${x} ${y}q7-7 14 0t14 0t14 0M${x + 14} ${y + 7}q7-7 14 0t14 0`;
  const waves = [[330, 330], [430, 250], [390, 440], [880, 330], [960, 480], [860, 545], [300, 640], [560, 730], [690, 690], [1020, 60], [180, 720], [1180, 300], [1250, 560], [-80, 640]].map(p => wave(...p)).join("");
  $("base").innerHTML = `<path d="${grid}" stroke="#7d6a44" stroke-opacity=".16" fill="none"/>
   <path d="${waves}" stroke="#3a5a68" stroke-opacity=".38" fill="none" stroke-width="1.2"/>
   <g fill="none" stroke="#2f5566" stroke-linejoin="round">
    ${[[46, .05], [32, .06], [20, .09], [10, .14]].map(([w, o]) => `<path d="${S.neighbors}${coast}" stroke-width="${w}" stroke-opacity="${o}"/>`).join("")}</g>
   <path d="${S.neighbors}" fill="#cfc09a" stroke="#7d6a44" stroke-width=".8"/>
   <path class="land" transform="translate(3 5)" fill="#2b3a3c" fill-opacity=".38"/>
   <path class="land" fill="url(#gLand)"/>
   <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="#e7ddbf" fill-opacity=".55" stroke="#6d542a"/>
   <rect x="${b.x + 4}" y="${b.y + 4}" width="${b.w - 8}" height="${b.h - 8}" fill="none" stroke="#6d542a" stroke-width=".6"/>
   <g fill="none" stroke="#2f5566" stroke-linejoin="round"><path class="isle" stroke-width="14" stroke-opacity=".1"/><path class="isle" stroke-width="7" stroke-opacity=".16"/></g>
   <path class="isle" fill="url(#gLand)"/>
   <g transform="translate(965 365)" stroke="#6d542a" fill="none"><circle r="30"/><circle r="25" stroke-width=".6"/><path d="M0-40 6 0 0 40-6 0Z" fill="#8c2332" fill-opacity=".75"/><path d="M-30 0H30"/></g>`;
  /* 川：下流ほど太く。湖：水の色で塗る */
  const open = p => p.slice(1, -1).reduce((d, a, i) => d + `Q${a[0]} ${a[1]} ${((a[0] + p[i + 2][0]) / 2).toFixed(1)} ${((a[1] + p[i + 2][1]) / 2).toFixed(1)}`, `M${p[0]}`) + `L${p.at(-1)}`;
  const river = v => [0, .35, .7].map((k, i) => `<path d="${open(v.points.slice(Math.floor(v.points.length * k)))}" stroke-width="${(v.width * [.45, .7, 1][i]).toFixed(2)}"/>`).join("");
  /* 山：稜線に沿って峰を並べ、北西からの光で東側に陰をつける（乱数は固定なので毎回同じ形） */
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, f1 = v => v.toFixed(1), peaks = [];
  for (const m of MOUNTAINS) for (let r = 0; r < m.rows; r++) {
    let left = rnd() * m.size;
    for (let i = 1; i < m.points.length; i++) {
      const [x0, y0] = m.points[i - 1], [x1, y1] = m.points[i], L = Math.hypot(x1 - x0, y1 - y0);
      for (; left < L; left += m.size * (.95 + rnd() * .5)) {
        const off = (r - (m.rows - 1) / 2) * m.spread + (rnd() - .5) * 2.5, k = left / L, s = m.size * (.7 + rnd() * .5) * (r === (m.rows - 1) / 2 || m.rows === 1 ? 1.08 : .85);
        peaks.push([x0 + (x1 - x0) * k - (y1 - y0) / L * off, y0 + (y1 - y0) * k + (x1 - x0) / L * off, s]);
      }
      left -= L;
    }
  }
  peaks.sort((a, b) => a[1] - b[1]);
  let ridge = "", shade = "", lit = "";
  for (const [x, y, s] of peaks) {
    const p = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
    lit += `M${p(-.75, .35)}Q${p(-.3, -.2)} ${p(0, -.75)}L${p(.1, .4)}Z`;
    shade += `M${p(0, -.75)}Q${p(.3, -.15)} ${p(.8, .35)}L${p(.12, .42)}L${p(.18, .05)}L${p(-.04, -.2)}Z`;
    ridge += `M${p(-.75, .35)}Q${p(-.3, -.2)} ${p(0, -.75)}Q${p(.3, -.15)} ${p(.8, .35)}`;
  }
  const band = w => `<path d="${MOUNTAINS.map(m => "M" + m.points.join("L")).join("")}" stroke-width="${w}"/>`;
  $("lNature").innerHTML = `<g fill="none" stroke="#6b5227" stroke-opacity=".07" stroke-linecap="round" stroke-linejoin="round">${band(30)}${band(19)}${band(10)}</g>
   <g fill="none" stroke="#2f6078" stroke-opacity=".5" stroke-linecap="round" stroke-linejoin="round">${RIVERS.map(river).join("")}</g>
   <path d="${LAKES.map(l => "M" + l.points.join("L") + "Z").join("")}" fill="#8fa9a8" stroke="#2f5566" stroke-width=".6" stroke-linejoin="round"/>
   <path d="${lit}" fill="#fff8e2" fill-opacity=".42"/><path d="${shade}" fill="#4b3c22" fill-opacity=".3"/>
   <path d="${ridge}" fill="none" stroke="#3f321c" stroke-opacity=".5" stroke-width=".55" stroke-linecap="round"/>`;
  const [fx, fy] = S.fuji;
  $("relief").innerHTML = `<g transform="translate(${fx} ${fy}) scale(.8)"><path d="M-13 6Q-5-4-3-9H3Q5-4 13 6Z" fill="#35506b" fill-opacity=".75"/><path d="M-3-9H3L5-4 2-5 0-3-2-5-5-4Z" fill="#fffaf0"/></g>
   <path class="coast" fill="none" stroke="#3a2f20" style="stroke-width:min(.9px,calc(var(--u)*1.5px))" stroke-linejoin="round"/>`;
  $("relief").style.pointerEvents = "none";
}
/* ── 勢力の形 ── */
const smooth = p => { // 点列 → なめらかな閉曲線（Catmull-Rom）
  const n = p.length, f = v => v.toFixed(1); let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) {
    const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${c}`;
  }
  return d + "Z";
};
const shape = t => {
  if (t.points?.length > 2) {
    const d = smooth(t.points), n = t.points.length;
    return { fill: d, line: d, at: t.labelAt || { x: t.points.reduce((s, p) => s + p[0], 0) / n, y: t.points.reduce((s, p) => s + p[1], 0) / n } };
  }
  const rs = (t.regions || []).filter(k => REGIONS[k] || console.warn("未定義の地域キー:", k)), seg = new Map();
  for (const k of rs) { // 二度現れる辺は領内の境なので、外周だけを残す
    const p = REGIONS[k].points;
    p.forEach((a, i) => { const b = p[(i + 1) % p.length], key = [String(a), String(b)].sort().join("|"); seg.has(key) ? seg.delete(key) : seg.set(key, `M${a}L${b}`); });
  }
  const c = rs[0] ? REGIONS[rs[0]].center : [560, 400];
  return { fill: rs.map(k => "M" + REGIONS[k].points.join("L") + "Z").join(""), line: [...seg.values()].join(""), at: t.labelAt || { x: c[0], y: c[1] } };
};

const live = new Map(); // 前の年と同じ勢力は描き直さず、増減した分だけを動かす
const drawTerritories = list => {
  const keep = new Set();
  list.forEach((t, i) => {
    const key = [t.name, t.color, t.regions || t.points].join("/"); keep.add(key);
    if (live.has(key)) return;
    const s = shape(t), c = col(t.color), g = document.createElementNS(NS, "g"), a = `translate(${s.at.x} ${s.at.y})`, b = `translate(${-s.at.x} ${-s.at.y})`;
    g.setAttribute("class", "terr"); g.style.setProperty("--d", Math.min(i * .09, .9) + "s"); g.dataset.name = t.name;
    g.innerHTML = `<g transform="${a}"><g class="ink bleed"><g transform="${b}"><path d="${s.fill}" fill="${c}" fill-opacity=".2"/><path d="${s.line}" fill="none" stroke="${c}" stroke-opacity=".16" stroke-width="16" stroke-linecap="round"/></g></g>
      <g class="ink"><g transform="${b}"><path d="${s.fill}" fill="${c}" fill-opacity=".36"/><path d="${s.line}" fill="none" stroke="${c}" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/><path d="${s.line}" fill="none" stroke="${c}" stroke-opacity=".9" stroke-width="1.6" stroke-linecap="round"/></g></g></g>`;
    $("lTerr").append(g); live.set(key, g);
  });
  for (const [k, g] of live) if (!keep.has(k)) { live.delete(k); d3.select(g).transition().duration(still() ? 0 : 800).ease(d3.easeCubicOut).style("opacity", 0).remove(); }
};
const prefKeys = Object.keys(PREF);
/* ── ルート・拠点・ラベル（文字と印は拡大率によらず一定の大きさ） ── */
const now = () => {
  const { era, ev } = flat[cur], y = ev.year, forEv = o => !o.only || o.only.includes(ev.id);
  return { era, ev, T: (era.territories || []).filter(t => forEv(t) && inYear(t, y, "from", "to", ev.month)), S: (era.sites || []).filter(s => forEv(s) && inYear(s, y, "from", "to", ev.month)), R: (era.routes || []).filter(r => forEv(r) && inYear(r, y, "start", "end", ev.month)) };
};
/* ── 詳細度（LOD）と主役の判定 ── */
const DETAIL = 1.55; // この倍率から細部を出す
let fineOn = false, fineEnd = 0;
const fineNow = () => { // 細部を描くか。消えるときは、フェードアウトが終わるまで描き続ける
  const d = showAll || zoom >= DETAIL;
  if (d !== fineOn) { fineOn = d; $("svg").classList.toggle("detail", d); if (!d) { fineEnd = performance.now() + 620; setTimeout(() => drawMarks(false), 650); } }
  return d || performance.now() < fineEnd;
};
const focus = () => tab === "R" && region && !focusOff ? region : null; // 地図で強調している都道府県
const inPref = (k, s) => { const p = SHP[k]; return !!p && [...p.rings, ...(p.inset ? [p.inset] : [])].some(r => inside(r, s.x, s.y)); };
/* 主役の拠点＝選択中の県の中（なければ、選択中の出来事に関係する拠点）。top は全国表示でも出す「最重要」 */
const cast = (S, ev) => {
  const text = ev.desc ?? ev.description ?? "", score = s => (s.importance === 3 ? 8 : 0) + (ev.title.includes(s.name) ? 5 : 0) + (text.includes(s.name) ? 3 : 0) + (s.only ? 2 : 0) + (s.from === ev.year && !s.only ? 1 : 0);
  let rel = S.map(s => [s, score(s)]).filter(a => a[1]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
  if (!rel.length) rel = S.filter(s => (ev.relatedPrefIds || []).some(k => inPref(k, s)));
  if (!rel.length) rel = [...S];
  const top = new Set([...rel.filter((s, i) => s.importance === 3 || (i < 3 && !s.importance)), ...S.filter(s => s.type === "capital").slice(0, 1)]);
  const k = focus(), home = k ? S.filter(s => inPref(k, s)) : [], hero = new Set(home.length ? home : rel);
  home.forEach(s => top.add(s)); if (picked) { top.add(picked); hero.add(picked); }
  return { top, hero };
};
const LABEL_SPOTS = []; // 勢力名を置く候補（文字の大きさを単位とした位置）。近い順
for (let a = -9; a <= 9; a += .75) for (let b = -9.6; b <= 9.6; b += .6) LABEL_SPOTS.push([a, b]);
LABEL_SPOTS.sort((p, q) => Math.hypot(p[0] * .8, p[1]) - Math.hypot(q[0] * .8, q[1]));
const drawMarks = anim => {
  let lead = "";
  const { era, ev, T, S: allS, R } = now(), used = [], cls = anim ? ' class="show"' : "", fine = fineNow(), { top, hero } = cast(allS, ev);
  const S = allS.filter(s => fine || top.has(s)), soft = s => top.has(s) ? "" : ' class="fine"';
  const view = { x0: cx - box.w / zoom / 2, y0: cy - box.h / zoom / 2, x1: cx + box.w / zoom / 2, y1: cy + box.h / zoom / 2 };
  const hit = b => b.x0 < view.x0 || b.x1 > view.x1 || b.y0 < view.y0 || b.y1 > view.y1 || used.some(o => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0);
  const put = (x, y, w, h) => { const b = { x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 }; if (hit(b)) return false; used.push(b); return true; };
  const m = $("map").getBoundingClientRect(); // 題字と操作ボタンの下には文字を置かない
  for (const id of ["card", "tools", "legend"]) { const b = $(id).getBoundingClientRect(); used.push({ x0: view.x0 + (b.left - m.left) * u, x1: view.x0 + (b.right - m.left) * u, y0: view.y0 + (b.top - m.top) * u, y1: view.y0 + (b.bottom - m.top) * u }); }
  const wid = (s, f) => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? .55 : 1), 0) * f + 4 * u;
  const txt = (x, y, s, f, fill, w = 600, ex = "") => `<text x="${x.toFixed(1)}" y="${(y + f * .36).toFixed(1)}" text-anchor="middle" font-size="${f.toFixed(2)}" font-weight="${w}" fill="${fill}" stroke="#fbf5e3" stroke-width="${(4.2 * u).toFixed(2)}" stroke-opacity=".96" ${ex}>${esc(s)}</text>`;
  $("svg").style.setProperty("--u", u);

  const curves = R.map(r => {
    const dx = r.to.x - r.from.x, dy = r.to.y - r.from.y, k = r.curve ?? .2, qx = (r.from.x + r.to.x) / 2 + dy * k, qy = (r.from.y + r.to.y) / 2 - dx * k;
    return { r, qx, qy, mx: (r.from.x + r.to.x) / 4 + qx / 2, my: (r.from.y + r.to.y) / 4 + qy / 2, ang: Math.atan2(r.to.y - qy, r.to.x - qx) * 180 / Math.PI };
  });
  $("lRoute").innerHTML = `<g class="fine">${!fine ? "" : curves.map(({ r, qx, qy, ang }) => { const c = col(r.color), d = `M${r.from.x} ${r.from.y}Q${qx} ${qy} ${r.to.x} ${r.to.y}`;
    return `<g${cls} fill="none" stroke-linecap="round"><path d="${d}" stroke="#fbf4e0" stroke-opacity=".75" stroke-width="${5.5 * u}"/><path class="route" d="${d}" stroke="${c}" stroke-width="${2.6 * u}" stroke-dasharray="${9 * u} ${7 * u}"/>
     <path transform="translate(${r.to.x} ${r.to.y}) rotate(${ang}) scale(${u})" d="M5 0-9-7-5 0-9 7Z" fill="${c}" stroke="#fbf4e0" stroke-width="1"/></g>`; }).join("")}</g>`;

  $("lSite").innerHTML = [...S].sort((a, b) => hero.has(a) - hero.has(b)).map(s => { const t = SITE_TYPES[s.type] || SITE_TYPES.ruins;
    return `<g class="site${picked === s ? " on" : ""}" data-i="${allS.indexOf(s)}" tabindex="0" role="button" aria-label="${esc(s.name)}（${t.label}）" transform="translate(${s.x} ${s.y}) scale(${u * (hero.has(s) ? 1.08 : .86)})"><g${soft(s)}><g${hero.has(s) ? "" : ' class="dim-s"'}><g${cls}>${hero.has(s) ? '<circle class="halo" r="26" fill="url(#gHalo)"/>' : ""}<circle r="22" fill="#0000"/><circle class="ring" r="13" stroke-width="1.6"/><circle r="10.8" fill="none" stroke="#c9a55a" stroke-width=".8"/><g class="ico" fill="none">${t.icon}</g></g></g></g></g>`; }).join("");

  const v0 = flat[cur].ev, fresh = s => s.from === v0.year ? 1 + (s.only ? 20 : s.fromMonth || 0) : 0;
  if (on.site) S.forEach(s => used.push({ x0: s.x - 14 * u, x1: s.x + 14 * u, y0: s.y - 14 * u, y1: s.y + 14 * u }));
  let out = "";
  if (on.site) for (const s of [...S].sort((a, b) => (b === picked) - (a === picked) || top.has(b) - top.has(a) || hero.has(b) - hero.has(a) || fresh(b) - fresh(a))) { // その年の舞台を優先
    const f = (hero.has(s) ? 15.5 : 13) * u, w = wid(s.name, f), h = f * 1.25, g = 18 * u;
    const spots = [[g + w / 2, 0], [-g - w / 2, 0], [0, g + h / 2], [0, -g - h / 2], [g + w / 2, -h], [g + w / 2, h], [-g - w / 2, h], [-g - w / 2, -h]];
    let p = spots.find(([a, b]) => put(s.x + a, s.y + b, w, h));
    if (!p && (zoom > 1 || box.w > 1000 || fresh(s)) && (p = LABEL_SPOTS.map(([a, b]) => [a * f, b * f]).find(([a, b]) => put(s.x + a, s.y + b, w, h)))) { // 混み合うときは引き出し線
      const d = `M${s.x} ${s.y}L${(s.x + Math.max(p[0] - w / 2, Math.min(p[0] + w / 2, 0))).toFixed(1)} ${(s.y + p[1] - Math.sign(p[1]) * h / 2).toFixed(1)}`;
      lead += `<g${soft(s)}><path d="${d}" stroke="#f8f1dd" stroke-opacity=".8" stroke-width="${3.2 * u}"/><path d="${d}" stroke="#231f1c" stroke-width="${1.2 * u}"/></g>`;
    }
    if (p) out += `<g${soft(s)}>${txt(s.x + p[0], s.y + p[1], s.name, f, picked === s ? "#8c2332" : "#231f1c", 700, hero.has(s) ? "" : 'class="dim-t"')}</g>`;
  }
  $("lSiteLb").innerHTML = `<g${cls}>${out}</g>`;

  out = "";
  if (on.territory) for (const t of T) { // 空いている最も近い場所へ。離れたときは領地と細い線で結ぶ
    const f = (T.length > 14 ? 16 : 18) * u, w = wid(t.name, f), h = f * 1.2, { x, y } = shape(t).at;
    const p = LABEL_SPOTS.find(([a, b]) => put(x + a * f, y + b * f, w, h));
    if (!p) continue;
    const X = x + p[0] * f, Y = y + p[1] * f, c = deep(t.color);
    if (Math.hypot(Math.max(0, Math.abs(X - x) - w / 2), Math.max(0, Math.abs(Y - y) - h / 2)) > f * .9) {
      const ex = Math.max(X - w / 2, Math.min(X + w / 2, x)), ey = Y > y ? Y - h / 2 : Y + h / 2, side = Math.abs(Y - y) < h;
      const d = `M${x.toFixed(1)} ${y.toFixed(1)}L${(side ? (X > x ? X - w / 2 : X + w / 2) : ex).toFixed(1)} ${(side ? Y : ey).toFixed(1)}`;
      lead += `<path d="${d}" stroke="#f8f1dd" stroke-opacity=".8" stroke-width="${3.2 * u}"/><path d="${d}" stroke="${c}" stroke-width="${1.2 * u}"/><circle cx="${x}" cy="${y}" r="${2.6 * u}" fill="${c}" stroke="#f8f1dd" stroke-width="${u}"/>`;
    }
    out += txt(X, Y, t.name, f, c, 700, `style="font-family:var(--fude)"`);
  }
  $("lLead").innerHTML = `<g${cls}>${lead}</g>`; // 引き出し線は拠点の印の下に敷く
  $("lTerrLb").innerHTML = `<g${cls}>${out}</g>`;

  out = "";
  if (on.route && fine) for (const { r, mx, my } of curves) if (r.label) {
    const f = 14 * u, w = wid(r.label, f), h = f * 1.25;
    const p = [[0, 0], [0, h], [0, -h], [w / 2, h], [-w / 2, h], [w / 2, -h], [-w / 2, -h], [0, 2 * h], [0, -2 * h], [w * .7, 2 * h], [0, 3 * h], [w * .7, 3 * h]].find(([a, b]) => put(mx + a, my + b, w, h));
    if (p) out += txt(mx + p[0], my + p[1], r.label, f, col(r.color), 700);
  }
  $("lRouteLb").innerHTML = `<g class="fine"><g${cls}>${out}</g></g>`;

  out = ""; // 県名は拡大したときに出す
  const fk = focus(); // 選択中の県の名は大きく、赤く
  if (on.area && (zoom > 1.9 || fk)) for (const k of fk ? [fk, ...prefKeys.filter(k => k !== fk)] : prefKeys) { if (k !== fk && zoom <= 1.9) continue; const f = (k === fk ? 19 : 15) * u, [x, y] = SHP[k].center, n = PREF[k].name, h = f * 1.25, p = [[0, 0], [0, h], [0, -h], [0, 2 * h], [0, -2 * h]].find(([a, b]) => put(x + a, y + b, wid(n, f), h)); if (p) out += txt(x + p[0], y + p[1], n, f, k === fk ? "#8c2332" : "#7a4a12", 700, fk && k !== fk ? 'class="dim-t"' : ""); }
  $("lPrefLb").innerHTML = out;

  out = "";
  if (on.place) {
    const b = BACKDROP.insetBox, f = 14 * u, w = wid(b.label, f); if (put(b.x + 9 + w / 2, b.y + 9 + f * .6, w, f * 1.2)) out += txt(b.x + 9 + w / 2, b.y + 9 + f * .6, b.label, f, "#5a4420", 700);
  }
  const names = PLACE_LABELS[era.placeNames] || PLACE_LABELS.provinces, prov = names === PLACE_LABELS.provinces;
  if (on.place) for (const p of prov && !fine ? PLACE_LABELS.major : names) { // 全国表示では主要地名、拡大すると旧国名
    const f = (p.sea ? 18 : prov && !fine ? 15 : 13) * u;
    if (put(p.x, p.y, wid(p.name, f), f * 1.2)) out += (prov && fine && !p.sea ? '<g class="fine">' : "<g>") + txt(p.x, p.y, p.name, f, p.sea ? "#24485a" : "#463820", p.sea ? 400 : 600, p.sea ? 'opacity=".85"' : 'opacity=".9"') + "</g>";
  }
  $("lPlaceLb").innerHTML = out;

  out = ""; // 山・川・湖の名は、混み合わないよう拡大したときだけ
  if (on.nature && fine && zoom > 1.5) {
    const f = 12.5 * u, name = (n, x, y, c) => { if (put(x, y, wid(n, f), f * 1.3)) out += txt(x, y, n, f, c, 400); };
    MOUNTAINS.forEach(m => name(zoom < 3 ? m.name.replace(/^.*（(.+アルプス)）$/, "$1") : m.name, ...m.label, "#5b4218"));
    LAKES.forEach(l => { const n = l.points.length; name(l.name, l.points.reduce((s, p) => s + p[0], 0) / n, Math.min(...l.points.map(p => p[1])) - f * .7, "#1f5068"); });
    RIVERS.forEach(v => { const q = v.points[Math.floor(v.points.length * .62)]; name(v.name, q[0] + wid(v.name, f) / 2 + 5 * u, q[1], "#1f5068"); });
  }
  $("lNatLb").innerHTML = `<g class="fine">${out}</g>`;
};

/* ══ 5. 視点 ══ 拡大・移動は d3-zoom。D3 の変換（画面の px）を、地図座標の中心 cx,cy と倍率 zoom に読み替える */
const svg = $("svg"), sel = d3.select(svg);
const pxView = (z, x, y) => { const k = box.px / box.w; return d3.zoomIdentity.translate(box.px / 2, box.py / 2).scale(z).translate(-(x - box.cx) * k - box.px / 2, -(y - 410) * k - box.py / 2); };
const applyView = () => {
  const w = box.w / zoom, h = box.h / zoom; u = w / box.px;
  svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`); svg.classList.toggle("zoomed", zoom > 1.001);
};
let raf = 0;
const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; applyView(); drawMarks(false); }); };
const zoomer = d3.zoom().scaleExtent([1, 14]).clickDistance(5)
  .filter(e => !e.button && !(e.type === "wheel" && narrow() && !e.ctrlKey) && !(e.type === "touchstart" && narrow() && zoom <= 1.001 && e.touches.length < 2)) // 縦並びの画面では、ページのスクロールを妨げない
  .on("start", e => { if (e.sourceEvent?.type === "mousedown") svg.classList.add("drag"); if (e.sourceEvent) areaMenu(false); })
  .on("zoom", e => { const t = e.transform, k = box.w / box.px; zoom = t.k; cx = box.cx + (box.px / 2 - t.x) / t.k * k - box.w / 2; cy = 410 + (box.py / 2 - t.y) / t.k * k - box.h / 2; if (e.sourceEvent) panned = true; clearTimeout(idle); setLevel("rough"); later(); })
  .on("end", () => { svg.classList.remove("drag"); settle(); });
sel.call(zoomer).on("dblclick.zoom", null);
const syncView = () => { svg.__zoom = pxView(zoom, cx, cy); applyView(); };
const glide = (z, x, y) => sel.interrupt().transition().duration(still() ? 0 : 700).ease(d3.easeCubicInOut).call(zoomer.interpolate(d3.interpolate).transform, pxView(z, x, y));
const flyTo = keys => { // 指定した都道府県がちょうど収まる位置と倍率へ。null で全国
  const bs = (keys || []).map(k => SHP[k]?.box).filter(Boolean);
  if (!bs.length) { panned = false; return glide(1, box.cx, 410); }
  const x0 = d3.min(bs, b => b[0]), y0 = d3.min(bs, b => b[1]), x1 = d3.max(bs, b => b[2]), y1 = d3.max(bs, b => b[3]);
  const z = Math.max(1, Math.min(12, box.w * .62 / (x1 - x0), box.h * .8 / (y1 - y0)));
  const side = narrow() ? 0 : (($("legend").open ? 228 : 110) - 88) / 2 * box.w / z / box.px; // 凡例や題字に隠れないよう、空いている側の中央へ
  glide(z, (x0 + x1) / 2 - side, (y0 + y1) / 2);
};
const areaOf = k => PREF_AREAS.find(a => a.prefs.includes(k))?.prefs || [k];
const flyPref = k => flyTo(zoom < DETAIL ? areaOf(k) : [k]); // 全国表示からは、まず地方全体が見える大きさへ
/* 全図の中心。狭い画面では、西の海の向こうに拠点があるときだけ地図を西へずらす */
const midX = w => w >= 1000 ? 585 : Math.min(606, Math.min(...now().S.map(s => s.x), 606) - 170 + w / 2);
const measure = () => {
  const r = svg.getBoundingClientRect(); if (!r.width || !r.height) return;
  const a = r.width / r.height; let h = 820, w = h * a; if (w < 760) { w = 760; h = w / a; }
  const c = midX(w); if (zoom <= 1.001 && !panned) { cx = c; cy = 410; }
  $("map").style.setProperty("--mh", r.height - 48 + "px"); $("map").style.setProperty("--lh", (innerWidth <= 600 ? r.height * .8 : r.height * .36 - 46) + "px");
  box = { w, h, px: r.width, py: r.height, cx: c };
  zoomer.extent([[0, 0], [r.width, r.height]]).translateExtent([[-r.width * .22, -r.height * .22], [r.width * 1.22, r.height * 1.22]]); // 全国表示でも、少し外まで動かせる
  syncView(); drawMarks(false);
};

/* ══ 6. 解説 ══ */
/* ── 詳細解説（出来事・都道府県で共通） ── 書かれている項目だけを並べる（1つもなければ何も出さない） */
const detailHTML = o => {
  const text = (k, name, cls) => o[k] ? `<section class="${cls}"><h4>${name}</h4><p>${esc(o[k])}</p></section>` : "";
  const people = arr(o.keyPersons), prefs = arr(o.relatedPrefIds).filter(k => PREF[k] || console.warn("未定義の都道府県キー:", k));
  return (text("background", "背景", "b")
    + (people.length ? `<section class="k"><h4>人物</h4><div class="fudas">${people.map(p => `<span class="fuda">${esc(p)}</span>`).join("")}</div></section>` : "")
    + text("impact", "影響", "i") + text("trivia", "豆知識", "v"))
    + (prefs.length ? `<section class="p"><h4>関連地</h4><div class="prefs">${prefs.map(k => `<button data-go="${esc(k)}">${esc(PREF[k].name)}</button>`).join("")}</div></section>` : "");
};
let evOpen = false; // 出来事の詳細を開いたままにするか（年を送っても保つ）
const drawEvOpen = () => { $("evFold").classList.toggle("open", evOpen); $("desc").classList.toggle("clamp", !evOpen); $("evMore").setAttribute("aria-expanded", evOpen); $("evMore").textContent = evOpen ? "とじる" : "詳しく読む"; };
$("evMore").onclick = () => { evOpen = !evOpen; drawEvOpen(); };
/* しおりボタンの見た目（星の代わりに栞の印） */
const setStar = (b, type, id) => { const on = isMarked(type, id); b.setAttribute("aria-pressed", on); b.dataset.type = type; b.dataset.id = id; b.lastElementChild.textContent = on ? "しおり済み" : "しおりに追加"; };
/* ── 解説パネル ── */
const drawDetail = () => {
  const { S } = now(), d = $("sDetail"); d.hidden = !picked;
  if (picked) d.innerHTML = `<small>${(SITE_TYPES[picked.type] || SITE_TYPES.ruins).label}</small><b>${esc(picked.name)}</b><p>${esc(picked.description)}</p>`;
  $("sites").innerHTML = S.map((s, i) => `<button data-i="${i}" aria-pressed="${picked === s}"><svg viewBox="-10 -10 20 20" fill="none">${(SITE_TYPES[s.type] || SITE_TYPES.ruins).icon}</svg>${esc(s.name)}</button>`).join("");
};
/* ── 凡例 ── いま地図に出ている勢力の色と、拠点の印だけを載せる */
const drawLegend = () => {
  const { T, S, R } = now(), kinds = Object.keys(SITE_TYPES).filter(k => S.some(s => (SITE_TYPES[s.type] ? s.type : "ruins") === k));
  $("lgIn").innerHTML = (kinds.length ? `<h4>拠点の印</h4><ul class="kinds">${kinds.map(k => `<li><svg viewBox="-10 -10 20 20" fill="none">${SITE_TYPES[k].icon}</svg>${SITE_TYPES[k].label}</li>`).join("")}</ul>` : "")
    + (T.length ? `<h4>勢力の色</h4><ul>${T.map(t => `<li><i style="border-color:${col(t.color)};background:color-mix(in srgb,${col(t.color)} 50%,#f1e7cf)"></i>${esc(t.name)}</li>`).join("")}</ul>` : "")
    + (R.length ? `<h4>矢印</h4><ul><li class="ar"><i></i>進軍・交流の道</li></ul>` : "")
    + `<label><input type="checkbox" id="allFine"${showAll ? " checked" : ""}>細部も常に表示</label>`;
};
$("lgIn").onchange = e => { if (e.target.id === "allFine") { showAll = e.target.checked; drawMarks(false); } };
$("legend").open = innerWidth > 900;
$("legend").addEventListener("toggle", () => drawMarks(false));
const drawPanel = () => {
  const { era, ev, T, S, R } = now(); drawLegend();
  $("eraName").textContent = era.name; $("yr").textContent = yearText(ev); $("ttl").textContent = ev.title; $("desc").textContent = ev.desc ?? ev.description ?? ""; setStar($("eStar"), "e", evKey(cur)); $("eStar").hidden = !!ev.blank; $("evMore").hidden = !!ev.blank; $("cat").textContent = ev.category || ""; $("cat").hidden = !ev.category; $("evDetail").innerHTML = detailHTML(ev); drawEvOpen();
  $("imp").hidden = !!ev.blank;
  $("imp").innerHTML = `重要度${[1, 2, 3].map(n => `<i class="${n <= (ev.importance || 1) ? "f" : ""}"></i>`).join("")}`;
  $("imp").setAttribute("aria-label", `重要度 3段階中${ev.importance || 1}`);
  $("terrs").innerHTML = T.map(t => `<li data-name="${esc(t.name)}"><details><summary><i style="background:${col(t.color)}"></i><b>${esc(t.name)}</b></summary><p>${esc(t.description)}</p></details></li>`).join("");
  $("routes").innerHTML = R.filter(r => r.label).map(r => `<li><i style="color:${col(r.color)}"></i><div>${esc(r.label)}</div></li>`).join("");
  $("secS").hidden = !S.length; $("secT").hidden = !T.length; $("secR").hidden = !R.some(r => r.label);
  $("card").style.setProperty("--len", ev.title.length * 1.08); $("card").children[0].textContent = ev.title; $("card").children[1].textContent = ev.yearLabel ? ev.yearLabel : yearText(ev);
  drawDetail(); if (tab === "E") $("panel").scrollTop = 0;
};

/* ══ 7. 都道府県 ══ */
$("rSel").innerHTML = `<option value="">都道府県を選ぶ</option>` + PREF_AREAS.map(a => `<optgroup label="${esc(a.name)}">${a.prefs.filter(k => PREF[k]).map(k => `<option value="${esc(k)}">${esc(PREF[k].name)}</option>`).join("")}</optgroup>`).join("");
const regionEvents = () => HISTORY[region]?.events || [];
/* 移動先：eventId → 西暦が最も近い出来事 → 時代の最初の出来事 */
const closeness = (e, ev) => { // 題名の2文字ずつが、出来事の文章にどれだけ含まれるか
  const s = ev.title, d = (ev.desc ?? ev.description ?? "") + (ev.background || "") + (ev.impact || ""); let n = 0;
  for (let i = 0; i < e.title.length - 1; i++) { const g = e.title.slice(i, i + 2); if (s.includes(g)) n += 3; else if (d.includes(g)) n += 1; }
  return n;
};
const target = e => {
  const c = flat.map((f, i) => ({ f, i })).filter(o => o.f.era.id === eraId(e.eraId)), y = /^(\d{3,4})年/.exec(e.year)?.[1];
  const hit = c.find(o => o.f.ev.id === e.eventId) || (y ? c.map(o => ({ ...o, d: Math.abs(o.f.ev.year - y) })).reduce((a, b) => b.d < a.d || (b.d === a.d && (closeness(e, b.f.ev) - closeness(e, a.f.ev) || (b.f.ev.year < y ? 1 : 0)) > 0) ? b : a, { d: Infinity, i: c[0]?.i ?? cur, f: c[0]?.f || flat[cur] }) : c[0]);
  return hit?.i ?? cur;
};
let openItem = null, built = null, trail = []; // 開いている項目 / 年表を組み立てた県 / 関連地をたどってきた県
const paintFocus = () => { // 地図の上で、選んだ県を浮かび上がらせる
  const k = focus(); document.querySelectorAll(".area").forEach(g => g.classList.toggle("on", g.dataset.pref === k));
  $("lVeil").classList.toggle("on", !!k); if (!k || !SHP[k]) return;
  $("lVeil").firstElementChild.setAttribute("d", "M-1000-300H2300V1200H-1000Z" + SHP[k].d);
  const top = document.querySelector(`.area[data-pref="${k}"]`); if (top?.nextElementSibling) top.parentNode.append(top); // 境界線を隣の県より上に出す
};
const drawRegion = () => {
  paintFocus(); $("rSel").value = region || ""; $("rZoom").hidden = $("rStar").hidden = !region; if (!region) return;
  const p = HISTORY[region], items = regionEvents(), era = flat[cur].era; setStar($("rStar"), "p", region);
  if (built !== region) { // 県が変わったときだけ組み立て直す（開いた詳細を保つため）
    built = region; openItem = null;
    $("rName").textContent = `${p.name}の歴史`;
    $("rLead").textContent = (p.oldNames ? `旧国名　${p.oldNames}。` : "") + (items.length ? `項目を選ぶと${items.some(isDetailed) ? "詳しい解説" : "全文"}が開き、地図がその時代へ移ります。` : "");
    $("rEmpty").hidden = !!items.length; $("rEmpty").innerHTML = `<b>${SOON}</b>${esc(p.name)}の歴史は、まだ登録されていません。`;
    $("rList").hidden = !items.length;
    $("rList").innerHTML = items.map((e, i) => `<li><button class="hd" data-i="${i}" aria-expanded="false" aria-controls="rf${i}"><span class="m">${esc(eras[eraAt(e.eraId)].name)}<b>${esc(e.year)}</b></span><span class="t">${esc(e.title)}</span><span class="d">${esc(e.desc)}</span></button><div class="fold" id="rf${i}"><div>${detailHTML(e) && `<div class="maki">${detailHTML(e)}</div>`}<button class="seeMap">この時代の地図を見る</button></div></div></li>`).join("");
    $("rNote").hidden = !p.note; $("rNote").textContent = p.note || "";
  }
  const back = trail.at(-1); $("rBack").hidden = !back; $("rBack").textContent = back ? `← ${PREF[back].name}へ戻る` : "";
  $("rNow").hidden = !items.length || items.some(e => eraId(e.eraId) === era.id); $("rNow").textContent = `選択中の「${era.name}」の項目は、データ未登録です（今後追加予定）。`;
  [...$("rList").children].forEach((li, i) => {
    const on = eraId(items[i].eraId) === era.id, h = li.querySelector(".hd"), o = openItem === i;
    li.classList.toggle("now", on); h.setAttribute("aria-current", on); h.setAttribute("aria-expanded", o); li.querySelector(".fold").classList.toggle("open", o);
  });
};
/* 47都道府県の登録状況 */
{
  const ks = prefKeys, n = k => HISTORY[k].events.length, full = k => HISTORY[k].events.some(isDetailed), a = ks.filter(n).length, b = ks.filter(full).length;
  $("prog").firstElementChild.innerHTML = `現在 ${ks.length}都道府県中 <b>${a}件</b> 登録済（うち詳細解説つき <b>${b}件</b>）　<u>一覧</u><span class="bar"><i style="width:${a / ks.length * 100}%"></i><i style="width:${b / ks.length * 100}%"></i></span>`;
  $("pgrid").innerHTML = ks.map(k => `<button data-go="${k}" class="${full(k) ? "full" : n(k) ? "has" : ""}">${esc(PREF[k].name)}<br>${n(k) ? n(k) + "項目" : "未登録"}</button>`).join("") + `<p>赤＝詳細解説つきの項目がある県、金＝基本の年表を登録済み、白＝未登録（今後追加予定）</p>`;
}
/* 選択中の時代の項目を、パネルの中だけで見える位置へ送る */
let holdScroll = false; // 項目を直接クリックしたときは、時代に合わせた自動スクロールをしない
const showNow = smooth => {
  if (tab !== "R" || narrow() || holdScroll) return;
  const p = $("panel"), b = $("rList").querySelector("[aria-current=true]"); if (!b) return;
  const a = p.getBoundingClientRect(), r = b.getBoundingClientRect();
  if (r.top < a.top + 56 || r.bottom > a.bottom) p.scrollTo({ top: p.scrollTop + r.top - a.top - 70, behavior: smooth ? "smooth" : "auto" });
};
const setTab = t => {
  if (tab !== t) $("panel").scrollTop = 0;
  tab = t;
  for (const k of ["E", "R", "M"]) { $("t" + k).setAttribute("aria-selected", k === t); $("t" + k).tabIndex = k === t ? 0 : -1; $("p" + k).hidden = k !== t; }
  drawRegion(); if (box.px) drawMarks(false); writeHash();
};
const chooseRegion = (k, from) => { if (!PREF[k]) return; if (from) trail.push(from); else if (from !== null) trail = []; region = k; focusOff = false; $("panel").scrollTop = 0; setTab("R"); };
$("tE").onclick = () => setTab("E"); $("tM").onclick = () => setTab("M"); $("tR").onclick = () => { focusOff = false; setTab("R"); showNow(false); };
$("tabs").onkeydown = e => { const d = { ArrowLeft: 2, ArrowRight: 1 }[e.key]; if (d) { setTab("ERM"[("ERM".indexOf(tab) + d) % 3]); $("t" + tab).focus(); } };
$("rSel").onchange = e => { if (e.target.value) { chooseRegion(e.target.value); flyPref(region); } };
$("rZoom").onclick = () => { focusOff = false; drawRegion(); flyTo([region]); if (narrow()) $("map").scrollIntoView({ block: "start", behavior: "smooth" }); };
/* 関連地のボタン：その県の年表へ移る（来た道は「戻る」でたどれる） */
const goPref = (k, from) => { chooseRegion(k, from); flyPref(k); $("tabs").scrollIntoView({ block: narrow() ? "start" : "nearest" }); $("tR").focus({ preventScroll: true }); };
$("rBack").onclick = () => goPref(trail.pop(), null);
$("evDetail").onclick = $("pgrid").onclick = e => { const g = e.target.closest("[data-go]"); if (g) goPref(g.dataset.go); };
const openRegionItem = i => {
  const h = $("rList").children[i]?.querySelector(".hd"); if (!h) return;
  if (openItem === i) { openItem = null; return drawRegion(); }
  const above = openItem !== null && openItem < i ? $("rf" + openItem).offsetHeight : 0; // 上の項目が閉じる分だけ位置を補う
  openItem = i; stop(); holdScroll = true; jump(target(regionEvents()[i])); holdScroll = false;
  const p = $("panel"), a = p.getBoundingClientRect(), r = h.getBoundingClientRect();
  if (narrow()) { if (above) scrollBy({ top: -above, behavior: "smooth" }); }
  else p.scrollTo({ top: p.scrollTop + r.top - a.top - 64 - above, behavior: "smooth" });
};
$("rList").onclick = e => {
  const g = e.target.closest("[data-go]"); if (g) return goPref(g.dataset.go, region);
  if (e.target.closest(".seeMap")) return $("map").scrollIntoView({ block: "start", behavior: "smooth" }); // 縦並びの画面用
  const h = e.target.closest(".hd"); if (h) openRegionItem(+h.dataset.i);
};

/* ══ 8. 年表 ══ 上段で時代、下段でその時代の出来事を選ぶ。絞り込みに合うものだけを並べる */
const filter = { imp: 1, cats: new Set() };
const passes = ev => !ev.blank && ev.importance >= filter.imp && (!filter.cats.size || ev.groups.some(g => filter.cats.has(g)));
const filtering = () => filter.imp > 1 || filter.cats.size > 0;
let vis = []; // 年表に並べる出来事（flat の番号）
const inEra = ei => vis.filter(i => flat[i].ei === ei);
$("eras").innerHTML = eras.map((e, i) => `<button data-i="${i}">${esc(e.name)}<small></small></button>`).join("");
let shown = "";
const drawTime = () => {
  const { era, ei } = flat[cur], ids = inEra(ei), n = Math.max(1, ids.length), at = ids.indexOf(cur), sig = ei + ":" + ids.join();
  if (shown !== sig) {
    shown = sig; document.querySelector(".in").style.setProperty("--n", n); $("slider").max = n - 1; $("slider").disabled = ids.length < 2;
    $("ticks").innerHTML = ids.length ? ids.map(i => { const e = flat[i].ev; return `<button data-i="${i}"><b>${esc(yearText(e).replace(/^\d+年(\d+月\d+日頃?)$/, "$1"))}</b><span>${esc(e.title)}</span></button>`; }).join("")
      : `<p>${era.events[0].blank ? SOON : "この時代には、絞り込みの条件に合う出来事がありません。"}</p>`;
    [...$("eras").children].forEach((b, i) => { b.setAttribute("aria-pressed", i === ei); const c = inEra(i).length; b.classList.toggle("none", !c); b.lastElementChild.textContent = filtering() ? c : ""; });
    const b = $("eras").children[ei]; $("eras").scrollTo({ left: b.offsetLeft - $("eras").clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
  }
  $("slider").value = Math.max(0, at); $("slider").setAttribute("aria-valuetext", `${yearText(flat[cur].ev)} ${flat[cur].ev.title}`);
  [...$("ticks").querySelectorAll("button")].forEach((b, i) => b.setAttribute("aria-current", i === at));
  const k = $("ticks").children[Math.max(0, at)], tr = document.querySelector(".track"); tr.scrollTo({ left: k.offsetLeft - tr.clientWidth / 2 + k.offsetWidth / 2, behavior: "smooth" });
  $("prev").disabled = !vis.some(i => i < cur); $("next").disabled = !vis.some(i => i > cur);
};
const go = i => {
  cur = Math.max(0, Math.min(flat.length - 1, i)); picked = null;
  drawPanel(); drawRegion(); showNow(true); drawTerritories(now().T);
  const mx = midX(box.w); if (box.px && mx !== box.cx) { if (zoom <= 1.001 && !panned) cx = mx; box.cx = mx; syncView(); }
  drawMarks(true); drawTime(); writeHash();
};
/* 絞り込みで隠れている出来事へ移るときは、条件を外してから移る */
const jump = i => { if (!passes(flat[i].ev) && !flat[i].ev.blank && filtering()) { clearFilter(); toast("絞り込みに合わない出来事のため、条件を外しました"); } go(i); };
const step = d => { const n = d > 0 ? vis.find(i => i > cur) : vis.findLast(i => i < cur); if (n !== undefined) go(n); return n !== undefined; };
const goEra = ei => { const ids = inEra(ei); if (!ids.length && !flat.find(f => f.ei === ei).ev.blank) toast(`「${eras[ei].name}」には、絞り込みの条件に合う出来事がありません`); go(ids[0] ?? flat.findIndex(f => f.ei === ei)); };
const choose = s => { if (!s) return; picked = picked === s ? null : s; drawMarks(false); drawDetail(); if (picked && !narrow()) $("sDetail").scrollIntoView({ block: "nearest", behavior: "smooth" }); };

/* 自動再生：出来事を順に送り、時代をまたいで最後まで進む */
const icon = () => { $("play").querySelector("path").setAttribute("d", timer ? "M4 2h4v14H4zM10 2h4v14h-4z" : "M4 1v16l12-8z"); $("play").setAttribute("aria-label", timer ? "一時停止" : "自動再生"); };
const stop = () => { clearInterval(timer); timer = null; icon(); };
const start = () => { clearInterval(timer); timer = setInterval(() => { if (!step(1)) stop(); }, +$("speed").value); icon(); };
$("play").onclick = () => { if (timer) return stop(); if (!step(1) && vis.length) go(vis[0]); start(); };
$("speed").onchange = () => timer && start();
$("prev").onclick = () => { stop(); step(-1); };
$("next").onclick = () => { stop(); step(1); };
$("eras").onclick = e => { const b = e.target.closest("button"); if (b) { stop(); goEra(+b.dataset.i); } };
$("ticks").onclick = e => { const b = e.target.closest("button"); if (b) { stop(); go(+b.dataset.i); } };
$("slider").oninput = e => { const i = inEra(flat[cur].ei)[+e.target.value]; if (i !== undefined) { stop(); go(i); } };
$("sites").onclick = e => { const b = e.target.closest("button"); if (b) { const i = b.dataset.i; choose(now().S[i]); $("sites").children[i]?.focus(); } };
$("terrs").onpointerover = e => { const n = e.target.closest("li")?.dataset.name; if (n) for (const g of live.values()) g.classList.toggle("dim", g.dataset.name !== n); };
$("terrs").onpointerleave = () => { for (const g of live.values()) g.classList.remove("dim"); };

/* ── 見出しの帯の小窓 ── */
const POPS = [["fbtn", "fpop"], ["lbtn", "lpop"]];
const pop = id => POPS.forEach(([b, p]) => { const open = p === id && $(p).hidden; $(p).hidden = !open; $(b).setAttribute("aria-expanded", open); });
POPS.forEach(([b, p]) => $(b).onclick = () => pop(p));
addEventListener("pointerdown", e => { if (!e.target.closest("#acts")) pop(null); if (!e.target.closest("#find")) $("hits").hidden = true; });
addEventListener("keydown", e => { if (e.key === "Escape") { const o = POPS.find(([, p]) => !$(p).hidden); if (o) { pop(null); $(o[0]).focus(); } } if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("q").focus(); } });
$("layers").innerHTML = LAYERS.map(([k, n]) => `<button data-k="${k}" aria-pressed="true">${n}</button>`).join("");
$("layers").onclick = e => { const b = e.target.closest("button"); if (!b) return; const k = b.dataset.k; on[k] = !on[k]; b.setAttribute("aria-pressed", on[k]);
  LAYERS.find(l => l[0] === k)[2].forEach(id => $(id).classList.toggle("off", !on[k])); drawMarks(false); };

/* ══ 9. 絞り込み ══ */
$("fimp").innerHTML = [[1, "すべて"], [2, "主要"], [3, "最重要"]].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join("");
$("fcat").innerHTML = GROUPS.map(g => `<button data-v="${esc(g.id)}">${esc(g.name)}</button>`).join("");
const drawFilter = () => {
  vis = flat.map((f, i) => i).filter(i => passes(flat[i].ev));
  const all = flat.filter(f => !f.ev.blank).length, k = (filter.imp > 1) + filter.cats.size;
  $("fimp").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === filter.imp));
  $("fcat").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", filter.cats.has(b.dataset.v)));
  $("fnum").textContent = `${all}件のうち ${vis.length}件を年表に表示しています。`; $("fclr").disabled = !k;
  $("fbtn").textContent = k ? `絞り込み中：${vis.length}件` : "絞り込み"; $("fbtn").classList.toggle("act", !!k);
};
const setFilter = () => { // 条件を変えたら、いまの出来事が外れた場合だけ、近い年の出来事へ移る
  drawFilter(); shown = "";
  if (vis.length && !vis.includes(cur)) return go(vis.reduce((a, b) => Math.abs(b - cur) < Math.abs(a - cur) ? b : a));
  drawTime(); writeHash();
};
const clearFilter = () => { filter.imp = 1; filter.cats.clear(); drawFilter(); shown = ""; };
$("fimp").onclick = e => { const b = e.target.closest("button"); if (b) { filter.imp = +b.dataset.v; setFilter(); } };
$("fcat").onclick = e => { const b = e.target.closest("button"); if (b) { const v = b.dataset.v; filter.cats.has(v) ? filter.cats.delete(v) : filter.cats.add(v); setFilter(); } };
$("fclr").onclick = () => { clearFilter(); drawTime(); writeHash(); };

/* ══ 10. 検索 ══ 題名・解説・人物・県名・時代・拠点を横断する。空白で区切ると、すべてを含むものを探す */
const plain = s => String(s ?? "").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/ヶ|ケ/g, "け");
let index = null;
const buildIndex = () => {
  const row = (o, fields) => ({ ...o, f: fields.map(([w, t]) => [w, plain(t), t]).filter(f => f[1]) }), out = [];
  prefKeys.forEach(k => out.push(row({ type: "p", k, head: "都道府県", title: PREF[k].name, body: PREF[k].oldNames ? "旧国名　" + PREF[k].oldNames : "" }, [[60, PREF[k].name], [40, PREF[k].oldNames]])));
  flat.forEach(({ era, ev }, i) => { if (ev.blank) return; const prefs = arr(ev.relatedPrefIds).filter(k => PREF[k]);
    out.push(row({ type: "e", i, imp: ev.importance, prefs, head: `${era.name}　${yearText(ev)}`, title: ev.title, body: ev.desc },
      [[30, ev.title], [22, arr(ev.keyPersons).join("、")], [14, prefs.map(k => PREF[k].name + " " + (PREF[k].oldNames || "")).join(" ")], [12, `${ev.category || ""} ${era.name} ${yearText(ev)}`], [10, ev.desc], [6, ev.background], [6, ev.impact], [5, ev.trivia]])); });
  prefKeys.forEach(k => HISTORY[k].events.forEach((e, n) => out.push(row({ type: "h", k, n, imp: 0, head: `${PREF[k].name}　${e.year}`, title: e.title, body: e.desc },
    [[28, e.title], [20, arr(e.keyPersons).join("、")], [16, PREF[k].name + " " + (PREF[k].oldNames || "")], [8, eras[eraAt(e.eraId)].name + " " + e.year], [10, e.desc], [6, e.background], [6, e.impact], [5, e.trivia]]))));
  return out;
};
const search = text => {
  const terms = plain(text).split(/\s+/).filter(Boolean); if (!terms.length) return null; index ||= buildIndex();
  return index.map(r => { let score = r.imp || 0;
    for (const t of terms) { const hit = r.f.filter(f => f[1].includes(t)); if (!hit.length) return null; score += Math.max(...hit.map(f => f[0] + (f[1] === t ? 30 : f[1].startsWith(t) ? 6 : 0))); }
    const long = r.f.find(f => [22, 20, 10, 6, 5].includes(f[0]) && terms.some(t => f[1].includes(t)) && f[2] !== r.title); return { r, score, line: long ? long[2] : r.body }; })
    .filter(Boolean).sort((a, b) => b.score - a.score);
};
const mark = (s, terms) => { // 一致した部分に印をつける（文字数の変わらない範囲で照合する）
  const p = [...String(s)].map(plain); let out = "", i = 0; const c = [...String(s)];
  while (i < c.length) { const t = terms.find(t => { let j = i, a = ""; while (a.length < t.length && j < c.length) a += p[j++]; return a === t; }); if (t) { let j = i, a = ""; while (a.length < t.length) a += p[j++]; out += `<mark>${esc(c.slice(i, j).join(""))}</mark>`; i = j; } else out += esc(c[i++]); }
  return out;
};
const snippet = (s, terms) => { const p = plain(s), at = Math.min(...terms.map(t => p.indexOf(t)).filter(i => i >= 0), p.length), a = at > 24 && at < p.length ? at - 18 : 0; return (a ? "…" : "") + mark(s.slice(a, a + 62), terms) + (s.length > a + 62 ? "…" : ""); };
let hits = [], hitAt = -1;
const drawHits = () => {
  const v = $("q").value, res = search(v), terms = plain(v).split(/\s+/).filter(Boolean); $("qx").hidden = !v; $("hits").hidden = !res; $("q").setAttribute("aria-expanded", !!res); hitAt = -1; if (!res) return;
  hits = res.slice(0, 60);
  $("hits").innerHTML = `<p>${res.length ? `${res.length}件見つかりました${res.length > 60 ? "（上位60件を表示）" : ""}` : "見つかりませんでした。短い言葉や、漢字・かなを変えてお試しください。"}</p>`
    + hits.map(({ r, line }, n) => `<button role="option" data-n="${n}" tabindex="-1"><small><em>${{ e: "出来事", h: "県の歴史", p: "" }[r.type]}</em>${esc(r.head)}</small><b>${mark(r.title, terms)}</b><span>${snippet(line, terms)}</span></button>`).join("");
  $("hits").scrollTop = 0;
};
/* 検索やしおりから開く：その時代へ移り、関係する都道府県へ地図を寄せる */
const openEvent = (i, want) => {
  stop(); const k = want || arr(flat[i].ev.relatedPrefIds).find(k => PREF[k]);
  if (k) { region = k; trail = []; focusOff = true; } setTab("E"); jump(i); flyTo(k ? areaOf(k) : null);
};
const openHit = n => {
  const r = hits[n]?.r; if (!r) return; $("hits").hidden = true; $("q").blur();
  if (r.type === "e") openEvent(r.i, r.prefs.find(k => plain($("q").value).split(/\s+/).some(t => t && plain(PREF[k].name).includes(t))));
  else { stop(); chooseRegion(r.k); flyTo(areaOf(r.k)); if (r.type === "h") { openItem = null; openRegionItem(r.n); } }
  if (narrow()) $(r.type === "e" ? "map" : "tabs").scrollIntoView({ block: "start", behavior: "smooth" });
};
$("q").oninput = drawHits; $("q").onfocus = drawHits;
$("qx").onclick = () => { $("q").value = ""; drawHits(); $("q").focus(); };
$("hits").onclick = e => { const b = e.target.closest("button"); if (b) openHit(+b.dataset.n); };
$("q").onkeydown = e => {
  if (e.isComposing) return; // 日本語の変換中は、Enter を決定に使わない
  if (e.key === "Escape") { $("hits").hidden = true; return; }
  if (e.key === "Enter") return openHit(Math.max(0, hitAt));
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || $("hits").hidden) return; e.preventDefault();
  const bs = $("hits").querySelectorAll("button"); hitAt = Math.max(0, Math.min(bs.length - 1, hitAt + d)); bs.forEach((b, i) => { b.classList.toggle("at", i === hitAt); b.setAttribute("aria-selected", i === hitAt); }); bs[hitAt]?.scrollIntoView({ block: "nearest" });
};

/* ══ 11. しおり ══ このブラウザの localStorage に保存する。[{ t:"e"|"p", id, at }]（t: e=出来事 p=都道府県） */
const STORE = "nihonshi-archive:bookmarks:v1"; let marks = [], saves = true;
const readMarks = () => { try { const v = JSON.parse(localStorage.getItem(STORE) || "[]"); marks = list(v).filter(m => (m.t === "e" || m.t === "p") && typeof m.id === "string"); } catch { marks = marks || []; } };
const isMarked = (t, id) => marks.some(m => m.t === t && m.id === id);
const saveMarks = () => { try { localStorage.setItem(STORE, JSON.stringify(marks)); } catch { if (saves) toast("このブラウザでは保存できないため、しおりはページを閉じると消えます"); saves = false; } };
const drawMarksList = () => {
  $("tM").textContent = marks.length ? `しおり ${marks.length}` : "しおり";
  const rows = t => marks.filter(m => m.t === t).sort((a, b) => (b.at || 0) - (a.at || 0)).map(m => {
    const i = t === "e" ? evAt(m.id) : -1, ok = t === "e" ? i >= 0 : !!PREF[m.id];
    const [sub, name] = !ok ? ["いまは登録されていないデータです", m.name || m.id] : t === "e" ? [`${flat[i].era.name}　${yearText(flat[i].ev)}`, flat[i].ev.title] : [`${HISTORY[m.id].events.length || "未登録・0"}項目`, PREF[m.id].name + "の歴史"];
    return `<li><button class="go" data-t="${t}" data-id="${esc(m.id)}"${ok ? "" : " disabled"}><small>${esc(sub)}</small><b>${esc(name)}</b></button><button class="del" data-t="${t}" data-id="${esc(m.id)}" aria-label="${esc(name)}をしおりから外す">×</button></li>`; }).join("");
  const e = rows("e"), p = rows("p");
  $("marks").innerHTML = (e ? `<h3>出来事</h3><ul>${e}</ul>` : "") + (p ? `<h3>都道府県</h3><ul>${p}</ul>` : "") || `<div class="empty"><b>しおりはまだありません</b>出来事や都道府県の「しおりに追加」を押すと、ここに並びます。</div>`;
  if (marks.length) $("marks").insertAdjacentHTML("beforeend", `<p id="mnote" style="margin-top:16px;font-size:13px;color:var(--sumi2)">しおりは、お使いのブラウザの中だけに保存されます。</p>`);
};
const refreshMarks = () => { drawMarksList(); setStar($("eStar"), "e", evKey(cur)); if (region) setStar($("rStar"), "p", region); };
const toggleMark = (t, id) => {
  if (isMarked(t, id)) marks = marks.filter(m => !(m.t === t && m.id === id));
  else marks.push({ t, id, at: Date.now(), name: t === "e" ? flat[evAt(id)]?.ev.title : PREF[id]?.name });
  saveMarks(); refreshMarks();
};
$("eStar").onclick = $("rStar").onclick = e => { const b = e.currentTarget, had = isMarked(b.dataset.type, b.dataset.id); toggleMark(b.dataset.type, b.dataset.id); if (saves) toast(had ? "しおりから外しました" : "しおりに追加しました"); };
$("marks").onclick = e => {
  const b = e.target.closest("button"); if (!b) return; const { t, id } = b.dataset;
  if (b.className === "del") return toggleMark(t, id);
  if (t === "e") { openEvent(evAt(id)); if (narrow()) $("map").scrollIntoView({ block: "start", behavior: "smooth" }); } else goPref(id);
};
addEventListener("storage", e => { if (e.key === STORE) { readMarks(); refreshMarks(); } }); // 別のタブでの変更も反映する

/* ══ 12. URL ══ #時代-出来事--都道府県--tab-r--imp-2--cat-kassen-bunka のように、いまの状態を書く（英数字とハイフンだけ） */
let booted = false, wrote = "";
const hashText = () => "#" + [evKey(cur), region, tab === "R" ? "tab-r" : tab === "M" ? "tab-m" : "", filter.imp > 1 ? "imp-" + filter.imp : "", filter.cats.size ? "cat-" + [...filter.cats].join("-") : ""].filter(Boolean).join("--");
const writeHash = () => { if (!booted) return; const h = hashText(); if (h === wrote) return; wrote = h; try { history.replaceState(null, "", h); } catch { location.replace(h); } };
const readHash = () => {
  let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch {} // 壊れたURLでも初期表示で開く
  const p = h.split("--").filter(Boolean), i = evAt(p[0]); region = null; tab = "E"; filter.imp = 1; filter.cats.clear();
  for (const s of p.slice(i >= 0 ? 1 : 0)) {
    if (PREF[s]) region = s; else if (s === "tab-r") tab = "R"; else if (s === "tab-m") tab = "M"; else if (/^imp-[23]$/.test(s)) filter.imp = +s[4];
    else if (s.startsWith("cat-")) s.slice(4).split("-").forEach(c => GROUPS.some(g => g.id === c) && filter.cats.add(c));
    else if (eraAt(s) >= 0 && i < 0) return flat.findIndex(f => f.ei === eraAt(s)); // #sengoku のように時代だけでもよい
  }
  return i;
};
const restore = first => { // URL の状態を画面に反映する
  const i = readHash(), at = i >= 0 ? i : first ? Math.max(0, evAt("sengoku-okehazama")) : cur;
  focusOff = false; trail = []; drawFilter(); shown = ""; setTab(tab); jump(at);
  if (region && tab === "R") flyTo(areaOf(region)); else if (!first) flyTo(null);
};
addEventListener("hashchange", () => { if (location.hash !== wrote) restore(false); });
$("share").onclick = async () => {
  const link = location.href.split("#")[0] + hashText();
  try { await navigator.clipboard.writeText(link); toast("この画面を開くリンクをコピーしました"); }
  catch { const t = Object.assign(document.createElement("textarea"), { value: link }); document.body.append(t); t.select(); const ok = document.execCommand?.("copy"); t.remove(); toast(ok ? "この画面を開くリンクをコピーしました" : "コピーできませんでした。アドレス欄のURLをお使いください"); }
};

/* ── 地図の操作 ── */
$("zin").onclick = () => glide(Math.min(14, zoom * 1.7), cx, cy);
$("zout").onclick = () => { const z = zoom / 1.7; z <= 1.02 ? flyTo(null) : glide(z, cx, cy); };
$("zall").onclick = () => { focusOff = true; paintFocus(); flyTo(null); }; // 全国表示へ戻し、県の強調も外す
const areaMenu = open => { $("areaBox").hidden = !open; $("zarea").setAttribute("aria-expanded", open); };
$("areaBox").innerHTML = PREF_AREAS.map((a, i) => `<button data-i="${i}">${esc(a.name)}</button>`).join("");
$("zarea").onclick = () => areaMenu($("areaBox").hidden);
$("areaBox").onclick = e => { const b = e.target.closest("button"); if (b) { areaMenu(false); flyTo(PREF_AREAS[b.dataset.i].prefs); $("zarea").focus({ preventScroll: true }); } };
$("map").addEventListener("keydown", e => { if (e.key === "Escape" && !$("areaBox").hidden) { areaMenu(false); $("zarea").focus(); } });
const pt = e => { const r = svg.getBoundingClientRect(); return [cx + ((e.clientX - r.left) / r.width - .5) * box.w / zoom, cy + ((e.clientY - r.top) / r.height - .5) * box.h / zoom]; };
svg.onclick = e => { // ドラッグの後のクリックは d3-zoom が止めてくれる
  if (picking) {
    const [x, y] = pt(e), k = Object.keys(REGIONS).find(k => inside(REGIONS[k].points, x, y)), b = BACKDROP.insetBox, isle = x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;
    const [lon, lat] = isle ? [(x - 778) / 40 + 123.4, 28.75 - (y - 581) / 45] : [x / 40.5 + 122.5, 46.2 - y / 50];
    $("coord").textContent = `x: ${Math.round(x)}, y: ${Math.round(y)}　lon: ${lon.toFixed(2)}, lat: ${lat.toFixed(2)}${k ? `　地域キー: "${k}"（${REGIONS[k].name}）` : ""}`; return;
  }
  const g = e.target.closest(".site"); if (g) { setTab("E"); choose(now().S[g.dataset.i]); return; }
  const a = e.target.closest("[data-pref]"); if (a) { chooseRegion(a.dataset.pref); if (zoom < DETAIL) flyPref(region); hot(null); $("tip").hidden = true; if (narrow()) $("panel").scrollIntoView({ block: "start", behavior: "smooth" }); }
};
/* 県名のツールチップと金色の光（マウスのときだけ） */
const hot = k => { if (k === hotKey) return; hotKey = k; document.querySelectorAll(".area").forEach(g => g.classList.toggle("hot", g.dataset.pref === k)); };
svg.addEventListener("pointermove", e => {
  const a = e.pointerType === "mouse" && !e.buttons && !picking && e.target.closest("[data-pref]"), t = $("tip"); t.hidden = !a; hot(a ? a.dataset.pref : null); if (!a) return;
  const k = a.dataset.pref; if (t.dataset.k !== k) { t.dataset.k = k; t.innerHTML = `<b>${esc(PREF[k].name)}${PREF[k].oldNames ? `（${esc(PREF[k].oldNames)}）` : ""}</b>${HISTORY[k].events.length ? "クリックで歴史を見る" : SOON}`; }
  const m = $("map").getBoundingClientRect(), x = e.clientX - m.left, y = e.clientY - m.top, w = t.offsetWidth, h = t.offsetHeight;
  t.style.transform = `translate(${Math.min(x + 16, m.width - w - 10)}px,${y + h + 26 > m.height ? y - h - 12 : y + 18}px)`;
});
svg.addEventListener("pointerleave", () => { $("tip").hidden = true; hot(null); });
svg.addEventListener("keydown", e => { const g = e.target.closest?.(".site"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const i = g.dataset.i; setTab("E"); choose(now().S[i]); $("lSite").querySelector(`[data-i="${i}"]`)?.focus(); } });
$("pick").onclick = () => { picking = !picking; $("pick").setAttribute("aria-pressed", picking); svg.classList.toggle("pick", picking); $("coord").textContent = picking ? "地図をクリックすると座標が出ます" : ""; pop(null); };

/* ══ 13. 起動 ══ まず簡易地図で始め、正確な地図が届いたら差し替える */
readMarks(); applyGeo(fallbackGeo()); measure(); restore(true); drawMarksList(); icon();
new ResizeObserver(measure).observe(svg);
booted = true; writeHash();
$("boot").classList.add("out"); setTimeout(() => $("boot").remove(), still() ? 0 : 600);
if (failed.length) toast(`一部のデータ（${failed.length}ファイル）を読み込めませんでした。その部分は未登録として表示します`);
const precise = await loadExact().catch(e => { console.warn("地図データを使えませんでした:", e.message); return null; });
if (precise) { applyGeo(precise); paintFocus(); drawMarks(false); }
document.documentElement.dataset.map = precise ? "exact" : "simple";
})().catch(e => { // 思わぬ誤りでも、真っ白な画面のままにしない
  console.error(e); const b = document.getElementById("boot"); if (b) b.textContent = "表示の準備中に問題が起きました。ページを読み込み直してください。";
});
