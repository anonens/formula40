// Формула40 — жылдам тексеріс: `npm test` (Node 18+, браузер керек емес).
// core.js пен тақырып файлдарын жүктеп, мыналарды тексереді:
//   1) әр тақырыптың құрылымы (түбір, ата-ана, деңгейлер, белгілер);
//   2) әр формуланың суреті сызылады, шығарылуы, мысалы, қате нұсқалары бар;
//   3) gen() — 2000 рет: жауап оң бүтін сан және формуламен бөлек есептегенге тең.
// Жаңа формула қоссаңыз, төмендегі CHECKS-ке оның жауабын бөлек есептейтін жол қосыңыз.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="\/(js\/[^"]+)"><\/script>/g)].map(m => m[1]).filter(f => f === "js/core.js" || f.startsWith("js/topics/")); /* app.js, mascot.js — DOM керек */
const ctx = vm.createContext({console});
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, {filename: f});
const {TOPICS, FIG, figSVG, WHY} = vm.runInContext("({TOPICS, FIG, figSVG, WHY})", ctx);

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
/* мәтін: төменгі/жоғарғы индекс алынады (d₁, x² — сан емес), бөлшек «a/b» болады */
const text = h => String(h).replace(/<sub>.*?<\/sub>/g, "").replace(/<sup>.*?<\/sup>/g, "")
  .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "$1/$2").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
const nums = h => (text(h).match(/\d+(?:\.\d+)?/g) || []).map(Number);
/* таңбасымен: «−3» → −3 (тек U+2212 минус) */
const snums = h => (text(h).replace(/−\s?(?=\d)/g, "-").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
/* «(2π − 3√3)» т.с. — сегменттің ауданы: k·(Aπ − B√n), экранда жақшасы ашылады */
const UNITS = ["", "π", "√3", "√2", "°", "(π − 2)", "(2π − 3√3)", "(4π − 3√3)"];
/* «(Aπ − B√n)» бірлігінің сандық мәні */
const UVAL = u => { const m = /^\((\d*)π − (\d*)(?:√(\d+))?\)$/.exec(u); return (+m[1] || 1) * Math.PI - (+m[2] || 1) * (m[3] ? Math.sqrt(+m[3]) : 1); };
const RAD = x => x * Math.PI / 180;

/* жауапты формуламен бөлек есептеу: [k, бірлік] */
const D2R = Math.PI / 180;
/* сан бүтін болмаса — k√3 түрінде */
const K3 = x => Math.abs(x - Math.round(x)) < 1e-9 ? [Math.round(x), ""] : [x / Math.sqrt(3), "√3"];
/* бүтін, k√2 немесе k√3 */
const KU = x => { for (const [u, f] of [["", 1], ["√2", Math.SQRT2], ["√3", Math.sqrt(3)]]) { const k = x / f; if (Math.abs(k - Math.round(k)) < 1e-9) return [Math.round(k), u]; } return [x, "?"]; };
const SIN = {30: [1 / 4, ""], 150: [1 / 4, ""], 90: [1 / 2, ""], 60: [1 / 4, "√3"]};
/* кеңістік: теңдеулерді мәтіннен оқу (text() кейін). Деректер «, » арқылы бөлінген */
const NUM = s => s.replace(/−/g, "-");
const pieces = d => d.split(", ");
const dot = (p, q) => p.reduce((t, x, i) => t + x * q[i], 0);
/* «2x − y + 2z + 3 = 0» → {c: [A, B, C], D, k: белгісіз коэффициенттің орны (0–3) немесе −1} */
function peq(s){
  const t = NUM(s).replace(/\s*=\s*0\s*$/, "").replace(/\s+/g, ""), c = [0, 0, 0, 0];
  let k = -1;
  for (const term of t.match(/[+-]?[^+-]+/g)) {
    const sg = term[0] === "-" ? -1 : 1, m = /^(\d*|k)([xyz]?)$/.exec(term.replace(/^[+-]/, ""));
    if (!m) throw new Error("теңдеу оқылмады: " + s);
    const i = m[2] ? "xyz".indexOf(m[2]) : 3;
    if (m[1] === "k") { k = i; c[i] = NaN; } else c[i] += sg * (m[1] === "" ? 1 : +m[1]);
  }
  return {c: c.slice(0, 3), D: c[3], k};
}
/* «x − 1/2 = y + 3/−1 = z/3» → {p: [1, −3, 0], e: [2, −1, 3]} */
function canon3(s){
  const p = [], e = [];
  for (const q of s.split(" = ")) {
    const i = q.lastIndexOf("/"), m = /^([xyz])(?: ([+−]) (\d+))?$/.exec(q.slice(0, i));
    if (!m) throw new Error("канондық теңдеу оқылмады: " + s);
    p.push(m[2] ? (m[2] === "−" ? +m[3] : -m[3]) : 0); e.push(+NUM(q.slice(i + 1)));
  }
  return {p, e};
}
/* «x = 2 + 3t», «y = −1 + t», «z = 4 − 2t» → {p, e} */
function param3(ps){
  const p = [0, 0, 0], e = [0, 0, 0];
  for (const q of ps) {
    const m = /^([xyz]) = (.+)$/.exec(q), i = "xyz".indexOf(m[1]);
    for (const term of NUM(m[2]).replace(/\s+/g, "").match(/[+-]?[^+-]+/g)) {
      const sg = term[0] === "-" ? -1 : 1, b = term.replace(/^[+-]/, "");
      if (b.endsWith("t")) e[i] += sg * (b === "t" ? 1 : +b.slice(0, -1)); else p[i] += sg * +b;
    }
  }
  return {p, e};
}
/* «M(2; y; −1)» → [2, "y", −1] */
const pnt = s => /\(([^)]*)\)/.exec(s)[1].split("; ").map(x => /^[−-]?\d+$/.test(x) ? +NUM(x) : x);
const deg = c => Math.round(Math.acos(c) / D2R);

