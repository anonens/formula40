"use strict";
/* =====================================================================
   ТАҚЫРЫП: ШЕҢБЕР — 10 формула, үш түбір: іштей сызылған бұрыш, жанама, шеңбердің ұзындығы.
   Іштей сызылған бұрыш → бір доғаға тірелген бұрыштар → қиылысатын хордалар → жанама мен қиюшы;
                       → шеңберге іштей сызылған төртбұрыш.
   Жанама → іштей сызылған шеңбер → шеңберге сырттай сызылған төртбұрыш.
   Шеңбердің ұзындығы → доғаның ұзындығы.
   ===================================================================== */
{
const a_ = v("a"), b_ = v("b"), c_ = v("c"), d_ = v("d"), l_ = v("l"), r_ = v("r"), R_ = v("R"), C_ = v("C");
const x_ = v("x"), y_ = v("y"), z_ = v("z"), t_ = v("t");
const al = v("α"), be = v("β"), ga = v("γ");
const n2 = x => sup(x, 2);
const ARC = s => "∪" + s;                                   /* доға: ∪AB */
const dd = x => x.toFixed(2).replace(".", ",");
const kpi = k => Math.abs(k - Math.round(k)) < 1e-9 ? (Math.round(k) === 1 ? "π" : Math.round(k) + "π") : "≈ " + fnum(k) + "π";

/* ---------- шеңбердің көмекшілері ---------- */
const circ = (O, R, cls = "ring0", o) => `<circle cx="${+O[0].toFixed(2)}" cy="${+O[1].toFixed(2)}" r="${+R.toFixed(2)}" class="${cls}"${attrs(o)}/>`;
/* a0°-тан a1°-қа дейінгі доға (a1 > a0 болса — экранда сағат тілімен) */
function arcD(O, R, a0, a1){
  const p0 = polar(O, R, a0), p1 = polar(O, R, a1), d = a1 - a0, r = +R.toFixed(2);
  return `M${P([p0])} A${r} ${r} 0 ${Math.abs(d) > 180 ? 1 : 0} ${d > 0 ? 1 : 0} ${P([p1])}`;
}
const sectorD = (O, R, a0, a1) => `M${P([O])} L` + arcD(O, R, a0, a1).slice(1) + " Z";
/* толық шеңбер — сызылып шығатын жол ретінде (pathD үшін) */
function ringD(O, R, a0 = -90){ const p0 = polar(O, R, a0), p1 = polar(O, R, a0 + 180), r = +R.toFixed(2); return `M${P([p0])} A${r} ${r} 0 1 1 ${P([p1])} A${r} ${r} 0 1 1 ${P([p0])}`; }
/* шеңбердегі нүктенің аты: центрден R қашықтықта, deg бағытында */
const ptL = (O, R, deg, s, o) => labAt(polar(O, R, deg), s, Object.assign({sm: true}, o));
const dotC = (p, c, o, r = 3.4) => `<circle cx="${+p[0].toFixed(2)}" cy="${+p[1].toFixed(2)}" r="${r}" class="dot ${c}"${attrs(o)}/>`;
/* t бұрышын [lo, hi] доғасына келтіру (hi − lo < 360): доғаның сыртында болса — жақын шетіне */
function onArc(t, lo, hi){
  t = ((t - lo) % 360 + 360) % 360 + lo;
  if(t <= hi) return t;
  return t - hi < lo + 360 - t ? hi : lo;
}
/* M нүктесі арқылы deg бағытында жүргізілген хорда: [ұшы₁, ұшы₂, M-ден ұшы₁-ге дейін, M-ден ұшы₂-ге дейін] */
function chordAt(O, R, M, deg){
  const u = [Math.cos(deg * D2R), Math.sin(deg * D2R)], w = [M[0] - O[0], M[1] - O[1]];
  const b = u[0] * w[0] + u[1] * w[1], s = Math.sqrt(Math.max(0, b * b - (w[0] ** 2 + w[1] ** 2 - R * R)));
  return [[M[0] - u[0] * (b + s), M[1] - u[1] * (b + s)], [M[0] + u[0] * (s - b), M[1] + u[1] * (s - b)], b + s, s - b];
}
/* шеңберге сырттай сызылған төртбұрыш: T — жанасу нүктелерінің бұрыштары (өсу ретімен).
   V[i] төбесі T[i−1] мен T[i] жанасу нүктелерінің арасында; оның жанама кесіндісі — r·tg(Δ/2) */
function tanQuad(O, r, T){
  const V = [], tl = [];
  T.forEach((t, i) => { const u = i ? T[i - 1] : T[3] - 360, h = (t - u) / 2; V.push(polar(O, r / Math.cos(h * D2R), (t + u) / 2)); tl.push(r * Math.tan(h * D2R)); });
  return {V, tl, Tp: T.map(t => polar(O, r, t))};
}
/* жанама мен қиюшы: A нүктесі тұрақты, D шеңбердің t° нүктесі; C — қиюшының жақын нүктесі, B — төменгі жанасу нүктесі.
   Бірлік кесінді 14,5 px: R = 4, AB = 10 */
const O_TS = [185, 100], R_TS = 58, U_TS = 14.5, A_TS = polar(O_TS, Math.sqrt(116) * U_TS, 161.5);
function tsGeo(t){
  const O = O_TS, A = A_TS, D = polar(O, R_TS, t), AD = len2(A, D), OA = len2(A, O), AC = (OA * OA - R_TS * R_TS) / AD;
  const B = polar(O, R_TS, dirOf(O, A) - Math.acos(R_TS / OA) / D2R);
  return {O, A, B, C: lerp2(A, D, AC / AD), D, AC, AD};
}
const O_I = [150, 98], R_I = 76;          /* іштей сызылған бұрыштың суреті */
const O_T = [182, 100], R_T = 55;         /* жанаманың «байқап көр» суреті: 11 px = 1 */

/* ---------- суреттер ---------- */
Object.assign(FIG, {
  insc(Lb){
    const O = O_I, R = R_I, A = polar(O, R, 140), B = polar(O, R, 40), C = polar(O, R, 265), D = polar(O, R, 85);
    const bl = L(Lb, "be", "β"), arc = L(Lb, "arc", "");
    let g = circ(O, R);
    if(arc !== "") g += path(arcD(O, R, 40, 140), "ln o w") + ptL(O, R + 14, 90, arc, {sm: false});
    /* 2–3: AOC — теңбүйірлі, 4: BOC */
    g += poly([A, O, C], "sh2", {"data-v": "2-3"}) + poly([B, O, C], "sh3", {"data-v": "4-4"});
    g += seg(C, A, "ln") + seg(C, B, "ln") + seg(O, A, "ln") + seg(O, B, "ln") + segD(C, D, "ln", {"data-v": "2-4"});
    /* тең радиустардың белгісі — центрге жақын (бұрыштың белгісімен қабаттаспасын) */
    const tk = (Q, o) => ticks(O, lerp2(O, Q, .6), 1, o);
    g += tk(A, {"data-v": "2-2"}) + tk(C, {"data-v": "2-2"}) + tk(C, {"data-v": "4-4"}) + tk(B, {"data-v": "4-4"});
    /* A-дағы бұрыш сүйір (≈ 27°): белгі қабырғаларға тимейтін жерге */
    const cxA = {segs: [[A, O], [A, C], [O, C], [O, B], [C, B], [C, D]], boxes: []};
    g += angMark(A, O, C, 20, "o", "x", {"data-v": "2-3"}, angSpot(A, O, C, "x", cxA, 20, 33)) + angMark(C, A, O, 30, "o", "x", {"data-v": "2-3"}, 44);
    g += angMark(O, A, D, 15, "o", "2x", {"data-v": "3-4"}, 30);
    /* BOC-ның табанындағы бұрыштар сүйір (≈ 22°): белгілері кішірек, бұрыштың ішіне сыяды */
    g += angMark(B, C, O, 20, "i", "", {"data-v": "4-4"}) + angLab(B, C, O, 40, "y", {v: "4-4", sm: true});
    g += angMark(C, O, B, 30, "i", "", {"data-v": "4-4"}) + angLab(C, O, B, 46, "y", {v: "4-4", sm: true});
    g += angMark(O, D, B, 22, "i", "2y", {"data-v": "4-4"}, 37);
    /* 1 және 5: α мен β */
    const mA = o => angMark(C, A, B, 26, "o", L(Lb, "al", "α"), o, 41);
    const mB = o => bl === "" ? "" : angMark(O, A, B, 17, "i", bl, o, 31);
    g += mA({"data-v": "1-1"}) + mA({"data-v": "5"}) + mB({"data-v": "1-1"}) + mB({"data-v": "5"});
    g += ptL(O, R + 12, 140, "A") + ptL(O, R + 12, 40, "B") + ptL(O, R + 11, 265, "C") + ptL(O, R + 12, 80, "D", {v: "2-4"});
    g += lab(O[0] - 11, O[1] - 5, "O", {sm: true});
    return g + dotAt(O);
  },
  tang(Lb){
    /* th — ∠BOC (суреттің бұрышы); OA тым ұзарса, шеңбер кішірейеді.
       Бұрыш туралы есепте (th берілген) шеңбер үлкенірек: бұрыштардың белгілері шеңбер мен A-ның арасына сыюы керек */
    const th = L(Lb, "th", 130), big = L(Lb, "th", 0) > 0, dMax = big ? 178 : 142;
    let r = big ? 70 : 55, d = r / Math.cos(th / 2 * D2R);
    if(d > dMax){ d = dMax; r = d * Math.cos(th / 2 * D2R); }
    const O = [big ? 200 : 182, 100], A = [O[0] - d, 100], B = polar(O, r, 180 - th / 2), C = polar(O, r, 180 + th / 2);
    let g = circ(O, r);
    if(Lb.pq){
      const T = [O[0] - r, 100], P1 = cross2(A, B, T, [T[0], 0]), Q1 = cross2(A, C, T, [T[0], 0]);
      g += poly([A, P1, Q1], "sh2") + seg(P1, Q1, "ln o w") + dotAt(T, null, 2.2);
      g += labAt([P1[0] + 6, P1[1] + 13], "P", {sm: true}) + labAt([Q1[0] + 6, Q1[1] - 13], "Q", {sm: true});
    }
    g += poly([A, B, O], "sh2", {"data-v": "3"}) + poly([A, C, O], "sh3", {"data-v": "3"});
    /* 4: ABO үшбұрышы OA бойымен аударылып, ACO-ға дәл келеді */
    g += poly([A, B, O], "sh2", {"data-v": "4", "data-tf": "1:scale(1,1)|4:scale(1,-1)", "data-origin": `${O[0]}px 100px`});
    g += seg(A, B, "ln w") + seg(A, C, "ln w");
    g += segD(O, B, "ln", {"data-v": "2"}) + segD(O, C, "ln", {"data-v": "2"}) + segD(A, O, "ln", {"data-v": "3"});
    g += ra(B, unit2(B, A), unit2(B, O), {"data-v": "2"}, 8) + ra(C, unit2(C, A), unit2(C, O), {"data-v": "2"}, 8);
    g += ticks(A, B, 1, {"data-v": "4"}) + ticks(A, C, 1, {"data-v": "4"});
    /* ∠BOC белгісі шеңбердің ішінде, ∠BAC белгісі — A мен шеңбердің арасында */
    const RS = ringSegs(O, r, 48);
    if(L(Lb, "o", "") !== "") g += angMark(O, B, C, 12, "i", Lb.o, {"data-v": "2"}, angLabR(O, B, C, Lb.o, [[O, B], [O, C]].concat(RS), 30, 14, r - 10, 13));
    if(L(Lb, "a", "") !== ""){
      const qa = Math.min(26, (d - r) * .42);
      g += angMark(A, B, C, qa, "o", Lb.a, null, angLabR(A, B, C, Lb.a, [[A, B], [A, C]].concat(RS), qa + 16, qa + 6, 90, qa + 1));
    }
    g += edgeLab(O, B, A, L(Lb, "R", "R"), {v: "2"}) + edgeLab(A, B, O, L(Lb, "ab", "")) + edgeLab(A, O, B, L(Lb, "oa", ""), {v: "3"});
    g += lab(A[0] - 8, 105, "A", {a: "end", sm: true}) + ptL(O, r + 12, 180 - th / 2, "B") + ptL(O, r + 12, 180 + th / 2, "C") + lab(O[0] + 11, O[1] + 5, "O", {sm: true});
    return g + dotAt(O) + dotAt(A);
  },
  circum(Lb){
    const R = 34, X = 40, G = 134, Y = G - R, Lc = 2 * Math.PI * R, E = +(X + Lc).toFixed(2);
    let g = seg([8, G], [292, G], "mk");
    g += path(`M${X} ${G} H${E}`, "dash", {"data-v": "1-1"}) + pathD(`M${X} ${G} H${E}`, "ln o w", {"data-v": "2"});
    g += lab(X + Lc / 2, G - 9, L(Lb, "C", "C"));
    /* 3: ізге 3 диаметр сыяды және аздап артылады */
    for(let i = 0; i < 3; i++){
      const x0 = X + 2 * R * i;
      g += segD([x0 + 2, G + 13], [x0 + 2 * R - 2, G + 13], "ln i w", {"data-v": "3"}) + lab(x0 + R, G + 33, "d", {sm: true, v: "3"});
    }
    g += segD([X + 6 * R + 2, G + 13], [E, G + 13], "ln o w", {"data-v": "3"});
    /* дөңгелек: 2-қадамда бір айналым домалайды (жылжу = 2πR, бұрылу = 360°) */
    const wheel = circ([X, Y], R, "sh") + seg([X, Y - R], [X, Y + R], "ln") + seg([X, Y], [X + R, Y], "dash") + dotC([X, G], "o") + dotAt([X, Y]);
    g += `<g data-tf="1:translate(0px,0px) rotate(0deg)|2:translate(${+Lc.toFixed(2)}px,0px) rotate(360deg)" data-origin="${X}px ${Y}px">${wheel}</g>`;
    g += lab(X + 17, Y - 6, L(Lb, "R", "R"), {v: "1-1", sm: true}) + lab(X - 6, Y + 22, L(Lb, "d", "d"), {a: "end", v: "1-1", sm: true});
    return g;
  },
  sarc(Lb){
    const O = [150, 100], R = 80;
    /* 1–2: AB — хорда, C мен D — бір жақта */
    const A = polar(O, R, 150), B = polar(O, R, 30), C = polar(O, R, 228), D = polar(O, R, 312);
    let g1 = seg(A, B, "dash") + seg(C, A, "ln") + seg(C, B, "ln") + seg(D, A, "ln") + seg(D, B, "ln");
    g1 += pathD(arcD(O, R, 30, 150), "ln o w", {"data-v": "2"}) + seg(O, A, "ln", {"data-v": "2"}) + seg(O, B, "ln", {"data-v": "2"});
    g1 += angMark(O, A, B, 16, "i", "2α", {"data-v": "2"}, 31);
    g1 += angMark(C, A, B, 22, "o", L(Lb, "c", "α"), null, 38) + angMark(D, A, B, 22, "o", L(Lb, "d", "α"), null, 38);
    g1 += ptL(O, R + 12, 150, "A") + ptL(O, R + 12, 30, "B") + ptL(O, R + 12, 228, "C") + ptL(O, R + 12, 312, "D");
    /* 3: AB — диаметр */
    const A2 = polar(O, R, 180), B2 = polar(O, R, 0), C2 = polar(O, R, 240);
    let g2 = path(arcD(O, R, 0, 180), "ln o w") + poly([A2, C2, B2], "sh") + seg(A2, B2, "ln i w") + ra(C2, unit2(C2, A2), unit2(C2, B2), null, 10);
    g2 += lab(150, 171, "180°", {sm: true});
    if(L(Lb, "ca", "") !== "") g2 += angMark(A2, C2, B2, 26, "o", Lb.ca, null, 42);
    if(L(Lb, "cb", "") !== "") g2 += angMark(B2, A2, C2, 26, "i", Lb.cb, null, 42);
    g2 += edgeLab(A2, C2, polar(O, 2 * R, 210), L(Lb, "ac", "")) + edgeLab(C2, B2, O, L(Lb, "bc", "")) + lab(190, 93, L(Lb, "R", ""), {sm: true});
    g2 += ptL(O, R + 12, 180, "A") + ptL(O, R + 12, 0, "B") + ptL(O, R + 12, 240, "C") + lab(150, 118, "O", {sm: true}) + dotAt(O);
    return circ(O, R) + `<g data-v="1-2">${g1}</g><g data-v="3">${g2}</g>`;
  },
  cyc(Lb){
    const O = [150, 100], R = 80, A = polar(O, R, 200), B = polar(O, R, 285), C = polar(O, R, 345), D = polar(O, R, 110);
    let g = circ(O, R) + poly([A, B, C, D], "sh");
    g += pathD(arcD(O, R, 285, 470), "ln o w", {"data-v": "2"}) + pathD(arcD(O, R, 110, 285), "ln i w", {"data-v": "3"});
    g += ptL(O, R + 15, 30, "2α", {v: "2"}) + ptL(O, R + 15, 150, "2γ", {v: "3"});
    const S = [[A, B], [B, C], [C, D], [D, A]], m = (V, P1, P2, r, c, s, lr) => angMark(V, P1, P2, r, c, s, null, angLabR(V, P1, P2, s, S, lr, lr, 90, r + 2));
    g += m(A, B, D, 22, "o", L(Lb, "a", "α"), 37) + m(C, D, B, 22, "i", L(Lb, "c", "γ"), 37);
    if(L(Lb, "b", "") !== "") g += m(B, C, A, 18, "k", Lb.b, 33);
    if(L(Lb, "d", "") !== "") g += m(D, A, C, 18, "k", Lb.d, 33);
    g += ptL(O, R + 12, 200, "A") + ptL(O, R + 12, 285, "B") + ptL(O, R + 12, 345, "C") + ptL(O, R + 12, 110, "D");
    return g;
  },
  rin(Lb){
    const C = [60, 165], A = [262, 165], B = [60, 36], c = Math.hypot(129, 202), r = (129 + 202 - c) / 2;
    const I = [C[0] + r, C[1] - r], Ta = [C[0], C[1] - r], Tb = [C[0] + r, C[1]], Tc = foot2(I, A, B), o2 = {"data-v": "2"}, o3 = {"data-v": "3"};
    let g = poly([A, B, C], "sh") + ra(C, [1, 0], [0, -1]);
    g += poly([C, Tb, I, Ta], "sh2", o2) + circ(I, r);
    g += seg(I, Ta, "ln", o2) + seg(I, Tb, "ln", o2) + ra(Ta, [0, -1], [1, 0], o2, 7) + ra(Tb, [1, 0], [0, -1], o2, 7);
    g += seg(I, Tc, "dash") + ra(Tc, unit2(Tc, A), unit2(Tc, I), null, 7);
    /* 3: бір төбеден шыққан жанама кесінділері тең */
    g += seg(Tb, A, "ln o w", o3) + seg(Tc, A, "ln o w", o3) + seg(Ta, B, "ln i w", o3) + seg(Tc, B, "ln i w", o3);
    g += ticks(Tb, A, 1, o3) + ticks(Tc, A, 1, o3) + ticks(Ta, B, 2, o3) + ticks(Tc, B, 2, o3);
    const la = L(Lb, "a", "a"), lb = L(Lb, "b", "b");
    g += lab(48, 105, la, {a: "end", v: "1-2"}) + lab(161, 187, lb, {v: "1-2"}) + lab(48, 105, la, {a: "end", v: "4"}) + lab(161, 187, lb, {v: "4"});
    g += edgeLab(A, B, C, L(Lb, "c", "c")) + edgeLab(I, Tc, C, L(Lb, "r", "r"), null, 11);
    g += lab(44, 84, "a − r", {a: "end", sm: true, v: "3-3"}) + lab(184, 187, "b − r", {sm: true, v: "3-3"});
    g += lab(48, 147, "r", {a: "end", sm: true, v: "2-3"}) + lab(C[0] + r / 2, 187, "r", {sm: true, v: "2-3"});
    return g + dotAt(I) + dotAt(Ta, o2, 2.2) + dotAt(Tb, o2, 2.2) + dotAt(Tc, null, 2.2);
  },
  arc(Lb){
    const O = [150, 102], R = 76, a0 = 215, a1 = 325, A = polar(O, R, a0), B = polar(O, R, a1);
    let g = circ(O, R) + pathD(ringD(O, R, 90), "ln o w", {"data-v": "1-1"}) + lab(150, 156, "2πR", {v: "1-1"});
    g += angMark(O, A, B, 20, "i", L(Lb, "al", "α"), {"data-v": "2"}, 34);
    g += pathD(arcD(O, R, a0, a1), "ln o w", {"data-v": "2"}) + seg(O, A, "ln", {"data-v": "2"}) + seg(O, B, "ln");
    g += edgeLab(O, B, A, L(Lb, "R", "R")) + ptL(O, R + 14, 270, L(Lb, "l", "l"), {sm: false, v: "2"});
    return g + dotAt(O);
  },
  chord(Lb){
    const O = [150, 100], R = 80, A = polar(O, R, 205), B = polar(O, R, 355), C = polar(O, R, 145), D = polar(O, R, 285), M = cross2(A, B, C, D);
    const o2 = {"data-v": "2-4"}, o3 = {"data-v": "3-4"};
    let g = circ(O, R) + poly([A, M, C], "sh2", o2) + poly([D, M, B], "sh3", o2);
    g += segD(A, C, "ln", {"data-v": "2"}) + segD(D, B, "ln", {"data-v": "2"});
    g += seg(A, B, "ln", {"data-v": "1-4"}) + seg(C, D, "ln", {"data-v": "1-4"}) + seg(A, B, "ln o w", {"data-v": "5"}) + seg(C, D, "ln i w", {"data-v": "5"});
    /* ∠CAB = ∠CDB (CB доғасы), ∠ACD = ∠ABD (AD доғасы) */
    g += angMark(A, C, B, 20, "o", "", o2) + angMark(D, C, B, 20, "o", "", o2);
    g += angMark(C, A, D, 18, "i", "", o3) + angMark(B, A, D, 18, "i", "", o3);
    const sl = (P1, Q1, G, k) => { const s = L(Lb, k, ""); return s === "" ? "" : edgeLab(P1, Q1, G, s, {sm: true}, 11); };
    g += sl(A, M, C, "am") + sl(M, B, C, "mb") + sl(C, M, B, "cm") + sl(M, D, B, "md");
    g += ptL(O, R + 12, 205, "A") + ptL(O, R + 12, 355, "B") + ptL(O, R + 12, 145, "C") + ptL(O, R + 12, 285, "D") + labAt([M[0] + 10, M[1] + 16], "M", {sm: true});
    return g + dotAt(M);
  },
  tanq(Lb){
    if(Lb.trap){
      /* теңбүйірлі трапеция: табандары p < q, биіктігі √(pq) = 2r */
      const [p, q] = Lb.trap, h = Math.sqrt(p * q), s = Math.min(230 / q, 150 / h), W = q * s / 2, w = p * s / 2, H = h * s / 2;
      const A = [150 - W, 100 + H], B = [150 + W, 100 + H], C = [150 + w, 100 - H], D = [150 - w, 100 - H];
      return poly([A, B, C, D], "sh") + circ([150, 100], H) + dotAt([150, 100]) + ticks(A, D, 1) + ticks(B, C, 1)
        + lab(150, 100 - H - 8, p) + lab(150, 100 + H + 20, q) + edgeLab(B, C, [150, 100], L(Lb, "leg", "?"));
    }
    const O = [150, 100], {V, Tp} = tanQuad(O, 50, [255, 345, 420, 520]);
    const cls = ["ln o w", "ln i w", "ln w", "ln k w"], nmz = ["x", "y", "z", "t"], o2 = {"data-v": "2"};
    let g = poly(V, "sh") + circ(O, 50) + dotAt(O);
    V.forEach((P1, i) => {
      const t1 = Tp[(i + 3) % 4], t2 = Tp[i];
      g += seg(P1, t1, cls[i], o2) + seg(P1, t2, cls[i], o2);
      g += edgeLab(P1, t1, O, nmz[i], {sm: true, v: "2-3"}, 11) + edgeLab(P1, t2, O, nmz[i], {sm: true, v: "2-3"}, 11);
    });
    Tp.forEach(p => { g += dotAt(p, o2, 2.2); });
    [["a", 0, 1], ["b", 1, 2], ["c", 2, 3], ["d", 3, 0]].forEach(([k, i, j]) => {
      const s = L(Lb, k, k);
      g += edgeLab(V[i], V[j], O, s, {v: "1-1"}, 14) + edgeLab(V[i], V[j], O, s, {v: "4"}, 14);
    });
    return g;
  },
  tans(Lb){
    const {O, A, B, C, D} = tsGeo(298);
    let g = circ(O, R_TS) + poly([A, D, B], "sh3", {"data-v": "3"}) + poly([A, B, C], "sh2", {"data-v": "3"});
    g += seg(A, B, "ln w") + seg(A, D, "ln w") + segD(B, C, "ln", {"data-v": "2"}) + segD(B, D, "ln", {"data-v": "2"});
    /* ∠ABC = ∠ADB (BC доғасының жартысы), ∠A — ортақ */
    g += angMark(B, A, C, 24, "o", "", {"data-v": "2"}) + angMark(D, A, B, 24, "o", "", {"data-v": "2"}) + angMark(A, B, D, 34, "i", "", {"data-v": "3"});
    const ab = L(Lb, "ab", ""), ac = L(Lb, "ac", ""), cd = L(Lb, "cd", ""), ad = L(Lb, "ad", "");
    if(ab !== "") g += edgeLab(A, B, O, ab, {sm: true}, 12);
    if(ac !== "") g += edgeLab(A, C, B, ac, {sm: true}, 12);
    if(cd !== "") g += edgeLab(C, D, O, cd, {sm: true}, 12);
    if(ad !== ""){
      /* AD-ның өлшемі: қиюшыға параллель жіңішке сызық */
      const u = unit2(A, D), n = [u[1], -u[0]], A1 = [A[0] + n[0] * 24, A[1] + n[1] * 24], D1 = [D[0] + n[0] * 24, D[1] + n[1] * 24];
      g += seg(A1, D1, "mk") + seg(A, [A[0] + n[0] * 30, A[1] + n[1] * 30], "mk") + seg(D, [D[0] + n[0] * 30, D[1] + n[1] * 30], "mk");
      g += labAt([(A1[0] + D1[0]) / 2 + n[0] * 10, (A1[1] + D1[1]) / 2 + n[1] * 10], ad, {sm: true});
    }
    g += lab(A[0] - 8, A[1] + 5, "A", {a: "end", sm: true}) + labAt([B[0], B[1] + 14], "B", {sm: true}) + labAt([C[0] - 10, C[1] - 12], "C", {sm: true}) + ptL(O, R_TS + 12, 298, "D");
    return g + dotAt(O) + dotAt(A) + dotAt(C);
  }
});

/* ---------- бүтін жауап беретін тізімдер ---------- */
const PYT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [10, 24, 26]];
const PYT2 = [[6, 8, 10], [12, 16, 20], [10, 24, 26], [16, 30, 34], [18, 24, 30], [14, 48, 50], [24, 32, 40], [20, 48, 52]]; /* гипотенузасы жұп */
const SQP = [[4, 9], [2, 8], [1, 9], [3, 12], [4, 16], [9, 16], [2, 18], [5, 20], [8, 18], [1, 16], [3, 27], [4, 25], [1, 4], [12, 27], [6, 24], [9, 25], [16, 25]]; /* pq — толық квадрат */
const ARCS = [[9, 40], [6, 60], [12, 30], [10, 36], [3, 120], [9, 100], [12, 45], [6, 150], [8, 45], [15, 60], [20, 27], [4, 90], [5, 72], [18, 50], [6, 90], [12, 75], [9, 80], [10, 54], [12, 60], [18, 40]];
const RATIO = [[2, 3, 4], [1, 2, 5], [4, 3, 5], [2, 5, 7], [3, 4, 7], [5, 6, 7], [1, 1, 2], [3, 2, 6], [5, 4, 7], [7, 3, 8]];
const TRAPS = [[4, 16], [2, 8], [6, 24], [8, 18], [2, 18], [6, 8], [4, 36], [10, 40], [12, 48], [2, 32]];
const sw = t => Math.random() < .5 ? t : [t[1], t[0], t[2]];

