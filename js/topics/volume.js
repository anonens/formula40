"use strict";
/* =====================================================================
   ТАҚЫРЫП: КӨЛЕМ (стереометрия) — 12 формула, түбірі тікбұрышты параллелепипед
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
    g += lab(135, 191, L(Lb, "a", "a"), {v: "1-2"}) + lab(69, 125, L(Lb, "a", "a"), {a: "end", v: "1-2"}) + lab(232, 163, L(Lb, "a", "a"), {a: "start", v: "1-2"});
    g += lab(110, 191, "a", {v: "3", sm: true}) + lab(160, 191, "a", {v: "3", sm: true}) + lab(69, 125, "2a", {a: "end", v: "3"});
    return g;
  },
  prism(Lb){
    const A = [60, 168], B = [200, 168], C = [128, 132], up = (q, t = 100) => [q[0], q[1] - t];
    let g = poly([A, B, up(B), up(A)], "sh") + poly([up(A), up(B), up(C)], "hl");
    g += seg(A, C, "dash") + seg(C, B, "dash") + seg(C, up(C), "dash");
    for(const t of [25, 50, 75]) g += poly([up(A, t), up(B, t), up(C, t)], "sh2", {"data-v": "2"});
    g += lab(108, 63, L(Lb, "S", "S")) + lab(46, 124, L(Lb, "h", "h"), {a: "end"});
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
    /* R — радиустың астында: үстіңгі эллипстің артқы доғасы мен радиустың арасы тар */
    g += lab(f2(cx + rx * .3), t + 15, L(Lb, "R", "R"), {sm: !Object.keys(Lb).length}) + lab(cx + rx + 12, 110, L(Lb, "h", "h"), {a: "start"});
    return g;
  },
  pyr(Lb){
    /* 1 және 5-қадам: табаны шаршы пирамида */
    const b0 = [62, 170], b1 = [182, 170], b2 = [238, 132], b3 = [118, 132], O = [150, 151], Tp = [150, 38];
    let py = poly([b0, b1, Tp], "sh") + poly([b1, b2, Tp], "hl");
    py += seg(b0, b3, "dash") + seg(b3, b2, "dash") + seg(b3, Tp, "dash") + seg(Tp, O, "dash") + ra(O, [1, 0], [0, -1], null, 8);
    py += `<circle cx="${O[0]}" cy="${O[1]}" r="2.4" class="dot"/>`;
    py += lab(145, 120, L(Lb, "h", "h"), {a: "end"}) + lab(110, 163, L(Lb, "S", "S")) + lab(122, 190, L(Lb, "ab", ""));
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
    g += lab(158, 112, L(Lb, "h", "h"), {a: "start"}) + lab(f2(cx + rx * .44), by - 2, L(Lb, "R", "R"), {sm: !Object.keys(Lb).length});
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
    hc += seg([hx, yb], [hx + r, yb], "ln") + `<circle cx="${hx}" cy="${yb}" r="2.4" class="dot"/>` + lab(hx + r + 5, yb + 4, "R", {a: "start", sm: true});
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
  },
  /* дұрыс тетраэдр: табаны — тең қабырғалы үшбұрыш, төбесі табанның центріне түседі (Пифагор → h) */
  tetv(Lb){
    const solo = Object.keys(Lb).length > 0;
    if(solo){
      const C = [150, 158], Tp = [150, f2(158 - 84 * Math.SQRT2)], pr = pyrN([100, 220, 340], C, 84, 22, Tp);
      let g = pr.g + edgeLab(pr.B[0], pr.B[2], C, L(Lb, "a", "a"), null, 14);
      if(Lb.h != null) g += seg(Tp, C, "dash") + dotAt(C) + lab(157, 105, Lb.h, {a: "start"});
      return g;
    }
    /* шығарылуы: тетраэдр сол жаққа ығысады, тікбұрышты үшбұрыш оң жаққа «жайылып» шығады — белгілер сонда */
    const rx = 80, C = [96, 158], H = f2(rx * Math.SQRT2), Tp = [96, f2(158 - H)], pr = pyrN([100, 220, 340], C, rx, 21, Tp), [B0, B1, B2] = pr.B, o3 = {"data-v": "3"};
    let g = pr.g + poly([B0, B1, B2], "sh2", {"data-v": "2-2"}) + lab(106, 162, "S", {v: "2-2"});
    g += poly([Tp, C, B2], "sh3", {"data-v": "3", style: "stroke:none"}) + seg(Tp, C, "dash", o3) + seg(C, B2, "ln o", o3) + ra(C, [0, -1], unit2(C, B2), o3, 7) + dotAt(C, o3);
    g += edgeLab(B0, B2, C, "a", null, 14) + edgeLab(Tp, B2, C, "a", null, 12);
    /* тікбұрышты үшбұрыштың нақты пішіні: катеттері R = a/√3 және h, гипотенузасы a */
    const P = [196, 158], Q = [196, Tp[1]], A = [196 + rx, 158];
    let t = poly([Q, P, A], "sh3", {style: "stroke:none"}) + seg(Q, P, "dash") + seg(P, A, "ln o") + seg(Q, A, "ln") + ra(P, [0, -1], [1, 0], null, 9);
    t += lab(189, f2((Q[1] + P[1]) / 2 + 5), "h", {a: "end"}) + lab(P[0] + rx / 2, 177, "R") + edgeLab(Q, A, P, "a", null, 12);
    return `<g data-tf="1:translate(54px,0px)|3:translate(0px,0px)">${g}</g><g data-v="3" data-tf="1:translate(-50px,0px)|3:translate(0px,0px)">${t}</g>`;
  },
  /* қиық пирамида = толық пирамида − үстіндегі кіші пирамида (ұқсас) */
  frpyr(Lb){
    const solo = Object.keys(Lb).length > 0, angs = ANGS[4], C = [140, 156], k = .5, H = 62, Ap = [140, 156 - H / (1 - k)];
    const fq = frustN(angs, C, 96, 26, k, H, solo ? "sh" : () => ["sh", {"data-cl": "1:sh|5:sh2"}]), {B, T, Ct} = fq, n = angs.length;
    /* өлшем сызығы оң жақта: x — кіші пирамиданың биіктігі, h — табандардың арасы */
    const X = 238, dim = (y1, y2, s, v) => path(`M${X - 4} ${f2(y1)} H${X + 4} M${X} ${f2(y1)} V${f2(y2)} M${X - 4} ${f2(y2)} H${X + 4}`, "mk", v ? {"data-v": v} : null) + lab(X + 7, f2((y1 + y2) / 2 + 5), s, {a: "start", v});
    let g = fq.g + seg(Ct, C, "dash") + dotAt(C) + dim(Ct[1], C[1], L(Lb, "h", "h"));
    if(solo && Lb.a != null){
      const i = frontI(angs), Mb = mid2(B[i], B[(i + 1) % n]);
      g += lab(f2(Mb[0]), f2(Mb[1] + 18), Lb.a) + lab(146, 99, Lb.b, {a: "start"});
    }
    g += lab(110, 166, L(Lb, "S", "S")) + lab(93, 99, L(Lb, "s", "s"), {a: "end"});
    if(solo) return g;
    /* 2: кіші пирамида толықтырады; 3: ол үлкенге ұқсас; 4: оны алып тастаймыз */
    const sp = pyrN(angs, Ct, 96 * k, 26 * k, Ap, () => ["shl", {"data-cl": "2:shl|3:sh3"}]).g + seg(Ap, Ct, "dash") + dotAt(Ct);
    g += `<g data-v="2-4" data-tf="1:translate(0px,0px)|4:translate(0px,-24px)">${sp}</g>` + dim(Ap[1], Ct[1], "x", "2-3");
    return g;
  },
  /* қиық конус — табандары дөңгелек қиық пирамида */
  frust(Lb){
    const solo = Object.keys(Lb).length > 0, cx = 150, yb = 160, R = 96, ry = 22, yt = 62, r = 48, ryt = 11;
    let g = frBody(cx, yb, R, ry, yt, r, ryt, "sh", solo ? null : {"data-cl": "1:sh|4:sh2"}) + halfE([cx, yb], R, ry, false, "dash") + ell([cx, yt], r, ryt, "hl", solo ? null : {"data-cl": "1:hl|3:sh2"});
    if(!solo){
      /* 2: іштей сызылған алтыбұрышты қиық пирамида; алдыңғы қыры биіктіктің үстіне түспесін — екі төбесі алдыңғы жақта */
      const A6 = [0, 60, 120, 180, 240, 300], hb = A6.map(t => E([cx, yb], R, ry, t)), ht = A6.map(t => E([cx, yt], r, ryt, t));
      /* жақтары ішке көлбеген — жоғарыдан бүйірдегі жақтар да көрінеді */
      const vF = i => Math.sin(midT(A6, i) * D2R) > -.11;
      let hx = "";
      for(let i = 0; i < 6; i++){ const j = (i + 1) % 6; hx += seg(hb[i], hb[j], vF(i) ? "ln k" : "dash") + seg(ht[i], ht[j], "ln k") + seg(hb[i], ht[i], vF(i) || vF((i + 5) % 6) ? "ln k" : "dash"); }
      g += `<g data-v="2-2">${hx}</g>` + ell([cx, yb], R, ry, "sh2", {"data-v": "3-3"});
    }
    g += seg([cx, yb], [cx + R, yb], "ln") + seg([cx, yt], [cx + r, yt], "ln") + dotAt([cx, yb]) + dotAt([cx, yt]) + seg([cx, yt], [cx, yb], "dash");
    g += lab(cx - 7, 116, L(Lb, "h", "h"), {a: "end"}) + lab(f2(cx + R * .3), yb - 3, L(Lb, "R", "R"), {sm: !solo}) + lab(cx + r / 2, yt - ryt - 5, L(Lb, "r", "r"), {sm: !solo});
    return g;
  },
  /* шар сегменті: шардың шығарылуындағыдай (Архимед), 5: сектор = сегмент + конус */
  segv(Lb){
    const solo = Object.keys(Lb).length > 0;
    /* 1 және 5: шар, жоғарғы сегменті; h — оң жақтағы өлшем сызығы (сегменттің ішінде қима шеңберінің артқы доғасы өтеді) */
    const S0 = [150, 102], R = 80, hp = 34, yp = S0[1] - R + hp, w = f2(Math.sqrt(R * R - (R - hp) ** 2)), ew = f2(w * .24), O1 = [S0[0], yp];
    const ball = `<circle cx="${S0[0]}" cy="${S0[1]}" r="${R}" class="sh"/>`;
    const cap = path(`M${f2(S0[0] - w)} ${yp} A${R} ${R} 0 0 1 ${f2(S0[0] + w)} ${yp} A${w} ${ew} 0 0 1 ${f2(S0[0] - w)} ${yp} Z`, "sh2") + halfE(O1, w, ew, false, "dash");
    const X = 242, hDim = path(`M${X - 4} ${S0[1] - R} H${X + 4} M${X} ${S0[1] - R} V${yp} M${X - 4} ${yp} H${X + 4}`, "mk") + lab(X + 7, f2((S0[1] - R + yp) / 2 + 5), L(Lb, "h", "h"), {a: "start"});
    const axis = seg([S0[0], S0[1] - R], O1, "dash") + dotAt(O1) + dotAt(S0);
    const seg1 = ball + cap + axis + hDim + seg(S0, [S0[0] + R, S0[1]], "ln") + lab(S0[0] + R / 2, S0[1] + 18, L(Lb, "R", "R"));
    /* сектор: конустың төбесі — шардың центрі, жасаушысы — R */
    const A = [S0[0] + w, yp], sec = ball + path(`M${f2(S0[0] - w)} ${yp} L${S0[0]} ${S0[1]} L${A[0]} ${yp} A${w} ${ew} 0 0 1 ${f2(S0[0] - w)} ${yp} Z`, "sh3") + cap + axis + hDim + edgeLab(S0, A, O1, L(Lb, "R", "R"), null, 12);
    if(solo) return Lb.sec ? sec : seg1;
    /* 2–4: жарты шар және R × R цилиндр, ішінде төңкерілген конус */
    const r = 56, er = 14, hx = 76, kx = 220, yb = 152, yt = yb - r, y2 = yt + 22, z2 = yb - y2, w2 = f2(Math.sqrt(r * r - z2 * z2)), e2 = f2(er * w2 / r);
    let a = path(`M${hx - r} ${yb} A${r} ${r} 0 0 1 ${hx + r} ${yb} A${r} ${er} 0 0 1 ${hx - r} ${yb} Z`, "sh") + path(`M${hx - r} ${yb} A${r} ${er} 0 0 1 ${hx + r} ${yb}`, "dash");
    a += seg([hx, yb], [hx + r, yb], "ln") + dotAt([hx, yb], null, 2.4);
    a += cylBody(kx, yt, yb, r, er, "sh") + halfE([kx, yb], r, er, false, "dash") + ell([kx, yt], r, er, "hl");
    /* 2: кез келген биіктіктегі қималар тең (шардың шығарылуындағыдай) */
    const z = 28, ys = yb - z, rs = f2(Math.sqrt(r * r - z * z)), o2 = {"data-v": "2-2"};
    a += path(`M${kx - r} ${yt} L${kx} ${yb} L${kx + r} ${yt} A${r} ${er} 0 0 0 ${kx - r} ${yt} Z`, "sh3", o2);
    a += ell([hx, ys], rs, f2(er * rs / r), "hl", o2) + ell([kx, ys], r, er, "hl", o2) + ell([kx, ys], z, f2(er * z / r), "sh3", o2);
    /* жарты шардың R белгісі — радиустың ұшында (күмбездің ішінде қималар өтеді) */
    a += lab(hx + r + 5, yb + 4, "R", {a: "start", sm: true}) + lab(kx + r + 8, (yt + yb) / 2 + 5, "R", {a: "start", sm: true, v: "2-2"}) + lab(148, ys + 6, "=", {v: "2-2"});
    /* 3–4: сегмент ↔ цилиндрдің h қабаты минус қиық конус */
    const o3 = {"data-v": "3-4"};
    a += path(`M${f2(hx - w2)} ${y2} A${r} ${r} 0 0 1 ${f2(hx + w2)} ${y2} A${w2} ${e2} 0 0 1 ${f2(hx - w2)} ${y2} Z`, "sh2", o3) + halfE([hx, y2], w2, e2, false, "dash", o3);
    a += cylBody(kx, yt, y2, r, er, "sh2", o3);
    a += path(`M${kx - r} ${yt} L${kx - z2} ${y2} A${z2} ${f2(er * z2 / r)} 0 0 0 ${kx + z2} ${y2} L${kx + r} ${yt} A${r} ${er} 0 0 0 ${kx - r} ${yt} Z`, "sh3", o3);
    a += seg([kx, yt], [kx + r, yt], "ln", o3) + dotAt([kx, yt], o3, 2.4) + lab(kx + r / 2, yt - er - 3, "R", {sm: true, v: "3-4"});
    /* бір h — екі денеге ортақ: қималары бір биіктікте */
    a += path(`M146 ${yt} H154 M150 ${yt} V${y2} M146 ${y2} H154`, "mk", o3) + lab(143, (yt + y2) / 2 + 5, "h", {a: "end", v: "3-4"});
    return `<g data-v="1-1">${seg1}</g><g data-v="2-4">${a}</g><g data-v="5">${sec}</g>`;
  },
  /* шардың қимасы: центрден түсірілген перпендикуляр қиманың центріне түседі; Пифагор */
  ssec(Lb){
    const solo = Object.keys(Lb).length > 0, o = s => solo ? {} : {"data-v": s}, ov = s => solo ? null : s;
    const S0 = [150, 104], R = 82, dp = 46, ys = S0[1] - dp, w = f2(Math.sqrt(R * R - dp * dp)), O1 = [S0[0], ys], A = [S0[0] + w, ys];
    let g = `<circle cx="${S0[0]}" cy="${S0[1]}" r="${R}" class="sh"/>` + ell(O1, w, f2(w * .3), "sh2");
    g += poly([S0, O1, A], "sh3", Object.assign({style: "stroke:none"}, o("3"))) + seg(S0, O1, "dash", o("2")) + seg(S0, A, "ln i", o("3")) + seg(O1, A, "ln o");
    g += ra(O1, [0, 1], [1, 0], o("2"), 8) + dotAt(O1) + dotAt(S0, o("2"));
    g += lab(178, 55, L(Lb, "r", "r"), {sm: !solo}) + lab(143, 98, L(Lb, "d", "d"), {a: "end", v: ov("2")}) + edgeLab(S0, A, O1, L(Lb, "R", "R"), {v: ov("3")}, 15);
    if(!solo) g += lab(118, 62, "S", {v: "5"});
    return g;
  }
});

