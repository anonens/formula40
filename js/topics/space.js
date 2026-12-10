"use strict";
/* =====================================================================
   ТАҚЫРЫП: КЕҢІСТІК — жазықтық пен түзудің теңдеулері (АНГЕОМ). 10 формула, екі түбір:
     жазықтықтың теңдеуі → нүктеден жазықтыққа дейінгі қашықтық → параллель жазықтықтардың арақашықтығы
                         → кесінділер бойынша теңдеу
                         → жазықтықтардың арасындағы бұрыш → параллельдік пен перпендикулярлық, проекцияның ауданы
     түзудің теңдеуі     → түзулердің арасындағы бұрыш → түзу мен жазықтықтың арасындағы бұрыш
   Бәрі векторлардан шығады: жазықтықтың нормалі n(A; B; C), түзудің бағыттаушы векторы a(a₁; a₂; a₃).
   ===================================================================== */
{
const x_ = v("x"), y_ = v("y"), z_ = v("z"), t_ = v("t"), ph = v("φ"), ps = v("ψ"), d_ = v("d"), k_ = v("k"), V_ = v("V"), S_ = v("S");
const A_ = v("A"), B_ = v("B"), C_ = v("C"), D_ = v("D"), ca = v("a"), cb = v("b"), cc = v("c"), al = v("α"), be = v("β");
const X0 = sb("x", "0"), Y0 = sb("y", "0"), Z0 = sb("z", "0"), X1 = sb("x", "1"), Y1 = sb("y", "1"), Z1 = sb("z", "1");
const A1 = sb("A", "1"), B1 = sb("B", "1"), C1 = sb("C", "1"), D1 = sb("D", "1"), A2 = sb("A", "2"), B2 = sb("B", "2"), C2 = sb("C", "2"), D2 = sb("D", "2");
const a1 = sb("a", "1"), a2 = sb("a", "2"), a3 = sb("a", "3"), b1 = sb("b", "1"), b2 = sb("b", "2"), b3 = sb("b", "3");
const n_ = vv("n"), a_ = vv("a"), b_ = vv("b"), N1 = n_ + "<sub>1</sub>", N2 = n_ + "<sub>2</sub>";
const M0_ = "M<sub>0</sub>", M1_ = "M<sub>1</sub>", M0M = vv("M<sub>0</sub>M"), M1M = vv("M<sub>1</sub>M");
const n2 = x => sup(x, 2), COS = fn("cos") + " ", SIN = fn("sin") + " ", XYZ = [x_, y_, z_];
const NL = sq(n2(A_) + " + " + n2(B_) + " + " + n2(C_));                         /* |n| = √(A² + B² + C²) */
const ABC = "(" + A_ + "; " + B_ + "; " + C_ + ")", XYZ0 = "(" + X0 + "; " + Y0 + "; " + Z0 + ")";
const GEN = (d = D_) => A_ + x_ + " + " + B_ + y_ + " + " + C_ + z_ + " + " + d + " = 0";   /* Ax + By + Cz + D = 0 */
const PN = A_ + "(" + x_ + " − " + X0 + ") + " + B_ + "(" + y_ + " − " + Y0 + ") + " + C_ + "(" + z_ + " − " + Z0 + ")";
const CAN = eq(fr(x_ + " − " + X0, a1), fr(y_ + " − " + Y0, a2), fr(z_ + " − " + Z0, a3));
const PAR = x_ + " = " + X0 + " + " + a1 + t_ + ", " + y_ + " = " + Y0 + " + " + a2 + t_ + ", " + z_ + " = " + Z0 + " + " + a3 + t_;
const CN = ["абсциссасын", "ординатасын", "аппликатасын"];

/* ---------- сан мен теңдеудің жазылуы ---------- */
const pt = (...c) => "(" + c.map(nm).join("; ") + ")";             /* (2; −3; 1) */
const mn = x => x < 0 ? "(" + nm(x) + ")" : String(x);            /* 3·(−2) */
const fs = x => fnum(x).replace("-", "−");                        /* −2,5 */
const signs = t => t.map(x => Math.random() < .5 ? -x : x);
const nz0 = (a, b) => { let t = 0; while(!t) t = rnd(a, b); return t; };
const dot3 = (p, q) => p.reduce((s, x, i) => s + x * q[i], 0);
const cnt = p => p.filter(x => x).length;
const dsum = (p, q) => p.map((x, i) => mn(x) + "·" + mn(q[i])).join(" + ");
const sqs = p => sq(p.map(x => n2(mn(x))).join(" + "));            /* √(2² + (−1)² + 2²) */
/* бос орындарды бөлінбейтін етеміз (тегтердің ішін қозғамай): x = 2 + 3t жолдан үзілмейді */
const nb = s => s.replace(/ (?![^<]*>)/g, "&nbsp;");
/* жазықтықтың теңдеуі: c = [A, B, C], D → «2x − y + 2z + 3 = 0». Коэффициенті 1 болса — жазылмайды, 0 болса — мүше жоқ.
   Коэффициент жол болса (мысалы, k) — белгісіз коэффициент. */
function lin3(c, D){
  let s = "";
  c.forEach((k, i) => {
    if(k === 0) return;
    if(typeof k === "string"){ s += (s ? " + " : "") + k + XYZ[i]; return; }
    const a = Math.abs(k), t = (a === 1 ? "" : a) + XYZ[i];
    s += s ? (k < 0 ? " − " : " + ") + t : (k < 0 ? "−" : "") + t;
  });
  if(typeof D === "string") s += " + " + D;
  else if(D) s += (D < 0 ? " − " : " + ") + Math.abs(D);
  return s + " = 0";
}
/* түзудің канондық теңдеуі: p — нүкте, e — бағыттаушы вектор */
const canon = (p, e) => XYZ.map((s, i) => fr(p[i] ? s + sgn(-p[i]) : s, nm(e[i]))).join(" = ");
/* параметрлік теңдеу: x = 2 + 3t */
const par1 = (s, p, e) => { const a = Math.abs(e), te = (a === 1 ? "" : a) + t_; return s + " = " + (p ? nm(p) + (e < 0 ? " − " : " + ") + te : (e < 0 ? "−" : "") + te); };
const param = (p, e) => XYZ.map((s, i) => nb(par1(s, p[i], e[i]))).join(", ");

/* ---------- бүтін жауапқа арналған тізімдер ---------- */
/* ұзындығы бүтін векторлар (a ≤ b ≤ c, √(a² + b² + c²) ≤ 15). NT3 — нөлсіз (түзудің бағыттаушы векторына) */
const NT = [];
for(let a = 0; a <= 8; a++) for(let b = Math.max(a, 1); b <= 9; b++) for(let c = b; c <= 12; c++){ const L0 = Math.sqrt(a*a + b*b + c*c); if(Number.isInteger(L0) && L0 <= 15) NT.push([a, b, c, L0]); }
const NT3 = NT.filter(t => t[0] > 0);
const sh3 = t => signs(shuffle(t.slice(0, 3)));
/* «әдемі» бұрыш: cos² немесе sin² бүтін сандармен тексеріледі (4d² = 3PQ → cos 30°), болмаса 0 */
function niceCos(d, P, Q){ const d2 = d * d, pq = P * Q; return d === 0 ? 90 : 4 * d2 === 3 * pq ? 30 : 2 * d2 === pq ? 45 : 4 * d2 === pq ? 60 : 0; }
function niceSin(d, P, Q){ const d2 = d * d, pq = P * Q; return d === 0 ? 0 : d2 === pq ? 90 : 4 * d2 === 3 * pq ? 60 : 2 * d2 === pq ? 45 : 4 * d2 === pq ? 30 : 0; }
const TRIG = {30: [fr(sq("3"), "2"), HALF], 45: [fr(sq("2"), "2"), fr(sq("2"), "2")], 60: [HALF, fr(sq("3"), "2")], 90: ["0", "1"]};   /* [cos, sin] */
/* бұрыштың қате нұсқалары: алдымен жиі қателік (мысалы, модульді ұмытып, 180° − φ) */
const angW = (k, first) => [first, 180 - k, 90, 60, 45, 30, 120, 135, 150].filter((x, i, s) => x > 0 && x !== k && s.indexOf(x) === i).slice(0, 3).map(x => ans(x, "°"));
/* бүтін векторлар жұбын кездейсоқ іздейміз; табылмаса — дайын жұп (тексерілген) */
function findPair(ga, gb, ok, fb, n = 6000){ for(let i = 0; i < n; i++){ const p = ga(), q = gb(); if(ok(p, q)) return [p, q]; } return fb.map(x => x.slice()); }
const vPl = () => { let a; do a = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; while(cnt(a) < 2); return a; };
const vLn = (m = 3) => [nz0(-m, m), nz0(-m, m), nz0(-m, m)];
const P3 = () => [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)];

/* ---------- сурет көмекшілері ---------- */
const add2 = (p, q, s = 1) => [p[0] + q[0] * s, p[1] + q[1] * s];
/* көлденең жазықтық (параллелограмм): F0 — алдыңғы сол бұрышы, w — ені, k — тереңдікке қарай ығысуы */
const flo = (F0, w, k) => [F0, [F0[0] + w, F0[1]], [F0[0] + w + k[0], F0[1] + k[1]], [F0[0] + k[0], F0[1] + k[1]]];
/* кіші индекс. Chrome мәтіннің әр бөлігінің «ореолын» бөлек салады: келесі әріптің ореолы индексті жаппас үшін
   артынан жіңішке бос орын қоямыз (tail = false — индекс белгінің соңында) */
const SB = (s, tail = true) => `<tspan class="up" baseline-shift="-4" font-size="72%">${s}</tspan>` + (tail ? "\u2009" : "");
const ch = s => esc(s).replace(/[−-]?\d+(?:[.,]\d+)?/g, d => UP(d.replace("-", "−")));
/* «M_0(1; −2; 3)» → M, кіші 0 және координаталар: әріп курсив, сан тік */
const chs = s => { const mm = /^([A-Za-z]+)_(\d)(.*)$/.exec(s); return mm ? esc(mm[1]) + SB(mm[2], !!mm[3]) + ch(mm[3]) : ch(s); };
const cl = (p, s, o = {}) => !s ? "" : labH(+p[0].toFixed(1), +p[1].toFixed(1), chs(s), o);
const dotO = (p, o) => `<circle cx="${+p[0].toFixed(2)}" cy="${+p[1].toFixed(2)}" r="3.4" class="dot o"${attrs(o)}/>`;
/* вектордың белгісі: «n», «n_1», «a(2; −1; 3)» — жебе тек бірінші әріптің үстінде */
function vlb(p, s, o = {}){
  if(!s) return "";
  const mm = /^([A-Za-z])(?:_(\d))?(.*)$/.exec(s), html = esc(mm[1]) + (mm[2] ? SB(mm[2], !!mm[3]) : "") + ch(mm[3]);
  const a = o.a || (mm[3] ? "start" : "middle"), x = +p[0].toFixed(1), y = +p[1].toFixed(1), c0 = a === "start" ? x + 4.5 : x - (mm[2] ? 3 : 0);
  return labH(x, y, html, {sm: false, a, v: o.v}) + path(`M${(c0 - 5.5).toFixed(1)} ${(y - 16).toFixed(1)} h11 m-3.5 -2.6 l3.5 2.6 l-3.5 2.6`, "mk", {"data-v": o.v});
}
/* бірнеше әріпті вектордың белгісі (M₀M): жебенің ені w */
const vlbH = (p, html, w, o = {}) => labH(+p[0].toFixed(1), +p[1].toFixed(1), html, {sm: false, v: o.v}) + path(`M${(p[0] - w / 2).toFixed(1)} ${(p[1] - 17).toFixed(1)} h${w} m-3.5 -2.6 l3.5 2.6 l-3.5 2.6`, "mk", {"data-v": o.v});
/* кеңістіктің осьтері нүктелерге қарай: бәрі кенепке сыяды. Қайтарады {Q, ax} */
function fitAx(vs, box = [40, 16, 268, 184], maxU = 34){
  const ext = [0, 1, 2].map(i => Math.max(1, ...vs.map(w => w[i])) + 1);
  const all = vs.concat([[0, 0, 0], [ext[0], 0, 0], [0, ext[1], 0], [0, 0, ext[2]]]), Q1 = OBQ([0, 0], 1), pts = all.map(w => Q1(...w));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = box[2] - box[0], H = box[3] - box[1], u = Math.min(W / (x1 - x0), H / (y1 - y0), maxU);
  const O = [box[0] + (W - (x1 - x0) * u) / 2 - x0 * u, box[1] + (H - (y1 - y0) * u) / 2 - y0 * u], Q = OBQ(O, u);
  /* O белгісін сурет өзі қояды (placeLab): жазықтықтың қырларын қимайтын жерге */
  return {Q, ax: axes3(O, u, ...ext, false), o: Q(0, 0, 0), axSegs: [Q(ext[0], 0, 0), Q(0, ext[1], 0), Q(0, 0, ext[2])].map(e => [Q(0, 0, 0), e])};
}

