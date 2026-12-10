"use strict";
/* =====================================================================
   ТАҚЫРЫП: БҰРЫШТАР — 8 ереже, түбірі сыбайлас бұрыштар (жазыңқы бұрыш 180°).
   Сыбайлас → вертикаль, параллель түзулер → үшбұрыштың бұрыштары →
   сыртқы бұрыш, көпбұрыш → дұрыс көпбұрыш, диагональдар
   ===================================================================== */
{
const al = v("α"), be = v("β"), ga = v("γ"), de = v("δ"), nn = v("n");
const SN = sb("S", "n"), N2 = "(" + nn + " − 2)", N3 = "(" + nn + " − 3)";
const AB_ = al + " + " + be, ABG = al + " + " + be + " + " + ga;
const kx = k => (k === 1 ? "" : k) + "x";

/* қадамдағы қозғалыс: M нүктесін айнала 180°, d векторына жылжу */
const half = (M, n, from) => ({"data-v": String(from || n), "data-tf": `1:rotate(0deg)|${n}:rotate(180deg)`, "data-origin": `${M[0].toFixed(1)}px ${M[1].toFixed(1)}px`});
const move = (d, n, from) => ({"data-v": String(from || n), "data-tf": `1:translate(0px,0px)|${n}:translate(${d[0].toFixed(1)}px,${d[1].toFixed(1)}px)`});
const flip = (p, M) => [2 * M[0] - p[0], 2 * M[1] - p[1]];
/* бұрыштың белгісінің қашықтығы: segs кесінділерін қимайтын, r0-ге ең жақын (сүйір бұрышта алысырақ) */
const lrOf = (V, A, B, s, segs, r0) => s ? angLabR(V, A, B, s, segs, r0, r0 - 6) : r0;
/* үшбұрыштың табанындағы бұрыштарды кішірейту коэффициенті: үшінші бұрыш кемінде 46° болсын */
const sharp = (a, b) => Math.min(1, 134 / (a + b));
/* үшбұрышқа іштей сызылған шеңбердің центрі — белгіге ең кең орын */
const inC = T => { const a = len2(T[1], T[2]), b = len2(T[0], T[2]), c = len2(T[0], T[1]), s = a + b + c; return [(a * T[0][0] + b * T[1][0] + c * T[2][0]) / s, (a * T[0][1] + b * T[1][1] + c * T[2][1]) / s]; };
/* көпбұрыштың төбелері: төменгі қабырғасы көлденең */
const NG = (n, R = 80, C = [150, 102]) => ngon(C, R, n, 90 + 180 / n);
/* қабырға саны белгісіз көпбұрыш */
function openPoly(){
  const V = ngon([150, 102], 80, 9, 110);
  let g = poly(V, "shl") + path("M" + V.slice(0, 6).map(p => P([p])).join(" L"), "ln");
  for(const p of V.slice(0, 6)) g += dotAt(p, null, 2.2);
  return g + lab(150, 110, "n = ?");
}
/* параллель түзулер: a (y = ya), b (y = yb), қиюшы c — көлбеулігі th°.
   Қиюшы тым жатық болса, түзулер жақындайды — сурет кенепке сыяды. S — белгі қиюға тиіс емес сызықтар */
function pgeo(th){
  const t = Math.tan(th * D2R), h = Math.min(40, 90 * Math.abs(t)), k = h / t, ya = 100 - h, yb = 100 + h;
  const A = [150 + k, ya], B = [150 - k, yb], u = unit2(B, A), T0 = [B[0] - u[0] * 44, B[1] - u[1] * 44], T1 = [A[0] + u[0] * 44, A[1] + u[1] * 44];
  return {A, B, ya, yb, u, T0, T1, S: [[[18, ya], [282, ya]], [[18, yb], [282, yb]], [T0, T1]]};
}
function pbase(G){
  /* қиюшы жатық болса, оның ұшы a түзуінің оң жағына жетеді — онда «a» белгісі сол жақта */
  const {ya, yb} = G, r = G.u[0] >= 0, ax = r && G.T1[0] > 236 ? 26 : 274;
  /* параллельдік белгісі (>) қиюшының қиып өтетін нүктелерінен алыс тұрсын */
  const mx = [52, 150, 242].reduce((b, x) => Math.min(Math.abs(x - G.A[0]), Math.abs(x - G.B[0])) > Math.min(Math.abs(b - G.A[0]), Math.abs(b - G.B[0])) ? x : b);
  return seg([18, ya], [282, ya], "ln") + seg([18, yb], [282, yb], "ln") + seg(G.T0, G.T1, "ln")
    + path(`M${mx} ${ya - 5} l6 5 l-6 5 M${mx} ${yb - 5} l6 5 l-6 5`, "mk")
    + lab(ax, ya - 8, "a", {sm: true}) + lab(274, yb - 8, "b", {sm: true}) + lab(G.T1[0] + (r ? 8 : -8), G.T1[1] + 10, "c", {a: r ? "start" : "end", sm: true});
}
/* G түзулеріндегі V төбесінің бұрышы: белгі сызықтарды қимайды */
const pAng = (G, V, P1, P2, r, c, s, o, lr) => { const l = lrOf(V, P1, P2, s, G.S, lr); return angMark(V, P1, P2, Math.max(r, l - (lr - r)), c, s, o, l); };
/* сыбайлас бұрыштың суреті (play үшін де) */
const OA = [150, 148];
function adjBase(a, la, lb){
  const C = polar(OA, 112, -a), R = [278, 148], W = [22, 148], S = [[W, R], [OA, C]], r1 = lrOf(OA, R, C, la, S, 48), r2 = lrOf(OA, C, W, lb, S, 45);
  return seg(W, R, "ln") + seg(OA, C, "ln")
    + angMark(OA, R, C, Math.max(30, r1 - 18), "o", la, null, r1) + angMark(OA, C, W, Math.max(25, r2 - 20), "i", lb, null, r2) + dotAt(OA);
}
function vgeo(a){ const O = [150, 100], f2 = 20 - a; return {O, P1: polar(O, 120, 20), P3: polar(O, 120, 200), P2: polar(O, 120, f2), P4: polar(O, 120, f2 + 180)}; }

/* ---------- суреттер ---------- */
Object.assign(FIG, {
  adj(Lb){
    const a = L(Lb, "deg", 55), C = polar(OA, 112, -a), side = a < 90 ? -135 : -45;
    let g = path(`M${OA[0]} ${OA[1]} L${OA[0] + 46} ${OA[1]} A46 46 0 0 0 ${OA[0] - 46} ${OA[1]} Z`, "shl", {"data-v": "1-1"});
    g += labAt(polar(OA, 64, -90), "180°", {v: "1-1"});
    g += seg([22, 148], [278, 148], "ln") + segD(OA, C, "ln", {"data-v": "2"});
    const la = L(Lb, "al", "α"), lb = L(Lb, "be", "β"), S = [[[22, 148], [278, 148]], [OA, C]], r1 = lrOf(OA, [278, 148], C, la, S, 48), r2 = lrOf(OA, C, [22, 148], lb, S, 45);
    g += angMark(OA, [278, 148], C, Math.max(30, r1 - 18), "o", la, {"data-v": "2"}, r1);
    g += angMark(OA, C, [22, 148], Math.max(25, r2 - 20), "i", lb, {"data-v": "2"}, r2);
    g += pathD(`M${OA[0] + 70} ${OA[1]} A70 70 0 0 0 ${OA[0] - 70} ${OA[1]}`, "mk", {"data-v": "3"});
    g += labAt(polar(OA, 92, side), "180°", {v: "3"});
    return g + dotAt(OA) + lab(OA[0], OA[1] + 22, "O", {sm: true});
  },
  vert(Lb){
    const G = vgeo(L(Lb, "deg", 60)), O = G.O;
    let g = seg(G.P3, G.P1, "ln") + seg(G.P4, G.P2, "ln");
    g += angMark(O, G.P2, G.P1, 28, "o", L(Lb, "al", "α"), null, 46);
    g += angMark(O, G.P1, G.P4, 22, "i", L(Lb, "be", "β"), {"data-v": "2"}, 42);
    g += angMark(O, G.P4, G.P3, 28, "o", L(Lb, "ga", "γ"), {"data-v": "3"}, 46);
    if(L(Lb, "de", "")) g += angMark(O, G.P3, G.P2, 22, "k", Lb.de, null, 42);
    /* 4-қадам: α-ның көшірмесі O-ны айнала 180°-қа бұрылып, γ-ға түседі */
    g += angMark(O, G.P2, G.P1, 28, "o", "", {"data-v": "4", "data-tf": "1:rotate(0deg)|4:rotate(180deg)", "data-origin": `${O[0]}px ${O[1]}px`});
    return g + dotAt(O);
  },
  paral(Lb){
    const G = pgeo(L(Lb, "deg", 60)), A = G.A, B = G.B, La = [18, G.ya], Ra = [282, G.ya], Lb_ = [18, G.yb], Rb = [282, G.yb];
    let g = pbase(G);
    g += pAng(G, A, La, B, 24, "o", L(Lb, "al", "α"), null, 40);
    g += pAng(G, B, Rb, A, 24, "i", L(Lb, "be", "β"), null, 40);
    /* α′ — β-мен сәйкес бұрыш; 3-қадамда c бойымен төмен жылжиды */
    g += angMark(A, Ra, G.T1, 24, "i", "α′", {"data-v": "2"}, 40);
    g += angMark(A, Ra, G.T1, 24, "i", "", move([B[0] - A[0], B[1] - A[1]], 3));
    /* 4-қадам: α A-ны айнала 180°-қа бұрылып, α′-ке түседі */
    g += angMark(A, La, B, 24, "o", "", half(A, 4));
    g += pAng(G, B, Lb_, A, 20, "t", L(Lb, "ga", "γ"), {"data-v": L(Lb, "g1", 0) ? "1" : "5"}, 36);
    return g + dotAt(A) + dotAt(B);
  },
  tsum(Lb){
    /* төбедегі бұрыш тым сүйір болса (< 46°), үшбұрыш масштабсыз сызылады: әйтпесе тым жіңішке болып, белгілер сыймайды */
    const k = sharp(L(Lb, "A", 62), L(Lb, "B", 50));
    const [A, B, C] = fitTri(L(Lb, "A", 62) * k, L(Lb, "B", 50) * k), MA = mid2(A, C), MB = mid2(B, C), w = (B[0] - A[0]) * .42;
    const S = [[A, B], [B, C], [C, A]], la = L(Lb, "al", "α"), lb = L(Lb, "be", "β"), lg = L(Lb, "ga", "γ");
    const rA = lrOf(A, B, C, la, S, 40), rB = lrOf(B, C, A, lb, S, 40), qA = Math.max(24, rA - 16), qB = Math.max(24, rB - 16);
    let g = poly([A, B, C], "sh");
    g += angMark(A, B, C, qA, "o", la, null, rA);
    g += angMark(B, C, A, qB, "i", lb, null, rB);
    if(lg === "90°") g += ra(C, unit2(C, A), unit2(C, B));
    else { const rC = lrOf(C, A, B, lg, S, 35); g += angMark(C, A, B, Math.max(20, rC - 15), "t", lg, null, rC); }
    g += segD([C[0] - w, C[1]], [C[0] + w, C[1]], "ln", {"data-v": "2"});
    /* 3-қадам: α мен β қабырғалардың ортасын айнала 180°-қа бұрылып, C-ға түседі */
    g += angMark(A, B, C, qA, "o", "", half(MA, 3)) + angMark(B, C, A, qB, "i", "", half(MB, 3));
    g += labAt(flip(angPos(A, B, C, rA), MA), "α", {v: "3"}) + labAt(flip(angPos(B, C, A, rB), MB), "β", {v: "3"});
    g += pathD(`M${P([[C[0] + 48, C[1]]])} A48 48 0 0 1 ${P([[C[0] - 48, C[1]]])}`, "mk", {"data-v": "4"});
    g += lab(C[0], C[1] - 9, "180°", {v: "4"});
    return g;
  },
  ext(Lb){
    const k = sharp(L(Lb, "A", 50), L(Lb, "B", 62));
    const [A, B, C] = fitTri(L(Lb, "A", 50) * k, L(Lb, "B", 62) * k, [22, 32, 226, 166]), D = [B[0] + 66, B[1]], MB = mid2(B, C);
    const S = [[A, B], [B, C], [C, A], [B, D]], la = L(Lb, "al", "α"), lb = L(Lb, "be", "β"), lg = L(Lb, "ga", "γ"), ld = L(Lb, "de", "δ");
    const rA = lrOf(A, B, C, la, S, 40), rC = lrOf(C, A, B, lb, S, 35), rB = lrOf(B, C, A, lg, S, 32), rD = lrOf(B, D, C, ld, S, 52);
    const qA = Math.max(24, rA - 16), qC = Math.max(20, rC - 15);
    let g = poly([A, B, C], "sh") + seg(B, D, "ln");
    g += angMark(A, B, C, qA, "o", la, null, rA);
    g += angMark(C, A, B, qC, "i", lb, null, rC);
    g += angMark(B, C, A, Math.max(18, rB - 14), "t", lg, {"data-v": L(Lb, "g1", 0) ? "1-3" : "2-3"}, rB);
    g += angMark(B, D, C, Math.max(32, rD - 20), "k", ld, null, rD);
    /* 4-қадам: α AB бойымен B-ға жылжиды, β BC-ның ортасын айнала бұрылады — екеуі δ-ны толтырады */
    g += angMark(A, B, C, qA, "o", "", move([B[0] - A[0], 0], 4));
    g += angMark(C, A, B, qC, "i", "", half(MB, 4));
    /* көшірмелердің белгілері δ доғасының (r = 32) сыртында */
    const pa = angPos(A, B, C, 40);
    g += labAt([pa[0] + B[0] - A[0], pa[1]], "α", {v: "4", sm: true}) + labAt(flip(angPos(C, A, B, 42), MB), "β", {v: "4", sm: true});
    return g;
  },
  nsum(Lb){
    const n = L(Lb, "n", 6);
    if(!n) return openPoly();
    const V = NG(n), C3 = ["sh2", "sh3", "hl"];
    let g = poly(V, "sh");
    for(let k = 1; k <= n - 2; k++){
      const T = [V[0], V[k], V[k + 1]];
      g += poly(T, C3[(k - 1) % 3], {"data-v": "2"});
      g += labAt(inC(T), "180°", {v: "3", sm: true});
    }
    for(let k = 2; k <= n - 2; k++) g += segD(V[0], V[k], "ln", {"data-v": "2"});
    for(const p of V) g += dotAt(p, null, 2.2);
    return g;
  },
  reg(Lb){
    const n = L(Lb, "n", 6);
    if(!n) return openPoly();
    const C0 = [150, 100], V = ngon(C0, n > 8 ? 70 : 62, n, 90 + 180 / n), C3 = ["o", "i", "t"];
    let g = poly(V, "sh");
    for(let k = 0; k < n; k++) g += angArc(V[k], V[(k + n - 1) % n], V[(k + 1) % n], 11, "mk");
    g += angLab(V[0], V[n - 1], V[1], 25, L(Lb, "al", "α"), {v: "1-2"});
    /* сыртқы бұрыштар: қабырғаның созындысы (пунктир) мен келесі қабырға арасында */
    const Es = V.map((q, k) => { const u = unit2(V[(k + n - 1) % n], q); return [q[0] + u[0] * 30, q[1] + u[1] * 30]; });
    const S = V.map((q, k) => [q, V[(k + 1) % n]]).concat(V.map((q, k) => [q, Es[k]]));
    for(let k = 0; k < n; k++){
      const E = Es[k];
      g += seg(V[k], E, "dash", {"data-v": "3-3"});
      g += angMark(V[k], E, V[(k + 1) % n], 18, C3[k % 3], "", {"data-v": "3", "data-tf": `1:translate(0px,0px)|4:translate(${(C0[0] - V[k][0]).toFixed(1)}px,${(C0[1] - V[k][1]).toFixed(1)}px)`});
      if(k === 0) g += angLab(V[k], E, V[1], lrOf(V[k], E, V[1], "β", S, 30), "β", {v: "3-3"});
    }
    g += lab(C0[0], C0[1] - 26, "360°", {v: "4", sm: true});
    return g;
  },
  ndiag(Lb){
    const n = L(Lb, "n", 6);
    if(!n) return openPoly();
    const V = NG(n), C3 = ["ln o", "ln i", "ln"];
    let g = poly(V, "sh");
    for(let k = 2; k <= n - 2; k++) g += segD(V[0], V[k], "ln o", {"data-v": "2-2"});
    for(let i = 0; i < n; i++) for(let j = 0; j < n; j++){
      const dj = (j - i + n) % n;
      if(dj < 2 || dj > n - 2) continue;
      g += segD(V[i], mid2(V[i], V[j]), C3[i % 3], {"data-v": "3"});
    }
    for(const p of V) g += dotAt(p, null, 2.4);
    return g + dotAt(V[0], {"data-v": "2-2"}, 4.2);
  }
});

/* ---------- «Өзің байқап көр» үшін: сан → «128,6°» ---------- */
const polyFan = n => { const V = NG(n, 78); let g = poly(V, "sh"); for(let k = 1; k <= n - 2; k++) g += poly([V[0], V[k], V[k + 1]], ["sh2", "sh3", "hl"][(k - 1) % 3]); return g; };

/* ---------- БҰРЫШТАР ---------- */
const ANG_F = [
  {
    id: "adj", lvl: 0, name: "Сыбайлас бұрыштар", kind: "adj", cardStep: 2,
    f: eq(AB_, "180°"),
    why: "Сыбайлас бұрыштар бірге жазыңқы бұрышты толтырады, ал жазыңқы бұрыш — 180°.",
    steps: [
      {t: "Түзудің бойындағы O нүктесі жазыңқы бұрыш құрайды — бұл жарты айналым.", m: "жазыңқы бұрыш = 180°"},
      {t: "O-дан сәуле жүргіземіз. Ол жазыңқы бұрышты екіге бөледі: " + al + " мен " + be + " — сыбайлас бұрыштар.", m: ""},
      {t: "Екеуі бірге жазыңқы бұрышты дәл толтырады.", m: eq(AB_, "180°"), th: "flat"}
    ],
    ex: {q: al + " = 130°. Оған сыбайлас " + be + " бұрышы қанша?", a: eq(be, "180° − 130°", "50°")},
    wrongs: [eq(AB_, "90°"), eq(AB_, "360°"), eq(al, be)],
    gen(){
      const r = Math.random();
      if(r < .45){
        const a = pick([25, 35, 40, 50, 65, 70, 75, 110, 115, 125, 130, 140, 145, 155]);
        return {labels: {deg: a, al: a + "°", be: "?"}, step: 2, data: `${al} = ${a}°`, q: "Сыбайлас " + be + " бұрышын табыңыз.",
          ans: ans(180 - a, "°"), wrong: [ans(a, "°"), ans(Math.abs(90 - a), "°"), ans(360 - a, "°")], work: eq(be, `180° − ${a}°`, (180 - a) + "°")};
      }
      if(r < .75){
        const d = 10 * rnd(2, 10), a = (180 + d) / 2;
        return {labels: {deg: a, al: "?", be: ""}, step: 2, data: `${al} − ${be} = ${d}°`, q: "Сыбайлас бұрыштардың үлкенін табыңыз.",
          ans: ans(a, "°"), wrong: [ans(a - d, "°"), ans(180 - d, "°"), ans(90 + d, "°")],
          work: eq(AB_, "180°") + "; " + eq(al, fr(`180° + ${d}°`, "2"), a + "°")};
      }
      const k = pick([2, 3, 4, 5, 8, 9]), b = 180 / (k + 1);
      return {labels: {deg: 180 - b, al: k + "x", be: "x"}, step: 2, data: `${al} : ${be} = ${k} : 1`, q: be + " бұрышын табыңыз.",
        ans: ans(b, "°"), wrong: [ans(180 - b, "°"), ans(2 * b, "°"), ans(b + 10, "°")],
        work: eq(k + v("x") + " + " + v("x"), "180°") + "; " + eq(v("x"), fr("180°", k + 1), b + "°")};
    },
    play: {
      hint: "Сәулені жылжытып көр: бұрыштар өзгереді, ал қосындысы өзгермейді.",
      p: {a: 55},
      drag: [{at: p => polar(OA, 104, -p.a), set: (p, x, y) => { p.a = Math.round(upAng(OA, x, y, 4, 176)); }}],
      draw: p => adjBase(p.a, p.a + "°", (180 - p.a) + "°"),
      out: p => eq(AB_, `${p.a}° + ${180 - p.a}°`, "180°")
    }
  },
  {
    id: "vert", lvl: 1, parent: "adj", name: "Вертикаль бұрыштар", kind: "vert", cardStep: 3,
    f: eq(al, ga),
    why: al + " да, " + ga + " да " + be + "-ға сыбайлас: " + eq(al, "180° − " + be, ga) + ".",
    steps: [
      {t: "Екі түзу O нүктесінде қиылысады. " + al + " мен " + ga + " қарама-қарсы жатыр — олар вертикаль бұрыштар.", m: ""},
      {t: al + " мен " + be + " бірге жазыңқы бұрыш құрайды.", m: eq(AB_, "180°"), th: "adj"},
      {t: be + " мен " + ga + " да бірге жазыңқы бұрыш құрайды.", m: eq(be + " + " + ga, "180°"), th: "adj"},
      {t: "Екі теңдіктен: " + al + " да, " + ga + " да 180° − " + be + "-ға тең. Суретте: " + al + " O-ны айнала 180°-қа бұрылса, " + ga + "-ға дәл түседі.", m: eq(al, "180° − " + be, ga), th: "cmp"}
    ],
    ex: {q: "Екі түзу қиылысқанда пайда болған екі бұрыштың қосындысы 100°. Әрқайсысы неше градус?", a: "сыбайлас болса, қосындысы 180° болар еді, демек вертикаль: " + eq(al, ga, "50°")},
    wrongs: [eq(al + " + " + ga, "180°"), eq(al + " + " + ga, "90°"), eq(al, "2" + ga)],
    gen(){
      const a = pick([30, 35, 40, 45, 50, 55, 65, 70, 75, 80, 100, 110, 120, 130, 140]), r = Math.random();
      if(r < .4) return {labels: {deg: a, al: "?", be: "", ga: "?"}, step: 3, data: `${al} + ${ga} = ${2 * a}°`, q: al + " бұрышын табыңыз.",
        ans: ans(a, "°"), wrong: [ans(180 - a, "°"), ans(2 * a, "°"), ans(a + 20, "°")], work: eq(al, ga) + "; " + eq(al, fr(2 * a + "°", "2"), a + "°")};
      if(r < .7) return {labels: {deg: a, al: "", be: "", ga: "", de: "?"}, step: 3, data: `${al} + ${be} + ${ga} = ${180 + a}°`, q: "Төртінші " + de + " бұрышын табыңыз.",
        ans: ans(180 - a, "°"), wrong: [ans(a, "°"), ans(360 - a, "°"), ans(90, "°")],
        work: "төртінші = " + be + "; " + eq(al + " + " + be + " + " + ga, "180° + " + al) + "; " + eq(al, a + "°") + "; " + eq(be, (180 - a) + "°")};
      return {labels: {deg: a, al: "", be: (180 - a) + "°", ga: "?"}, step: 3, data: `${be} = ${180 - a}°`, q: ga + " бұрышын табыңыз.",
        ans: ans(a, "°"), wrong: [ans(180 - a, "°"), ans(360 - a, "°"), ans(Math.abs(90 - a) || 45, "°")], work: eq(ga, "180° − " + be, `180° − ${180 - a}°`, a + "°")};
    },
    play: {
      hint: "Түзуді бұрып көр: қарама-қарсы бұрыштар әрдайым тең.",
      p: {a: 60},
      drag: [{at: p => vgeo(p.a).P2, set: (p, x, y) => { const t = dirOf([150, 100], [x, y]); p.a = clamp(Math.round(((20 - t) % 180 + 180) % 180), 8, 172); }}],
      draw: p => { const G = vgeo(p.a), O = G.O, s1 = p.a + "°", s2 = (180 - p.a) + "°";
        return seg(G.P3, G.P1, "ln") + seg(G.P4, G.P2, "ln") + angMark(O, G.P2, G.P1, 28, "o", s1, null, 48) + angMark(O, G.P4, G.P3, 28, "o", s1, null, 48)
          + angMark(O, G.P1, G.P4, 22, "i", s2, null, 46) + angMark(O, G.P3, G.P2, 22, "i", s2, null, 46) + dotAt(O); },
      out: p => eq(al, ga, p.a + "°") + ",&nbsp; " + eq(be, de, (180 - p.a) + "°")
    }
  },
  {
    id: "paral", lvl: 1, parent: "adj", name: "Параллель түзулер", sub: "қиюшы", kind: "paral", cardStep: 1,
    f: eq(al, be), f2: eq(al + " + " + ga, "180°"),
    why: "Айқыш бұрыштар тең (" + al + " = " + be + "), тұстас бұрыштардың қосындысы 180° (" + al + " + " + ga + ").",
    steps: [
      {t: v("a") + " ∥ " + v("b") + ", оларды " + v("c") + " түзуі қиып өтеді. " + al + " мен " + be + " — айқыш бұрыштар: " + v("c") + "-ның екі жағында, " + v("a") + " мен " + v("b") + "-ның арасында.", m: ""},
      {t: "α′ — " + be + "-мен сәйкес бұрыш: екеуі де өз қиылысында бірдей орында (оң жақта, жоғарыда).", m: ""},
      {t: "Жоғарғы қиылысты " + v("c") + " бойымен төмен жылжытамыз: " + v("a") + " түзуі " + v("b") + " түзуіне, α′ бұрышы " + be + "-ға дәл түседі.", m: eq("α′", be), th: "corr"},
      {t: al + "-ның көшірмесін A нүктесін айнала 180°-қа бұрамыз — ол α′-ке дәл түседі.", m: eq(al, "α′", be), th: "vert"},
      {t: ga + " мен " + be + " бірге жазыңқы бұрыш құрайды, ал " + be + " = " + al + ". Сондықтан тұстас бұрыштар:", m: eq(al + " + " + ga, "180°"), th: "adj"}
    ],
    ex: {q: v("a") + " ∥ " + v("b") + ". Тұстас бұрыштардың бірі екіншісінен 40° үлкен. Кішісі қанша?", a: eq(al + " + " + ga, "180°") + "; " + eq(al, fr("180° − 40°", "2"), "70°")},
    wrongs: [eq(AB_, "180°"), eq(AB_, "90°"), eq(al, "2" + be)],
    gen(){
      const r = Math.random(), t = pick([35, 40, 45, 50, 55, 65, 70, 75]), ab = v("a") + " ∥ " + v("b");
      if(r < .3) return {labels: {deg: t, al: t + "°", be: "?"}, step: 1, data: `${ab}, ${al} = ${t}°`, q: be + " бұрышын табыңыз.",
        ans: ans(t, "°"), wrong: [ans(180 - t, "°"), ans(90 - t, "°"), ans(2 * t, "°")], work: eq(be, al, t + "°") + " — айқыш бұрыштар"};
      if(r < .55) return {labels: {deg: t, al: t + "°", be: "", ga: "?", g1: 1}, step: 1, data: `${ab}, ${al} = ${t}°`, q: ga + " бұрышын табыңыз.",
        ans: ans(180 - t, "°"), wrong: [ans(t, "°"), ans(90 - t, "°"), ans(360 - t, "°")], work: eq(ga, `180° − ${t}°`, (180 - t) + "°") + " — тұстас бұрыштар"};
      if(r < .8){
        const [p, q] = pick([[1, 2], [1, 3], [1, 5], [2, 7], [4, 5], [1, 4], [2, 3], [7, 11], [5, 7], [1, 8]]), x = 180 * p / (p + q);
        return {labels: {deg: x, al: kx(p), be: "", ga: kx(q), g1: 1}, step: 1, data: `${ab}, ${al} : ${ga} = ${p} : ${q}`, q: "Тұстас бұрыштардың кішісін табыңыз.",
          ans: ans(x, "°"), wrong: [ans(180 - x, "°"), ans(Math.round(90 * p / (p + q)), "°"), ans(x + 10, "°")],
          work: eq(p + v("x") + " + " + q + v("x"), "180°") + "; " + eq(v("x"), fr("180°", p + q), (180 / (p + q)) + "°") + "; " + eq(al, x + "°")};
      }
      return {labels: {deg: t, al: "?", be: "?"}, step: 1, data: `${ab}, ${AB_} = ${2 * t}°`, q: al + " бұрышын табыңыз.",
        ans: ans(t, "°"), wrong: [ans(2 * t, "°"), ans(180 - 2 * t, "°"), ans(180 - t, "°")], work: eq(al, be) + "; " + eq(al, fr(2 * t + "°", "2"), t + "°")};
    },
    play: {
      hint: "Қиюшыны бұрып көр: айқыш бұрыштар тең болып қала береді.",
      p: {t: 60},
      drag: [{at: p => pgeo(p.t).T1, set: (p, x, y) => { p.t = Math.round(upAng([150, 100], x, y, 22, 158)); }}],
      draw: p => { const G = pgeo(p.t);
        return pbase(G) + pAng(G, G.A, [18, G.ya], G.B, 24, "o", p.t + "°", null, 42) + pAng(G, G.B, [282, G.yb], G.A, 24, "i", p.t + "°", null, 42)
          + pAng(G, G.B, [18, G.yb], G.A, 20, "t", (180 - p.t) + "°", null, 40) + dotAt(G.A) + dotAt(G.B); },
      out: p => eq(al, be, p.t + "°") + ",&nbsp; " + eq(al + " + " + ga, `${p.t}° + ${180 - p.t}°`, "180°")
    }
  },
  {
    id: "tsum", lvl: 2, parent: "paral", name: "Үшбұрыштың бұрыштары", kind: "tsum", cardStep: 3,
    f: eq(ABG, "180°"),
    why: "Төбе арқылы табанға параллель түзу жүргізсек, " + al + " мен " + be + " сол төбеге айқыш бұрыш болып көшеді. Үшеуі жазыңқы бұрышты толтырады.",
    steps: [
      {t: "Кез келген үшбұрыштың бұрыштары — " + al + ", " + be + ", " + ga + ".", m: ""},
      {t: "Үстіңгі төбе арқылы табанға параллель түзу жүргіземіз.", m: ""},
      {t: al + " мен " + be + "-ның көшірмелерін бүйір қабырғалардың ортасын айнала 180°-қа бұрамыз: олар үстіңгі төбеге, " + ga + "-ның екі жағына түседі.", m: "жоғарыда: " + al + ", " + ga + ", " + be, th: "alt"},
      {t: "Үстіңгі төбеде " + al + ", " + ga + ", " + be + " бірге түзу бойында жатыр.", m: eq(ABG, "180°"), th: "flat"}
    ],
    ex: {q: "Үшбұрыштың бұрыштары 2 : 3 : 4 қатынасындай. Ең үлкен бұрышы қанша?", a: eq("2" + v("x") + " + 3" + v("x") + " + 4" + v("x"), "180°") + "; " + eq(v("x"), "20°") + "; " + eq("4" + v("x"), "80°")},
    wrongs: [eq(ABG, "360°"), eq(ABG, "90°"), eq(AB_, ga)],
    gen(){
      const r = Math.random();
      if(r < .32){
        let a, b; do { a = 5 * rnd(4, 18); b = 5 * rnd(4, 18); } while(a + b > 160);
        const c = 180 - a - b;
        return {labels: {A: a, B: b, al: a + "°", be: b + "°", ga: "?"}, step: 1, data: `${al} = ${a}°, ${be} = ${b}°`, q: ga + " бұрышын табыңыз.",
          ans: ans(c, "°"), wrong: [ans(a + b, "°"), ans(360 - a - b, "°"), ans(c + 10, "°")], work: eq(ga, `180° − ${a}° − ${b}°`, c + "°")};
      }
      if(r < .5){
        const t = pick([20, 30, 36, 40, 44, 50, 70, 80, 100, 110, 120, 130]), b = (180 - t) / 2;
        return {labels: {A: b, B: b, al: "?", be: "", ga: t + "°"}, step: 1, data: `теңбүйірлі үшбұрыш, төбесіндегі бұрыш ${ga} = ${t}°`, q: "Табанындағы бұрышты табыңыз.",
          ans: ans(b, "°"), wrong: [ans(180 - t, "°"), ans(t, "°"), ans(b + 10, "°")], work: eq(al, be) + "; " + eq(al, fr(`180° − ${t}°`, "2"), b + "°")};
      }
      if(r < .64){
        const b = pick([25, 30, 35, 40, 50, 55, 65, 70, 75, 80]), t = 180 - 2 * b;
        return {labels: {A: b, B: b, al: b + "°", be: "", ga: "?"}, step: 1, data: `теңбүйірлі үшбұрыш, табанындағы бұрыш ${al} = ${b}°`, q: "Төбесіндегі " + ga + " бұрышын табыңыз.",
          ans: ans(t, "°"), wrong: [ans(180 - b, "°"), ans(b, "°"), ans(t + 20, "°")], work: eq(ga, `180° − 2·${b}°`, t + "°")};
      }
      if(r < .8){
        const a = pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]);
        return {labels: {A: a, B: 90 - a, al: a + "°", be: "?", ga: "90°"}, step: 1, data: `тікбұрышты үшбұрыш, сүйір бұрышы ${al} = ${a}°`, q: "Екінші сүйір бұрышын табыңыз.",
          ans: ans(90 - a, "°"), wrong: [ans(180 - a, "°"), ans(a, "°"), ans(100 - a, "°")], work: eq(be, `180° − 90° − ${a}°`, (90 - a) + "°")};
      }
      const R = pick([[1, 2, 3], [2, 3, 4], [3, 4, 5], [2, 3, 5], [1, 2, 6], [1, 3, 5], [5, 6, 7], [4, 5, 6], [1, 1, 4], [2, 2, 5]]);
      const s = R[0] + R[1] + R[2], x = 180 / s;
      return {labels: {A: R[0] * x, B: R[1] * x, al: kx(R[0]), be: kx(R[1]), ga: kx(R[2])}, step: 1, data: `${al} : ${be} : ${ga} = ${R.join(" : ")}`, q: "Ең үлкен бұрышын табыңыз.",
        ans: ans(R[2] * x, "°"), wrong: [ans(R[0] * x, "°"), ans(R[1] * x, "°"), ans(R[2] * x + 10, "°")],
        work: eq(`${s}${v("x")}`, "180°") + "; " + eq(v("x"), x + "°") + "; " + eq(R[2] + v("x"), R[2] * x + "°")};
    },
    play: {
      hint: "Үстіңгі төбені сүйреп көр: бұрыштар өзгереді, қосындысы — 180°.",
      p: {x: 120, y: 48},
      drag: [{at: p => [p.x, p.y], set: (p, x, y) => { p.x = clamp(x, 16, 284); p.y = clamp(y, 16, 136); }}],
      draw: p => { const A = [40, 166], B = [260, 166], C = [p.x, p.y], a = Math.round(angAt(A, B, C)), b = Math.round(angAt(B, C, A));
        return poly([A, B, C], "sh") + angMark(A, B, C, 24, "o", a + "°", null, 44) + angMark(B, C, A, 24, "i", b + "°", null, 44) + angMark(C, A, B, 20, "t", (180 - a - b) + "°", null, 40); },
      out: p => { const A = [40, 166], B = [260, 166], C = [p.x, p.y], a = Math.round(angAt(A, B, C)), b = Math.round(angAt(B, C, A));
        return eq(ABG, `${a}° + ${b}° + ${180 - a - b}°`, "180°"); }
    }
  },
  {
    id: "ext", lvl: 3, parent: "tsum", name: "Сыртқы бұрыш", sub: "үшбұрыш", kind: "ext", cardStep: 1,
    f: eq(de, AB_),
    why: de + " + " + ga + " = 180° және " + ABG + " = 180°. Екеуінен " + de + " = " + AB_ + ".",
    steps: [
      {t: "AB қабырғасын B нүктесінен әрі созамыз. " + de + " — үшбұрыштың сыртқы бұрышы, ал " + al + " мен " + be + " — оған іргелес емес ішкі бұрыштар.", m: ""},
      {t: de + " мен ішкі " + ga + " бірге жазыңқы бұрыш құрайды.", m: eq(de + " + " + ga, "180°"), th: "adj"},
      {t: "Үшбұрыштың үш бұрышы:", m: eq(ABG, "180°"), th: "tsum"},
      {t: "Екі теңдіктің оң жағы бірдей, ендеше сол жақтары да тең — " + ga + " қысқарады. Суретте " + al + " мен " + be + " " + de + "-ны дәл толтырады.", m: eq(de, AB_), th: "cmp"}
    ],
    ex: {q: "Сыртқы бұрышы 120°, оған іргелес емес бір ішкі бұрышы 45°. Екінші ішкі бұрышы қанша?", a: eq(be, "120° − 45°", "75°")},
    wrongs: [eq(de, al + " + " + ga), eq(de, "180° − " + al), eq(de + " + " + AB_, "180°")],
    gen(){
      const r = Math.random();
      if(r < .4){
        let a, b; do { a = 5 * rnd(5, 16); b = 5 * rnd(5, 16); } while(a + b > 160 || a + b < 70);
        return {labels: {A: a, B: 180 - a - b, al: a + "°", be: b + "°", de: "?"}, step: 1, data: `${al} = ${a}°, ${be} = ${b}°`, q: "Сыртқы " + de + " бұрышын табыңыз.",
          ans: ans(a + b, "°"), wrong: [ans(180 - a - b, "°"), ans(180 - a, "°"), ans(180 - b, "°")], work: eq(de, AB_, `${a}° + ${b}°`, (a + b) + "°")};
      }
      if(r < .7){
        const d = 5 * rnd(18, 30), a = 5 * rnd(5, d / 5 - 5), b = d - a;
        return {labels: {A: a, B: 180 - d, al: a + "°", be: "?", de: d + "°"}, step: 1, data: `${de} = ${d}°, ${al} = ${a}°`, q: be + " бұрышын табыңыз.",
          ans: ans(b, "°"), wrong: [ans(180 - d, "°"), ans(d + a, "°"), ans(180 - b, "°")], work: eq(be, de + " − " + al, `${d}° − ${a}°`, b + "°")};
      }
      if(r < .85){
        const x = 5 * rnd(7, 16), d = 2 * x;
        return {labels: {A: x, B: 180 - d, al: "?", be: "", de: d + "°"}, step: 1, data: `теңбүйірлі үшбұрыш (${al} = ${be}), ${de} = ${d}°`, q: al + " бұрышын табыңыз.",
          ans: ans(x, "°"), wrong: [ans(180 - d, "°"), ans(d, "°"), ans(90 - x > 0 && 90 - x !== x ? 90 - x : x + 15, "°")], work: eq("2" + al, de, d + "°") + "; " + eq(al, x + "°")};
      }
      const d = 5 * rnd(19, 30), a = Math.round(d / 10) * 5;
      return {labels: {A: a, B: 180 - d, al: "", be: "", ga: "?", de: d + "°", g1: 1}, step: 1, data: `${de} = ${d}°`, q: "Ішкі " + ga + " бұрышын табыңыз.",
        ans: ans(180 - d, "°"), wrong: [ans(d, "°"), ans(360 - d, "°"), ans(d - 90, "°")], work: eq(ga, "180° − " + de, `180° − ${d}°`, (180 - d) + "°")};
    },
    play: {
      hint: "Үстіңгі төбені сүйреп көр: сыртқы бұрыш әрдайым α + β.",
      p: {x: 120, y: 52},
      drag: [{at: p => [p.x, p.y], set: (p, x, y) => { p.x = clamp(x, 16, 224); p.y = clamp(y, 18, 140); }}],
      draw: p => { const A = [30, 160], B = [200, 160], C = [p.x, p.y], D = [276, 160], a = Math.round(angAt(A, B, C)), c = Math.round(angAt(B, C, A));
        return poly([A, B, C], "sh") + seg(B, D, "ln") + angMark(A, B, C, 24, "o", a + "°", null, 44) + angMark(C, A, B, 20, "i", (180 - a - c) + "°", null, 40)
          + angMark(B, D, C, 30, "k", (180 - c) + "°", null, 50); },
      out: p => { const A = [30, 160], B = [200, 160], C = [p.x, p.y], a = Math.round(angAt(A, B, C)), c = Math.round(angAt(B, C, A));
        return eq(de, AB_, `${a}° + ${180 - a - c}°`, (180 - c) + "°"); }
    }
  },
  {
    id: "nsum", lvl: 3, parent: "tsum", name: "Көпбұрыштың бұрыштары", sub: "дөңес", kind: "nsum", cardStep: 2,
    f: eq(SN, "180°" + DOT + N2),
    why: "Бір төбеден диагональдар жүргізсек, " + nn + " − 2 үшбұрыш шығады, әрқайсысында 180°.",
    steps: [
      {t: "Дөңес " + nn + "-бұрыш алайық (суретте — алтыбұрыш, " + eq(nn, "6") + ").", m: ""},
      {t: "Бір төбесінен барлық диагональды жүргіземіз. Сол төбеге тимейтін әр қабырға бір үшбұрыш береді — олардың саны " + nn + " − 2.", m: "үшбұрыш саны: " + nn + " − 2"},
      {t: "Әр үшбұрыштың бұрыштарының қосындысы — 180°.", m: "", th: "tsum"},
      {t: "Үшбұрыштардың бұрыштары бірге көпбұрыштың бұрыштарын дәл құрайды.", m: eq(SN, "180°" + DOT + N2), th: "sum"}
    ],
    ex: {q: "Дөңес сегізбұрыштың бұрыштарының қосындысы қанша?", a: eq(sb("S", "8"), "180°·(8 − 2)", "1080°")},
    wrongs: [eq(SN, "180°" + DOT + nn), eq(SN, "360°" + DOT + N2), eq(SN, "180°" + DOT + N3)],
    gen(){
      if(Math.random() < .6){
        const n = rnd(5, 12);
        return {labels: {n}, step: 1, data: `${nn} = ${n}`, q: "Дөңес " + nn + "-бұрыштың бұрыштарының қосындысын табыңыз.",
          ans: ans(180 * (n - 2), "°"), wrong: [ans(180 * n, "°"), ans(180 * (n - 1), "°"), ans(360 * (n - 2), "°")], work: eq(SN, `180°·(${n} − 2)`, 180 * (n - 2) + "°")};
      }
      const n = rnd(5, 14), S0 = 180 * (n - 2);
      return {labels: {n: 0}, step: 1, data: `бұрыштарының қосындысы ${S0}°`, q: "Дөңес көпбұрыштың қабырға санын табыңыз.",
        ans: ans(n), wrong: [ans(n - 2), ans(n + 2), ans(n - 1)], work: eq("180°·(" + nn + " − 2)", S0 + "°") + "; " + eq(nn + " − 2", n - 2) + "; " + eq(nn, n)};
    },
    play: {
      hint: "Қабырға санын өзгертіп көр.",
      p: {n: 6}, sl: [{k: "n", min: 3, max: 12, lab: "n"}],
      draw: p => polyFan(p.n),
      out: p => eq(SN, `180°·(${p.n} − 2)`, 180 * (p.n - 2) + "°") + `<span class="pn">${p.n - 2} үшбұрыш</span>`
    }
  },
  {
    id: "reg", lvl: 4, parent: "nsum", name: "Дұрыс көпбұрыш", sub: "бір бұрышы", kind: "reg", cardStep: 3,
    f: eq(al, fr("180°" + DOT + N2, nn)), f2: eq(be, fr("360°", nn)),
    why: "Бұрыштары тең, сондықтан қосындыны " + nn + "-ге бөлеміз. Сыртқы бұрыштар " + be + " бірге толық айналым — 360° құрайды.",
    steps: [
      {t: "Дұрыс көпбұрыштың барлық қабырғасы да, барлық бұрышы да тең.", m: ""},
      {t: "Бұрыштардың қосындысын " + nn + " тең бөлікке бөлеміз.", m: eq(al, fr("180°" + DOT + N2, nn)), th: "nsum"},
      {t: "Әр төбеде сыртқы бұрыш " + be + " бар — қабырғаның созындысы мен келесі қабырғаның арасы.", m: eq(be, "180° − " + al), th: "adj"},
      {t: "Барлық сыртқы бұрышты бір нүктеге жинаймыз: олар бірге толық айналым құрайды.", m: eq(nn + DOT + be, "360°") + ";&nbsp; " + eq(be, fr("360°", nn)), th: "turn"}
    ],
    ex: {q: "Дұрыс көпбұрыштың сыртқы бұрышы 30°. Оның неше қабырғасы бар?", a: eq(nn, fr("360°", "30°"), "12")},
    wrongs: [eq(al, fr("360°", nn)), eq(al, "180°" + DOT + N2), eq(al, fr("180°", nn))],
    gen(){
      const r = Math.random(), n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), a = 180 * (n - 2) / n, b = 360 / n;
      if(r < .35) return {labels: {n}, step: 1, data: `${nn} = ${n}`, q: "Дұрыс " + nn + "-бұрыштың ішкі бұрышын табыңыз.",
        ans: ans(a, "°"), wrong: [ans(b, "°"), ans(180 * (n - 2), "°"), ans(a + 10, "°")], work: eq(al, fr(`180°·(${n} − 2)`, n), a + "°")};
      if(r < .6) return {labels: {n}, step: 3, data: `${nn} = ${n}`, q: "Дұрыс " + nn + "-бұрыштың сыртқы бұрышын табыңыз.",
        ans: ans(b, "°"), wrong: [ans(a, "°"), ans(360 * n > 2000 ? b + 10 : 360 * n, "°"), ans(Math.round(180 / n) || 1, "°")], work: eq(be, fr("360°", n), b + "°")};
      if(r < .8) return {labels: {n: 0}, step: 1, data: `ішкі бұрышы ${a}°`, q: "Дұрыс көпбұрыштың қабырға санын табыңыз.",
        ans: ans(n), wrong: [ans(n + 2), ans(n > 3 ? n - 1 : n + 1), ans(n * 2)], work: eq(be, `180° − ${a}°`, b + "°") + "; " + eq(nn, fr("360°", b + "°"), n)};
      return {labels: {n: 0}, step: 1, data: `сыртқы бұрышы ${b}°`, q: "Дұрыс көпбұрыштың қабырға санын табыңыз.",
        ans: ans(n), wrong: [ans(n + 2), ans(n * 2), ans(n > 3 ? n - 1 : n + 3)], work: eq(nn, fr("360°", b + "°"), n)};
    },
    play: {
      hint: "Қабырға санын өзгертіп көр: бұрыш 180°-қа жақындайды, сыртқысы кішірейеді.",
      p: {n: 6}, sl: [{k: "n", min: 3, max: 12, lab: "n"}],
      draw: p => { const n = p.n, C0 = [150, 100], V = ngon(C0, 70, n, 90 + 180 / n);
        let g = poly(V, "sh");
        for(let k = 0; k < n; k++) g += angArc(V[k], V[(k + n - 1) % n], V[(k + 1) % n], 10, "mk");
        const u = unit2(V[n - 1], V[0]), E = [V[0][0] + u[0] * 34, V[0][1] + u[1] * 34];
        return g + seg(V[0], E, "dash") + angMark(V[0], V[n - 1], V[1], 18, "t", "", null) + angMark(V[0], E, V[1], 20, "o", "", null)
          + labAt(angPos(V[0], V[n - 1], V[1], 34), fdeg(180 * (n - 2) / n), {sm: true}); },
      out: p => eq(al, fr(`180°·(${p.n} − 2)`, p.n), fdeg(180 * (p.n - 2) / p.n)) + ",&nbsp; " + eq(be, fr("360°", p.n), fdeg(360 / p.n))
    }
  },
  {
    id: "ndiag", lvl: 4, parent: "nsum", name: "Диагональдар саны", sub: "көпбұрыш", kind: "ndiag", cardStep: 2,
    f: eq(v("d"), fr(nn + N3, "2")),
    why: "Әр төбеден " + nn + " − 3 диагональ шығады (өзіне және екі көршісіне жүргізілмейді). Әр диагональ екі рет саналады.",
    steps: [
      {t: "Көпбұрыштың диагоналі — көрші емес екі төбені қосатын кесінді.", m: ""},
      {t: "Бір төбеден жүргіземіз: өзіне де, екі көршісіне де диагональ жоқ.", m: "бір төбеден: " + nn + " − 3", th: "def"},
      {t: "Барлық " + nn + " төбеден жүргіземіз. Әр диагональдың екі ұшы бар — оны екі төбе де санады.", m: nn + N3 + " — әрқайсысы екі рет"},
      {t: "Сондықтан 2-ге бөлеміз.", m: eq(v("d"), fr(nn + N3, "2")), th: "count"}
    ],
    ex: {q: "Дөңес онбұрыштың неше диагоналі бар?", a: eq(v("d"), fr("10·7", "2"), "35")},
    wrongs: [eq(v("d"), nn + N3), eq(v("d"), fr(nn + N2, "2")), eq(v("d"), fr(N3, "2"))],
    gen(){
      const r = Math.random();
      if(r < .5){
        const n = rnd(5, 15), d = n * (n - 3) / 2;
        return {labels: {n}, step: 2, data: `${nn} = ${n}`, q: "Дөңес " + nn + "-бұрыштың диагональдар санын табыңыз.",
          ans: ans(d), wrong: [ans(n * (n - 3)), ans(Math.round(n * (n - 2) / 2)), ans(n - 3)], work: eq(v("d"), fr(`${n}·${n - 3}`, "2"), d)};
      }
      if(r < .7){
        const n = rnd(5, 15);
        return {labels: {n}, step: 2, data: `${nn} = ${n}`, q: "Дөңес " + nn + "-бұрыштың бір төбесінен неше диагональ шығады?",
          ans: ans(n - 3), wrong: [ans(n - 2), ans(n - 1), ans(n * (n - 3) / 2)], work: eq(nn + " − 3", n - 3)};
      }
      const n = rnd(5, 15), d = n * (n - 3) / 2;
      return {labels: {n: 0}, step: 1, data: `диагональдар саны ${d}`, q: "Дөңес көпбұрыштың қабырға санын табыңыз.",
        ans: ans(n), wrong: [ans(n + 1), ans(n - 1), ans(n + 3)], work: eq(fr(nn + N3, "2"), d) + "; " + eq(nn + N3, 2 * d) + "; " + eq(nn, n)};
    },
    play: {
      hint: "Қабырға санын өзгертіп көр: диагональдар тез көбейеді.",
      p: {n: 6}, sl: [{k: "n", min: 4, max: 12, lab: "n"}],
      draw: p => { const n = p.n, V = NG(n); let g = poly(V, "sh");
        for(let i = 0; i < n; i++) for(let j = i + 2; j < n; j++){ if(i === 0 && j === n - 1) continue; g += seg(V[i], V[j], i === 0 ? "ln o" : "ln"); }
        for(const q of V) g += dotAt(q, null, 2.4);
        return g; },
      out: p => eq(v("d"), fr(`${p.n}·${p.n - 3}`, "2"), p.n * (p.n - 3) / 2) + `<span class="pn">бір төбеден: ${p.n - 3}</span>`
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 19.5h17M3.5 19.5 15 5"/><path d="M10.5 19.5a7 7 0 0 0-2.3-5.2" /></svg>`;
TOPICS.push({id: "ang", name: "Бұрыштар", icon: ICON, eyebrow: "Планиметрия · Бұрыштар", sym: "", F: ANG_F,
   lead: n => `${n} ереже бір түбірден — жазыңқы бұрыштан (180°) шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Ережесі қандай? Формуласын жаз.", qPick: "Суреттегі бұрыштарға қай ереже сәйкес?", qFind: "Бұрышты табыңыз.",
   root: "adj", rootBtn: "Сыбайлас бұрыштан бастау",
   ABL: {adj: "Сыбайлас бұрыштан", paral: "Параллель түзулерден", tsum: "Үшбұрыштың бұрыштарынан", nsum: "Көпбұрыштан"},
   LVL: ["Түбір", "Сыбайлас бұрыштан шығады", "Параллель түзулерден", "Үшбұрыштан шығады", "Көпбұрыштан шығады"]});
}
