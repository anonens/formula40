"use strict";
/* =====================================================================
   ТАҚЫРЫП: ҮШБҰРЫШ — 11 формула, екі түбір: Пифагор теоремасы және ұқсастық.
   Пифагор → биіктік (тікбұрышты), косинустар теоремасы → медиана, Герон → параллелограмм;
   ұқсастық → синус/косинус → синустар теоремасы; орта сызық → трапецияның орта сызығы
   ===================================================================== */
{
const a_ = v("a"), b_ = v("b"), c_ = v("c"), h_ = v("h"), k_ = v("k"), p_ = v("p"), R_ = v("R"), m_ = v("m");
const al = v("α"), be = v("β"), ga = v("γ"), ph = v("φ");
const q2 = x => sup(v(x), 2), n2 = x => sup(x, 2);
const SIN = x => fn("sin") + x, COS = x => fn("cos") + x, TG = x => fn("tg") + x;
const ac = sb("a", "c"), bc = sb("b", "c"), mc = sb("m", "c"), d1 = sb("d", "1"), d2 = sb("d", "2"), S1 = sb("S", "1"), S2 = sb("S", "2");
const dd = x => x.toFixed(2).replace(".", ",");
const AB2 = q2("a") + " + " + q2("b");

/* ---------- бүтін жауап беретін үштіктер (жүктелгенде есептеледі) ---------- */
const PYT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [10, 24, 26], [12, 35, 37], [9, 40, 41]];
const COS60 = [], COS120 = [], MEDS = [], HERONS = [], PDIAG = [];
for(let a = 2; a <= 16; a++) for(let b = a + 1; b <= 16; b++){
  const c1 = Math.sqrt(a*a + b*b - a*b), c2 = Math.sqrt(a*a + b*b + a*b);
  if(Number.isInteger(c1)) COS60.push([a, b, c1]);
  if(Number.isInteger(c2)) COS120.push([a, b, c2]);
}
for(let a = 3; a <= 15; a++) for(let b = a; b <= 15; b++) for(let c = 2; c <= 16; c++){
  if(c >= a + b || b >= a + c) continue;
  const m = Math.sqrt((2*a*a + 2*b*b - c*c) / 4);
  if(Number.isInteger(m) && m > 0) MEDS.push([a, b, c, m]);
}
for(let a = 3; a <= 20; a++) for(let b = a; b <= 20; b++) for(let c = b; c <= 21 && c < a + b; c++){
  const S0 = Math.sqrt((a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c)) / 4;
  if(Number.isInteger(S0) && S0 > 0) HERONS.push([a, b, c, S0]);
}
for(let a = 3; a <= 12; a++) for(let b = a + 1; b <= 12; b++) for(let x = b - a + 1; x < a + b; x++){
  const y = Math.sqrt(2 * (a*a + b*b) - x*x);
  if(Number.isInteger(y) && y > x && y < a + b) PDIAG.push([a, b, x, y]);
}

