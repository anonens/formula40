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
const scripts = [...html.matchAll(/<script src="\/(js\/[^"]+)"><\/script>/g)].map(m => m[1]).filter(f => f !== "js/app.js");
const ctx = vm.createContext({console});
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, {filename: f});
const {TOPICS, FIG, figSVG} = vm.runInContext("({TOPICS, FIG, figSVG})", ctx);

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const text = h => String(h).replace(/<sub>.*?<\/sub>/g, "").replace(/<[^>]+>/g, "");
const nums = h => (text(h).match(/\d+(?:\.\d+)?/g) || []).map(Number);

/* жауапты формуламен бөлек есептеу: [k, бірлік] */
const SIN = {30: [1 / 4, ""], 150: [1 / 4, ""], 90: [1 / 2, ""], 60: [1 / 4, "√3"]};
const CHECKS = {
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
  // КӨЛЕМ
  box: (n) => [n[0] * n[1] * n[2], ""],
  cube: (n, d, q) => /есе/.test(q) ? [nums(q)[0] ** 3, ""] : [n[0] ** 3, ""],
  prism: (n, d) => /катет/.test(d) ? [n[0] * n[1] / 2 * n[2], ""] : [n[0] * n[1], ""],
  cyl: (n, d) => { const R = /диаметр/.test(d) ? n[0] / 2 : n[0]; return [R * R * n[1], "π"]; },
  pyr: (n, d) => /шаршы/.test(d) ? [n[0] * n[0] * n[1] / 3, ""] : [n[0] * n[1] / 3, ""],
  cone: (n) => [n[0] * n[0] * n[1] / 3, "π"],
  sphere: (n, d) => { const R = /диаметр/.test(d) ? n[0] / 2 : n[0]; return [4 * R ** 3 / 3, "π"]; }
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
    if (!figSVG(f.kind, f.cardLb || {}).startsWith("<svg")) fail(w, "сурет сызылмады");
    if (!Array.isArray(f.steps) || f.steps.length < 2 || f.steps.some(s => !s.t)) fail(w, "steps кемі 2 қадам, әрқайсысында t");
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
      if (!["", "π", "√3"].includes(g.ans.u)) { fail(w, `белгісіз бірлік: ${g.ans.u}`); break; }
      if (!Array.isArray(g.wrong) || g.wrong.some(x => !Number.isFinite(x.k))) { fail(w, "wrong ішінде сан емес мән"); break; }
      if (!figSVG(f.kind, g.labels || {}).startsWith("<svg")) { fail(w, "сұрақтың суреті сызылмады"); break; }
      if (check) {
        const [ek, eu] = check(nums(g.data || ""), text(g.data || ""), g.q || "");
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