/* дұрыс n-бұрыш: мәтіндегі сөзден */
const NG = d => /үшбұрышты/.test(d) ? 3 : /төртбұрышты/.test(d) ? 4 : 6;
const CHECKS = {
  // БҰРЫШТАР
  adj: (n, d) => /:/.test(d) ? [180 * n[1] / (n[0] + n[1]), "°"] : /−/.test(d) ? [(180 + n[0]) / 2, "°"] : [180 - n[0], "°"],
  vert: (n, d) => { const k = (d.match(/\+/g) || []).length; return k === 2 ? [360 - n[0], "°"] : k === 1 ? [n[0] / 2, "°"] : [180 - n[0], "°"]; },
  paral: (n, d, q) => /:/.test(d) ? [180 * n[0] / (n[0] + n[1]), "°"] : /\+/.test(d) ? [n[0] / 2, "°"] : /γ/.test(q) ? [180 - n[0], "°"] : [n[0], "°"],
  tsum: (n, d) => /:/.test(d) ? [180 * Math.max(...n) / n.reduce((x, y) => x + y, 0), "°"] : /төбесінде/.test(d) ? [(180 - n[0]) / 2, "°"]
    : /табанында/.test(d) ? [180 - 2 * n[0], "°"] : /тікбұрышты/.test(d) ? [90 - n[0], "°"] : [180 - n[0] - n[1], "°"],
  ext: (n, d, q) => /теңбүйірлі/.test(d) ? [n[0] / 2, "°"] : /γ/.test(q) ? [180 - n[0], "°"] : /δ/.test(q) ? [n[0] + n[1], "°"] : [n[0] - n[1], "°"],
  nsum: (n, d, q) => /санын/.test(q) ? [n[0] / 180 + 2, ""] : [180 * (n[0] - 2), "°"],
  reg: (n, d, q) => /санын/.test(q) ? [/ішкі/.test(d) ? 360 / (180 - n[0]) : 360 / n[0], ""] : /сыртқы/.test(q) ? [360 / n[0], "°"] : [180 * (n[0] - 2) / n[0], "°"],
  ndiag: (n, d, q) => /диагональдар саны/.test(d) ? [(3 + Math.sqrt(9 + 8 * n[0])) / 2, ""] : /бір төбесінен/.test(q) ? [n[0] - 3, ""] : [n[0] * (n[0] - 3) / 2, ""],
  // ҮШБҰРЫШ
  pyth: (n, d, q) => /Гипотенуза|диагонал/.test(q) ? [Math.hypot(n[0], n[1]), ""] : /табаны/.test(d) ? [Math.sqrt(n[0] ** 2 - (n[1] / 2) ** 2), ""] : [Math.sqrt(n[0] ** 2 - n[1] ** 2), ""],
  simt: (n, d, q) => /периметр/.test(q) ? [n[0] * n[1], ""] : /қабырға/.test(q) ? [n[2] * Math.sqrt(n[1] / n[0]), ""] : n.length === 2 ? [n[0] ** 2 * n[1], ""] : [n[2] * (n[1] / n[0]) ** 2, ""],
  euc: (n, d, q) => /кесінді/.test(q) ? [n[0] ** 2 / n[1], ""] : /катет/.test(d) ? [n[0] * n[1] / Math.hypot(n[0], n[1]), ""] : [Math.sqrt(n[0] * n[1]), ""],
  cosl: (n, d, q) => /бұрышын/.test(q) ? [Math.round(Math.acos((n[0] ** 2 + n[1] ** 2 - n[2] ** 2) / (2 * n[0] * n[1])) / D2R), "°"] : [Math.sqrt(n[0] ** 2 + n[1] ** 2 - 2 * n[0] * n[1] * Math.cos(n[2] * D2R)), ""],
  trig: (n, d, q) => /°/.test(d) ? [n[0] / 2, ""] : /Гипотенуза/.test(q) ? [n[0] * n[2] / n[1], ""] : [n[0] * n[1] / n[2], ""],
  mid: (n, d, q) => /периметр/.test(q) ? [(n[0] + n[1] + n[2]) / 2, ""] : /қабырғаны/.test(q) ? [2 * n[0], ""] : [n[0] / 2, ""],
  med: (n, d) => /гипотенуза/.test(d) ? [n[0] / 2, ""] : [Math.sqrt(2 * n[0] ** 2 + 2 * n[1] ** 2 - n[2] ** 2) / 2, ""],
  heron: (n, d, q) => { const [a, b, c] = n, p = (a + b + c) / 2, S0 = Math.sqrt(p * (p - a) * (p - b) * (p - c)); return /биіктік/.test(q) ? [2 * S0 / c, ""] : [S0, ""]; },
  sinl: (n, d, q) => { const s = x => Math.sin(x * D2R); return K3(/радиус/.test(q) ? n[0] / (2 * s(n[1])) : n.length === 3 ? n[0] * s(n[2]) / s(n[1]) : 2 * n[0] * s(n[1])); },
  trmid: (n, d, q) => /ауданын/.test(q) ? [n[0] * n[1], ""] : /табанын/.test(q) ? [2 * n[0] - n[1], ""] : [(n[0] + n[1]) / 2, ""],
  pdiag: (n, d) => /ромб/.test(d) ? [Math.sqrt((n[0] ** 2 + n[1] ** 2) / 4), ""] : [Math.sqrt(2 * (n[0] ** 2 + n[1] ** 2) - n[2] ** 2), ""],
  // ШЕҢБЕР
  insc: (n, d, q) => /Центрлік|доғасы неше/.test(q) ? [2 * n[0], "°"] : [n[0] / 2, "°"],
  tang: (n, d, q) => /периметр/.test(q) ? [2 * n[0], ""] : /BAC/.test(q) ? [180 - n[0], "°"] : /OA/.test(q) ? [Math.hypot(n[0], n[1]), ""] : [Math.sqrt(n[0] ** 2 - n[1] ** 2), ""],
  circum: (n, d, q) => /радиус/.test(q) ? [n[0] / 2, ""] : /ауданы/.test(d) ? [2 * Math.sqrt(n[0]), "π"] : /d =/.test(d) ? [n[0], "π"] : [2 * n[0], "π"],
  sarc: (n, d, q) => /радиус/.test(q) ? [Math.hypot(n[0], n[1]) / 2, ""] : /диаметр/.test(d) ? [90 - n[0], "°"] : [n[0], "°"],
  cyc: (n, d) => /:/.test(d) ? [180 - n[1] * 180 / (n[0] + n[2]), "°"] : n.length === 2 ? [180 - n[1], "°"] : [180 - n[0], "°"],
  rin: (n, d, q) => /периметр/.test(q) ? [2 * n[0] + 2 * n[1], ""] : /c =/.test(d) ? [(n[0] + Math.sqrt(n[1] ** 2 - n[0] ** 2) - n[1]) / 2, ""] : [(n[0] + n[1] - Math.hypot(n[0], n[1])) / 2, ""],
  arc: (n, d, q) => /радиус/.test(q) ? [180 * n[1] / n[0], ""] : /градустық/.test(q) ? [180 * n[1] / n[0], "°"] : [n[0] * n[1] / 180, "π"],
  chord: (n, d, q) => /CD/.test(q) ? [2 * Math.sqrt(n[0] * n[1]), ""] : [n[0] * n[1] / n[2], ""],
  tanq: (n, d, q) => /трапеция/.test(d) ? [(n[0] + n[1]) / 2, ""] : /периметр/.test(q) ? [2 * (n[0] + n[1]), ""] : [n[0] + n[2] - n[1], ""],
  tans: (n, d, q) => /AB жанама/.test(q) ? [Math.sqrt(n[0] * n[1]), ""] : /CD/.test(q) ? [n[0] ** 2 / n[1] - n[1], ""] : [n[0] ** 2 / n[1], ""],
  // ВЕКТОРЛАР (s — таңбасымен: A(2; −3) → 2, −3)
  vcoord: (n, d, q, s) => { const i = /екінші|\sординат/.test(q) ? 1 : 0; return [/қосынды|нүктесінің/.test(q) ? s[i] + s[2 + i] : s[2 + i] - s[i], ""]; },
  vlen: (n, d) => /\|/.test(d) ? [Math.sqrt(n[1] ** 2 - n[0] ** 2), ""] : [Math.sqrt(n.reduce((t, x) => t + x * x, 0)), ""],
  midp: (n, d, q, s) => { const k = s.length / 2, i = /аппликата/.test(q) ? 2 : /ордината/.test(q) ? 1 : 0; return [/B нүктесінің/.test(q) ? 2 * s[k + i] - s[i] : (s[i] + s[k + i]) / 2, ""]; },
  dot: (n, d, q, s) => /φ/.test(d) ? [n[0] * n[1] * Math.cos(n[2] * D2R), ""] : [s.slice(0, s.length / 2).reduce((t, x, i) => t + x * s[s.length / 2 + i], 0), ""],
  dist: (n, d, q, s) => /AB =/.test(d) ? [s[0] + Math.sqrt(s[3] ** 2 - (s[2] - s[1]) ** 2), ""] : [Math.sqrt(s.slice(0, s.length / 2).reduce((t, x, i) => t + (s[s.length / 2 + i] - x) ** 2, 0)), ""],
  vcos: (n, d, q, s) => { const k = s.length / 2, a = s.slice(0, k), b = s.slice(k); return [Math.round(Math.acos(a.reduce((t, x, i) => t + x * b[i], 0) / Math.hypot(...a) / Math.hypot(...b)) / D2R), "°"]; },
  perp: (n, d, q, s) => { const m = (s.length + 1) / 2, a = s.slice(0, m), b = s.slice(m); return [-a.slice(1).reduce((t, x, i) => t + x * b[i], 0) / a[0], ""]; },
  circeq: (n, d, q, s) => /C\(/.test(d) ? [Math.hypot(s[2] - s[0], s[3] - s[1]), ""]
    : /x \+ y/.test(d) ? (m => [Math.sqrt(n[0] ** 2 / 4 + n[1] ** 2 / 4 - (m ? (m[1] === "−" ? -1 : 1) * +m[2] : 0)), ""])(/([+−]) (\d+) = 0/.exec(d))
    : /абсцисса/.test(q) ? [n[0], ""] : /ордината/.test(q) ? [n[1], ""] : [Math.sqrt(n[2]), ""],
  kperp: (n, d, q) => /арқылы/.test(q) ? [n[1] - n[2] * n[0], ""] : [n[0], ""],
  // КЕҢІСТІК
  pln: (n, d, q) => {
    const P = pieces(d);
    if (/перпендикуляр жазықтық/.test(q)) { const M = pnt(P[0]), N = pnt(P[1]); return [-dot(M, N), ""]; }
    const E = peq(P[P.length - 1]);
    if (/ұзындығын/.test(q)) return [Math.hypot(...E.c), ""];
    const M = pnt(P[0]), i = M.findIndex(x => typeof x === "string"), S0 = E.c.reduce((t, x, j) => j === i ? t : t + x * M[j], E.D);
    return [-S0 / E.c[i], ""];
  },
  lin: (n, d, q) => {
    const P = pieces(d), I = /абсцисса/.test(q) ? 0 : /(^|\s)ординатасын/.test(q) ? 1 : 2;   /* «координатасы» сөзінде де «ордината» бар */
    if (/t/.test(d)) { const L = param3(P), z = /yOz/.test(q) ? 0 : /xOz/.test(q) ? 1 : 2, t = -L.p[z] / L.e[z]; return [L.p[I] + t * L.e[I], ""]; }
    const L = canon3(P[0]);
    if (/ұзындығын/.test(q)) return [Math.hypot(...L.e), ""];
    const m = /^([xyz]) = (−?\d+)$/.exec(P[1]), g = "xyz".indexOf(m[1]), t = (+NUM(m[2]) - L.p[g]) / L.e[g];
    return [L.p[I] + t * L.e[I], ""];
  },
  pdist: (n, d) => { const P = pieces(d), E = peq(P[P.length - 1]), M = P.length > 1 ? pnt(P[0]) : [0, 0, 0], c = E.c.slice(0, M.length); return [Math.abs(dot(c, M) + E.D) / Math.hypot(...c), ""]; },
  icpt: (n, d, q) => { const E = peq(d), X = E.c.map(x => -E.D / x); return [/көлем/.test(q) ? Math.abs(X[0] * X[1] * X[2]) / 6 : X[/O<i>x/.test(q) ? 0 : /O<i>y/.test(q) ? 1 : 2], ""]; },
  pang: (n, d) => { const [a, b] = pieces(d).map(peq); return [deg(Math.abs(dot(a.c, b.c)) / Math.hypot(...a.c) / Math.hypot(...b.c)), "°"]; },
  lang: (n, d) => { const [a, b] = pieces(d).map(canon3); return [deg(Math.abs(dot(a.e, b.e)) / Math.hypot(...a.e) / Math.hypot(...b.e)), "°"]; },
  ppd: (n, d) => { const [a, b] = pieces(d).map(peq), i = a.c.findIndex(x => x), r = b.c[i] / a.c[i]; return [Math.abs(a.D - b.D / r) / Math.hypot(...a.c), ""]; },
  ppar: (n, d, q) => {
    const [a, b] = pieces(d).map(peq), A = a.c.concat(a.D), B = b.c.concat(b.D), j = b.k;
    if (/перпендикуляр/.test(q)) return [-a.c.reduce((t, x, i) => i === j ? t : t + x * b.c[i], 0) / a.c[j], ""];
    const i = A.findIndex((x, t) => t !== j && x && Number.isFinite(B[t])); return [B[i] / A[i] * A[j], ""];
  },
  /* S_пр = S·cos φ; S — сан, тең қабырғалы үшбұрыш не шаршы; φ — соңғы сан */
  proj: (n, d, q) => {
    const c = Math.cos(RAD(n[n.length - 1])), S0 = /үшбұрыш/.test(d) ? n[0] ** 2 * Math.sqrt(3) / 4 : /шаршы/.test(d) ? n[0] ** 2 : n[0];
    return KU(/Фигураның ауданын/.test(q) ? S0 / c : S0 * c);
  },
  lpang: (n, d) => { const P = pieces(d), L = canon3(P[0]), E = peq(P[1]); return [Math.round(Math.asin(Math.abs(dot(L.e, E.c)) / Math.hypot(...L.e) / Math.hypot(...E.c)) / D2R), "°"]; },
  // АУДАН
  rect: (n) => [n[0] * n[1], ""],
  square: (n, d) => /диагонал/.test(d) ? [n[0] * n[0] / 2, ""] : [n[0] * n[0], ""],
  rhombus: (n) => [n[0] * n[1] / 2, ""],
  par: (n) => [n[0] * n[1], ""],
  circle: (n) => [n[0] * n[0], "π"],
  tri: (n) => [n[0] * n[1] / 2, ""],
  sector: (n) => [n[0] * n[0] * n[1] / 360, "π"],
  trap: (n) => [(n[0] + n[1]) / 2 * n[2], ""],
  equi: (n) => [n[0] * n[0] / 4, "√3"],
  sine: (n) => [n[0] * n[1] * SIN[n[2]][0], SIN[n[2]][1]],
  inr: (n) => [n[0] / 2 * n[1], ""],
  pars: (n, d) => { const rh = /ромб/.test(d), a = n[0], b = rh ? n[0] : n[1], al = rh ? n[1] : n[2]; return KU(a * b * Math.sin(RAD(al))); },
  quadd: (n) => KU(n[0] * n[1] * Math.sin(RAD(n[2])) / 2),
  /* abc/(4X): X = S болса — R, X = R болса — S; тең қабырғалы a = k√3 ⇒ R = a/√3 = k */
  sabc: (n, d) => /тең қабырғалы/.test(d) ? [n[0] * Math.sqrt(n[1]) / Math.sqrt(3), ""] : [n[0] * n[1] * n[2] / (4 * n[3]), ""],
  segm: (n, d, q) => {
    if (/радиусын/.test(q)) { const A = +(/(\d*)π/.exec(d)[1] || 1); return [Math.sqrt(360 * A / n[0]), ""]; }
    const [R, al] = n, Sv = R * R * (Math.PI * al / 360 - Math.sin(RAD(al)) / 2);
    const u = {60: "(2π − 3√3)", 90: "(π − 2)", 120: "(4π − 3√3)"}[al];
    return [Sv / UVAL(u), u];
  },
  brahm: (n) => { const p = (n[0] + n[1] + n[2] + n[3]) / 2; return [Math.sqrt((p - n[0]) * (p - n[1]) * (p - n[2]) * (p - n[3])), ""]; },
  /* S = p·r: ромб (p = 2a), трапеция (p = a + b), төртбұрыш (a + c = b + d ⇒ p = a + c), периметр; не r = S / p */
  polyr: (n, d, q) => /радиусын/.test(q) ? [2 * n[0] / n[1], ""] : /ромб/.test(d) ? [2 * n[0] * n[1], ""] : /трапеция/.test(d) ? [(n[0] + n[1]) * n[2], ""]
    : /үш қабырғасы/.test(d) ? [(n[0] + n[2]) * n[3], ""] : [n[0] / 2 * n[1], ""],
  hexa: (n, d, q) => {
    if (/қабырғасын/.test(q)) return [Math.sqrt(2 * n[0] / 3), ""];
    const a = /диагонал/.test(d) ? n[0] / 2 : n[0];
    return [3 * a * a / 2, "√3"];
  },
  // БЕТ АУДАНЫ (n-бұрыш: үшбұрышты / төртбұрышты / алтыбұрышты)
  lprism: (n, d, q) => {
    const tot = /Толық/.test(q);
    if (/дұрыс/.test(d)) return [NG(d) * n[0] * n[1] + (tot ? 2 * n[0] ** 2 : 0), ""];
    if (/катет/.test(d)) return [(n[0] + n[1] + Math.hypot(n[0], n[1])) * n[2] + (tot ? n[0] * n[1] : 0), ""];
    return [n[0] * n[1], ""];
  },
  lpyr: (n, d, q) => { const a = n[0], l = /биіктігі/.test(d) ? Math.hypot(n[1], a / 2) : n[1]; return [NG(d) * a * l / 2 + (/Толық/.test(q) ? a * a : 0), ""]; },
  boxs: (n, d, q) => /қырын/.test(q) ? [Math.sqrt(n[0] / 6), ""] : /куб/.test(d) ? [6 * n[0] ** 2, ""] : [2 * (n[0] * n[1] + n[1] * n[2] + n[0] * n[2]), ""],
  cyls: (n, d, q) => { const [R, h] = /осьтік/.test(d) ? [n[0] / 2, n[0]] : [/диаметр/.test(d) ? n[0] / 2 : n[0], n[1]]; return [/Толық/.test(q) ? 2 * R * (R + h) : 2 * R * h, "π"]; },
  cones: (n, d, q) => { const [R, l] = /осьтік/.test(d) ? [n[0] / 2, n[0]] : /биіктігі/.test(d) ? [n[0], Math.hypot(n[0], n[1])] : [n[0], n[1]]; return [/Толық/.test(q) ? R * (R + l) : R * l, "π"]; },
  tets: (n, d, q) => /қырын/.test(q) ? [Math.sqrt(n[0]), ""] : /бір жағы/.test(d) ? [4 * n[0], "√3"] : [n[0] ** 2, "√3"],
  frps: (n, d) => { const [a, b] = n, l = /биіктігі/.test(d) ? Math.hypot(n[2], (a - b) / 2) : n[2]; return [NG(d) * (a + b) * l / 2, ""]; },
  bdiag: (n, d) => /кубтың қыры/.test(d) ? [n[0], "√3"] : /кубтың диагоналі/.test(d) ? [n[0], ""] : /^d/.test(d.trim()) ? [Math.sqrt(n[0] ** 2 - n[1] ** 2 - n[2] ** 2), ""] : [Math.hypot(n[0], n[1], n[2]), ""],
  sphs: (n, d, q) => /радиусын/.test(q) ? [Math.sqrt(n[0] / 4), ""] : /сегмент/.test(d) ? [2 * n[0] * n[1], "π"] : /үлкен дөңгелегі/.test(d) ? [4 * n[0], "π"] : [4 * (/диаметр/.test(d) ? n[0] / 2 : n[0]) ** 2, "π"],
  frs: (n, d, q) => { const [R, r] = n, l = /биіктігі/.test(d) ? Math.hypot(n[2], R - r) : n[2]; return [/Толық/.test(q) ? R * R + r * r + (R + r) * l : (R + r) * l, "π"]; },
  // КӨЛЕМ
  box: (n) => [n[0] * n[1] * n[2], ""],
  cube: (n, d, q) => /есе/.test(q) ? [nums(q)[0] ** 3, ""] : [n[0] ** 3, ""],
  prism: (n, d) => /катет/.test(d) ? [n[0] * n[1] / 2 * n[2], ""] : [n[0] * n[1], ""],
  cyl: (n, d) => { const R = /диаметр/.test(d) ? n[0] / 2 : n[0]; return [R * R * n[1], "π"]; },
  pyr: (n, d) => /шаршы/.test(d) ? [n[0] * n[0] * n[1] / 3, ""] : [n[0] * n[1] / 3, ""],
  cone: (n) => [n[0] * n[0] * n[1] / 3, "π"],
  sphere: (n, d) => { const R = /диаметр/.test(d) ? n[0] / 2 : n[0]; return [4 * R ** 3 / 3, "π"]; },
  /* a — «6», «3√2» немесе «√6»; биіктігі берілсе a = h·√6 / 2 */
  tetv: (n, d, q) => {
    const rt = d.match(/(\d*)√(\d+)/), a = rt ? (+rt[1] || 1) * Math.sqrt(+rt[2]) : /биіктігі/.test(d) ? n[0] * Math.sqrt(6) / 2 : n[0];
    return KU(/биіктігін/.test(q) ? a * Math.sqrt(6) / 3 : a ** 3 * Math.SQRT2 / 12);
  },
  frpyr: (n, d) => { const [S, s] = /шаршы/.test(d) ? [n[0] ** 2, n[1] ** 2] : [n[0], n[1]]; return [n[2] * (S + Math.sqrt(S * s) + s) / 3, ""]; },
  frust: (n, d) => { const [R, r] = /диаметр/.test(d) ? [n[0] / 2, n[1] / 2] : [n[0], n[1]]; return [n[2] * (R * R + R * r + r * r) / 3, "π"]; },
  segv: (n, d, q) => { const [R, h] = n; return [/сектор/.test(q) ? 2 * R * R * h / 3 : h * h * (R - h / 3), "π"]; },
  ssec: (n, d, q) => {
    const g = k => { const m = d.match(new RegExp(k + " = (\\d+)")); return m ? +m[1] : NaN; }, R = g("R"), dd = g("d"), r = g("r");
    if(/ауданын/.test(q)) return [R * R - dd * dd, "π"];
    if(/Қиманың радиусын/.test(q)) return [Math.sqrt(R * R - dd * dd), ""];
    if(/Шардың радиусын/.test(q)) return [Math.hypot(r, dd), ""];
    return [Math.sqrt(R * R - r * r), ""];
  }
};

const FIELDS = ["id", "name", "icon", "eyebrow", "sym", "F", "lead", "ask", "qPick", "qFind", "root", "rootBtn", "ABL", "LVL"];
const seen = new Set();
let runs = 0;
if (!TOPICS.length) fail("TOPICS", "бос");
for (const t of TOPICS) {
  for (const k of FIELDS) if (t[k] == null) fail(`тақырып ${t.id}`, `«${k}» өрісі жоқ`);
  const ids = new Set(t.F.map(f => f.id));
  if (!ids.has(t.root)) fail(`тақырып ${t.id}`, `түбір «${t.root}» тізімде жоқ`);
  for (let l = 0; l < t.LVL.length; l++) if (!t.F.some(f => f.lvl === l)) fail(`тақырып ${t.id}`, `${l}-деңгей бос`);
  for (const f of t.F) {
    const w = `${t.id}/${f.id}`;
    if (seen.has(f.id)) fail(w, "id басқа формулада бар (id бүкіл сайтта бірегей болуы керек)");
    seen.add(f.id);
    if (!(f.lvl >= 0 && f.lvl < t.LVL.length)) fail(w, `lvl=${f.lvl} LVL-ден тыс`);
    if (f.lvl > 0 && !ids.has(f.parent)) fail(w, `parent «${f.parent}» осы тақырыпта жоқ`);
    if (f.parent && !t.ABL[f.parent]) fail(w, `ABL-де «${f.parent}» жоқ`);
    if (!FIG[f.kind]) { fail(w, `FIG.${f.kind} суреті жоқ`); continue; }
    { const svg = figSVG(f.kind, f.cardLb || {}); if (!svg.startsWith("<svg") || /NaN|undefined/.test(svg)) fail(w, "сурет сызылмады (немесе NaN)"); }
    if (!Array.isArray(f.steps) || f.steps.length < 2 || f.steps.some(s => !s.t)) fail(w, "steps кемі 2 қадам, әрқайсысында t");
    else for (const s of f.steps) if (s.th && !WHY[s.th]) fail(w, `th «${s.th}» WHY-да жоқ`);
    if (f.play) {
      const pl = f.play;
      try {
        const p = JSON.parse(JSON.stringify(pl.p || {}));
        if (typeof pl.draw(p) !== "string" || typeof pl.out(p) !== "string") fail(w, "play.draw/out жол қайтармады");
        for (const s of pl.sl || []) { if (!(s.k in p) || !(s.min < s.max)) fail(w, `play.sl «${s.k}» дұрыс емес`); for (let x = s.min; x <= s.max; x += s.step || 1) { const q = Object.assign({}, p, {[s.k]: x}); pl.draw(q); pl.out(q); } }
        for (const d of pl.drag || []) {
          const at = d.at(p); if (!(Array.isArray(at) && at.length === 2 && at.every(Number.isFinite))) fail(w, "play.drag.at нүкте емес");
          for (const [x, y] of [[0, 0], [300, 200], [150, 100], [10, 190], [290, 10]]) { const q = JSON.parse(JSON.stringify(p)); d.set(q, x, y); const s = pl.draw(q) + pl.out(q); if (/NaN|undefined/.test(s)) { fail(w, `play: NaN (${x}, ${y})`); break; } }
        }
        if (/NaN|undefined/.test(pl.draw(p) + pl.out(p))) fail(w, "play: NaN/undefined");
      } catch (e) { fail(w, "play қатесі: " + e.message); }
    }
    if (!f.ex || !f.ex.q || !f.ex.a) fail(w, "ex.q / ex.a жоқ");
    if (!f.f || !f.why) fail(w, "f / why жоқ");
    if (!Array.isArray(f.wrongs) || new Set(f.wrongs).size < 3) fail(w, "wrongs — кемі 3 түрлі қате формула");
    if (typeof f.gen !== "function") { fail(w, "gen() жоқ"); continue; }
    const check = CHECKS[f.id];
    if (!check) fail(w, "tests/check.mjs → CHECKS ішінде тексеріс жоқ");
    for (let r = 0; r < 2000; r++) {
      runs++;
      const g = f.gen();
      const k = g.ans && g.ans.k;
      if (!(Number.isInteger(k) && k > 0)) { fail(w, `жауап оң бүтін сан емес: ${JSON.stringify(g.ans)} · ${text(g.data)}`); break; }
      if (!UNITS.includes(g.ans.u)) { fail(w, `белгісіз бірлік: ${g.ans.u}`); break; }
      if (!Array.isArray(g.wrong) || g.wrong.some(x => !Number.isFinite(x.k))) { fail(w, "wrong ішінде сан емес мән"); break; }
      const svg = figSVG(f.kind, g.labels || {});
      if (!svg.startsWith("<svg") || /NaN|undefined/.test(svg)) { fail(w, `сұрақтың суреті сызылмады · ${text(g.data)}`); break; }
      if (/NaN|undefined/.test(g.data + (g.q || "") + g.work)) { fail(w, `мәтінде NaN/undefined · ${text(g.data)}`); break; }
      if (check) {
        const [ek, eu] = check(nums(g.data || ""), text(g.data || ""), g.q || "", snums(g.data || ""));
        if (Math.abs(ek - k) > 1e-9 || eu !== g.ans.u) { fail(w, `жауап қате: ${k}${g.ans.u}, керегі ${ek}${eu} · ${text(g.data)} ${g.q || ""}`); break; }
      }
    }
  }
}

const n = TOPICS.reduce((a, t) => a + t.F.length, 0);
if (errors.length) {
  console.error(`✗ ${errors.length} қате:\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log(`✓ ${TOPICS.length} тақырып, ${n} формула, ${runs} есеп — бәрі дұрыс`);
