"use strict";
/* =====================================================================
   FORMULA40 · core.js — ортақ көмекшілер және сурет қозғалтқышы.
   Жүктелу реті (index.html): core.js → topics/*.js → app.js
   Тақырыптар осы файлдағы TOPICS тізіміне өздері қосылады.
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a){ a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- формула жазуының көмекшілері ---------- */
const v = s => `<i>${s}</i>`;
const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const HALF = fr("1", "2");
const sq = x => `<span class="sq">√<span>${x}</span></span>`;
const sb = (x, s) => `<i>${x}</i><sub>${s}</sub>`;
const sup = (x, s) => `${x}<sup>${s}</sup>`;
const S = v("S");
const PI = "π";
const DOT = "·";
const m = (html, cls = "") => `<span class="m ${cls}">${html}</span>`;
const eq = (...parts) => parts.join(" = ");

/* ---------- SVG көмекшілері ---------- */
const P = pts => pts.map(p => p.map(n => +n.toFixed(2)).join(",")).join(" ");
const attrs = o => Object.entries(o || {}).filter(([, x]) => x != null && x !== false).map(([k, x]) => ` ${k}="${esc(x)}"`).join("");
const poly = (pts, cls, o) => `<polygon points="${P(pts)}" class="${cls}"${attrs(o)}/>`;
const seg = (a, b, cls, o) => `<line x1="${+a[0].toFixed(2)}" y1="${+a[1].toFixed(2)}" x2="${+b[0].toFixed(2)}" y2="${+b[1].toFixed(2)}" class="${cls}"${attrs(o)}/>`;
const path = (d, cls, o) => `<path d="${d}" class="${cls}"${attrs(o)}/>`;
/* тік бұрыштың белгісі: p нүктесінде, d1 мен d2 бірлік бағыттары бойынша */
function ra(p, d1, d2, o, s = 10){
  const a = [p[0] + d1[0]*s, p[1] + d1[1]*s], b = [a[0] + d2[0]*s, a[1] + d2[1]*s], c = [p[0] + d2[0]*s, p[1] + d2[1]*s];
  return path(`M${P([a])} L${P([b])} L${P([c])}`, "mk", o);
}
/* белгі: «d_1» → d және кіші 1; сан болса — тік әріп */
function lab(x, y, s, o = {}){
  if(s == null || s === "") return "";
  s = String(s);
  const num = /^[\d.,°\s]+$/.test(s);
  let inner = esc(s);
  const mm = /^([^_]+)_(.+)$/.exec(s);
  if(mm) inner = `${esc(mm[1])}<tspan baseline-shift="sub" font-size="72%">${esc(mm[2])}</tspan>`;
  const cls = "lb" + (num ? " n" : "") + (o.sm ? " sm" : "");
  return `<text x="${x}" y="${y}" class="${cls}" text-anchor="${o.a || "middle"}"${attrs({"data-v": o.v})}>${inner}</text>`;
}
const L = (o, k, d) => (o && Object.prototype.hasOwnProperty.call(o, k)) ? o[k] : d;

/* =====================================================================
   ФИГУРАЛАР. Әр элементтің:
     data-v="2"     — 2-қадамнан бастап көрінеді; "1-2" — тек 1–2 қадамда
     data-tf="1:…|3:…" — қадамға қарай орны (CSS transform)
     data-cl="1:sh|2:sh2" — қадамға қарай түсі
   ===================================================================== */
const FIG = {}; /* әр тақырып өз суреттерін Object.assign(FIG, {...}) арқылы қосады */

function figSVG(kind, labels, cls = ""){
  const inner = FIG[kind](labels || {});
  return `<svg class="fig ${cls}" viewBox="0 0 300 200" aria-hidden="true" focusable="false">${inner}</svg>`;
}
function parseMap(sv){
  return String(sv).split("|").map(x => { const i = x.indexOf(":"); return [+x.slice(0, i), x.slice(i + 1)]; }).sort((p, q) => p[0] - q[0]);
}
function atStep(map, n){ let val = null; for(const [k, x] of map) if(k <= n) val = x; return val; }
function applyStep(svg, n){
  for(const el of svg.querySelectorAll("[data-v]")){
    const [a, b] = el.getAttribute("data-v").split("-").map(Number);
    const on = n >= a && (isNaN(b) || n <= b);
    el.style.opacity = on ? "1" : "0";
  }
  for(const el of svg.querySelectorAll("[data-tf]")){
    const o = el.getAttribute("data-origin");
    if(o) el.style.transformOrigin = o;
    const t = atStep(parseMap(el.getAttribute("data-tf")), n);
    if(t) el.style.transform = t;
  }
  for(const el of svg.querySelectorAll("[data-cl]")){
    const map = parseMap(el.getAttribute("data-cl"));
    const c = atStep(map, n);
    for(const [, x] of map) el.classList.remove(x);
    if(c) el.classList.add(c);
  }
}
/* суретті «қатып тұрған» күйде салу (анимациясыз) */
function stillFig(kind, labels, step, cls = ""){
  const box = document.createElement("div");
  box.innerHTML = figSVG(kind, labels, "still " + cls);
  const svg = box.firstElementChild;
  applyStep(svg, step);
  return svg;
}

/* =====================================================================
   ФОРМУЛАЛАР — мазмұны
   ===================================================================== */
const ans = (k, u = "") => ({k, u});
function fmtAns(x){
  if(!x.u) return String(x.k);
  if(x.u === "π") return (x.k === 1 ? "" : x.k) + "π";
  if(x.u === "√3") return (x.k === 1 ? "" : x.k) + sq("3");
  return x.k + x.u;
}
const keyAns = x => x.k + "|" + x.u;

/* ---------- тақырыптар тізімі ----------
   Әр тақырып файлы TOPICS.push({...}) жасайды. Өрістері: README.md, «Жаңа тақырып қосу». */
const TOPICS = [];
/* Геометрия шеберханасы — фигураларды өзің салатын сайт */
const WORKSHOP_URL = "https://geometry-wheat.vercel.app/";
/* «сызу» белгішесі: сызғыш пен қарындаш */
const ICON_DRAW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 12 5l8 15z"/><path d="M8.2 12.2h7.6"/><circle cx="12" cy="5" r="1.4" fill="currentColor"/></svg>`;
