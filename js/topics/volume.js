"use strict";
/* =====================================================================
   ТАҚЫРЫП: КӨЛЕМ (стереометрия) — 7 формула, түбірі тікбұрышты параллелепипед
   ===================================================================== */
{
/* ---------- суреттер ---------- */
Object.assign(FIG, {
  box(Lb){
    const dv = [70, -45], p = (q, k = 1) => [q[0] + dv[0]*k, q[1] + dv[1]*k];
    const A = [55, 165], B = [205, 165], C = [205, 75], D = [55, 75];
    let g = poly([A, B, C, D], "sh") + poly([D, C, p(C), p(D)], "hl") + poly([B, p(B), p(C), C], "sh");
    g += seg(A, p(A), "dash") + seg(p(A), p(B), "dash") + seg(p(A), p(D), "dash");
    /* 2-қадам: төменгі қабат */
    const up = q => [q[0], q[1] - 30], o2 = {"data-v": "2"}, o3 = {"data-v": "3"};
    g += poly([A, B, up(B), up(A)], "sh2", o2) + poly([B, p(B), up(p(B)), up(B)], "sh2", o2);
    /* бірлік кубтардың торы: a = 5, b = 3, c = 3 */
    for(let i = 1; i < 5; i++){ const lo = [55 + 30*i, 165], hi = [55 + 30*i, 75]; g += seg(lo, hi, "grid", o2) + seg(hi, p(hi), "grid", o2); }
    for(let k = 1; k < 3; k++) g += seg(p(D, k/3), p(C, k/3), "grid", o2) + seg(p(B, k/3), p(C, k/3), "grid", o2);
    for(let j = 1; j < 3; j++){ const l = [55, 75 + 30*j], r = [205, 75 + 30*j]; g += seg(l, r, "grid", o3) + seg(r, p(r), "grid", o3); }
    g += lab(130, 187, L(Lb, "a", "a")) + lab(43, 126, L(Lb, "c", "c"), {a: "end"}) + lab(250, 153, L(Lb, "b", "b"), {a: "start"});
    return g;
  },
  cube(Lb){
    const dv = [60, -40], p = (q, k = 1) => [q[0] + dv[0]*k, q[1] + dv[1]*k];
    const A = [85, 170], B = [185, 170], C = [185, 70], D = [85, 70], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let g = poly([A, B, C, D], "sh") + poly([D, C, p(C), p(D)], "hl") + poly([B, p(B), p(C), C], "sh");
    g += seg(A, p(A), "dash") + seg(p(A), p(B), "dash") + seg(p(A), p(D), "dash");
    /* 3-қадам: 2a қырлы куб = 8 кіші куб */
    const o = {"data-v": "3"};
    g += seg(mid(A, B), mid(D, C), "ln", o) + seg(mid(A, D), mid(B, C), "ln", o);
    g += seg(mid(D, C), p(mid(D, C)), "ln", o) + seg(p(D, .5), p(C, .5), "ln", o);
    g += seg(p(B, .5), p(C, .5), "ln", o) + seg(mid(B, C), p(mid(B, C)), "ln", o);
    g += lab(135, 191, L(Lb, "a", "a"), {v: "1-2"}) + lab(69, 125, L(Lb, "a", "a"), {a: "end", v: "1-2"}) + lab(226, 158, L(Lb, "a", "a"), {a: "start", v: "1-2"});
    g += lab(110, 191, "a", {v: "3", sm: true}) + lab(160, 191, "a", {v: "3", sm: true}) + lab(69, 125, "2a", {a: "end", v: "3"});
    return g;
  },
  prism(Lb){
    const A = [60, 168], B = [200, 168], C = [128, 132], up = (q, t = 100) => [q[0], q[1] - t];
    let g = poly([A, B, up(B), up(A)], "sh") + poly([up(A), up(B), up(C)], "hl");
    g += seg(A, C, "dash") + seg(C, B, "dash") + seg(C, up(C), "dash");
    for(const t of [25, 50, 75]) g += poly([up(A, t), up(B, t), up(C, t)], "sh2", {"data-v": "2"});
    g += lab(130, 61, L(Lb, "S", "S")) + lab(46, 124, L(Lb, "h", "h"), {a: "end"});
    return g;
  },
  cyl(Lb){
    const cx = 150, t = 52, b = 158, rx = 72, ry = 18;
    let g = path(`M${cx - rx} ${t} L${cx - rx} ${b} A${rx} ${ry} 0 0 0 ${cx + rx} ${b} L${cx + rx} ${t} A${rx} ${ry} 0 0 1 ${cx - rx} ${t} Z`, "sh");
    g += path(`M${cx - rx} ${b} A${rx} ${ry} 0 0 1 ${cx + rx} ${b}`, "dash");
    g += `<ellipse cx="${cx}" cy="${t}" rx="${rx}" ry="${ry}" class="hl"/>`;
    g += `<ellipse cx="${cx}" cy="${t}" rx="${rx}" ry="${ry}" class="sh2" data-v="2"/>`;
    for(const y of [88, 123]) g += `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" class="sh2" data-v="3"/>`;
    g += seg([cx, t], [cx + rx, t], "ln") + `<circle cx="${cx}" cy="${t}" r="2.6" class="dot"/>`;
    g += lab(cx + rx / 2, t - 6, L(Lb, "R", "R")) + lab(cx + rx + 12, 110, L(Lb, "h", "h"), {a: "start"});
    return g;
  },
  pyr(Lb){
    /* 1 және 5-қадам: табаны шаршы пирамида */
    const b0 = [62, 170], b1 = [182, 170], b2 = [238, 132], b3 = [118, 132], O = [150, 151], Tp = [150, 38];
    let py = poly([b0, b1, Tp], "sh") + poly([b1, b2, Tp], "hl");
    py += seg(b0, b3, "dash") + seg(b3, b2, "dash") + seg(b3, Tp, "dash") + seg(Tp, O, "dash") + ra(O, [1, 0], [0, -1], null, 8);
    py += `<circle cx="${O[0]}" cy="${O[1]}" r="2.4" class="dot"/>`;
    py += lab(158, 100, L(Lb, "h", "h"), {a: "start"}) + lab(110, 163, L(Lb, "S", "S")) + lab(122, 190, L(Lb, "ab", ""));
    /* 2–4-қадам: куб = 3 пирамида (ортақ төбесі — артқы төменгі D) */
    const A0 = [78, 172], B0 = [178, 172], C0 = [236, 134], D0 = [136, 134], up = q => [q[0], q[1] - 100];
    const A1 = up(A0), B1 = up(B0), C1 = up(C0), D1 = up(D0);
    let cu = poly([A0, B0, B1, A1], "sh", {"data-cl": "1:sh|3:sh2"}) + poly([A1, B1, C1, D1], "hl", {"data-cl": "1:hl|3:sh3"}) + poly([B0, C0, C1, B1], "sh", {"data-cl": "1:sh|3:hl"});
    cu += seg(D0, A0, "dash") + seg(D0, C0, "dash") + seg(D0, D1, "dash");
    const o = {"data-v": "3"};
    cu += seg(D0, B0, "dash", o) + seg(D0, A1, "dash", o) + seg(D0, C1, "dash", o) + seg(D0, B1, "dash", o);
    cu += `<circle cx="${D0[0]}" cy="${D0[1]}" r="3.2" class="dot" data-v="3"/>`;
    cu += lab(128, 192, L(Lb, "a", "a")) + lab(62, 126, L(Lb, "a", "a"), {a: "end"});
    return `<g data-v="1-1">${py}</g><g data-v="5">${py}</g><g data-v="2-4">${cu}</g>`;
  },
  cone(Lb){
    const cx = 150, by = 160, rx = 76, ry = 19, Tp = [150, 40];
    let g = path(`M${cx - rx} ${by} L${Tp[0]} ${Tp[1]} L${cx + rx} ${by} A${rx} ${ry} 0 0 1 ${cx - rx} ${by} Z`, "sh");
    g += path(`M${cx - rx} ${by} A${rx} ${ry} 0 0 1 ${cx + rx} ${by}`, "dash");
    g += `<ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="${ry}" class="sh2" data-v="2-3"/>`;
    g += seg(Tp, [cx, by], "dash") + ra([cx, by], [1, 0], [0, -1], null, 8);
    g += seg([cx, by], [cx + rx, by], "ln") + `<circle cx="${cx}" cy="${by}" r="2.6" class="dot"/>`;
    /* 4-қадам: дәл сондай цилиндр */
    const o = {"data-v": "4"};
    g += `<ellipse cx="${cx}" cy="${Tp[1]}" rx="${rx}" ry="${ry}" class="dash" data-v="4"/>` + seg([cx - rx, Tp[1]], [cx - rx, by], "dash", o) + seg([cx + rx, Tp[1]], [cx + rx, by], "dash", o);
    g += lab(158, 112, L(Lb, "h", "h"), {a: "start"}) + lab(cx + rx / 2 + 4, by - 6, L(Lb, "R", "R"));
    return g;
  },
  sphere(Lb){
    /* 1 және 6-қадам: шар */
    const cx = 150, cy = 100, R = 70, ey = 17;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="sh"/>`;
    s += path(`M${cx - R} ${cy} A${R} ${ey} 0 0 0 ${cx + R} ${cy}`, "ln") + path(`M${cx - R} ${cy} A${R} ${ey} 0 0 1 ${cx + R} ${cy}`, "dash");
    s += seg([cx, cy], [cx + R, cy], "ln") + `<circle cx="${cx}" cy="${cy}" r="2.6" class="dot"/>`;
    s += lab(cx + R / 2, cy - 21, L(Lb, "R", "R"));
    /* 2–5-қадам: жарты шар және R × R цилиндр (ішінде төңкерілген конус) */
    const r = 56, er = 14, hx = 76, kx = 220, yb = 152, yt = yb - r;
    let hc = path(`M${hx - r} ${yb} A${r} ${r} 0 0 1 ${hx + r} ${yb} A${r} ${er} 0 0 1 ${hx - r} ${yb} Z`, "sh");
    hc += path(`M${hx - r} ${yb} A${r} ${er} 0 0 1 ${hx + r} ${yb}`, "dash");
    hc += seg([hx, yb], [hx + r, yb], "ln") + `<circle cx="${hx}" cy="${yb}" r="2.4" class="dot"/>` + lab(hx + r / 2, yb - 18, "R", {sm: true});
    hc += path(`M${kx - r} ${yt} L${kx - r} ${yb} A${r} ${er} 0 0 0 ${kx + r} ${yb} L${kx + r} ${yt} A${r} ${er} 0 0 1 ${kx - r} ${yt} Z`, "sh");
    hc += path(`M${kx - r} ${yb} A${r} ${er} 0 0 1 ${kx + r} ${yb}`, "dash");
    hc += `<ellipse cx="${kx}" cy="${yt}" rx="${r}" ry="${er}" class="hl"/>`;
    hc += path(`M${kx - r} ${yt} L${kx} ${yb} L${kx + r} ${yt} A${r} ${er} 0 0 0 ${kx - r} ${yt} Z`, "sh2", {"data-v": "3"});
    hc += lab(kx + r + 8, (yt + yb) / 2 + 5, "R", {a: "start", sm: true});
    /* 4-қадам: бір биіктіктегі қималар */
    const z = 28, ys = yb - z, rs = Math.sqrt(r*r - z*z), o4 = "4-5";
    hc += `<ellipse cx="${hx}" cy="${ys}" rx="${rs.toFixed(2)}" ry="${(er * rs / r).toFixed(2)}" class="hl" data-v="${o4}"/>`;
    hc += `<ellipse cx="${kx}" cy="${ys}" rx="${r}" ry="${er}" class="hl" data-v="${o4}"/>`;
    hc += `<ellipse cx="${kx}" cy="${ys}" rx="${z}" ry="${er * z / r}" class="sh2" data-v="${o4}"/>`;
    hc += lab(148, ys + 6, "=", {v: o4});
    return `<g data-v="1-1">${s}</g><g data-v="6">${s}</g><g data-v="2-5">${hc}</g>`;
  }
});

/* ---------- 2-тақырып: КӨЛЕМ ----------
   Түбір — тікбұрышты параллелепипед (бірлік кубтар).
   Параллелепипед → куб, призма (Кавальери) → цилиндр;
   куб → пирамида (куб = 3 пирамида) → конус → шар (Архимед: жарты шар = цилиндр − конус). */
const VV = v("V"), THIRD = fr("1", "3");
const VOL_F = [
  {
    id: "box", lvl: 0, name: "Параллелепипед", sub: "тікбұрышты", kind: "box", cardStep: 1,
    f: eq(VV, v("a") + DOT + v("b") + DOT + v("c")),
    why: "Бір қабатта " + v("a") + DOT + v("b") + " бірлік куб, қабат саны — " + v("c") + ".",
    steps: [
      {t: "Тікбұрышты параллелепипедтің өлшемдері — " + v("a") + ", " + v("b") + " және " + v("c") + ".", m: ""},
      {t: "Ішін 1×1×1 кубтармен толтырамыз: бір қабатта " + v("a") + DOT + v("b") + " куб.", m: "бір қабат = " + v("a") + DOT + v("b")},
      {t: "Мұндай қабаттың саны — " + v("c") + ".", m: "кубтар саны = " + v("a") + DOT + v("b") + DOT + v("c")},
      {t: "Көлем — сол бірлік кубтардың саны.", m: eq(VV, v("a") + DOT + v("b") + DOT + v("c"))}
    ],
    ex: {q: v("a") + " = 5, " + v("b") + " = 3, " + v("c") + " = 4. Көлемі қанша?", a: eq(VV, "5·3·4", "60")},
    wrongs: ["2(" + v("a") + v("b") + " + " + v("b") + v("c") + " + " + v("a") + v("c") + ")", v("a") + " + " + v("b") + " + " + v("c"), v("a") + DOT + v("b")],
    gen(){
      const a = rnd(2, 9), b = rnd(2, 7), c = rnd(2, 8);
      return {labels: {a, b, c}, step: 1, data: `${v("a")} = ${a}, ${v("b")} = ${b}, ${v("c")} = ${c}`, ans: ans(a*b*c), wrong: [ans(2*(a*b + b*c + a*c)), ans(a + b + c), ans(a*b)], work: eq(VV, `${a}·${b}·${c}`, a*b*c)};
    }
  },
  {
    id: "cube", lvl: 1, parent: "box", name: "Куб", kind: "cube", cardStep: 1,
    f: eq(VV, sup(v("a"), 3)),
    why: "Куб — " + v("a") + " = " + v("b") + " = " + v("c") + " болатын параллелепипед: " + v("a") + DOT + v("a") + DOT + v("a") + ".",
    steps: [
      {t: "Куб — барлық қыры тең параллелепипед: " + v("a") + " = " + v("b") + " = " + v("c") + ".", m: ""},
      {t: "Параллелепипедтің формуласына қоямыз.", m: eq(VV, v("a") + DOT + v("a") + DOT + v("a"), sup(v("a"), 3))},
      {t: "Қыры 2 есе артса, ішіне 2·2·2 = 8 кіші куб сыяды — көлемі 8 есе артады.", m: eq(sup("(2" + v("a") + ")", 3), "8" + sup(v("a"), 3))}
    ],
    ex: {q: "Кубтың қыры 3 есе артты. Көлемі неше есе артады?", a: eq(sup("3", 3), "27") + " есе"},
    wrongs: ["3" + v("a"), sup(v("a"), 2), "6" + sup(v("a"), 2)],
    gen(){
      if(Math.random() < .35){
        const k = pick([2, 3, 4]);
        return {labels: {a: ""}, step: 1, q: `Кубтың қыры ${k} есе артты. Көлемі неше есе артады?`, data: "", ans: ans(k**3), wrong: [ans(k), ans(k*k), ans(3*k)], work: eq(sup(k, 3), k**3) + " есе"};
      }
      const a = rnd(2, 7);
      return {labels: {a}, step: 1, data: `${v("a")} = ${a}`, ans: ans(a**3), wrong: [ans(3*a), ans(a*a), ans(6*a*a)], work: eq(VV, sup(a, 3), a**3)};
    }
  },
  {
    id: "prism", lvl: 1, parent: "box", name: "Призма", kind: "prism", cardStep: 1,
    f: eq(VV, v("S") + DOT + v("h")),
    why: "Әр қимасының ауданы — " + v("S") + ". Параллелепипедте де " + v("a") + DOT + v("b") + " = " + v("S") + ", " + v("c") + " = " + v("h") + ".",
    steps: [
      {t: "Призманың табаны — ауданы " + v("S") + " көпбұрыш, биіктігі — " + v("h") + ".", m: ""},
      {t: "Призманы табанына параллель жұқа қабаттарға тураймыз: әр қиманың ауданы — " + v("S") + ".", m: "әр қима: " + v("S")},
      {t: "Параллелепипедте де солай: табанының ауданы " + v("a") + DOT + v("b") + " = " + v("S") + ", биіктігі " + v("c") + " = " + v("h") + ".", m: eq(VV, v("a") + DOT + v("b") + DOT + v("c"), v("S") + DOT + v("h"))},
      {t: "Қималары бірдей денелердің көлемі тең (Кавальери принципі). Демек кез келген призмада:", m: eq(VV, v("S") + DOT + v("h"))}
    ],
    ex: {q: "Табаны — катеттері 3 және 4 тікбұрышты үшбұрыш, биіктігі 10. Көлемі қанша?", a: eq(v("S"), HALF + "·3·4", "6") + "; " + eq(VV, "6·10", "60")},
    wrongs: [THIRD + DOT + v("S") + DOT + v("h"), v("S") + " + " + v("h"), HALF + DOT + v("S") + DOT + v("h")],
    gen(){
      if(Math.random() < .5){
        const p = 2 * rnd(1, 4), q = rnd(3, 7), h = rnd(4, 10), s = p*q/2;
        return {labels: {S: "", h}, step: 1, data: `табаны — катеттері ${p} және ${q} тікбұрышты үшбұрыш, ${v("h")} = ${h}`, ans: ans(s*h), wrong: [ans(p*q*h), ans(s + h), ans((p + q) * h)], work: eq(v("S"), HALF + `·${p}·${q}`, s) + "; " + eq(VV, `${s}·${h}`, s*h)};
      }
      const s = 3 * rnd(2, 8), h = rnd(3, 9);
      return {labels: {S: s, h}, step: 1, data: `табанының ауданы ${v("S")} = ${s}, ${v("h")} = ${h}`, ans: ans(s*h), wrong: [ans(s*h/3), ans(s + h), ans(2*s*h)], work: eq(VV, `${s}·${h}`, s*h)};
    }
  },
  {
    id: "pyr", lvl: 2, parent: "cube", name: "Пирамида", kind: "pyr", cardStep: 1,
    f: eq(VV, THIRD + DOT + v("S") + DOT + v("h")),
    why: "Куб 3 бірдей пирамидаға бөлінеді, сондықтан пирамида — кубтың үштен бірі.",
    steps: [
      {t: "Пирамиданың табанының ауданы — " + v("S") + ", биіктігі — " + v("h") + ".", m: ""},
      {t: "Қыры " + v("a") + " кубты аламыз. Оның көлемі — " + sup(v("a"), 3) + ".", m: eq(sb("V", "куб"), sup(v("a"), 3))},
      {t: "Кубтың артқы төменгі төбесін қарама-қарсы үш жағымен қосамыз. Куб 3 бірдей пирамидаға бөлінеді: әрқайсысының табаны — " + sup(v("a"), 2) + ", биіктігі — " + v("a") + ".", m: "3" + DOT + VV + " = " + sup(v("a"), 3)},
      {t: "Демек бір пирамида — кубтың үштен бірі.", m: eq(VV, THIRD + sup(v("a"), 3), THIRD + DOT + sup(v("a"), 2) + DOT + v("a"), THIRD + DOT + v("S") + DOT + v("h"))},
      {t: "Табаны " + v("S") + ", биіктігі " + v("h") + " кез келген пирамидада да солай: қималары бірдей кішірейеді (Кавальери принципі).", m: eq(VV, THIRD + DOT + v("S") + DOT + v("h"))}
    ],
    ex: {q: "Табаны — қабырғасы 6 шаршы, биіктігі 5. Көлемі қанша?", a: eq(VV, THIRD + "·" + sup("6", 2) + "·5", "60")},
    wrongs: [v("S") + DOT + v("h"), HALF + DOT + v("S") + DOT + v("h"), fr("2", "3") + DOT + v("S") + DOT + v("h")],
    gen(){
      if(Math.random() < .5){
        const a = pick([2, 3, 4, 5, 6]), h = 3 * rnd(1, 4);
        return {labels: {S: "", ab: a, h}, step: 1, data: `табаны — қабырғасы ${a} шаршы, ${v("h")} = ${h}`, ans: ans(a*a*h/3), wrong: [ans(a*a*h), ans(2*a*a*h/3), ans(a*h)], work: eq(VV, THIRD + "·" + sup(a, 2) + "·" + h, a*a*h/3)};
      }
      const s = rnd(2, 12), h = 3 * rnd(1, 4);
      return {labels: {S: s, h}, step: 1, data: `табанының ауданы ${v("S")} = ${s}, ${v("h")} = ${h}`, ans: ans(s*h/3), wrong: [ans(s*h), ans(s + h), ans(2*s*h/3)], work: eq(VV, THIRD + `·${s}·${h}`, s*h/3)};
    }
  },
  {
    id: "cyl", lvl: 2, parent: "prism", name: "Цилиндр", kind: "cyl", cardStep: 1,
    f: eq(VV, PI + sup(v("R"), 2) + v("h")),
    why: "Цилиндр — табаны дөңгелек призма: " + eq(v("S"), PI + sup(v("R"), 2)) + ", сосын " + v("S") + DOT + v("h") + ".",
    steps: [
      {t: "Цилиндрдің табаны — радиусы " + v("R") + " дөңгелек, биіктігі — " + v("h") + ".", m: ""},
      {t: "Табанының ауданы — дөңгелектің ауданы.", m: eq(v("S"), PI + sup(v("R"), 2))},
      {t: "Цилиндр — табаны дөңгелек призма: әр қимасы да " + PI + sup(v("R"), 2) + ". Призманың формуласына қоямыз.", m: eq(VV, v("S") + DOT + v("h"), PI + sup(v("R"), 2) + v("h"))}
    ],
    ex: {q: v("R") + " = 3, " + v("h") + " = 5. Көлемі қанша?", a: eq(VV, PI + "·" + sup("3", 2) + "·5", "45π")},
    wrongs: ["2" + PI + v("R") + v("h"), THIRD + PI + sup(v("R"), 2) + v("h"), PI + v("R") + v("h")],
    gen(){
      const R = rnd(2, 6), h = 3 * rnd(1, 3);
      if(Math.random() < .3){
        const d = 2 * R;
        return {labels: {R: "", h}, step: 1, data: `диаметрі ${v("d")} = ${d}, ${v("h")} = ${h}`, ans: ans(R*R*h, "π"), wrong: [ans(d*d*h, "π"), ans(2*R*h, "π"), ans(R*R*h/3, "π")], work: eq(v("R"), fr(d, "2"), R) + "; " + eq(VV, PI + "·" + sup(R, 2) + "·" + h, R*R*h + PI)};
      }
      return {labels: {R, h}, step: 1, data: `${v("R")} = ${R}, ${v("h")} = ${h}`, ans: ans(R*R*h, "π"), wrong: [ans(2*R*h, "π"), ans(R*R*h/3, "π"), ans(R*h, "π")], work: eq(VV, PI + "·" + sup(R, 2) + "·" + h, R*R*h + PI)};
    }
  },
  {
    id: "cone", lvl: 3, parent: "pyr", name: "Конус", kind: "cone", cardStep: 1,
    f: eq(VV, THIRD + PI + sup(v("R"), 2) + v("h")),
    why: "Конус — табаны дөңгелек пирамида: " + THIRD + DOT + v("S") + DOT + v("h") + ", мұнда " + eq(v("S"), PI + sup(v("R"), 2)) + ".",
    steps: [
      {t: "Конустың табаны — радиусы " + v("R") + " дөңгелек, биіктігі — " + v("h") + ".", m: ""},
      {t: "Конус — табаны дөңгелек пирамида. Табанының ауданы:", m: eq(v("S"), PI + sup(v("R"), 2))},
      {t: "Пирамиданың формуласына қоямыз.", m: eq(VV, THIRD + DOT + v("S") + DOT + v("h"), THIRD + PI + sup(v("R"), 2) + v("h"))},
      {t: "Яғни конус — табаны мен биіктігі дәл сондай цилиндрдің үштен бірі.", m: eq(sb("V", "конус"), THIRD + DOT + sb("V", "цилиндр"))}
    ],
    ex: {q: v("R") + " = 3, " + v("h") + " = 4. Көлемі қанша?", a: eq(VV, THIRD + "·" + PI + "·9·4", "12π")},
    wrongs: [PI + sup(v("R"), 2) + v("h"), HALF + PI + sup(v("R"), 2) + v("h"), THIRD + PI + v("R") + v("h")],
    gen(){
      const R = rnd(2, 6), h = 3 * rnd(1, 4), k = R*R*h/3;
      return {labels: {R, h}, step: 1, data: `${v("R")} = ${R}, ${v("h")} = ${h}`, ans: ans(k, "π"), wrong: [ans(R*R*h, "π"), ans(R*h/3, "π"), ans(2*k, "π")], work: eq(VV, THIRD + "·" + PI + "·" + sup(R, 2) + "·" + h, k + PI)};
    }
  },
  {
    id: "sphere", lvl: 4, parent: "cone", name: "Шар", kind: "sphere", cardStep: 1,
    f: eq(VV, fr("4", "3") + PI + sup(v("R"), 3)),
    why: "Жарты шар = цилиндр − конус: " + PI + sup(v("R"), 3) + " − " + THIRD + PI + sup(v("R"), 3) + " = " + fr("2", "3") + PI + sup(v("R"), 3) + ". Шар — екі жарты шар.",
    steps: [
      {t: "Шардың радиусы — " + v("R") + ".", m: ""},
      {t: "Шарды екі жарты шарға бөлеміз. Жарты шарды радиусы да, биіктігі де " + v("R") + " цилиндрмен салыстырамыз.", m: ""},
      {t: "Цилиндрдің ішінен төбесі төмен қараған конусты ойып аламыз.", m: ""},
      {t: "Кез келген " + v("z") + " биіктікте екі қиманың ауданы тең (Архимед).", m: eq(PI + "(" + sup(v("R"), 2) + " − " + sup(v("z"), 2) + ")", PI + sup(v("R"), 2) + " − " + PI + sup(v("z"), 2))},
      {t: "Қималары тең болса, көлемдері де тең: жарты шар = цилиндр − конус.", m: eq(PI + sup(v("R"), 3) + " − " + THIRD + PI + sup(v("R"), 3), fr("2", "3") + PI + sup(v("R"), 3))},
      {t: "Шар — екі жарты шар.", m: eq(VV, "2" + DOT + fr("2", "3") + PI + sup(v("R"), 3), fr("4", "3") + PI + sup(v("R"), 3))}
    ],
    ex: {q: "Шардың диаметрі 6. Көлемі қанша?", a: eq(v("R"), "3") + "; " + eq(VV, fr("4", "3") + "·" + PI + "·27", "36π")},
    wrongs: ["4" + PI + sup(v("R"), 2), fr("4", "3") + PI + sup(v("R"), 2), fr("2", "3") + PI + sup(v("R"), 3)],
    gen(){
      const R = pick([3, 6, 9]), k = 4 * R**3 / 3;
      if(Math.random() < .4){
        const d = 2 * R;
        return {labels: {R: ""}, step: 1, data: `диаметрі ${v("d")} = ${d}`, ans: ans(k, "π"), wrong: [ans(4 * d**3 / 3, "π"), ans(4*R*R, "π"), ans(2 * R**3 / 3, "π")], work: eq(v("R"), fr(d, "2"), R) + "; " + eq(VV, fr("4", "3") + "·" + PI + "·" + sup(R, 3), k + PI)};
      }
      return {labels: {R}, step: 1, data: `${v("R")} = ${R}`, ans: ans(k, "π"), wrong: [ans(4*R*R, "π"), ans(R**3, "π"), ans(2 * R**3 / 3, "π")], work: eq(VV, fr("4", "3") + "·" + PI + "·" + sup(R, 3), k + PI)};
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="currentColor" fill-opacity=".2"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`;
TOPICS.push({id: "vol", name: "Көлем", icon: ICON, eyebrow: "Стереометрия · Көлем", sym: VV, F: VOL_F,
   lead: n => `${n} формула бір түбірден — параллелепипедтен шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Көлемінің формуласы қандай?", qPick: "Суреттегі берілгендермен көлемді қай формула табады?", qFind: "Көлемін табыңыз.",
   root: "box", rootBtn: "Параллелепипедтен бастау",
   ABL: {box: "Параллелепипедтен", cube: "Кубтан", prism: "Призмадан", pyr: "Пирамидадан", cone: "Конустан"},
   LVL: ["Түбір", "Параллелепипедтен шығады", "Куб пен призмадан", "Пирамидадан шығады", "Конус пен цилиндрден"]});
}