/* екі жазықтық «ашық кітап» сияқты: S — қиылысу сызығының алдыңғы нүктесі, f — екіжақты бұрыш (градус).
   Алдыңғы қырлары — қиылысу сызығына перпендикуляр қима, бұрыш сонда өлшенеді. */
function pangG(f, Lb = {}, play){
  /* play-де φ 30°…150° өзгереді: сурет кенепке сыюы үшін кішірек (z) және оңырақ */
  const S = play ? [122, 150] : [104, 156], z = play ? .8 : 1, k = [34, -24], d1 = [1, 0], d2 = [Math.cos(f * D2R), -Math.sin(f * D2R)], m1 = [0, -1], m2 = [-Math.sin(f * D2R), -Math.cos(f * D2R)];
  const E1 = add2(S, d1, 150 * z), E2 = add2(S, d2, 126 * z), P1 = add2(S, d1, 96 * z), P2 = add2(S, d2, 84 * z), N1e = add2(P1, m1, 50 * z), N2e = add2(P2, m2, 50 * z), C2 = add2(P1, m2, 50 * z);
  const o2 = play ? {} : {"data-v": "2"}, o3 = play ? {} : {"data-v": "3"};
  let g = poly([S, E1, add2(E1, k), add2(S, k)], "sh") + poly([S, E2, add2(E2, k), add2(S, k)], "sh3");
  /* φ белгісі: жазықтықтардың тереңдікке кететін қырларын (S → S + k) қимайтын орында */
  const Sk = add2(S, k), cxA = {segs: [[S, E1], [S, E2], [S, Sk], [Sk, add2(E1, k)], [Sk, add2(E2, k)], [E1, add2(E1, k)], [E2, add2(E2, k)]], boxes: []};
  g += seg(S, E1, "ln w") + seg(S, E2, "ln i w") + angMark(S, E1, E2, 26, "o", L(Lb, "ph", "φ"), null, angSpot(S, E1, E2, L(Lb, "ph", "φ"), cxA, 26, 39));
  g += `<g${attrs(o2)}>${ra(P1, m1, d1, null, 8)}${ra(P2, m2, d2, null, 8)}${arrow(P1, N1e, "vec")}${arrow(P2, N2e, "vec3")}</g>`;
  g += vlb(add2(N1e, [7, 12]), "n_1", {a: "start", v: o2["data-v"]}) + vlb(add2(N2e, [-12, 2]), "n_2", {v: o2["data-v"]});
  /* 3: n₂-нің көшірмесі n₁-дің басына жылжиды — нормальдардың арасындағы бұрыш та φ */
  const sh = [+(P1[0] - P2[0]).toFixed(2), +(P1[1] - P2[1]).toFixed(2)];
  g += play ? arrow(P1, C2, "vec3") : `<g data-v="3" data-tf="1:translate(0px,0px)|3:translate(${sh[0]}px,${sh[1]}px)">${arrow(P2, N2e, "vec3")}</g>`;
  /* екінші φ (нормальдардың арасында): бірінші φ-ден, нормальдардан және жазықтықтың қырларынан аулақ */
  const sp1 = angSpot(S, E1, E2, L(Lb, "ph", "φ"), cxA, 26, 39);
  const cxN = {segs: cxA.segs.concat([[P1, N1e], [P1, C2], [P2, N2e]]), boxes: [[sp1[0] - 8, sp1[1] - 9, sp1[0] + 8, sp1[1] + 9], [N1e[0] + 5, N1e[1] - 6, N1e[0] + 30, N1e[1] + 16]]};
  g += angMark(P1, N1e, C2, 19, "o", "φ", o3, angSpot(P1, N1e, C2, "φ", cxN, 19, 31));
  return g;
}
/* ортогональ проекция: β — көлденең жазықтық, α — онымен l сызығы бойымен φ бұрыш жасайды.
   l — экранда көлденең (x), β одан бізге қарай (u — тереңдік, экранда төмен-солға), α — бізге қарай әрі жоғары көтеріледі.
   α-дағы нүкте (x, s): s — l-ден қашықтығы; оның проекциясы — (x, s·cos φ), экранда тік сызықпен түседі.
   Қадамдар: 1 — үшбұрыш, 2–4 — тіктөртбұрыш (a — l бойында, b — l-ге перпендикуляр), 5 — үшбұрыш жолақтарға бөлінген. play — тек тіктөртбұрыш */
function projG(f, Lb = {}, play){
  const yh = 112, X0 = 88, X1 = 278, DP = 150, W2 = play ? 100 : 150, c = Math.cos(f * D2R), sn = Math.sin(f * D2R), q = .42;
  const sc = (x, u, z) => [x - q * u, yh + q * u - z], on = (x, s) => sc(x, s * c, s * sn), pr = (x, s) => sc(x, s * c, 0);
  const o = st => play ? null : {"data-v": st};
  const TR = [[118, 26], [246, 44], [176, 132]], x0 = 132, x1 = 240, RB = play ? 92 : 116, RC = [[x0, 0], [x1, 0], [x1, RB], [x0, RB]];
  const ON = P => P.map(t => on(...t)), PR = P => P.map(t => pr(...t));
  let g = poly([sc(X0, 0, 0), sc(X1, 0, 0), sc(X1, DP, 0), sc(X0, DP, 0)], "sh");
  /* проекциялар (β-да) және тік түсетін сызықтар */
  if(!play) for(const st of ["1-1", "5"]) g += poly(PR(TR), "sh3", o(st));
  g += poly(PR(RC), "sh3", o("2-4"));
  if(!play) for(const st of ["1-1", "5"]) g += `<g${attrs(o(st))}>${TR.map(t => seg(on(...t), pr(...t), "dash")).join("")}</g>`;
  g += `<g${attrs(o("2-4"))}>${RC.slice(2).map(t => seg(on(...t), pr(...t), "dash")).join("")}</g>`;
  g += poly([on(X0, 0), on(X1, 0), on(X1, W2), on(X0, W2)], "shl");
  if(!play) for(const st of ["1-1", "5"]) g += poly(ON(TR), "sh2", o(st));
  g += poly(ON(RC), "sh2", o("2-4"));
  /* 5: жолақтар — l-ге параллель кесінділер және олардың проекциялары */
  if(!play){
    let st = "";
    for(let s0 = 36; s0 < 132; s0 += 12){
      const xs = [];
      TR.forEach((A, i) => { const B = TR[(i + 1) % 3]; if((A[1] - s0) * (B[1] - s0) <= 0 && A[1] !== B[1]) xs.push(A[0] + (B[0] - A[0]) * (s0 - A[1]) / (B[1] - A[1])); });
      if(xs.length >= 2){ const a = Math.min(...xs), b = Math.max(...xs); st += seg(on(a, s0), on(b, s0), "ln o") + seg(pr(a, s0), pr(b, s0), "ln i"); }
    }
    g += `<g data-v="5">${st}</g>`;
  }
  /* 3–4: тікбұрышты үшбұрыш: b-ның проекциясы — b·cos φ */
  const E = on(x0, 0), F = on(x0, RB), Fp = pr(x0, RB);
  g += `<g${attrs(o("3-4"))}>${seg(E, F, "ln o w")}${seg(E, Fp, "ln i w")}${f < 88 ? ra(Fp, [0, -1], unit2(Fp, E), null, 7) : ""}</g>`;
  const H0 = sc(X0, 0, 0), cxP = {segs: [[sc(X0 - 14, 0, 0), sc(X1 + 12, 0, 0)], [H0, sc(X0, DP, 0)], [H0, on(X0, W2)]], boxes: []};
  g += seg(sc(X0 - 14, 0, 0), sc(X1 + 12, 0, 0), "ln w") + (f > 0 ? angMark(H0, pr(X0, 10), on(X0, 10), 24, "o", L(Lb, "ph", "φ"), null, angSpot(H0, pr(X0, 10), on(X0, 10), "φ", cxP, 24, 38)) : "");
  /* белгілер */
  const nb2 = (p, d) => add2(p, d);
  if(!play){
    g += labAt(cent(ON(TR)), L(Lb, "S", "S"), {v: "1-1"}) + labAt(nb2(pr(...TR[2]), [10, 13]), L(Lb, "Sp", "S_пр"), {v: "1-1", sm: true});
    g += labAt(nb2(sc((x0 + x1) / 2, 0, 0), [0, -11]), "a", {v: "2-4"}) + labAt(nb2(on(x0, RB / 2), [11, 0]), "b", {v: "2-4"});
    g += labH(+Fp[0].toFixed(1), +(Fp[1] + 17).toFixed(1), "b" + UP(" cos ") + "φ", {v: "3-4"});
    g += labAt(cent(ON(RC)), "S", {v: "4-4"}) + labAt(nb2(cent(PR(RC)), [8, 4]), "S_пр", {v: "4-4", sm: true});
  } else g += labAt(nb2(pr((x0 + x1) / 2, RB), [0, 12]), "4", {sm: true}) + labAt(nb2(on(x1, RB / 2), [12, 0]), "5", {sm: true});
  /* α — жоғарғы оң бұрышының сыртында */
  const Ta = on(X1, W2), Tb = sc(X1, DP, 0);
  return g + lab(+(Ta[0] + 7).toFixed(1), +(Ta[1] + 4).toFixed(1), "α", {a: "start", sm: true}) + lab(+(Tb[0] - 10).toFixed(1), +(Tb[1] - 8).toFixed(1), "β", {a: "end", sm: true});
}
/* түзу мен жазықтық: f — түзу мен проекциясының арасындағы бұрыш. Hs — көлденең бірлік, Vs — тік бірлік (экранда) */
function lpG(f, Lb = {}, play){
  const Fp = flo([16, 182], 190, [76, -58]), O = [126, 160], Hs = [88, -18], Vs = [0, -88], r = 1.25;
  const T = add2(add2(O, Hs, r * Math.cos(f * D2R)), Vs, r * Math.sin(f * D2R)), Tp = add2(O, Hs, r * Math.cos(f * D2R)), u = unit2(O, T), uo = unit2(O, Hs), N = [O[0], O[1] - 92];
  const o2 = play ? {} : {"data-v": "2"}, o3 = play ? {} : {"data-v": "3"};
  let g = poly(Fp, "sh") + seg(add2(O, u, -28), O, "dash");
  /* бұрыштардың белгілері: сызықтар мен жазықтықтың қырларын қимайтын орында */
  /* a векторының белгісі: түзудің сол жағында; түзу тік болса (нормальға жақын) — жебенің ұшының жанында */
  const aP = f < 60 ? add2(add2(add2(O, u, 72), [u[1], -u[0]], 15), [0, 6]) : add2(add2(O, u, 92), [-14, -8]);
  const Oe = add2(Tp, uo, 22), cxL = {segs: [[O, T], [T, Tp], [O, Oe], [O, N], [add2(O, u, -28), O]].concat(Fp.map((q, i) => [q, Fp[(i + 1) % 4]])), boxes: [[O[0] + 5, O[1] + 4, O[0] + 18, O[1] + 18], [aP[0] - 8, aP[1] - 26, aP[0] + 8, aP[1] + 4]]};
  const spF = angSpot(O, Tp, T, L(Lb, "ph", "φ"), cxL, 30, 44);
  cxL.boxes.push([spF[0] - 8, spF[1] - 9, spF[0] + 8, spF[1] + 9]);
  if(f < 89.5) g += seg(T, Tp, "dash") + ra(Tp, [0, -1], [-uo[0], -uo[1]], null, 7) + seg(O, Oe, "ln o") + angMark(O, Tp, T, 30, "o", L(Lb, "ph", "φ"), null, spF);
  g += `<g${attrs(o2)}>${f < 89.5 ? angMark(O, N, T, 22, "i", "ψ", null, angSpot(O, N, T, "ψ", cxL, 22, 34)) : ""}${arrow(O, N, "vec")}</g>` + vlb([O[0] - 10, N[1] + 18], "n", {v: o2["data-v"]});
  g += seg(O, add2(O, u, f < 89.5 ? len2(O, T) : 96), "ln w") + `<g${attrs(o3)}>${arrow(add2(O, u, 46), add2(O, u, 92), "vec3")}</g>` + vlb(aP, "a", {v: o3["data-v"]});
  return g + dotAt(O) + labH(O[0] + 7, O[1] + 17, "O", {a: "start"});
}
/* түзудің бойымен жүретін нүкте: M = M₀ + t·a (t — бүтін немесе жарты) */
function linPlay(t){
  const L0 = [16, 170], L1 = [284, 44], u = unit2(L0, L1), at = q => add2(L0, u, q), s = 44, b = 84, P0 = at(b), M = at(b + s * t);
  const n = Math.floor(Math.abs(t) + 1e-9), sg = t < 0 ? -1 : 1;
  let g = seg(L0, L1, "ln w");
  for(let i = 0; i < n; i++) g += arrow(at(b + sg * s * i), at(b + sg * s * (i + 1)), "vec3");
  if(Math.abs(t) - n > 1e-9) g += arrow(at(b + sg * s * n), M, "vec3", null, 7);
  return g + dotAt(P0) + dotO(M) + labH(+(P0[0] + 2).toFixed(1), +(P0[1] + 19).toFixed(1), "M" + SB("0", false)) + labH(+(M[0] - 6).toFixed(1), +(M[1] - 12).toFixed(1), "M", {a: "end"});
}
/* белгінің биіктігі (мәтіннің түбі): жазықтықтардың көлденең шеттерін (E) қимайтын бірінші орын, болмаса — біріншісі */
const freeY = (E, ys) => +(ys.find(y => !E.some(e => e > y - 14 && e < y + 3)) ?? ys[0]).toFixed(1);
const alongY = (M, P) => [.5, .35, .65, .25, .75].map(t => M[1] + (P[1] - M[1]) * t + 5);
/* M мен P-нің арасынан, ортасына ең жақын, көлденең шеттерді қимайтын биіктік (1 px қадаммен) */
const freeYs = (E, a, b) => { const m = (a + b) / 2 + 5; for(let d = 0; d <= Math.abs(b - a) / 2; d++) for(const y of [m - d, m + d]) if(!E.some(e => e > y - 14 && e < y + 3)) return +y.toFixed(1); return +m.toFixed(1); };
/* нүкте жазықтықтан жоғары не төмен: sd — таңбалы қашықтық (бірлікпен) */
function pdPlay(sd){
  const Fp = flo([20, 136], 196, [62, -46]), E = [Fp[0][1], Fp[3][1]], P = [150, 112], M = [150, 112 - 22 * sd];
  let g = (sd < 0 ? seg(M, P, "dash") + dotAt(M) : "") + poly(Fp, "sh") + (sd > 0 ? seg(M, P, "ln o w") + ra(P, [0, -1], [1, 0], null, 8) + dotAt(M) : "");
  if(sd) g += lab(P[0] - 8, freeY(E, alongY(M, P)), "d", {a: "end"});
  return g + dotAt(P) + labH(M[0] + 9, freeY(E, [M[1] + 5, M[1] - 4, M[1] + 16]), "M", {a: "start"});
}
/* параллель жазықтықтар: g — екінші жазықтықтың ығысуы (бірлікпен, төмен қарай оң) */
function ppdPlay(gap){
  const up = flo([30, 118], 170, [70, -36]), lo = up.map(p => [p[0], p[1] + 16 * gap]), M = [140, 102], P = [140, 102 + 16 * gap];
  let g = gap < 0 ? poly(lo, "sh3") + poly(up, "sh") : poly(up, "sh") + poly(lo, "sh3");
  if(gap) g += seg(M, P, "ln o w") + dotAt(M) + dotAt(P) + lab(M[0] + 8, freeYs([82, 118, 82 + 16 * gap, 118 + 16 * gap], M[1], P[1]), "d", {a: "start"});
  /* белгілер жазықтықтардың сыртында: жоғарғысының — артқы қырының үстінде, төменгісінің — алдыңғы қырының астында
     (жазықтықтар бір-бірін жауып тұрса да көрінеді); беттессе — біреу */
  const [T0, B0] = gap >= 0 ? [up, lo] : [lo, up], [sT, sB] = gap >= 0 ? ["1", "2"] : ["2", "1"];
  return g + (gap ? labH(220, +(T0[3][1] - 6).toFixed(1), "D" + SB(sT, false)) + labH(120, +(B0[0][1] + 16).toFixed(1), "D" + SB(sB, false)) : labH(220, 76, "D" + SB("1") + " = D" + SB("2", false)));
}
/* екі түзу K нүктесінде: a мен b векторларының арасындағы бұрыш θ, түзулердің бұрышы — min(θ, 180° − θ) */
function langPlay(th){
  const K = [150, 104], u1 = [1, 0], u2 = [Math.cos(th * D2R), -Math.sin(th * D2R)], R = 120;
  let g = seg(add2(K, u1, -R), add2(K, u1, R), "ln w") + seg(add2(K, u2, -90), add2(K, u2, 90), "ln w");
  if(th > 0 && th < 180){
    const acute = th <= 90, W = acute ? add2(K, u1, 10) : add2(K, u1, -10);
    g += angMark(K, W, add2(K, u2, 10), 24, "o", "φ", null, 37);
  }
  g += arrow(K, add2(K, u1, 58), "vec3") + arrow(K, add2(K, u2, 58), "vec2") + vlb([K[0] + 50, K[1] + 20], "a");
  const nb = [Math.sin(th * D2R), Math.cos(th * D2R)], Pb = add2(add2(K, u2, 64), nb, 14);
  return g + vlb([Pb[0], Pb[1] + 6], "b") + dotAt(K);
}