/* ---------- ШЕҢБЕР ---------- */
const CRC_F = [
  {
    id: "insc", lvl: 0, name: "Іштей сызылған бұрыш", kind: "insc", cardStep: 5,
    f: eq(al, fr(be, "2")), f2: eq(al, HALF + ARC("AB")),
    why: "Диаметр жүргізсек, бұрыш екі теңбүйірлі үшбұрыштың бұрыштарына бөлінеді. Әрқайсысының сыртқы бұрышы табанындағы бұрыштан екі есе үлкен — сондықтан центрлік бұрыш та екі есе үлкен.",
    steps: [
      {t: "C төбесі шеңберде жатыр: " + al + " = ∠ACB — іштей сызылған бұрыш. " + be + " = ∠AOB — сол AB доғасына тірелген центрлік бұрыш, ол доғаның градустық өлшеміне тең.", m: eq(be, ARC("AB"))},
      {t: "C арқылы CD диаметрін жүргіземіз. OA = OC = " + R_ + ", сондықтан AOC үшбұрышы теңбүйірлі: табанындағы бұрыштары тең.", m: eq("∠OAC", "∠OCA", x_), th: "iso"},
      {t: "∠AOD — AOC үшбұрышының сыртқы бұрышы.", m: eq("∠AOD", x_ + " + " + x_, "2" + x_), th: "ext"},
      {t: "BOC үшбұрышы да теңбүйірлі. Дәл солай:", m: eq("∠BOD", "2" + y_), th: "ext"},
      {t: "Екі бөлікті қосамыз.", m: eq(be, "2" + x_ + " + 2" + y_, "2(" + x_ + " + " + y_ + ")", "2" + al) + " ⇒ " + eq(al, fr(be, "2")), th: "sum"}
    ],
    ex: {q: "Центрлік бұрыш 130°. Сол доғаға тірелген іштей сызылған бұрыш неше градус?", a: eq(al, fr("130°", "2"), "65°")},
    wrongs: [eq(al, be), eq(al, "2" + be), eq(al, "180° − " + be)],
    gen(){
      const r = Math.random();
      if(r < .3){
        const b = 2 * rnd(20, 85);
        return {labels: {al: "?", be: b + "°"}, step: 1, data: `∠AOB = ${b}°`, q: "Іштей сызылған ∠ACB бұрышын табыңыз.",
          ans: ans(b / 2, "°"), wrong: [ans(b, "°"), ans(180 - b / 2, "°"), ans(2 * b, "°")], work: eq("∠ACB", fr(b + "°", "2"), b / 2 + "°")};
      }
      if(r < .55){
        const a = rnd(15, 85);
        return {labels: {al: a + "°", be: "?"}, step: 1, data: `∠ACB = ${a}°`, q: "Центрлік ∠AOB бұрышын табыңыз.",
          ans: ans(2 * a, "°"), wrong: [ans(a, "°"), ans(180 - a, "°"), ans(90 + a, "°")], work: eq("∠AOB", "2·" + a + "°", 2 * a + "°")};
      }
      if(r < .8){
        const b = 2 * rnd(20, 88);
        return {labels: {al: "?", be: "", arc: b + "°"}, step: 1, data: `${ARC("AB")} = ${b}°`, q: "∠ACB бұрышын табыңыз.",
          ans: ans(b / 2, "°"), wrong: [ans(b, "°"), ans(180 - b / 2, "°"), ans(360 - b, "°")], work: eq("∠ACB", HALF + ARC("AB"), fr(b + "°", "2"), b / 2 + "°")};
      }
      const a = rnd(15, 85);
      return {labels: {al: a + "°", be: "", arc: "?"}, step: 1, data: `∠ACB = ${a}°`, q: "C нүктесі жатпаған AB доғасы неше градус?",
        ans: ans(2 * a, "°"), wrong: [ans(a, "°"), ans(360 - 2 * a, "°"), ans(180 - a, "°")], work: eq(ARC("AB"), "2·∠ACB", "2·" + a + "°", 2 * a + "°")};
    },
    play: {
      hint: "C төбесін шеңбер бойымен жылжытып көр — бұрыш өзгермейді. B-ны жылжытсаң, доға да, екі бұрыш та өзгереді.",
      p: {b: 40, t: 265},
      drag: [
        {at: p => polar(O_I, R_I, p.t), set: (p, x, y) => { p.t = Math.round(onArc(dirOf(O_I, [x, y]), 150, p.b + 350)); }},
        {at: p => polar(O_I, R_I, p.b), set: (p, x, y) => { p.b = Math.round(onArc(dirOf(O_I, [x, y]), -20, 120)); p.t = Math.round(onArc(p.t, 150, p.b + 350)); }}
      ],
      draw: p => {
        const O = O_I, R = R_I, A = polar(O, R, 140), B = polar(O, R, p.b), C = polar(O, R, p.t), a = (140 - p.b) / 2;
        return circ(O, R) + path(arcD(O, R, p.b, 140), "ln o w") + seg(C, A, "ln") + seg(C, B, "ln") + seg(O, A, "ln") + seg(O, B, "ln")
          + angMark(O, A, B, 16, "i", fdeg(2 * a), null, 33) + angMark(C, A, B, 24, "o", fdeg(a), null, 44)
          + ptL(O, R + 12, 140, "A") + ptL(O, R + 12, p.b, "B") + ptL(O, R + 12, p.t, "C") + dotAt(O);
      },
      out: p => { const a = (140 - p.b) / 2; return eq(al, fdeg(a)) + ",&nbsp; " + eq(be, fdeg(2 * a)) + `<span class="pn">C қай жерде болса да, ${eq(al, fr(be, "2"))}</span>`; }
    }
  },
  {
    id: "tang", lvl: 0, name: "Жанаманың кесінділері", kind: "tang", cardStep: 4,
    f: eq("AB", "AC"), f2: "OB ⊥ AB",
    why: "Жанама жанасу нүктесіндегі радиусқа перпендикуляр. Сондықтан ABO мен ACO — гипотенузасы ортақ, бір катеті R тікбұрышты үшбұрыштар. Пифагор бойынша екінші катеттері де тең.",
    steps: [
      {t: "A нүктесінен шеңберге екі жанама жүргізілген. B мен C — жанасу нүктелері.", m: ""},
      {t: "Жанама жанасу нүктесіне жүргізілген радиусқа перпендикуляр.", m: "OB ⊥ AB,&nbsp; OC ⊥ AC", th: "tanr"},
      {t: "ABO мен ACO — тікбұрышты үшбұрыштар: OA гипотенузасы ортақ, OB = OC = " + R_ + ".", m: eq(n2("AB"), n2("OA") + " − " + n2(R_), n2("AC")), th: "pyth"},
      {t: "Демек жанамалардың кесінділері тең: бір үшбұрышты OA бойымен аударсақ, екіншісіне дәл келеді.", m: eq("AB", "AC"), th: "cmp"}
    ],
    ex: {q: "Центрден 10 қашықтықта жатқан нүктеден радиусы 6 шеңберге жанама жүргізілген. Жанаманың кесіндісі қанша?", a: eq(n2("AB"), "100 − 36", "64") + "; " + eq("AB", "8")},
    wrongs: [eq("AB", "OA"), eq("∠BAC", "∠BOC"), "OB ∥ AB"],
    gen(){
      const r = Math.random();
      if(r < .35){
        const [R, t, o] = sw(pick(PYT));
        return {labels: {R, oa: o, ab: "?"}, step: 3, data: `OA = ${o}, ${R_} = ${R}`, q: "AB жанамасының кесіндісін табыңыз.",
          ans: ans(t), wrong: [ans(o - R), ans(o + R), ans(t + 1)], work: eq(n2("AB"), n2(o) + " − " + n2(R), t * t) + "; " + eq("AB", t)};
      }
      if(r < .55){
        const [R, t, o] = sw(pick(PYT));
        return {labels: {R, ab: t, oa: "?"}, step: 3, data: `AB = ${t}, ${R_} = ${R}`, q: "Центрден A нүктесіне дейінгі OA қашықтығын табыңыз.",
          ans: ans(o), wrong: [ans(t + R), ans(t), ans(o + 1)], work: eq(n2("OA"), n2(t) + " + " + n2(R), o * o) + "; " + eq("OA", o)};
      }
      if(r < .8){
        const t = rnd(3, 15);
        return {labels: {pq: 1, ab: t, R: ""}, step: 1, data: `AB = ${t}`, q: "Үшінші жанама AB мен AC-ны P және Q нүктелерінде қияды. APQ үшбұрышының периметрін табыңыз.",
          ans: ans(2 * t), wrong: [ans(t), ans(3 * t), ans(2 * t + 2)], work: "PT = PB, QT = QC ⇒ " + eq("AP + PQ + QA", "AB + AC", "2·" + t, 2 * t)};
      }
      const th = pick([100, 110, 120, 130, 140]);
      return {labels: {th, o: th + "°", a: "?", R: ""}, step: 2, data: `∠BOC = ${th}°`, q: "∠BAC бұрышын табыңыз (AB, AC — жанамалар).",
        ans: ans(180 - th, "°"), wrong: [ans(th / 2, "°"), ans(360 - th, "°"), ans(th - 90 > 0 ? th - 90 : 45, "°")],
        work: "∠ABO = ∠ACO = 90°; " + eq("∠BAC", `360° − 90° − 90° − ${th}°`, 180 - th + "°")};
    },
    play: {
      hint: "A нүктесін жылжытып көр: екі жанаманың кесінділері әрдайым тең.",
      p: {x: 52, y: 100},
      drag: [{at: p => [p.x, p.y], set: (p, x, y) => {
        let Q = [clamp(x, 12, 288), clamp(y, 12, 188)];
        if(len2(O_T, Q) < R_T + 16) Q = polar(O_T, R_T + 16, dirOf(O_T, Q));
        p.x = Math.round(Q[0]); p.y = Math.round(Q[1]);
      }}],
      draw: p => {
        const A = [p.x, p.y], d = len2(O_T, A), f = dirOf(O_T, A), w = Math.acos(Math.min(1, R_T / d)) / D2R, B = polar(O_T, R_T, f - w), C = polar(O_T, R_T, f + w);
        return circ(O_T, R_T) + poly([A, B, O_T, C], "sh") + seg(O_T, A, "dash") + seg(O_T, B, "ln") + seg(O_T, C, "ln") + seg(A, B, "ln o w") + seg(A, C, "ln o w")
          + ra(B, unit2(B, A), unit2(B, O_T), null, 7) + ra(C, unit2(C, A), unit2(C, O_T), null, 7) + ticks(A, B, 1) + ticks(A, C, 1)
          + labAt([A[0], A[1] + (A[1] > 170 ? -14 : 14)], "A", {sm: true}) + dotAt(O_T) + dotAt(A);
      },
      out: p => { const d = len2(O_T, [p.x, p.y]) / 11, t = Math.sqrt(Math.max(0, d * d - 25)); return eq("AB", "AC") + " ≈ " + dd(t) + `<span class="pn">${eq(n2("AB"), n2("OA") + " − " + n2(R_))} = ${dd(d * d)} − 25 (${eq(R_, "5")})</span>`; }
    }
  },
  {
    id: "circum", lvl: 0, name: "Шеңбердің ұзындығы", kind: "circum", cardStep: 3,
    f: eq(C_, "2π" + R_), f2: eq(C_, "π" + d_),
    why: "Кез келген шеңбердің ұзындығы өз диаметрінен бірдей есе — π ≈ 3,14 есе — артық. Сондықтан C = πd, ал d = 2R болғандықтан C = 2πR.",
    steps: [
      {t: "Шеңбердің радиусы — " + R_ + ", диаметрі — " + d_ + ".", m: eq(d_, "2" + R_)},
      {t: "Дөңгелекті түзудің бойымен бір айналым домалатамыз. Оның ізі — шеңбердің ұзындығы " + C_ + ".", m: ""},
      {t: "Ізге диаметр 3 рет сыйып, тағы аздап артылады. Бұл қатынас барлық шеңберде бірдей — оны π деп белгілейміз.", m: eq(fr(C_, d_), "π ≈ 3,14"), th: "def"},
      {t: "Демек:", m: eq(C_, "π" + d_, "2π" + R_), th: "sub"}
    ],
    ex: {q: "Радиусы 5 шеңбердің ұзындығы қанша?", a: eq(C_, "2π·5", "10π") + " ≈ 31,4"},
    wrongs: [eq(C_, "π" + n2(R_)), eq(C_, "π" + R_), eq(C_, "2π" + n2(R_))],
    gen(){
      const r = Math.random();
      if(r < .3){
        const R = rnd(2, 15);
        return {labels: {R, d: "", C: "?"}, step: 1, data: `${R_} = ${R}`, q: "Шеңбердің ұзындығын табыңыз.",
          ans: ans(2 * R, "π"), wrong: [ans(R * R, "π"), ans(R, "π"), ans(4 * R, "π")], work: eq(C_, "2π·" + R, 2 * R + "π")};
      }
      if(r < .55){
        const d = rnd(3, 20);
        return {labels: {R: "", d, C: "?"}, step: 1, data: `${d_} = ${d}`, q: "Шеңбердің ұзындығын табыңыз.",
          ans: ans(d, "π"), wrong: [ans(2 * d, "π"), ans(d * d, "π"), ans(d + 2, "π")], work: eq(C_, "π" + d_, d + "π")};
      }
      if(r < .8){
        const R = rnd(2, 15);
        return {labels: {R: "?", d: "", C: 2 * R + "π"}, step: 1, data: `${C_} = ${2 * R}π`, q: "Шеңбердің радиусын табыңыз.",
          ans: ans(R), wrong: [ans(2 * R), ans(4 * R), ans(R + 1)], work: eq("2π" + R_, 2 * R + "π") + " ⇒ " + eq(R_, R)};
      }
      const R = rnd(2, 12);
      return {labels: {R: "", d: "", C: "?"}, step: 1, data: `дөңгелектің ауданы ${R * R}π`, q: "Оны шектейтін шеңбердің ұзындығын табыңыз.",
        ans: ans(2 * R, "π"), wrong: [ans(R * R, "π"), ans(R, "π"), ans(2 * R * R, "π")], work: eq("π" + n2(R_), R * R + "π") + " ⇒ " + eq(R_, R) + "; " + eq(C_, "2π·" + R, 2 * R + "π")};
    },
    play: {
      hint: "Диаметрді өзгертіп көр: ізге әрдайым 3 диаметр сыйып, тағы 0,14 бөлігі артылады.",
      p: {d: 2}, sl: [{k: "d", min: 1, max: 3, step: .5, lab: "d"}],
      draw: p => {
        const K = 24, R = p.d * K / 2, X = 20 + R, G = 150, Lc = Math.PI * p.d * K, E = +(X + Lc).toFixed(2);
        let g = seg([10, G], [290, G], "mk") + path(`M${+X.toFixed(2)} ${G} H${E}`, "ln o w");
        for(let i = 0; i < 3; i++) g += seg([X + 2 * R * i + 2, G + 12], [X + 2 * R * (i + 1) - 2, G + 12], "ln i w");
        g += seg([X + 6 * R + 1, G + 12], [E, G + 12], "ln o w") + lab(X + 3 * R, G + 32, "3d + …", {sm: true});
        return g + circ([X, G - R], R, "sh") + seg([X, G - 2 * R], [X, G], "ln") + lab(X, G - 2 * R - 6, fnum(p.d), {sm: true}) + dotC([X, G], "o");
      },
      out: p => eq(C_, "π·" + fnum(p.d)) + " ≈ " + dd(Math.PI * p.d) + `<span class="pn">${eq(fr(C_, d_), "π ≈ 3,14")} — кез келген шеңберде</span>`
    }
  },
  {
    id: "sarc", lvl: 1, parent: "insc", name: "Бір доғаға тірелген бұрыштар", kind: "sarc", cardStep: 2,
    f: eq("∠ACB", "∠ADB"), f2: eq("∠ACB", "90°") + ", егер AB — диаметр",
    why: "Бір доғаға тірелген іштей сызылған бұрыштардың әрқайсысы сол доғаның жартысына тең — демек өзара да тең. Диаметр 180°-тық доғаны кеседі, сондықтан оған тірелген бұрыш 90°.",
    steps: [
      {t: "C мен D нүктелері шеңбердің бір жағында жатыр. ∠ACB мен ∠ADB — бір AB доғасына тірелген іштей сызылған бұрыштар.", m: ""},
      {t: "Әрқайсысы AB доғасының жартысына тең.", m: eq("∠ACB", HALF + ARC("AB"), "∠ADB"), th: "insc"},
      {t: "AB — диаметр болса, AB доғасы — жарты шеңбер, яғни 180°.", m: eq("∠ACB", HALF + "·180°", "90°"), th: "insc"}
    ],
    ex: {q: "AB — шеңбердің диаметрі, C — шеңбердегі нүкте, ∠CAB = 35°. ∠ABC неше градус?", a: eq("∠ACB", "90°") + "; " + eq("∠ABC", "90° − 35°", "55°")},
    wrongs: [eq("∠ACB", "2∠ADB"), eq("∠ACB", "180° − ∠ADB"), eq("∠ACB", "∠AOB")],
    gen(){
      const r = Math.random();
      if(r < .35){
        const x = rnd(20, 80);
        return {labels: {c: x + "°", d: "?"}, step: 1, data: `∠ACB = ${x}°`, q: "∠ADB бұрышын табыңыз.",
          ans: ans(x, "°"), wrong: [ans(2 * x, "°"), ans(180 - x, "°"), ans(90 - x > 0 ? 90 - x : x + 10, "°")], work: "Бір AB доғасына тірелген ⇒ " + eq("∠ADB", "∠ACB", x + "°")};
      }
      if(r < .7){
        const x = rnd(15, 75);
        return {labels: {ca: x + "°", cb: "?"}, step: 3, data: `AB — диаметр, ∠CAB = ${x}°`, q: "∠ABC бұрышын табыңыз.",
          ans: ans(90 - x, "°"), wrong: [ans(x, "°"), ans(180 - x, "°"), ans(180 - 2 * x > 0 ? 180 - 2 * x : x + 10, "°")], work: eq("∠ACB", "90°") + "; " + eq("∠ABC", `90° − ${x}°`, 90 - x + "°")};
      }
      const [a, b, c] = sw(pick(PYT2));
      return {labels: {ac: a, bc: b, R: "?"}, step: 3, data: `AB — диаметр, AC = ${a}, BC = ${b}`, q: "Шеңбердің радиусын табыңыз.",
        ans: ans(c / 2), wrong: [ans(c), ans((a + b) / 2), ans(c / 2 + 1)], work: eq("∠ACB", "90°") + "; " + eq("AB", c) + "; " + eq(R_, fr(c, "2"), c / 2)};
    },
    play: {
      hint: "C-ны жылжытып көр — бұрыштар тең болып қала береді. B-ны A-ға қарама-қарсы апарсаң, AB диаметр болады.",
      p: {b: 30, t: 225},
      drag: [
        {at: p => polar([150, 100], 80, p.t), set: (p, x, y) => { p.t = Math.round(onArc(dirOf([150, 100], [x, y]), 160, p.b + 350)); }},
        {at: p => polar([150, 100], 80, p.b), set: (p, x, y) => { p.b = Math.round(onArc(dirOf([150, 100], [x, y]), -30, 110)); p.t = Math.round(onArc(p.t, 160, p.b + 350)); }}
      ],
      draw: p => {
        const O = [150, 100], R = 80, A = polar(O, R, 150), B = polar(O, R, p.b), C = polar(O, R, p.t), D = polar(O, R, 300), a = (150 - p.b) / 2;
        return circ(O, R) + path(arcD(O, R, p.b, 150), "ln o w") + seg(A, B, a === 90 ? "ln i w" : "dash") + seg(C, A, "ln") + seg(C, B, "ln") + seg(D, A, "ln") + seg(D, B, "ln")
          + angMark(C, A, B, 22, "o", fdeg(a), null, 42) + angMark(D, A, B, 22, "o", fdeg(a), null, 42)
          + ptL(O, R + 12, 150, "A") + ptL(O, R + 12, p.b, "B") + ptL(O, R + 12, p.t, "C") + ptL(O, R + 12, 300, "D") + dotAt(O);
      },
      out: p => { const a = (150 - p.b) / 2; return eq("∠ACB", "∠ADB", fdeg(a)) + `<span class="pn">${a === 90 ? "AB — диаметр: бұрыштар тік!" : eq(ARC("AB"), fdeg(2 * a))}</span>`; }
    }
  },
  {
    id: "cyc", lvl: 1, parent: "insc", name: "Шеңберге іштей сызылған төртбұрыш", kind: "cyc", cardStep: 4,
    f: eq(al + " + " + ga, "180°"), f2: eq("∠A + ∠C", "∠B + ∠D", "180°"),
    why: "Қарама-қарсы екі бұрыш шеңберді екі доғаға бөледі. Әр бұрыш өз доғасының жартысы, ал екі доға бірге — 360°. Сондықтан бұрыштардың қосындысы 180°.",
    steps: [
      {t: "ABCD төртбұрышының барлық төбесі шеңберде жатыр. Қарама-қарсы " + al + " мен " + ga + " бұрыштарын қарастырамыз.", m: ""},
      {t: al + " — BCD доғасына тірелген іштей сызылған бұрыш.", m: eq(al, HALF + ARC("BCD")), th: "insc"},
      {t: ga + " — DAB доғасына тірелген.", m: eq(ga, HALF + ARC("DAB")), th: "insc"},
      {t: "Екі доға бірге — бүкіл шеңбер.", m: eq(al + " + " + ga, HALF + "(" + ARC("BCD") + " + " + ARC("DAB") + ")", HALF + "·360°", "180°"), th: "turn"}
    ],
    ex: {q: "Шеңберге іштей сызылған ABCD төртбұрышында ∠A = 75°. ∠C неше градус?", a: eq("∠C", "180° − 75°", "105°")},
    wrongs: [eq(al + " + " + ga, "360°"), eq(al, ga), eq(al + " + " + ga, "90°")],
    gen(){
      const r = Math.random();
      if(r < .4){
        let a = rnd(40, 140); if(a === 90) a = 100;
        return {labels: {a: a + "°", c: "?"}, step: 1, data: `∠A = ${a}°`, q: "Шеңберге іштей сызылған ABCD төртбұрышының ∠C бұрышын табыңыз.",
          ans: ans(180 - a, "°"), wrong: [ans(a, "°"), ans(360 - a, "°"), ans(a > 90 ? a - 90 : 90 - a, "°")], work: eq("∠C", `180° − ${a}°`, 180 - a + "°")};
      }
      if(r < .75){
        const [p, q, s] = pick(RATIO), part = 180 / (p + s), B = q * part;
        return {labels: {a: "", c: "", d: "?"}, step: 1, data: `∠A : ∠B : ∠C = ${p} : ${q} : ${s}`, q: "Шеңберге іштей сызылған ABCD төртбұрышының ∠D бұрышын табыңыз.",
          ans: ans(180 - B, "°"), wrong: [ans(B, "°"), ans(p * part, "°"), ans(s * part, "°")],
          work: eq("∠A + ∠C", "180°") + " ⇒ " + eq((p + s) + " бөлік", "180°") + ", бір бөлік — " + part + "°; " + eq("∠B", B + "°") + "; " + eq("∠D", `180° − ${B}°`, 180 - B + "°")};
      }
      const a = rnd(50, 130), b = rnd(50, 130);
      return {labels: {a: a + "°", b: b + "°", c: "", d: "?"}, step: 1, data: `∠A = ${a}°, ∠B = ${b}°`, q: "Шеңберге іштей сызылған ABCD төртбұрышының ∠D бұрышын табыңыз.",
        ans: ans(180 - b, "°"), wrong: [ans(180 - a, "°"), ans(360 - a - b > 0 ? 360 - a - b : a, "°"), ans(b, "°")], work: "∠B мен ∠D — қарама-қарсы: " + eq("∠D", `180° − ${b}°`, 180 - b + "°")};
    },
    play: {
      hint: "B немесе D төбесін жылжытып көр: α мен γ өзгереді, бірақ қосындысы әрдайым 180°.",
      p: {b: 285, d: 470},
      drag: [
        {at: p => polar([150, 100], 80, p.b), set: (p, x, y) => { p.b = Math.round(onArc(dirOf([150, 100], [x, y]), 210, 335)); }},
        {at: p => polar([150, 100], 80, p.d), set: (p, x, y) => { p.d = Math.round(onArc(dirOf([150, 100], [x, y]), 355, 550)); }}
      ],
      draw: p => {
        const O = [150, 100], R = 80, A = polar(O, R, 200), B = polar(O, R, p.b), C = polar(O, R, 345), D = polar(O, R, p.d), a = (p.d - p.b) / 2;
        return circ(O, R) + poly([A, B, C, D], "sh") + angMark(A, B, D, 22, "o", fdeg(a), null, 42) + angMark(C, D, B, 22, "i", fdeg(180 - a), null, 42)
          + ptL(O, R + 12, 200, "A") + ptL(O, R + 12, p.b, "B") + ptL(O, R + 12, 345, "C") + ptL(O, R + 12, p.d, "D");
      },
      out: p => { const a = (p.d - p.b) / 2; return eq(al + " + " + ga, fdeg(a) + " + " + fdeg(180 - a), "180°"); }
    }
  },
  {
    id: "rin", lvl: 1, parent: "tang", name: "Тікбұрышты үшбұрышқа іштей сызылған шеңбер", kind: "rin", cardStep: 3,
    f: eq(r_, fr(a_ + " + " + b_ + " − " + c_, "2")),
    why: "Тік бұрыштың жанында қабырғасы r шаршы шығады, ал қалған жанама кесінділері екі-екіден тең. Сондықтан c = (a − r) + (b − r).",
    steps: [
      {t: "Тікбұрышты үшбұрыштың катеттері " + a_ + ", " + b_ + ", гипотенузасы " + c_ + ". " + r_ + " — іштей сызылған шеңбердің радиусы.", m: ""},
      {t: "Радиус жанасу нүктесінде қабырғаға перпендикуляр. Тік бұрыштың жанында қабырғасы " + r_ + " шаршы шығады.", m: "C-дан жанасу нүктелеріне дейін — " + r_, th: "tanr"},
      {t: "A мен B төбелерінен жүргізілген жанамалардың кесінділері тең. Гипотенуза екі кесіндіден тұрады.", m: eq(c_, "(" + a_ + " − " + r_ + ") + (" + b_ + " − " + r_ + ")"), th: "tans"},
      {t: r_ + "-ді табамыз.", m: eq("2" + r_, a_ + " + " + b_ + " − " + c_) + " ⇒ " + eq(r_, fr(a_ + " + " + b_ + " − " + c_, "2")), th: "alg"}
    ],
    ex: {q: "Тікбұрышты үшбұрыштың катеттері 6 және 8. Іштей сызылған шеңбердің радиусы қанша?", a: eq(c_, "10") + "; " + eq(r_, fr("6 + 8 − 10", "2"), "2")},
    wrongs: [eq(r_, fr(a_ + " + " + b_ + " + " + c_, "2")), eq(r_, fr(c_, "2")), eq(r_, fr(a_ + b_, c_))],
    gen(){
      const r = Math.random(), [a, b, c] = sw(pick(PYT)), ri = (a + b - c) / 2;
      if(r < .4) return {labels: {a, b, c: "", r: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}`, q: "Іштей сызылған шеңбердің радиусын табыңыз.",
        ans: ans(ri), wrong: [ans(c % 2 ? c : c / 2), ans((a + b + c) / 2), ans(ri + 1)], work: eq(c_, c) + "; " + eq(r_, fr(`${a} + ${b} − ${c}`, "2"), ri)};
      if(r < .75) return {labels: {a, b: "", c, r: "?"}, step: 1, data: `${a_} = ${a}, ${c_} = ${c}`, q: "Іштей сызылған шеңбердің радиусын табыңыз (" + c_ + " — гипотенуза).",
        ans: ans(ri), wrong: [ans(c % 2 ? c : c / 2), ans(a > ri + 1 ? a - ri : ri + 2), ans(ri + 1)], work: eq(b_, b) + " (Пифагор); " + eq(r_, fr(`${a} + ${b} − ${c}`, "2"), ri)};
      return {labels: {a: "", b: "", c, r: ri}, step: 1, data: `${r_} = ${ri}, ${c_} = ${c}`, q: "Үшбұрыштың периметрін табыңыз (" + c_ + " — гипотенуза).",
        ans: ans(2 * ri + 2 * c), wrong: [ans(ri + 2 * c), ans(2 * ri + c), ans(2 * c)], work: eq(a_ + " + " + b_, "2" + r_ + " + " + c_, 2 * ri + c) + "; " + eq(v("P"), (2 * ri + c) + " + " + c, 2 * ri + 2 * c)};
    },
    play: {
      hint: "Катеттерді өзгертіп көр: тік бұрыштың жанындағы шаршы мен жанама кесінділерін бақыла.",
      p: {a: 6, b: 8}, sl: [{k: "a", min: 2, max: 12, lab: "a"}, {k: "b", min: 2, max: 12, lab: "b"}],
      draw: p => {
        const [C, A, B] = fitPts([[0, 0], [p.b, 0], [0, p.a]], [40, 22, 270, 176]), s = len2(C, A) / p.b, c = Math.hypot(p.a, p.b), ri = (p.a + p.b - c) / 2 * s;
        const I = [C[0] + ri, C[1] - ri], Tc = foot2(I, A, B);
        return poly([A, B, C], "sh") + poly([C, [C[0] + ri, C[1]], I, [C[0], C[1] - ri]], "sh2") + circ(I, ri) + seg([C[0] + ri, C[1]], A, "ln o w") + seg(Tc, A, "ln o w")
          + seg([C[0], C[1] - ri], B, "ln i w") + seg(Tc, B, "ln i w") + dotAt(I) + lab(C[0] - 8, (C[1] + B[1]) / 2 + 5, p.a, {a: "end"}) + lab((C[0] + A[0]) / 2, C[1] + 20, p.b);
      },
      out: p => { const c = Math.hypot(p.a, p.b), ok = Number.isInteger(c); return eq(c_, (ok ? "" : "≈ ") + fnum(c)) + ",&nbsp; " + eq(r_, fr(`${p.a} + ${p.b} − ${fnum(c)}`, "2"), (ok ? "" : "≈ ") + dd((p.a + p.b - c) / 2)); }
    }
  },
  {
    id: "arc", lvl: 1, parent: "circum", name: "Доғаның ұзындығы", kind: "arc", cardStep: 2,
    f: eq(l_, fr("π" + R_ + al, "180°")), f2: eq(l_, "2π" + R_ + DOT + fr(al, "360°")),
    why: "α градустық доға — шеңбердің α/360 бөлігі. Сондықтан оның ұзындығы да 2πR-дің α/360 бөлігі.",
    steps: [
      {t: "Бүкіл шеңбердің ұзындығы 2π" + R_ + ", оған 360° сәйкес келеді.", m: eq(C_, "2π" + R_)},
      {t: al + " градустық доға — шеңбердің " + fr(al, "360°") + " бөлігі.", m: eq(l_, "2π" + R_ + DOT + fr(al, "360°")), th: "prop"},
      {t: "2-ге қысқартамыз.", m: eq(l_, fr("π" + R_ + al, "180°")), th: "alg"}
    ],
    ex: {q: "Радиусы 6 шеңбердің 60°-тық доғасының ұзындығы қанша?", a: eq(l_, fr("π·6·60°", "180°"), "2π")},
    wrongs: [eq(l_, fr("π" + n2(R_) + al, "360°")), eq(l_, fr("π" + R_ + al, "360°")), eq(l_, "2π" + R_ + al)],
    gen(){
      const r = Math.random(), [R, a] = pick(ARCS), k = R * a / 180;
      if(r < .45) return {labels: {R, al: a + "°", l: "?"}, step: 2, data: `${R_} = ${R}, ${al} = ${a}°`, q: "Доғаның ұзындығын табыңыз.",
        ans: ans(k, "π"), wrong: [ans(2 * k, "π"), ans(k * R, "π"), ans(k + 1, "π")], work: eq(l_, fr(`π·${R}·${a}°`, "180°"), kpi(k))};
      if(r < .75) return {labels: {R, al: "?", l: kpi(k)}, step: 2, data: `${R_} = ${R}, ${l_} = ${k}π`, q: "Доғаның градустық өлшемін табыңыз.",
        ans: ans(a, "°"), wrong: [ans(2 * a, "°"), ans(a % 2 ? a + 10 : a / 2, "°"), ans(180 - a, "°")], work: eq(al, fr("180°·" + l_, "π" + R_), fr(`180°·${k}`, R), a + "°")};
      return {labels: {R: "?", al: a + "°", l: kpi(k)}, step: 2, data: `${al} = ${a}°, ${l_} = ${k}π`, q: "Шеңбердің радиусын табыңыз.",
        ans: ans(R), wrong: [ans(2 * R), ans(R + 3), ans(2 * k)], work: eq(R_, fr("180°·" + l_, "π" + al), fr(`180°·${k}`, a + "°"), R)};
    },
    play: {
      hint: "Бұрышты өзгертіп көр: доға бұрышпен бірге бірқалыпты өседі (R = 6).",
      p: {al: 60}, sl: [{k: "al", min: 10, max: 350, step: 10, lab: "α"}],
      draw: p => {
        const O = [150, 100], R = 76, a0 = 270 - p.al / 2, a1 = 270 + p.al / 2, A = polar(O, R, a0), B = polar(O, R, a1);
        return circ(O, R) + path(sectorD(O, R, a0, a1), "sh3") + path(arcD(O, R, a0, a1), "ln o w") + seg(O, A, "ln") + seg(O, B, "ln")
          /* сектор тым жіңішке болса, белгі шеңбердің сыртында, доғаның үстінде */
          + labAt(polar(O, p.al <= 20 ? R + 12 : p.al < 60 ? 50 : 30, 270), p.al + "°", {sm: true}) + dotAt(O);
      },
      out: p => eq(l_, fr(`π·6·${p.al}°`, "180°"), kpi(p.al / 30)) + `<span class="pn">шеңбердің ${fr(p.al, "360")} бөлігі</span>`
    }
  },
  {
    id: "chord", lvl: 2, parent: "sarc", name: "Қиылысатын хордалар", kind: "chord", cardStep: 5,
    f: eq("AM·MB", "CM·MD"),
    why: "AC мен BD-ны қоссақ, AMC және DMB үшбұрыштары ұқсас шығады: олардың бұрыштары бір доғаға тірелген. Пропорциядан — көбейтінділер тең.",
    steps: [
      {t: "AB және CD хордалары M нүктесінде қиылысады.", m: ""},
      {t: "AC мен BD хордаларын жүргіземіз. ∠CAB мен ∠CDB — бір CB доғасына тірелген.", m: eq("∠CAB", "∠CDB"), th: "arc"},
      {t: "∠ACD мен ∠ABD — бір AD доғасына тірелген. Екі бұрышы тең болғандықтан AMC және DMB үшбұрыштары ұқсас.", m: eq("∠ACD", "∠ABD") + " ⇒ △AMC ∼ △DMB", th: "aa"},
      {t: "Ұқсас үшбұрыштардың сәйкес қабырғалары пропорционал.", m: eq(fr("AM", "DM"), fr("CM", "BM")), th: "sim"},
      {t: "Пропорцияның шеткі мүшелерінің көбейтіндісі ортаңғыларының көбейтіндісіне тең.", m: eq("AM·MB", "CM·MD"), th: "alg"}
    ],
    ex: {q: "AB мен CD хордалары M нүктесінде қиылысады: AM = 4, MB = 6, CM = 3. MD қанша?", a: eq("MD", fr("4·6", "3"), "8")},
    wrongs: [eq("AM·CM", "MB·MD"), eq("AM + MB", "CM + MD"), eq(fr("AM", "MB"), fr("CM", "MD"))],
    gen(){
      if(Math.random() < .65){
        let a, b, c, P;
        do { a = rnd(2, 12); b = rnd(2, 12); P = a * b; const cs = [2, 3, 4, 5, 6, 8, 9, 10, 12].filter(x => P % x === 0 && x !== a && x !== b && P / x <= 24); c = cs.length ? pick(cs) : 0; } while(!c);
        const m = P / c;
        return {labels: {am: a, mb: b, cm: c, md: "?"}, step: 1, data: `AM = ${a}, MB = ${b}, CM = ${c}`, q: "MD кесіндісін табыңыз.",
          ans: ans(m), wrong: [ans(a + b - c > 0 ? a + b - c : m + 2), ans(P), ans(m + 1)], work: eq("MD", fr("AM·MB", "CM"), fr(`${a}·${b}`, c), m)};
      }
      const [p, q] = pick(SQP), x = Math.sqrt(p * q);
      return {labels: {am: p, mb: q, cm: "x", md: "x"}, step: 1, data: `AM = ${p}, MB = ${q}, CM = MD`, q: "CD хордасын табыңыз.",
        ans: ans(2 * x), wrong: [ans(x), ans(p + q), ans(2 * x + 2)], work: eq(sup(x_, 2), `${p}·${q}`, p * q) + "; " + eq(x_, x) + "; " + eq("CD", "2" + x_, 2 * x)};
    },
    play: {
      hint: "M нүктесін шеңбердің ішінде жылжытып көр: екі көбейтінді әрдайым тең.",
      p: {x: 128, y: 82},
      drag: [{at: p => [p.x, p.y], set: (p, x, y) => {
        const O = [150, 100], l = len2(O, [x, y]), Q = l > 64 ? polar(O, 64, dirOf(O, [x, y])) : [x, y];
        p.x = Math.round(Q[0]); p.y = Math.round(Q[1]);
      }}],
      draw: p => {
        const O = [150, 100], M = [p.x, p.y], [A, B] = chordAt(O, 80, M, 18), [C, D] = chordAt(O, 80, M, 118);
        return circ(O, 80) + seg(A, B, "ln o w") + seg(C, D, "ln i w") + dotAt(M) + labAt([M[0] + 12, M[1] + 14], "M", {sm: true})
          + labAt(lerp2(M, A, 1.13), "A", {sm: true}) + labAt(lerp2(M, B, 1.1), "B", {sm: true}) + labAt(lerp2(M, C, 1.12), "C", {sm: true}) + labAt(lerp2(M, D, 1.12), "D", {sm: true});
      },
      out: p => {
        const O = [150, 100], M = [p.x, p.y], h = chordAt(O, 80, M, 18), k = chordAt(O, 80, M, 118), Pw = dd((6400 - len2(O, M) ** 2) / 256);
        return eq("AM·MB", dd(h[2] / 16) + "·" + dd(h[3] / 16), Pw) + "<br>" + eq("CM·MD", dd(k[2] / 16) + "·" + dd(k[3] / 16), Pw) + `<span class="pn">шеңбердің радиусы 5</span>`;
      }
    }
  },
  {
    id: "tanq", lvl: 2, parent: "rin", name: "Шеңберге сырттай сызылған төртбұрыш", kind: "tanq", cardStep: 4,
    f: eq(a_ + " + " + c_, b_ + " + " + d_),
    why: "Әр төбеден шыққан екі жанама кесіндісі тең: x, y, z, t. Қарама-қарсы қабырғалардың екі қосындысы да x + y + z + t-ға тең.",
    steps: [
      {t: "Төртбұрыштың ішіне шеңбер сызылған: ол төрт қабырғаны да жанайды. " + a_ + " мен " + c_ + ", " + b_ + " мен " + d_ + " — қарама-қарсы қабырғалар.", m: ""},
      {t: "Әр төбеден екі жанама шығады, олардың кесінділері тең. Оларды " + x_ + ", " + y_ + ", " + z_ + ", " + t_ + " деп белгілейміз.", m: eq(a_, x_ + " + " + y_) + ",&nbsp; " + eq(b_, y_ + " + " + z_) + ",&nbsp; " + eq(c_, z_ + " + " + t_) + ",&nbsp; " + eq(d_, t_ + " + " + x_), th: "tans"},
      {t: "Қарама-қарсы қабырғаларды қосамыз.", m: eq(a_ + " + " + c_, x_ + " + " + y_ + " + " + z_ + " + " + t_) + ";&nbsp; " + eq(b_ + " + " + d_, y_ + " + " + z_ + " + " + t_ + " + " + x_), th: "sum"},
      {t: "Екі қосынды да бірдей төрт кесіндіден тұрады.", m: eq(a_ + " + " + c_, b_ + " + " + d_), th: "cmp"}
    ],
    ex: {q: "Шеңберге сырттай сызылған төртбұрыштың үш қабырғасы ретімен 5, 7 және 9. Төртінші қабырғасы қанша?", a: eq("5 + 9", "7 + " + d_) + "; " + eq(d_, "7")},
    wrongs: [eq(a_ + " + " + b_, c_ + " + " + d_), eq(a_ + DOT + c_, b_ + DOT + d_), eq(a_ + " + " + c_, "2(" + b_ + " + " + d_ + ")")],
    gen(){
      const r = Math.random();
      if(r < .45){
        const a = rnd(4, 14), c = rnd(4, 14), b = rnd(3, a + c - 3), d = a + c - b;
        return {labels: {a, b, c, d: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`, q: "Шеңберге сырттай сызылған төртбұрыштың төртінші қабырғасын табыңыз.",
          ans: ans(d), wrong: [ans(a + b - c > 0 ? a + b - c : d + 3), ans(b + c - a > 0 ? b + c - a : d + 2), ans(d + 1)], work: eq(a_ + " + " + c_, b_ + " + " + d_) + " ⇒ " + eq(d_, `${a} + ${c} − ${b}`, d)};
      }
      if(r < .7){
        const a = rnd(3, 15), c = rnd(3, 15);
        return {labels: {a, b: "", c, d: ""}, step: 1, data: `${a_} = ${a}, ${c_} = ${c}`, q: "Шеңберге сырттай сызылған төртбұрыштың периметрін табыңыз (" + a_ + ", " + c_ + " — қарама-қарсы қабырғалар).",
          ans: ans(2 * (a + c)), wrong: [ans(a + c), ans(4 * Math.max(a, c)), ans(2 * (a + c) + 2)], work: eq(b_ + " + " + d_, a_ + " + " + c_, a + c) + "; " + eq(v("P"), "2·" + (a + c), 2 * (a + c))};
      }
      const [p, q] = pick(TRAPS);
      return {labels: {trap: [p, q], leg: "?"}, step: 1, data: `теңбүйірлі трапецияның табандары ${p} және ${q}`, q: "Трапецияға шеңбер іштей сызылған. Бүйір қабырғасын табыңыз.",
        ans: ans((p + q) / 2), wrong: [ans(p + q), ans((q - p) / 2), ans(q - p)], work: eq("2" + v("x"), p + " + " + q) + " (қарама-қарсы қабырғалардың қосындылары тең); " + eq(v("x"), (p + q) / 2)};
    },
    play: {
      hint: "Жанасу нүктесін шеңбер бойымен жылжытып көр: қабырғалар өзгереді, ал екі қосынды тең күйінде қалады.",
      p: {t: 420},
      drag: [{at: p => polar([150, 100], 50, p.t), set: (p, x, y) => { p.t = Math.round(onArc(dirOf([150, 100], [x, y]), 405, 455)); }}],
      draw: p => {
        const O = [150, 100], {V, Tp} = tanQuad(O, 50, [255, 345, p.t, 520]), cls = ["ln o w", "ln i w", "ln w", "ln k w"];
        let g = poly(V, "sh") + circ(O, 50);
        V.forEach((P1, i) => { g += seg(P1, Tp[(i + 3) % 4], cls[i]) + seg(P1, Tp[i], cls[i]); });
        [["a", 0, 1], ["b", 1, 2], ["c", 2, 3], ["d", 3, 0]].forEach(([k, i, j]) => { g += edgeLab(V[i], V[j], O, k, null, 14); });
        return g + dotAt(O);
      },
      out: p => {
        const {tl} = tanQuad([150, 100], 50, [255, 345, p.t, 520]), s = tl.map(x => x / 10), a = s[0] + s[1], b = s[1] + s[2], c = s[2] + s[3], d = s[3] + s[0];
        return eq(a_ + " + " + c_, dd(a) + " + " + dd(c), dd(a + c)) + "<br>" + eq(b_ + " + " + d_, dd(b) + " + " + dd(d), dd(b + d));
      }
    }
  },
  {
    id: "tans", lvl: 3, parent: "chord", name: "Жанама мен қиюшы", kind: "tans", cardStep: 3,
    f: eq(n2("AB"), "AC·AD"),
    why: "Жанама мен BC хордасының арасындағы бұрыш ∠ADB-ға тең, ал ∠A — ортақ. Демек ABC және ADB үшбұрыштары ұқсас, ал пропорциядан AB² = AC·AD.",
    steps: [
      {t: "A нүктесінен AB жанамасы мен ACD қиюшысы жүргізілген: C мен D — қиюшының шеңбермен қиылысу нүктелері.", m: ""},
      {t: "BC мен BD хордаларын жүргіземіз. Жанама мен BC хордасының арасындағы бұрыш — BC доғасының жартысы. ∠BDC да сол доғаға тірелген.", m: eq("∠ABC", HALF + ARC("BC"), "∠ADB"), th: "tch"},
      {t: "∠A — екі үшбұрышқа ортақ. Демек ABC және ADB үшбұрыштары ұқсас.", m: "△ABC ∼ △ADB", th: "aa"},
      {t: "Сәйкес қабырғалары пропорционал.", m: eq(fr("AB", "AD"), fr("AC", "AB")) + " ⇒ " + eq(n2("AB"), "AC·AD"), th: "sim"}
    ],
    ex: {q: "A нүктесінен жанама мен қиюшы жүргізілген: AC = 4, AD = 9. Жанаманың AB кесіндісі қанша?", a: eq(n2("AB"), "4·9", "36") + "; " + eq("AB", "6")},
    wrongs: [eq("AB", "AC·AD"), eq(n2("AB"), "AC·CD"), eq(n2("AB"), n2("AD") + " − " + n2("AC"))],
    gen(){
      const r = Math.random(), [p, q] = pick(SQP), s = Math.sqrt(p * q);
      if(r < .4) return {labels: {ac: p, ad: q, ab: "?"}, step: 1, data: `AC = ${p}, AD = ${q}`, q: "AB жанамасының кесіндісін табыңыз.",
        ans: ans(s), wrong: [ans(p + q), ans(q - p), ans(s + 1)], work: eq(n2("AB"), `${p}·${q}`, p * q) + "; " + eq("AB", s)};
      if(r < .7) return {labels: {ab: s, ac: p, ad: "?"}, step: 1, data: `AB = ${s}, AC = ${p}`, q: "Қиюшының AD кесіндісін табыңыз.",
        ans: ans(q), wrong: [ans(s + p), ans(s * s), ans(q - p)], work: eq("AD", fr(n2("AB"), "AC"), fr(s * s, p), q)};
      return {labels: {ab: s, ac: p, cd: "?"}, step: 1, data: `AB = ${s}, AC = ${p}`, q: "CD хордасын табыңыз.",
        ans: ans(q - p), wrong: [ans(q), ans(s - p > 0 ? s - p : q + p, ""), ans(q - p + 1)], work: eq("AD", fr(s * s, p), q) + "; " + eq("CD", `${q} − ${p}`, q - p)};
    },
    play: {
      hint: "D нүктесін шеңбер бойымен жылжытып көр: AC мен AD өзгереді, ал көбейтіндісі әрдайым AB² = 100.",
      p: {t: 298},
      drag: [{at: p => polar(O_TS, R_TS, p.t), set: (p, x, y) => { p.t = Math.round(onArc(dirOf(O_TS, [x, y]), 245, 435)); }}],
      draw: p => {
        const {O, A, B, C, D} = tsGeo(p.t);
        return circ(O, R_TS) + seg(A, B, "ln o w") + seg(A, D, "ln i w") + dotAt(O) + dotAt(A) + dotAt(B) + dotAt(C)
          + lab(A[0] - 8, A[1] + 5, "A", {a: "end", sm: true}) + labAt([B[0], B[1] + 14], "B", {sm: true}) + labAt(lerp2(D, C, -.12), "D", {sm: true}) + labAt([C[0] - 8, C[1] - 13], "C", {sm: true});
      },
      out: p => { const {AC, AD} = tsGeo(p.t); return eq("AC·AD", dd(AC / U_TS) + "·" + dd(AD / U_TS), "100") + ",&nbsp; " + eq(n2("AB"), n2("10"), "100"); }
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity=".14"/><path d="M5.3 16.9 12 3.5l6.7 13.4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>`;
TOPICS.push({id: "crc", name: "Шеңбер", icon: ICON, eyebrow: "Планиметрия · Шеңбер", sym: "", F: CRC_F,
   lead: n => `${n} формула үш түбірден шығады: іштей сызылған бұрыштан, жанамадан және шеңбердің ұзындығынан. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Формуласы қандай?", qPick: "Суреттегі шеңберге қай формула дұрыс?", qFind: "Табыңыз.",
   root: "insc", rootBtn: "Іштей сызылған бұрыштан бастау",
   ABL: {insc: "Іштей сызылған бұрыштан", tang: "Жанамадан", circum: "Шеңбердің ұзындығынан", sarc: "Бір доғаға тірелген бұрыштардан", rin: "Іштей сызылған шеңберден", chord: "Хордалардан"},
   LVL: ["Үш түбір", "Түбірлерден шығады", "Доға мен жанамадан", "Хордалардан шығады"]});
}