/* ---------- 2-тақырып: КӨЛЕМ ----------
   Түбір — тікбұрышты параллелепипед (бірлік кубтар).
   Параллелепипед → куб, призма (Кавальери) → цилиндр;
   куб → пирамида (куб = 3 пирамида) → конус → шар (Архимед: жарты шар = цилиндр − конус);
   пирамида → дұрыс тетраэдр (Пифагор), қиық пирамида (ұқсастық) → қиық конус;
   шар → сегмент пен сектор (Архимед), шардың қимасы (Пифагор). */
const VV = v("V"), THIRD = fr("1", "3");
const a_ = v("a"), h_ = v("h"), R_ = v("R"), r_ = v("r"), d_ = v("d"), x_ = v("x"), s_ = v("s"), z_ = v("z"), SQ = x => sup(x, 2);
/* қате жауап бүтін болсын */
const iw = (x, u = "") => ans(Math.round(x), u);
/* «1√6» емес, «√6» */
const kr = (k, n) => (k === 1 ? "" : k) + sq(n);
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
    id: "tetv", lvl: 3, parent: "pyr", name: "Дұрыс тетраэдр", sub: "барлық қыры a", kind: "tetv", cardStep: 1,
    f: eq(VV, fr(sup(a_, 3) + sq("2"), "12")), f2: "биіктігі: " + eq(h_, fr(a_ + sq("6"), "3")),
    why: "Тетраэдр — үшбұрышты пирамида. Табаны " + eq(S, fr(SQ(a_) + sq("3"), "4")) + ", биіктігі Пифагордан " + eq(h_, fr(a_ + sq("6"), "3")) + ", сосын " + THIRD + DOT + S + DOT + h_ + ".",
    steps: [
      {t: "Дұрыс тетраэдрдің 6 қыры да тең — " + a_ + ". Ол — табаны үшбұрыш пирамида.", m: ""},
      {t: "Табаны — қабырғасы " + a_ + " тең қабырғалы үшбұрыш.", m: eq(S, fr(SQ(a_) + sq("3"), "4")), th: "equi"},
      {t: "Төбесі табанның центріне түседі. Центрден табанның төбесіне дейінгі қашықтық — сырттай сызылған шеңбердің радиусы.", m: eq(R_, fr(a_, sq("3"))), th: "req"},
      {t: "Бүйір қыры " + a_ + " — тікбұрышты үшбұрыштың гипотенузасы. Биіктікті табамыз:", m: eq(SQ(h_), SQ(a_) + " − " + fr(SQ(a_), "3"), fr("2" + SQ(a_), "3")) + " ⇒ " + eq(h_, fr(a_ + sq("6"), "3")), th: "pyth"},
      {t: "Пирамиданың көлеміне қоямыз: " + eq(sq("3") + DOT + sq("6"), sq("18"), "3" + sq("2")) + ".", m: eq(VV, THIRD + DOT + fr(SQ(a_) + sq("3"), "4") + DOT + fr(a_ + sq("6"), "3"), fr(sup(a_, 3) + sq("2"), "12")), th: "sub"}
    ],
    ex: {q: "Дұрыс тетраэдрдің қыры 6. Көлемі қанша?", a: eq(VV, fr("216" + sq("2"), "12"), "18" + sq("2"))},
    wrongs: [fr(sup(a_, 3) + sq("3"), "12"), fr(sup(a_, 3) + sq("2"), "4"), SQ(a_) + sq("3"), THIRD + sup(a_, 3)],
    gen(){
      const u = Math.random();
      if(u < .3){
        /* a = k√2: a³ = 2k³√2, сонда V = 4k³/12 */
        const k = pick([3, 6]), V = k ** 3 / 3;
        return {labels: {a: k + "√2"}, step: 1, data: `${a_} = ${kr(k, "2")}`, ans: ans(V), wrong: [ans(k ** 3), ans(2 * V), ans(V, "√2")],
          work: eq(sup(a_, 3), sup("(" + kr(k, "2") + ")", 3), 2 * k ** 3 + sq("2")) + "; " + eq(VV, fr(2 * k ** 3 + sq("2") + DOT + sq("2"), "12"), fr(4 * k ** 3, "12"), V)};
      }
      if(u < .55){
        const a = pick([6, 12]), k = a ** 3 / 12;
        return {labels: {a}, step: 1, data: `${a_} = ${a}`, ans: ans(k, "√2"), wrong: [ans(k, "√3"), ans(3 * k, "√2"), ans(2 * k, "√2")], work: eq(VV, fr(sup(a, 3) + sq("2"), "12"), fr(a ** 3 + sq("2"), "12"), k + sq("2"))};
      }
      if(u < .8){
        /* h = 2k ⇒ a = 3h / √6 = k√6, V = k³√3 */
        const k = rnd(1, 3), h = 2 * k;
        return {labels: {a: "", h}, step: 1, data: `биіктігі ${h_} = ${h}`, ans: ans(k ** 3, "√3"), wrong: [ans(3 * k ** 3, "√3"), ans(k ** 3), ans(2 * k ** 3, "√3")],
          work: eq(a_, fr("3" + h_, sq("6")), kr(k, "6")) + "; " + eq(VV, fr(sup("(" + kr(k, "6") + ")", 3) + sq("2"), "12"), kr(k ** 3, "3"))};
      }
      const k = rnd(1, 4);
      return {labels: {a: (k === 1 ? "" : k) + "√6", h: "?"}, step: 1, q: "Тетраэдрдің биіктігін табыңыз.", data: `${a_} = ${kr(k, "6")}`, ans: ans(2 * k), wrong: [ans(3 * k), ans(k), ans(6 * k)],
        work: eq(h_, fr(a_ + sq("6"), "3"), fr(kr(k, "6") + DOT + sq("6"), "3"), fr(6 * k, "3"), 2 * k)};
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
    id: "frpyr", lvl: 3, parent: "pyr", name: "Қиық пирамида", sub: "табандары S, s", kind: "frpyr", cardStep: 1,
    f: eq(VV, THIRD + h_ + "(" + S + " + " + sq(S + s_) + " + " + s_ + ")"),
    why: "Қиық пирамида = толық пирамида − үстіндегі кіші пирамида. Кіші пирамида үлкенге ұқсас, сондықтан оның биіктігі " + x_ + " табылады.",
    steps: [
      {t: "Қиық пирамиданың төменгі табанының ауданы — " + S + ", жоғарғысы — " + s_ + ", биіктігі — " + h_ + ".", m: ""},
      {t: "Оны толық пирамидаға дейін толықтырамыз: үстіне биіктігі " + x_ + " кіші пирамида қосылады. Үлкенінен кішісін аламыз.", m: eq(VV, THIRD + S + "(" + h_ + " + " + x_ + ") − " + THIRD + s_ + x_), th: "vadd"},
      {t: "Кіші пирамида үлкенге ұқсас: биіктіктері k есе, табандарының аудандары k² есе кіші.", m: eq(fr(x_, h_ + " + " + x_), "k", fr(sq(s_), sq(S))), th: "sim2"},
      {t: "Пропорциядан " + eq(x_ + "(" + sq(S) + " − " + sq(s_) + ")", h_ + sq(s_)) + ". Екі жағын да (" + sq(S) + " + " + sq(s_) + ")-ке көбейтеміз:", m: eq(x_ + "(" + S + " − " + s_ + ")", h_ + "(" + sq(S + s_) + " + " + s_ + ")"), th: "alg"},
      {t: "Көлемге қоямыз: " + eq(VV, THIRD + "(" + S + h_ + " + " + x_ + "(" + S + " − " + s_ + "))") + ".", m: eq(VV, THIRD + h_ + "(" + S + " + " + sq(S + s_) + " + " + s_ + ")"), th: "sub"}
    ],
    ex: {q: "Қиық пирамиданың табандарының аудандары 16 және 4, биіктігі 3. Көлемі қанша?", a: eq(VV, THIRD + "·3·(16 + " + sq("64") + " + 4)", "16 + 8 + 4", "28")},
    wrongs: [THIRD + h_ + "(" + S + " + " + s_ + ")", HALF + h_ + "(" + S + " + " + s_ + ")", h_ + "(" + S + " + " + sq(S + s_) + " + " + s_ + ")", THIRD + h_ + "(" + S + " − " + s_ + ")"],
    gen(){
      /* A² + AB + B² үшке бөлінбесе, h — үштің еселігі */
      const A = rnd(3, 8), B = rnd(1, A - 1), T = A * A + A * B + B * B, h = T % 3 ? 3 * rnd(1, 3) : rnd(2, 6), V = h * T / 3, S2 = A * A, s2 = B * B;
      const wrong = [ans(h * T), iw(h * (S2 + s2) / 3), iw(h * (S2 + s2) / 2), iw(h * S2 / 3)];
      const work = eq(VV, THIRD + "·" + h + "·(" + S2 + " + " + sq(S2 * s2) + " + " + s2 + ")", THIRD + "·" + h + "·" + T, V);
      if(Math.random() < .5) return {labels: {S: S2, s: s2, h}, step: 1, data: `${S} = ${S2}, ${s_} = ${s2}, ${h_} = ${h}`, ans: ans(V), wrong, work};
      return {labels: {a: A, b: B, h, S: "", s: ""}, step: 1, data: `табандары — қабырғалары ${A} және ${B} шаршылар, ${h_} = ${h}`, ans: ans(V), wrong, work: eq(S, SQ(A), S2) + ", " + eq(s_, SQ(B), s2) + "; " + work};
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
  },
  {
    id: "frust", lvl: 4, parent: "frpyr", name: "Қиық конус", kind: "frust", cardStep: 1,
    f: eq(VV, THIRD + PI + h_ + "(" + SQ(R_) + " + " + R_ + r_ + " + " + SQ(r_) + ")"),
    why: "Қиық конус — табандары дөңгелек қиық пирамида: " + eq(S, PI + SQ(R_)) + ", " + eq(s_, PI + SQ(r_)) + ", " + eq(sq(S + s_), PI + R_ + r_) + ".",
    steps: [
      {t: "Қиық конустың табандарының радиустары — " + R_ + " және " + r_ + ", биіктігі — " + h_ + ".", m: ""},
      {t: "Оның ішіне қиық пирамида саламыз. Табанының қабырғалары көбейген сайын ол қиық конусқа жуықтайды, сондықтан формуласы да сол.", m: eq(VV, THIRD + h_ + "(" + S + " + " + sq(S + s_) + " + " + s_ + ")"), th: "lim"},
      {t: "Табандары — дөңгелектер.", m: eq(S, PI + SQ(R_)) + ", " + eq(s_, PI + SQ(r_)) + ", " + eq(sq(S + s_), PI + R_ + r_), th: "circa"},
      {t: "Қиық пирамиданың формуласына қойып, " + PI + "-ді жақшаның алдына шығарамыз.", m: eq(VV, THIRD + PI + h_ + "(" + SQ(R_) + " + " + R_ + r_ + " + " + SQ(r_) + ")"), th: "sub"}
    ],
    ex: {q: R_ + " = 4, " + r_ + " = 2, " + h_ + " = 3. Көлемі қанша?", a: eq(VV, THIRD + PI + "·3·(16 + 8 + 4)", "28π")},
    wrongs: [THIRD + PI + h_ + "(" + SQ(R_) + " + " + SQ(r_) + ")", PI + h_ + "(" + SQ(R_) + " + " + R_ + r_ + " + " + SQ(r_) + ")", THIRD + PI + h_ + sup("(" + R_ + " + " + r_ + ")", 2)],
    gen(){
      const R = rnd(3, 7), r = rnd(1, R - 1), T = R * R + R * r + r * r, h = T % 3 ? 3 * rnd(1, 3) : rnd(2, 7), k = h * T / 3;
      const wrong = [ans(h * T, "π"), iw(h * (R * R + r * r) / 3, "π"), iw(h * (R + r) ** 2 / 3, "π")];
      const work = eq(VV, THIRD + PI + "·" + h + "·(" + R * R + " + " + R * r + " + " + r * r + ")", k + PI);
      if(Math.random() < .3) return {labels: {R: "", r: "", h}, step: 1, data: `табандарының диаметрлері ${2 * R} және ${2 * r}, ${h_} = ${h}`, ans: ans(k, "π"), wrong, work: eq(R_, R) + ", " + eq(r_, r) + "; " + work};
      return {labels: {R, r, h}, step: 1, data: `${R_} = ${R}, ${r_} = ${r}, ${h_} = ${h}`, ans: ans(k, "π"), wrong, work};
    }
  },
  {
    id: "segv", lvl: 5, parent: "sphere", name: "Шар сегменті", sub: "және секторы", kind: "segv", cardStep: 1,
    f: eq(VV, PI + SQ(h_) + "(" + R_ + " − " + fr(h_, "3") + ")"), f2: "сектор: " + eq(VV, fr("2", "3") + PI + SQ(R_) + h_),
    why: "Шардың шығарылуындағыдай (Архимед): сегмент = цилиндрдің " + h_ + " қабаты − қиық конус. Сектор = сегмент + конус.",
    steps: [
      {t: "Жазықтық шардан биіктігі " + h_ + " бөлік кесіп алады — шар сегменті.", m: ""},
      {t: "Шардың көлемін шығарғандағыдай: жарты шардың әр қимасы цилиндр мен конустың қималарының айырмасына тең.", m: eq(PI + "(" + SQ(R_) + " − " + SQ(z_) + ")", PI + SQ(R_) + " − " + PI + SQ(z_)), th: "cav"},
      {t: "Сегментке цилиндрдің жоғарғы " + h_ + " қабаты сәйкес келеді, одан радиустары " + R_ + " және " + R_ + " − " + h_ + " қиық конус алынады.", m: eq(VV, PI + SQ(R_) + h_ + " − " + THIRD + PI + h_ + "(" + SQ(R_) + " + " + R_ + "(" + R_ + " − " + h_ + ") + " + sup("(" + R_ + " − " + h_ + ")", 2) + ")"), th: "sub"},
      {t: "Жақшаларды ашып, ықшамдаймыз.", m: eq(VV, PI + SQ(R_) + h_ + " − " + PI + h_ + "(" + SQ(R_) + " − " + R_ + h_ + " + " + fr(SQ(h_), "3") + ")", PI + SQ(h_) + "(" + R_ + " − " + fr(h_, "3") + ")"), th: "alg"},
      {t: "Шар секторы = сегмент + төбесі шардың центрінде жатқан конус. Қосып, ықшамдасақ:", m: eq(sb("V", "сек"), fr("2", "3") + PI + SQ(R_) + h_), th: "vadd"}
    ],
    ex: {q: "Радиусы 5 шардан биіктігі 3 сегмент кесілген. Көлемі қанша?", a: eq(VV, PI + "·9·(5 − 1)", "36π")},
    wrongs: [PI + SQ(h_) + "(" + R_ + " − " + h_ + ")", PI + h_ + "(" + R_ + " − " + fr(h_, "3") + ")", PI + SQ(h_) + "(" + R_ + " + " + fr(h_, "3") + ")", fr("4", "3") + PI + sup(h_, 3)],
    gen(){
      if(Math.random() < .3){
        /* сектор: 3 | R болса жауап бүтін */
        const R = pick([3, 6]), h = rnd(1, R - 1), k = 2 * R * R * h / 3;
        return {labels: {R, h, sec: 1}, step: 1, q: "Шар секторының көлемін табыңыз.", data: `${R_} = ${R}, ${h_} = ${h}`, ans: ans(k, "π"), wrong: [iw(h * h * (3 * R - h) / 3, "π"), ans(2 * R * R * h, "π"), ans(4 * R * R * h / 3, "π")],
          work: eq(VV, fr("2", "3") + PI + "·" + SQ(R) + "·" + h, k + PI)};
      }
      /* h — үштің еселігі, сонда h²(R − h/3) бүтін */
      const h = pick([3, 3, 6]), R = h === 3 ? rnd(3, 8) : rnd(5, 9), k = h * h * (3 * R - h) / 3;
      return {labels: {R, h}, step: 1, data: `${R_} = ${R}, ${h_} = ${h}`, ans: ans(k, "π"), wrong: [ans(h * h * R, "π"), ans(h * h * (3 * R + h) / 3, "π"), ans(2 * R * R * h / 3, "π")],
        work: eq(VV, PI + DOT + SQ(h) + DOT + "(" + R + " − " + fr(h, "3") + ")", PI + DOT + h * h + DOT + (R - h / 3), k + PI)};
    }
  },
  {
    id: "ssec", lvl: 5, parent: "sphere", name: "Шардың қимасы", kind: "ssec", cardStep: 3,
    f: eq(SQ(r_), SQ(R_) + " − " + SQ(d_)), f2: eq(sb("S", "қима"), PI + "(" + SQ(R_) + " − " + SQ(d_) + ")"),
    why: "Шардың центрінен қимаға түсірілген перпендикуляр қиманың центріне түседі. Сонда " + R_ + ", " + d_ + ", " + r_ + " — тікбұрышты үшбұрыштың қабырғалары.",
    steps: [
      {t: "Шарды жазықтықпен қиғанда қима — дөңгелек. Оның радиусы — " + r_ + ".", m: ""},
      {t: "Шардың центрінен жазықтыққа перпендикуляр түсіреміз: ол қиманың центріне түседі. Оның ұзындығы — " + d_ + ".", m: ""},
      {t: "Центрді қиманың шеңберіндегі нүктемен қосамыз: бұл — шардың радиусы " + R_ + ". Тікбұрышты үшбұрыш шықты, " + R_ + " — гипотенузасы.", m: ""},
      {t: "Пифагор теоремасы:", m: eq(SQ(r_), SQ(R_) + " − " + SQ(d_)), th: "pyth"},
      {t: "Қиманың ауданы — дөңгелектің ауданы.", m: eq(sb("S", "қима"), PI + SQ(r_), PI + "(" + SQ(R_) + " − " + SQ(d_) + ")"), th: "circa"}
    ],
    ex: {q: "Шардың радиусы 5. Центрден 3 қашықтықта жүргізілген қиманың ауданы қанша?", a: eq(SQ(r_), "25 − 9", "16") + "; " + eq(sb("S", "қима"), "16π")},
    wrongs: [eq(SQ(r_), SQ(R_) + " + " + SQ(d_)), eq(r_, R_ + " − " + d_), eq(SQ(r_), SQ(d_) + " − " + SQ(R_)), eq(r_, fr(R_ + " + " + d_, "2"))],
    gen(){
      const [R, d, r] = pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5], [15, 9, 12], [17, 8, 15], [17, 15, 8], [25, 7, 24]]), u = Math.random();
      if(u < .3) return {labels: {R, d, r: "?"}, step: 1, q: "Қиманың радиусын табыңыз.", data: `${R_} = ${R}, ${d_} = ${d}`, ans: ans(r), wrong: [ans(R - d), ans(R + d), iw((R + d) / 2)],
        work: eq(r_, sq(SQ(R) + " − " + SQ(d)), sq(R * R - d * d), r)};
      if(u < .55){
        const R2 = rnd(3, 9), d2 = rnd(1, R2 - 1), k = R2 * R2 - d2 * d2;
        return {labels: {R: R2, d: d2, r: ""}, step: 1, q: "Қиманың ауданын табыңыз.", data: `${R_} = ${R2}, ${d_} = ${d2}`, ans: ans(k, "π"), wrong: [ans(R2 * R2 + d2 * d2, "π"), ans((R2 - d2) ** 2, "π"), ans(k)],
          work: eq(sb("S", "қима"), PI + "(" + SQ(R2) + " − " + SQ(d2) + ")", k + PI)};
      }
      if(u < .8) return {labels: {R: "?", d, r}, step: 1, q: "Шардың радиусын табыңыз.", data: `қиманың радиусы ${r_} = ${r}, ${d_} = ${d}`, ans: ans(R), wrong: [ans(r + d), ans(r), ans(2 * r)],
        work: eq(R_, sq(SQ(r) + " + " + SQ(d)), sq(R * R), R)};
      return {labels: {R, d: "?", r}, step: 1, q: "Шардың центрінен қиманың жазықтығына дейінгі қашықтықты табыңыз.", data: `${R_} = ${R}, қиманың радиусы ${r_} = ${r}`, ans: ans(d), wrong: [ans(R - r), ans(R + r), ans(r)],
        work: eq(d_, sq(SQ(R) + " − " + SQ(r)), sq(R * R - r * r), d)};
    }
  }
];

