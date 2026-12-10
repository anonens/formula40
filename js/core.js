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
const fn = s => `<span class="fn">${s}</span>`;              /* sin, cos, tg */
const vv = s => `<span class="vv"><i>${s}</i></span>`;       /* вектор: үстінде жебе */
const nm = x => x < 0 ? "−" + (-x) : String(x);              /* теріс сан: дұрыс минус белгісі */
const sgn = x => x < 0 ? " − " + (-x) : " + " + x;           /* «x + 3», «x − 3» */
const abs = s => `|${s}|`;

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
function lab(x, y, s, o){
  o = o || {};
  if(s == null || s === "") return "";
  s = String(s);
  /* «5√3», «8π» — бұлар да сан: тік жазылады */
  const num = /^[\d.,°√π\s]+$/.test(s);
  let inner = esc(s);
  const mm = /^([^_]+)_(.+)$/.exec(s);
  /* кіші индекс: сан болса тік; «sub» тым төмен түседі, сондықтан −4 */
  if(mm) inner = `${esc(mm[1])}<tspan${/^\d+$/.test(mm[2]) ? ' class="up"' : ""} baseline-shift="-4" font-size="72%">${esc(mm[2])}</tspan>`;
  const cls = "lb" + (num ? " n" : "") + (o.sm ? " sm" : "");
  return `<text x="${x}" y="${y}" class="${cls}" text-anchor="${o.a || "middle"}"${attrs({"data-v": o.v})}>${inner}</text>`;
}
const L = (o, k, d) => (o && Object.prototype.hasOwnProperty.call(o, k)) ? o[k] : d;