/* ---------- суреттер ---------- */
Object.assign(FIG, {
  pyth(Lb){
    /* 1-қадам: тікбұрышты үшбұрыш */
    const C1 = [96, 162], A1 = [204, 162], B1 = [96, 81];
    let one = poly([C1, A1, B1], "sh") + ra(C1, [1, 0], [0, -1]);
    one += lab(84, 127, L(Lb, "a", "a"), {a: "end"}) + lab(150, 183, L(Lb, "b", "b")) + lab(158, 114, L(Lb, "c", "c"), {a: "start"});
    /* 2–4-қадам: қабырғасы a + b шаршының ішінде 4 бірдей үшбұрыш */
    const T = [[[80, 30], [140, 30], [80, 110]], [[220, 30], [220, 90], [140, 30]], [[220, 170], [160, 170], [220, 90]], [[80, 170], [80, 110], [160, 170]]];
    const D = [[0, 60], [0, 0], [-80, 0], [60, -80]];
    let sq = poly([[140, 30], [220, 90], [160, 170], [80, 110]], "hl", {"data-v": "2-2"}) + lab(150, 106, "c²", {v: "2-2"});
    sq += poly([[80, 30], [140, 30], [140, 90], [80, 90]], "sh2", {"data-v": "3"}) + poly([[140, 90], [220, 90], [220, 170], [140, 170]], "sh3", {"data-v": "3"});
    sq += lab(110, 66, "a²", {v: "3"}) + lab(180, 136, "b²", {v: "3"});
    T.forEach((t, i) => { sq += poly(t, "sh", {"data-tf": `1:translate(0px,0px)|3:translate(${D[i][0]}px,${D[i][1]}px)`}); });
    sq += path("M80 30 H220 V170 H80 Z", "ln");
    sq += lab(110, 22, "a", {sm: true}) + lab(180, 22, "b", {sm: true});
    sq += lab(72, 75, "b", {a: "end", sm: true, v: "2-2"}) + lab(72, 145, "a", {a: "end", sm: true, v: "2-2"});
    sq += lab(72, 65, "a", {a: "end", sm: true, v: "3"}) + lab(72, 135, "b", {a: "end", sm: true, v: "3"});
    return `<g data-v="1-1">${one}</g><g data-v="2">${sq}</g>`;
  },
  simt(Lb){
    const A1 = [22, 170], B1 = [102, 170], C1 = [58, 110], A2 = [130, 170], B2 = [290, 170], C2 = [202, 50];
    let g = poly([A2, B2, C2], "sh") + poly([A1, B1, C1], "sh2");
    g += lab(62, 189, L(Lb, "a1", "a_1"), {sm: true}) + lab(210, 189, L(Lb, "a2", "a_2"), {sm: true});
    g += lab(62, 160, L(Lb, "S1", ""), {sm: true}) + lab(202, 150, L(Lb, "S2", ""), {sm: true});
    g += seg(C1, [58, 170], "dash", {"data-v": "2"}) + seg(C2, [202, 170], "dash", {"data-v": "2"});
    g += lab(64, 150, "h_1", {a: "start", sm: true, v: "2-2"}) + lab(208, 118, "h_2", {a: "start", sm: true, v: "2-2"});
    /* 3-қадам: кіші үшбұрыштың 4 көшірмесі үлкенін дәл толтырады (k = 2, k² = 4) */
    const tr = (dx, dy) => poly([A1, B1, C1], "sh2", {"data-v": "3", "data-tf": `1:translate(0px,0px)|3:translate(${dx}px,${dy}px)`});
    g += tr(108, 0) + tr(188, 0) + tr(144, -60);
    g += poly([A1, B1, C1], "sh3", {"data-v": "3", "data-tf": "1:rotate(0deg)|3:rotate(180deg)", "data-origin": "134px 140px"});
    return g;
  },
  euc(Lb){
    const A = [40, 160], B = [260, 160], H = [110, 160], C = [110, 57.5];
    let g = poly([A, B, C], "sh");
    g += poly([A, H, C], "sh2", {"data-v": "2-2"}) + poly([H, B, C], "sh3", {"data-v": "2-2"}) + poly([A, B, C], "hl", {"data-v": "3-3"});
    g += seg(C, H, "dash") + ra(H, [1, 0], [0, -1], null, 8) + ra(C, unit2(C, A), unit2(C, B), null, 9);
    g += lab(66, 104, L(Lb, "b", "b"), {a: "end"}) + lab(192, 100, L(Lb, "a", "a"), {a: "start"}) + lab(116, 116, L(Lb, "h", "h"), {a: "start"});
    g += lab(75, 180, L(Lb, "bc", "b_c"), {sm: true}) + lab(185, 180, L(Lb, "ac", "a_c"), {sm: true});
    return g;
  },
  cosl(Lb){
    const C = [50, 160], B = [260, 160], A = [170, 50], H = [170, 160];
    let g = poly([C, B, A], "sh") + poly([C, H, A], "sh2", {"data-v": "2"}) + poly([H, B, A], "sh3", {"data-v": "3"});
    g += seg(A, H, "dash", {"data-v": "2"}) + ra(H, [1, 0], [0, -1], {"data-v": "2"}, 8);
    const gl = L(Lb, "g", "γ");
    g += angMark(C, B, A, 24, "o", gl, null, String(gl).length > 3 ? 47 : 41);
    g += lab(155, 181, L(Lb, "a", "a"), {v: "1-1"}) + lab(98, 98, L(Lb, "b", "b"), {a: "end"}) + lab(226, 100, L(Lb, "c", "c"), {a: "start"});
    g += labH(110, 181, `b·${UP("cos")} γ`, {v: "2"}) + labH(164, 118, `b·${UP("sin")} γ`, {a: "end", v: "2"});
    g += labH(215, 181, `a − b·${UP("cos")} γ`, {v: "3"});
    return g;
  },
  trig(Lb){
    const A = [40, 165], C = [236, 165], B = [236, 40];
    let g = poly([A, C, B], "sh");
    g += poly([A, C, B], "sh2", {"data-v": "2-2", "data-tf": "1:scale(1)|2:scale(.55)", "data-origin": "40px 165px"});
    g += ra(C, [-1, 0], [0, -1]) + angMark(A, C, B, 30, "o", L(Lb, "al", "α"), null, 47);
    /* алымы — қызғылт сары, бөлімі — индиго */
    g += seg(C, B, "ln o w", {"data-v": "3-3"}) + seg(C, B, "ln o w", {"data-v": "5"}) + seg(A, B, "ln i w", {"data-v": "3-4"});
    g += seg(A, C, "ln o w", {"data-v": "4-4"}) + seg(A, C, "ln i w", {"data-v": "5"});
    g += lab(248, 108, L(Lb, "a", "a"), {a: "start"}) + lab(138, 186, L(Lb, "b", "b")) + lab(128, 92, L(Lb, "c", "c"), {a: "end"});
    return g;
  },
  mid(Lb){
    const A = [40, 165], B = [260, 165], C = [120, 40], M = mid2(A, C), N = mid2(B, C);
    let g = poly([A, B, C], "sh") + poly([C, M, N], "sh2", {"data-v": "2"});
    /* 3-қадам: CMN-ді C-дан 2 есе үлкейтсек — дәл CAB */
    g += poly([C, M, N], "sh2", {"data-v": "3", "data-tf": "1:scale(1)|3:scale(2)", "data-origin": "120px 40px"});
    g += seg(M, N, "ln o w") + ticks(A, M, 1) + ticks(M, C, 1) + ticks(B, N, 2) + ticks(N, C, 2);
    g += lab(150, 186, L(Lb, "a", "a")) + lab(136, 96, L(Lb, "m", "m"));
    g += lab(M[0] - 9, M[1] + 4, "M", {a: "end", sm: true}) + lab(N[0] + 9, N[1] + 4, "N", {a: "start", sm: true}) + lab(C[0], C[1] - 8, "C", {sm: true});
    return g;
  },
  med(Lb){
    const A = [36, 166], B = [264, 166], C = [176, 38], M = [150, 166];
    let g = poly([A, B, C], "sh") + poly([M, B, C], "sh3", {"data-v": "2-2"}) + poly([M, A, C], "sh2", {"data-v": "3-3"});
    g += seg(C, M, "ln o w") + ticks(A, M, 1) + ticks(M, B, 1);
    g += angMark(M, B, C, 16, "i", "φ", {"data-v": "2"}, 29) + angMark(M, C, A, 13, "o", "", {"data-v": "3"});
    g += labH(118, 152, "180° − φ", {v: "3", a: "end"});
    g += lab(232, 100, L(Lb, "a", "a"), {a: "start"}) + lab(94, 98, L(Lb, "b", "b"), {a: "end"});
    g += lab(93, 187, L(Lb, "c2", "c/2"), {sm: true}) + lab(207, 187, L(Lb, "c2", "c/2"), {sm: true}) + lab(171, 112, L(Lb, "m", "m_c"), {a: "start"});
    return g;
  },
  heron(Lb){
    const [a, b, c] = L(Lb, "s", [13, 14, 15]);
    const [A, B, C] = fitTri(Math.acos((b*b + c*c - a*a) / (2*b*c)) / D2R, Math.acos((a*a + c*c - b*b) / (2*a*c)) / D2R), G = cent([A, B, C]);
    let g = poly([A, B, C], "sh") + poly([A, B, C], "hl", {"data-v": "2-2"});
    g += angMark(C, A, B, 20, "o", "γ", {"data-v": "2-3"}, 34);
    g += edgeLab(B, C, G, L(Lb, "a", "a")) + edgeLab(C, A, G, L(Lb, "b", "b")) + edgeLab(A, B, G, L(Lb, "c", "c"));
    return g;
  },
  sinl(Lb){
    const O = [150, 105], R = 85, A = polar(O, R, 155), B = polar(O, R, 25), C = polar(O, R, 250), D = polar(O, R, 205);
    let g = `<circle cx="150" cy="105" r="85" class="ring0"/>` + poly([A, B, C], "sh") + poly([D, B, C], "sh2", {"data-v": "3"});
    g += seg(O, B, "dash", {"data-v": "1-1"}) + labAt([172, 100], L(Lb, "R", "R"), {v: "1-1"});
    g += segD(B, D, "ln o w", {"data-v": "2"}) + labAt([157, 93], "2R", {v: "2"});
    const aL = L(Lb, "al", "α");
    g += angMark(A, B, C, 22, "i", aL, null, String(aL).length > 3 ? 46 : 37) + angMark(D, B, C, 15, "i", "α", {"data-v": "3"}, 23);
    g += ra(C, unit2(C, B), unit2(C, D), {"data-v": "4"}, 9);
    g += edgeLab(B, C, cent([A, B, C]), L(Lb, "a", "a"));
    g += labAt(polar(O, R + 12, 155), "A", {sm: true}) + labAt(polar(O, R + 12, 25), "B", {sm: true}) + labAt(polar(O, R + 11, 250), "C", {sm: true});
    g += labAt(polar(O, R + 12, 205), "D", {sm: true, v: "2"});
    return g + dotAt(O);
  },
  trmid(Lb){
    const A = [30, 165], B = [270, 165], C = [205, 60], D = [95, 60], M = mid2(A, D), N = mid2(B, C), K = mid2(A, C);
    let g = poly([A, B, C, D], "sh") + poly([A, C, D], "sh3", {"data-v": "3-3"}) + poly([A, B, C], "sh2", {"data-v": "4-4"});
    g += segD(A, C, "ln", {"data-v": "2"});
    g += seg(M, N, "ln o w", {"data-v": "1-2"}) + seg(M, K, "ln i w", {"data-v": "3"}) + seg(K, N, "ln o w", {"data-v": "4"});
    g += ticks(A, M, 1) + ticks(M, D, 1) + ticks(B, N, 2) + ticks(N, C, 2);
    g += lab(150, 186, L(Lb, "a", "a")) + lab(150, 52, L(Lb, "b", "b"));
    g += lab(150, 131, L(Lb, "m", "m"), {v: "1-2"}) + lab(150, 131, L(Lb, "m", "m"), {v: "5"});
    g += lab(90, 106, "b/2", {sm: true, v: "3"}) + lab(180, 106, "a/2", {sm: true, v: "4"});
    return g;
  },
  pdiag(Lb){
    const A = [40, 160], B = [200, 160], C = [260, 60], D = [100, 60], O = [150, 110];
    let g = poly([A, B, C, D], "sh") + poly([A, B, D], "sh2", {"data-v": "3"});
    g += seg(A, C, "ln") + seg(B, D, "ln") + seg(A, O, "ln i w", {"data-v": "3"});
    const o2 = {"data-v": "2"};
    g += ticks(A, O, 1, o2) + ticks(O, C, 1, o2) + ticks(B, O, 2, o2) + ticks(O, D, 2, o2);
    g += lab(120, 181, L(Lb, "a", "a")) + lab(60, 106, L(Lb, "b", "b"), {a: "end"});
    g += labAt([172, 86], L(Lb, "d1", "d_1")) + labAt([150, 134], L(Lb, "d2", "d_2"));
    g += labH(104, 150, `d<tspan baseline-shift="sub" font-size="72%">1</tspan>${UP("/2")}`, {v: "3", a: "start"});
    return g + dotAt(O);
  }
});