/* ---------- суреттер ---------- */
Object.assign(FIG, {
  pln(Lb){
    const Fp = flo([20, 180], 190, [70, -60]), P0 = [112, 150], N = [112, 54], M = [206, 132], dflt = Lb.nc == null;
    let g = poly(Fp, "sh");
    g += `<g data-v="2">${arrow(P0, M, "vec3")}${dotAt(M)}</g>` + cl([M[0] + 8, M[1] + 6], L(Lb, "M", "M"), {a: "start", v: "2"}) + vlbH([161, 163], "M" + SB("0") + "M", 24, {v: "2"});
    g += ra(P0, unit2(P0, N), unit2(P0, M), {"data-v": "3"}, 10) + arrow(P0, N, "vec2") + dotAt(P0);
    /* 4: координаталар — скаляр көбейтіндіні жазу үшін */
    if(dflt) g += vlb([99, 92], "n", {v: "1-3"}) + vlb([119, 68], "n(A; B; C)", {a: "start", v: "4"}) + labH(150, 195, `(x − x${SB(0)}; y − y${SB(0)}; z − z${SB(0)})`, {v: "4"});
    else g += Lb.nc ? vlb([119, 68], "n" + Lb.nc, {a: "start"}) : vlb([99, 92], "n");
    return g + cl([P0[0] - 8, P0[1] + 16], L(Lb, "M0", "M_0"), {a: Lb.M0 && Lb.M0.length > 4 ? "middle" : "end"});
  },
  lin(Lb){
    const L0 = [16, 170], L1 = [284, 44], u = unit2(L0, L1), at = t => add2(L0, u, t), pp = [u[1], -u[0]];
    const s = 52, P0 = at(40), T1 = at(40 + s), T2 = at(40 + 2 * s), M = at(40 + 3 * s), A0 = [168, 180], A1 = add2(A0, u, s), Q0 = add2(P0, pp, 15), Q1 = add2(M, pp, 15);
    const sh = [+(P0[0] - A0[0]).toFixed(2), +(P0[1] - A0[1]).toFixed(2)], la = add2(mid2(A0, A1), pp, -13);
    let g = seg(L0, L1, "ln w");
    /* 2: M₀M — түзудің жанынан, параллель */
    g += `<g data-v="2">${arrow(Q0, Q1, "vec")}${dotAt(M)}</g>` + vlbH(add2(add2(mid2(Q0, Q1), pp, 17), [-8, 5]), "M" + SB("0") + "M", 24, {v: "2"}) + cl([M[0] + 8, M[1] + 14], "M", {a: "start", v: "2"});
    /* 3: a векторы түзудің бойына көшеді де, үш рет қайталанады: M₀M = 3a */
    g += `<g data-v="3">${arrow(T1, T2, "vec3")}${arrow(T2, M, "vec3")}</g>` + cl(add2(add2(mid2(T1, T2), pp, -16), [6, 6]), "t = 3", {v: "3"});
    g += `<g data-tf="1:translate(0px,0px)|3:translate(${sh[0]}px,${sh[1]}px)">${arrow(A0, A1, "vec3")}${vlb([la[0] - 4, la[1] + 6], L(Lb, "a", "a"), {a: "start"})}</g>`;
    return g + dotAt(P0) + cl([P0[0] + 2, P0[1] + 19], L(Lb, "M0", "M_0"), {a: Lb.M0 ? "start" : "middle"});
  },
  pdist(Lb){
    if(Lb.two) return pd2(Lb);
    const Fp = flo([18, 174], 194, [64, -50]), M = [152, 30], P = [152, 152], M1 = [74, 160], T = add2(M, [M1[0] - P[0], M1[1] - P[1]]), Nt = [M1[0], M1[1] - 52];
    let g = poly(Fp, "sh");
    g += `<g data-v="2">${seg(M1, P, "dash")}${arrow(M1, M, "vec3")}${dotAt(M1)}</g>` + labH(M1[0] - 8, M1[1] + 5, "M" + SB("1", false), {a: "end", v: "2"});
    /* 3: M₁M-нің нормальға проекциясы — дәл d */
    g += `<g data-v="3">${seg(Nt, T, "dash")}${seg(M, T, "dash")}${arrow(M1, Nt, "vec2")}</g>` + vlb([M1[0] + 8, Nt[1] + 14], "n", {a: "start", v: "3"}) + lab(T[0] - 8, (T[1] + M1[1]) / 2 + 5, "d", {a: "end", v: "3"});
    g += seg(M, P, "ln o w") + ra(P, [0, -1], [1, 0], null, 9) + dotAt(P) + dotAt(M) + lab(P[0] - 8, 96, L(Lb, "d", "d"), {a: "end"});
    return g + (Lb.M ? cl([M[0] + 8, M[1] + 5], Lb.M, {a: "start"}) : labH(M[0] + 8, M[1] + 5, `M(x${SB(0)}; y${SB(0)}; z${SB(0)})`, {a: "start"}));
  },
  icpt(Lb){
    const [a, b, c] = L(Lb, "abc", [3, 4, 3]), F = fitAx([[a, 0, 0], [0, b, 0], [0, 0, c]], [40, 30, 268, 184]), X = F.Q(a, 0, 0), Y = F.Q(0, b, 0), Z = F.Q(0, 0, c), l = L(Lb, "l", ["a", "b", "c"]);
    let g = F.ax + poly([X, Y, Z], "sh", {"data-v": "2", style: "stroke:none"});
    g += segD(X, Y, "ln w", {"data-v": "2"}) + segD(Y, Z, "ln w", {"data-v": "2"}) + segD(Z, X, "ln w", {"data-v": "2"});
    g += dotO(X) + dotO(Y) + dotO(Z);
    const cx = {segs: [[X, Y], [Y, Z], [Z, X]].concat(F.axSegs), boxes: [dotBox(X), dotBox(Y), dotBox(Z), [X[0] - 23, X[1] - 11, X[0] - 9, X[1] + 4], [Y[0] - 7, Y[1] + 6, Y[0] + 7, Y[1] + 21], [Z[0] - 23, Z[1] - 6, Z[0] - 9, Z[1] + 9]]};
    return g + lab(+(X[0] - 9).toFixed(1), +(X[1] + 1).toFixed(1), l[0], {a: "end"}) + lab(+Y[0].toFixed(1), +(Y[1] + 19).toFixed(1), l[1]) + lab(+(Z[0] - 9).toFixed(1), +(Z[1] + 6).toFixed(1), l[2], {a: "end"}) + placeLab(F.o, "O", cx, "nw ne se");
  },
  pang(Lb){ return pangG(55, Lb); },
  lang(Lb){
    const Fp = flo([14, 186], 196, [80, -62]), A0 = [40, 174], A1 = [262, 136], u1 = unit2(A0, A1), K = [150, A0[1] + (150 - A0[0]) * (A1[1] - A0[1]) / (A1[0] - A0[0])];
    const d2 = unit2([0, 0], [.45, -.89]), B0 = add2(K, d2, -26), B1 = add2(K, d2, 100), Bm = add2(K, d2, 63);
    let g = poly(Fp, "shl") + seg(A0, A1, "ln w") + arrow(add2(A0, u1, 18), add2(A0, u1, 66), "vec3") + vlb([78, 157], "a");
    const cxG = {segs: [[A0, A1], [B0, B1]].concat(Fp.map((q, i) => [q, Fp[(i + 1) % 4]])), boxes: []};
    g += angMark(K, A1, B1, 24, "o", L(Lb, "ph", "φ"), {"data-v": "3"}, angSpot(K, A1, B1, L(Lb, "ph", "φ"), cxG, 24, 37)) + angMark(K, A1, B0, 17, "i", "", {"data-v": "4"}) + labH(188, 180, "180°\u2009−\u2009φ", {v: "4"});
    /* 1 → 2: екінші түзу өзіне параллель жылжып, біріншісін қияды */
    g += `<g data-tf="1:translate(-50px,-52px)|2:translate(0px,0px)">${seg(B0, B1, "ln w")}${arrow(add2(K, d2, 40), add2(K, d2, 86), "vec2")}${vlb([Bm[0] + 11, Bm[1] + 8], "b", {a: "start"})}</g>`;
    return g + dotAt(K, {"data-v": "2"});
  },
  ppd(Lb){
    const lo = flo([22, 188], 180, [76, -48]), up = lo.map(p => [p[0], p[1] - 88]), M = [150, 78], P = [150, 166];
    let g = poly(lo, "sh3") + poly(up, "sh") + arrow([70, 172], [70, 122], "vec2") + vlb([77, 137], "n", {a: "start"});
    g += labH(212, 84, "D" + SB("1", false)) + labH(212, 172, "D" + SB("2", false));
    /* 4: M-ді жазықтықтың бойымен жылжытамыз — d өзгермейді */
    g += `<g data-tf="1:translate(0px,0px)|4:translate(40px,-12px)"><g data-v="3">${seg(M, P, "ln o w")}${ra(P, [0, -1], [1, 0], null, 8)}${dotAt(P)}${lab(P[0] + 8, 128, L(Lb, "d", "d"), {a: "start"})}</g>`;
    return g + dotAt(M, {"data-v": "2"}) + labH(M[0] - 8, M[1] + 5, "M", {a: "end", v: "2"}) + "</g>";
  },
  ppar(Lb){
    const lo = flo([20, 190], 178, [78, -46]), up = lo.map(p => [p[0], p[1] - 86]), Q = [104, 172], tilt = [[34, 100], [192, 66], [262, 26], [104, 60]];
    let g = poly(lo, "sh");
    /* 1: кез келген екі жазықтық */
    g += `<g data-v="1-1">${poly(tilt, "sh3")}${arrow([150, 64], [126, 20], "vec3")}${vlb([116, 38], "n_2", {a: "end"})}</g>`;
    /* 2: параллель — нормальдары коллинеар; 3: беттеседі */
    g += `<g data-v="2-3" data-tf="1:translate(0px,0px)|3:translate(0px,86px)">${poly(up, "sh3")}${arrow([168, 84], [168, 36], "vec3")}${vlb([177, 46], "n_2", {a: "start"})}</g>`;
    /* 4: перпендикуляр — қабырға, нормальдары перпендикуляр */
    const W0 = [154, 182], W1 = [220, 142];
    g += `<g data-v="4">${poly([W0, W1, [W1[0], W1[1] - 94], [W0[0], W0[1] - 94]], "sh3")}${ra(Q, [0, -1], [1, 0], null, 9)}${arrow(Q, [Q[0] + 52, Q[1]], "vec3")}${vlb([Q[0] + 28, Q[1] - 8], "n_2")}</g>`;
    return g + arrow(Q, [Q[0], Q[1] - 50], "vec2") + vlb([Q[0] - 12, Q[1] - 34], "n_1", {a: "end"}) + dotAt(Q);
  },
  lpang(Lb){ return lpG(50, Lb); },
  proj(Lb){ return projG(50, Lb); }
});
/* 2D: нүктеден түзуге дейінгі қашықтық — координаталық жазықтықта */
function pd2(Lb){
  const [a, b, c] = Lb.two, p = Lb.p, k = (a * p[0] + b * p[1] + c) / (a * a + b * b), f = [p[0] - a * k, p[1] - b * k];
  const P0 = plane([p, f], 1), G = P0.G, cx = P0.ctx(), M = G(...p), F = G(...f), E = [];
  for(const x of [P0.x0, P0.x1]) if(b){ const y = -(a * x + c) / b; if(y >= P0.y0 - 1e-9 && y <= P0.y1 + 1e-9) E.push([x, y]); }
  for(const y of [P0.y0, P0.y1]) if(a){ const x = -(b * y + c) / a; if(x >= P0.x0 - 1e-9 && x <= P0.x1 + 1e-9) E.push([x, y]); }
  let S = [E[0], E[1] || E[0]], bd = -1;
  for(const U of E) for(const W of E){ const dd = Math.hypot(U[0] - W[0], U[1] - W[1]); if(dd > bd){ bd = dd; S = [U, W]; } }
  const S0 = G(...S[0]), S1 = G(...S[1]);
  /* тік бұрыштың белгісі де бос емес орын */
  const u1 = unit2(F, M), u2 = unit2(F, len2(F, S1) > 1 ? S1 : S0), RA = [F, add2(F, u1, 8), add2(add2(F, u1, 8), u2, 8), add2(F, u2, 8)];
  cx.segs.push([S0, S1], [M, F]); cx.boxes.push(dotBox(M), dotBox(F), [Math.min(...RA.map(q => q[0])), Math.min(...RA.map(q => q[1])), Math.max(...RA.map(q => q[0])), Math.max(...RA.map(q => q[1]))]);
  const g = P0.axes + seg(S0, S1, "ln w") + seg(M, F, "ln o w") + ra(F, u1, u2, null, 8) + dotAt(M) + dotAt(F);
  return g + placeLab(mid2(M, F), esc(L(Lb, "d", "d")), cx, "e w ne nw") + placeLab(M, chs(L(Lb, "M", "M")), cx, "ne nw se sw") + P0.oLab(cx);
}