/* ---------- геометрия көмекшілері (экран координаталары: y төмен қарай өседі) ---------- */
const D2R = Math.PI / 180;
const mid2 = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
const lerp2 = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
const len2 = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
const dirOf = (A, B) => Math.atan2(B[1] - A[1], B[0] - A[0]) / D2R;
const polar = (C, r, deg) => [C[0] + r * Math.cos(deg * D2R), C[1] + r * Math.sin(deg * D2R)];
const unit2 = (A, B) => { const l = len2(A, B) || 1; return [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
/* дұрыс n-бұрыштың төбелері: C центр, R радиус, rot — бірінші төбенің бұрышы */
const ngon = (C, R, n, rot) => Array.from({length: n}, (_, k) => polar(C, R, rot + 360 * k / n));
/* P нүктесінен AB түзуіне түсірілген перпендикулярдың табаны */
function foot2(P, A, B){ const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx*dx + dy*dy); return [A[0] + t*dx, A[1] + t*dy]; }
/* AB және CD түзулерінің қиылысу нүктесі */
function cross2(A, B, C, D){
  const a1 = B[1] - A[1], b1 = A[0] - B[0], c1 = a1*A[0] + b1*A[1];
  const a2 = D[1] - C[1], b2 = C[0] - D[0], c2 = a2*C[0] + b2*C[1], det = a1*b2 - a2*b1;
  return [(c1*b2 - c2*b1) / det, (a1*c2 - a2*c1) / det];
}
/* V төбесіндегі бұрыш: VA сәулесінен VB сәулесіне дейін (180°-тан кіші жағымен) */
function angSpan(V, A, B){ const a0 = dirOf(V, A); const d = ((dirOf(V, B) - a0) % 360 + 360) % 360; return d > 180 ? [a0, d - 360] : [a0, d]; }
const angAt = (V, A, B) => Math.abs(angSpan(V, A, B)[1]);   /* бұрыштың шамасы, градус */
function angArc(V, A, B, r, cls = "mk", o){
  const [a0, d] = angSpan(V, A, B), p0 = polar(V, r, a0), p1 = polar(V, r, a0 + d);
  return path(`M${P([p0])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${P([p1])}`, cls, o);
}
/* боялған бұрыш (сектор) */
function angWedge(V, A, B, r, cls, o){
  const [a0, d] = angSpan(V, A, B), p0 = polar(V, r, a0), p1 = polar(V, r, a0 + d);
  return path(`M${P([V])} L${P([p0])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${P([p1])} Z`, cls, o);
}
/* бұрыштың белгісі — биссектрисаның бойында, төбеден r қашықтықта */
function angLab(V, A, B, r, s, o){ const [a0, d] = angSpan(V, A, B); return labAt(polar(V, r, a0 + d / 2), s, o); }
/* бұрыштың белгісінің орны (биссектрисаның бойында) */
function angPos(V, A, B, r){ const [a0, d] = angSpan(V, A, B); return polar(V, r, a0 + d / 2); }
/* бұрыштың белгісі: боялған сектор + доға + белгі, бәрі бір топта (бірге қозғалады).
   c: o — қызғылт сары, i — индиго, t — негізгі түс, k — тек доға */
function angMark(V, A, B, r, c, s, o, lr){
  /* lr — белгінің биссектриса бойындағы қашықтығы, не дайын нүкте [x, y] (angSpot) */
  return `<g class="an ${c}"${attrs(o)}>${angWedge(V, A, B, r, "af")}${angArc(V, A, B, r, "aa")}${s ? (Array.isArray(lr) ? labAt(lr, s) : angLab(V, A, B, lr || r + 13, s)) : ""}</g>`;
}
/* A-дағы бұрышы a°, B-дағы бұрышы b° үшбұрыш: AB табаны көлденең, box = [x0, y0, x1, y1] ішіне сыяды */
function fitTri(a, b, box = [34, 30, 266, 168]){
  const t = Math.sin(b * D2R) / Math.sin((a + b) * D2R);
  const pts = [[0, 0], [1, 0], [t * Math.cos(a * D2R), t * Math.sin(a * D2R)]];
  const x0 = Math.min(0, pts[2][0]), x1 = Math.max(1, pts[2][0]), y1 = pts[2][1];
  const W = box[2] - box[0], H = box[3] - box[1], s = Math.min(W / (x1 - x0), H / y1);
  const ox = box[0] + (W - (x1 - x0) * s) / 2 - x0 * s, oy = box[3] - (H - y1 * s) / 2;
  return pts.map(p => [ox + p[0] * s, oy - p[1] * s]);
}
/* қабырғаның белгісі: PQ-дың ортасында, G нүктесінен (мысалы, центроидтан) сыртқа қарай */
function edgeLab(P, Q, G, s, o, off = 13){
  const M = mid2(P, Q), u = unit2(P, Q); let n = [-u[1], u[0]];
  if((M[0] - G[0]) * n[0] + (M[1] - G[1]) * n[1] < 0) n = [-n[0], -n[1]];
  return labAt([M[0] + n[0] * off, M[1] + n[1] * off], s, o);
}
/* edgeLab сияқты, бірақ қашықтығы белгінің өлшеміне қарай: ұзын белгі көлбеу қабырғаны қиып өтпейді */
function edgeLabFit(P, Q, G, s, o = {}, gap = 4){
  const u = unit2(P, Q), w = (o.sm ? 6.4 : 7.6) * String(s).length + 2, h = o.sm ? 11 : 13;
  return edgeLab(P, Q, G, s, o, gap + Math.abs(u[1]) * w / 2 + Math.abs(u[0]) * h / 2);
}
const cent = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
/* нүктелерді (y жоғары қарай) кенептің box = [x0, y0, x1, y1] бөлігіне сыйғызу */
function fitPts(pts, box = [30, 28, 270, 172], maxS = Infinity){
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = box[2] - box[0], H = box[3] - box[1], s = Math.min(W / ((x1 - x0) || 1), H / ((y1 - y0) || 1), maxS);
  const ox = box[0] + (W - (x1 - x0) * s) / 2, oy = box[3] - (H - (y1 - y0) * s) / 2;
  return pts.map(p => [ox + (p[0] - x0) * s, oy - (p[1] - y0) * s]);
}
/* мәтін белгісі ішінде тік жазылатын бөлік: sin, cos (html — тек өзіміз жазған мәтін) */
const labH = (x, y, html, o = {}) => `<text x="${x}" y="${y}" class="lb${o.n ? " n" : ""}${o.sm === false ? "" : " sm"}" text-anchor="${o.a || "middle"}"${attrs({"data-v": o.v})}>${html}</text>`;
const UP = s => `<tspan class="up">${s}</tspan>`;
/* O нүктесінен (x, y)-ке қарай бағыттың жоғарғы жарты жазықтықтағы бұрышы (0…180°) */
function upAng(O, x, y, lo = 6, hi = 174){
  const a = Math.atan2(O[1] - y, x - O[0]) / D2R;
  return a < 0 ? (x < O[0] ? hi : lo) : clamp(a, lo, hi);
}
/* градус: 128,6° — бүтін болмаса бір таңбамен, үтірмен */
const fdeg = x => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(1).replace(".", ",")) + "°";
/* сан: 2,5 */
const fnum = x => Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(1).replace(".", ",");
/* мәннің соңы: дәл болса «= 0,5», болмаса «≈ 0,57» (n таңбаға дейін дөңгелектеп) */
const approx = (x, n = 2) => { const r = Math.round(x * 10 ** n) / 10 ** n; return (Math.abs(x - r) < 1e-9 ? "= " : "≈ ") + String(r).replace(".", ",").replace("-", "−"); };
/* белгіні нүктенің ортасына қою (lab() — мәтіннің түбі бойынша) */
const labAt = (p, s, o) => lab(+p[0].toFixed(1), +(p[1] + 5.5).toFixed(1), s, o);
const dotAt = (p, o, r = 2.6) => `<circle cx="${+p[0].toFixed(2)}" cy="${+p[1].toFixed(2)}" r="${r}" class="dot"${attrs(o)}/>`;
/* ---------- белгіні бос орынға қою ----------
   Нүктенің айналасындағы сегіз орынның ішінен ешнәрсені қиып өтпейтінін таңдайды.
   ctx = {segs: [[P, Q], …] — белгі қиюға тиіс емес кесінділер, boxes: [[x0, y0, x1, y1], …] — бос емес орындар}.
   pref — алдымен қарайтын орындар, мысалы "ne e n". Қойылған белгінің орны ctx.boxes-қа қосылады. */