/* «Өзің байқап көр»: катеттердің бойына салынған шаршылар */
function pythSquares(a, b){
  const s = Math.min(262 / (2 * a + b), 180 / (a + 2 * b)), W = (2 * a + b) * s, H = (a + 2 * b) * s;
  const x0 = (300 - W) / 2 + a * s, y0 = (200 - H) / 2 + (a + b) * s;
  const C = [x0, y0], A = [x0 + b * s, y0], B = [x0, y0 - a * s], nr = [a * s, -b * s];
  const sqA = [C, B, [B[0] - a * s, B[1]], [C[0] - a * s, C[1]]], sqB = [C, A, [A[0], A[1] + b * s], [C[0], C[1] + b * s]];
  const sqC = [B, A, [A[0] + nr[0], A[1] + nr[1]], [B[0] + nr[0], B[1] + nr[1]]];
  return poly(sqA, "sh2") + poly(sqB, "sh3") + poly(sqC, "hl") + poly([C, A, B], "sh") + ra(C, [1, 0], [0, -1], null, 7)
    + labAt(cent(sqA), a * a, {sm: a < 3}) + labAt(cent(sqB), b * b, {sm: b < 3}) + labAt(cent(sqC), a * a + b * b);
}
const O_S = [150, 105], R_S = 85;

