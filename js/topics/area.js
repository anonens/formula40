"use strict";
/* =====================================================================
   ТАҚЫРЫП: АУДАН (планиметрия) — 18 формула, түбірі тіктөртбұрыш
   Тізбектер: параллелограмм → ab·sin α; үшбұрыш → ½ab·sin γ → диагональдар арқылы, abc/4R, Брахмагупта;
   теңқабырғалы → дұрыс алтыбұрыш; іштей сызылған шеңбер (p·r) → сырттай сызылған көпбұрыш; сектор → сегмент
   ===================================================================== */
{
const a_ = v("a"), b_ = v("b"), c_ = v("c"), h_ = v("h"), d_ = v("d"), R_ = v("R"), al_ = v("α"), ph_ = v("φ"), ga_ = v("γ");
const x_ = v("x"), y_ = v("y"), z_ = v("z"), t_ = v("t"), d1_ = sb("d", 1), d2_ = sb("d", 2);
const SIN = x => fn("sin") + x;
/* sin 30°, 45°, 60°, 90° → [мәтін, бірлік]; S = k·бірлік (sin = ½·бірлік, 90° — 1) */
const SINT = {30: [HALF, ""], 45: [fr(sq("2"), "2"), "√2"], 60: [fr(sq("3"), "2"), "√3"], 90: ["1", ""]};
/* сегменттің ауданы: R²·(бірлік) / den. Бірлік «(Aπ − B√n)» — fmtAns оны ашып жазады (6π − 9√3). Үшінші — қате нұсқаның бірлігі */
const SEG = {60: ["(2π − 3√3)", 12, "(2π − 3)"], 90: ["(π − 2)", 4, "(π + 2)"], 120: ["(4π − 3√3)", 12, "(4π − 3)"]};
/* бүтін қабырғалы, бүтін ауданды, R-і бүтін үшбұрыштар: [a, b, c, S, R] */
/* шеңберге іштей сызылған төртбұрыштар: бүтін қабырғалы, ауданы бүтін (Брахмагупта), жарты периметрі бүтін: [a, b, c, d, S] */
const BRAHM = [];
for(let a = 2; a <= 15; a++) for(let b = 2; b <= 15; b++) for(let c = 2; c <= 15; c++) for(let d = 2; d <= 15; d++){
  const P0 = a + b + c + d, mx = Math.max(a, b, c, d);
  if(P0 % 2 || mx >= P0 - mx || new Set([a, b, c, d]).size < 3 || a > Math.min(b, c, d)) continue;
  const p = P0 / 2, q = (p - a) * (p - b) * (p - c) * (p - d), S0 = Math.round(Math.sqrt(q));
  if(S0 > 0 && S0 * S0 === q) BRAHM.push([a, b, c, d, S0]);
}
const r_ = v("r"), p_ = v("p"), P_ = v("P"), COS = x => fn("cos") + x;
const SABC = [[6, 8, 10, 24, 5], [12, 16, 20, 96, 10], [10, 24, 26, 120, 13], [18, 24, 30, 216, 15], [16, 30, 34, 240, 17], [14, 30, 40, 168, 25], [30, 30, 48, 432, 25], [40, 40, 48, 768, 25]];
/* ---------- суреттер ---------- */
Object.assign(FIG, {
  rect(Lb){
    const x0 = 60, y0 = 45, w = 180, h = 110;
    let g = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="sh"/>`;
    for(let i = 1; i < 5; i++) g += seg([x0 + i*36, y0], [x0 + i*36, y0 + h], "grid", {"data-v": "2"});
    for(let j = 1; j < 3; j++) g += seg([x0, y0 + j*h/3], [x0 + w, y0 + j*h/3], "grid", {"data-v": "2"});
    g += lab(150, 177, L(Lb, "a", "a")) + lab(44, 106, L(Lb, "b", "b"));
    return g;
  },
  square(Lb){
    let g = `<rect x="90" y="40" width="120" height="120" class="sh"/>`;
    g += seg([90, 40], [210, 160], "ln", {"data-v": "3"}) + seg([210, 40], [90, 160], "ln", {"data-v": "3"});
    g += ra([150, 100], [Math.SQRT1_2, Math.SQRT1_2], [Math.SQRT1_2, -Math.SQRT1_2], {"data-v": "3"}, 8);
    g += lab(150, 181, L(Lb, "a", "a"), {v: "1-2"}) + lab(74, 106, L(Lb, "a2", L(Lb, "a", "a")), {v: "1-2"});
    g += lab(141, 72, L(Lb, "d", "d"), {v: "3"});
    return g;
  },
  rhombus(Lb){
    const V = [[50, 100], [150, 30], [250, 100], [150, 170]];
    let g = `<rect x="50" y="30" width="200" height="140" class="dash" data-v="2"/>`;
    g += poly([[50, 30], [150, 30], [50, 100]], "sh2", {"data-v": "3"}) + poly([[150, 30], [250, 30], [250, 100]], "sh2", {"data-v": "3"});
    g += poly([[250, 100], [250, 170], [150, 170]], "sh2", {"data-v": "3"}) + poly([[150, 170], [50, 170], [50, 100]], "sh2", {"data-v": "3"});
    g += poly(V, "sh");
    g += seg([50, 100], [250, 100], "ln") + seg([150, 30], [150, 170], "ln");
    g += ra([150, 100], [1, 0], [0, -1]);
    g += lab(205, 93, L(Lb, "d1", "d_1")) + lab(158, 77, L(Lb, "d2", "d_2"), {a: "start"});
    return g;
  },
  par(Lb){
    let g = poly([[100, 160], [220, 160], [260, 60], [100, 60]], "sh");
    g += poly([[60, 160], [100, 160], [100, 60]], "sh", {"data-cl": "1:sh|2:sh2", "data-tf": "1:translate(0px,0px)|3:translate(160px,0px)"});
    g += seg([100, 60], [100, 160], "dash") + ra([100, 160], [1, 0], [0, -1]);
    g += lab(140, 180, L(Lb, "a", "a"), {v: "1-2"}) + lab(180, 180, L(Lb, "a", "a"), {v: "3"});
    g += lab(110, 114, L(Lb, "h", "h"), {a: "start"});
    g += lab(252, 115, L(Lb, "b", ""), {a: "start", v: "1-1"});
    return g;
  },
  circle(Lb){
    const R = 62, cx = 150, cy = 100, n = 12;
    const hx = R * Math.sin(Math.PI / n), hy = R * Math.cos(Math.PI / n);
    const d = `M0 0 L${(-hx).toFixed(2)} ${(-hy).toFixed(2)} A${R} ${R} 0 0 1 ${hx.toFixed(2)} ${(-hy).toFixed(2)} Z`;
    const w = 2 * Math.PI * R / n, x0 = cx - 3.25 * w + w / 2, yb = cy + R / 2, yt = cy - R / 2;
    let g = `<circle cx="${cx}" cy="${cy}" r="${R}" class="sh" data-v="1-1"/>`;
    g += seg([cx, cy], [cx + R, cy], "ln", {"data-v": "1-1"}) + `<circle cx="${cx}" cy="${cy}" r="2.6" class="dot" data-v="1-1"/>`;
    for(let i = 0; i < n; i++){
      const a0 = i * 360 / n, k = Math.floor(i / 2);
      let tf;
      if(i % 2 === 0){ const A = a0 > 180 ? 360 : 0; tf = `translate(${(x0 + k*w).toFixed(2)}px,${yb.toFixed(2)}px) rotate(${A}deg)`; }
      else tf = `translate(${(x0 + k*w + w/2).toFixed(2)}px,${yt.toFixed(2)}px) rotate(180deg)`;
      g += path(d, i % 2 ? "sh2" : "sh", {"data-v": "2", "data-tf": `1:translate(${cx}px,${cy}px) rotate(${a0}deg)|3:${tf}`});
    }
    g += lab(cx + R / 2, cy - 7, L(Lb, "R", "R"), {v: "1-1"});
    g += lab(cx, cy + R + 26, L(Lb, "C", "2πR"), {v: "1-1", sm: true});
    g += lab(cx, yt - 12, L(Lb, "piR", "πR"), {v: "4"}) + lab(x0 - w/2 - 10, cy + 5, L(Lb, "R", "R"), {a: "end", v: "4"});
    return g;
  },
  tri(Lb){
    let g = poly([[40, 160], [200, 160], [100, 50]], "sh");
    g += poly([[40, 160], [200, 160], [100, 50]], "sh2", {"data-v": "2", "data-tf": "1:rotate(0deg)|3:rotate(180deg)", "data-origin": "150px 105px"});
    g += seg([100, 50], [100, 160], "dash") + ra([100, 160], [1, 0], [0, -1]);
    g += lab(120, 180, L(Lb, "a", "a")) + lab(109, 118, L(Lb, "h", "h"), {a: "start"});
    return g;
  },
  sector(Lb){
    const cx = 150, cy = 104, R = 78, a = 70 * Math.PI / 180;
    const p2 = [cx + R * Math.sin(a), cy - R * Math.cos(a)];
    let g = `<circle cx="${cx}" cy="${cy}" r="${R}" class="sh" data-cl="1:sh|2:shl"/>`;
    g += path(`M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 0 1 ${P([p2])} Z`, "sh2", {"data-v": "2"});
    const r2 = 22, q1 = [cx, cy - r2], q2 = [cx + r2 * Math.sin(a), cy - r2 * Math.cos(a)];
    g += path(`M${P([q1])} A${r2} ${r2} 0 0 1 ${P([q2])}`, "mk", {"data-v": "2"});
    g += seg([cx, cy], [cx - R, cy], "ln") + `<circle cx="${cx}" cy="${cy}" r="2.6" class="dot"/>`;
    g += lab(cx - R / 2, cy - 8, L(Lb, "R", "R"));
    g += lab(cx + 37 * Math.sin(a / 2) + 2, cy - 37 * Math.cos(a / 2) + 6, L(Lb, "al", "α"), {v: "2", sm: true});
    g += lab(cx, cy + 46, L(Lb, "full", "360°"), {v: "1-1"});
    return g;
  },
  trap(Lb){
    let g = poly([[30, 165], [270, 165], [205, 60], [95, 60]], "sh");
    g += poly([[30, 165], [270, 165], [205, 60]], "hl", {"data-v": "3"});
    g += poly([[30, 165], [205, 60], [95, 60]], "sh2", {"data-v": "4"});
    g += seg([30, 165], [205, 60], "ln", {"data-v": "2"});
    g += seg([95, 60], [95, 165], "dash") + ra([95, 165], [1, 0], [0, -1]);
    g += lab(150, 186, L(Lb, "a", "a")) + lab(150, 49, L(Lb, "b", "b")) + lab(87, 153, L(Lb, "h", "h"), {a: "end"});
    return g;
  },
  equi(Lb){
    const A = [60, 172], B = [240, 172], C = [150, 172 - 180 * Math.sqrt(3) / 2], M = [150, 172];
    let g = poly([A, B, C], "sh");
    g += poly([A, M, C], "sh2", {"data-v": "3"});
    g += seg(C, M, "dash", {"data-v": "2"}) + ra(M, [1, 0], [0, -1], {"data-v": "2"});
    g += lab(97, 92, L(Lb, "a", "a"), {a: "end"}) + lab(203, 92, L(Lb, "a", "a"), {a: "start"});
    g += lab(150, 193, L(Lb, "a", "a"), {v: "1-1"});
    g += lab(105, 193, L(Lb, "a2", "a/2"), {v: "2", sm: true}) + lab(195, 193, L(Lb, "a2", "a/2"), {v: "2", sm: true});
    g += lab(158, 118, L(Lb, "h", "h"), {a: "start", v: "2"});
    return g;
  },
  sine(Lb){
    const C = [50, 165], B = [270, 165], A = [165, 48], H = [165, 165];
    let g = poly([C, B, A], "sh");
    g += poly([C, H, A], "sh2", {"data-v": "3"});
    const r = 26, u = [A[0] - C[0], A[1] - C[1]], ul = Math.hypot(u[0], u[1]);
    const q = [C[0] + r * u[0] / ul, C[1] + r * u[1] / ul];
    g += path(`M${C[0] + r} ${C[1]} A${r} ${r} 0 0 0 ${P([q])}`, "mk");
    g += seg(A, H, "dash", {"data-v": "2"}) + ra(H, [-1, 0], [0, -1], {"data-v": "2"});
    g += lab(160, 186, L(Lb, "a", "a")) + lab(100, 100, L(Lb, "b", "b"), {a: "end"});
    g += lab(84, 157, L(Lb, "g", "γ"), {a: "start", sm: true}) + lab(173, 116, L(Lb, "h", "h"), {a: "start", v: "2"});
    return g;
  },
  inr(Lb){
    const A = [30, 170], B = [272, 170], C = [120, 36];
    const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const a = d(B, C), b = d(C, A), c = d(A, B), s = a + b + c;
    const I = [(a*A[0] + b*B[0] + c*C[0]) / s, (a*A[1] + b*B[1] + c*C[1]) / s];
    const area = Math.abs((B[0]-A[0])*(C[1]-A[1]) - (C[0]-A[0])*(B[1]-A[1])) / 2, r = area / (s / 2);
    const foot = (p, q) => { const dx = q[0]-p[0], dy = q[1]-p[1], t = ((I[0]-p[0])*dx + (I[1]-p[1])*dy) / (dx*dx + dy*dy); return [p[0] + t*dx, p[1] + t*dy]; };
    const fa = foot(B, C), fb = foot(C, A), fc = foot(A, B);
    const unit = (p, q) => { const l = d(p, q); return [(q[0]-p[0]) / l, (q[1]-p[1]) / l]; };
    let g = poly([A, B, C], "sh");
    g += poly([I, A, B], "hl", {"data-v": "2"}) + poly([I, B, C], "sh2", {"data-v": "2"}) + poly([I, C, A], "sh3", {"data-v": "2"});
    g += `<circle cx="${I[0].toFixed(2)}" cy="${I[1].toFixed(2)}" r="${r.toFixed(2)}" class="ring0"/>`;
    g += `<circle cx="${I[0].toFixed(2)}" cy="${I[1].toFixed(2)}" r="2.6" class="dot"/>`;
    g += seg(I, fc, "dash", {"data-v": "1-1"});
    g += seg(I, fa, "dash", {"data-v": "3"}) + seg(I, fb, "dash", {"data-v": "3"}) + seg(I, fc, "dash", {"data-v": "3"});
    g += ra(fa, unit(fa, C), unit(fa, I), {"data-v": "3"}, 8) + ra(fb, unit(fb, A), unit(fb, I), {"data-v": "3"}, 8) + ra(fc, unit(fc, B), unit(fc, I), {"data-v": "3"}, 8);
    g += lab(I[0] + 8, (I[1] + fc[1]) / 2 + 5, L(Lb, "r", "r"), {a: "start"});
    /* қалған екі r: радиустың ортасынан сәл бұрып (сызыққа тимейтіндей), үлкен бұрыштың ішіне */
    const rot = (u, deg) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R); return [u[0] * c - u[1] * s, u[0] * s + u[1] * c]; };
    const ua = rot(unit(I, fa), 25), ub = rot(unit(I, fb), -25);
    g += labAt([I[0] + 30 * ua[0], I[1] + 30 * ua[1]], "r", {v: "3", sm: true}) + labAt([I[0] + 30 * ub[0], I[1] + 30 * ub[1]], "r", {v: "3", sm: true});
    g += lab(208, 96, L(Lb, "a", "a"), {a: "start"}) + lab(64, 96, L(Lb, "b", "b"), {a: "end"}) + lab(151, 190, L(Lb, "c", "c"));
    return g;
  },
  pars(Lb){
    /* 1–4: параллелограмм (a, b, α), биіктігі h = b·sin α; 5: ромб (b = a). Доғал бұрыш берілсе (obt), белгі B төбесінде */
    const A = [50, 166], B = [210, 166], D = [106, 166 - 56 * Math.sqrt(3)], C = [266, D[1]], H = [D[0], A[1]], G = cent([A, B, C, D]);
    const sA = L(Lb, "al", "α"), obt = L(Lb, "obt", false);
    let g = poly([A, B, C, D], "sh") + poly([A, H, D], "sh2", {"data-v": "3"});
    g += seg(D, H, "dash", {"data-v": "2"}) + ra(H, [1, 0], [0, -1], {"data-v": "2"}, 8);
    g += obt ? angMark(B, C, A, 18, "o", sA) : angMark(A, B, D, 22, "o", sA, null, String(sA).length > 1 ? 42 : 35);
    g += edgeLab(A, B, G, L(Lb, "a", "a")) + edgeLab(A, D, G, L(Lb, "b", "b"));
    g += lab(113, 124, L(Lb, "h", "h"), {a: "start", v: "2"});
    const A2 = [62, 166], B2 = [182, 166], D2 = [122, 166 - 60 * Math.sqrt(3)], C2 = [242, D2[1]], G2 = cent([A2, B2, C2, D2]);
    let r = poly([A2, B2, C2, D2], "sh") + (obt ? angMark(B2, C2, A2, 18, "o", sA) : angMark(A2, B2, D2, 22, "o", sA, null, 42));
    r += edgeLab(A2, B2, G2, L(Lb, "a", "a")) + edgeLab(A2, D2, G2, L(Lb, "a", "a"));
    return `<g data-v="1-4">${g}</g><g data-v="5">${r}</g>`;
  },
  quadd(Lb){
    /* дөңес төртбұрыш: диагональдары O-да φ бұрышпен қиылысады. 2–4: төрт үшбұрыш —
       O-дағы бұрышы φ болатындары қызғылт сары, 180° − φ болатындары индиго */
    const O = [146, 104], e1 = [Math.cos(-10 * D2R), Math.sin(-10 * D2R)], e2 = [Math.cos(-72 * D2R), Math.sin(-72 * D2R)];
    const at = (e, t) => [O[0] + e[0] * t, O[1] + e[1] * t];
    const A = at(e1, -100), C = at(e1, 96), D = at(e2, 68), B = at(e2, -66);
    const sP = L(Lb, "ph", "φ"), obt = L(Lb, "obt", false);
    let g = poly([A, B, C, D], "sh", {"data-cl": "1:sh|5:sh2"});
    g += poly([O, C, D], "sh2", {"data-v": "2-4"}) + poly([O, A, B], "sh2", {"data-v": "2-4", "data-cl": "2:sh2|3:shl|4:sh2"});
    g += poly([O, B, C], "sh3", {"data-v": "2-4", "data-cl": "2:sh3|3:shl|4:sh3"}) + poly([O, D, A], "sh3", {"data-v": "2-4", "data-cl": "2:sh3|3:shl|4:sh3"});
    g += seg(A, C, "ln") + seg(B, D, "ln") + dotAt(O);
    g += angMark(O, D, A, 15, "i", "", {"data-v": "4-4"});
    g += obt ? angMark(O, D, A, 12, "o", "") + angLab(O, D, A, 28, sP, {sm: true}) : angMark(O, C, D, 15, "o", sP, null, String(sP).length > 1 ? 33 : 28);
    /* d₁ — OC-ның C жағында (астында), d₂ — OB-ның B жағында (сол жағында): екеуі бір-бірінен алыс, қайсысы қай диагональ екені анық */
    const [P1, Q1, P2, Q2] = [at(e1, 20), at(e1, 50), at(e2, -30), at(e2, -60)];
    for(const st of ["1-1", "5"]) g += edgeLab(P1, Q1, D, L(Lb, "d1", "d_1"), {v: st}, 14) + edgeLab(P2, Q2, C, L(Lb, "d2", "d_2"), {v: st}, 14);
    g += edgeLab(A, O, B, "x", {v: "2-4"}, 10) + edgeLab(O, C, B, "y", {v: "2-4"}, 10) + edgeLab(B, O, C, "z", {v: "2-4"}, 10) + edgeLab(O, D, C, "t", {v: "2-4"}, 10);
    return g;
  },
  sabc(Lb){
    /* үшбұрыш және оған сырттай сызылған шеңбер. 3–4: BB′ диаметрі; B′-тегі бұрыш та γ, A-дағы бұрыш тік */
    const O = [150, 100], Rr = 78, A = polar(O, Rr, 160), B = polar(O, Rr, 25), C = polar(O, Rr, -80), B1 = polar(O, Rr, 205), G = cent([A, B, C]);
    let g = `<circle cx="${O[0]}" cy="${O[1]}" r="${Rr}" class="ring0"/>` + poly([A, B, C], "sh", {"data-cl": "1:sh|5:sh2"});
    g += poly([A, B, B1], "sh3", {"data-v": "4-4"}) + seg(B1, O, "ln i", {"data-v": "3-4"}) + ra(A, unit2(A, B), unit2(A, B1), {"data-v": "4-4"}, 8);
    g += angMark(B1, A, B, 15, "o", L(Lb, "g", "γ"), {"data-v": "3-4"}) + dotAt(B1, {"data-v": "3-4"});
    g += angMark(C, A, B, 17, "o", L(Lb, "g", "γ"), {"data-v": "2"});
    g += seg(A, B, "ln o", {"data-v": "4-4"}) + seg(O, B, "ln") + dotAt(O);
    g += edgeLab(O, B, A, L(Lb, "R", "R"), null, 12) + labH(120, 101, UP("2") + "R", {v: "3-4"});
    const off = s => String(s).length > 2 ? 20 : 13;
    g += edgeLab(B, C, G, L(Lb, "a", "a"), null, off(L(Lb, "a", "a"))) + edgeLab(C, A, G, L(Lb, "b", "b"), null, off(L(Lb, "b", "b"))) + edgeLab(A, B, G, L(Lb, "c", "c"), null, off(L(Lb, "c", "c")));
    return g;
  },
  segm(Lb){
    /* сегмент = сектор − үшбұрыш. deg — центрлік бұрыш (сұрақтарда нақты бұрыш сызылады) */
    const O = [150, 110], Rr = 84, al = L(Lb, "deg", 100), A = polar(O, Rr, -90 - al / 2), B = polar(O, Rr, -90 + al / 2);
    const arc = `A${Rr} ${Rr} 0 ${al > 180 ? 1 : 0} 1 ${P([B])}`, segP = `M${P([A])} ${arc} Z`;
    let g = `<circle cx="${O[0]}" cy="${O[1]}" r="${Rr}" class="sh" data-cl="1:sh|2:shl"/>`;
    g += path(segP, "sh2", {"data-v": "1-1"}) + path(`M${P([O])} L${P([A])} ${arc} Z`, "sh2", {"data-v": "2-3"});
    g += poly([O, A, B], "sh3", {"data-v": "3-3"}) + path(segP, "sh2", {"data-v": "4"});
    g += seg(O, A, "ln") + seg(O, B, "ln") + seg(A, B, "ln") + dotAt(O);
    g += angMark(O, A, B, 16, "k", L(Lb, "al", "α"));
    g += edgeLab(O, B, A, L(Lb, "R", "R"), null, 14);
    return g;
  },
  hexa(Lb){
    /* дұрыс алтыбұрыш = 6 тең қабырғалы үшбұрыш. R — сырттай сызылған шеңбер, d — үлкен диагональ */
    const O = [150, 100], Rr = 80, V = ngon(O, Rr, 6, 0);
    let g = poly(V, "sh");
    for(let i = 0; i < 6; i++) g += poly([O, V[i], V[(i + 1) % 6]], i % 2 ? "sh3" : "sh2", {"data-v": "4"});
    g += poly([O, V[1], V[2]], "sh2", {"data-v": "3-3"});
    for(const p of V) g += seg(O, p, "ln", {"data-v": "2"});
    g += angMark(O, V[2], V[1], 14, "o", "60°", {"data-v": "2-3"}, 36) + dotAt(O, {"data-v": "2"});
    g += lab(150, 189, L(Lb, "a", "a"));
    g += edgeLab(O, V[1], V[2], "a", {v: "3-3"}) + edgeLab(O, V[2], V[1], "a", {v: "3-3"});
    if(L(Lb, "R", "") !== "") g += `<circle cx="${O[0]}" cy="${O[1]}" r="${Rr}" class="dash"/>` + seg(O, V[0], "ln") + dotAt(O) + lab(190, 93, Lb.R);
    if(L(Lb, "d", "") !== "") g += seg(V[3], V[0], "ln o") + lab(150, 93, Lb.d);
    return g;
  },
  brahm(Lb){
    /* шеңберге іштей сызылған ABCD: a = AB, b = BC, c = CD, d = DA. 2–5: BD диагоналі, A-дағы α және C-дағы γ (α + γ = 180°);
       3–5: екі үшбұрыш. Қабырғалардың белгілері — шеңбердің сыртында, доғаның ортасына қарсы */
    return brahmG(L(Lb, "t", [192, 258, 340, 465]), ["a", "b", "c", "d"].map(k => L(Lb, k, k)), false);
  },
  polyr(Lb){
    /* шеңберге сырттай сызылған көпбұрыш. shape: 5 — бесбұрыш (шығарылуы), q — төртбұрыш, rh — ромб, tr — трапеция */
    const sh = L(Lb, "shape", 5), T = PR_T[sh], I = [150, 102], r = sh === 5 ? 50 : 46, n = T.length, Tp = T.map(t => polar(I, r, t)), V = tanPoly(I, r, T);
    const sl = L(Lb, "s", T.map((_, i) => "a_" + (i + 1))), quiz = Array.isArray(Lb.s);
    let g = poly(V, "sh", {"data-cl": "1:sh|5:hl"});
    V.forEach((p, i) => { g += poly([I, p, V[(i + 1) % n]], i % 2 ? "sh3" : "sh2", {"data-v": "2-4"}); });
    g += `<circle cx="${I[0]}" cy="${I[1]}" r="${r}" class="ring0"/>`;
    V.forEach(p => { g += seg(I, p, "ln", {"data-v": "2-4"}); });
    Tp.forEach((p, i) => { g += seg(I, p, "dash", {"data-v": i ? "3-4" : null}) + ra(p, unit2(p, V[i]), unit2(p, I), {"data-v": i ? "3-4" : "2-4"}, 7); });
    g += dotAt(I);
    T.forEach((t, i) => { g += labAt(polar(I, r + 13, t), sl[i], {sm: !quiz}); });
    /* r — бірінші радиустың үстінде, радиус тік болса — оң жағында */
    const vr = Math.abs(Math.sin(T[0] * D2R)) > .8;
    return g + labAt(add(polar(I, r / 2, T[0]), vr ? [6, 0] : [0, -10]), L(Lb, "r", "r"), {sm: true, a: vr ? "start" : "middle"});
  }
});
/* шеңберге іштей сызылған төртбұрыш: t — төбелерінің бұрыштары (өсу ретімен), lb — қабырғалардың белгілері. play — интерактив (белгілер — сандар) */
function brahmG(t, lb, play){
  const O = [150, 100], Rr = 76, T5 = t.concat(t[0] + 360), [A, B, C, D] = t.map(x => polar(O, Rr, x)), o = s => play ? null : {"data-v": s};
  let g = `<circle cx="${O[0]}" cy="${O[1]}" r="${Rr}" class="ring0"/>` + poly([A, B, C, D], "sh", play ? null : {"data-cl": "1:sh|6:hl"});
  if(!play) g += poly([A, B, D], "sh2", o("3-5")) + poly([C, D, B], "sh3", o("3-5"));
  g += seg(B, D, play ? "dash" : "ln", o("2-5"));
  g += angMark(A, B, D, 17, "o", play ? "" : "α", o("2-5"), 31) + angMark(C, D, B, 17, "i", play ? "" : "γ", o("2-5"), 31);
  lb.forEach((s, i) => { g += labAt(polar(O, Rr + 14, (T5[i] + T5[i + 1]) / 2), s, {sm: play}); });
  return g;
}
/* шеңберге сырттай сызылған көпбұрыштың жанасу нүктелері (бұрыштары, өсу ретімен) */
const PR_T = {5: [10, 95, 160, 235, 300], q: [0, 100, 190, 265], rh: [35, 145, 215, 325], tr: [90, 200, 270, 340]};
/* төбелері: көрші екі жанаманың қиылысуы */
const tanPoly = (I, r, T) => { const T1 = T.concat(T[0] + 360); return T.map((t, i) => polar(I, r / Math.cos((T1[i + 1] - t) / 2 * D2R), (t + T1[i + 1]) / 2)); };
/* интерактивтегі нүктенің бұрышы: көршілерінің арасында, аралығы lo…hi градус */
function ringSet(p, i, x, y, C, lo, hi){
  const t = p.t, n = t.length, prev = i ? t[i - 1] : t[n - 1] - 360, next = i < n - 1 ? t[i + 1] : t[0] + 360;
  let a = Math.atan2(y - C[1], x - C[0]) / D2R;
  a += 360 * Math.round((t[i] - a) / 360);
  t[i] = Math.round(clamp(a, Math.max(prev + lo, next - hi), Math.min(next - lo, prev + hi)));
}
/* көпбұрыштың ауданы (Гаусс формуласы) */
const polyArea = V => Math.abs(V.reduce((s, p, i) => { const q = V[(i + 1) % V.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

/* ---------- 1-тақырып: АУДАН ---------- */
const AREA_F = [
  {
    id: "rect", lvl: 0, name: "Тіктөртбұрыш", kind: "rect", cardStep: 2,
    f: eq(S, v("a") + DOT + v("b")),
    why: "Әр қатарда " + v("a") + " шаршы, қатар саны — " + v("b") + ".",
    steps: [
      {t: "Тіктөртбұрыштың қабырғалары — " + v("a") + " және " + v("b") + ".", m: ""},
      {t: "Оны 1×1 шаршыларға бөлеміз: әр қатарда " + v("a") + " шаршы, қатар саны — " + v("b") + ".", m: "шаршы саны = " + v("a") + DOT + v("b")},
      {t: "Аудан — сол шаршылардың саны.", m: eq(S, v("a") + DOT + v("b"))}
    ],
    ex: {q: v("a") + " = 7, " + v("b") + " = 4. Ауданы қанша?", a: eq(S, "7·4", "28")},
    wrongs: ["2(" + v("a") + " + " + v("b") + ")", v("a") + " + " + v("b"), HALF + DOT + v("a") + DOT + v("b")],
    gen(){
      const a = rnd(3, 12); let b = rnd(2, 9); if(b === a) b = a - 1;
      return {labels: {a, b}, step: 1, data: `${v("a")} = ${a}, ${v("b")} = ${b}`, ans: ans(a*b), wrong: [ans(2*(a+b)), ans(a+b), ans(a*a)], work: eq(S, `${a}·${b}`, a*b)};
    }
  },
  {
    id: "square", lvl: 1, parent: "rect", name: "Шаршы", kind: "square", cardStep: 1,
    f: eq(S, sup(v("a"), 2)), f2: eq(S, fr(sup(v("d"), 2), "2")),
    why: "Шаршы — " + v("b") + " = " + v("a") + " болатын тіктөртбұрыш. Ромб ретінде: " + fr(sup(v("d"), 2), "2") + ".",
    steps: [
      {t: "Шаршы — барлық қабырғасы тең тіктөртбұрыш: " + v("b") + " = " + v("a") + ".", m: eq(S, v("a") + DOT + v("b"))},
      {t: "Тіктөртбұрыштың формуласына " + v("b") + " = " + v("a") + " қоямыз.", m: eq(S, v("a") + DOT + v("a"), sup(v("a"), 2))},
      {t: "Шаршы — ромб та. Оның диагональдары тең әрі перпендикуляр.", m: eq(sb("d", 1), sb("d", 2), v("d"))},
      {t: "Ромбтың формуласынан екінші формула шығады.", m: eq(S, HALF + DOT + v("d") + DOT + v("d"), fr(sup(v("d"), 2), "2"))}
    ],
    ex: {q: "Шаршының диагоналі 10. Ауданы қанша?", a: eq(S, fr(sup("10", 2), "2"), "50")},
    wrongs: ["4" + v("a"), "2" + v("a"), fr(sup(v("a"), 2), "2")],
    gen(){
      if(Math.random() < .5){
        const a = pick([3, 5, 6, 7, 8, 9, 10, 11, 12]);
        return {labels: {a, d: ""}, step: 1, data: `${v("a")} = ${a}`, ans: ans(a*a), wrong: [ans(4*a), ans(2*a), ans(2*a*a)], work: eq(S, sup(a, 2), a*a)};
      }
      const d = 2 * rnd(2, 7);
      return {labels: {a: "", d}, step: 3, data: `диагоналі ${v("d")} = ${d}`, ans: ans(d*d/2), wrong: [ans(d*d), ans(2*d), ans(d*d/4)], work: eq(S, fr(sup(d, 2), "2"), d*d/2)};
    }
  },
  {
    id: "rhombus", lvl: 1, parent: "rect", name: "Ромб", kind: "rhombus", cardStep: 1,
    f: eq(S, HALF + DOT + sb("d", 1) + DOT + sb("d", 2)),
    why: "Ромб — қабырғалары " + sb("d", 1) + " және " + sb("d", 2) + " тіктөртбұрыштың жартысы.",
    steps: [
      {t: "Ромбтың диагональдары " + sb("d", 1) + " және " + sb("d", 2) + " — өзара перпендикуляр.", m: sb("d", 1) + " ⊥ " + sb("d", 2)},
      {t: "Ромбты қабырғалары " + sb("d", 1) + " және " + sb("d", 2) + " болатын тіктөртбұрыштың ішіне саламыз.", m: "тіктөртбұрыш: " + sb("d", 1) + DOT + sb("d", 2)},
      {t: "Диагональдар ромбты 4 үшбұрышқа бөледі. Сыртта дәл сондай 4 үшбұрыш қалады.", m: "ромб = тіктөртбұрыштың жартысы"},
      {t: "Демек ромбтың ауданы — тіктөртбұрыштың жартысы.", m: eq(S, HALF + DOT + sb("d", 1) + DOT + sb("d", 2))}
    ],
    ex: {q: sb("d", 1) + " = 6, " + sb("d", 2) + " = 8. Ауданы қанша?", a: eq(S, HALF + "·6·8", "24")},
    wrongs: [sb("d", 1) + DOT + sb("d", 2), fr(sb("d", 1) + " + " + sb("d", 2), "2"), sup(sb("d", 1), 2) + " + " + sup(sb("d", 2), 2)],
    gen(){
      const d1 = 2 * rnd(2, 8); let d2 = 2 * rnd(2, 8); if(d2 === d1) d2 = d1 + 2;
      return {labels: {d1, d2}, step: 1, data: `${sb("d", 1)} = ${d1}, ${sb("d", 2)} = ${d2}`, ans: ans(d1*d2/2), wrong: [ans(d1*d2), ans(d1 + d2), ans(2*(d1 + d2))], work: eq(S, HALF + `·${d1}·${d2}`, d1*d2/2)};
    }
  },
  {
    id: "par", lvl: 1, parent: "rect", name: "Параллелограмм", kind: "par", cardStep: 1,
    f: eq(S, v("a") + DOT + v("h")),
    why: "Бір үшбұрышты кесіп жылжытсақ, " + v("a") + " × " + v("h") + " тіктөртбұрыш шығады. Бүйір қабырға керек емес.",
    steps: [
      {t: "Параллелограммның табаны — " + v("a") + ", биіктігі — " + v("h") + ".", m: ""},
      {t: "Биіктік бойымен сол жақтағы үшбұрышты кесіп аламыз.", m: ""},
      {t: "Оны оң жаққа жылжытамыз — тіктөртбұрыш шығады. Аудан өзгерген жоқ.", m: ""},
      {t: "Тіктөртбұрыштың қабырғалары — " + v("a") + " және " + v("h") + ".", m: eq(S, v("a") + DOT + v("h"))}
    ],
    ex: {q: "Табаны 12, биіктігі 5, бүйір қабырғасы 7. Ауданы қанша?", a: eq(S, "12·5", "60") + " — 7 керек емес"},
    wrongs: [v("a") + DOT + v("b"), HALF + DOT + v("a") + DOT + v("h"), v("a") + DOT + v("b") + DOT + v("h")],
    qLabels: {b: "b"},
    gen(){
      const a = rnd(6, 14), h = rnd(3, 8), b = h + rnd(1, 4);
      return {labels: {a, h, b}, step: 1, data: `табаны ${a}, биіктігі ${h}, бүйір қабырғасы ${b}`, ans: ans(a*h), wrong: [ans(a*b), ans(b*h), ans(a + b + h)], work: eq(S, `${a}·${h}`, a*h) + " — бүйір қабырға керек емес"};
    }
  },
  {
    id: "circle", lvl: 1, parent: "rect", name: "Дөңгелек", kind: "circle", cardStep: 1,
    f: eq(S, PI + sup(v("R"), 2)),
    why: "Секторлардан ені " + PI + v("R") + ", биіктігі " + v("R") + " «тіктөртбұрыш» құралады.",
    steps: [
      {t: "Дөңгелектің радиусы — " + v("R") + ", шеңбер ұзындығы — 2" + PI + v("R") + ".", m: eq(v("C"), "2" + PI + v("R"))},
      {t: "Дөңгелекті 12 бірдей секторға бөлеміз.", m: ""},
      {t: "Секторларды кезектестіріп, бір қатарға тіземіз.", m: ""},
      {t: "Тіктөртбұрышқа ұқсас фигура шықты: ені — шеңбердің жартысы " + PI + v("R") + ", биіктігі — " + v("R") + ". Сектор көбейген сайын нағыз тіктөртбұрышқа жақындай береді.", m: eq(S, PI + v("R") + DOT + v("R"), PI + sup(v("R"), 2))}
    ],
    ex: {q: v("R") + " = 5. Ауданы қанша?", a: eq(S, PI + "·" + sup("5", 2), "25π")},
    cardLb: {C: ""}, qLabels: {C: ""},
    wrongs: ["2" + PI + v("R"), PI + v("R"), "2" + PI + sup(v("R"), 2)],
    gen(){
      const R = rnd(3, 9);
      return {labels: {R, C: ""}, step: 1, data: `${v("R")} = ${R}`, ans: ans(R*R, "π"), wrong: [ans(2*R, "π"), ans(4*R*R, "π"), ans(R, "π")], work: eq(S, PI + "·" + sup(R, 2), R*R + PI)};
    }
  },
  {
    id: "tri", lvl: 2, parent: "par", name: "Үшбұрыш", kind: "tri", cardStep: 1,
    f: eq(S, HALF + DOT + v("a") + DOT + v("h")),
    why: "Екі бірдей үшбұрыш бір параллелограмм құрайды (" + v("a") + DOT + v("h") + ").",
    steps: [
      {t: "Үшбұрыштың табаны — " + v("a") + ", биіктігі — " + v("h") + ".", m: ""},
      {t: "Дәл сондай екінші үшбұрышты аламыз.", m: ""},
      {t: "Оны 180°-қа бұрып, бүйір қабырғасына жапсырамыз — параллелограмм шығады.", m: "параллелограмм: " + v("a") + DOT + v("h")},
      {t: "Үшбұрыш — сол параллелограммның жартысы.", m: eq(S, HALF + DOT + v("a") + DOT + v("h"))}
    ],
    ex: {q: v("a") + " = 10, " + v("h") + " = 7. Ауданы қанша?", a: eq(S, HALF + "·10·7", "35")},
    wrongs: [v("a") + DOT + v("h"), HALF + "(" + v("a") + " + " + v("h") + ")", fr(v("a") + DOT + v("h"), "3")],
    gen(){
      const a = 2 * rnd(2, 8), h = rnd(3, 10);
      return {labels: {a, h}, step: 1, data: `${v("a")} = ${a}, ${v("h")} = ${h}`, ans: ans(a*h/2), wrong: [ans(a*h), ans(a + h), ans(a*a/2)], work: eq(S, HALF + `·${a}·${h}`, a*h/2)};
    }
  },
  {
    id: "pars", lvl: 2, parent: "par", name: "Екі қабырға және бұрыш", sub: "параллелограмм", kind: "pars", cardStep: 1,
    f: eq(S, a_ + DOT + b_ + DOT + SIN(al_)), f2: "ромб: " + eq(S, sup(a_, 2) + DOT + SIN(al_)),
    why: "Биіктік " + eq(h_, b_ + DOT + SIN(al_)) + " (тікбұрышты үшбұрыштан), сосын " + eq(S, a_ + DOT + h_) + ".",
    steps: [
      {t: "Параллелограммның іргелес қабырғалары — " + a_ + " және " + b_ + ", олардың арасындағы бұрыш — " + al_ + ".", m: ""},
      {t: "Биіктік түсіреміз. Параллелограммның ауданы — табаны мен биіктігінің көбейтіндісі.", m: eq(S, a_ + DOT + h_), th: "par"},
      {t: "Боялған тікбұрышты үшбұрышта " + b_ + " — гипотенуза, ал " + h_ + " — " + al_ + " бұрышына қарсы жатқан катет.", m: eq(h_, b_ + DOT + SIN(al_)), th: "trig"},
      {t: "Биіктіктің орнына " + b_ + DOT + SIN(al_) + " қоямыз.", m: eq(S, a_ + DOT + b_ + DOT + SIN(al_)), th: "sub"},
      {t: "Ромбтың барлық қабырғасы тең: " + eq(b_, a_) + ". Сондықтан ромбтың ауданы:", m: eq(S, sup(a_, 2) + DOT + SIN(al_)), th: "sub"}
    ],
    ex: {q: a_ + " = 10, " + b_ + " = 6, " + al_ + " = 30°. Ауданы қанша?", a: eq(S, "10·6·" + SIN("30°"), "10·6·" + HALF, "30")},
    wrongs: [HALF + DOT + a_ + DOT + b_ + DOT + SIN(al_), a_ + DOT + b_ + DOT + fn("cos") + al_, a_ + DOT + b_],
    gen(){
      const al = pick([30, 45, 60, 120, 135, 150]), [sn, u] = SINT[al > 90 ? 180 - al : al], wu = u === "√3" ? "" : "√3";
      const rh = Math.random() < .3, a = rh ? 2 * rnd(2, 6) : rnd(3, 12);
      let b = rh ? a : 2 * rnd(1, 5); if(!rh && b === a) b += 2;
      const k = a * b / 2, sA = al + "°", ab = rh ? sup(a, 2) : a + "·" + b;
      const wrong = [ans(a * b), ans(k, wu), ans(a * b, u)]; if(k % 2 === 0) wrong.push(ans(k / 2, u));
      const work = eq(S, ab + "·" + SIN(sA), ab + "·" + sn, fmtAns(ans(k, u)));
      if(rh) return {labels: {a, al: sA, obt: al > 90}, step: 5, data: `ромбтың қабырғасы ${a_} = ${a}, бұрышы ${al_} = ${sA}`, ans: ans(k, u), wrong, work};
      return {labels: {a, b, al: sA, obt: al > 90}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${al_} = ${sA}`, ans: ans(k, u), wrong, work};
    }
  },
  {
    id: "sector", lvl: 2, parent: "circle", name: "Дөңгелек сектор", kind: "sector", cardStep: 2,
    f: eq(S, PI + sup(v("R"), 2) + DOT + fr(v("α"), "360°")),
    why: "Сектор — дөңгелектің " + fr(v("α"), "360°") + " бөлігі.",
    steps: [
      {t: "Бүкіл дөңгелек — 360°, ауданы — " + PI + sup(v("R"), 2) + ".", m: "360° → " + PI + sup(v("R"), 2)},
      {t: "Сектор — бұрышы " + v("α") + " болатын бөлік.", m: v("α") + " → " + S},
      {t: "Пропорция: сектор дөңгелектің " + fr(v("α"), "360°") + " бөлігі.", m: eq(S, PI + sup(v("R"), 2) + DOT + fr(v("α"), "360°"))}
    ],
    ex: {q: v("R") + " = 6, " + v("α") + " = 60°. Ауданы қанша?", a: eq(S, PI + "·36·" + fr("60", "360"), "6π")},
    wrongs: ["2" + PI + v("R") + DOT + fr(v("α"), "360°"), PI + sup(v("R"), 2) + DOT + fr(v("α"), "180°"), PI + v("R") + DOT + fr(v("α"), "360°")],
    gen(){
      const [R, al] = pick([[6, 60], [6, 30], [12, 30], [3, 120], [9, 40], [6, 120], [12, 45], [4, 90], [8, 45], [10, 36]]);
      const k = R*R*al/360;
      return {labels: {R, al: al + "°", full: ""}, step: 2, data: `${v("R")} = ${R}, ${v("α")} = ${al}°`, ans: ans(k, "π"), wrong: [ans(2*R*al/360, "π"), ans(2*k, "π"), ans(R*R, "π")], work: eq(S, PI + "·" + sup(R, 2) + "·" + fr(al, "360"), fmtAns(ans(k, "π")))};
    }
  },
  {
    id: "trap", lvl: 3, parent: "tri", name: "Трапеция", kind: "trap", cardStep: 1,
    f: eq(S, fr(v("a") + " + " + v("b"), "2") + DOT + v("h")),
    why: "Диагональ екі үшбұрышқа бөледі: " + HALF + v("a") + v("h") + " + " + HALF + v("b") + v("h") + ".",
    steps: [
      {t: "Трапецияның табандары — " + v("a") + " және " + v("b") + ", биіктігі — " + v("h") + ".", m: ""},
      {t: "Диагональ трапецияны екі үшбұрышқа бөледі.", m: ""},
      {t: "Төменгі үшбұрыштың табаны — " + v("a") + ", биіктігі — " + v("h") + ".", m: HALF + DOT + v("a") + DOT + v("h")},
      {t: "Жоғарғы үшбұрыштың табаны — " + v("b") + ", биіктігі де — " + v("h") + ".", m: HALF + DOT + v("b") + DOT + v("h")},
      {t: "Екі үшбұрышты қосамыз.", m: eq(S, HALF + v("a") + v("h") + " + " + HALF + v("b") + v("h"), fr(v("a") + " + " + v("b"), "2") + DOT + v("h"))}
    ],
    ex: {q: v("a") + " = 9, " + v("b") + " = 5, " + v("h") + " = 4. Ауданы қанша?", a: eq(S, fr("9 + 5", "2") + "·4", "28")},
    wrongs: ["(" + v("a") + " + " + v("b") + ")" + DOT + v("h"), HALF + DOT + v("a") + DOT + v("b") + DOT + v("h"), fr(v("a") + " − " + v("b"), "2") + DOT + v("h")],
    gen(){
      const b = rnd(2, 8), a = b + 2 * rnd(1, 5), h = rnd(3, 8);
      return {labels: {a, b, h}, step: 1, data: `${v("a")} = ${a}, ${v("b")} = ${b}, ${v("h")} = ${h}`, ans: ans((a + b) / 2 * h), wrong: [ans((a + b) * h), ans((a - b) / 2 * h), ans(a * h)], work: eq(S, fr(`${a} + ${b}`, "2") + `·${h}`, (a + b) / 2 * h)};
    }
  },
  {
    id: "equi", lvl: 3, parent: "tri", name: "Теңқабырғалы үшбұрыш", kind: "equi", cardStep: 1,
    f: eq(S, fr(sup(v("a"), 2) + sq("3"), "4")),
    why: "Биіктік " + eq(v("h"), fr(v("a") + sq("3"), "2")) + " (Пифагор), сосын " + HALF + DOT + v("a") + DOT + v("h") + ".",
    steps: [
      {t: "Теңқабырғалы үшбұрыштың барлық қабырғасы — " + v("a") + ".", m: ""},
      {t: "Биіктік табанды қақ бөледі: " + fr(v("a"), "2") + " және " + fr(v("a"), "2") + ".", m: ""},
      {t: "Пифагор теоремасы: " + eq(sup(v("h"), 2), sup(v("a"), 2) + " − " + sup("(" + fr(v("a"), "2") + ")", 2), fr("3" + sup(v("a"), 2), "4")) + ".", m: eq(v("h"), fr(v("a") + sq("3"), "2"))},
      {t: "Үшбұрыштың формуласына " + v("h") + "-ты қоямыз.", m: eq(S, HALF + DOT + v("a") + DOT + fr(v("a") + sq("3"), "2"), fr(sup(v("a"), 2) + sq("3"), "4"))}
    ],
    ex: {q: v("a") + " = 6. Ауданы қанша?", a: eq(S, fr("36" + sq("3"), "4"), "9" + sq("3"))},
    wrongs: [fr(sup(v("a"), 2) + sq("3"), "2"), fr(v("a") + sq("3"), "2"), fr(sup(v("a"), 2) + sq("2"), "4")],
    gen(){
      const a = pick([4, 6, 8, 10, 12]), k = a*a/4;
      return {labels: {a}, step: 1, data: `${v("a")} = ${a}`, ans: ans(k, "√3"), wrong: [ans(2*k, "√3"), ans(a/2, "√3"), ans(k)], work: eq(S, fr(sup(a, 2) + sq("3"), "4"), fmtAns(ans(k, "√3")))};
    }
  },
  {
    id: "sine", lvl: 3, parent: "tri", name: "Екі қабырға және бұрыш", sub: "үшбұрыш", kind: "sine", cardStep: 1,
    f: eq(S, HALF + DOT + v("a") + DOT + v("b") + DOT + `<span class="fn">sin</span>` + v("γ")),
    why: "Биіктік " + eq(v("h"), v("b") + DOT + `<span class="fn">sin</span>` + v("γ")) + ", сосын " + HALF + DOT + v("a") + DOT + v("h") + ".",
    steps: [
      {t: "Үшбұрыштың екі қабырғасы — " + v("a") + " және " + v("b") + ", олардың арасындағы бұрыш — " + v("γ") + ".", m: ""},
      {t: v("a") + " қабырғасына биіктік түсіреміз.", m: ""},
      {t: "Тікбұрышты үшбұрыштан биіктікті табамыз.", m: eq(v("h"), v("b") + DOT + `<span class="fn">sin</span>` + v("γ"))},
      {t: "Үшбұрыштың формуласына қоямыз.", m: eq(S, HALF + DOT + v("a") + DOT + v("h"), HALF + DOT + v("a") + DOT + v("b") + DOT + `<span class="fn">sin</span>` + v("γ"))}
    ],
    ex: {q: v("a") + " = 8, " + v("b") + " = 5, " + v("γ") + " = 30°. Ауданы қанша?", a: eq(S, HALF + "·8·5·" + HALF, "10")},
    wrongs: [v("a") + DOT + v("b") + DOT + `<span class="fn">sin</span>` + v("γ"), HALF + DOT + v("a") + DOT + v("b") + DOT + `<span class="fn">cos</span>` + v("γ"), HALF + "(" + v("a") + " + " + v("b") + ")" + DOT + `<span class="fn">sin</span>` + v("γ")],
    gen(){
      const g = pick([30, 150, 90, 60]);
      const a = 2 * rnd(2, 6), b = 2 * rnd(2, 6), ab = a*b;
      const base = {labels: {a, b, g: g + "°"}, step: 1, data: `${v("a")} = ${a}, ${v("b")} = ${b}, ${v("γ")} = ${g}°`};
      const sinTxt = {30: HALF, 150: HALF, 90: "1", 60: fr(sq("3"), "2")}[g];
      const work = (res) => eq(S, HALF + `·${a}·${b}·<span class="fn">sin</span>${g}°`, HALF + `·${a}·${b}·` + sinTxt, res);
      if(g === 30 || g === 150) return {...base, ans: ans(ab/4), wrong: [ans(ab/2), ans(ab), ans(ab/4, "√3")], work: work(ab/4)};
      if(g === 90) return {...base, ans: ans(ab/2), wrong: [ans(ab), ans(ab/4), ans(a + b)], work: work(ab/2)};
      return {...base, ans: ans(ab/4, "√3"), wrong: [ans(ab/4), ans(ab/2, "√3"), ans(ab/2)], work: work(fmtAns(ans(ab/4, "√3")))};
    }
  },
  {
    id: "inr", lvl: 3, parent: "tri", name: "Іштей сызылған шеңбер", sub: "үшбұрыш", kind: "inr", cardStep: 1,
    f: eq(S, v("p") + DOT + v("r")), f2: eq(v("p"), fr(v("a") + " + " + v("b") + " + " + v("c"), "2")),
    qf: eq(S, fr(v("a") + " + " + v("b") + " + " + v("c"), "2") + DOT + v("r")),
    why: "Центрден 3 үшбұрыш шығады, әрқайсысының биіктігі — " + v("r") + ". " + v("p") + " — жарты периметр.",
    steps: [
      {t: "Үшбұрышқа іштей шеңбер сызылған, радиусы — " + v("r") + ".", m: ""},
      {t: "Шеңбердің центрін төбелермен қосамыз — 3 үшбұрыш шығады.", m: ""},
      {t: "Әр үшбұрыштың биіктігі — " + v("r") + ": радиус жанасу нүктесіне перпендикуляр.", m: HALF + v("a") + v("r") + ", " + HALF + v("b") + v("r") + ", " + HALF + v("c") + v("r")},
      {t: "Үш ауданды қосамыз. " + v("p") + " — жарты периметр.", m: eq(S, fr(v("a") + " + " + v("b") + " + " + v("c"), "2") + DOT + v("r"), v("p") + DOT + v("r"))}
    ],
    ex: {q: "Қабырғалары 13, 14, 15, ал " + v("r") + " = 4. Ауданы қанша?", a: eq(v("p"), fr("42", "2"), "21") + "; " + eq(S, "21·4", "84")},
    wrongs: ["(" + v("a") + " + " + v("b") + " + " + v("c") + ")" + DOT + v("r"), fr(v("a") + " + " + v("b") + " + " + v("c"), "2") + DOT + sup(v("r"), 2), fr(v("a") + " + " + v("b") + " + " + v("c"), "3") + DOT + v("r")],
    gen(){
      const r = rnd(2, 6), Pm = 2 * rnd(6, 15), k = Pm / 2 * r;
      return {labels: {a: "", b: "", c: "", r}, step: 1, data: `периметрі ${v("P")} = ${Pm}, ${v("r")} = ${r}`, ans: ans(k), wrong: [ans(Pm * r), ans(Pm / 2 + r), ans(k * r)], work: eq(v("p"), fr(Pm, "2"), Pm/2) + "; " + eq(S, `${Pm/2}·${r}`, k)};
    }
  },
  {
    id: "segm", lvl: 3, parent: "sector", name: "Дөңгелек сегменті", kind: "segm", cardStep: 1,
    f: eq(S, PI + sup(R_, 2) + DOT + fr(al_, "360°") + " − " + HALF + sup(R_, 2) + DOT + SIN(al_)),
    why: "Сегмент = сектор − үшбұрыш. Үшбұрыштың екі қабырғасы — радиустар, арасындағы бұрыш — " + al_ + ".",
    steps: [
      {t: "Сегмент — хорда мен доға шектеген бөлік. Шеңбердің радиусы — " + R_ + ", доғаның центрлік бұрышы — " + al_ + ".", m: ""},
      {t: "Алдымен бүкіл секторды аламыз. Оның ауданы:", m: eq(sb("S", "сек"), PI + sup(R_, 2) + DOT + fr(al_, "360°")), th: "sect"},
      {t: "Сектордың ішінде үшбұрыш бар: екі қабырғасы — " + R_ + ", арасындағы бұрыш — " + al_ + ".", m: eq(sb("S", "△"), HALF + sup(R_, 2) + DOT + SIN(al_)), th: "sarea"},
      {t: "Сектордан үшбұрышты алып тастасақ, сегмент қалады.", m: eq(S, PI + sup(R_, 2) + DOT + fr(al_, "360°") + " − " + HALF + sup(R_, 2) + DOT + SIN(al_)), th: "add"},
      {t: "Мысалы, " + al_ + " = 90° болса: сектор — дөңгелектің төрттен бірі, үшбұрыш — тікбұрышты.", m: eq(S, fr(PI + sup(R_, 2), "4") + " − " + fr(sup(R_, 2), "2"), fr(sup(R_, 2) + "(" + PI + " − 2)", "4")), th: "sub"}
    ],
    ex: {q: R_ + " = 6, " + al_ + " = 60°. Сегменттің ауданы қанша?", a: eq(S, PI + "·36·" + fr("60", "360") + " − " + HALF + "·36·" + fr(sq("3"), "2"), "6π − 9" + sq("3"))},
    wrongs: [PI + sup(R_, 2) + DOT + fr(al_, "360°") + " + " + HALF + sup(R_, 2) + DOT + SIN(al_), PI + sup(R_, 2) + DOT + fr(al_, "360°"), HALF + sup(R_, 2) + DOT + SIN(al_)],
    gen(){
      const al = pick([60, 90, 90, 120]), [u, den, wu] = SEG[al], R = den === 4 ? 2 * rnd(2, 5) : pick([6, 12]), k = R * R / den;
      const sA = al + "°", sct = ans(R * R * al / 360, "π"), tri = al === 90 ? ans(R * R / 2) : ans(R * R / 4, "√3");
      const work = eq(S, PI + "·" + sup(R, 2) + "·" + fr(al, "360") + " − " + HALF + "·" + sup(R, 2) + "·" + SIN(sA), fmtAns(sct) + " − " + fmtAns(tri), fmtAns(ans(k, u)));
      if(Math.random() < .25) return {labels: {R: "?", al: sA, deg: al}, step: 1, data: `${al_} = ${sA}, сегменттің ауданы ${fmtAns(ans(k, u))}`, q: "Шеңбердің радиусын табыңыз.",
        ans: ans(R), wrong: [ans(2 * R), ans(R * R), ans(R / 2)], work};
      return {labels: {R, al: sA, deg: al}, step: 1, data: `${R_} = ${R}, ${al_} = ${sA}`, q: "Сегменттің ауданын табыңыз.", ans: ans(k, u), wrong: [ans(k, wu), sct, tri], work};
    }
  },
  {
    id: "hexa", lvl: 4, parent: "equi", name: "Дұрыс алтыбұрыш", kind: "hexa", cardStep: 4,
    f: eq(S, fr("3" + sq("3") + sup(a_, 2), "2")), f2: eq(R_, a_),
    why: "Центрден төбелерге жүргізсек, 6 тең қабырғалы үшбұрыш шығады: " + eq(S, "6" + DOT + fr(sup(a_, 2) + sq("3"), "4")) + ".",
    steps: [
      {t: "Дұрыс алтыбұрыштың барлық қабырғасы — " + a_ + ".", m: ""},
      {t: "Центрді төбелермен қосамыз — 6 бірдей үшбұрыш шығады. Әрқайсысының центрдегі бұрышы:", m: "360° : 6 = 60°", th: "turn"},
      {t: "Үшбұрыштың екі қабырғасы — радиустар, олар тең. Табанындағы бұрыштары да тең: (180° − 60°) : 2 = 60°. Демек, үшбұрыш тең қабырғалы.", m: eq(R_, a_), th: "iso"},
      {t: "Алтыбұрыштың ауданы — 6 тең қабырғалы үшбұрыштың ауданы.", m: eq(S, "6" + DOT + fr(sup(a_, 2) + sq("3"), "4"), fr("3" + sq("3") + sup(a_, 2), "2")), th: "equi"}
    ],
    ex: {q: a_ + " = 4. Ауданы қанша?", a: eq(S, fr("3" + sq("3") + "·16", "2"), "24" + sq("3"))},
    wrongs: [fr(sup(a_, 2) + sq("3"), "4"), "3" + sq("3") + sup(a_, 2), "6" + sup(a_, 2)],
    gen(){
      const r = Math.random();
      if(r < .2){
        const a = pick([2, 4, 6, 8]), k = 3 * a * a / 2;
        return {labels: {a: "?"}, step: 4, data: `дұрыс алтыбұрыштың ауданы ${fmtAns(ans(k, "√3"))}`, q: "Алтыбұрыштың қабырғасын табыңыз.",
          ans: ans(a), wrong: [ans(2 * a), ans(a * a), ans(a + 2)], work: eq(fr("3" + sq("3") + sup(a_, 2), "2"), fmtAns(ans(k, "√3"))) + " ⇒ " + eq(sup(a_, 2), a * a) + ", " + eq(a_, a)};
      }
      const a = 2 * rnd(1, 5), k = 3 * a * a / 2, kind = r < .45 ? "R" : r < .65 ? "d" : "a";
      const data = kind === "R" ? `дұрыс алтыбұрышқа сырттай сызылған шеңбердің радиусы ${R_} = ${a}` : kind === "d" ? `дұрыс алтыбұрыштың үлкен диагоналі ${d_} = ${2 * a}` : `дұрыс алтыбұрыштың қабырғасы ${a_} = ${a}`;
      const labels = kind === "R" ? {a: "", R: a} : kind === "d" ? {a: "", d: 2 * a} : {a};
      const wrong = [ans(a * a / 4, "√3"), ans(3 * a * a, "√3"), ans(k)]; if(kind === "d") wrong.unshift(ans(6 * a * a, "√3"));
      return {labels, step: 1, data, ans: ans(k, "√3"), wrong, work: (kind === "a" ? "" : eq(a_, a) + "; ") + eq(S, fr("3" + sq("3") + "·" + sup(a, 2), "2"), fmtAns(ans(k, "√3")))};
    }
  },
  {
    id: "quadd", lvl: 4, parent: "sine", name: "Диагональдар және бұрыш", sub: "төртбұрыш", kind: "quadd", cardStep: 1,
    f: eq(S, HALF + DOT + d1_ + DOT + d2_ + DOT + SIN(ph_)),
    why: "Диагональдар төртбұрышты 4 үшбұрышқа бөледі. Әрқайсысының ауданы ½·(екі кесінді)·" + SIN(ph_) + ", себебі " + eq(fn("sin") + "(180° − " + ph_ + ")", SIN(ph_)) + ".",
    steps: [
      {t: "Дөңес төртбұрыштың диагональдары — " + d1_ + " және " + d2_ + ", олардың арасындағы бұрыш — " + ph_ + ".", m: ""},
      {t: "Диагональдар төртбұрышты 4 үшбұрышқа бөледі. Қиылысу нүктесі диагональдарды бөліктерге бөледі.", m: eq(d1_, x_ + " + " + y_) + ", " + eq(d2_, z_ + " + " + t_)},
      {t: "Бір үшбұрыштың ауданы — екі қабырғасы мен арасындағы бұрыштың синусы арқылы.", m: eq(sb("S", 1), HALF + DOT + y_ + DOT + t_ + DOT + SIN(ph_)), th: "sarea"},
      {t: "Көрші үшбұрыштың бұрышы — 180° − " + ph_ + ", бірақ синустары тең. Сондықтан төрт ауданның бәрінде " + SIN(ph_) + " бар.", m: eq(S, HALF + SIN(ph_) + DOT + "(" + x_ + z_ + " + " + y_ + z_ + " + " + y_ + t_ + " + " + x_ + t_ + ")"), th: "ssupp"},
      {t: "Жақшадағыны топтаймыз: бірінші жақша — " + d1_ + ", екіншісі — " + d2_ + ".", m: eq(S, HALF + SIN(ph_) + DOT + "(" + x_ + " + " + y_ + ")(" + z_ + " + " + t_ + ")", HALF + DOT + d1_ + DOT + d2_ + DOT + SIN(ph_)), th: "alg"}
    ],
    ex: {q: d1_ + " = 8, " + d2_ + " = 6, " + ph_ + " = 30°. Ауданы қанша?", a: eq(S, HALF + "·8·6·" + HALF, "12")},
    wrongs: [d1_ + DOT + d2_ + DOT + SIN(ph_), HALF + DOT + d1_ + DOT + d2_ + DOT + fn("cos") + ph_, HALF + DOT + d1_ + DOT + d2_],
    gen(){
      const ph = pick([30, 45, 60, 90, 120, 135, 150]), [sn, u] = SINT[ph > 90 ? 180 - ph : ph];
      let d1 = 2 * rnd(2, 8), d2 = 2 * rnd(2, 8); if(d2 === d1) d2 += 2;
      const k = ph === 90 ? d1 * d2 / 2 : d1 * d2 / 4, nm = pick(["Төртбұрыштың", "Трапецияның", "Параллелограммның"]), sP = ph + "°";
      return {labels: {d1, d2, ph: sP, obt: ph > 90}, step: 1, data: `${nm} диагональдары ${d1_} = ${d1} және ${d2_} = ${d2}, арасындағы бұрыш ${ph_} = ${sP}`,
        ans: ans(k, u), wrong: [ans(2 * k, u), ans(d1 * d2 / 2), ans(k, u === "√3" ? "" : "√3")],
        work: eq(S, HALF + `·${d1}·${d2}·` + SIN(sP), HALF + `·${d1}·${d2}·` + sn, fmtAns(ans(k, u)))};
    }
  },
  {
    id: "sabc", lvl: 4, parent: "sine", name: "Сырттай сызылған шеңбер", sub: "үшбұрыш", kind: "sabc", cardStep: 1,
    f: eq(S, fr(a_ + b_ + c_, "4" + R_)), f2: eq(R_, fr(a_ + b_ + c_, "4" + S)),
    why: eq(S, HALF + a_ + b_ + DOT + SIN(ga_)) + ", ал диаметр арқылы " + eq(c_, "2" + R_ + DOT + SIN(ga_)) + ".",
    steps: [
      {t: "Үшбұрыштың қабырғалары — " + a_ + ", " + b_ + ", " + c_ + ". Оған сырттай сызылған шеңбердің радиусы — " + R_ + ".", m: ""},
      {t: "Ауданды екі қабырға мен арасындағы бұрыш арқылы жазамыз.", m: eq(S, HALF + DOT + a_ + DOT + b_ + DOT + SIN(ga_)), th: "sarea"},
      {t: "Бір төбеден диаметр жүргіземіз, оның ұзындығы — 2" + R_ + ". Диаметрдің ұшындағы бұрыш та " + ga_ + "-ға тең: екеуі де " + c_ + " қабырғасы тартатын бір доғаға тірелген.", m: "", th: "arc"},
      {t: "Диаметрге тірелген бұрыш — тік. Индиго тікбұрышты үшбұрыштан " + c_ + " қабырғасын табамыз.", m: eq(c_, "2" + R_ + DOT + SIN(ga_)) + " ⇒ " + eq(SIN(ga_), fr(c_, "2" + R_)), th: "diam"},
      {t: SIN(ga_) + "-ны аудан формуласына қоямыз.", m: eq(S, HALF + DOT + a_ + b_ + DOT + fr(c_, "2" + R_), fr(a_ + b_ + c_, "4" + R_)), th: "sub"}
    ],
    ex: {q: "Қабырғалары 6, 8, 10, ал " + R_ + " = 5. Ауданы қанша?", a: eq(S, fr("6·8·10", "4·5"), "24")},
    wrongs: [fr(a_ + b_ + c_, "2" + R_), fr(a_ + b_ + c_, R_), fr(a_ + b_ + c_, "4" + sup(R_, 2))],
    gen(){
      if(Math.random() < .2){
        /* тең қабырғалы: a = k√3 ⇒ R = a / √3 = k */
        const k = rnd(2, 6), s = k + "√3";
        return {labels: {a: "", b: "", c: s, R: "?"}, step: 1, data: `тең қабырғалы үшбұрыштың қабырғасы ${a_} = ${k}${sq("3")}`, q: "Сырттай сызылған шеңбердің радиусын табыңыз.",
          ans: ans(k), wrong: [ans(2 * k), ans(k, "√3"), ans(3 * k)], work: eq(R_, fr(a_ + b_ + c_, "4" + S), fr(a_, sq("3")), fr(k + sq("3"), sq("3")), k)};
      }
      const [a, b, c, Sv, R] = pick(SABC), findR = Math.random() < .5, abc = `${a}·${b}·${c}`;
      if(findR) return {labels: {a, b, c, R: "?"}, step: 1, data: `қабырғалары ${a}, ${b}, ${c}, ауданы ${S} = ${Sv}`, q: "Сырттай сызылған шеңбердің радиусын табыңыз.",
        ans: ans(R), wrong: [ans(2 * R), ans(4 * R), ans(c)], work: eq(R_, fr(abc, "4·" + Sv), R)};
      return {labels: {a, b, c, R}, step: 1, data: `қабырғалары ${a}, ${b}, ${c}, ${R_} = ${R}`,
        ans: ans(Sv), wrong: [ans(2 * Sv), ans(4 * Sv), ans(a * b / 2 === Sv ? a * c / 2 : a * b / 2)], work: eq(S, fr(abc, "4·" + R), Sv)};
    }
  },
  {
    id: "brahm", lvl: 4, parent: "sine", name: "Брахмагупта формуласы", sub: "іштей сызылған төртбұрыш", kind: "brahm", cardStep: 1,
    f: eq(S, sq("(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")(" + p_ + " − " + d_ + ")")), f2: eq(p_, fr(a_ + " + " + b_ + " + " + c_ + " + " + d_, "2")),
    why: "Диагональ төртбұрышты екі үшбұрышқа бөледі, қарама-қарсы бұрыштардың қосындысы 180°. Ауданды " + SIN(al_) + " арқылы, диагональды косинустар теоремасымен екі рет жазып, " + SIN(al_) + "-ны шығарамыз. " + eq(d_, "0") + " болса — Герон формуласы.",
    steps: [
      {t: "Төртбұрыштың барлық төбесі шеңберде жатыр. Қабырғалары — " + a_ + ", " + b_ + ", " + c_ + ", " + d_ + ", " + p_ + " — жарты периметр.", m: eq(p_, fr(a_ + " + " + b_ + " + " + c_ + " + " + d_, "2"))},
      {t: "Диагональ жүргіземіз. Оған қарсы жатқан бұрыштар " + al_ + " мен " + ga_ + " — төртбұрыштың қарама-қарсы бұрыштары.", m: eq(al_ + " + " + ga_, "180°"), th: "cyc"},
      {t: "Төртбұрыш — екі үшбұрыш. Әрқайсысының ауданы екі қабырға мен арасындағы бұрыш арқылы, ал " + eq(SIN(ga_), SIN(al_)) + ".", m: eq(S, HALF + a_ + d_ + DOT + SIN(al_) + " + " + HALF + b_ + c_ + DOT + SIN(ga_), HALF + "(" + a_ + d_ + " + " + b_ + c_ + ")" + DOT + SIN(al_)), th: "sarea"},
      {t: "Диагональдың квадратын екі үшбұрыштан косинустар теоремасымен жазамыз (" + eq(COS(ga_), "−" + COS(al_)) + ").", m: eq(sup(a_, 2) + " + " + sup(d_, 2) + " − 2" + a_ + d_ + COS(al_), sup(b_, 2) + " + " + sup(c_, 2) + " + 2" + b_ + c_ + COS(al_)), th: "csupp"},
      {t: "Осыдан " + COS(al_) + " табылады, ал " + eq(sup(fn("sin"), 2) + al_, "1 − " + sup(fn("cos"), 2) + al_) + ". Квадраттарды қойып, ықшамдаймыз:", m: eq("16" + sup(S, 2), "4" + sup("(" + a_ + d_ + " + " + b_ + c_ + ")", 2) + " − " + sup("(" + sup(a_, 2) + " + " + sup(d_, 2) + " − " + sup(b_, 2) + " − " + sup(c_, 2) + ")", 2)), th: "sq1"},
      {t: "Квадраттардың айырымын көбейткіштерге жіктесек, әр жақша " + p_ + " арқылы жазылады: мысалы, " + eq(b_ + " + " + c_ + " + " + d_ + " − " + a_, "2(" + p_ + " − " + a_ + ")") + ".", m: eq("16" + sup(S, 2), "16(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")(" + p_ + " − " + d_ + ")"), th: "alg"}
    ],
    ex: {q: "Шеңберге іштей сызылған төртбұрыштың қабырғалары 2, 5, 10, 11. Ауданы қанша?", a: eq(p_, fr("28", "2"), "14") + "; " + eq(S, sq("12·9·4·3"), sq("1296"), "36")},
    wrongs: [sq(p_ + "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")"), "(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")(" + p_ + " − " + d_ + ")", sq(a_ + b_ + c_ + d_), HALF + sq("(" + p_ + " − " + a_ + ")(" + p_ + " − " + b_ + ")(" + p_ + " − " + c_ + ")(" + p_ + " − " + d_ + ")")],
    gen(){
      const [a, b, c, d, Sv] = pick(BRAHM), sh = rnd(0, 3), sd = [a, b, c, d].slice(sh).concat([a, b, c, d].slice(0, sh)), p = (a + b + c + d) / 2, f = sd.map(x => p - x);
      return {labels: {a: sd[0], b: sd[1], c: sd[2], d: sd[3]}, step: 1, data: `шеңберге іштей сызылған төртбұрыштың қабырғалары ${sd.join(", ")}`,
        ans: ans(Sv), wrong: [ans(2 * Sv), ans(f[0] * f[1] * f[2] * f[3]), ans(Sv % 2 ? Sv + 2 * p : Sv / 2), ans(Sv + p)],
        work: eq(p_, fr(sd.join(" + "), "2"), p) + "; " + eq(S, sq(f.join("·")), sq(Sv * Sv), Sv)};
    },
    play: {
      hint: "Төбелерді шеңбердің бойымен жылжытып көр: формула мен суреттегі аудан әрдайым тең.",
      p: {t: [192, 258, 340, 465]},
      drag: [0, 1, 2, 3].map(i => ({at: p => polar([150, 100], 76, p.t[i]), set: (p, x, y) => ringSet(p, i, x, y, [150, 100], 24, 300)})),
      draw: p => { const V = p.t.map(x => polar([150, 100], 76, x)); return brahmG(p.t, V.map((q, i) => fnum(len2(q, V[(i + 1) % 4]) / 19)), true); },
      out: p => { const V = p.t.map(x => polar([150, 100], 76, x)), sd = V.map((q, i) => len2(q, V[(i + 1) % 4]) / 19), pp = sd.reduce((x, y) => x + y) / 2;
        return eq(p_, fnum(pp)) + ",&nbsp; " + S + " " + approx(Math.sqrt(sd.reduce((x, y) => x * (pp - y), 1)), 1) + `<span class="pn">суреттегі аудан ${approx(polyArea(V) / 361, 1)} · шеңбердің радиусы 4</span>`; }
    }
  },
  {
    id: "polyr", lvl: 4, parent: "inr", name: "Сырттай сызылған көпбұрыш", sub: "шеңбер іште", kind: "polyr", cardStep: 1,
    f: eq(S, p_ + DOT + r_), f2: eq(p_, fr(P_, "2")),
    qf: eq(S, fr(P_, "2") + DOT + r_),
    why: "Центрді төбелермен қоссақ, көпбұрыш үшбұрыштарға бөлінеді. Әрқайсысының биіктігі — " + r_ + ", табандарының қосындысы — периметр " + P_ + ".",
    steps: [
      {t: "Көпбұрыштың барлық қабырғасы шеңберді жанайды: шеңбер көпбұрышқа іштей сызылған, радиусы — " + r_ + ".", m: ""},
      {t: "Шеңбердің центрін төбелермен қосамыз. Көпбұрыш қабырғаларының санындай үшбұрышқа бөлінеді (суретте — 5).", m: ""},
      {t: "Әр үшбұрыштың табаны — көпбұрыштың қабырғасы, ал биіктігі — " + r_ + ": жанасу нүктесіне жүргізілген радиус жанамаға перпендикуляр.", m: eq(sb("S", "1"), HALF + DOT + sb("a", "1") + DOT + r_) + ",&nbsp; " + eq(sb("S", "2"), HALF + DOT + sb("a", "2") + DOT + r_) + ",&nbsp; …", th: "tanr"},
      {t: "Барлық үшбұрыштың ауданын қосамыз. Жақшадағы қосынды — периметр " + P_ + ".", m: eq(S, HALF + "(" + sb("a", "1") + " + " + sb("a", "2") + " + … + " + sb("a", "n") + ")" + DOT + r_, HALF + P_ + DOT + r_, p_ + DOT + r_), th: "add"},
      {t: "Формула шеңберге сырттай сызылған кез келген көпбұрышқа жарайды: үшбұрыш, ромб, шаршы, трапеция, дұрыс көпбұрыш. Мысалы, ромбта " + eq(p_, "2" + a_) + ".", m: "ромб: " + eq(S, "2" + a_ + DOT + r_), th: "sub"}
    ],
    ex: {q: "Шеңберге сырттай сызылған төртбұрыштың периметрі 36, шеңбердің радиусы 4. Ауданы қанша?", a: eq(p_, fr("36", "2"), "18") + "; " + eq(S, "18·4", "72")},
    wrongs: [P_ + DOT + r_, HALF + DOT + p_ + DOT + r_, p_ + DOT + sup(r_, 2), PI + sup(r_, 2)],
    gen(){
      const r = Math.random();
      if(r < .22){
        const a = rnd(5, 14), rr = rnd(2, Math.floor(a / 2));
        return {labels: {shape: "rh", r: rr, s: [a, a, a, a]}, step: 1, data: `ромбтың қабырғасы ${a_} = ${a}, іштей сызылған шеңбердің радиусы ${r_} = ${rr}`,
          ans: ans(2 * a * rr), wrong: [ans(4 * a * rr), ans(a * rr), ans(a * a)], work: eq(p_, fr("4·" + a, "2"), 2 * a) + "; " + eq(S, 2 * a + "·" + rr, 2 * a * rr)};
      }
      if(r < .42){
        let a, b, rr; do { b = rnd(2, 8); a = b + rnd(2, 10); rr = rnd(2, 6); } while(4 * rr * rr > a * b);
        return {labels: {shape: "tr", r: rr, s: [a, "", b, ""]}, step: 1, data: `шеңберге сырттай сызылған трапецияның табандары ${a} және ${b}, ${r_} = ${rr}`,
          ans: ans((a + b) * rr), wrong: [ans((a + b) * rr / 2 | 0 || 1), ans(2 * (a + b) * rr), ans(a * b)],
          work: "бүйір қабырғаларының қосындысы = табандарының қосындысы; " + eq(p_, a + " + " + b, a + b) + "; " + eq(S, (a + b) + "·" + rr, (a + b) * rr)};
      }
      if(r < .62){
        let a, b, c, rr; do { a = rnd(4, 13); b = rnd(4, 13); c = rnd(4, 13); rr = rnd(2, 5); } while(a + c - b < 2 || rr * (a + c) > Math.sqrt(a * b * c * (a + c - b)) - 1);
        const d = a + c - b;
        return {labels: {shape: "q", r: rr, s: [a, b, c, "?"]}, step: 1, data: `шеңберге сырттай сызылған төртбұрыштың үш қабырғасы (ретімен) ${a}, ${b}, ${c}, ${r_} = ${rr}`,
          ans: ans((a + c) * rr), wrong: [ans((a + b + c) * rr), ans(2 * (a + c) * rr), ans((a + b + c) / 2 * rr | 0 || 1)],
          work: "қарама-қарсы қабырғалардың қосындылары тең: " + eq(v("d"), a + " + " + c + " − " + b, d) + "; " + eq(p_, a + c) + "; " + eq(S, (a + c) + "·" + rr, (a + c) * rr)};
      }
      const rr = rnd(2, 7), P = 2 * rnd(Math.ceil(3.5 * rr), 30), Sv = P / 2 * rr;
      if(r < .82) return {labels: {shape: 5, r: rr, s: ["", "", "", "", ""]}, step: 1, data: `шеңберге сырттай сызылған көпбұрыштың периметрі ${P_} = ${P}, ${r_} = ${rr}`,
        ans: ans(Sv), wrong: [ans(P * rr), ans(Sv * rr), ans(P / 2 + rr)], work: eq(p_, fr(P, "2"), P / 2) + "; " + eq(S, P / 2 + "·" + rr, Sv)};
      return {labels: {shape: 5, r: "?", s: ["", "", "", "", ""]}, step: 1, data: `шеңберге сырттай сызылған көпбұрыштың ауданы ${S} = ${Sv}, периметрі ${P_} = ${P}`, q: "Іштей сызылған шеңбердің радиусын табыңыз.",
        ans: ans(rr), wrong: [ans(2 * rr), ans(Sv / P > 1 && Number.isInteger(Sv / P) && Sv / P !== rr ? Sv / P : rr + 1), ans(rr + 2)], work: eq(r_, fr(S, p_), fr(Sv, P / 2), rr)};
    },
    play: {
      hint: "Жанасу нүктелерін шеңбердің бойымен жылжытып көр: төртбұрыш өзгереді, бірақ ауданы әрдайым p·r.",
      p: {t: [0, 100, 190, 265]},
      drag: [0, 1, 2, 3].map(i => ({at: p => polar([150, 102], 38, p.t[i]), set: (p, x, y) => ringSet(p, i, x, y, [150, 102], 50, 130)})),
      draw: p => { const I = [150, 102], V = tanPoly(I, 38, p.t);
        let g = poly(V, "sh") + `<circle cx="150" cy="102" r="38" class="ring0"/>` + seg(I, polar(I, 38, p.t[0]), "dash") + dotAt(I);
        /* жанасу нүктесі — сүйрейтін нүктенің астында; қабырғаның ұзындығы — жанасу нүктесінің сыртында */
        p.t.forEach((t, i) => { g += labAt(polar(I, 52, t), fnum(len2(V[(i + 3) % 4], V[i]) / 19), {sm: true}); });
        return g + labAt(add(polar(I, 19, p.t[0]), [0, -9]), "2", {sm: true}); },
      out: p => { const V = tanPoly([150, 102], 38, p.t), sd = V.map((q, i) => len2(V[(i + 3) % 4], q) / 19), pp = sd.reduce((x, y) => x + y) / 2;
        return eq(p_, fnum(pp)) + ",&nbsp; " + eq(p_ + DOT + r_, fnum(pp) + "·2") + " " + approx(2 * pp, 1) + `<span class="pn">суреттегі аудан ${approx(polyArea(V) / 361, 1)} · ${eq("a + c", fnum(sd[0] + sd[2]))}, ${eq("b + d", fnum(sd[1] + sd[3]))}</span>`; }
    }
  }
];

/* ---------- «Өзің байқап көр»: интерактивтер (формулаға id бойынша қосылады) ---------- */
const U = 20, gcd = (p, q) => q ? gcd(q, p % q) : p;
/* x0, y0 бұрышынан басталатын w × h торы (бірлік шаршылар) */
const gridG = (x0, y0, w, h, u) => { let g = ""; for(let i = 1; i < w; i++) g += seg([x0 + i * u, y0], [x0 + i * u, y0 + h * u], "grid"); for(let j = 1; j < h; j++) g += seg([x0, y0 + j * u], [x0 + w * u, y0 + j * u], "grid"); return g; };
/* көпбұрыштың суреттегі ауданы, бірлік шаршымен (u px) */
const uA = (V, u = U) => polyArea(V) / (u * u);
/* табанның сызығы биіктіктің табанына жетпесе — үзік сызықпен созамыз */
const baseExt = (x0, x1, xf, y) => xf < x0 ? seg([xf - 6, y], [x0, y], "dash") : xf > x1 ? seg([x1, y], [xf + 6, y], "dash") : "";
/* α бұрыштың белгісі O-да: −90°-қа симметриялы, 180°-тан үлкен болса да */
function arcMark(O, r, al, s, lp){
  const a0 = -90 - al / 2, a1 = -90 + al / 2, P0 = polar(O, r, a0), P1 = polar(O, r, a1);
  return `<g class="an o">${path(`M${P([O])} L${P([P0])} A${r} ${r} 0 ${al > 180 ? 1 : 0} 1 ${P([P1])} Z`, "af")}${path(`M${P([P0])} A${r} ${r} 0 ${al > 180 ? 1 : 0} 1 ${P([P1])}`, "aa")}${labAt(lp || polar(O, r + 13, -90), s)}</g>`;
}
const triIn = V => { const [A, B, C] = V, a = len2(B, C), b = len2(C, A), c = len2(A, B), s = a + b + c; return {I: [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s], r: 2 * polyArea(V) / s, a, b, c}; };
const PLAY = {
  rect: {
    hint: "Қабырғаларын өзгертіп көр: бірлік шаршылардың саны әрдайым " + a_ + DOT + b_ + ".",
    p: {a: 5, b: 3}, sl: [{k: "a", min: 1, max: 10, lab: "a"}, {k: "b", min: 1, max: 6, lab: "b"}],
    draw: p => { const u = 22, x0 = 150 - p.a * u / 2, y0 = 92 - p.b * u / 2;
      return `<rect x="${x0}" y="${y0}" width="${p.a * u}" height="${p.b * u}" class="sh"/>` + gridG(x0, y0, p.a, p.b, u) + labAt([150, y0 + p.b * u + 14], p.a) + labAt([x0 - 12, 92], p.b); },
    out: p => eq(S, p.a + "·" + p.b, p.a * p.b) + `<span class="pn">${p.b} қатар, әр қатарда ${p.a} шаршы</span>`
  },
  square: {
    hint: "Қабырғаны өзгертіп көр: " + sup(a_, 2) + " мен " + fr(sup(d_, 2), "2") + " әрдайым тең, себебі " + eq(sup(d_, 2), "2" + sup(a_, 2)) + ".",
    p: {a: 4}, sl: [{k: "a", min: 1, max: 8, lab: "a"}],
    draw: p => { const u = 18, w = p.a * u, x0 = 150 - w / 2, y0 = 94 - w / 2, A = [x0, y0 + w], C = [x0 + w, y0];
      return `<rect x="${x0}" y="${y0}" width="${w}" height="${w}" class="sh"/>` + gridG(x0, y0, p.a, p.a, u) + seg(A, C, "ln o w") + labAt([150, y0 + w + 14], p.a) + (p.a > 1 ? labAt(add(mid2(A, C), [-9, -9]), "d", {sm: true}) : ""); },
    out: p => eq(S, sup(p.a, 2), p.a * p.a) + ",&nbsp; " + eq(sup(d_, 2), "2·" + p.a * p.a, 2 * p.a * p.a) + ",&nbsp; " + eq(fr(sup(d_, 2), "2"), p.a * p.a)
  },
  rhombus: {
    hint: "Диагональдарды өзгертіп көр: ромб әрдайым қабырғалары " + d1_ + " мен " + d2_ + " тіктөртбұрыштың жартысы.",
    p: {d1: 8, d2: 5}, sl: [{k: "d1", min: 2, max: 12, lab: "d<sub>1</sub>"}, {k: "d2", min: 2, max: 8, lab: "d<sub>2</sub>"}],
    draw: p => { const u = 18, w = p.d1 * u, h = p.d2 * u, x0 = 150 - w / 2, y0 = 94 - h / 2, V = [[x0, 94], [150, y0], [x0 + w, 94], [150, y0 + h]];
      let g = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="dash"/>`;
      [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].forEach((c, i) => { g += poly([c, V[i], V[(i + 1) % 4]], "sh2"); });
      return g + poly(V, "sh") + seg(V[0], V[2], "ln") + seg(V[1], V[3], "ln") + labAt([150, y0 + h + 14], p.d1) + labAt([x0 - 12, 94], p.d2); },
    out: p => eq(S, HALF + "·" + p.d1 + "·" + p.d2, fnum(p.d1 * p.d2 / 2)) + `<span class="pn">тіктөртбұрыш ${p.d1}·${p.d2} = ${p.d1 * p.d2}, ромб — оның жартысы</span>`
  },
  par: {
    hint: "Жоғарғы төбені жылжытып көр: параллелограмм қисайса да, " + a_ + " мен " + h_ + " өзгермесе — аудан өзгермейді.",
    p: {a: 6, h: 4, s: 2}, sl: [{k: "a", min: 2, max: 8, lab: "a"}],
    drag: [{at: p => [50 + p.s * U, 170 - p.h * U], set: (p, x, y) => { p.s = clamp(Math.round((x - 50) / U * 2) / 2, -1.5, 11 - p.a); p.h = clamp(Math.round((170 - y) / U), 1, 7); }}],
    draw: p => { p.s = Math.min(p.s, 11 - p.a); const x0 = 50, yb = 170, A = [x0, yb], B = [x0 + p.a * U, yb], D = [x0 + p.s * U, yb - p.h * U], C = add(D, [p.a * U, 0]), H = [D[0], yb];
      let g = `<rect x="${x0}" y="${D[1]}" width="${p.a * U}" height="${p.h * U}" class="dash"/>` + poly([A, B, C, D], "sh");
      g += baseExt(x0, B[0], D[0], yb) + seg(D, H, "dash") + ra(H, [D[0] < x0 ? -1 : 1, 0], [0, -1], null, 7);
      return g + labAt([x0 + p.a * U / 2, yb + 14], p.a) + labAt([D[0] + (p.s < 0 ? -10 : 10), yb - p.h * U / 2], p.h, {sm: true}); },
    out: p => eq(S, p.a + "·" + p.h, p.a * p.h) + `<span class="pn">бүйір қабырғасы ${b_} ${approx(Math.hypot(p.s, p.h), 1)} — ауданға әсер етпейді</span>`
  },
  circle: {
    hint: "Бөліктер санын көбейтіп көр: секторлардан құралған пішін биіктігі " + R_ + ", ені " + PI + R_ + " тіктөртбұрышқа жақындайды.",
    p: {n: 8}, sl: [{k: "n", min: 4, max: 40, step: 2, lab: "n"}],
    draw: p => { const n = p.n, R = 38, O = [56, 100], w = 2 * Math.PI * R / n, hx = R * Math.sin(Math.PI / n), hy = R * Math.cos(Math.PI / n), x0 = 122, yb = 100 + R / 2, yt = yb - R;
      let g = "";
      for(let i = 0; i < n; i++){
        const a0 = -90 + 360 * i / n, a1 = a0 + 360 / n, cl = i % 2 ? "sh2" : "sh";
        g += path(`M${P([O])} L${P([polar(O, R, a0)])} A${R} ${R} 0 0 1 ${P([polar(O, R, a1)])} Z`, cl);
        const k = Math.floor(i / 2), up = i % 2 === 0, ax = x0 + k * w + (up ? 0 : w / 2) + w / 2, ay = up ? yb : yt, sY = up ? -1 : 1;
        g += path(`M${f2(ax)} ${f2(ay)} L${f2(ax - hx)} ${f2(ay + sY * hy)} A${R} ${R} 0 0 ${up ? 1 : 0} ${f2(ax + hx)} ${f2(ay + sY * hy)} Z`, cl);
      }
      return g + labAt([x0 + Math.PI * R / 2 + w / 4, yt - 22], "πR", {sm: true}) + labAt([x0 - 4, 100], "R", {sm: true, a: "end"}); },
    out: p => eq(S, PI + R_ + DOT + R_, PI + sup(R_, 2)) + `<span class="pn">${p.n} сектор${p.n >= 24 ? ": пішін тіктөртбұрыштан айырылмайды" : ""}</span>`
  },
  tri: {
    hint: "Үшбұрыштың төбесін жылжытып көр: табаны мен биіктігі өзгермесе — аудан өзгермейді. Үшбұрыш — " + a_ + " × " + h_ + " тіктөртбұрыштың жартысы.",
    p: {a: 7, h: 5, x: 2}, sl: [{k: "a", min: 2, max: 10, lab: "a"}],
    drag: [{at: p => [60 + p.x * U, 172 - p.h * U], set: (p, x, y) => { p.x = clamp(Math.round((x - 60) / U * 2) / 2, -2, 11); p.h = clamp(Math.round((172 - y) / U), 1, 7); }}],
    draw: p => { const x0 = 60, yb = 172, A = [x0, yb], B = [x0 + p.a * U, yb], C = [x0 + p.x * U, yb - p.h * U], H = [C[0], yb];
      let g = `<rect x="${x0}" y="${C[1]}" width="${p.a * U}" height="${p.h * U}" class="dash"/>` + poly([A, B, C], "sh") + baseExt(x0, B[0], C[0], yb) + seg(C, H, "dash") + ra(H, [C[0] < x0 ? -1 : 1, 0], [0, -1], null, 7);
      return g + labAt([x0 + p.a * U / 2, yb + 14], p.a) + labAt([C[0] + (C[0] > B[0] || (C[0] >= x0 && C[0] - x0 < B[0] - C[0]) ? 10 : -10), yb - p.h * U / 2], p.h, {sm: true}); },
    out: p => eq(S, HALF + "·" + p.a + "·" + p.h, fnum(p.a * p.h / 2)) + `<span class="pn">тіктөртбұрыш ${p.a}·${p.h} = ${p.a * p.h}, үшбұрыш — жартысы</span>`
  },
  pars: {
    hint: "Бұрышты өзгертіп көр: " + h_ + " = " + b_ + DOT + SIN(al_) + ". Аудан " + al_ + " = 90°-та ең үлкен, ал " + al_ + " мен 180° − " + al_ + " бірдей аудан береді.",
    p: {al: 60}, sl: [{k: "al", min: 20, max: 160, step: 5, lab: "α"}],
    draw: p => { const u = 22, a = 6, b = 4, c = Math.cos(p.al * D2R), s = Math.sin(p.al * D2R), W = a * u + Math.abs(b * u * c), x0 = 150 - W / 2 + (c < 0 ? -b * u * c : 0), yb = 160;
      const A = [x0, yb], B = [x0 + a * u, yb], D = [x0 + b * u * c, yb - b * u * s], C = add(D, [a * u, 0]), H = [D[0], yb], G = cent([A, B, C, D]);
      let g = poly([A, B, C, D], "sh") + baseExt(x0, B[0], D[0], yb) + seg(D, H, "dash") + (p.al !== 90 ? ra(H, [c < 0 ? -1 : 1, 0], [0, -1], null, 7) : "");
      const cx = {segs: [[A, B], [B, C], [C, D], [D, A], [D, H], [[Math.min(A[0], D[0]) - 6, yb], [Math.max(B[0], D[0]) + 6, yb]]], boxes: [[(A[0] + B[0]) / 2 - 9, yb + 5, (A[0] + B[0]) / 2 + 9, yb + 21]]};
      return g + angMark(A, B, D, 20, "o", "α", null, angSpot(A, B, D, "α", cx, 20, 34, 46)) + edgeLab(A, B, G, "6") + edgeLab(D, C, G, "6") + edgeLab(B, C, G, "4"); },
    out: p => eq(S, "6·4·" + SIN(p.al + "°")) + " " + approx(24 * Math.sin(p.al * D2R), 1) + `<span class="pn">${h_} = 4·${SIN(p.al + "°")} ${approx(4 * Math.sin(p.al * D2R), 1)}</span>`
  },
  sector: {
    hint: "Бұрышты өзгертіп көр: сектор — дөңгелектің " + fr(al_, "360°") + " бөлігі. " + al_ + " = 360° болса — тұтас дөңгелек.",
    p: {al: 120}, sl: [{k: "al", min: 10, max: 360, step: 10, lab: "α"}],
    draw: p => { const O = [150, 100], R = 76, A = polar(O, R, -90 - p.al / 2), B = polar(O, R, -90 + p.al / 2);
      let g = `<circle cx="150" cy="100" r="${R}" class="shl"/>`;
      g += p.al >= 360 ? `<circle cx="150" cy="100" r="${R}" class="sh2"/>` : path(`M${P([O])} L${P([A])} A${R} ${R} 0 ${p.al > 180 ? 1 : 0} 1 ${P([B])} Z`, "sh2");
      /* сүйір секторда белгі қабырғаларға тимейтін жерге; «4» — радиустың астында, сектордың шеті төменде болса — үстінде */
      const cx = {segs: [[O, A], [O, B], [O, polar(O, R, 180)], ...ringSegs(O, R, 40)], boxes: []};
      g += p.al < 360 ? arcMark(O, 16, p.al, "α", p.al < 180 ? angSpot(O, A, B, "α", cx, 16, 29) : null) : "";
      return g + seg(O, polar(O, R, 180), "ln") + dotAt(O) + labAt([O[0] - R / 2, O[1] + (p.al <= 180 ? 12 : -12)], "4", {sm: true}); },
    out: p => { const k = gcd(p.al, 360); return eq(S, PI + "·" + sup("4", 2) + "·" + fr(p.al + "°", "360°")) + " " + approx(16 * Math.PI * p.al / 360, 1) + `<span class="pn">дөңгелектің ${p.al >= 360 ? "бәрі" : (p.al / k) + "/" + (360 / k) + " бөлігі"}</span>`; }
  },
  trap: {
    hint: "Табандарын өзгертіп көр: " + b_ + " = 0 болса — үшбұрыш (" + HALF + a_ + h_ + "), " + b_ + " = " + a_ + " болса — параллелограмм (" + a_ + h_ + "). Формула екеуін де қамтиды.",
    p: {a: 9, b: 5, h: 4}, sl: [{k: "a", min: 3, max: 12, lab: "a"}, {k: "b", min: 0, max: 12, lab: "b"}, {k: "h", min: 2, max: 6, lab: "h"}],
    draw: p => { const u = 18, o = (p.a - p.b) / 2 - 1, x1 = Math.min(0, o), x2 = Math.max(p.a, o + p.b), x0 = 150 - (x1 + x2) * u / 2, yb = 160, yt = yb - p.h * u;
      const A = [x0, yb], B = [x0 + p.a * u, yb], C = [x0 + (o + p.b) * u, yt], D = [x0 + o * u, yt], M1 = mid2(A, D), M2 = mid2(B, C);
      /* биіктік — фигураның сол жағында, өлшем сызығы ретінде */
      const xl = Math.min(A[0], D[0]) - 14;
      let g = poly(p.b ? [A, B, C, D] : [A, B, D], "sh") + seg(M1, M2, "dash") + seg([xl, yt], [xl, yb], "dash") + seg([xl - 4, yt], [xl + 4, yt], "ln") + seg([xl - 4, yb], [xl + 4, yb], "ln");
      g += labAt([(A[0] + B[0]) / 2, yb + 14], p.a) + (p.b ? labAt([(C[0] + D[0]) / 2, yt - 10], p.b) : "") + labAt([xl - 6, (yt + yb) / 2], p.h, {sm: true, a: "end"});
      /* орта сызықтың белгісі BC қабырғасынан көлбеуіне қарай алыстайды */
      return g + labAt(add(M2, [8 + 7 * Math.abs(C[0] - B[0]) / (yb - yt), 0]), fnum((p.a + p.b) / 2), {sm: true, a: "start"}); },
    out: p => eq(S, fr(p.a + " + " + p.b, "2") + "·" + p.h, fnum((p.a + p.b) * p.h / 2)) + `<span class="pn">${p.b === 0 ? "үшбұрыш: " + HALF + "·" + p.a + "·" + p.h : p.a === p.b ? "параллелограмм: " + p.a + "·" + p.h : "орта сызығы " + fnum((p.a + p.b) / 2) + " (үзік сызық)"}</span>`
  },
  equi: {
    hint: "Қабырғаны өзгертіп көр: биіктік " + eq(h_, fr(a_ + sq("3"), "2")) + ", аудан " + eq(S, HALF + a_ + h_) + ".",
    p: {a: 6}, sl: [{k: "a", min: 2, max: 10, lab: "a"}],
    draw: p => { const u = 17, w = p.a * u, yb = 176, A = [150 - w / 2, yb], B = [150 + w / 2, yb], C = [150, yb - w * Math.sqrt(3) / 2], M = [150, yb];
      return poly([A, B, C], "sh") + poly([A, M, C], "sh2") + seg(C, M, "dash") + ra(M, [1, 0], [0, -1], null, 7) + labAt([150, yb + 14], p.a) + labAt(add(mid2(A, C), [-10, -4]), p.a, {sm: true, a: "end"}) + (p.a >= 4 ? labAt([156, (C[1] + yb) / 2], "h", {sm: true, a: "start"}) : ""); },
    out: p => { const k = p.a * p.a, S0 = k % 4 ? fr(k + "√3", "4") : (k / 4 === 1 ? "" : k / 4) + "√3";
      return eq(h_, fr(p.a + "√3", "2")) + " " + approx(p.a * Math.sqrt(3) / 2, 1) + ",&nbsp; " + eq(S, fr(sup(p.a, 2) + "√3", "4"), S0) + " " + approx(k * Math.sqrt(3) / 4, 1); }
  },
  sine: {
    hint: "Төбені шеңбердің бойымен жылжытып көр: " + b_ + " өзгермейді, ал биіктік " + eq(h_, b_ + DOT + SIN(ga_)) + ". Аудан " + ga_ + " = 90°-та ең үлкен.",
    p: {g: 55},
    drag: [{at: p => polar([110, 168], 100, -p.g), set: (p, x, y) => { p.g = Math.round(upAng([110, 168], x, y, 5, 175)); }}],
    draw: p => { const C = [110, 168], B = [270, 168], A = polar(C, 100, -p.g), H = [A[0], 168];
      let g = path(`M10 168 A100 100 0 0 1 210 168`, "grid") + poly([C, B, A], "sh") + baseExt(C[0], B[0], A[0], 168) + seg(A, H, "dash") + (p.g !== 90 ? ra(H, [A[0] < C[0] ? -1 : 1, 0], [0, -1], null, 7) : "");
      return g + angMark(C, B, A, 18, "o", "γ", null, 31) + labAt([190, 182], "8") + edgeLab(C, A, B, "5"); },
    out: p => eq(S, HALF + "·8·5·" + SIN(p.g + "°")) + " " + approx(20 * Math.sin(p.g * D2R), 1) + `<span class="pn">${h_} = 5·${SIN(p.g + "°")} ${approx(5 * Math.sin(p.g * D2R), 1)}</span>`
  },
  inr: {
    hint: "Төбелерді жылжытып көр: үшбұрыш өзгерсе де, " + p_ + DOT + r_ + " әрдайым суреттегі ауданға тең.",
    p: {V: [[40, 172], [268, 172], [118, 34]]},
    drag: [0, 1, 2].map(i => ({at: p => p.V[i], set: (p, x, y) => { const V = p.V.slice(); V[i] = [clamp(Math.round(x), 16, 284), clamp(Math.round(y), 16, 184)]; if(polyArea(V) > 1600) p.V = V; }})),
    draw: p => { const V = p.V, {I, r} = triIn(V), G = cent(V), F = V.map((q, i) => foot2(I, q, V[(i + 1) % 3]));
      let g = poly([I, V[0], V[1]], "hl") + poly([I, V[1], V[2]], "sh2") + poly([I, V[2], V[0]], "sh3") + `<circle cx="${f2(I[0])}" cy="${f2(I[1])}" r="${f2(r)}" class="ring0"/>`;
      F.forEach((q, i) => { g += seg(I, q, "dash") + ra(q, unit2(q, V[i]), unit2(q, I), null, 6); });
      return g + dotAt(I) + V.map((q, i) => edgeLabFit(q, V[(i + 1) % 3], G, fnum(len2(q, V[(i + 1) % 3]) / U), {sm: true}, 5)).join(""); },
    out: p => { const {r, a, b, c} = triIn(p.V), pp = (a + b + c) / 2 / U;
      return eq(p_, fnum(pp)) + ",&nbsp; " + eq(r_, fnum(r / U)) + ",&nbsp; " + p_ + DOT + r_ + " " + approx(pp * r / U, 1) + `<span class="pn">суреттегі аудан ${approx(uA(p.V), 1)}</span>`; }
  },
  segm: {
    hint: "Бұрышты өзгертіп көр: сегмент = сектор − үшбұрыш. " + al_ + " > 180° болса, " + SIN(al_) + " < 0 — үшбұрыш алынбай, қосылады.",
    p: {al: 100}, sl: [{k: "al", min: 10, max: 350, step: 10, lab: "α"}],
    draw: p => { const O = [150, 104], R = 80, A = polar(O, R, -90 - p.al / 2), B = polar(O, R, -90 + p.al / 2);
      let g = `<circle cx="150" cy="104" r="${R}" class="shl"/>` + path(`M${P([A])} A${R} ${R} 0 ${p.al > 180 ? 1 : 0} 1 ${P([B])} Z`, "sh2") + poly([O, A, B], "sh3");
      const cx = {segs: [[O, A], [O, B], [A, B]], boxes: []};
      return g + seg(O, A, "ln") + seg(O, B, "ln") + arcMark(O, 15, p.al, "α", p.al < 180 ? angSpot(O, A, B, "α", cx, 15, 28) : null) + dotAt(O) + edgeLab(O, B, A, "4", {sm: true}, 11); },
    out: p => { const s1 = 16 * Math.PI * p.al / 360, s2 = 8 * Math.sin(p.al * D2R);
      return eq(S, PI + "·16·" + fr(p.al + "°", "360°") + " − " + HALF + "·16·" + SIN(p.al + "°")) + " " + approx(s1 - s2, 1) + `<span class="pn">сектор ${approx(s1, 1).slice(2)}, үшбұрыш ${approx(s2, 1).slice(2)}</span>`; }
  },
  hexa: {
    hint: "Қабырғаны өзгертіп көр: дұрыс алтыбұрыш әрдайым қабырғасы " + a_ + " алты теңқабырғалы үшбұрыштан тұрады.",
    p: {a: 4}, sl: [{k: "a", min: 2, max: 8, lab: "a"}],
    draw: p => { const O = [150, 100], R = p.a * 11, V = ngon(O, R, 6, 0);
      let g = V.map((q, i) => poly([O, q, V[(i + 1) % 6]], i % 2 ? "sh2" : "sh")).join("");
      return g + dotAt(O) + labAt(add(mid2(V[1], V[2]), [0, 15]), p.a); },
    out: p => { const k = 3 * p.a * p.a; return eq(S, "6·" + fr(sup(p.a, 2) + "√3", "4"), k % 2 ? fr(k + "√3", "2") : (k / 2) + "√3") + " " + approx(k * Math.sqrt(3) / 2, 1); }
  },
  quadd: {
    hint: "Диагональдардың қиылысу нүктесін (" + x_ + ") жылжытып көр: " + d1_ + ", " + d2_ + " және " + ph_ + " өзгермесе — аудан өзгермейді.",
    p: {ph: 60, x: 3}, sl: [{k: "ph", min: 25, max: 155, step: 5, lab: "φ"}, {k: "x", min: 1, max: 7, lab: "x"}],
    draw: p => { const A = [70, 112], C = [230, 112], O = [70 + p.x * U, 112], e = [Math.cos(p.ph * D2R), -Math.sin(p.ph * D2R)], D = add(O, e, 4 * U), B = add(O, e, -2 * U);
      const cx = {segs: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]], boxes: [dotBox(O)]};
      let g = poly([A, B, C, D], "sh") + seg(A, C, "ln") + seg(B, D, "ln") + angMark(O, C, D, 15, "o", "φ", null, angSpot(O, C, D, "φ", cx, 15, 27)) + dotAt(O);
      return g + placeLab(mid2(A, O), "x", cx, "s n") + labAt([C[0] + 12, 112], "8", {sm: true, a: "start"}) + labAt(add(D, e, 10), "6", {sm: true}); },
    out: p => { const O = [70 + p.x * U, 112], e = [Math.cos(p.ph * D2R), -Math.sin(p.ph * D2R)];
      return eq(S, HALF + "·8·6·" + SIN(p.ph + "°")) + " " + approx(24 * Math.sin(p.ph * D2R), 1) + `<span class="pn">суреттегі аудан ${approx(uA([[70, 112], add(O, e, -2 * U), [230, 112], add(O, e, 4 * U)]), 1)}</span>`; }
  },
  sabc: {
    hint: "Төбелерді шеңбердің бойымен жылжытып көр: " + fr(a_ + b_ + c_, "4" + R_) + " әрдайым суреттегі ауданға тең (" + R_ + " = 4).",
    p: {t: [160, 280, 385]},
    drag: [0, 1, 2].map(i => ({at: p => polar([150, 100], 76, p.t[i]), set: (p, x, y) => ringSet(p, i, x, y, [150, 100], 24, 300)})),
    draw: p => { const O = [150, 100], V = p.t.map(x => polar(O, 76, x)), T = p.t.concat(p.t[0] + 360);
      let g = `<circle cx="150" cy="100" r="76" class="ring0"/>` + poly(V, "sh") + seg(O, V[0], "dash") + dotAt(O) + labAt(add(mid2(O, V[0]), [0, -9]), "4", {sm: true});
      return g + V.map((q, i) => labAt(polar(O, 90, (T[i] + T[i + 1]) / 2), fnum(len2(q, V[(i + 1) % 3]) / 19), {sm: true})).join(""); },
    out: p => { const V = p.t.map(x => polar([150, 100], 76, x)), sd = V.map((q, i) => len2(q, V[(i + 1) % 3]) / 19);
      return eq(S, fr(sd.map(fnum).join("·"), "4·4")) + " " + approx(sd[0] * sd[1] * sd[2] / 16, 1) + `<span class="pn">суреттегі аудан ${approx(polyArea(V) / 361, 1)}</span>`; }
  }
};
for(const f of AREA_F) if(PLAY[f.id] && !f.play) f.play = PLAY[f.id];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 18.5 8.5 5.5h12l-5 13z" fill="currentColor" fill-opacity=".2"/></svg>`;
TOPICS.push({id: "area", name: "Аудан", icon: ICON, eyebrow: "Планиметрия · Аудан", sym: S, F: AREA_F,
   lead: n => `${n} формула бір түбірден — тіктөртбұрыштан шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Ауданының формуласы қандай?", qPick: "Суреттегі берілгендермен ауданды қай формула табады?", qFind: "Ауданын табыңыз.",
   root: "rect", rootBtn: "Тіктөртбұрыштан бастау",
   ABL: {rect: "Тіктөртбұрыштан", par: "Параллелограммнан", circle: "Дөңгелектен", tri: "Үшбұрыштан", sector: "Сектордан", equi: "Теңқабырғалы үшбұрыштан", sine: "Екі қабырға мен бұрыштан", inr: "Іштей сызылған шеңберден"},
   LVL: ["Түбір", "Тіктөртбұрыштан шығады", "Параллелограмм мен дөңгелектен", "Үшбұрыш пен сектордан", "Үшбұрыштың формулаларынан"]});
}