const LBW = html => { const t = String(html).replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x"); return 6.2 * t.length + 2.6 * (t.match(/[MWmw]/g) || []).length + 4; };   /* M, W — кең әріптер */
function segHitsBox(P, Q, b){
  let t0 = 0, t1 = 1; const dx = Q[0] - P[0], dy = Q[1] - P[1];
  for(const [pp, qq] of [[-dx, P[0] - b[0]], [dx, b[2] - P[0]], [-dy, P[1] - b[1]], [dy, b[3] - P[1]]]){
    if(pp === 0){ if(qq < 0) return false; continue; }
    const r = qq / pp;
    if(pp < 0){ if(r > t1) return false; if(r > t0) t0 = r; } else { if(r < t0) return false; if(r < t1) t1 = r; }
  }
  return true;
}
const SPOTS = {e: ["start", 7, 5], w: ["end", -7, 5], n: ["middle", 0, -8], s: ["middle", 0, 18], ne: ["start", 5, -6], nw: ["end", -5, -6], se: ["start", 5, 16], sw: ["end", -5, 16]};
const dotBox = (p, r = 4) => [p[0] - r, p[1] - r, p[0] + r, p[1] + r];
/* labH белгісінің алатын орны (x, y — мәтіннің түбі, a — start | middle | end) */
const lbBox = (x, y, html, a = "middle") => { const w = LBW(html), x0 = a === "start" ? x : a === "end" ? x - w : x - w / 2; return [x0, y - 11, x0 + w, y + (/baseline-shift="sub"/.test(html) ? 8 : 3)]; };   /* астыңғы индекс төменірек түседі */
function placeLab(p, html, ctx, pref = "ne", o = {}){
  const w = LBW(html), order = pref.split(" ").concat(Object.keys(SPOTS)), dd = /baseline-shift="sub"/.test(html) ? 5 : 0;
  let best = null;
  order.forEach((k, i) => {
    if(!SPOTS[k]) return;
    const [a, dx, dy] = SPOTS[k], x = p[0] + dx, y = p[1] + dy - (k[0] === "n" ? dd : 0), x0 = a === "start" ? x : a === "end" ? x - w : x - w / 2, b = [x0, y - 11, x0 + w, y + 3 + dd];
    let pen = i * .01 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
    for(const [P, Q] of ctx.segs) if(segHitsBox(P, Q, b)) pen += 3;
    for(const c of ctx.boxes) if(b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) pen += 20;
    if(!best || pen < best.pen) best = {pen, a, x, y, b};
  });
  /* сегіз орынның бәрі бос емес — нүктенің айналасынан, сәл алысырақтан іздейміз */
  if(best.pen >= 3) for(let r = 12; r <= 30; r += 3) for(let k = 0; k < 24; k++){
    const t = k * 15 * D2R, x = p[0] + (r + w / 2 * Math.abs(Math.cos(t))) * Math.cos(t), y = p[1] - r * Math.sin(t) + 4, b = [x - w / 2, y - 11, x + w / 2, y + 3];
    let pen = 1 + r * .03 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
    for(const [P, Q] of ctx.segs) if(segHitsBox(P, Q, b)) pen += 3;
    for(const c of ctx.boxes) if(b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) pen += 20;
    if(pen < best.pen) best = {pen, a: "middle", x, y, b};
  }
  ctx.boxes.push(best.b); ctx.last = best;
  return labH(+best.x.toFixed(1), +best.y.toFixed(1), html, Object.assign({}, o, {a: best.a}));
}
/* бұрыштың белгісінің биссектриса бойындағы қашықтығы: segs кесінділерін қиып өтпейтін, r0-ге ең жақын r (rMin…rMax).
   Сырғытпамен өзгеретін суреттерге: бұрыш тым сүйір не тым доғал болғанда белгі қабырғаға тимейді.
   arc — бұрыштың доғасының радиусы: белгі доғаның сыртында тұрады */
function angLabR(V, A, B, s, segs, r0, rMin = r0, rMax = 160, arc = 0, boxes = []){
  const [a0, d] = angSpan(V, A, B), w = 8.6 * String(s).length + 9;
  let best = null;
  for(let r = rMin; r <= rMax; r++){
    const p = polar(V, r, a0 + d / 2), b = [p[0] - w / 2, p[1] - 9, p[0] + w / 2, p[1] + 9];
    if(b[0] < 2 || b[2] > 298 || b[1] < 2 || b[3] > 198 || segs.some(([P, Q]) => segHitsBox(P, Q, b))) continue;
    if(arc && Math.hypot(Math.max(b[0] - V[0], 0, V[0] - b[2]), Math.max(b[1] - V[1], 0, V[1] - b[3])) < arc) continue;
    if(boxes.some(c => b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3])) continue;
    if(best === null || Math.abs(r - r0) < Math.abs(best - r0)) best = r;
  }
  return best ?? r0;
}
/* бұрыштың белгісінің орны (нүкте): алдымен биссектрисаның бойы, сосын бұрыштың ішінде бүйірірек,
   ең соңында — бұрыштың сыртында, доғаның жанында (бұрыш тым сүйір болғанда). r — доғаның радиусы, lr — қалаған қашықтық */