/* ---------- ҮШБҰРЫШ ---------- */
const TRI_F = [
  {
    id: "pyth", lvl: 0, name: "Пифагор теоремасы", kind: "pyth", cardStep: 3,
    f: eq(q2("c"), AB2),
    why: "Қабырғасы " + a_ + " + " + b_ + " шаршыға 4 бірдей үшбұрыш екі түрлі орналасады: ортада не " + q2("c") + ", не " + q2("a") + " + " + q2("b") + " қалады.",
    steps: [
      {t: "Тікбұрышты үшбұрыштың катеттері — " + a_ + " мен " + b_ + ", гипотенузасы — " + c_ + ".", m: ""},
      {t: "Қабырғасы " + a_ + " + " + b_ + " шаршының ішіне дәл сондай 4 үшбұрыш саламыз. Ортада қабырғасы " + c_ + " шаршы қалады.", m: "бос орын = " + q2("c")},
      {t: "Сол 4 үшбұрышты басқаша жылжытамыз. Енді бос орын — екі шаршы: " + q2("a") + " және " + q2("b") + ".", m: "бос орын = " + AB2, th: "move"},
      {t: "Үлкен шаршы да, 4 үшбұрыш та өзгерген жоқ — демек бос орындар тең.", m: eq(q2("c"), AB2), th: "cmp"}
    ],
    ex: {q: "Катеттері 9 және 12. Гипотенузасы қанша?", a: eq(q2("c"), "81 + 144", "225") + "; " + eq(c_, "15")},
    wrongs: [eq(c_, a_ + " + " + b_), eq(q2("c"), q2("a") + " − " + q2("b")), eq(q2("c"), sup("(" + a_ + " + " + b_ + ")", 2))],
    gen(){
      const r = Math.random(), [a, b, c] = pick(PYT);
      if(r < .4) return {labels: {a, b, c: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}`, q: "Гипотенузаны табыңыз.",
        ans: ans(c), wrong: [ans(a + b), ans(c + 2), ans(b - a + 1)], work: eq(q2("c"), n2(a) + " + " + n2(b), a*a + b*b) + "; " + eq(c_, c)};
      if(r < .7) return {labels: {a, b: "?", c}, step: 1, data: `${c_} = ${c}, ${a_} = ${a}`, q: v("b") + " катетін табыңыз.",
        ans: ans(b), wrong: [ans(c - a), ans(b + 1), ans(a)], work: eq(q2("b"), n2(c) + " − " + n2(a), b*b) + "; " + eq(b_, b)};
      if(r < .85) return {labels: {a, b, c: "?"}, step: 1, data: `қабырғалары ${a} және ${b}`, q: "Тіктөртбұрыштың диагоналін табыңыз.",
        ans: ans(c), wrong: [ans(a + b), ans(2 * c), ans(c + 1)], work: eq(sup(v("d"), 2), n2(a) + " + " + n2(b), c*c) + "; " + eq(v("d"), c)};
      const [s, t, h] = pick([[13, 10, 12], [5, 6, 4], [5, 8, 3], [10, 12, 8], [10, 16, 6], [17, 16, 15], [17, 30, 8], [25, 14, 24], [15, 18, 12], [15, 24, 9], [26, 20, 24], [25, 48, 7]]);
      return {labels: {a: "?", b: t / 2, c: s}, step: 1, data: `бүйір қабырғасы ${s}, табаны ${t}`, q: "Теңбүйірлі үшбұрыштың табанына түсірілген биіктігін табыңыз.",
        ans: ans(h), wrong: [ans(s - t / 2), ans(s), ans(h + 2)], work: "табанның жартысы " + t / 2 + "; " + eq(q2("h"), n2(s) + " − " + n2(t / 2), h*h) + "; " + eq(h_, h)};
    },
    play: {
      hint: "Катеттерді өзгертіп көр: үлкен шаршының ауданы әрдайым екі кіші шаршының қосындысы.",
      p: {a: 3, b: 4}, sl: [{k: "a", min: 1, max: 8, lab: "a"}, {k: "b", min: 1, max: 8, lab: "b"}],
      draw: p => pythSquares(p.a, p.b),
      out: p => eq(q2("c"), n2(p.a) + " + " + n2(p.b), (p.a*p.a) + " + " + (p.b*p.b), p.a*p.a + p.b*p.b) + ",&nbsp; " + eq(c_, (Number.isInteger(Math.hypot(p.a, p.b)) ? "" : "≈ ") + fnum(Math.hypot(p.a, p.b)))
    }
  },
  {
    id: "simt", lvl: 0, name: "Ұқсас үшбұрыштар", kind: "simt", cardStep: 3,
    f: eq(fr(S2, S1), sup(k_, 2)), f2: eq(fr(sb("a", "2"), sb("a", "1")), fr(sb("P", "2"), sb("P", "1")), k_),
    why: "Қабырғалары да, биіктіктері де " + k_ + " есе өседі, ал аудан — табан × биіктік, сондықтан " + sup(k_, 2) + " есе.",
    steps: [
      {t: "Екі үшбұрыш ұқсас: үлкенінің әр қабырғасы кішісінің сәйкес қабырғасынан " + k_ + " есе үлкен (суретте " + eq(k_, "2") + ").", m: eq(fr(sb("a", "2"), sb("a", "1")), k_)},
      {t: "Биіктіктері де сондай қатынаста.", m: eq(sb("h", "2"), k_ + DOT + sb("h", "1")), th: "hk"},
      {t: "Кіші үшбұрыштың 4 көшірмесі үлкенін дәл толтырады: " + eq("4", sup("2", 2)) + ".", m: eq(S2, HALF + DOT + k_ + sb("a", "1") + DOT + k_ + sb("h", "1"), sup(k_, 2) + S1), th: "tri"},
      {t: "Аудандардың қатынасы — ұқсастық коэффициентінің квадраты, ал периметрлердікі — " + k_ + "-ның өзі.", m: eq(fr(S2, S1), sup(k_, 2))}
    ],
    ex: {q: "Ұқсас үшбұрыштардың сәйкес қабырғалары 3 және 6. Кішісінің ауданы 5. Үлкенінің ауданы қанша?", a: eq(k_, "2") + "; " + eq(S2, "5·" + sup("2", 2), "20")},
    wrongs: [eq(fr(S2, S1), k_), eq(fr(S2, S1), sup(k_, 3)), eq(fr(S2, S1), "2" + k_)],
    gen(){
      const r = Math.random(), k = rnd(2, 5), S = rnd(2, 12);
      if(r < .3) return {labels: {a1: "", a2: "", S1: S, S2: "?"}, step: 1, data: `${k_} = ${k}, ${S1} = ${S}`, q: "Үлкен үшбұрыштың ауданын табыңыз (" + k_ + " — ұқсастық коэффициенті).",
        ans: ans(k*k*S), wrong: [ans(k*S), ans(k**3 * S), ans(2*k*S)], work: eq(S2, sup(k, 2) + "·" + S, k*k*S)};
      if(r < .6){
        const a1 = rnd(2, 7), a2 = k * a1;
        return {labels: {a1, a2, S1: S, S2: "?"}, step: 1, data: `${sb("a", "1")} = ${a1}, ${sb("a", "2")} = ${a2}, ${S1} = ${S}`, q: "Үлкен үшбұрыштың ауданын табыңыз.",
          ans: ans(k*k*S), wrong: [ans(k*S), ans(a2 * S), ans((k + 1) * S)], work: eq(k_, fr(a2, a1), k) + "; " + eq(S2, sup(k, 2) + "·" + S, k*k*S)};
      }
      if(r < .82){
        const a1 = rnd(2, 9);
        return {labels: {a1, a2: "?", S1: S, S2: k*k*S}, step: 1, data: `${S1} = ${S}, ${S2} = ${k*k*S}, ${sb("a", "1")} = ${a1}`, q: "Үлкен үшбұрыштың сәйкес қабырғасын табыңыз.",
          ans: ans(k * a1), wrong: [ans(k*k*a1), ans(a1 + k), ans(2 * k * a1)], work: eq(sup(k_, 2), fr(k*k*S, S), k*k) + "; " + eq(k_, k) + "; " + eq(sb("a", "2"), k + "·" + a1, k*a1)};
      }
      const P = rnd(6, 24);
      return {labels: {a1: "", a2: "", S1: "", S2: ""}, step: 1, data: `${k_} = ${k}, ${sb("P", "1")} = ${P}`, q: "Үлкен үшбұрыштың периметрін табыңыз.",
        ans: ans(k * P), wrong: [ans(k*k*P), ans(P + k), ans(2*P)], work: eq(sb("P", "2"), k + "·" + P, k*P)};
    },
    play: {
      hint: "k-ны өзгертіп көр: k бүтін болса, кіші үшбұрыштар үлкенін дәл k² бөлікке бөледі.",
      p: {k: 2}, sl: [{k: "k", min: 1, max: 3, step: .5, lab: "k"}],
      draw: p => { const k = p.k, w = 50, h = 40, A1 = [22, 172], s1 = [A1, [A1[0] + w, 172], [A1[0] + w * .45, 172 - h]];
        const x0 = 104, A2 = [x0, 172], B2 = [x0 + w * k, 172], C2 = [x0 + w * .45 * k, 172 - h * k];
        let g = poly(s1, "sh2") + poly([A2, B2, C2], "sh");
        if(Number.isInteger(k)) for(let i = 1; i < k; i++){
          const t = i / k; g += seg(lerp2(A2, C2, t), lerp2(B2, C2, t), "ln") + seg(lerp2(A2, B2, t), lerp2(C2, B2, 1 - t), "ln") + seg(lerp2(B2, A2, t), lerp2(C2, A2, 1 - t), "ln");
        }
        return g + lab(47, 190, "1", {sm: true}) + lab(x0 + w * k / 2, 190, fnum(k), {sm: true}); },
      out: p => eq(fr(S2, S1), sup(fnum(p.k), 2), fnum(p.k * p.k)) + (Number.isInteger(p.k) ? `<span class="pn">${p.k * p.k} кіші үшбұрыш</span>` : "")
    }
  },
  {
    id: "euc", lvl: 1, parent: "pyth", name: "Гипотенузаға түсірілген биіктік", sub: "тікбұрышты", kind: "euc", cardStep: 1,
    f: eq(q2("h"), ac + DOT + bc), f2: eq(h_, fr(a_ + b_, c_)),
    why: "Пифагорды үш үшбұрышқа жазып, біріктірсек: " + eq(q2("h"), ac + DOT + bc) + ". Ауданнан: " + eq(HALF + a_ + b_, HALF + c_ + h_) + ".",
    steps: [
      {t: "Тік бұрыштан гипотенузаға " + h_ + " биіктігі түседі. Ол гипотенузаны " + ac + " және " + bc + " кесінділеріне бөледі.", m: eq(c_, ac + " + " + bc)},
      {t: "Екі кіші үшбұрыш та тікбұрышты.", m: eq(q2("a"), q2("h") + " + " + sup(ac, 2)) + ";&nbsp; " + eq(q2("b"), q2("h") + " + " + sup(bc, 2)), th: "pyth"},
      {t: "Үлкен үшбұрыш үшін:", m: eq(AB2, sup("(" + ac + " + " + bc + ")", 2)), th: "pyth"},
      {t: "Сол жағына екі теңдікті қоямыз да, жақшаны ашамыз: " + sup(ac, 2) + " мен " + sup(bc, 2) + " қысқарады.", m: eq("2" + q2("h"), "2" + ac + bc) + " ⇒ " + eq(q2("h"), ac + DOT + bc), th: "alg"},
      {t: "Ауданды екі түрлі жазсақ, тағы бір формула шығады.", m: eq(HALF + a_ + b_, HALF + c_ + h_) + " ⇒ " + eq(h_, fr(a_ + b_, c_)), th: "tri"}
    ],
    ex: {q: "Гипотенузаның кесінділері 4 және 9. Тік бұрыштан түсірілген биіктік қанша?", a: eq(q2("h"), "4·9", "36") + "; " + eq(h_, "6")},
    wrongs: [eq(h_, ac + DOT + bc), eq(q2("h"), ac + " + " + bc), eq(q2("h"), a_ + DOT + b_)],
    gen(){
      const r = Math.random(), [p, q] = pick([[4, 9], [2, 8], [1, 9], [3, 12], [4, 16], [9, 16], [2, 18], [5, 20], [8, 18], [1, 16], [3, 27], [4, 25], [16, 25], [9, 25], [6, 24], [1, 4], [12, 27]]), h = Math.sqrt(p * q);
      if(r < .45) return {labels: {ac: q, bc: p, h: "?", a: "", b: ""}, step: 1, data: `${ac} = ${q}, ${bc} = ${p}`, q: "Тік бұрыштан түсірілген биіктікті табыңыз.",
        ans: ans(h), wrong: [ans((p + q) / 2 | 0 || 1), ans(p * q), ans(h + 1)], work: eq(q2("h"), q + "·" + p, p*q) + "; " + eq(h_, h)};
      if(r < .8) return {labels: {ac: q, bc: "?", h, a: "", b: ""}, step: 1, data: `${h_} = ${h}, ${ac} = ${q}`, q: "Гипотенузаның екінші кесіндісін (" + bc + ") табыңыз.",
        ans: ans(p), wrong: [ans(h > q ? h - q : q - h || 1), ans(h * q), ans(p + 1)], work: eq(bc, fr(n2(h), q), p)};
      const k = pick([5, 10, 15]), a = 3 * k, b = 4 * k, c = 5 * k;
      return {labels: {a, b, h: "?", ac: "", bc: ""}, step: 1, data: `катеттері ${a} және ${b}`, q: "Тік бұрыштан гипотенузаға түсірілген биіктікті табыңыз.",
        ans: ans(a * b / c), wrong: [ans(a * b / 2), ans(c), ans(a * b / c + 2)], work: eq(c_, c) + "; " + eq(h_, fr(a + "·" + b, c), a * b / c)};
    },
    play: {
      hint: "Тік бұрыштың төбесін жарты шеңбер бойымен жылжытып көр.",
      p: {t: 118},
      drag: [{at: p => polar([150, 160], 110, -p.t), set: (p, x, y) => { p.t = Math.round(upAng([150, 160], x, y, 12, 168)); }}],
      draw: p => { const A = [40, 160], B = [260, 160], C = polar([150, 160], 110, -p.t), H = [C[0], 160];
        return path("M40 160 A110 110 0 0 1 260 160", "dash") + poly([A, B, C], "sh") + seg(C, H, "ln o w") + ra(H, [1, 0], [0, -1], null, 7) + ra(C, unit2(C, A), unit2(C, B), null, 8)
          + lab((A[0] + H[0]) / 2, 180, fnum((H[0] - A[0]) / 20), {sm: true}) + lab((H[0] + B[0]) / 2, 180, fnum((B[0] - H[0]) / 20), {sm: true}) + lab(H[0] + 6, (C[1] + 160) / 2 + 4, "h", {a: "start", sm: true}); },
      out: p => { const C = polar([150, 160], 110, -p.t), x = (C[0] - 40) / 20, y = (260 - C[0]) / 20, h = (160 - C[1]) / 20;
        return eq(q2("h"), dd(h * h)) + ",&nbsp; " + eq(ac + DOT + bc, dd(x) + "·" + dd(y), dd(x * y)); }
    }
  },
  {
    id: "cosl", lvl: 1, parent: "pyth", name: "Косинустар теоремасы", kind: "cosl", cardStep: 1,
    f: eq(q2("c"), AB2 + " − 2" + a_ + b_ + DOT + COS(ga)),
    why: "Биіктік үшбұрышты екі тікбұрышты үшбұрышқа бөледі. Пифагор мен " + eq(sup(fn("sin"), 2) + ga + " + " + sup(fn("cos"), 2) + ga, "1") + " — сонда шығады.",
    steps: [
      {t: "Үшбұрыштың екі қабырғасы " + a_ + ", " + b_ + " және олардың арасындағы бұрыш " + ga + " белгілі. " + c_ + " — " + ga + "-ға қарсы жатқан қабырға.", m: ""},
      {t: "A төбесінен биіктік түсіреміз. Сол жақтағы тікбұрышты үшбұрыштан:", m: eq("AH", b_ + DOT + SIN(ga)) + ",&nbsp; " + eq("CH", b_ + DOT + COS(ga)), th: "trig"},
      {t: "Оң жақтағы тікбұрышты үшбұрыш: катеттері AH және " + a_ + " − " + b_ + DOT + COS(ga) + ".", m: eq(q2("c"), sup(b_, 2) + sup(fn("sin"), 2) + ga + " + " + sup("(" + a_ + " − " + b_ + COS(ga) + ")", 2)), th: "pyth"},
      {t: "Жақшаны ашамыз.", m: eq(q2("c"), sup(b_, 2) + "(" + sup(fn("sin"), 2) + ga + " + " + sup(fn("cos"), 2) + ga + ") + " + q2("a") + " − 2" + a_ + b_ + COS(ga)), th: "alg"},
      {t: "Жақшаның ішіндегісі — 1.", m: eq(q2("c"), AB2 + " − 2" + a_ + b_ + DOT + COS(ga)), th: "sq1"}
    ],
    ex: {q: a_ + " = 3, " + b_ + " = 5, " + ga + " = 120°. " + c_ + " қабырғасы қанша?", a: eq(q2("c"), "9 + 25 − 2·3·5·(−" + HALF + ")", "49") + "; " + eq(c_, "7")},
    wrongs: [eq(q2("c"), AB2 + " + 2" + a_ + b_ + DOT + COS(ga)), eq(q2("c"), AB2 + " − 2" + a_ + b_ + DOT + SIN(ga)), eq(q2("c"), AB2 + " − " + a_ + b_ + DOT + COS(ga))],
    gen(){
      const g = Math.random() < .55 ? 60 : 120, [a, b, c] = pick(g === 60 ? COS60 : COS120);
      if(Math.random() < .68) return {labels: {a, b, c: "?", g: g + "°"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${ga} = ${g}°`, q: c_ + " қабырғасын табыңыз.",
        ans: ans(c), wrong: [ans(Math.round(Math.sqrt(a*a + b*b + (g === 60 ? a*b : -a*b)))), ans(a + b), ans(c + 1)],
        work: eq(q2("c"), `${n2(a)} + ${n2(b)} ${g === 60 ? "−" : "+"} ${a * b}`, c * c) + "; " + eq(c_, c) + (g === 60 ? " (cos 60° = ½)" : " (cos 120° = −½)")};
      return {labels: {a, b, c, g: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`, q: ga + " бұрышын табыңыз.",
        ans: ans(g, "°"), wrong: [ans(180 - g, "°"), ans(90, "°"), ans(g === 60 ? 30 : 150, "°")],
        work: eq(COS(ga), fr(`${n2(a)} + ${n2(b)} − ${n2(c)}`, `2·${a}·${b}`), g === 60 ? HALF : "−" + HALF) + "; " + eq(ga, g + "°")};
    },
    play: {
      hint: "γ бұрышын өзгертіп көр. γ = 90° болғанда не болады?",
      p: {g: 60}, sl: [{k: "g", min: 15, max: 170, step: 5, lab: "γ"}],
      draw: p => { const [C, B, A] = fitPts([[0, 0], [6, 0], [4 * Math.cos(p.g * D2R), 4 * Math.sin(p.g * D2R)]], [24, 30, 276, 168], 30), G = cent([A, B, C]);
        const lr = angLabR(C, B, A, p.g + "°", [[C, B], [B, A], [A, C]], 38, 30);
        return poly([C, B, A], "sh") + angMark(C, B, A, Math.max(16, lr - 16), "o", p.g + "°", null, lr) + edgeLab(C, B, G, "6") + edgeLab(C, A, G, "4") + edgeLab(A, B, G, "c", {sm: false}); },
      out: p => { const cs = Math.cos(p.g * D2R), c2 = 52 - 48 * cs;
        return eq(q2("c"), "36 + 16 − 48·" + COS(p.g + "°"), dd(c2)) + ",&nbsp; " + eq(c_, "≈ " + fnum(Math.sqrt(c2))) + (p.g === 90 ? `<span class="pn">cos 90° = 0 — бұл Пифагор теоремасы!</span>` : ""); }
    }
  },
  {
    id: "trig", lvl: 1, parent: "simt", name: "Синус, косинус, тангенс", sub: "тікбұрышты", kind: "trig", cardStep: 1,
    f: eq(SIN(al), fr(a_, c_)), f2: eq(COS(al), fr(b_, c_)) + ",&nbsp; " + eq(TG(al), fr(a_, b_)),
    why: "Сүйір бұрышы бірдей тікбұрышты үшбұрыштар ұқсас — сондықтан қабырғалардың қатынасы тек бұрышқа тәуелді. Қарсы катет / гипотенуза — синус.",
    steps: [
      {t: "Тікбұрышты үшбұрыштың сүйір бұрышы — " + al + ". " + a_ + " — оған қарсы катет, " + b_ + " — іргелес катет, " + c_ + " — гипотенуза.", m: ""},
      {t: "Үшбұрышты кішірейтсек те, " + al + " өзгермейді: мұндай үшбұрыштар ұқсас. Демек қабырғалардың қатынасы тек " + al + "-ға тәуелді.", m: "", th: "aa"},
      {t: "Қарсы катеттің гипотенузаға қатынасы — синус.", m: eq(SIN(al), fr(a_, c_)), th: "def"},
      {t: "Іргелес катеттің гипотенузаға қатынасы — косинус.", m: eq(COS(al), fr(b_, c_))},
      {t: "Қарсы катеттің іргелес катетке қатынасы — тангенс.", m: eq(TG(al), fr(a_, b_), fr(SIN(al), COS(al)))}
    ],
    ex: {q: "Гипотенуза 10, " + eq(SIN(al), fr("3", "5")) + ". " + al + "-ға қарсы катет қанша?", a: eq(a_, c_ + DOT + SIN(al), "10·" + fr("3", "5"), "6")},
    wrongs: [eq(SIN(al), fr(b_, c_)), eq(SIN(al), fr(a_, b_)), eq(SIN(al), fr(c_, a_))],
    gen(){
      const r = Math.random(), [o, d, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]]), k = rnd(1, 4);
      if(r < .26) return {labels: {a: "?", b: "", c: h * k, al: ""}, step: 1, data: `${c_} = ${h * k}, ${SIN(al)} = ${fr(o, h)}`, q: al + "-ға қарсы жатқан " + a_ + " катетін табыңыз.",
        ans: ans(o * k), wrong: [ans(d * k), ans(h * k - o), ans(o * k + h)], work: eq(a_, c_ + DOT + SIN(al), (h * k) + "·" + fr(o, h), o * k)};
      if(r < .48) return {labels: {a: "", b: "?", c: h * k, al: ""}, step: 1, data: `${c_} = ${h * k}, ${COS(al)} = ${fr(d, h)}`, q: al + "-ға іргелес " + b_ + " катетін табыңыз.",
        ans: ans(d * k), wrong: [ans(o * k), ans(h * k - d), ans(d * k + h)], work: eq(b_, c_ + DOT + COS(al), (h * k) + "·" + fr(d, h), d * k)};
      if(r < .66) return {labels: {a: "?", b: d * k, c: "", al: ""}, step: 1, data: `${b_} = ${d * k}, ${TG(al)} = ${fr(o, d)}`, q: al + "-ға қарсы жатқан " + a_ + " катетін табыңыз.",
        ans: ans(o * k), wrong: [ans(h * k), ans(d * k + o), ans(o * k * 2)], work: eq(a_, b_ + DOT + TG(al), (d * k) + "·" + fr(o, d), o * k)};
      if(r < .84) return {labels: {a: o * k, b: "", c: "?", al: ""}, step: 1, data: `${a_} = ${o * k}, ${SIN(al)} = ${fr(o, h)}`, q: "Гипотенузаны табыңыз.",
        ans: ans(h * k), wrong: [ans(d * k), ans(o * k + d * k), ans(h * k + o)], work: eq(c_, fr(a_, SIN(al)), (o * k) + " : " + fr(o, h), h * k)};
      const c = 2 * rnd(3, 12), g = pick([30, 30, 60]);
      return {labels: {a: g === 30 ? "?" : "", b: g === 60 ? "?" : "", c, al: g + "°"}, step: 1, data: `${c_} = ${c}, ${al} = ${g}°`, q: g === 30 ? "α-ға қарсы жатқан катетті табыңыз." : "α-ға іргелес катетті табыңыз.",
        ans: ans(c / 2), wrong: [ans(c), ans(c / 2 + 2), ans(c * 2)], work: (g === 30 ? eq(a_, c_ + DOT + SIN("30°"), c + "·" + HALF) : eq(b_, c_ + DOT + COS("60°"), c + "·" + HALF)) + " = " + c / 2};
    },
    play: {
      hint: "α-ны өзгертіп көр: синус 0-ден 1-ге дейін өседі, косинус кемиді.",
      p: {a: 35}, sl: [{k: "a", min: 10, max: 85, lab: "α"}],
      draw: p => { const A = [40, 168], c = 158, B = [A[0] + c * Math.cos(p.a * D2R), A[1] - c * Math.sin(p.a * D2R)], C = [B[0], 168];
        const lr = angLabR(A, C, B, p.a + "°", [[A, C], [C, B], [A, B]], 44, 38), r = Math.min(Math.max(26, lr - 18), lr - 16, .75 * (C[0] - A[0]));
        return poly([A, C, B], "sh") + ra(C, [-1, 0], [0, -1], null, 8) + seg(C, B, "ln o w") + seg(A, B, "ln i w") + angMark(A, C, B, r, "o", p.a + "°", null, lr)
          + lab(B[0] + 8, (B[1] + 168) / 2 + 5, "a", {a: "start"}) + lab((A[0] + B[0]) / 2 - 6, (A[1] + B[1]) / 2 - 4, "c", {a: "end"}) + lab((A[0] + C[0]) / 2, 188, "b"); },
      out: p => eq(SIN(p.a + "°"), dd(Math.sin(p.a * D2R))) + ",&nbsp; " + eq(COS(p.a + "°"), dd(Math.cos(p.a * D2R))) + ",&nbsp; " + eq(TG(p.a + "°"), dd(Math.tan(p.a * D2R)))
    }
  },
  {
    id: "mid", lvl: 1, parent: "simt", name: "Үшбұрыштың орта сызығы", kind: "mid", cardStep: 1,
    f: eq(m_, fr(a_, "2")), f2: m_ + " ∥ " + a_,
    why: "Төбеден 2 есе кішірейтілген үшбұрыш: орта сызық — табанның көшірмесі, тек 2 есе қысқа және параллель.",
    steps: [
      {t: "M мен N — екі қабырғаның орталары. MN — үшбұрыштың орта сызығы.", m: ""},
      {t: "CMN және CAB үшбұрыштарында C бұрышы ортақ, ал " + eq(fr("CM", "CA"), fr("CN", "CB"), HALF) + ".", m: ""},
      {t: "Демек олар ұқсас, " + eq(k_, HALF) + ": CMN-ді C-дан 2 есе үлкейтсек, дәл CAB шығады.", m: "CMN ∼ CAB", th: "sas"},
      {t: "Ұқсастықтан: MN табанның жартысы, ал сәйкес бұрыштар тең болғандықтан MN ∥ AB.", m: eq(m_, fr(a_, "2")) + ",&nbsp; " + m_ + " ∥ " + a_, th: "corr"}
    ],
    ex: {q: "Үшбұрыштың қабырғалары 8, 10, 12. Орта сызықтарынан құралған үшбұрыштың периметрі қанша?", a: fr("8 + 10 + 12", "2") + " = 15"},
    wrongs: [eq(m_, "2" + a_), eq(m_, fr(a_, "3")), eq(m_, fr(a_ + " + " + b_, "2"))],
    gen(){
      const r = Math.random();
      if(r < .4){ const a = 2 * rnd(3, 15); return {labels: {a, m: "?"}, step: 1, data: `${a_} = ${a}`, q: "Осы қабырғаға параллель орта сызықты табыңыз.",
        ans: ans(a / 2), wrong: [ans(2 * a), ans(a), ans(a / 2 + 1)], work: eq(m_, fr(a, "2"), a / 2)}; }
      if(r < .7){ const mm = rnd(3, 16); return {labels: {a: "?", m: mm}, step: 1, data: `${m_} = ${mm}`, q: "Орта сызық параллель болатын қабырғаны табыңыз.",
        ans: ans(2 * mm), wrong: [ans(mm / 2 | 0 || mm + 1), ans(mm), ans(2 * mm + 2)], work: eq(a_, "2" + m_, 2 * mm)}; }
      let x, y, z; do { x = rnd(4, 15); y = rnd(4, 15); z = rnd(4, 15); } while((x + y + z) % 2 || x + y <= z || y + z <= x || x + z <= y);
      return {labels: {a: "", m: ""}, step: 1, data: `қабырғалары ${x}, ${y}, ${z}`, q: "Орта сызықтарынан құралған үшбұрыштың периметрін табыңыз.",
        ans: ans((x + y + z) / 2), wrong: [ans(x + y + z), ans(2 * (x + y + z)), ans((x + y + z) / 2 + 3)], work: fr(`${x} + ${y} + ${z}`, "2") + " = " + (x + y + z) / 2};
    },
    play: {
      hint: "Үстіңгі төбені сүйреп көр: орта сызық әрдайым табанға параллель және оның жартысы.",
      p: {x: 120, y: 40},
      drag: [{at: p => [p.x, p.y], set: (p, x, y) => { p.x = clamp(x, 14, 286); p.y = clamp(y, 14, 140); }}],
      draw: p => { const A = [40, 165], B = [260, 165], C = [p.x, p.y], M = mid2(A, C), N = mid2(B, C);
        return poly([A, B, C], "sh") + seg(M, N, "ln o w") + ticks(A, M, 1) + ticks(M, C, 1) + ticks(B, N, 2) + ticks(N, C, 2) + lab(150, 186, "11", {sm: true}) + labAt([(M[0] + N[0]) / 2, (M[1] + N[1]) / 2 - 10], "5,5", {sm: true}); },
      out: () => eq(m_, fr("11", "2"), "5,5") + `<span class="pn">табанның ұзындығы 11 бірлік</span>`
    }
  },
  {
    id: "med", lvl: 2, parent: "cosl", name: "Медиана", kind: "med", cardStep: 1,
    f: eq(mc, HALF + sq("2" + q2("a") + " + 2" + q2("b") + " − " + q2("c"))),
    why: "Медиана үшбұрышты екіге бөледі. Екеуіне косинустар теоремасын жазып қоссақ, " + COS(ph) + " қысқарады.",
    steps: [
      {t: mc + " медианасы " + c_ + " қабырғасын қақ бөледі: екі кесінді де " + fr(c_, "2") + ".", m: ""},
      {t: "Оң жақтағы үшбұрышқа косинустар теоремасы (медиана мен табан арасындағы бұрыш — " + ph + "):", m: eq(q2("a"), sup(mc, 2) + " + " + sup("(" + fr(c_, "2") + ")", 2) + " − " + mc + c_ + COS(ph)), th: "cosl"},
      {t: "Сол жақтағы үшбұрышта бұрыш — 180° − " + ph + ", ал оның косинусы −" + COS(ph) + ".", m: eq(q2("b"), sup(mc, 2) + " + " + sup("(" + fr(c_, "2") + ")", 2) + " + " + mc + c_ + COS(ph)), th: "supp"},
      {t: "Екі теңдікті қосамыз — " + COS(ph) + " бар мүшелер қысқарады.", m: eq(AB2, "2" + sup(mc, 2) + " + " + fr(q2("c"), "2")), th: "alg"},
      {t: sup(mc, 2) + "-ты табамыз.", m: eq(sup(mc, 2), fr("2" + q2("a") + " + 2" + q2("b") + " − " + q2("c"), "4")), th: "alg"}
    ],
    ex: {q: a_ + " = 5, " + b_ + " = 5, " + c_ + " = 6. " + mc + " медианасы қанша?", a: eq(mc, HALF + sq("50 + 50 − 36"), HALF + "·8", "4")},
    wrongs: [eq(mc, HALF + sq(AB2 + " − " + q2("c"))), eq(mc, sq("2" + q2("a") + " + 2" + q2("b") + " − " + q2("c"))), eq(mc, HALF + sq("2" + q2("a") + " + 2" + q2("b") + " + " + q2("c")))],
    gen(){
      if(Math.random() < .72){
        const [a, b, c, mm] = pick(MEDS);
        return {labels: {a, b, c2: c % 2 ? c + "/2" : c / 2, m: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`, q: c_ + " қабырғасына жүргізілген медиананы табыңыз.",
          ans: ans(mm), wrong: [ans(Math.round(Math.sqrt(Math.max(1, a*a + b*b - c*c)) / 2) || mm + 1), ans(2 * mm), ans(mm + 1)],
          work: eq(mc, HALF + sq(`2·${n2(a)} + 2·${n2(b)} − ${n2(c)}`), HALF + sq(4 * mm * mm), mm)};
      }
      const [x, y, c] = pick(PYT.filter(t => t[2] % 2 === 0).concat([[3, 4, 5], [5, 12, 13], [8, 15, 17]].map(t => t.map(z => 2 * z))));
      return {labels: {a: x, b: y, c2: c / 2, m: "?"}, step: 1, data: `тікбұрышты үшбұрыштың гипотенузасы ${c_} = ${c}`, q: "Гипотенузаға жүргізілген медиананы табыңыз.",
        ans: ans(c / 2), wrong: [ans(c), ans(x), ans(c / 2 + 1)], work: eq(AB2, q2("c")) + " ⇒ " + eq(mc, HALF + sq(q2("c")), fr(c, "2"), c / 2)};
    }
  },
  {
    id: "heron", lvl: 2, parent: "cosl", name: "Герон формуласы", kind: "heron", cardStep: 1,
    f: eq(S, sq(p_ + "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")")), f2: eq(p_, fr(a_ + " + " + b_ + " + " + c_, "2")),
    why: "Аудан " + HALF + a_ + b_ + SIN(ga) + "; " + COS(ga) + " — косинустар теоремасынан, " + SIN(ga) + " — " + sup(fn("sin"), 2) + " + " + sup(fn("cos"), 2) + " = 1 арқылы. Сосын квадраттардың айырмасы.",
    steps: [
      {t: "Үшбұрыштың үш қабырғасы белгілі. " + p_ + " — жарты периметр.", m: eq(p_, fr(a_ + " + " + b_ + " + " + c_, "2"))},
      {t: "Ауданды бұрыш арқылы жазамыз.", m: eq(S, HALF + a_ + b_ + DOT + SIN(ga)), th: "sarea"},
      {t: "Бұрыштың косинусы — қабырғалардан.", m: eq(COS(ga), fr(AB2 + " − " + q2("c"), "2" + a_ + b_)), th: "cosl"},
      {t: eq(sup(fn("sin"), 2) + ga, "1 − " + sup(fn("cos"), 2) + ga) + " қоямыз да, екі жағын 16-ға көбейтеміз.", m: eq("16" + sup(S, 2), "4" + q2("a") + q2("b") + " − " + sup("(" + AB2 + " − " + q2("c") + ")", 2)), th: "sq1"},
      {t: "Квадраттардың айырмасын екі рет жіктейміз: әр жақша — " + p_ + "-мен өрнектеледі.", m: eq("16" + sup(S, 2), "16" + p_ + "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")"), th: "alg"}
    ],
    ex: {q: "Қабырғалары 13, 14, 15. Ауданы қанша?", a: eq(p_, "21") + "; " + eq(S, sq("21·8·7·6"), sq("7056"), "84")},
    wrongs: [eq(S, p_ + "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")"), eq(S, sq("(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")")), eq(S, HALF + sq(p_ + "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")"))],
    gen(){
      const [a, b, c, S0] = pick(HERONS), p = (a + b + c) / 2, base = {labels: {s: [a, b, c], a, b, c}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`};
      const w = eq(p_, p) + "; " + eq(S, sq(`${p}·${p - a}·${p - b}·${p - c}`), S0);
      if((2 * S0) % c === 0 && Math.random() < .3) return {...base, q: c_ + " қабырғасына түсірілген биіктікті табыңыз.",
        ans: ans(2 * S0 / c), wrong: [ans(S0 / c | 0 || 1), ans(S0), ans(2 * S0 / c + 1)], work: w + "; " + eq(h_, fr("2" + S, c_), fr(2 * S0, c), 2 * S0 / c)};
      return {...base, q: "Үшбұрыштың ауданын табыңыз.", ans: ans(S0), wrong: [ans(2 * S0), ans(p * (p - a)), ans(S0 + p)], work: w};
    }
  },
  {
    id: "sinl", lvl: 2, parent: "trig", name: "Синустар теоремасы", kind: "sinl", cardStep: 1,
    f: eq(fr(a_, SIN(al)), "2" + R_), f2: eq(fr(a_, SIN(al)), fr(b_, SIN(be)), fr(c_, SIN(ga))),
    why: "BD диаметрін жүргізсек, BCD — тікбұрышты, ал D бұрышы да " + al + ". Сонда " + eq(SIN(al), fr(a_, "2" + R_)) + ".",
    steps: [
      {t: "Үшбұрыш радиусы " + R_ + " шеңберге іштей сызылған. " + a_ + " — " + al + " бұрышына қарсы қабырға.", m: ""},
      {t: "B нүктесінен диаметр жүргіземіз.", m: eq("BD", "2" + R_)},
      {t: "D бұрышы да BC доғасына тіреледі, сондықтан ол " + al + "-ға тең.", m: eq("∠D", al), th: "arc"},
      {t: "C бұрышы BD диаметріне тіреледі.", m: eq("∠BCD", "90°"), th: "diam"},
      {t: "BCD тікбұрышты үшбұрышынан:", m: eq(SIN(al), fr(a_, "2" + R_)) + " ⇒ " + eq(fr(a_, SIN(al)), "2" + R_), th: "trig"}
    ],
    ex: {q: a_ + " = 6, " + al + " = 30°. Сырттай сызылған шеңбердің радиусы қанша?", a: eq("2" + R_, fr("6", HALF), "12") + "; " + eq(R_, "6")},
    wrongs: [eq(fr(a_, SIN(al)), R_), eq(fr(a_, COS(al)), "2" + R_), eq(a_ + DOT + SIN(al), "2" + R_)],
    gen(){
      const r = Math.random(), g = pick([30, 90, 150, 60, 30]);
      if(r < .4){
        const a = g === 90 ? 2 * rnd(2, 10) : g === 60 ? 3 * rnd(1, 6) : rnd(3, 16);
        const k = g === 90 ? ans(a / 2) : g === 60 ? ans(a / 3, "√3") : ans(a);
        return {labels: {a, al: g + "°", R: "?"}, step: 1, data: `${a_} = ${a}, ${al} = ${g}°`, q: "Сырттай сызылған шеңбердің радиусын табыңыз.",
          ans: k, wrong: g === 60 ? [ans(a / 3), ans(2 * a / 3, "√3"), ans(a)] : [ans(2 * a), ans(k.k + 1), ans(a + 2)], work: eq("2" + R_, fr(a, SIN(g + "°"))) + "; " + eq(R_, fmtAns(k))};
      }
      if(r < .75){
        const R = rnd(2, 12), k = g === 90 ? ans(2 * R) : g === 60 ? ans(R, "√3") : ans(R);
        return {labels: {a: "?", al: g + "°", R}, step: 1, data: `${R_} = ${R}, ${al} = ${g}°`, q: al + "-ға қарсы жатқан " + a_ + " қабырғасын табыңыз.",
          ans: k, wrong: g === 60 ? [ans(R), ans(2 * R, "√3"), ans(2 * R)] : [ans(k.k * 2), ans(k.k + 1), ans(R + 3)], work: eq(a_, "2" + R_ + DOT + SIN(g + "°"), fmtAns(k))};
      }
      const [x, y] = pick([[30, 90], [90, 30], [30, 60], [60, 30]]), a = x === 90 || x === 60 ? 6 * rnd(1, 3) : rnd(2, 12);
      const val = a * Math.sin(y * D2R) / Math.sin(x * D2R), k = Math.abs(val - Math.round(val)) < 1e-9 ? ans(Math.round(val)) : ans(Math.round(val / Math.sqrt(3)), "√3");
      return {labels: {a, al: x + "°", R: ""}, step: 1, data: `${a_} = ${a}, ${al} = ${x}°, ${be} = ${y}°`, q: be + " бұрышына қарсы жатқан " + b_ + " қабырғасын табыңыз.",
        ans: k, wrong: k.u ? [ans(k.k), ans(2 * k.k, "√3"), ans(a)] : [ans(a), ans(k.k + 2), ans(2 * k.k)], work: eq(b_, fr(a_ + DOT + SIN(be), SIN(al)), fmtAns(k))};
    },
    play: {
      hint: "A төбесін шеңбер бойымен жылжытып көр: α бұрышы өзгермейді!",
      p: {t: 155},
      drag: [{at: p => polar(O_S, R_S, p.t), set: (p, x, y) => { let t = dirOf(O_S, [x, y]); if(t < 0) t += 360; p.t = clamp(Math.round(t), 34, 241); }}],
      draw: p => { const A = polar(O_S, R_S, p.t), B = polar(O_S, R_S, 25), C = polar(O_S, R_S, 250);
        return `<circle cx="150" cy="105" r="85" class="ring0"/>` + poly([A, B, C], "sh") + seg(B, C, "ln o w") + angMark(A, B, C, 22, "i", fdeg(angAt(A, B, C)), null, 42) + dotAt(O_S); },
      out: p => { const A = polar(O_S, R_S, p.t), B = polar(O_S, R_S, 25), C = polar(O_S, R_S, 250), a = len2(B, C) / 17, s = Math.sin(angAt(A, B, C) * D2R);
        return eq(fr(a_, SIN(al)), fr(fnum(a), dd(s)), fnum(a / s), "2" + R_) + `<span class="pn">${eq(R_, "5")}</span>`; }
    }
  },
  {
    id: "trmid", lvl: 2, parent: "mid", name: "Трапецияның орта сызығы", kind: "trmid", cardStep: 1,
    f: eq(m_, fr(a_ + " + " + b_, "2")),
    why: "Диагональ трапецияны екі үшбұрышқа бөледі; орта сызық — олардың орта сызықтарының қосындысы: " + fr(b_, "2") + " + " + fr(a_, "2") + ".",
    steps: [
      {t: "Трапецияның табандары — " + a_ + " және " + b_ + ". Орта сызық бүйір қабырғалардың орталарын қосады.", m: ""},
      {t: "Диагональ жүргіземіз: трапеция екі үшбұрышқа бөлінеді.", m: ""},
      {t: "Жоғарғы үшбұрышта орта сызықтың сол бөлігі — сол үшбұрыштың орта сызығы.", m: eq("MK", fr(b_, "2")), th: "mid"},
      {t: "Төменгі үшбұрышта оң бөлігі — оның орта сызығы.", m: eq("KN", fr(a_, "2")), th: "mid"},
      {t: "Екі бөлікті қосамыз.", m: eq(m_, fr(b_, "2") + " + " + fr(a_, "2"), fr(a_ + " + " + b_, "2")), th: "sum"}
    ],
    ex: {q: "Трапецияның табандары 7 және 13. Орта сызығы қанша?", a: eq(m_, fr("7 + 13", "2"), "10")},
    wrongs: [eq(m_, a_ + " + " + b_), eq(m_, fr(a_ + " − " + b_, "2")), eq(m_, fr(a_ + DOT + b_, "2"))],
    gen(){
      const r = Math.random(), b = rnd(2, 12), a = b + 2 * rnd(1, 6), mm = (a + b) / 2;
      if(r < .45) return {labels: {a, b, m: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}`, q: "Трапецияның орта сызығын табыңыз.",
        ans: ans(mm), wrong: [ans(a + b), ans((a - b) / 2), ans(mm + 2)], work: eq(m_, fr(`${a} + ${b}`, "2"), mm)};
      if(r < .75) return {labels: {a: "?", b, m: mm}, step: 1, data: `${m_} = ${mm}, ${b_} = ${b}`, q: "Үлкен табанын табыңыз.",
        ans: ans(a), wrong: [ans(mm - b > 0 ? mm - b : mm + b + 1), ans(mm + b), ans(2 * mm)], work: eq(a_, "2" + m_ + " − " + b_, `${2 * mm} − ${b}`, a)};
      const h = rnd(2, 10);
      return {labels: {a: "", b: "", m: mm}, step: 1, data: `${m_} = ${mm}, ${h_} = ${h}`, q: "Трапецияның ауданын табыңыз (" + h_ + " — биіктігі).",
        ans: ans(mm * h), wrong: [ans(mm * h / 2 | 0 || 1), ans(mm + h), ans(2 * mm * h)], work: eq(S, fr(a_ + " + " + b_, "2") + DOT + h_, m_ + DOT + h_, `${mm}·${h}`, mm * h)};
    }
  },
  {
    id: "pdiag", lvl: 3, parent: "med", name: "Параллелограмм диагональдары", kind: "pdiag", cardStep: 1,
    f: eq(sup(d1, 2) + " + " + sup(d2, 2), "2(" + AB2 + ")"),
    why: "Диагональдар қақ бөлінеді, сондықтан " + fr(d1, "2") + " — ABD үшбұрышының медианасы. Медиана формуласын жазсақ, шығады.",
    steps: [
      {t: "Параллелограммның қабырғалары — " + a_ + " және " + b_ + ", диагональдары — " + d1 + " және " + d2 + ".", m: ""},
      {t: "Диагональдар қиылысу нүктесінде қақ бөлінеді.", m: eq("AO", fr(d1, "2")), th: "pbis"},
      {t: "ABD үшбұрышында AO — BD-ға жүргізілген медиана.", m: eq(sup("(" + fr(d1, "2") + ")", 2), fr("2" + q2("a") + " + 2" + q2("b") + " − " + sup(d2, 2), "4")), th: "med"},
      {t: "Екі жағын 4-ке көбейтеміз.", m: eq(sup(d1, 2) + " + " + sup(d2, 2), "2(" + AB2 + ")"), th: "alg"}
    ],
    ex: {q: "Ромбтың диагональдары 6 және 8. Қабырғасы қанша?", a: eq("36 + 64", "4" + q2("a")) + "; " + eq(a_, "5")},
    wrongs: [eq(sup(d1, 2) + " + " + sup(d2, 2), AB2), eq(d1 + " + " + d2, "2(" + a_ + " + " + b_ + ")"), eq(sup(d1, 2) + " + " + sup(d2, 2), "4(" + AB2 + ")")],
    gen(){
      if(Math.random() < .65){
        const [a, b, x, y] = pick(PDIAG), sw = Math.random() < .5, g1 = sw ? y : x, g2 = sw ? x : y;
        return {labels: {a, b, d1: g1, d2: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${d1} = ${g1}`, q: "Параллелограммның екінші диагоналін табыңыз.",
          ans: ans(g2), wrong: [ans(a + b), ans(Math.round(Math.sqrt(Math.abs(a*a + b*b - g1*g1))) || g2 + 1), ans(g2 + 1)],
          work: eq(sup(d2, 2), `2(${n2(a)} + ${n2(b)}) − ${n2(g1)}`, g2 * g2) + "; " + eq(d2, g2)};
      }
      const [p, q, c] = pick(PYT.slice(0, 8));
      return {labels: {a: "?", b: "", d1: 2 * p, d2: 2 * q}, step: 1, data: `ромбтың диагональдары ${d1} = ${2 * p}, ${d2} = ${2 * q}`, q: "Ромбтың қабырғасын табыңыз.",
        ans: ans(c), wrong: [ans(p + q), ans(2 * c), ans(c + 1)], work: eq(sup(d1, 2) + " + " + sup(d2, 2), "4" + q2("a")) + "; " + eq(q2("a"), fr(`${n2(2 * p)} + ${n2(2 * q)}`, "4"), c * c) + "; " + eq(a_, c)};
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 19.5h16L9 5z" fill="currentColor" fill-opacity=".2"/><path d="M9 15.5h4v4"/></svg>`;
TOPICS.push({id: "trg", name: "Үшбұрыш", icon: ICON, eyebrow: "Планиметрия · Үшбұрыш", sym: "", F: TRI_F,
   lead: n => `${n} формула екі түбірден — Пифагор теоремасы мен ұқсастықтан шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Формуласы қандай?", qPick: "Суреттегі үшбұрышқа қай формула дұрыс?", qFind: "Табыңыз.",
   root: "pyth", rootBtn: "Пифагордан бастау",
   ABL: {pyth: "Пифагордан", simt: "Ұқсастықтан", cosl: "Косинустар теоремасынан", trig: "Синус пен косинустан", mid: "Орта сызықтан", med: "Медианадан"},
   LVL: ["Екі түбір", "Пифагор мен ұқсастықтан", "Теоремалардан шығады", "Медианадан шығады"]});
}