/* ---------- «Өзің байқап көр»: интерактивтер (формулаға id бойынша қосылады) ---------- */
const b_ = v("b"), c_ = v("c"), pn = s => `<span class="pn">${s}</span>`;
/* қораптың белгілері: a — алдыңғы табанның астында, c — сол жағында, b — оң жақтағы терең қырдың жанында */
const boxLab = (at, a, b, c, la = a, lb = b, lc = c) => labAt(add(mid2(at(0, 0, 0), at(a, 0, 0)), [0, 14]), la) + labAt(add(mid2(at(0, 0, 0), at(0, 0, c)), [-12, 0]), lc) + labAt(add(mid2(at(a, 0, 0), at(a, b, 0)), [12, 6]), lb, {a: "start"});
/* өлшем сызығы: x бойында, y1 → y2, белгісі оң жақта */
const dimV = (x, y1, y2, s) => path(`M${f2(x - 4)} ${f2(y1)} H${f2(x + 4)} M${f2(x)} ${f2(y1)} V${f2(y2)} M${f2(x - 4)} ${f2(y2)} H${f2(x + 4)}`, "mk") + labAt([x + 8, (y1 + y2) / 2], s, {a: "start", sm: true});
/* артқы төбесі жоқ бұрыштар: әйтпесе көрінбейтін тік қыр үстіңгі табанның ортасынан өтеді */
const angN = n => n === 3 ? [90, 210, 330] : n === 5 ? [18, 90, 162, 234, 306] : ANGS[n];
/* дұрыс n-бұрыш: ауданы S болатын сырттай сызылған шеңбердің радиусы */
const rOfS = (n, S0) => Math.sqrt(2 * S0 / (n * Math.sin(2 * Math.PI / n)));
const PLAY = {
  box: {
    hint: "Қырларын өзгертіп көр: " + a_ + DOT + b_ + " кубтан тұратын бір қабат " + c_ + " рет қайталанады.",
    p: {a: 4, b: 3, c: 2}, sl: [{k: "a", min: 1, max: 6, lab: "a"}, {k: "b", min: 1, max: 4, lab: "b"}, {k: "c", min: 1, max: 5, lab: "c"}],
    draw: p => { const {g, at} = cubesG(p.a, p.b, p.c, 20); return g + boxLab(at, p.a, p.b, p.c); },
    out: p => eq(VV, `${p.a}·${p.b}·${p.c}`, p.a * p.b * p.c) + pn(`${p.c} қабат, әр қабатта ${p.a}·${p.b} = ${p.a * p.b} куб`)
  },
  cube: {
    hint: "Қырын өзгертіп көр: қыры 2 есе артса — көлемі 2³ = 8 есе артады.",
    p: {a: 3}, sl: [{k: "a", min: 1, max: 6, lab: "a"}],
    draw: p => { const {g, at} = cubesG(p.a, p.a, p.a, 18, 92); return g + boxLab(at, p.a, p.a, p.a); },
    out: p => eq(VV, sup(p.a, 3), p.a ** 3) + pn(`${p.a ** 3} бірлік куб`)
  },
  prism: {
    hint: "Табанның пішінін (" + v("n") + "-бұрыш) және биіктігін өзгертіп көр: табанының ауданы " + S + " = 6 болса, әр қабат — 6 куб, көлемі " + S + DOT + h_ + ".",
    p: {n: 4, h: 3}, sl: [{k: "n", min: 3, max: 6, lab: "n"}, {k: "h", min: 1, max: 5, lab: "h"}],
    draw: p => { const u = 26, rx = rOfS(p.n, 6) * u, ry = rx * .3, C = [150, 168], H = p.h * u, pr = prismN(angN(p.n), C, rx, ry, H);
      let g = pr.g;
      for(let k = 1; k < p.h; k++) g += poly(pr.B.map(q => [q[0], q[1] - k * u]), "dash");
      return g + labAt([150, C[1] - H], "6", {sm: true}) + dimV(150 + rx + 16, C[1] - H, C[1], p.h); },
    out: p => eq(VV, S + DOT + h_, "6·" + p.h, 6 * p.h) + pn(`табаны — дұрыс ${p.n}-бұрыш, ауданы 6: пішіні көлемге әсер етпейді`)
  },
  pyr: {
    hint: "Пирамиданың төбесін жылжытып көр: табаны мен биіктігі өзгермесе — көлемі өзгермейді. Ол дәл сондай призманың үштен бірі.",
    p: {s: 0, h: 4},
    drag: [{at: p => [150 + p.s, 172 - p.h * 22], set: (p, x, y) => { p.s = Math.round(clamp(x - 150, -80, 80)); p.h = clamp(Math.round((172 - y) / 22), 1, 6); }}],
    draw: p => { const C = [150, 172], rx = 3 / Math.SQRT2 * 22, ry = rx * .3, H = p.h * 22, Tp = [150 + p.s, C[1] - H];
      let g = prismN(ANGS[4], C, rx, ry, H, "shl").g + pyrN(ANGS[4], C, rx, ry, Tp).g + seg(Tp, [Tp[0], C[1]], "dash") + dotAt([Tp[0], C[1]]);
      return g + dimV(150 + rx + 30, C[1] - H, C[1], p.h) + labAt(add(mid2(E(C, rx, ry, 60), E(C, rx, ry, 150)), [-4, 14]), "3", {sm: true}); },
    out: p => eq(VV, THIRD + "·9·" + p.h, 3 * p.h) + pn(`призма 9·${p.h} = ${9 * p.h}, пирамида — оның үштен бірі`)
  },
  cyl: {
    hint: "Радиус пен биіктікті өзгертіп көр: цилиндр — табаны дөңгелек призма, " + eq(VV, S + DOT + h_) + ", мұнда " + eq(S, PI + SQ(R_)) + ".",
    p: {R: 2, h: 3}, sl: [{k: "R", min: 1, max: 4, lab: "R"}, {k: "h", min: 1, max: 5, lab: "h"}],
    draw: p => { const u = 22, rx = p.R * u, ry = rx * .28, yb = 166, yt = yb - p.h * u;
      let g = cylBody(150, yt, yb, rx, ry) + halfE([150, yb], rx, ry, false, "dash");
      for(let k = 1; k < p.h; k++) g += halfE([150, yb - k * u], rx, ry, true, "dash");
      return g + ell([150, yt], rx, ry, "hl") + seg([150, yt], [150 + rx, yt], "ln") + dotAt([150, yt]) + labAt([150 + rx + 6, yt], p.R, {sm: true, a: "start"}) + dimV(150 + rx + 26, yt, yb, p.h); },
    out: p => eq(VV, PI + "·" + SQ(p.R) + "·" + p.h, piFr(p.R * p.R * p.h)) + " " + approx(Math.PI * p.R * p.R * p.h, 1)
  },
  tetv: {
    hint: "Дұрыс тетраэдрді кубқа сыйғызуға болады: кубтан 4 бұрыштық пирамиданы (әрқайсысы — кубтың " + fr("1", "6") + " бөлігі) алып тастасақ, тетраэдр қалады — кубтың үштен бірі.",
    p: {a: 4}, sl: [{k: "a", min: 2, max: 6, lab: "a"}],
    draw: p => { const s = p.a / Math.SQRT2, u = 24, {at} = cubesG(s, s, s, u, 96, false), T = [[0, 0, 0], [s, s, 0], [s, 0, s], [0, s, s]].map(q => at(...q));
      /* кубтың тек көрінетін үш жағы (көрінбейтін қырлары суретті шатастырады) */
      const Q = (...v) => v.map(q => at(...q));
      let g = poly(Q([0, 0, 0], [s, 0, 0], [s, 0, s], [0, 0, s]), "shl") + poly(Q([0, 0, s], [s, 0, s], [s, s, s], [0, s, s]), "shl") + poly(Q([s, 0, 0], [s, s, 0], [s, s, s], [s, 0, s]), "shl");
      /* көрінетін екі жақ — T0T2 қыры арқылы (кубтың алдыңғы жағында); T1T3 — артқы жақта, көрінбейді */
      g += poly([T[0], T[1], T[2]], "sh2") + poly([T[0], T[2], T[3]], "sh2") + seg(T[1], T[3], "dash");
      return g + labAt(add(mid2(T[0], T[2]), unit2(mid2(T[0], T[2]), T[1]), 12), p.a, {sm: true}); },
    out: p => { const k = p.a ** 3, q = gcdV(k, 12), s = Math.sqrt(2) / 2 * p.a;
      return eq(VV, THIRD + "·" + sup("(" + fr(p.a, sq("2")) + ")", 3), fr(sup(p.a, 3) + "√2", "12"), q === 12 ? (k / 12 === 1 ? "" : k / 12) + "√2" : fr((k / q === 1 ? "" : k / q) + "√2", 12 / q)) + " " + approx(k * Math.SQRT2 / 12, 2) + pn(`кубтың қыры ${fr(p.a, sq("2"))} ${approx(s, 2)}`); }
  },
  cone: {
    hint: "Радиус пен биіктікті өзгертіп көр: конус әрдайым дәл сондай цилиндрдің үштен бірі.",
    p: {R: 3, h: 4}, sl: [{k: "R", min: 1, max: 4, lab: "R"}, {k: "h", min: 1, max: 5, lab: "h"}],
    draw: p => { const u = 22, rx = p.R * u, ry = rx * .28, yb = 166, yt = yb - p.h * u;
      let g = cylBody(150, yt, yb, rx, ry, "shl") + ell([150, yt], rx, ry, "shl") + coneBody(150, yb, rx, ry, [150, yt]) + halfE([150, yb], rx, ry, false, "dash");
      return g + seg([150, yt], [150, yb], "dash") + seg([150, yb], [150 + rx, yb], "ln") + dotAt([150, yb]) + labAt([150 + rx + 6, yb], p.R, {sm: true, a: "start"}) + dimV(150 + rx + 26, yt, yb, p.h); },
    out: p => eq(VV, THIRD + "·" + PI + "·" + SQ(p.R) + "·" + p.h, piFr(p.R * p.R * p.h, 3)) + " " + approx(Math.PI * p.R * p.R * p.h / 3, 1) + pn(`цилиндр ${piFr(p.R * p.R * p.h)}, конус — оның үштен бірі`)
  },
  frpyr: {
    hint: "Жоғарғы табанның қабырғасын (" + b_ + ") өзгертіп көр: " + b_ + " = 0 болса — пирамида, " + b_ + " = " + a_ + " болса — призма. Формула екеуін де қамтиды.",
    p: {b: 2}, sl: [{k: "b", min: 0, max: 4, step: .5, lab: "b"}],
    draw: p => { const u = 22, C = [150, 160], rx = 4 / Math.SQRT2 * u, ry = rx * .3, k = p.b / 4, H = 3 * u, fq = frustN(ANGS[4], C, rx, ry, k, H);
      let g = "";
      if(k > 0 && k <= .5){ const Ap = [150, C[1] - H / (1 - k)]; g += fq.T.map(q => seg(q, Ap, "dash")).join(""); }
      g += fq.g + seg(fq.Ct, C, "dash") + dimV(150 + rx + 14, C[1] - H, C[1], "3");
      return g + labAt(add(mid2(E(C, rx, ry, 60), E(C, rx, ry, 150)), [-4, 14]), "4", {sm: true}) + (p.b ? labAt(add(fq.T[1], [-8, -1]), fnum(p.b), {sm: true, a: "end"}) : ""); },
    out: p => { const s = p.b * p.b, V0 = 16 + 4 * p.b + s;
      return eq(VV, THIRD + "·3·(16 + " + sq("16·" + fnum(s)) + " + " + fnum(s) + ")", fnum(V0)) + pn(p.b === 0 ? "пирамида: " + THIRD + "·16·3 = 16" : p.b === 4 ? "призма: 16·3 = 48" : eq(S, "16") + ", " + eq(v("s"), fnum(s))); }
  },
  sphere: {
    hint: "Радиусты өзгертіп көр: шар әрдайым оған сырттай сызылған цилиндрдің " + fr("2", "3") + " бөлігі (Архимед).",
    p: {R: 3}, sl: [{k: "R", min: 2, max: 5, lab: "R"}],
    draw: p => { const r = p.R * 16, O = [150, 100], ry = r * .26;
      let g = cylBody(150, O[1] - r, O[1] + r, r, ry, "shl") + ell([150, O[1] - r], r, ry, "shl") + `<circle cx="150" cy="100" r="${r}" class="sh"/>`;
      const Q = polar(O, r, -25);
      g += halfE(O, r, ry, true, "ln") + halfE(O, r, ry, false, "dash") + seg(O, Q, "ln") + dotAt(O);
      const cx = {segs: [...ringSegs(O, r, 40), ...ellSegs(O, r, ry), ...ellSegs([150, O[1] - r], r, ry), [O, Q]], boxes: [dotBox(O)]};
      return g + placeLab(mid2(O, Q), p.R, cx, "s n se ne", {n: true}); },
    out: p => eq(VV, fr("4", "3") + PI + "·" + sup(p.R, 3), piFr(4 * p.R ** 3, 3)) + " " + approx(4 / 3 * Math.PI * p.R ** 3, 1) + pn(`цилиндр ${PI}·${SQ(p.R)}·${2 * p.R} = ${piFr(2 * p.R ** 3)}, шар — оның ${fr("2", "3")} бөлігі`)
  },
  frust: {
    hint: "Жоғарғы табанның радиусын (" + r_ + ") өзгертіп көр: " + r_ + " = 0 болса — конус, " + r_ + " = " + R_ + " болса — цилиндр.",
    p: {r: 2}, sl: [{k: "r", min: 0, max: 4, step: .5, lab: "r"}],
    draw: p => { const u = 22, R = 4 * u, ry = R * .26, yb = 168, yt = yb - 3 * u, r = p.r * u, ryt = r * .26;
      let g = frBody(150, yb, R, ry, yt, r, ryt) + halfE([150, yb], R, ry, false, "dash") + (r ? ell([150, yt], r, ryt, "hl") : "");
      g += seg([150, yt], [150, yb], "dash") + seg([150, yb], [150 + R, yb], "ln") + dotAt([150, yb]) + labAt([150 + R / 2, yb - 9], "4", {sm: true});
      return g + (r ? seg([150, yt], [150 + r, yt], "ln") + labAt([150 + r / 2, yt - ryt - 8], fnum(p.r), {sm: true}) : "") + dotAt([150, yt]) + dimV(150 + R + 14, yt, yb, "3"); },
    out: p => { const k = 16 + 4 * p.r + p.r * p.r;
      return eq(VV, THIRD + PI + "·3·(16 + 4·" + fnum(p.r) + " + " + SQ(fnum(p.r)) + ")", fnum(k) + PI) + " " + approx(Math.PI * k, 1) + pn(p.r === 0 ? "конус: " + THIRD + PI + "·16·3 = 16π" : p.r === 4 ? "цилиндр: " + PI + "·16·3 = 48π" : ""); }
  },
  segv: {
    hint: "Сегменттің биіктігін өзгертіп көр: " + h_ + " = " + R_ + " болса — жарты шар, " + h_ + " = 2" + R_ + " болса — тұтас шар (" + R_ + " = 3).",
    p: {h: 2}, sl: [{k: "h", min: .5, max: 6, step: .5, lab: "h"}],
    draw: p => { const u = 26, R = 3 * u, O = [150, 102], hp = p.h * u, yp = O[1] - R + hp, w = Math.sqrt(Math.max(0, R * R - (R - hp) ** 2)), ew = w * .26;
      let g = `<circle cx="150" cy="102" r="${R}" class="sh"/>`;
      g += p.h >= 6 ? `<circle cx="150" cy="102" r="${R}" class="sh2"/>` : path(`M${f2(150 - w)} ${f2(yp)} A${R} ${R} 0 ${hp > R ? 1 : 0} 1 ${f2(150 + w)} ${f2(yp)} A${f2(w)} ${f2(ew)} 0 0 1 ${f2(150 - w)} ${f2(yp)} Z`, "sh2") + halfE([150, yp], w, ew, false, "dash");
      /* «3» — радиустың үстінде, сегменттің эллипсіне тисе — астында */
      const es = w > 0 ? ellSegs([150, yp], w, ew) : [], l3 = [[150 - R / 2, 93], [150 - R / 2, 112]].find(q => !es.some(([P, Q]) => segHitsBox(P, Q, [q[0] - 6, q[1] - 7, q[0] + 6, q[1] + 7]))) || [150 - R / 2, 93];
      return g + dotAt(O) + seg(O, [150 - R, 102], "ln") + labAt(l3, "3", {sm: true}) + dimV(150 + R + 14, O[1] - R, yp, fnum(p.h)); },
    out: p => eq(VV, PI + "·" + SQ(fnum(p.h)) + "·(3 − " + fr(fnum(p.h), "3") + ")") + " " + approx(Math.PI * p.h * p.h * (3 - p.h / 3), 1) + pn(p.h === 3 ? "жарты шар: " + fr("2", "3") + PI + "·27 = 18π" : p.h === 6 ? "тұтас шар: " + fr("4", "3") + PI + "·27 = 36π" : "")
  },
  ssec: {
    hint: "Жазықтықты центрден алыстатып көр: " + d_ + " өскен сайын қима кішірейеді. " + d_ + " = 0 — үлкен шеңбер, " + d_ + " = " + R_ + " — жанасу нүктесі (" + R_ + " = 5).",
    p: {d: 3}, sl: [{k: "d", min: 0, max: 5, step: .5, lab: "d"}],
    draw: p => { const u = 16, R = 5 * u, O = [150, 104], ys = O[1] - p.d * u, w = Math.sqrt(Math.max(0, R * R - (p.d * u) ** 2)), O1 = [150, ys], A = [150 + w, ys];
      let g = `<circle cx="150" cy="104" r="${R}" class="sh"/>` + (w > 0 ? ell(O1, w, w * .3, "sh2") : "");
      g += (p.d > 0 ? poly([O, O1, A], "sh3", {style: "stroke:none"}) + seg(O, O1, "dash") + (w > 6 ? ra(O1, [0, 1], [1, 0], null, 7) : "") : "") + seg(O, A, "ln i") + seg(O1, A, "ln o") + dotAt(O1) + dotAt(O);
      const cx = {segs: [...ringSegs(O, R, 40), ...(w > 0 ? ellSegs(O1, w, w * .3) : []), [O, A], [O1, A], [O, O1]], boxes: [dotBox(O), dotBox(O1), [150, ys, 158, ys + 8]]};
      return g + (p.d > 0 ? placeLab(mid2(O, O1), fnum(p.d), cx, "w sw nw", {n: true}) : "") + (w > 0 ? placeLab(mid2(O, A), "5", cx, "se s e sw", {n: true}) : "") + (w > 14 && p.d > 0 ? placeLab(mid2(O1, A), "r", cx, "n s") : ""); },
    out: p => { const r2 = 25 - p.d * p.d; return eq(SQ(r_), SQ("5") + " − " + SQ(fnum(p.d)), fnum(r2)) + ",&nbsp; " + r_ + " " + approx(Math.sqrt(r2), 2) + pn(p.d === 0 ? "қима центр арқылы өтеді — үлкен шеңбер" : p.d === 5 ? "жазықтық шарды жанайды" : ""); }
  }
};
function gcdV(p, q){ return q ? gcdV(q, p % q) : p; }
for(const f of VOL_F) if(PLAY[f.id] && !f.play) f.play = PLAY[f.id];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="currentColor" fill-opacity=".2"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`;
TOPICS.push({id: "vol", name: "Көлем", icon: ICON, eyebrow: "Стереометрия · Көлем", sym: VV, F: VOL_F,
   lead: n => `${n} формула бір түбірден — параллелепипедтен шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Көлемінің формуласы қандай?", qPick: "Суреттегі берілгендермен көлемді қай формула табады?", qFind: "Көлемін табыңыз.",
   root: "box", rootBtn: "Параллелепипедтен бастау",
   ABL: {box: "Параллелепипедтен", cube: "Кубтан", prism: "Призмадан", pyr: "Пирамидадан", cone: "Конустан", frpyr: "Қиық пирамидадан", sphere: "Шардан"},
   LVL: ["Түбір", "Параллелепипедтен шығады", "Куб пен призмадан", "Пирамидадан шығады", "Конус пен қиық пирамидадан", "Шардан шығады"]});
}