function angSpot(V, A, B, s, cx, r, lr, rMax = 90){
  const [a0, d] = angSpan(V, A, B), w = 8.6 * String(s).length + 9, sg = d < 0 ? -1 : 1;
  let best = null;
  const at = (deg, rr, pen) => {
    const p = polar(V, rr, deg), b = [p[0] - w / 2, p[1] - 9, p[0] + w / 2, p[1] + 9];
    pen += Math.abs(rr - lr) * .03 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
    if(Math.hypot(Math.max(b[0] - V[0], 0, V[0] - b[2]), Math.max(b[1] - V[1], 0, V[1] - b[3])) < r + 1) pen += 50;
    for(const [P, Q] of cx.segs) if(segHitsBox(P, Q, b)) pen += 6;
    for(const c of cx.boxes) if(b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) pen += 6;
    if(!best || pen < best.pen) best = {pen, p};
  };
  for(const f of [.5, .4, .6, .3, .7, .2, .8]) for(let rr = r + 8; rr <= rMax; rr += 2) at(a0 + d * f, rr, Math.abs(f - .5) * 3);
  for(const th of [12, 18, 26, 36]) for(let rr = r + 6; rr <= r + 34; rr += 2){ at(a0 - sg * th, rr, 3 + th * .05); at(a0 + d + sg * th, rr, 3 + th * .05); }
  return best.p.map(t => +t.toFixed(1));
}
/* шеңберді белгі қиюға тиіс емес кесінділерге айналдыру */
const ringSegs = (C, R, n = 28) => Array.from({length: n}, (_, k) => [polar(C, R, 360 * k / n), polar(C, R, 360 * (k + 1) / n)]);
/* эллипс те солай (E — төменде) */
const ellSegs = (C, rx, ry, n = 28) => Array.from({length: n}, (_, k) => [E(C, rx, ry, 360 * k / n), E(C, rx, ry, 360 * (k + 1) / n)]);
/* қадамда «сызылып» шығатын кесінді мен доға (class="draw", pathLength=1) */
const segD = (A, B, cls, o) => path(`M${P([A])} L${P([B])}`, cls + " draw", Object.assign({pathLength: 1}, o));
const pathD = (d, cls, o) => path(d, cls + " draw", Object.assign({pathLength: 1}, o));
/* тең кесінділердің белгісі: AB-ның ортасында n сызықша */
function ticks(A, B, n = 1, o){
  const M = mid2(A, B), u = unit2(A, B), w = [-u[1], u[0]];
  let d = "";
  for(let i = 0; i < n; i++){
    const s = (i - (n - 1) / 2) * 4, c = [M[0] + u[0] * s, M[1] + u[1] * s];
    d += `M${P([[c[0] - w[0] * 5, c[1] - w[1] * 5]])} L${P([[c[0] + w[0] * 5, c[1] + w[1] * 5]])} `;
  }
  return path(d.trim(), "mk", o);
}
/* вектор: A-дан B-ға жебе. cls: vec | vec2 | vec3 | axis */
function arrow(A, B, cls = "vec", o, hs = 9){
  const d = dirOf(A, B), L0 = len2(A, B), E = polar(A, Math.max(0, L0 - hs * .7), d);
  return `<g class="${cls}"${attrs(o)}>${seg(A, E, "")}<polygon points="${P([B, polar(B, hs, d + 156), polar(B, hs, d - 156)])}"/></g>`;
}
/* вектордың белгісі: әріп және үстінде кішкене жебе */
function vlab(x, y, s, o = {}){
  const w = 6 + 6 * String(s).length;
  return lab(x, y, s, o) + path(`M${(x - w / 2).toFixed(1)} ${y - 17} h${w} m-4 -3 l4 3 l-4 3`, "mk vh", {"data-v": o.v});
}
/* координаталық жазықтық: O — бас нүкте (px), u — бірлік кесінді (px); x0…x1, y0…y1 — тордың шекарасы */
const XY = (O, u) => (x, y) => [O[0] + x * u, O[1] - y * u];
function axes(O, u, x0, x1, y0, y1, o = {}){
  let g = "";
  if(o.grid !== false){
    let d = "";
    for(let i = x0; i <= x1; i++) if(i) d += `M${O[0] + i*u} ${O[1] - y1*u} V${O[1] - y0*u} `;
    for(let j = y0; j <= y1; j++) if(j) d += `M${O[0] + x0*u} ${O[1] - j*u} H${O[0] + x1*u} `;
    g += path(d.trim(), "grid0");
  }
  g += arrow([O[0] + x0*u, O[1]], [O[0] + x1*u + 12, O[1]], "axis", null, 7);
  g += arrow([O[0], O[1] - y0*u], [O[0], O[1] - y1*u - 12], "axis", null, 7);
  g += lab(O[0] + x1*u + 13, O[1] + 18, "x", {sm: true}) + lab(O[0] - 11, O[1] - y1*u - 4, "y", {sm: true});
  if(o.O !== false) g += lab(O[0] - 9, O[1] + 16, "O", {sm: true});
  return g;
}