/* ---------- КЕҢІСТІК ---------- */
const SP_F = [
  {
    id: "pln", lvl: 0, name: "Жазықтықтың теңдеуі", kind: "pln", cardStep: 3,
    f: eq(PN, "0"), f2: GEN() + ",&nbsp; " + n_ + ABC, cf: GEN(),
    why: "Жазықтықтың кез келген M нүктесі үшін M₀M векторы жазықтықта жатыр, ал нормаль n жазықтыққа перпендикуляр. Перпендикуляр векторлардың скаляр көбейтіндісі нөлге тең — сол теңдеу шығады.",
    steps: [
      {t: "Жазықтық " + M0_ + XYZ0 + " нүктесі арқылы өтеді және " + n_ + ABC + " векторына перпендикуляр. " + n_ + " — нормаль вектор.", m: ""},
      {t: "M(" + x_ + "; " + y_ + "; " + z_ + ") — жазықтықтың кез келген нүктесі. " + M0M + " векторы жазықтықта жатыр.", m: eq(M0M, "(" + x_ + " − " + X0 + "; " + y_ + " − " + Y0 + "; " + z_ + " − " + Z0 + ")"), th: "vec"},
      {t: "Нормаль жазықтықтағы кез келген векторға перпендикуляр, сондықтан скаляр көбейтінді нөлге тең.", m: eq(n_ + DOT + M0M, "0"), th: "perp"},
      {t: "Скаляр көбейтіндіні координаталармен жазамыз.", m: eq(PN, "0"), th: "dotc"},
      {t: "Жақшаларды ашып, тұрақты мүшелерді бір санға жинаймыз: " + eq(D_, "−" + A_ + X0 + " − " + B_ + Y0 + " − " + C_ + Z0) + ".", m: GEN(), th: "alg"}
    ],
    ex: {q: M0_ + "(1; −2; 3) нүктесі арқылы өтетін, " + n_ + "(2; 1; −1) векторына перпендикуляр жазықтықтың теңдеуін жазыңыз.", a: eq("2(" + x_ + " − 1) + (" + y_ + " + 2) − (" + z_ + " − 3)", "0") + "; " + lin3([2, 1, -1], 3)},
    wrongs: [eq(A_ + "(" + x_ + " + " + X0 + ") + " + B_ + "(" + y_ + " + " + Y0 + ") + " + C_ + "(" + z_ + " + " + Z0 + ")", "0"), eq(fr(x_ + " − " + X0, A_), fr(y_ + " − " + Y0, B_), fr(z_ + " − " + Z0, C_)),
      eq(X0 + "(" + x_ + " − " + A_ + ") + " + Y0 + "(" + y_ + " − " + B_ + ") + " + Z0 + "(" + z_ + " − " + C_ + ")", "0"), eq(PN, "1")],
    gen(){
      const r = Math.random();
      if(r < .4){
        let p, c, D;
        do { p = P3(); c = shuffle([nz0(-5, 5), nz0(-5, 5), rnd(-5, 5)]); D = -dot3(c, p); } while(D < 1 || D > 40);
        const slip = Math.abs(c[0] * p[0] + c[1] * p[1] - c[2] * p[2]);
        return {labels: {M0: "M_0" + pt(...p), nc: pt(...c)}, step: 1, data: M0_ + pt(...p) + ", " + n_ + pt(...c),
          q: M0_ + " нүктесі арқылы өтетін, " + n_ + " векторына перпендикуляр жазықтық: " + lin3(c, D_) + ". " + D_ + "-ны табыңыз.",
          ans: ans(D), wrong: [ans(slip && slip !== D ? slip : D + 2), ans(D + 1), ans(D > 2 ? D - 1 : D + 3)], work: eq(D_, "−(" + dsum(c, p) + ")", D)};
      }
      if(r < .75){
        let c, p, D, i;
        do { c = [nz0(-5, 5), nz0(-5, 5), nz0(-5, 5)]; p = P3(); i = rnd(0, 2); D = -dot3(c, p); } while(p[i] < 1 || !D || Math.abs(D) > 40);
        const S0 = D + dot3(c, p) - c[i] * p[i], lbl = "M(" + p.map((x, j) => j === i ? "xyz"[i] : nm(x)).join("; ") + ")";
        return {labels: {M0: lbl, nc: ""}, step: 1, data: "M(" + p.map((x, j) => j === i ? XYZ[i] : nm(x)).join("; ") + "), " + lin3(c, D), q: "M нүктесі жазықтықта жатыр. " + XYZ[i] + "-ті табыңыз.",
          ans: ans(p[i]), wrong: [ans(p[i] + 1), ans(Math.abs(S0) !== p[i] && S0 ? Math.abs(S0) : p[i] + 2), ans(2 * p[i])], work: eq(mn(c[i]) + XYZ[i] + sgn(S0), "0") + " ⇒ " + eq(XYZ[i], p[i])};
      }
      const t = pick(NT), c = sh3(t), D = nz0(-12, 12);
      return {labels: {M0: "", nc: ""}, step: 1, data: lin3(c, D), q: "Жазықтықтың нормаль векторының ұзындығын табыңыз.",
        ans: ans(t[3]), wrong: [ans(t[0] + t[1] + t[2]), ans(t[3] * t[3]), ans(t[3] + 1)], work: n_ + pt(...c) + "; " + eq(abs(n_), sqs(c), t[3])};
    }
  },
  {
    id: "lin", lvl: 0, name: "Түзудің теңдеуі", sub: "кеңістікте", kind: "lin", cardStep: 3,
    f: CAN, f2: "параметрлік: " + nb(PAR),
    why: "Түзудің кез келген M нүктесі үшін M₀M векторы бағыттаушы векторға коллинеар: M₀M = t·a. Координаталарын теңестірсек — параметрлік теңдеу, t-ны шығарып тастасақ — канондық теңдеу.",
    steps: [
      {t: "Түзу " + M0_ + XYZ0 + " нүктесі арқылы өтеді және " + a_ + "(" + a1 + "; " + a2 + "; " + a3 + ") векторына параллель. " + a_ + " — бағыттаушы вектор.", m: ""},
      {t: "M(" + x_ + "; " + y_ + "; " + z_ + ") — түзудің кез келген нүктесі. " + M0M + " векторы " + a_ + "-ға коллинеар.", m: eq(M0M, t_ + DOT + a_), th: "coll"},
      {t: "Суретте " + t_ + " = 3: " + a_ + " векторы үш рет сыяды. Координаталарын теңестіреміз — параметрлік теңдеу.", m: nb(PAR), th: "vec"},
      {t: "Әр теңдеуден " + t_ + "-ны тауып, теңестіреміз — канондық теңдеу.", m: eq(CAN, t_), th: "alg"}
    ],
    ex: {q: M0_ + "(2; −1; 0) нүктесі арқылы өтетін, " + a_ + "(3; 1; −2) векторына параллель түзудің теңдеуі қандай?", a: canon([2, -1, 0], [3, 1, -2])},
    wrongs: [eq(fr(x_ + " + " + X0, a1), fr(y_ + " + " + Y0, a2), fr(z_ + " + " + Z0, a3)), eq(a1 + "(" + x_ + " − " + X0 + ") + " + a2 + "(" + y_ + " − " + Y0 + ") + " + a3 + "(" + z_ + " − " + Z0 + ")", "0"),
      eq(fr(x_ + " − " + a1, X0), fr(y_ + " − " + a2, Y0), fr(z_ + " − " + a3, Z0)), eq(fr(x_ + " − " + X0, a1) + " + " + fr(y_ + " − " + Y0, a2) + " + " + fr(z_ + " − " + Z0, a3), "1")],
    gen(){
      const r = Math.random();
      if(r < .3){
        const t = pick(NT3), e = sh3(t), p = P3();
        return {labels: {M0: "M_0" + pt(...p), a: "a(?)"}, step: 1, data: canon(p, e), q: "Түзудің бағыттаушы векторының ұзындығын табыңыз.",
          ans: ans(t[3]), wrong: [ans(t[0] + t[1] + t[2]), ans(t[3] * t[3]), ans(t[3] + 1)], work: a_ + pt(...e) + "; " + eq(abs(a_), sqs(e), t[3])};
      }
      if(r < .65){
        let p, e, t0, gi, ai, Q;
        do { p = P3(); e = vLn(4); t0 = pick([-2, -1, 1, 2, 3]); gi = rnd(0, 2); ai = (gi + rnd(1, 2)) % 3; Q = p.map((x, i) => x + t0 * e[i]); } while(Q[ai] < 1 || Q[ai] > 20);
        return {labels: {M0: "M_0" + pt(...p), a: "a" + pt(...e)}, step: 1, data: canon(p, e) + ", " + XYZ[gi] + " = " + nm(Q[gi]),
          q: "Түзудің бойындағы нүктенің бір координатасы берілген. Оның " + CN[ai] + " (" + XYZ[ai] + ") табыңыз.",
          ans: ans(Q[ai]), wrong: [ans(Math.abs(p[ai] + e[ai]) !== Q[ai] && p[ai] + e[ai] ? Math.abs(p[ai] + e[ai]) : Q[ai] + 2), ans(Q[ai] + 1), ans(Math.abs(Q[gi]) !== Q[ai] && Q[gi] ? Math.abs(Q[gi]) : Q[ai] + 3)],
          work: eq(t_, fr(nm(Q[gi]) + " − " + mn(p[gi]), nm(e[gi])), t0) + "; " + eq(XYZ[ai], nm(p[ai]) + " + " + mn(t0) + "·" + mn(e[ai]), Q[ai])};
      }
      let p, e, t0, zi, ai, Q;
      do { e = vLn(4); t0 = pick([-2, -1, 1, 2, 3]); zi = rnd(0, 2); ai = (zi + rnd(1, 2)) % 3; p = P3(); p[zi] = -e[zi] * t0; Q = p.map((x, i) => x + t0 * e[i]); } while(Q[ai] < 1 || Q[ai] > 20 || Math.abs(p[zi]) > 9);
      return {labels: {M0: "", a: "a" + pt(...e)}, step: 1, data: param(p, e), q: "Түзу " + ["yOz", "xOz", "xOy"][zi] + " жазықтығын қиятын нүктенің " + CN[ai] + " (" + XYZ[ai] + ") табыңыз.",
        ans: ans(Q[ai]), wrong: [ans(Math.abs(p[ai]) !== Q[ai] && p[ai] ? Math.abs(p[ai]) : Q[ai] + 2), ans(Q[ai] + 1), ans(Q[ai] > 2 ? Q[ai] - 1 : Q[ai] + 3)],
        work: eq(XYZ[zi], "0") + ": " + eq(nb(nm(p[zi]) + (e[zi] < 0 ? " − " : " + ") + (Math.abs(e[zi]) === 1 ? "" : Math.abs(e[zi])) + t_), "0") + " ⇒ " + eq(t_, t0) + "; " + eq(XYZ[ai], nm(p[ai]) + " + " + mn(t0) + "·" + mn(e[ai]), Q[ai])};
    },
    play: {
      hint: "t-ны өзгертіп көр: M нүктесі түзудің бойымен жүреді, ал M₀M векторы әрдайым t·a.",
      p: {t: 2}, sl: [{k: "t", min: -1, max: 3, step: .5, lab: "t"}],
      draw: p => linPlay(p.t),
      out: p => "M(" + [1 + 2 * p.t, -2 + p.t, 3 - p.t].map(fs).join("; ") + `)<span class="pn">${M0_}(1; −2; 3), ${a_}(2; 1; −1): ${nb(eq(x_, "1 + 2" + t_))}, ${nb(eq(y_, "−2 + " + t_))}, ${nb(eq(z_, "3 − " + t_))}</span>`
    }
  },
  {
    id: "pdist", lvl: 1, parent: "pln", name: "Нүктеден жазықтыққа дейінгі қашықтық", kind: "pdist", cardStep: 1,
    f: eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_), NL)), f2: "түзуге дейін (жазықтықта): " + eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_), sq(n2(A_) + " + " + n2(B_)))),
    why: "Жазықтықтан кез келген M₁ нүктесін алсақ, d — M₁M векторының нормальға проекциясы: |n·M₁M| / |n|. M₁ жазықтықта жатқандықтан, n·M₁M = Ax₀ + By₀ + Cz₀ + D.",
    steps: [
      {t: "M" + XYZ0 + " нүктесінен " + GEN() + " жазықтығына дейінгі қашықтық — түсірілген перпендикулярдың ұзындығы " + d_ + ".", m: ""},
      {t: "Жазықтықтан кез келген " + M1_ + "(" + X1 + "; " + Y1 + "; " + Z1 + ") нүктесін аламыз. Ол жазықтықта жатыр, сондықтан теңдеуді қанағаттандырады.", m: eq(A_ + X1 + " + " + B_ + Y1 + " + " + C_ + Z1 + " + " + D_, "0"), th: "def"},
      {t: d_ + " — " + M1M + " векторының нормальға түсірілген проекциясының ұзындығы.", m: eq(d_, fr(abs(n_ + DOT + M1M), abs(n_))), th: "proj"},
      {t: "Скаляр көбейтіндіні координаталармен жазамыз. " + eq("−" + A_ + X1 + " − " + B_ + Y1 + " − " + C_ + Z1, D_) + " болғандықтан:", m: eq(n_ + DOT + M1M, A_ + "(" + X0 + " − " + X1 + ") + " + B_ + "(" + Y0 + " − " + Y1 + ") + " + C_ + "(" + Z0 + " − " + Z1 + ")", A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_), th: "dotc"},
      {t: "Нормальдың ұзындығы — " + eq(abs(n_), NL) + ". Нәтижесінде:", m: eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_), NL)), th: "vlen"}
    ],
    ex: {q: "M(1; 2; 3) нүктесінен " + lin3([2, -1, 2], 3) + " жазықтығына дейінгі қашықтық қанша?", a: eq(d_, fr("|2·1 − 2 + 2·3 + 3|", sq("4 + 1 + 4")), fr("9", "3"), "3")},
    wrongs: [eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_), n2(A_) + " + " + n2(B_) + " + " + n2(C_))), eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0), NL)),
      eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_), sq(n2(X0) + " + " + n2(Y0) + " + " + n2(Z0)))), eq(d_, abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D_))],
    gen(){
      const r = Math.random();
      if(r < .72){
        const t = pick(NT), c = sh3(t), L0 = t[3], O = r < .14;
        let p, D, d;
        do { p = O ? [0, 0, 0] : P3(); d = rnd(1, 6); D = (Math.random() < .5 ? -1 : 1) * d * L0 - dot3(c, p); } while(!D || Math.abs(D) > 60);
        const v0 = dot3(c, p) + D;
        return {labels: {M: O ? "O(0; 0; 0)" : "M" + pt(...p), d: "?"}, step: 1, data: (O ? "" : "M" + pt(...p) + ", ") + lin3(c, D),
          q: (O ? "Координаталар басынан" : "M нүктесінен") + " жазықтыққа дейінгі қашықтықты табыңыз.",
          ans: ans(d), wrong: [ans(d * L0), ans(d + 1), ans(d > 1 ? d - 1 : d + 2)],
          work: eq(d_, fr(abs(O ? nm(D) : dsum(c, p) + sgn(D)), sqs(c)), fr(Math.abs(v0), L0), d)};
      }
      /* жазықтықта: нүктеден түзуге дейін */
      const [aa, bb, L0] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), [a, b] = signs([aa, bb]);
      let p, c, d;
      do { p = [rnd(-4, 4), rnd(-4, 4)]; d = rnd(1, 4); c = (Math.random() < .5 ? -1 : 1) * d * L0 - (a * p[0] + b * p[1]); } while(!c || Math.abs(c) > 60);
      return {labels: {two: [a, b, c], p, M: "M" + pt(...p), d: "?"}, step: 1, data: "M" + pt(...p) + ", " + lin3([a, b, 0], c), q: "M нүктесінен түзуге дейінгі қашықтықты табыңыз.",
        ans: ans(d), wrong: [ans(d * L0), ans(d + 1), ans(d > 1 ? d - 1 : d + 2)],
        work: eq(d_, fr(abs(mn(a) + "·" + mn(p[0]) + " + " + mn(b) + "·" + mn(p[1]) + sgn(c)), sq(n2(mn(a)) + " + " + n2(mn(b)))), fr(d * L0, L0), d)};
    },
    play: {
      hint: "M нүктесін жоғары-төмен жылжыт: модульдің ішіндегі сан таңбасын ауыстырады, ал қашықтық әрдайым оң.",
      p: {z: 4}, sl: [{k: "z", min: -3, max: 5, lab: "z₀"}],
      draw: p => pdPlay((2 * p.z - 2) / 3),
      out: p => { const v0 = 2 * p.z - 2; return eq(d_, fr("|2 + 2·1 + 2·" + mn(p.z) + " − 6|", sq("1 + 4 + 4")), fr(Math.abs(v0), "3")) + " " + approx(Math.abs(v0) / 3)
        + `<span class="pn">M(2; 1; ${nm(p.z)}), ${lin3([1, 2, 2], -6)}: ${v0 > 0 ? "нүкте жазықтықтың үстінде" : v0 < 0 ? "нүкте жазықтықтың астында — модульдің ішіндегі сан теріс" : "нүкте жазықтықта жатыр"}</span>`; }
    }
  },
  {
    id: "icpt", lvl: 1, parent: "pln", name: "Кесінділер бойынша теңдеу", sub: "жазықтық", kind: "icpt", cardStep: 2,
    f: eq(fr(x_, ca) + " + " + fr(y_, cb) + " + " + fr(z_, cc), "1"), f2: "осьтерді " + nb("(" + ca + "; 0; 0)") + ", " + nb("(0; " + cb + "; 0)") + ", " + nb("(0; 0; " + cc + ")") + " нүктелерінде қияды",
    why: "Жазықтық осьтерді (a; 0; 0), (0; b; 0), (0; 0; c) нүктелерінде қияды. Оларды Ax + By + Cz + D = 0 теңдеуіне қойсақ, A = −D/a, B = −D/b, C = −D/c. Теңдеуді −D-ға бөлсек — кесінділер бойынша теңдеу.",
    steps: [
      {t: "Жазықтық координаталар осьтерін үш нүктеде қияды: (" + ca + "; 0; 0), (0; " + cb + "; 0), (0; 0; " + cc + "). " + ca + ", " + cb + ", " + cc + " — осьтерден қиятын кесінділері.", m: ""},
      {t: "(" + ca + "; 0; 0) нүктесін жалпы теңдеуге қоямыз: " + eq(A_ + ca + " + " + D_, "0") + ". Қалған екі нүкте де солай.", m: eq(A_, "−" + fr(D_, ca)) + ",&nbsp; " + eq(B_, "−" + fr(D_, cb)) + ",&nbsp; " + eq(C_, "−" + fr(D_, cc)), th: "sub"},
      {t: "Теңдеуге қойып, барлық мүшені −" + D_ + "-ға бөлеміз.", m: eq(fr(x_, ca) + " + " + fr(y_, cb) + " + " + fr(z_, cc), "1"), th: "alg"}
    ],
    ex: {q: "Жазықтық осьтерден 2, 3 және 6 кесінділерін қияды. Оның теңдеуі қандай?", a: eq(fr(x_, "2") + " + " + fr(y_, "3") + " + " + fr(z_, "6"), "1") + "; " + lin3([3, 2, 1], -6)},
    wrongs: [eq(fr(x_, ca) + " + " + fr(y_, cb) + " + " + fr(z_, cc), "0"), eq(ca + x_ + " + " + cb + y_ + " + " + cc + z_, "1"), eq(fr(ca, x_) + " + " + fr(cb, y_) + " + " + fr(cc, z_), "1"), eq(fr(x_ + " + " + y_ + " + " + z_, ca + " + " + cb + " + " + cc), "1")],
    gen(){
      const r = Math.random(), gcd = (p, q) => q ? gcd(q, p % q) : p, lcm = (p, q) => p / gcd(p, q) * q;
      const eqOf = (a, b, c) => { const L0 = lcm(lcm(a, b), c), s = Math.random() < .25 ? -1 : 1; return [[s * L0 / a, s * L0 / b, s * L0 / c], -s * L0]; };
      if(r < .6){
        const a = rnd(1, 6), b = rnd(1, 6), c = rnd(1, 6), [cf, D] = eqOf(a, b, c), i = rnd(0, 2), k = [a, b, c][i];
        return {labels: {abc: [a, b, c], l: ["a", "b", "c"].map((s, j) => j === i ? "?" : s)}, step: 2, data: lin3(cf, D), q: "Жазықтық O" + XYZ[i] + " осін қай нүктеде қияды? Сол кесіндінің ұзындығын табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(cf[i]) !== k ? Math.abs(cf[i]) : k + 2), ans(Math.abs(D) !== k ? Math.abs(D) : k + 1), ans(k + 1)],
          work: "O" + XYZ[i] + " осінде қалған координаталар 0: " + eq(nm(cf[i]) + XYZ[i] + sgn(D), "0") + " ⇒ " + eq(XYZ[i], k)};
      }
      let a, b, c;
      do { a = rnd(1, 6); b = rnd(1, 6); c = rnd(1, 6); } while((a * b * c) % 6);
      const [cf, D] = eqOf(a, b, c), V = a * b * c / 6;
      return {labels: {abc: [a, b, c], l: ["a", "b", "c"]}, step: 2, data: lin3(cf, D), q: "Жазықтық пен үш координаталық жазықтық шектеген пирамиданың көлемін табыңыз.",
        ans: ans(V), wrong: [ans(V * 3), ans(V * 6), ans(V + 1)], work: "кесінділер: " + a + ", " + b + ", " + c + "; " + eq(V_, fr("1", "3") + DOT + fr(a + DOT + b, "2") + DOT + c, V)};
    },
    play: {
      hint: "Кесінділерді өзгертіп көр: теңдеудің бөлімдері — осьтерден қиятын кесінділер.",
      p: {a: 3, b: 4, c: 3}, sl: [{k: "a", min: 1, max: 6, lab: "a"}, {k: "b", min: 1, max: 6, lab: "b"}, {k: "c", min: 1, max: 6, lab: "c"}],
      draw: p => FIG.icpt({abc: [p.a, p.b, p.c], l: [String(p.a), String(p.b), String(p.c)]}),
      out: p => eq(fr(x_, p.a) + " + " + fr(y_, p.b) + " + " + fr(z_, p.c), "1") + `<span class="pn">пирамиданың көлемі: ${eq(V_, fr(p.a + "·" + p.b + "·" + p.c, "6"))} ${approx(p.a * p.b * p.c / 6)}</span>`
    }
  },
  {
    id: "pang", lvl: 1, parent: "pln", name: "Жазықтықтардың арасындағы бұрыш", kind: "pang", cardStep: 2,
    f: eq(COS + ph, fr(abs(N1 + DOT + N2), abs(N1) + DOT + abs(N2))), f2: eq(N1 + DOT + N2, A1 + A2 + " + " + B1 + B2 + " + " + C1 + C2),
    why: "Нормальдар жазықтықтарға перпендикуляр, сондықтан олардың арасындағы бұрыш жазықтықтардың бұрышына тең не оны 180°-қа толықтырады. Жазықтықтардың бұрышы 90°-тан аспайды — косинустың модулін аламыз.",
    steps: [
      {t: "Екі жазықтық " + ph + " бұрышпен қиылысады. Бұрыш қиылысу сызығына перпендикуляр қимада өлшенеді.", m: ""},
      {t: "Әр жазықтыққа нормаль жүргіземіз: " + N1 + "(" + A1 + "; " + B1 + "; " + C1 + ") және " + N2 + "(" + A2 + "; " + B2 + "; " + C2 + ").", m: ""},
      {t: N2 + "-ні " + N1 + "-дің басына көшіреміз. Бұрыштың қабырғалары перпендикуляр, сондықтан нормальдардың арасындағы бұрыш та " + ph + " (немесе 180° − " + ph + ").", m: "(" + N1 + ", " + N2 + ") = " + ph + " немесе 180° − " + ph, th: "perps"},
      {t: "Векторлардың арасындағы бұрыштың косинусы:", m: eq(COS + "(" + N1 + ", " + N2 + ")", fr(N1 + DOT + N2, abs(N1) + DOT + abs(N2))), th: "dot"},
      {t: "Жазықтықтардың бұрышы 90°-тан аспайды, ал " + eq(COS + "(180° − " + ph + ")", "−" + COS + ph) + ". Сондықтан модуль аламыз.", m: eq(COS + ph, fr(abs(N1 + DOT + N2), abs(N1) + DOT + abs(N2))), th: "supp"}
    ],
    ex: {q: lin3([1, 1, 0], -3) + " және " + lin3([0, 1, 1], 1) + " жазықтықтарының арасындағы бұрыш қанша?", a: eq(COS + ph, fr("|1·0 + 1·1 + 0·1|", sq("2") + DOT + sq("2")), HALF) + "; " + eq(ph, "60°")},
    wrongs: [eq(COS + ph, fr(abs(N1 + DOT + N2), abs(N1) + " + " + abs(N2))), eq(SIN + ph, fr(abs(N1 + DOT + N2), abs(N1) + DOT + abs(N2))), eq(COS + ph, abs(N1 + DOT + N2)), eq(COS + ph, fr(abs(N1) + DOT + abs(N2), abs(N1 + DOT + N2)))],
    gen(){
      const ang = pick([30, 45, 60, 60, 90]), FB = {30: [[2, 1, -1], [-1, 0, 1]], 45: [[1, -2, 2], [1, 0, 1]], 60: [[1, 0, -1], [-1, -1, 0]], 90: [[-1, 0, -1], [1, 0, -1]]};
      const [c1, c2] = findPair(vPl, vPl, (p, q) => { const d = dot3(p, q), P = dot3(p, p), Q = dot3(q, q); return d * d !== P * Q && niceCos(d, P, Q) === ang; }, FB[ang]);
      const P = dot3(c1, c1), Q = dot3(c2, c2), dt = dot3(c1, c2);
      return {labels: {ph: "?"}, step: 1, data: lin3(c1, nz0(-6, 6)) + ", " + lin3(c2, nz0(-6, 6)), q: "Жазықтықтардың арасындағы бұрышты табыңыз.",
        ans: ans(ang, "°"), wrong: angW(ang), work: eq(COS + ph, fr("|" + nm(dt) + "|", sq(P) + DOT + sq(Q)), TRIG[ang][0]) + " ⇒ " + eq(ph, ang + "°")};
    },
    play: {
      hint: "Бұрышты өзгертіп көр: нормальдардың арасындағы бұрыш та өзгереді. 90°-тан асса, жазықтықтардың бұрышы — 180° − φ.",
      p: {f: 55}, sl: [{k: "f", min: 30, max: 150, step: 5, lab: "φ"}],
      draw: p => pangG(p.f, {}, true),
      out: p => { const w = Math.min(p.f, 180 - p.f); return "(" + N1 + ", " + N2 + ") = " + p.f + "°" + `<span class="pn">жазықтықтардың бұрышы — ${w}°: ${eq(COS + w + "°", "|" + COS + p.f + "°|")} ${approx(Math.abs(Math.cos(p.f * D2R)))}</span>`; }
    }
  },
  {
    id: "lang", lvl: 1, parent: "lin", name: "Түзулердің арасындағы бұрыш", sub: "кеңістікте", kind: "lang", cardStep: 3,
    f: eq(COS + ph, fr(abs(a_ + DOT + b_), abs(a_) + DOT + abs(b_))), f2: eq(a_ + DOT + b_, a1 + b1 + " + " + a2 + b2 + " + " + a3 + b3),
    why: "Түзулердің арасындағы бұрыш — бағыттаушы векторларының арасындағы бұрыш не оны 180°-қа толықтыратын бұрыш. Түзулердің бұрышы 90°-тан аспайды, сондықтан косинустың модулі алынады. Айқас түзулерде біреуін өзіне параллель жылжытамыз.",
    steps: [
      {t: "Екі түзудің бағыттаушы векторлары — " + a_ + "(" + a1 + "; " + a2 + "; " + a3 + ") және " + b_ + "(" + b1 + "; " + b2 + "; " + b3 + "). Түзулер қиылыспауы да мүмкін (айқас түзулер).", m: ""},
      {t: "Екінші түзуді өзіне параллель жылжытып, біріншісімен қиылыстырамыз. Бұрыш өзгермейді.", m: "", th: "def"},
      {t: "Бұрыш — " + a_ + " мен " + b_ + " векторларының арасындағы бұрыш немесе 180° − сол бұрыш.", m: eq(COS + "(" + a_ + ", " + b_ + ")", fr(a_ + DOT + b_, abs(a_) + DOT + abs(b_))), th: "dot"},
      {t: "Түзулердің бұрышы 90°-тан аспайды, ал " + eq(COS + "(180° − " + ph + ")", "−" + COS + ph) + ". Модуль аламыз.", m: eq(COS + ph, fr(abs(a_ + DOT + b_), abs(a_) + DOT + abs(b_))), th: "supp"}
    ],
    ex: {q: canon([1, -2, 0], [1, 2, -1]) + " және " + canon([0, 3, -1], [2, 1, 1]) + " түзулерінің арасындағы бұрыш қанша?", a: eq(COS + ph, fr("|1·2 + 2·1 + (−1)·1|", sq("6") + DOT + sq("6")), fr("3", "6"), HALF) + "; " + eq(ph, "60°")},
    wrongs: [eq(COS + ph, fr(abs(a_ + DOT + b_), abs(a_) + " + " + abs(b_))), eq(SIN + ph, fr(abs(a_ + DOT + b_), abs(a_) + DOT + abs(b_))), eq(COS + ph, fr(abs(a_) + DOT + abs(b_), abs(a_ + DOT + b_))), eq(COS + ph, abs(a_ + DOT + b_))],
    gen(){
      /* бөлімдері нөлсіз бүтін векторларда 30° кездеспейді, 45° — сирек (−4…4) */
      const ang = pick([45, 60, 60, 90, 90]), m = ang === 45 ? 4 : 3, FB = {45: [[1, 4, 1], [2, 2, -1]], 60: [[2, 1, 1], [-1, 1, -2]], 90: [[-1, 1, -1], [-2, -1, 1]]};
      const [e1, e2] = findPair(() => vLn(m), () => vLn(m), (p, q) => { const d = dot3(p, q), P = dot3(p, p), Q = dot3(q, q); return d * d !== P * Q && niceCos(d, P, Q) === ang; }, FB[ang]);
      const P = dot3(e1, e1), Q = dot3(e2, e2), dt = dot3(e1, e2);
      return {labels: {ph: "?"}, step: 3, data: canon(P3(), e1) + ", " + canon(P3(), e2), q: "Түзулердің арасындағы бұрышты табыңыз.",
        ans: ans(ang, "°"), wrong: angW(ang), work: a_ + pt(...e1) + ", " + b_ + pt(...e2) + "; " + eq(COS + ph, fr("|" + nm(dt) + "|", sq(P) + DOT + sq(Q)), TRIG[ang][0]) + " ⇒ " + eq(ph, ang + "°")};
    },
    play: {
      hint: "b векторын бұрып көр: векторлардың арасындағы бұрыш 180°-қа дейін өседі, ал түзулердің бұрышы 90°-тан аспайды.",
      p: {t: 60}, sl: [{k: "t", min: 30, max: 150, step: 15, lab: "θ"}],
      draw: p => langPlay(p.t),
      out: p => { const w = Math.min(p.t, 180 - p.t); return "(" + a_ + ", " + b_ + ") = " + p.t + "°" + `<span class="pn">түзулердің бұрышы ${ph} = ${w}°: ${eq(COS + ph, "|" + COS + p.t + "°|")} ${approx(Math.abs(Math.cos(p.t * D2R)))}</span>`; }
    }
  },
  {
    id: "ppd", lvl: 2, parent: "pdist", name: "Параллель жазықтықтардың арақашықтығы", kind: "ppd", cardStep: 3,
    f: eq(d_, fr(abs(D1 + " − " + D2), NL)), f2: A_ + ", " + B_ + ", " + C_ + " — екі теңдеуде бірдей болуы керек",
    why: "Бірінші жазықтықтан кез келген нүкте алып, одан екінші жазықтыққа дейінгі қашықтықты табамыз. Ол нүктеде Ax₀ + By₀ + Cz₀ = −D₁, сондықтан алымы |D₂ − D₁| болады.",
    steps: [
      {t: GEN(D1) + " және " + GEN(D2) + " — параллель жазықтықтар: нормальдары бірдей, " + n_ + ABC + ".", m: ""},
      {t: "Бірінші жазықтықтан кез келген M" + XYZ0 + " нүктесін аламыз. Ол жазықтықта жатыр:", m: eq(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0, "−" + D1), th: "def"},
      {t: "Жазықтықтардың арақашықтығы — M-нен екінші жазықтыққа дейінгі қашықтық.", m: eq(d_, fr(abs(A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " + " + D2), NL)), th: "pdist"},
      {t: "Алымдағы " + A_ + X0 + " + " + B_ + Y0 + " + " + C_ + Z0 + " орнына −" + D1 + " қоямыз. M-ді қайда алсақ та, нәтиже бірдей.", m: eq(d_, fr(abs(D1 + " − " + D2), NL)), th: "sub"}
    ],
    ex: {q: lin3([2, -1, 2], 5) + " және " + lin3([2, -1, 2], -7) + " жазықтықтарының арақашықтығы қанша?", a: eq(d_, fr("|5 − (−7)|", sq("4 + 1 + 4")), fr("12", "3"), "4")},
    wrongs: [eq(d_, fr(abs(D1 + " + " + D2), NL)), eq(d_, fr(abs(D1 + " − " + D2), n2(A_) + " + " + n2(B_) + " + " + n2(C_))), eq(d_, abs(D1 + " − " + D2)), eq(d_, fr(D1 + DOT + D2, NL))],
    gen(){
      /* кейде екінші теңдеу 2-ге көбейтілген: алдымен коэффициенттерді теңестіру керек */
      const t = pick(NT), c = sh3(t), L0 = t[3], d = rnd(1, Math.max(1, Math.min(5, Math.floor(36 / L0)))), m = Math.random() < .3 ? 2 : 1;
      let D1v, D2v;
      do { D1v = nz0(-15, 15); D2v = D1v + (Math.random() < .5 ? -1 : 1) * d * L0; } while(!D2v || Math.abs(D2v) > 40);
      const raw = Math.abs(D1v - m * D2v) / L0;
      return {labels: {d: "?"}, step: 3, data: lin3(c, D1v) + ", " + lin3(c.map(x => m * x), m * D2v), q: "Параллель жазықтықтардың арақашықтығын табыңыз.",
        ans: ans(d), wrong: [ans(m > 1 && Number.isInteger(raw) && raw && raw !== d ? raw : d * L0), ans(d + 1), ans(d > 1 ? d - 1 : d + 2)],
        work: (m > 1 ? "екінші теңдеуді 2-ге бөлеміз: " + lin3(c, D2v) + "; " : "") + eq(d_, fr("|" + nm(D1v) + " − " + mn(D2v) + "|", sqs(c)), fr(d * L0, L0), d)};
    },
    play: {
      hint: "Екінші жазықтықтың бос мүшесін өзгертіп көр: D₂ = D₁ болғанда жазықтықтар беттеседі.",
      p: {D: -6}, sl: [{k: "D", min: -9, max: 15, step: 3, lab: "D₂"}],
      draw: p => ppdPlay((p.D - 3) / 3),
      out: p => eq(d_, fr("|3 − " + mn(p.D) + "|", sq("4 + 1 + 4")), fr(Math.abs(3 - p.D), "3"), Math.abs(3 - p.D) / 3) + `<span class="pn">${lin3([2, -1, 2], 3)} және ${lin3([2, -1, 2], p.D)}${p.D === 3 ? " — бір жазықтық" : ""}</span>`
    }
  },
  {
    id: "ppar", lvl: 2, parent: "pang", name: "Параллельдік пен перпендикулярлық", sub: "жазықтықтар", kind: "ppar", cardStep: 2,
    f: al + " ∥ " + be + " ⇔ " + eq(fr(A1, A2), fr(B1, B2), fr(C1, C2)) + " ≠ " + fr(D1, D2), f2: al + " ⊥ " + be + " ⇔ " + eq(A1 + A2 + " + " + B1 + B2 + " + " + C1 + C2, "0"),
    why: "Параллель жазықтықтардың нормальдары коллинеар — координаталары пропорционал (D-лар да сол қатынаста болса, жазықтықтар беттеседі). Перпендикуляр жазықтықтардың нормальдары перпендикуляр — скаляр көбейтіндісі нөл.",
    steps: [
      {t: "Екі жазықтық: нормальдары " + N1 + "(" + A1 + "; " + B1 + "; " + C1 + ") және " + N2 + "(" + A2 + "; " + B2 + "; " + C2 + ").", m: ""},
      {t: "Жазықтықтар параллель болса, нормальдары коллинеар — координаталары пропорционал.", m: eq(fr(A1, A2), fr(B1, B2), fr(C1, C2)), th: "coll"},
      {t: D1 + " мен " + D2 + " да сол қатынаста болса, бір теңдеу екіншісін санға көбейткеннен шығады — жазықтықтар беттеседі. Параллель жазықтықтарда бұл қатынас басқа.", m: eq(fr(A1, A2), fr(B1, B2), fr(C1, C2), fr(D1, D2)) + " ⇒ беттеседі", th: "alg"},
      {t: "Жазықтықтар перпендикуляр болса, нормальдары да перпендикуляр — скаляр көбейтінді нөлге тең.", m: eq(A1 + A2 + " + " + B1 + B2 + " + " + C1 + C2, "0"), th: "perp"}
    ],
    ex: {q: lin3([2, -3, 1], -1) + " және " + lin3([4, k_, 2], 5) + " жазықтықтары параллель. " + k_ + " неге тең?", a: eq(fr("2", "4"), fr("−3", k_), fr("1", "2")) + " ⇒ " + eq(k_, "−6")},
    wrongs: [al + " ∥ " + be + " ⇔ " + eq(A1 + A2 + " + " + B1 + B2 + " + " + C1 + C2, "0"), al + " ∥ " + be + " ⇔ " + eq(A1 + " + " + A2, B1 + " + " + B2, C1 + " + " + C2), al + " ∥ " + be + " ⇔ " + eq(A1 + A2, B1 + B2, C1 + C2), al + " ⊥ " + be + " ⇔ " + eq(fr(A1, A2), fr(B1, B2), fr(C1, C2))],
    gen(){
      const r = Math.random(), wr = k => [ans(k + 1), ans(2 * k), ans(k > 2 ? k - 1 : k + 3)];
      if(r < .45 || r >= .85){
        /* параллель (k — коэффициент) немесе беттеседі (k — бос мүше) */
        const same = r >= .85;
        let c1, D1v, m, j, c2, D2v, k;
        do { c1 = [nz0(-4, 4), nz0(-4, 4), nz0(-4, 4)]; D1v = nz0(-6, 6); m = pick([2, 3, -2, -1]); c2 = c1.map(x => m * x); j = same ? 3 : rnd(0, 2); D2v = same ? m * D1v : nz0(-9, 9); k = same ? D2v : c2[j]; } while(k < 1 || (!same && D2v === m * D1v));
        const shown = c2.map((x, i) => i === j ? k_ : x), i0 = (j + 1) % 3;
        return {labels: {}, step: same ? 3 : 2, data: lin3(c1, D1v) + ", " + lin3(shown, same ? k_ : D2v), q: "Жазықтықтар " + (same ? "беттеседі" : "параллель") + ". " + k_ + "-ны табыңыз.",
          ans: ans(k), wrong: wr(k), work: "қатынас: " + eq(fr(nm(c2[i0]), nm(c1[i0])), nm(m)) + " ⇒ " + eq(k_, nm(m) + "·" + mn(same ? D1v : c1[j]), k)};
      }
      let c1, c2, j, k;
      do { c1 = vPl(); c2 = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; j = rnd(0, 2); const S0 = dot3(c1, c2) - c1[j] * c2[j]; k = c1[j] ? -S0 / c1[j] : 0; } while(!(Number.isInteger(k) && k >= 1 && k <= 20) || cnt(c2) < 1);
      c2[j] = k;
      const shown = c2.map((x, i) => i === j ? k_ : x), terms = c1.map((x, i) => mn(x) + "·" + (i === j ? k_ : mn(c2[i]))).join(" + ");
      return {labels: {}, step: 4, data: lin3(c1, nz0(-6, 6)) + ", " + lin3(shown, nz0(-6, 6)), q: "Жазықтықтар перпендикуляр. " + k_ + "-ны табыңыз.",
        ans: ans(k), wrong: wr(k), work: eq(terms, "0") + " ⇒ " + eq(k_, k)};
    }
  },
  {
    id: "proj", lvl: 2, parent: "pang", name: "Проекцияның ауданы", sub: "ортогональ", kind: "proj", cardStep: 1,
    f: eq(sb("S", "пр"), S_ + DOT + COS + ph), f2: ph + " — жазықтықтар арасындағы бұрыш",
    qf: eq(sb("S", "пр"), S_ + DOT + COS + ph),
    why: "Жазықтықтардың қиылысу сызығына параллель кесінділер проекцияда өзгермейді, ал оған перпендикуляр кесінділер cos φ есе қысқарады. Сондықтан аудан да cos φ есе кішірейеді.",
    steps: [
      {t: "Ауданы " + S_ + " жазық фигура " + al + " жазықтығында жатыр. Оның әр нүктесінен " + be + " жазықтығына перпендикуляр түсіреміз — ортогональ проекция шығады. Жазықтықтардың арасындағы бұрыш — " + ph + ".", m: ""},
      {t: "Алдымен тіктөртбұрышты алайық: " + ca + " қабырғасы жазықтықтардың қиылысу сызығының бойында. Ол проекцияда өзгермейді.", m: eq(sb("a", "пр"), ca)},
      {t: cb + " қабырғасы қиылысу сызығына перпендикуляр. Ол, оның проекциясы және түсірілген перпендикуляр — тікбұрышты үшбұрыш, " + ph + " — сүйір бұрышы.", m: eq(sb("b", "пр"), cb + DOT + COS + ph), th: "trig"},
      {t: "Проекция да тіктөртбұрыш:", m: eq(sb("S", "пр"), ca + DOT + cb + DOT + COS + ph, S_ + DOT + COS + ph), th: "rect"},
      {t: "Кез келген фигураны қиылысу сызығына параллель жіңішке жолақтарға бөлеміз. Әр жолақ — тіктөртбұрышқа жуық, оның ауданы " + COS + ph + " есе кішірейеді. Олардың қосындысы да.", m: eq(sb("S", "пр"), S_ + DOT + COS + ph), th: "add"}
    ],
    ex: {q: "Ауданы 30 үшбұрыш жазықтықпен 60° бұрыш жасайды. Оның осы жазықтыққа проекциясының ауданы қанша?", a: eq(sb("S", "пр"), "30·" + COS + "60°", "30·" + HALF, "15")},
    wrongs: [eq(sb("S", "пр"), S_ + DOT + SIN + ph), eq(sb("S", "пр"), fr(S_, COS + ph)), eq(sb("S", "пр"), S_ + DOT + sup(fn("cos"), 2) + ph), eq(sb("S", "пр"), HALF + S_ + DOT + COS + ph)],
    gen(){
      const r = Math.random(), SP = sb("S", "пр"), cs = {30: [fr(sq("3"), "2"), "√3"], 45: [fr(sq("2"), "2"), "√2"], 60: [HALF, ""]};
      if(r < .4){
        const f = pick([60, 60, 45, 30]), Sv = 2 * rnd(3, 24), k = Sv / 2, [ct, u] = cs[f];
        return {labels: {S: Sv, Sp: "?", ph: f + "°"}, step: 1, data: `фигураның ауданы ${S_} = ${Sv}, ${ph} = ${f}°`, q: "Фигураның проекциясының ауданын табыңыз.",
          ans: ans(k, u), wrong: [ans(Sv), ans(k, u === "√3" ? "" : "√3"), ans(Sv, u || "√3")], work: eq(SP, Sv + "·" + COS + f + "°", Sv + "·" + ct, fmtAns(ans(k, u)))};
      }
      if(r < .6){
        const Sp = rnd(3, 24);
        return {labels: {S: "?", Sp, ph: "60°"}, step: 1, data: `проекциясының ауданы ${SP} = ${Sp}, ${ph} = 60°`, q: "Фигураның ауданын табыңыз.",
          ans: ans(2 * Sp), wrong: [ans(Sp), ans(Sp, "√3"), ans(4 * Sp)], work: eq(S_, fr(SP, COS + ph), fr(Sp, HALF), 2 * Sp)};
      }
      if(r < .8){
        const a = pick([4, 8, 12]), k = 3 * a * a / 8;
        return {labels: {S: "", Sp: "?", ph: "30°"}, step: 1, data: `қабырғасы ${a} тең қабырғалы үшбұрыш, ${ph} = 30°`, q: "Үшбұрыштың проекциясының ауданын табыңыз.",
          ans: ans(k), wrong: [ans(a * a / 4, "√3"), ans(a * a / 8, "√3"), ans(2 * k)], work: eq(S_, fr(sup(a, 2) + sq("3"), "4"), fmtAns(ans(a * a / 4, "√3"))) + "; " + eq(SP, fmtAns(ans(a * a / 4, "√3")) + "·" + fr(sq("3"), "2"), k)};
      }
      const f = pick([60, 45]), a = 2 * rnd(2, 7), k = a * a / 2, [ct, u] = cs[f];
      return {labels: {S: "", Sp: "?", ph: f + "°"}, step: 1, data: `қабырғасы ${a} шаршы, ${ph} = ${f}°`, q: "Шаршының проекциясының ауданын табыңыз.",
        ans: ans(k, u), wrong: [ans(a * a), ans(k, u ? "" : "√2"), ans(a * a, "√2")], work: eq(SP, sup(a, 2) + "·" + COS + f + "°", a * a + "·" + ct, fmtAns(ans(k, u)))};
    },
    play: {
      hint: "Жазықтықты көтеріп көр: a өзгермейді, b-ның проекциясы қысқарады, проекцияның ауданы S·cos φ болады.",
      p: {f: 50}, sl: [{k: "f", min: 40, max: 90, step: 5, lab: "φ"}],
      draw: p => projG(p.f, {}, true),
      out: p => eq(S_, "4·5", "20") + ",&nbsp; " + eq(sb("S", "пр"), "20·" + COS + p.f + "°") + " " + approx(20 * Math.cos(p.f * D2R), 1)
    }
  },
  {
    id: "lpang", lvl: 2, parent: "lang", name: "Түзу мен жазықтықтың арасындағы бұрыш", kind: "lpang", cardStep: 2,
    f: eq(SIN + ph, fr(abs(a_ + DOT + n_), abs(a_) + DOT + abs(n_))), f2: a_ + " — түзудің бағыттаушы векторы, " + n_ + " — жазықтықтың нормалі",
    why: "Түзу мен нормальдың арасындағы бұрыш 90° − φ. cos(90° − φ) = sin φ, сондықтан түзулердің бұрышының формуласында косинустың орнына синус тұрады.",
    steps: [
      {t: "Түзу жазықтықты O нүктесінде қияды. " + ph + " — түзу мен оның жазықтыққа проекциясының арасындағы бұрыш.", m: ""},
      {t: "O нүктесінде жазықтыққа нормаль " + n_ + " жүргіземіз. Түзу мен нормальдың арасындағы бұрыш:", m: eq(ps, "90° − " + ph), th: "comp"},
      {t: ps + " — бағыттаушы векторлары " + a_ + " мен " + n_ + " болатын екі түзудің арасындағы бұрыш.", m: eq(COS + ps, fr(abs(a_ + DOT + n_), abs(a_) + DOT + abs(n_))), th: "lang"},
      {t: eq(COS + "(90° − " + ph + ")", SIN + ph) + ", сондықтан:", m: eq(SIN + ph, fr(abs(a_ + DOT + n_), abs(a_) + DOT + abs(n_))), th: "cof"}
    ],
    ex: {q: canon([1, -1, 0], [2, 1, 1]) + " түзуі мен " + lin3([1, 2, -1], 3) + " жазықтығының арасындағы бұрыш қанша?", a: eq(SIN + ph, fr("|2·1 + 1·2 + 1·(−1)|", sq("6") + DOT + sq("6")), HALF) + "; " + eq(ph, "30°")},
    wrongs: [eq(COS + ph, fr(abs(a_ + DOT + n_), abs(a_) + DOT + abs(n_))), eq(SIN + ph, fr(abs(a_ + DOT + n_), abs(a_) + " + " + abs(n_))), eq(fn("tg") + " " + ph, fr(abs(a_ + DOT + n_), abs(a_) + DOT + abs(n_))), eq(SIN + ph, fr(abs(a_) + DOT + abs(n_), abs(a_ + DOT + n_)))],
    gen(){
      const ang = pick([30, 45, 60, 90]), FB = {30: [[-1, 2, -1], [-2, 1, 1]], 45: [[-2, 2, 1], [0, 1, 1]], 60: [[1, -2, -1], [0, 1, 1]], 90: [[1, -1, 1], [1, -1, 1]]};
      const [e, c] = findPair(() => vLn(3), vPl, (p, q) => niceSin(dot3(p, q), dot3(p, p), dot3(q, q)) === ang, FB[ang]);
      const P = dot3(e, e), Q = dot3(c, c), dt = dot3(e, c);
      return {labels: {ph: "?"}, step: 1, data: canon(P3(), e) + ", " + lin3(c, nz0(-6, 6)), q: "Түзу мен жазықтықтың арасындағы бұрышты табыңыз.",
        ans: ans(ang, "°"), wrong: angW(ang, 90 - ang), work: a_ + pt(...e) + ", " + n_ + pt(...c) + "; " + eq(SIN + ph, fr("|" + nm(dt) + "|", sq(P) + DOT + sq(Q)), TRIG[ang][1]) + " ⇒ " + eq(ph, ang + "°")};
    },
    play: {
      hint: "Түзуді еңкейтіп көр: түзу мен нормальдың арасындағы бұрыш әрдайым 90° − φ.",
      p: {f: 50}, sl: [{k: "f", min: 20, max: 90, step: 5, lab: "φ"}],
      draw: p => lpG(p.f, {}, true),
      out: p => eq(ps, "90° − " + p.f + "°", (90 - p.f) + "°") + `<span class="pn">${eq(SIN + p.f + "°", COS + (90 - p.f) + "°")} ${approx(Math.sin(p.f * D2R))}</span>`
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18.5 8 13h13l-5 5.5z"/><path d="M12 15.8V4"/><path d="M9.6 6.4 12 4l2.4 2.4"/></svg>`;
TOPICS.push({id: "sp", name: "Кеңістік", icon: ICON, eyebrow: "Аналитикалық геометрия · Кеңістіктегі жазықтық пен түзу", sym: "", F: SP_F,
   lead: n => `${n} формула екі түбірден — жазықтық пен түзудің теңдеулерінен шығады. Екеуі де векторлардан туады: нормаль мен бағыттаушы вектор.`,
   ask: "Формуласы қандай?", qPick: "Бұл есепке қай формула керек?", qFind: "Табыңыз.",
   root: "pln", rootBtn: "Жазықтықтан бастау",
   ABL: {pln: "Жазықтықтың теңдеуінен", lin: "Түзудің теңдеуінен", pdist: "Нүктеден жазықтыққа дейінгі қашықтықтан", pang: "Жазықтықтардың бұрышынан", lang: "Түзулердің бұрышынан"},
   LVL: ["Екі түбір", "Жазықтық пен түзуден шығады", "Қашықтық пен бұрыштардан шығады"]});
}
