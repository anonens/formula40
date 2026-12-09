"use strict";
/* =====================================================================
   ТАҚЫРЫП: АУДАН (планиметрия) — 11 формула, түбірі тіктөртбұрыш
   ===================================================================== */
{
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
    g += lab(127, 70, L(Lb, "d", "d"), {v: "3"});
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
    g += lab(205, 93, L(Lb, "d1", "d_1")) + lab(160, 62, L(Lb, "d2", "d_2"), {a: "start"});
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
    g += lab(cx + 30 * Math.sin(a / 2) + 2, cy - 30 * Math.cos(a / 2) + 6, L(Lb, "al", "α"), {v: "2", sm: true});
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
    g += lab((I[0] + fa[0]) / 2 + 2, (I[1] + fa[1]) / 2 - 4, "r", {v: "3", sm: true}) + lab((I[0] + fb[0]) / 2 - 4, (I[1] + fb[1]) / 2 - 4, "r", {v: "3", sm: true, a: "end"});
    g += lab(208, 96, L(Lb, "a", "a"), {a: "start"}) + lab(64, 96, L(Lb, "b", "b"), {a: "end"}) + lab(151, 190, L(Lb, "c", "c"));
    return g;
  }
});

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
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 18.5 8.5 5.5h12l-5 13z" fill="currentColor" fill-opacity=".2"/></svg>`;
TOPICS.push({id: "area", name: "Аудан", icon: ICON, eyebrow: "Планиметрия · Аудан", sym: S, F: AREA_F,
   lead: n => `${n} формула бір түбірден — тіктөртбұрыштан шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Ауданының формуласы қандай?", qPick: "Суреттегі берілгендермен ауданды қай формула табады?", qFind: "Ауданын табыңыз.",
   root: "rect", rootBtn: "Тіктөртбұрыштан бастау",
   ABL: {rect: "Тіктөртбұрыштан", par: "Параллелограммнан", circle: "Дөңгелектен", tri: "Үшбұрыштан"},
   LVL: ["Түбір", "Тіктөртбұрыштан шығады", "Параллелограмм мен дөңгелектен", "Үшбұрыштан шығады"]});
}