/* координаталық жазықтық нүктелерге қарай: барлық нүкте мен O бас нүкте сыяды. Қайтарады {O, u, G, grid} */
function plane(pts, pad = 1, box = [24, 26, 266, 182], maxU = 26){
  const xs = pts.map(p => p[0]).concat([0]), ys = pts.map(p => p[1]).concat([0]);
  const x0 = Math.floor(Math.min(...xs) - pad), x1 = Math.ceil(Math.max(...xs) + pad), y0 = Math.floor(Math.min(...ys) - pad), y1 = Math.ceil(Math.max(...ys) + pad);
  const W = box[2] - box[0], H = box[3] - box[1], u = Math.min(W / (x1 - x0), H / (y1 - y0), maxU);
  const O = [box[0] + (W - (x1 - x0) * u) / 2 - x0 * u, box[3] - (H - (y1 - y0) * u) / 2 + y0 * u];
  /* ctx() — белгілерді қоюға: осьтер мен олардың белгілері (x, y) бос емес орын */
  const ax = [[[O[0] + x0*u, O[1]], [O[0] + x1*u + 12, O[1]]], [[O[0], O[1] - y0*u], [O[0], O[1] - y1*u - 12]]];
  const lb = [[O[0] + x1*u + 8, O[1] + 7, O[0] + x1*u + 18, O[1] + 21], [O[0] - 16, O[1] - y1*u - 15, O[0] - 6, O[1] - y1*u - 1]];
  /* тор тым жиі болса (бірлігі 9 px-тен кіші), тор сызықтарын салмаймыз — тек осьтер.
     grid — «O» белгісі әрдайым сол жақ төменде; axes — «O»-сыз: оны соңынан oLab(cx) бос орынға қояды */
  const ax0 = axes(O, u, x0, x1, y0, y1, {grid: u >= 9, O: false});
  return {O, u, G: XY(O, u), grid: ax0 + lab(O[0] - 9, O[1] + 16, "O", {sm: true}), axes: ax0, x0, x1, y0, y1,
    ctx: () => ({segs: ax.map(q => q.slice()), boxes: lb.map(b => b.slice()).concat([dotBox(O, 3)])}),
    oLab: (cx, pref = "sw w s se nw ne n e") => placeLab(O, "O", cx, pref)};
}
/* кеңістіктің қиғаш проекциясы: x осі — бізге қарай (төмен-солға, қысқартылған), y — оңға, z — жоғары */
const OBQ = (O, u) => (x, y, z) => [O[0] + (y - x * .36) * u, O[1] - (z - x * .36) * u];
function axes3(O, u, X = 4, Y = 5, Z = 4, oLab = true, xyz = true){
  const Q = OBQ(O, u), o = Q(0, 0, 0);
  return arrow(o, Q(X, 0, 0), "axis", null, 7) + arrow(o, Q(0, Y, 0), "axis", null, 7) + arrow(o, Q(0, 0, Z), "axis", null, 7)
    + (xyz ? labAt(Q(X + .55, 0, 0), "x", {sm: true}) + labAt(Q(0, Y + .5, 0), "y", {sm: true}) + labAt(Q(0, 0, Z + .45), "z", {sm: true}) : "") + (oLab ? lab(o[0] - 9, o[1] - 5, "O", {sm: true}) : "");
}
/* [0,a]×[0,b]×[0,c] қорабының қырлары (Q — проекция); көрінбейтін үш қыры — үзік сызық */
function box3(Q, a, b, c, cls = "ln", o){
  const V = (i, j, k) => Q(i * a, j * b, k * c), E = [[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]]];
  const vis = [[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,1,0],[1,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]]];
  return `<g${attrs(o)}>` + E.map(([p, q]) => seg(V(...p), V(...q), "dash")).join("") + vis.map(([p, q]) => seg(V(...p), V(...q), cls)).join("") + "</g>";
}

/* ---------- стереометрия сызбаларының көмекшілері (Көлем, Бет ауданы) ---------- */
const f2 = x => +x.toFixed(2);
const add = (p, q, s = 1) => [p[0] + q[0] * s, p[1] + q[1] * s];
/* эллипстегі нүкте: табанның «t» градустағы төбесі (y төмен қарай — алдыңғы жақ) */
const E = (C, rx, ry, t) => [C[0] + rx * Math.cos(t * D2R), C[1] + ry * Math.sin(t * D2R)];
const ell = (C, rx, ry, cls, o) => `<ellipse cx="${f2(C[0])}" cy="${f2(C[1])}" rx="${f2(rx)}" ry="${f2(ry)}" class="${cls}"${attrs(o)}/>`;
/* эллипстің алдыңғы (front) не артқы жартысы */
const halfE = (C, rx, ry, front, cls, o) => path(`M${f2(C[0] - rx)} ${f2(C[1])} A${f2(rx)} ${f2(ry)} 0 0 ${front ? 0 : 1} ${f2(C[0] + rx)} ${f2(C[1])}`, cls, o);
/* табанның қабырғасы көрінетін бе: ортасы эллипстің алдыңғы жартысында (sin > 0) */
const midT = (angs, i) => (angs[i] + angs[(i + 1) % angs.length] + (i === angs.length - 1 ? 360 : 0)) / 2;
const visE = angs => angs.map((_, i) => Math.sin(midT(angs, i) * D2R) > 1e-6);
/* ең алдыңғы қабырға — белгі соның астына */
const frontI = angs => angs.reduce((b, _, i) => Math.sin(midT(angs, i) * D2R) > Math.sin(midT(angs, b) * D2R) ? i : b, 0);
const ANGS = {3: [30, 150, 270], 4: [60, 150, 240, 330], 6: [0, 60, 120, 180, 240, 300]};
/* пирамидада үшбұрыштың артқы төбесі апофеманың дәл артында тұрмасын — табанды сәл бұрамыз */
const angP = n => n === 3 ? [50, 170, 290] : ANGS[n];
/* жақтың класы: жол немесе (i) => [класс, атрибуттар] */
const faceOf = (fc, i) => typeof fc === "function" ? fc(i) : [fc];
/* тік призма: табаны эллипске іштей сызылған көпбұрыш (angs — төбелерінің бұрыштары) */
function prismN(angs, C, rx, ry, H, fc = "sh"){
  const n = angs.length, B = angs.map(t => E(C, rx, ry, t)), T = B.map(p => [p[0], p[1] - H]), vis = visE(angs);
  let g = "";
  for(let i = 0; i < n; i++){ if(!vis[i]) g += seg(B[i], B[(i + 1) % n], "dash"); if(!vis[i] && !vis[(i - 1 + n) % n]) g += seg(B[i], T[i], "dash"); }
  for(let i = 0; i < n; i++) if(vis[i]){ const [cl, o] = faceOf(fc, i); g += poly([B[i], B[(i + 1) % n], T[(i + 1) % n], T[i]], cl, o); }
  return {g: g + poly(T, "hl"), B, T};
}
/* пирамида: табаны эллипске іштей сызылған көпбұрыш, төбесі Tp */
function pyrN(angs, C, rx, ry, Tp, fc = "sh"){
  const n = angs.length, B = angs.map(t => E(C, rx, ry, t)), vis = visE(angs);
  let g = "";
  for(let i = 0; i < n; i++){ if(!vis[i]) g += seg(B[i], B[(i + 1) % n], "dash"); if(!vis[i] && !vis[(i - 1 + n) % n]) g += seg(B[i], Tp, "dash"); }
  for(let i = 0; i < n; i++) if(vis[i]){ const [cl, o] = faceOf(fc, i); g += poly([B[i], B[(i + 1) % n], Tp], cl, o); }
  return {g, B};
}
/* қиық пирамида: төменгі табан (C, rx, ry), үстіңгі — k есе кіші, H жоғары */
function frustN(angs, C, rx, ry, k, H, fc = "sh"){
  const n = angs.length, Ct = [C[0], C[1] - H], B = angs.map(t => E(C, rx, ry, t)), T = angs.map(t => E(Ct, rx * k, ry * k, t)), vis = visE(angs);
  let g = "";
  for(let i = 0; i < n; i++){ if(!vis[i]) g += seg(B[i], B[(i + 1) % n], "dash"); if(!vis[i] && !vis[(i - 1 + n) % n]) g += seg(B[i], T[i], "dash"); }
  for(let i = 0; i < n; i++) if(vis[i]){ const [cl, o] = faceOf(fc, i); g += poly([B[i], B[(i + 1) % n], T[(i + 1) % n], T[i]], cl, o); }
  return {g: g + poly(T, "hl"), B, T, Ct};
}
/* цилиндрдің бүйір беті (көрінетін бөлігі) */
const cylBody = (cx, t, b, rx, ry, cls = "sh", o) => path(`M${cx - rx} ${t} L${cx - rx} ${b} A${rx} ${ry} 0 0 0 ${cx + rx} ${b} L${cx + rx} ${t} A${rx} ${ry} 0 0 1 ${cx - rx} ${t} Z`, cls, o);
/* конустың бүйір беті */
const coneBody = (cx, by, rx, ry, Tp, cls = "sh", o) => path(`M${cx - rx} ${by} L${f2(Tp[0])} ${f2(Tp[1])} L${cx + rx} ${by} A${rx} ${ry} 0 0 1 ${cx - rx} ${by} Z`, cls, o);
/* қиық конустың бүйір беті: төменгі (cx, yb, R, ry) және үстіңгі (yt, r, ryt) */
const frBody = (cx, yb, R, ry, yt, r, ryt, cls = "sh", o) => path(`M${cx - R} ${yb} L${cx - r} ${yt} A${r} ${ryt} 0 0 0 ${cx + r} ${yt} L${cx + R} ${yb} A${R} ${ry} 0 0 1 ${cx - R} ${yb} Z`, cls, o);
/* интерактивтерге: a × b × c бірлік кубтардан тұратын қорап (u — бірлік, px), центрі (150, cy). at(x, y, z) — кеңістіктегі нүктенің суреттегі орны (y — тереңдік) */
function cubesG(a, b, c, u, cy = 96, grid = true){
  const k = [.55 * u, -.38 * u], W = a * u + b * k[0], H = c * u - b * k[1], O = [150 - W / 2, cy + H / 2];
  const at = (x, y, z) => [O[0] + x * u + y * k[0], O[1] - z * u + y * k[1]];
  let g = boxG(O, a * u, c * u, [b * k[0], b * k[1]]).g;
  if(grid){
    for(let i = 1; i < a; i++) g += seg(at(i, 0, 0), at(i, 0, c), "grid") + seg(at(i, 0, c), at(i, b, c), "grid");
    for(let j = 1; j < b; j++) g += seg(at(0, j, c), at(a, j, c), "grid") + seg(at(a, j, c), at(a, j, 0), "grid");
    for(let z = 1; z < c; z++) g += seg(at(0, 0, z), at(a, 0, z), "grid") + seg(at(a, 0, z), at(a, b, z), "grid");
  }
  return {g, at};
}
/* k·π жазуы: n/d·π, қысқартылған («π», «3π», «8π/3») */
function piFr(n, d = 1){
  const g = (x, y) => y ? g(y, x % y) : x, q = g(Math.abs(n), d) || 1;
  n /= q; d /= q;
  return n === 0 ? "0" : d === 1 ? (n === 1 ? "" : n) + "π" : fr((n === 1 ? "" : n) + "π", d);
}
/* «2πR» сияқты белгі: сан мен π тік, әріп курсив */
const tpL = (x, y, s, o) => labH(x, y, UP("2π") + s, o);
/* ойдағы параллелепипед: алдыңғы жағы A (сол-төменгі), ені w, биіктігі h, тереңдігі k */
function boxG(A, w, h, k, cls = {}){
  const B = [A[0] + w, A[1]], C = [A[0] + w, A[1] - h], D = [A[0], A[1] - h], p = q => add(q, k);
  let g = seg(A, p(A), "dash") + seg(p(A), p(B), "dash") + seg(p(A), p(D), "dash");
  g += poly([A, B, C, D], cls.f || "sh", cls.fo) + poly([D, C, p(C), p(D)], cls.t || "hl", cls.to) + poly([B, p(B), p(C), C], cls.r || "sh", cls.ro);
  return {g, A, B, C, D, p};
}

/* =====================================================================
   ФИГУРАЛАР. Әр элементтің:
     data-v="2"     — 2-қадамнан бастап көрінеді; "1-2" — тек 1–2 қадамда
     data-tf="1:…|3:…" — қадамға қарай орны (CSS transform)
     data-cl="1:sh|2:sh2" — қадамға қарай түсі
     class="draw" (segD, pathD) — көрінген қадамда сызылып шығады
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
    if(el.classList.contains("draw")) el.style.strokeDashoffset = on ? "0" : "1";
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
  /* «√3», «√2» — түбір астындағы сан */
  if(x.u[0] === "√") return (x.k === 1 ? "" : x.k) + sq(x.u.slice(1));
  /* сегменттің ауданы: k·(Aπ − B√n) — жақшаны ашып жазамыз: 3·(2π − 3√3) → 6π − 9√3 */
  const m = /^\((\d*)π ([+−]) (\d*)(?:√(\d+))?\)$/.exec(x.u);
  if(m){
    const A = x.k * (+m[1] || 1), B = x.k * (+m[3] || 1);
    return (A === 1 ? "" : A) + "π " + m[2] + " " + (m[4] ? (B === 1 ? "" : B) + sq(m[4]) : B);
  }
  return x.k + x.u;
}
const keyAns = x => x.k + "|" + x.u;

/* «Неге?» — шығарылудың қадамы неге дұрыс. Қадамда th: "pyth" деп белгіленеді;
   оқушы себепті үш нұсқаның ішінен таңдайды (self-explanation). */
const WHY = {
  def: "Анықтамасы бойынша",
  flat: "Жазыңқы бұрыш 180°-қа тең",
  adj: "Сыбайлас бұрыштардың қосындысы 180°",
  nsum: "Көпбұрыштың бұрыштарының қосындысы 180°·(n − 2)",
  turn: "Толық айналым 360°-қа тең",
  vert: "Вертикаль бұрыштар тең",
  corr: "Параллель түзулердегі сәйкес бұрыштар тең",
  alt: "Параллель түзулердегі айқыш бұрыштар тең",
  tsum: "Үшбұрыш бұрыштарының қосындысы 180°",
  ext: "Сыртқы бұрыш іргелес емес екі ішкі бұрыштың қосындысына тең",
  iso: "Теңбүйірлі үшбұрыштың табанындағы бұрыштары тең",
  pyth: "Пифагор теоремасы",
  sim: "Ұқсас үшбұрыштардың сәйкес қабырғалары пропорционал",
  cosl: "Косинустар теоремасы",
  trig: "Тікбұрышты үшбұрыштағы синус пен косинустың анықтамасы",
  sq1: "sin²α + cos²α = 1",
  supp: "cos(180° − φ) = −cos φ",
  insc: "Іштей сызылған бұрыш өзі тірелген доғаның жартысына тең",
  tanr: "Жанама жанасу нүктесіндегі радиусқа перпендикуляр",
  tans: "Бір нүктеден жүргізілген жанамалардың кесінділері тең",
  move: "Фигураны жылжытқанда немесе бұрғанда ауданы өзгермейді",
  add: "Бөліктердің аудандары қосылады",
  rect: "Тіктөртбұрыштың ауданы a·b",
  tri: "Үшбұрыштың ауданы ½·a·h",
  cav: "Кавальери принципі: қималары тең денелердің көлемдері тең",
  prop: "Пропорция: бөлігі бүтіннің қандай үлесі болса, бұрышы да сондай үлесі",
  unroll: "Бетті қиып, жазықтыққа жайсақ, ауданы өзгермейді",
  mid: "Үшбұрыштың орта сызығы табанының жартысына тең",
  med: "Медиананың формуласы",
  vec: "Вектордың координаталары: ұшының координаталарынан басының координаталары алынады",
  dot: "Скаляр көбейтінді: |a|·|b|·cos φ",
  dotc: "Координаталармен скаляр көбейтінді: x₁x₂ + y₁y₂",
  perp: "Перпендикуляр векторлардың скаляр көбейтіндісі 0-ге тең",
  alg: "Жақшаны ашып, ұқсас мүшелерді біріктіреміз",
  cmp: "Бір шамаға тең екі шама өзара да тең",
  aa: "Екі бұрышы тең үшбұрыштар ұқсас",
  sas: "Екі қабырғасы пропорционал, арасындағы бұрышы тең үшбұрыштар ұқсас",
  arc: "Бір доғаға тірелген іштей сызылған бұрыштар тең",
  diam: "Диаметрге тірелген іштей сызылған бұрыш — тік бұрыш",
  sarea: "Үшбұрыштың ауданы: ½·a·b·sin γ",
  pbis: "Параллелограммның диагональдары қиылысу нүктесінде қақ бөлінеді",
  hk: "Ұқсас фигуралардың сәйкес кесінділерінің (биіктіктерінің де) қатынасы k",
  tch: "Жанама мен хорданың арасындағы бұрыш хорда кесетін доғаның жартысына тең",
  sub: "Белгілі формулаға мәнін қоямыз",
  coll: "Коллинеар векторлар: бірі екіншісінің t еселігі, координаталары пропорционал",
  proj: "Қашықтық — вектордың нормальға түсірілген проекциясының ұзындығы",
  comp: "Тікбұрышты үшбұрыштың сүйір бұрыштарының қосындысы 90°",
  perps: "Қабырғалары сәйкесінше перпендикуляр бұрыштар тең немесе қосындысы 180°",
  cof: "cos(90° − φ) = sin φ",
  vlen: "Вектордың ұзындығы: √(x² + y² + z²)",
  pdist: "Нүктеден жазықтыққа дейінгі қашықтықтың формуласы",
  lang: "Түзулердің арасындағы бұрыш: cos φ = |a·b| / (|a|·|b|)",
  sum: "Барлық бөлікті қосамыз",
  opp: "Параллелепипедтің қарама-қарсы жақтары тең",
  circ: "Шеңбердің ұзындығы: C = 2πR",
  secta: "Сектордың ауданы: ½ · доғасы · радиусы",
  equi: "Тең қабырғалы үшбұрыштың ауданы: a²√3 / 4",
  trap: "Трапецияның ауданы: ½ · (a + b) · h",
  arch: "Архимед: параллель жазықтықтар сфера мен сырттай сызылған цилиндрден ауданы тең белдеулер қияды",
  lim: "Қабырғалары көбейген сайын дұрыс көпбұрыш шеңберге жуықтайды",
  count: "Әрқайсысын екі рет санадық, сондықтан 2-ге бөлеміз",
  circa: "Дөңгелектің ауданы: S = πR²",
  req: "Тең қабырғалы үшбұрышқа сырттай сызылған шеңбердің радиусы: R = a / √3",
  sim2: "Ұқсас фигуралардың аудандарының қатынасы k²",
  vadd: "Бөліктердің көлемдері қосылады: бүтіннен бөлігін алсақ, қалғанының көлемі шығады",
  par: "Параллелограммның ауданы: S = a·h",
  ssupp: "sin(180° − φ) = sin φ",
  sect: "Сектордың ауданы: πR² · α / 360°",
  cyc: "Шеңберге іштей сызылған төртбұрыштың қарама-қарсы бұрыштарының қосындысы 180°",
  csupp: "cos(180° − α) = −cos α, ал sin(180° − α) = sin α"
};

/* ---------- тақырыптар тізімі ----------
   Әр тақырып файлы TOPICS.push({...}) жасайды. Өрістері: README.md, «Жаңа тақырып қосу». */
const TOPICS = [];
/* Геометрия шеберханасы — фигураларды өзің салатын сайт */
const WORKSHOP_URL = "https://geometry-wheat.vercel.app/";
/* «сызу» белгішесі: сызғыш пен қарындаш */
const ICON_DRAW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 12 5l8 15z"/><path d="M8.2 12.2h7.6"/><circle cx="12" cy="5" r="1.4" fill="currentColor"/></svg>`;
