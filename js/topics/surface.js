"use strict";
/* =====================================================================
   ТАҚЫРЫП: БЕТ АУДАНЫ (стереометрия) — 10 формула, екі түбір:
     призманың бүйір беті P·h  → параллелепипед → диагональ
                               → цилиндр → сфера (Архимед)
     пирамиданың бүйір беті ½·P·l → конус, дұрыс тетраэдр
                                  → қиық пирамида → қиық конус
   Әдіс біреу: бетті қиып, жазықтыққа жаямыз (жазба) — ауданы өзгермейді.
   ===================================================================== */
{
const a_ = v("a"), b_ = v("b"), c_ = v("c"), h_ = v("h"), l_ = v("l"), R_ = v("R"), r_ = v("r"), d_ = v("d"), P_ = v("P"), p_ = v("p"), n_ = v("n");
const SB = sb("S", "б"), ST = sb("S", "т"), STAB = sb("S", "таб"), SJ = sb("S", "жақ"), D1 = sb("d", "1");
const n2 = x => sup(x, 2), TP = "2" + PI;
const NW = {3: "үшбұрышты", 4: "төртбұрышты", 6: "алтыбұрышты"};
/* Пифагор үштіктері: [катет, катет, гипотенуза] */
const TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]];
const Q_B = "Бүйір бетінің ауданын табыңыз.", Q_T = "Толық бетінің ауданын табыңыз.";

Object.assign(FIG, {
  /* призма: жазбасы — бір тіктөртбұрыш (P × h), 4-қадамда екі табаны қосылады */
  lprism(Lb){
    if(Lb.n){
      const angs = ANGS[Lb.n], C = [150, 154], pr = prismN(angs, C, 64, 22, 104), i = frontI(angs), M = mid2(pr.B[i], pr.B[(i + 1) % angs.length]);
      return pr.g + lab(f2(M[0]), f2(M[1] + 18), L(Lb, "a", "a")) + lab(f2(Math.min(...pr.B.map(q => q[0])) - 8), 107, L(Lb, "h", "h"), {a: "end"});
    }
    const angs = [25, 165, 262], rx = 30, H = 80, pr = prismN(angs, [58, 160], rx, 12, H);
    /* қабырғалардың нақты ұзындығы (эллипс — шеңбердің проекциясы): хорда 2·rx·sin(Δ/2) */
    const sd = angs.map((t, i) => 2 * rx * Math.sin((angs[(i + 1) % 3] + (i === 2 ? 360 : 0) - t) / 2 * D2R));
    const y0 = 52, y1 = y0 + H, xs = [124];
    sd.forEach(s => xs.push(xs[xs.length - 1] + s));
    let g = pr.g + seg(pr.B[0], pr.T[0], "ln o w", {"data-v": "2-2"});
    g += lab(f2((pr.B[0][0] + pr.B[1][0]) / 2), 184, "a") + lab(16, 128, "h", {a: "end"});
    /* 2: бүйір беті жайылады — үш тіктөртбұрыш */
    let net = "";
    for(let i = 0; i < 3; i++) net += poly([[xs[i], y0], [xs[i + 1], y0], [xs[i + 1], y1], [xs[i], y1]], "sh", {"data-cl": "2:sh|3:sh2"});
    net += ["a", "b", "c"].map((s, i) => lab(f2((xs[i] + xs[i + 1]) / 2), 150, s, {v: "2-3"})).join("") + lab(f2(xs[3] + 7), 97, "h", {a: "start"});
    /* 4: екі табан — нақты үшбұрыш (қабырғалары a, b, c), бірінші тіктөртбұрыштың үсті мен астында */
    const [a, b, c] = sd, qx = (a * a + c * c - b * b) / (2 * a), qy = Math.sqrt(Math.max(0, c * c - qx * qx));
    net += poly([[xs[0], y0], [xs[1], y0], [xs[0] + qx, y0 - qy]], "sh3", {"data-v": "4"}) + poly([[xs[0], y1], [xs[1], y1], [xs[0] + qx, y1 + qy]], "sh3", {"data-v": "4"});
    /* 3: ені — периметр */
    net += path(`M${f2(xs[0])} 176 V184 M${f2(xs[0])} 180 H${f2(xs[3])} M${f2(xs[3])} 176 V184`, "mk", {"data-v": "3"}) + lab(f2((xs[0] + xs[3]) / 2), 197, "P", {v: "3"});
    return g + `<g data-v="2">${net}</g>`;
  },
  /* пирамида: бір жағы ½·a·l, жазбасы — n үшбұрыш */
  lpyr(Lb){
    if(Lb.n){
      const angs = angP(Lb.n), nn = angs.length, C = [150, 152], Tp = [150, 40], pr = pyrN(angs, C, 90, 28, Tp), i = frontI(angs), M = mid2(pr.B[i], pr.B[(i + 1) % nn]);
      const g = pr.g + lab(f2(M[0]), f2(M[1] + 18), L(Lb, "a", "a"));
      if(Lb.h != null){
        /* биіктік ортада — апофеманы оң жақтағы жаққа саламыз, сызықтар қабаттаспасын */
        const j = (i + nn - 1) % nn, M2 = mid2(pr.B[j], pr.B[(j + 1) % nn]);
        return g + seg(Tp, C, "dash") + seg(C, M2, "dash") + seg(Tp, M2, "ln o") + ra(C, [0, -1], unit2(C, M2), null, 8) + dotAt(C) + lab(Tp[0] - 7, 111, Lb.h, {a: "end"});
      }
      /* апофеманың белгісі — оның оң жағында, алдыңғы жақтың ішінде (артқы қырлардан аулақ) */
      const K = lerp2(Tp, M, nn === 6 ? .75 : .6);
      return g + seg(Tp, M, "ln o") + lab(f2(K[0] + 8), f2(K[1] + 3.5), L(Lb, "l", "l"), {a: "start"});
    }
    const angs = ANGS[4], Tp = [70, 30], pr = pyrN(angs, [70, 158], 56, 19, Tp, i => i === 0 ? ["sh", {"data-cl": "1:sh|2:sh2"}] : ["sh"]), M = mid2(pr.B[0], pr.B[1]), K = lerp2(Tp, M, .55);
    let g = pr.g + seg(Tp, M, "ln o") + ra(M, unit2(M, Tp), unit2(M, pr.B[0]), null, 7);
    g += lab(f2(K[0] + 6), f2(K[1] + 4), "l", {a: "start"}) + lab(f2(M[0]), f2(M[1] + 18), "a");
    /* 3: жазба — шаршы және 4 үшбұрыш */
    const Q = [222, 102], s = 24, L0 = 41, sq4 = [[Q[0] - s, Q[1] - s], [Q[0] + s, Q[1] - s], [Q[0] + s, Q[1] + s], [Q[0] - s, Q[1] + s]];
    let net = poly(sq4, "sh", {"data-cl": "3:sh|4:sh3"});
    for(let i = 0; i < 4; i++){ const A = sq4[i], B = sq4[(i + 1) % 4], mm = mid2(A, B); net += poly([A, B, add(mm, unit2(Q, mm), L0)], "sh2"); }
    net += seg([Q[0], Q[1] - s], [Q[0], Q[1] - s - L0], "dash") + lab(Q[0] + 6, 70, "l", {a: "start", sm: true}) + lab(Q[0], Q[1] - s + 16, "a", {sm: true});
    return g + `<g data-v="3">${net}</g>`;
  },
  /* параллелепипед: үш жұп жақ → жазба (крест) */
  boxs(Lb){
    if(Object.keys(Lb).length){
      const bx = Lb.cube ? boxG([84, 172], 96, 96, [48, -32]) : boxG([62, 170], 124, 74, [56, -36]);
      const {A, B, D} = bx, pB = bx.p(B);
      return bx.g + lab(f2((A[0] + B[0]) / 2), A[1] + 18, L(Lb, "a", "a")) + lab(f2((B[0] + pB[0]) / 2 + 9), f2((B[1] + pB[1]) / 2 + 10), L(Lb, "b", "b"), {a: "start"}) + lab(A[0] - 9, f2((A[1] + D[1]) / 2 + 5), L(Lb, "c", "c"), {a: "end"});
    }
    const bx = boxG([38, 172], 112, 72, [54, -36], {f: "sh", fo: {"data-cl": "1:sh|2:sh2"}, t: "hl", to: {"data-cl": "1:hl|2:sh3"}, r: "sh", ro: {"data-cl": "1:sh|2:hl"}});
    let g = bx.g + lab(94, 190, "a") + lab(188, 167, "b", {a: "start"}) + lab(28, 141, "c", {a: "end"});
    g += labH(121, 160, "ac", {v: "2"}) + labH(122, 87, "ab", {v: "2"}) + labH(177, 124, "bc", {v: "2"});
    /* 3: жазба: [bc][ac][bc][ac], ac-ның үсті мен астында ab */
    const x = [58, 86, 150, 178, 242], y0 = 78, y1 = 122, cls = ["hl", "sh2", "hl", "sh2"], nm4 = ["bc", "ac", "bc", "ac"];
    let net = "";
    for(let i = 0; i < 4; i++) net += poly([[x[i], y0], [x[i + 1], y0], [x[i + 1], y1], [x[i], y1]], cls[i]) + labH((x[i] + x[i + 1]) / 2, 105, nm4[i]);
    net += poly([[86, 50], [150, 50], [150, 78], [86, 78]], "sh3") + poly([[86, 122], [150, 122], [150, 150], [86, 150]], "sh3") + labH(118, 69, "ab") + labH(118, 141, "ab");
    /* 4: куб — сол жазба, бірақ алты бірдей шаршы */
    const xc = [70, 110, 150, 190, 230];
    let cub = "";
    for(let i = 0; i < 4; i++) cub += poly([[xc[i], 80], [xc[i + 1], 80], [xc[i + 1], 120], [xc[i], 120]], cls[i]) + labH(xc[i] + 20, 105, "a²");
    cub += poly([[110, 40], [150, 40], [150, 80], [110, 80]], "sh3") + poly([[110, 120], [150, 120], [150, 160], [110, 160]], "sh3") + labH(130, 65, "a²") + labH(130, 145, "a²");
    return `<g data-v="1-2">${g}</g><g data-v="3-3">${net}</g><g data-v="4">${cub}</g>`;
  },
  /* цилиндр: бүйір беті — тіктөртбұрыш 2πR × h */
  cyls(Lb){
    if(Object.keys(Lb).length){
      /* осьтік қимасы шаршы болса — ені биіктігіне тең */
      const cx = 150, t = 48, b = 150, rx = Lb.ax ? 51 : 66, ry = 24;
      const g = cylBody(cx, t, b, rx, ry) + halfE([cx, b], rx, ry, false, "dash") + ell([cx, t], rx, ry, "hl");
      if(Lb.ax) return g + poly([[cx - rx, t], [cx + rx, t], [cx + rx, b], [cx - rx, b]], "sh2", {style: "stroke:none;opacity:.55"}) + seg([cx - rx, t], [cx + rx, t], "ln o") + seg([cx - rx, b], [cx + rx, b], "ln o", {"stroke-dasharray": "5 4"}) + lab(cx - rx - 9, (t + b) / 2 + 5, Lb.ax, {a: "end"});
      /* радиустың белгісі үстіңгі дөңгелектің ішінде, артқы шетінен аулақ */
      return g + seg([cx, t], [cx + rx, t], "ln") + dotAt([cx, t]) + lab(f2(cx + rx * .42), t - 3, L(Lb, "R", "R")) + lab(cx - rx - 9, 104, L(Lb, "h", "h"), {a: "end"});
    }
    const cx = 56, t = 54, b = 146, rx = 24, ry = 8, W = 2 * Math.PI * rx, x0 = 112;
    let g = cylBody(cx, t, b, rx, ry) + halfE([cx, b], rx, ry, false, "dash") + ell([cx, t], rx, ry, "hl") + seg([cx, t], [cx + rx, t], "ln") + dotAt([cx, t]);
    /* кіші эллипсте белгіге орын жоқ — R дөңгелектің үстінде */
    g += seg([cx, t + ry], [cx, b + ry], "ln o w", {"data-v": "2-2"}) + lab(cx + rx / 2, t - ry - 5, "R", {sm: true}) + lab(cx - rx - 8, 104, "h", {a: "end"});
    let net = poly([[x0, t], [x0 + W, t], [x0 + W, b], [x0, b]], "sh", {"data-cl": "2:sh|3:sh2"}) + tpL(f2(x0 + W / 2), 105, "R") + lab(f2(x0 + W + 7), 104, "h", {a: "start"});
    net += `<g data-v="4">${ell([x0 + rx, t - rx], rx, rx, "sh3")}${ell([x0 + rx, b + rx], rx, rx, "sh3")}</g>`;
    return g + `<g data-v="2">${net}</g>`;
  },
  /* конус: бүйір беті — радиусы l, доғасы 2πR сектор */
  cones(Lb){
    if(Object.keys(Lb).length){
      /* осьтік қимасы тең қабырғалы үшбұрыш болса — биіктігі R√3 */
      const cx = 150, by = 158, rx = 64, ry = 22, Tp = [150, Lb.ax ? f2(by - rx * Math.sqrt(3)) : 36];
      const g = coneBody(cx, by, rx, ry, Tp) + halfE([cx, by], rx, ry, false, "dash");
      if(Lb.ax) return g + poly([Tp, [cx - rx, by], [cx + rx, by]], "sh2", {style: "stroke:none;opacity:.55"}) + seg([cx - rx, by], [cx + rx, by], "ln o", {"stroke-dasharray": "5 4"}) + lab(f2((Tp[0] + cx - rx) / 2 - 8), f2((Tp[1] + by) / 2 + 4), Lb.ax, {a: "end"});
      let s = seg([cx, by], [cx + rx, by], "ln") + dotAt([cx, by]) + lab(f2(cx + rx * .42), by - 3, L(Lb, "R", "R"));
      if(Lb.h != null) s += seg(Tp, [cx, by], "dash") + ra([cx, by], [0, -1], [-1, 0], null, 8) + lab(cx - 8, 104, Lb.h, {a: "end"});
      return g + s + lab(f2((Tp[0] + cx + rx) / 2 + 8), f2((Tp[1] + by) / 2 + 2), L(Lb, "l", "l"), {a: "start"});
    }
    const cx = 58, by = 158, rx = 34, ry = 10, Tp = [58, 40], lt = Math.hypot(by - Tp[1], rx), k = .62, ls = lt * k, ang = 360 * rx / lt, O = [214, 30];
    const at = t => add(O, [Math.cos(t * D2R), Math.sin(t * D2R)], ls), E1 = at(90 - ang / 2), E2 = at(90 + ang / 2), A60 = at(60);
    let g = coneBody(cx, by, rx, ry, Tp) + halfE([cx, by], rx, ry, false, "dash") + seg([cx, by], [cx + rx, by], "ln") + dotAt([cx, by]);
    g += seg(Tp, [cx, by + ry], "ln o w", {"data-v": "2-2"}) + lab(cx + rx / 2, by - ry - 4, "R", {sm: true}) + lab(f2((Tp[0] + cx + rx) / 2 + 7), 100, "l", {a: "start"});
    let net = path(`M${O[0]} ${O[1]} L${f2(E1[0])} ${f2(E1[1])} A${f2(ls)} ${f2(ls)} 0 0 1 ${f2(E2[0])} ${f2(E2[1])} Z`, "sh", {"data-cl": "2:sh|3:sh2"});
    /* доғаның белгісі доғаның оң жақ астында — кенептен шықпасын */
    net += lab(f2((O[0] + E2[0]) / 2 - 8), f2((O[1] + E2[1]) / 2), "l", {a: "end"}) + tpL(f2(A60[0] + 6), f2(A60[1] + 14), "R", {a: "start"});
    net += ell([O[0], O[1] + ls + rx * k], rx * k, rx * k, "sh3", {"data-v": "4"});
    return g + `<g data-v="2">${net}</g>`;
  },
  /* дұрыс тетраэдр: 4 тең қабырғалы үшбұрыш */
  tets(Lb){
    const solo = Object.keys(Lb).length, C = solo ? [150, 160] : [70, 158], rx = solo ? 84 : 62, ry = solo ? 22 : 17, H = rx * Math.sqrt(2);
    /* қыры a = rx·√3, биіктігі a·√(2/3) = rx·√2 */
    /* 3: бір жағы, 4: барлық жағы боялады */
    const pr = pyrN([100, 220, 340], C, rx, ry, [C[0], C[1] - H], i => solo ? ["sh"] : ["sh", {"data-cl": i === 2 ? "1:sh|3:sh2" : "1:sh|4:sh2"}]);
    const B0 = pr.B[0], B2 = pr.B[2];
    let g = pr.g + lab(f2((B0[0] + B2[0]) / 2 + 8), f2((B0[1] + B2[1]) / 2 + 16), L(Lb, "a", "a"), {a: "start"});
    if(solo) return g;
    /* 2: жазба — үлкен үшбұрыш, ішінде 4 кіші */
    const V = [[180, 176], [292, 176], [236, 79]], M = [mid2(V[0], V[1]), mid2(V[1], V[2]), mid2(V[2], V[0])];
    const all4 = {"data-cl": "2:sh|4:sh2"};
    let net = poly([V[0], M[0], M[2]], "sh", {"data-cl": "2:sh|3:sh2"}) + poly([M[0], V[1], M[1]], "sh", all4) + poly([M[2], M[1], V[2]], "sh", all4) + poly([M[0], M[1], M[2]], "sh", all4);
    net += lab(208, 192, "a", {sm: true});
    return g + `<g data-v="2">${net}</g>`;
  },
  /* дұрыс қиық пирамида: бүйір жағы — трапеция */
  frps(Lb){
    const angs = angP(Lb.n || 4), fr0 = frustN(angs, [150, 150], 100, 30, .5, 86, i => i === frontI(angs) ? ["sh", {"data-cl": "1:sh|2:sh2|3:sh2"}] : ["sh", {"data-cl": "1:sh|3:sh2"}]);
    const i = frontI(angs), j = (i + 1) % angs.length, Mb = mid2(fr0.B[i], fr0.B[j]), Mt = mid2(fr0.T[i], fr0.T[j]);
    /* b — үстіңгі табанның оң жағында (биіктік ортадан өтеді), l — апофеманың жоғарғы бөлігінде (артқы қырлар төменде) */
    let g = fr0.g + seg(Mt, Mb, "ln o") + lab(f2(Mb[0]), f2(Mb[1] + 18), L(Lb, "a", "a")) + lab(f2(Mt[0] + 15), f2(Mt[1] - 4), L(Lb, "b", "b"), {a: "start", sm: !Lb.n});
    if(Lb.h != null){ const Cb = [150, 150], Ct = fr0.Ct; g += seg(Ct, Cb, "dash") + dotAt(Cb) + dotAt(Ct) + lab(Cb[0] + 7, f2((Cb[1] + Ct[1]) / 2 + 5), Lb.h, {a: "start"}); }
    else { const K = lerp2(Mt, Mb, .35); g += lab(f2(K[0] - 7), f2(K[1] + 5), L(Lb, "l", "l"), {a: "end"}); }
    return g;
  },
  /* параллелепипедтің диагоналі: Пифагор екі рет */
  bdiag(Lb){
    /* пропорциялар диагональ алдыңғы жақтың төбесі арқылы өтпейтіндей таңдалған */
    const cube = !!Lb.cube, bx = cube ? boxG([60, 176], 104, 104, [70, -36]) : boxG([36, 170], 150, 64, [64, -42]), {A, B, D} = bx, pB = bx.p(B), G = bx.p(bx.C);
    let g = bx.g + seg(A, pB, "ln i", {"stroke-dasharray": "5 4", "data-v": "2"}) + poly([A, pB, G], "sh2", {"data-v": "3", style: "stroke:none;opacity:.6"});
    g += ra(pB, unit2(pB, A), [0, -1], {"data-v": "3"}, 9) + seg(pB, G, "ln o w", {"data-v": "3"}) + seg(A, G, "ln o w");
    g += lab(f2((A[0] + B[0]) / 2), A[1] + 18, L(Lb, "a", "a")) + lab(f2((B[0] + pB[0]) / 2 + 10), f2((B[1] + pB[1]) / 2 + 13), L(Lb, "b", "b"), {a: "start"}) + lab(A[0] - 9, f2((A[1] + D[1]) / 2 + 5), L(Lb, "c", "c"), {a: "end"});
    /* d — үзік сызықтар жоқ жерде: кубта алдыңғы жақта, параллелепипедте үстіңгі жақта */
    const mD = lerp2(A, G, cube ? .3 : .75), m1 = lerp2(A, pB, .55);
    return g + lab(f2(mD[0] - 4), f2(mD[1] - 3), L(Lb, "d", "d"), {a: "end"}) + lab(f2(m1[0] + 4), f2(m1[1] + 17), "d_1", {v: "2", sm: true});
  },
  /* сфера және сырттай сызылған цилиндр (Архимед) */
  sphs(Lb){
    const solo = Object.keys(Lb).length, S0 = solo ? [150, 100] : [76, 100], R = solo ? 70 : 54, k = .24;
    /* 3: белдеу экваторды қамтиды; шекаралары — ендік шеңберлердің алдыңғы доғалары (экватор сияқты k есе сығылған) */
    const y1 = 92, y2 = 116, ym = (y1 + y2) / 2, w = y => Math.sqrt(R * R - (y - S0[1]) ** 2), w1 = w(y1), w2 = w(y2);
    const zone = solo ? "" : path(`M${f2(S0[0] - w1)} ${y1} A${f2(w1)} ${f2(w1 * k)} 0 0 0 ${f2(S0[0] + w1)} ${y1} A${R} ${R} 0 0 1 ${f2(S0[0] + w2)} ${y2} A${f2(w2)} ${f2(w2 * k)} 0 0 1 ${f2(S0[0] - w2)} ${y2} A${R} ${R} 0 0 1 ${f2(S0[0] - w1)} ${y1} Z`, "sh2", {"data-v": "3-3"});
    /* 4: бүкіл сфера мен бүкіл бүйір бет боялады */
    let g = `<circle cx="${S0[0]}" cy="${S0[1]}" r="${R}" class="sh"${solo ? "" : ' data-cl="1:sh|4:sh2"'}/>` + zone + halfE(S0, R, R * k, true, "ln") + halfE(S0, R, R * k, false, "dash");
    g += seg(S0, [S0[0] + R, S0[1]], "ln") + dotAt(S0) + lab(S0[0] + R / 2, S0[1] - 6 - R * k, L(Lb, "R", "R"), {sm: !solo});
    if(solo) return g;
    /* 2: цилиндр (радиусы R, биіктігі 2R), 3: дәл сондай биіктіктегі белдеу */
    const cx = 212, t = S0[1] - R, b = S0[1] + R;
    let cy = cylBody(cx, t, b, R, 12, "sh", {"data-cl": "2:sh|4:sh2"}) + halfE([cx, b], R, 12, false, "dash") + ell([cx, t], R, 12, "hl");
    cy += path(`M${cx - R} ${y1} A${R} 12 0 0 0 ${cx + R} ${y1} L${cx + R} ${y2} A${R} 12 0 0 1 ${cx - R} ${y2} Z`, "sh2", {"data-v": "3-3"});
    cy += lab(cx + R + 7, ym + 5, "h", {a: "start", v: "3-3"}) + lab(cx + R + 7, 105, "2R", {a: "start", v: "4"});
    return g + lab(f2(S0[0] - R - 6), ym + 5, "h", {a: "end", v: "3-3"}) + `<g data-v="2">${cy}</g>`;
  },
  /* қиық конус: қиық пирамиданың шегі */
  frs(Lb){
    const cx = 150, yb = 160, R = 96, ry = 22, yt = 62, r = 48, ryt = 11;
    let g = frBody(cx, yb, R, ry, yt, r, ryt, "sh", {"data-cl": "1:sh|3:sh2"}) + halfE([cx, yb], R, ry, false, "dash") + ell([cx, yt], r, ryt, "hl");
    /* 2: іштей сызылған алтыбұрышты қиық пирамида */
    if(!Object.keys(Lb).length){
      /* бір төбесі алдыңғы жақта — бүйір қырлары R белгісінен аулақ өтеді */
      const A6 = [30, 90, 150, 210, 270, 330], hb = A6.map(t => E([cx, yb], R, ry, t)), ht = A6.map(t => E([cx, yt], r, ryt, t));
      let hx = "";
      /* жақтары ішке көлбеген, сондықтан жоғарыдан қарағанда бүйірдегі (0°, 180°) жақтар да көрінеді */
      const vF = i => Math.sin(midT(A6, i) * D2R) > -.11;
      for(let i = 0; i < 6; i++){ const j = (i + 1) % 6; hx += seg(hb[i], hb[j], vF(i) ? "ln k" : "dash") + seg(ht[i], ht[j], "ln k") + seg(hb[i], ht[i], vF(i) || vF((i + 5) % 6) ? "ln k" : "dash"); }
      g += `<g data-v="2-2">${hx}</g>`;
    }
    g += seg([cx, yb], [cx + R, yb], "ln") + seg([cx, yt], [cx + r, yt], "ln") + dotAt([cx, yb]) + dotAt([cx, yt]);
    /* R — табанның ішінде (эллипсі үлкен), r — үстіңгі дөңгелектің үстінде (кіші) */
    const solo = Object.keys(Lb).length > 0;
    g += lab(f2(cx + R * .42), yb - 3, L(Lb, "R", "R"), {sm: !solo}) + lab(cx + r / 2, yt - ryt - 5, L(Lb, "r", "r"), {sm: !solo});
    if(Lb.h != null) g += seg([cx, yt], [cx, yb], "dash") + lab(cx - 7, 116, Lb.h, {a: "end"});
    return g + lab(f2(cx + (R + r) / 2 + 9), f2((yb + yt) / 2 + 5), L(Lb, "l", "l"), {a: "start"});
  }
});

/* ---------- БЕТ АУДАНЫ ---------- */
const SURF_F = [
  {
    id: "lprism", lvl: 0, name: "Призманың бүйір беті", sub: "тік призма", kind: "lprism", cardStep: 3,
    f: eq(SB, P_ + DOT + h_), f2: eq(ST, SB + " + 2" + STAB),
    why: "Тік призманың бүйір жақтары — биіктігі h тіктөртбұрыштар. Оларды жазықтыққа жайсақ, ені табанның периметріне тең бір тіктөртбұрыш шығады: P·h.",
    steps: [
      {t: "Тік призманың табаны — периметрі " + P_ + " көпбұрыш, биіктігі — " + h_ + ". Бүйір жақтары — тіктөртбұрыштар.", m: ""},
      {t: "Призманы бір қыры бойымен қиып, бүйір бетін жазықтыққа жаямыз.", m: eq(SB, a_ + h_ + " + " + b_ + h_ + " + " + c_ + h_), th: "unroll"},
      {t: "Тіктөртбұрыштардың биіктігі бірдей — " + h_ + ", ал ендерінің қосындысы — табанның периметрі.", m: eq(SB, "(" + a_ + " + " + b_ + " + " + c_ + ")" + DOT + h_, P_ + DOT + h_), th: "rect"},
      {t: "Толық беті — бүйір беті мен екі табанның аудандары.", m: eq(ST, SB + " + 2" + STAB), th: "add"}
    ],
    ex: {q: "Дұрыс төртбұрышты призманың табанының қабырғасы 3, биіктігі 5. Бүйір бетінің ауданы қанша?", a: eq(SB, "4·3·5", "60")},
    wrongs: [eq(SB, HALF + DOT + P_ + DOT + h_), eq(SB, P_ + " + " + h_), eq(SB, STAB + DOT + h_), eq(SB, "2" + P_ + DOT + h_)],
    gen(){
      const r = Math.random();
      if(r < .55){
        const n = pick([3, 4, 6]), a = rnd(2, 9), h = rnd(3, 12), tot = n === 4 && Math.random() < .45, k = n * a * h + (tot ? 2 * a * a : 0);
        return {labels: {n, a, h}, step: 1, data: `дұрыс ${NW[n]} призма, ${a_} = ${a}, ${h_} = ${h}`, q: tot ? Q_T : Q_B,
          ans: ans(k), wrong: [ans(tot ? n * a * h : k + 2 * a * a), ans(a * h), ans(n * a + h)],
          work: eq(P_, n + "·" + a, n * a) + "; " + (tot ? eq(ST, n * a + "·" + h + " + 2·" + n2(a), k) : eq(SB, n * a + "·" + h, k))};
      }
      if(r < .8){
        const [p, q, c] = pick(TRI.slice(0, 6)), h = rnd(2, 10), tot = Math.random() < .35, P = p + q + c, k = P * h + (tot ? p * q : 0);
        return {labels: {n: 3, a: "", h}, step: 1, data: `табаны — катеттері ${p} және ${q} тікбұрышты үшбұрыш, ${h_} = ${h}`, q: tot ? Q_T : Q_B,
          ans: ans(k), wrong: [ans((p + q) * h), ans(tot ? P * h : k + p * q), ans(p * q * h / 2)],
          work: "гипотенуза " + eq(sq(n2(p) + " + " + n2(q)), c) + "; " + eq(P_, P) + "; " + (tot ? eq(ST, P + "·" + h + " + 2·" + HALF + "·" + p + "·" + q, k) : eq(SB, P + "·" + h, k))};
      }
      const P = rnd(6, 30), h = rnd(2, 10);
      return {labels: {n: 4, a: "", h}, step: 1, data: `табанының периметрі ${P_} = ${P}, ${h_} = ${h}`, q: Q_B,
        ans: ans(P * h), wrong: [ans(P + h), ans(2 * P * h), ans(P * h + 1)], work: eq(SB, P + "·" + h, P * h)};
    }
  },
  {
    id: "lpyr", lvl: 0, name: "Пирамиданың бүйір беті", sub: "дұрыс пирамида", kind: "lpyr", cardStep: 3,
    f: eq(SB, HALF + DOT + P_ + DOT + l_), f2: eq(ST, SB + " + " + STAB) + ",&nbsp; " + l_ + " — апофема",
    why: "Дұрыс пирамиданың бүйір жақтары — тең теңбүйірлі үшбұрыштар, әрқайсысының ауданы ½·a·l. Олардың саны n, ал n·a = P.",
    steps: [
      {t: "Дұрыс пирамиданың табаны — қабырғасы " + a_ + " дұрыс көпбұрыш, бүйір жақтары — тең теңбүйірлі үшбұрыштар. Бүйір жағының биіктігі " + l_ + " — апофема.", m: ""},
      {t: "Бір бүйір жағы — табаны " + a_ + ", биіктігі " + l_ + " үшбұрыш.", m: eq(SJ, HALF + DOT + a_ + DOT + l_), th: "tri"},
      {t: "Бүйір бетін жайсақ, " + n_ + " бірдей үшбұрыш шығады. Табандарының қосындысы — периметр: " + eq(n_ + a_, P_) + ".", m: eq(SB, n_ + DOT + HALF + a_ + l_, HALF + DOT + P_ + DOT + l_), th: "unroll"},
      {t: "Толық беті — бүйір беті мен табанының ауданы.", m: eq(ST, SB + " + " + STAB), th: "add"}
    ],
    ex: {q: "Дұрыс төртбұрышты пирамиданың табанының қабырғасы 6, апофемасы 5. Бүйір бетінің ауданы қанша?", a: eq(SB, HALF + "·24·5", "60")},
    wrongs: [eq(SB, P_ + DOT + l_), eq(SB, fr("1", "3") + DOT + P_ + DOT + l_), eq(SB, HALF + DOT + P_ + DOT + h_), eq(SB, HALF + DOT + STAB + DOT + l_)],
    gen(){
      if(Math.random() < .62){
        let n, a, l;
        do { n = pick([3, 4, 6]); a = rnd(2, 10); l = rnd(3, 12); } while((n * a * l) % 2);
        const tot = n === 4 && Math.random() < .4, s = n * a * l / 2, k = s + (tot ? a * a : 0);
        return {labels: {n, a, l}, step: 1, data: `дұрыс ${NW[n]} пирамида, ${a_} = ${a}, апофемасы ${l_} = ${l}`, q: tot ? Q_T : Q_B,
          ans: ans(k), wrong: [ans(n * a * l), ans(tot ? s : k + a * a), ans(a * l)],
          work: eq(P_, n + "·" + a, n * a) + "; " + eq(SB, HALF + "·" + n * a + "·" + l, s) + (tot ? "; " + eq(ST, s + " + " + n2(a), k) : "")};
      }
      /* биіктігі берілсе: апофема — тік үшбұрыштың гипотенузасы, катеттері h және a/2 */
      const [x, h, l] = pick(TRI.slice(0, 6)), a = 2 * x, k = 2 * a * l;
      return {labels: {n: 4, a, h}, step: 1, data: `дұрыс төртбұрышты пирамида, ${a_} = ${a}, биіктігі ${h_} = ${h}`, q: Q_B,
        ans: ans(k), wrong: [ans(2 * a * h), ans(4 * a * l), ans(k + a * a)],
        work: eq(l_, sq(n2(h) + " + " + n2(x)), l) + "; " + eq(SB, HALF + "·" + 4 * a + "·" + l, k)};
    }
  },
  {
    id: "boxs", lvl: 1, parent: "lprism", name: "Параллелепипедтің беті", sub: "тікбұрышты", kind: "boxs", cardStep: 3,
    f: eq(ST, "2(" + a_ + b_ + " + " + b_ + c_ + " + " + a_ + c_ + ")"), f2: "куб: " + eq(ST, "6" + n2(a_)),
    why: "Параллелепипедтің 6 жағы — үш жұп тең тіктөртбұрыш: ab, bc, ac. Әр ауданнан екеуден.",
    steps: [
      {t: "Тікбұрышты параллелепипедтің өлшемдері — " + a_ + ", " + b_ + ", " + c_ + ". Оның 6 жағы бар.", m: ""},
      {t: "Қарама-қарсы жақтары тең: алдыңғы мен артқысы — " + a_ + c_ + ", үстіңгі мен астыңғысы — " + a_ + b_ + ", екі бүйірі — " + b_ + c_ + ".", m: a_ + c_ + ",&nbsp; " + a_ + b_ + ",&nbsp; " + b_ + c_, th: "opp"},
      {t: "Бетін жайсақ — 6 тіктөртбұрыш: әр ауданнан екеуден.", m: eq(ST, "2" + a_ + b_ + " + 2" + b_ + c_ + " + 2" + a_ + c_, "2(" + a_ + b_ + " + " + b_ + c_ + " + " + a_ + c_ + ")"), th: "unroll"},
      {t: "Кубта " + eq(a_, b_, c_) + ": алты жағының әрқайсысы — " + n2(a_) + ".", m: eq(ST, "6" + n2(a_)), th: "sub"}
    ],
    ex: {q: "Параллелепипедтің өлшемдері 2, 3 және 4. Толық бетінің ауданы қанша?", a: eq(ST, "2(6 + 12 + 8)", "52")},
    wrongs: [eq(ST, a_ + b_ + " + " + b_ + c_ + " + " + a_ + c_), eq(ST, a_ + b_ + c_), eq(ST, "2(" + a_ + " + " + b_ + " + " + c_ + ")"), eq(ST, "4(" + a_ + b_ + " + " + b_ + c_ + " + " + a_ + c_ + ")")],
    gen(){
      const r = Math.random();
      if(r < .55){
        const a = rnd(2, 9), b = rnd(2, 8), c = rnd(2, 9), k = 2 * (a * b + b * c + a * c);
        return {labels: {a, b, c}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`, q: Q_T,
          ans: ans(k), wrong: [ans(k / 2), ans(a * b * c), ans(4 * (a + b + c))], work: eq(ST, `2(${a}·${b} + ${b}·${c} + ${a}·${c})`, k)};
      }
      if(r < .8){
        const a = rnd(2, 10);
        return {labels: {a, b: a, c: a, cube: 1}, step: 1, data: `кубтың қыры ${a_} = ${a}`, q: Q_T,
          ans: ans(6 * a * a), wrong: [ans(a ** 3), ans(4 * a * a), ans(12 * a)], work: eq(ST, "6·" + n2(a), 6 * a * a)};
      }
      const a = rnd(2, 9), S0 = 6 * a * a;
      return {labels: {a: "?", b: "", c: "", cube: 1}, step: 1, data: `кубтың толық бетінің ауданы ${S0}`, q: "Кубтың қырын табыңыз.",
        ans: ans(a), wrong: [ans(a * a), ans(a + 1), ans(2 * a)], work: eq(n2(a_), fr(S0, "6"), a * a) + " ⇒ " + eq(a_, a)};
    }
  },
  {
    id: "cyls", lvl: 1, parent: "lprism", name: "Цилиндрдің беті", kind: "cyls", cardStep: 3,
    f: eq(SB, TP + R_ + h_), f2: eq(ST, TP + R_ + "(" + R_ + " + " + h_ + ")"),
    why: "Цилиндрдің бүйір бетін жайсақ — тіктөртбұрыш: биіктігі h, ені — табан шеңберінің ұзындығы 2πR. Призмадағы P·h сияқты.",
    steps: [
      {t: "Цилиндрдің радиусы " + R_ + ", биіктігі " + h_ + ". Ол — табаны дөңгелек «призма».", m: ""},
      {t: "Бүйір бетін жасаушысы бойымен қиып, жазықтыққа жаямыз — тіктөртбұрыш шығады.", m: "", th: "unroll"},
      {t: "Оның биіктігі " + h_ + ", ені — табан шеңберінің ұзындығы, яғни призмадағы периметрдің орнында " + TP + R_ + ".", m: eq(SB, P_ + DOT + h_, TP + R_ + h_), th: "circ"},
      {t: "Толық беті — бүйір беті және екі дөңгелек.", m: eq(ST, TP + R_ + h_ + " + 2" + PI + n2(R_), TP + R_ + "(" + R_ + " + " + h_ + ")"), th: "add"}
    ],
    ex: {q: "Цилиндрдің радиусы 3, биіктігі 5. Толық бетінің ауданы қанша?", a: eq(ST, "2π·3·(3 + 5)", "48π")},
    wrongs: [eq(SB, PI + R_ + h_), eq(SB, PI + n2(R_) + h_), eq(SB, TP + n2(R_)), eq(SB, "2" + R_ + h_)],
    gen(){
      const r = Math.random(), tot = Math.random() < .4;
      let R, h, data, lb;
      if(r < .6){ R = rnd(1, 8); h = rnd(2, 10); data = `${R_} = ${R}, ${h_} = ${h}`; lb = {R, h}; }
      else if(r < .8){ R = rnd(1, 7); h = rnd(2, 10); data = `табанының диаметрі ${d_} = ${2 * R}, ${h_} = ${h}`; lb = {R: "", h}; }
      else { R = rnd(1, 6); h = 2 * R; data = `осьтік қимасы — қабырғасы ${h} шаршы`; lb = {R: "", h: "", ax: h}; }
      const k = tot ? 2 * R * (R + h) : 2 * R * h;
      return {labels: lb, step: 1, data, q: tot ? Q_T : Q_B, ans: ans(k, "π"), wrong: [ans(tot ? 2 * R * h : 2 * R * (R + h), "π"), ans(R * h, "π"), ans(R * R * h, "π")],
        work: (/осьтік|диаметр/.test(data) ? eq(R_, R) + (/осьтік/.test(data) ? ", " + eq(h_, h) : "") + "; " : "") + (tot ? eq(ST, "2π·" + R + "·(" + R + " + " + h + ")", k + PI) : eq(SB, "2π·" + R + "·" + h, k + PI))};
    }
  },
  {
    id: "cones", lvl: 1, parent: "lpyr", name: "Конустың беті", kind: "cones", cardStep: 3,
    f: eq(SB, PI + R_ + l_), f2: eq(ST, PI + R_ + "(" + R_ + " + " + l_ + ")") + ",&nbsp; " + l_ + " — жасаушы",
    why: "Конус — табаны дөңгелек «пирамида»: ½·P·l, мұнда P = 2πR. Жазбасы — радиусы l сектор, доғасы 2πR.",
    steps: [
      {t: "Конустың табанының радиусы " + R_ + ", жасаушысы " + l_ + ".", m: ""},
      {t: "Бүйір бетін жасаушысы бойымен қиып, жаямыз — радиусы " + l_ + " сектор шығады. Оның доғасы — табан шеңбері.", m: "доға = " + TP + R_, th: "unroll"},
      {t: "Сектордың ауданы — доғасы мен радиусы көбейтіндісінің жартысы (пирамидадағы ½·P·l сияқты).", m: eq(SB, HALF + DOT + TP + R_ + DOT + l_, PI + R_ + l_), th: "secta"},
      {t: "Толық беті — бүйір беті мен табанының дөңгелегі.", m: eq(ST, PI + R_ + l_ + " + " + PI + n2(R_), PI + R_ + "(" + R_ + " + " + l_ + ")"), th: "add"}
    ],
    ex: {q: "Конустың радиусы 3, биіктігі 4. Бүйір бетінің ауданы қанша?", a: eq(l_, sq("9 + 16"), "5") + "; " + eq(SB, "π·3·5", "15π")},
    wrongs: [eq(SB, TP + R_ + l_), eq(SB, PI + R_ + h_), eq(SB, PI + n2(R_) + l_), eq(SB, HALF + PI + R_ + l_)],
    gen(){
      const r = Math.random(), tot = Math.random() < .35;
      let R, l, data, lb, w0 = "";
      if(r < .5){ R = rnd(1, 9); l = R + rnd(1, 8); data = `${R_} = ${R}, ${l_} = ${l}`; lb = {R, l}; }
      else if(r < .8){ const t = pick(TRI.slice(0, 7)); R = t[0]; l = t[2]; data = `${R_} = ${R}, биіктігі ${h_} = ${t[1]}`; lb = {R, h: t[1], l: ""}; w0 = eq(l_, sq(n2(t[1]) + " + " + n2(R)), l) + "; "; }
      else { const a = 2 * rnd(1, 6); R = a / 2; l = a; data = `осьтік қимасы — қабырғасы ${a} тең қабырғалы үшбұрыш`; lb = {R: "", l: "", ax: a}; w0 = eq(R_, R) + ", " + eq(l_, l) + "; "; }
      const k = tot ? R * (R + l) : R * l;
      return {labels: lb, step: 1, data, q: tot ? Q_T : Q_B, ans: ans(k, "π"), wrong: [ans(tot ? R * l : R * (R + l), "π"), ans(2 * R * l, "π"), ans(R * R * l, "π")],
        work: w0 + (tot ? eq(ST, "π·" + R + "·(" + R + " + " + l + ")", k + PI) : eq(SB, "π·" + R + "·" + l, k + PI))};
    }
  },
  {
    id: "tets", lvl: 1, parent: "lpyr", name: "Дұрыс тетраэдрдің беті", kind: "tets", cardStep: 2,
    f: eq(ST, n2(a_) + sq("3")), f2: "биіктігі: " + eq(h_, fr(a_ + sq("6"), "3")),
    why: "Дұрыс тетраэдрдің 4 жағы — қабырғасы a тең қабырғалы үшбұрыштар, әрқайсысының ауданы a²√3/4.",
    steps: [
      {t: "Дұрыс тетраэдр — барлық 6 қыры тең (" + a_ + ") үшбұрышты пирамида. Оның 4 жағы бар.", m: ""},
      {t: "Бетін жайсақ — 4 бірдей тең қабырғалы үшбұрыш.", m: "", th: "unroll"},
      {t: "Бір жағының ауданы:", m: eq(SJ, fr(n2(a_) + sq("3"), "4")), th: "equi"},
      {t: "Төрт жағын қосамыз.", m: eq(ST, "4" + DOT + fr(n2(a_) + sq("3"), "4"), n2(a_) + sq("3")), th: "add"}
    ],
    ex: {q: "Дұрыс тетраэдрдің қыры 4. Толық бетінің ауданы қанша?", a: eq(ST, n2("4") + sq("3"), "16" + sq("3"))},
    wrongs: [eq(ST, fr(n2(a_) + sq("3"), "4")), eq(ST, "4" + n2(a_)), eq(ST, "3" + n2(a_) + sq("3")), eq(ST, n2(a_) + sq("2"))],
    gen(){
      const r = Math.random();
      if(r < .55){
        const a = rnd(2, 10);
        return {labels: {a}, step: 1, data: `${a_} = ${a}`, q: Q_T, ans: ans(a * a, "√3"), wrong: [ans(4 * a * a, "√3"), ans(a * a), ans(3 * a * a, "√3")], work: eq(ST, n2(a) + sq("3"), fmtAns(ans(a * a, "√3")))};
      }
      if(r < .78){
        const m = rnd(2, 6);
        return {labels: {a: ""}, step: 1, data: `бір жағының ауданы ${fmtAns(ans(m * m, "√3"))}`, q: Q_T, ans: ans(4 * m * m, "√3"), wrong: [ans(m * m, "√3"), ans(3 * m * m, "√3"), ans(16 * m * m, "√3")], work: eq(ST, "4·" + fmtAns(ans(m * m, "√3")), fmtAns(ans(4 * m * m, "√3")))};
      }
      const a = rnd(2, 9);
      return {labels: {a: "?"}, step: 1, data: `толық бетінің ауданы ${fmtAns(ans(a * a, "√3"))}`, q: "Тетраэдрдің қырын табыңыз.", ans: ans(a), wrong: [ans(a * a), ans(2 * a), ans(a + 1)], work: eq(n2(a_) + sq("3"), fmtAns(ans(a * a, "√3"))) + " ⇒ " + eq(a_, a)};
    }
  },
  {
    id: "frps", lvl: 1, parent: "lpyr", name: "Қиық пирамиданың бүйір беті", sub: "дұрыс", kind: "frps", cardStep: 2,
    f: eq(SB, HALF + "(" + P_ + " + " + p_ + ")" + DOT + l_), f2: P_ + ", " + p_ + " — табандарының периметрлері, " + l_ + " — апофема",
    why: "Дұрыс қиық пирамиданың бүйір жақтары — тең теңбүйірлі трапециялар: ½(a + b)·l. Оларды қоссақ, ½(P + p)·l.",
    steps: [
      {t: "Дұрыс қиық пирамиданың табандары — қабырғалары " + a_ + " және " + b_ + " дұрыс көпбұрыштар. Бүйір жағының биіктігі " + l_ + " — апофема.", m: ""},
      {t: "Бір бүйір жағы — табандары " + a_ + ", " + b_ + ", биіктігі " + l_ + " трапеция.", m: eq(SJ, HALF + "(" + a_ + " + " + b_ + ")" + DOT + l_), th: "trap"},
      {t: n_ + " жағын қосамыз: " + eq(n_ + a_, P_) + ", " + eq(n_ + b_, p_) + ".", m: eq(SB, n_ + DOT + HALF + "(" + a_ + " + " + b_ + ")" + l_, HALF + "(" + P_ + " + " + p_ + ")" + DOT + l_), th: "sum"}
    ],
    ex: {q: "Дұрыс төртбұрышты қиық пирамиданың табандарының қабырғалары 8 және 4, апофемасы 5. Бүйір бетінің ауданы қанша?", a: eq(SB, HALF + "(32 + 16)·5", "120")},
    wrongs: [eq(SB, "(" + P_ + " + " + p_ + ")" + DOT + l_), eq(SB, HALF + "(" + P_ + " − " + p_ + ")" + DOT + l_), eq(SB, HALF + DOT + P_ + DOT + l_), eq(SB, HALF + "(" + P_ + " + " + p_ + ")" + DOT + h_)],
    gen(){
      if(Math.random() < .65){
        let n, a, b, l;
        do { n = pick([3, 4, 6]); b = rnd(1, 6); a = b + rnd(1, 6); l = rnd(2, 9); } while((n * (a + b) * l) % 2);
        const k = n * (a + b) * l / 2;
        return {labels: {n, a, b, l}, step: 1, data: `дұрыс ${NW[n]} қиық пирамида, ${a_} = ${a}, ${b_} = ${b}, апофемасы ${l_} = ${l}`, q: Q_B,
          ans: ans(k), wrong: [ans(2 * k), ans((a + b) * l), ans(k + l)], work: eq(P_, n * a) + ", " + eq(p_, n * b) + "; " + eq(SB, HALF + "(" + n * a + " + " + n * b + ")·" + l, k)};
      }
      const [x, h, l] = pick(TRI.slice(0, 6)), b = rnd(1, 6), a = b + 2 * x, k = 2 * (a + b) * l;
      return {labels: {n: 4, a, b, h}, step: 1, data: `дұрыс төртбұрышты қиық пирамида, ${a_} = ${a}, ${b_} = ${b}, биіктігі ${h_} = ${h}`, q: Q_B,
        ans: ans(k), wrong: [ans(2 * (a + b) * h), ans(4 * (a + b) * l), ans(k + a * a)],
        work: eq(l_, sq(n2(h) + " + " + n2(fr(a + " − " + b, "2"))), l) + "; " + eq(SB, HALF + "(" + 4 * a + " + " + 4 * b + ")·" + l, k)};
    }
  },
  {
    id: "bdiag", lvl: 2, parent: "boxs", name: "Параллелепипедтің диагоналі", sub: "тікбұрышты", kind: "bdiag", cardStep: 4,
    f: eq(n2(d_), n2(a_) + " + " + n2(b_) + " + " + n2(c_)), f2: "куб: " + eq(d_, a_ + sq("3")),
    why: "Пифагор теоремасы екі рет: табанында d₁² = a² + b², сосын тік үшбұрышта d² = d₁² + c².",
    steps: [
      {t: "Тікбұрышты параллелепипедтің өлшемдері " + a_ + ", " + b_ + ", " + c_ + ". " + d_ + " — оның диагоналі.", m: ""},
      {t: "Табанының диагоналі " + D1 + " — катеттері " + a_ + " мен " + b_ + " тік үшбұрыштың гипотенузасы.", m: eq(n2(D1), n2(a_) + " + " + n2(b_)), th: "pyth"},
      {t: "Бүйір қыры " + c_ + " табанға перпендикуляр, сондықтан " + D1 + ", " + c_ + " және " + d_ + " тік үшбұрыш құрайды.", m: eq(n2(d_), n2(D1) + " + " + n2(c_)), th: "pyth"},
      {t: n2(D1) + " орнына қоямыз. Кубта " + eq(a_, b_, c_) + ", сондықтан " + eq(n2(d_), "3" + n2(a_)) + ".", m: eq(n2(d_), n2(a_) + " + " + n2(b_) + " + " + n2(c_)), th: "sub"}
    ],
    ex: {q: "Параллелепипедтің өлшемдері 2, 3 және 6. Диагоналі қанша?", a: eq(d_, sq("4 + 9 + 36"), sq("49"), "7")},
    wrongs: [eq(n2(d_), n2(a_) + " + " + n2(b_)), eq(d_, a_ + " + " + b_ + " + " + c_), eq(n2(d_), a_ + b_ + c_), eq(n2(d_), "2(" + n2(a_) + " + " + n2(b_) + " + " + n2(c_) + ")")],
    gen(){
      const DG = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15], [1, 12, 12, 17], [8, 9, 12, 17], [6, 10, 15, 19]];
      const r = Math.random();
      if(r < .7){
        const t = pick(DG), [a, b, c] = shuffle(t.slice(0, 3)), d = t[3];
        if(r < .45) return {labels: {a, b, c, d: "?"}, step: 1, data: `${a_} = ${a}, ${b_} = ${b}, ${c_} = ${c}`, q: "Диагоналін табыңыз.",
          ans: ans(d), wrong: [ans(a + b + c), ans(d * d), ans(d + 1)], work: eq(d_, sq(n2(a) + " + " + n2(b) + " + " + n2(c)), sq(d * d), d)};
        return {labels: {a, b, c: "?", d}, step: 1, data: `${d_} = ${d}, ${a_} = ${a}, ${b_} = ${b}`, q: "Үшінші өлшемін (" + c_ + ") табыңыз.",
          ans: ans(c), wrong: [ans(d - a - b > 0 ? d - a - b : c + 2), ans(c * c), ans(c + 1)], work: eq(n2(c_), n2(d) + " − " + n2(a) + " − " + n2(b), c * c) + " ⇒ " + eq(c_, c)};
      }
      const a = rnd(2, 9);
      if(r < .85) return {labels: {a, b: "", c: "", d: "?", cube: 1}, step: 1, data: `кубтың қыры ${a_} = ${a}`, q: "Диагоналін табыңыз.",
        ans: ans(a, "√3"), wrong: [ans(3 * a), ans(3 * a, "√3"), ans(a + 1, "√3")], work: eq(d_, a + sq("3"))};
      return {labels: {a: "?", b: "", c: "", d: fmtAns(ans(a, "√3")).replace(/<[^>]+>/g, ""), cube: 1}, step: 1, data: `кубтың диагоналі ${d_} = ${fmtAns(ans(a, "√3"))}`, q: "Кубтың қырын табыңыз.",
        ans: ans(a), wrong: [ans(3 * a), ans(a * a), ans(a + 1)], work: eq(a_ + sq("3"), a + sq("3")) + " ⇒ " + eq(a_, a)};
    }
  },
  {
    id: "sphs", lvl: 2, parent: "cyls", name: "Сфераның ауданы", kind: "sphs", cardStep: 3,
    f: eq(S, "4" + PI + n2(R_)), f2: "шар сегментінің сфералық беті: " + eq(S, TP + R_ + h_),
    why: "Архимед: сфераның ауданы оған сырттай сызылған цилиндрдің бүйір бетіне тең. Цилиндрдің радиусы R, биіктігі 2R: 2πR·2R = 4πR².",
    steps: [
      {t: "Сфераның радиусы " + R_ + ".", m: ""},
      {t: "Сфераға сырттай цилиндр сызамыз: радиусы " + R_ + ", биіктігі 2" + R_ + ".", m: eq(SB, TP + R_ + DOT + "2" + R_)},
      {t: "Архимед: екі параллель жазықтық сферадан да, цилиндрден де ауданы бірдей белдеу қияды. Белдеудің биіктігі " + h_ + " болса, ауданы — " + TP + R_ + h_ + ".", m: eq(sb("S", "белдеу"), TP + R_ + h_), th: "arch"},
      {t: "Бүкіл сфера — цилиндрдің бүкіл бүйір беті: " + eq(h_, "2" + R_) + ".", m: eq(S, TP + R_ + DOT + "2" + R_, "4" + PI + n2(R_)), th: "sub"}
    ],
    ex: {q: "Шардың диаметрі 6. Сферасының ауданы қанша?", a: eq(R_, "3") + "; " + eq(S, "4π·9", "36π")},
    wrongs: [eq(S, PI + n2(R_)), eq(S, fr("4", "3") + PI + n2(R_)), eq(S, "2" + PI + n2(R_)), eq(S, "4" + PI + R_)],
    gen(){
      const r = Math.random();
      if(r < .35){ const R = rnd(1, 10); return {labels: {R}, step: 1, data: `${R_} = ${R}`, q: "Сфераның ауданын табыңыз.", ans: ans(4 * R * R, "π"), wrong: [ans(R * R, "π"), ans(2 * R * R, "π"), ans(4 * R, "π")], work: eq(S, "4π·" + n2(R), 4 * R * R + PI)}; }
      if(r < .55){ const R = rnd(1, 8); return {labels: {R: ""}, step: 1, data: `шардың диаметрі ${d_} = ${2 * R}`, q: "Сфераның ауданын табыңыз.", ans: ans(4 * R * R, "π"), wrong: [ans(16 * R * R, "π"), ans(R * R, "π"), ans(8 * R, "π")], work: eq(R_, R) + "; " + eq(S, "4π·" + n2(R), 4 * R * R + PI)}; }
      if(r < .7){ const R = rnd(2, 9); return {labels: {R: ""}, step: 1, data: `шардың үлкен дөңгелегінің ауданы ${fmtAns(ans(R * R, "π"))}`, q: "Сфераның ауданын табыңыз.", ans: ans(4 * R * R, "π"), wrong: [ans(2 * R * R, "π"), ans(R * R, "π"), ans(8 * R * R, "π")], work: eq(PI + n2(R_), fmtAns(ans(R * R, "π"))) + "; " + eq(S, "4·" + fmtAns(ans(R * R, "π")), 4 * R * R + PI)}; }
      if(r < .85){ const R = rnd(1, 9); return {labels: {R: "?"}, step: 1, data: `сфераның ауданы ${4 * R * R}π`, q: "Шардың радиусын табыңыз.", ans: ans(R), wrong: [ans(R * R), ans(2 * R), ans(R + 1)], work: eq(n2(R_), fr(4 * R * R, "4"), R * R) + " ⇒ " + eq(R_, R)}; }
      const R = rnd(2, 9), h = rnd(1, 2 * R - 1);
      return {labels: {R}, step: 1, data: `${R_} = ${R}, сегменттің биіктігі ${h_} = ${h}`, q: "Шар сегментінің сфералық бетінің ауданын табыңыз.", ans: ans(2 * R * h, "π"), wrong: [ans(R * h, "π"), ans(4 * R * h, "π"), ans(4 * R * R, "π")], work: eq(S, "2π·" + R + "·" + h, 2 * R * h + PI)};
    }
  },
  {
    id: "frs", lvl: 2, parent: "frps", name: "Қиық конустың беті", kind: "frs", cardStep: 3,
    f: eq(SB, PI + "(" + R_ + " + " + r_ + ")" + l_), f2: eq(ST, PI + "(" + n2(R_) + " + " + n2(r_) + " + (" + R_ + " + " + r_ + ")" + l_ + ")"),
    why: "Қиық конус — табандары дөңгелек «қиық пирамида»: ½(P + p)·l, мұнда P = 2πR, p = 2πr.",
    steps: [
      {t: "Қиық конустың табандарының радиустары " + R_ + " және " + r_ + ", жасаушысы " + l_ + ".", m: ""},
      {t: "Оған қабырғалары өте көп дұрыс қиық пирамида іштей сызамыз: табандарының периметрлері шеңберлерге жуықтайды.", m: eq(P_, TP + R_) + ",&nbsp; " + eq(p_, TP + r_), th: "lim"},
      {t: "Қиық пирамиданың формуласына қоямыз.", m: eq(SB, HALF + "(" + TP + R_ + " + " + TP + r_ + ")" + DOT + l_, PI + "(" + R_ + " + " + r_ + ")" + l_), th: "sub"},
      {t: "Толық бетіне екі табанның дөңгелегін қосамыз.", m: eq(ST, PI + n2(R_) + " + " + PI + n2(r_) + " + " + PI + "(" + R_ + " + " + r_ + ")" + l_), th: "add"}
    ],
    ex: {q: "Қиық конустың радиустары 5 және 2, жасаушысы 4. Бүйір бетінің ауданы қанша?", a: eq(SB, "π(5 + 2)·4", "28π")},
    wrongs: [eq(SB, PI + "(" + R_ + " − " + r_ + ")" + l_), eq(SB, TP + "(" + R_ + " + " + r_ + ")" + l_), eq(SB, PI + R_ + r_ + l_), eq(SB, PI + "(" + R_ + " + " + r_ + ")" + h_)],
    gen(){
      const tot = Math.random() < .3;
      let R, r, l, data, lb, w0 = "";
      if(Math.random() < .6){ r = rnd(1, 6); R = r + rnd(1, 6); l = rnd(2, 10); data = `${R_} = ${R}, ${r_} = ${r}, ${l_} = ${l}`; lb = {R, r, l}; }
      else { const [x, h, ll] = pick(TRI.slice(0, 6)); r = rnd(1, 6); R = r + x; l = ll; data = `${R_} = ${R}, ${r_} = ${r}, биіктігі ${h_} = ${h}`; lb = {R, r, h, l: ""}; w0 = eq(l_, sq(n2(h) + " + " + n2("(" + R + " − " + r + ")")), l) + "; "; }
      const k = tot ? R * R + r * r + (R + r) * l : (R + r) * l;
      return {labels: lb, step: 1, data, q: tot ? Q_T : Q_B, ans: ans(k, "π"), wrong: [ans(tot ? (R + r) * l : k + R * R, "π"), ans((R - r) * l || k + 2, "π"), ans(2 * (R + r) * l, "π")],
        work: w0 + (tot ? eq(ST, "π(" + n2(R) + " + " + n2(r) + " + " + (R + r) + "·" + l + ")", k + PI) : eq(SB, "π(" + R + " + " + r + ")·" + l, k + PI))};
    }
  }
];

/* ---------- «Өзің байқап көр»: интерактивтер (формулаға id бойынша қосылады) ---------- */
const pn = s => `<span class="pn">${s}</span>`;
const ANG5 = [54, 126, 198, 270, 342], angN = n => n === 5 ? ANG5 : ANGS[n];
const dimV = (x, y1, y2, s) => path(`M${f2(x - 4)} ${f2(y1)} H${f2(x + 4)} M${f2(x)} ${f2(y1)} V${f2(y2)} M${f2(x - 4)} ${f2(y2)} H${f2(x + 4)}`, "mk") + labAt([x - 8, (y1 + y2) / 2], s, {a: "end", sm: true});
/* x0, y0 бұрышынан w × h тіктөртбұрыш */
const rectP = (x0, y0, w, h, cls) => poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], cls);
/* жазба жолағы: n бөлік, әрқайсысы f(i) → көпбұрыш; түстері кезектеседі */
const alt = i => i % 2 ? "sh2" : "sh";
/* қораптың 12 қыры (белгі қиюға тиіс емес кесінділер) және қосымша кесінділер */
const bxCx = (at, a, b, c, more = []) => { const V = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]], segs = more.slice();
  for(let i = 0; i < 4; i++){ const P0 = V[i], P1 = V[(i + 1) % 4]; segs.push([at(...P0), at(...P1)], [at(P0[0], P0[1], c), at(P1[0], P1[1], c)], [at(...P0), at(P0[0], P0[1], c)]); }
  return {segs, boxes: []}; };
const PLAY = {
  lprism: {
    hint: "Табанның қабырға санын (" + n_ + ") және биіктікті өзгертіп көр: бүйір беті жайылғанда ұзындығы " + P_ + ", ені " + h_ + " тіктөртбұрыш болады (" + a_ + " = 2).",
    p: {n: 4, h: 3}, sl: [{k: "n", min: 3, max: 6, lab: "n"}, {k: "h", min: 1, max: 4, lab: "h"}],
    draw: p => { const u = 18, P0 = p.n * 2, x0 = 150 - P0 * u / 2, y1 = 182, y0 = y1 - p.h * u, rx = 1 / Math.sin(Math.PI / p.n) * 16, pr = prismN(angN(p.n), [150, 96 - (4 - p.h) * 4], rx, rx * .3, p.h * 15);
      let g = pr.g;
      for(let i = 0; i < p.n; i++) g += rectP(x0 + i * 2 * u, y0, 2 * u, p.h * u, alt(i));
      return g + labH(150, y1 + 14, "P" + UP(" = " + P0)) + dimV(x0 - 6, y0, y1, p.h) + labAt([x0 + u, y0 - 9], "2", {sm: true}); },
    out: p => eq(SB, P_ + DOT + h_, (p.n * 2) + "·" + p.h, p.n * 2 * p.h) + pn(`${p.n} тіктөртбұрыш, әрқайсысы 2·${p.h}`)
  },
  lpyr: {
    hint: "Табанның қабырға санын (" + n_ + ") және апофеманы (" + l_ + ") өзгертіп көр: бүйір беті — табаны " + a_ + ", биіктігі " + l_ + " болатын " + n_ + " үшбұрыш (" + a_ + " = 2).",
    p: {n: 4, l: 3}, sl: [{k: "n", min: 3, max: 6, lab: "n"}, {k: "l", min: 1, max: 4, lab: "l"}],
    draw: p => { const u = 18, w = 2 * u, H = p.l * u, x0 = 150 - p.n * w / 2, yb = 182, rx = 1 / Math.sin(Math.PI / p.n) * 13, ap = Math.sqrt(Math.max(.2, p.l * p.l - (1 / Math.tan(Math.PI / p.n)) ** 2)) * 13;
      let g = pyrN(angN(p.n), [150, 84], rx, rx * .3, [150, 84 - Math.max(ap, 14)]).g;
      for(let i = 0; i < p.n; i++){ const A = [x0 + i * w, yb], B = [A[0] + w, yb], T = [A[0] + w / 2, yb - H]; g += poly([A, B, T], alt(i)); }
      const T0 = [x0 + w / 2, yb - H];
      /* l — бірінші үшбұрыштың сол жағындағы өлшем сызығымен (үшбұрыштың ішінде орын аз) */
      const xd = x0 - 8, dim = path(`M${f2(xd - 4)} ${f2(yb - H)} H${f2(xd + 4)} M${f2(xd)} ${f2(yb - H)} V${f2(yb)} M${f2(xd - 4)} ${f2(yb)} H${f2(xd + 4)}`, "mk");
      return g + seg(T0, [T0[0], yb], "dash") + dim + labAt([xd - 7, yb - H / 2], p.l, {sm: true, a: "end"}) + labH(150, yb + 14, "P" + UP(" = " + 2 * p.n)); },
    out: p => eq(SB, HALF + DOT + P_ + DOT + l_, HALF + "·" + 2 * p.n + "·" + p.l, p.n * p.l) + pn(`${p.n} үшбұрыш, әрқайсысы ${HALF}·2·${p.l} = ${p.l}`)
  },
  boxs: {
    hint: "Қырларын өзгертіп көр: жазбада үш жұп тең тіктөртбұрыш бар — " + a_ + b_ + ", " + b_ + c_ + ", " + a_ + c_ + ".",
    p: {a: 4, b: 2, c: 3}, sl: [{k: "a", min: 1, max: 4, lab: "a"}, {k: "b", min: 1, max: 4, lab: "b"}, {k: "c", min: 1, max: 4, lab: "c"}],
    draw: p => { const u = 14, W = 2 * (p.a + p.b) * u, Hh = (p.c + 2 * p.b) * u, x0 = 150 - W / 2, y0 = 100 - Hh / 2, yc = y0 + p.b * u, a = p.a * u, b = p.b * u, c = p.c * u;
      let g = rectP(x0, y0, a, b, "hl") + rectP(x0, yc + c, a, b, "hl");
      [[a, "sh"], [b, "sh2"], [a, "sh"], [b, "sh2"]].reduce((x, [w, cl]) => { g += rectP(x, yc, w, c, cl); return x + w; }, x0);
      /* жақтың өлшемі — жақ жеткілікті үлкен болса ғана */
      const fl = (x, y, w, h, s) => w >= 26 && h >= 14 ? labH(f2(x), f2(y + 4), UP(s)) : "";
      return g + fl(x0 + a / 2, yc + c / 2, a, c, `${p.a}·${p.c}`) + fl(x0 + a + b / 2, yc + c / 2, b, c, `${p.b}·${p.c}`) + fl(x0 + a / 2, y0 + b / 2, a, b, `${p.a}·${p.b}`); },
    out: p => eq(ST, "2(" + `${p.a}·${p.b} + ${p.b}·${p.c} + ${p.a}·${p.c}` + ")", 2 * (p.a * p.b + p.b * p.c + p.a * p.c))
  },
  cyls: {
    hint: "Радиус пен биіктікті өзгертіп көр: бүйір беті жайылғанда ұзындығы " + TP + R_ + " (шеңбердің ұзындығы), ені " + h_ + " тіктөртбұрыш болады.",
    p: {R: 2, h: 3}, sl: [{k: "R", min: 1, max: 3, lab: "R"}, {k: "h", min: 1, max: 4, lab: "h"}],
    draw: p => { const u = 12, W = 2 * Math.PI * p.R * u, H = p.h * u, x0 = 150 - W / 2, y1 = 182, y0 = y1 - H, rx = p.R * u, ry = rx * .3, yb = 92, yt = yb - H;
      let g = cylBody(150, yt, yb, rx, ry, "sh2") + halfE([150, yb], rx, ry, false, "dash") + ell([150, yt], rx, ry, "hl") + seg([150, yt], [150 + rx, yt], "ln") + dotAt([150, yt]);
      g += rectP(x0, y0, W, H, "sh2");
      return g + labH(150, y1 + 15, UP(2 * p.R + "π"), {}) + dimV(x0 - 6, y0, y1, p.h) + labAt([150 + rx + 8, yt], p.R, {sm: true, a: "start"}); },
    out: p => eq(SB, TP + R_ + DOT + h_, "2π·" + p.R + "·" + p.h, piFr(2 * p.R * p.h)) + " " + approx(2 * Math.PI * p.R * p.h, 1)
  },
  cones: {
    hint: "Табанның радиусын өзгертіп көр: бүйір беті жайылғанда радиусы " + l_ + " сектор болады, доғасы — " + TP + R_ + ". Ауданы " + PI + R_ + l_ + " (" + l_ + " = 5).",
    p: {R: 3}, sl: [{k: "R", min: 1, max: 4, lab: "R"}],
    draw: p => { const u = 13, l = 5 * u, al = 360 * p.R / 5, O = [212, 100], A = polar(O, l, -90 - al / 2), B = polar(O, l, -90 + al / 2), rx = p.R * u, ry = rx * .3, yb = 140, Tp = [70, yb - Math.sqrt(25 - p.R * p.R) * u];
      let g = coneBody(70, yb, rx, ry, Tp, "sh2") + halfE([70, yb], rx, ry, false, "dash") + edgeLab(Tp, [70 + rx, yb], [70, yb], "5", {sm: true}, 10);
      g += path(`M${P([O])} L${P([A])} A${l} ${l} 0 ${al > 180 ? 1 : 0} 1 ${P([B])} Z`, "sh2") + `<g class="an k">${path(`M${P([polar(O, 14, -90 - al / 2)])} A14 14 0 ${al > 180 ? 1 : 0} 1 ${P([polar(O, 14, -90 + al / 2)])}`, "aa")}</g>`;
      return g + dotAt(O) + edgeLab(O, B, A, "5", {sm: true}, 10) + labAt(polar(O, 28, -90), fdeg(al), {sm: true}); },
    out: p => eq(SB, PI + "·" + p.R + "·5", piFr(5 * p.R)) + " " + approx(5 * Math.PI * p.R, 1) + pn(`сектордың бұрышы 360°·${fr(p.R, "5")} = ${fdeg(72 * p.R)}`)
  },
  tets: {
    hint: "Қырын өзгертіп көр: тетраэдрдің жазбасы — қабырғасы 2" + a_ + " үлкен үшбұрыш, ол 4 тең үшбұрышқа бөлінеді.",
    p: {a: 4}, sl: [{k: "a", min: 2, max: 6, lab: "a"}],
    draw: p => { const s = p.a * 14, yb = 100 + s * Math.sqrt(3) / 2, A = [150 - s, yb], B = [150 + s, yb], C = [150, yb - 2 * s * Math.sqrt(3) / 2], [Ma, Mb, Mc] = [mid2(B, C), mid2(C, A), mid2(A, B)];
      return poly([A, Mc, Mb], "sh") + poly([Mc, B, Ma], "sh") + poly([Mb, Ma, C], "sh") + poly([Ma, Mb, Mc], "sh2") + labAt(add(mid2(A, Mc), [0, 13]), p.a, {sm: true}); },
    out: p => { const k = p.a * p.a; return eq(ST, "4·" + fr(sup(p.a, 2) + "√3", "4"), k + "√3") + " " + approx(k * Math.sqrt(3), 1); }
  },
  frps: {
    hint: "Жоғарғы табанның қабырғасын (" + b_ + ") өзгертіп көр: трапецияларды кезекпен төңкеріп қойсақ, табаны " + fr(P_ + " + " + p_, "2") + ", биіктігі " + l_ + " параллелограмм шығады (" + a_ + " = 4, " + l_ + " = 3).",
    p: {b: 2}, sl: [{k: "b", min: 0, max: 4, step: .5, lab: "b"}],
    draw: p => { const u = 15, a = 4 * u, b = p.b * u, H = 3 * u, yb = 178, yt = yb - H, x0 = 150 - (a + b);
      let g = frustN(ANGS[4], [150, 92], 34, 10, p.b / 4, 44).g;
      for(let i = 0; i < 4; i++){ const x = x0 + i * (a + b) / 2, up = i % 2 === 0;
        g += poly(up ? [[x, yb], [x + a, yb], [x + (a + b) / 2, yt], [x + (a - b) / 2, yt]] : [[x + (a - b) / 2, yb], [x + (a + b) / 2, yb], [x + a, yt], [x, yt]], alt(i)); }
      return g + dimV(x0 - 6, yt, yb, "3") + labAt([x0 + a / 2, yb + 12], "4", {sm: true}) + (p.b ? labAt([x0 + a / 2, yt - 8], fnum(p.b), {sm: true}) : ""); },
    out: p => eq(SB, HALF + "·(16 + " + fnum(4 * p.b) + ")·3", fnum((16 + 4 * p.b) * 1.5)) + pn(p.b === 0 ? "пирамида: " + HALF + DOT + P_ + DOT + l_ : p.b === 4 ? "призма: " + P_ + DOT + l_ : eq(P_, "16") + ", " + eq(p_, fnum(4 * p.b)))
  },
  bdiag: {
    hint: "Қырларын өзгертіп көр: алдымен табанның диагоналі " + eq(sup(sb("d", "1"), 2), sup(a_, 2) + " + " + sup(b_, 2)) + ", сосын тағы бір Пифагор — " + c_ + " қырымен.",
    p: {a: 4, b: 3, c: 2}, sl: [{k: "a", min: 1, max: 6, lab: "a"}, {k: "b", min: 1, max: 4, lab: "b"}, {k: "c", min: 1, max: 5, lab: "c"}],
    draw: p => { const {g, at} = cubesG(p.a, p.b, p.c, 20, 96, false), O = at(0, 0, 0), F = at(p.a, p.b, 0), T = at(p.a, p.b, p.c);
      let s = g + poly([O, F, T], "sh3", {style: "stroke:none"}) + seg(O, F, "ln i") + seg(F, T, "ln") + seg(O, T, "ln o w") + ra(F, unit2(F, O), unit2(F, T), null, 7);
      return s + labAt(add(mid2(at(0, 0, 0), at(p.a, 0, 0)), [0, 14]), p.a, {sm: true}) + labAt(add(mid2(at(p.a, 0, 0), at(p.a, p.b, 0)), [12, 6]), p.b, {sm: true, a: "start"}) + labAt(add(mid2(F, T), [8, 0]), p.c, {sm: true, a: "start"}) + placeLab(mid2(O, T), "d", bxCx(at, p.a, p.b, p.c, [[O, F], [F, T], [O, T]]), "nw n w ne"); },
    out: p => { const d2 = p.a ** 2 + p.b ** 2 + p.c ** 2; return eq(sup(d_, 2), `${sup(p.a, 2)} + ${sup(p.b, 2)} + ${sup(p.c, 2)}`, d2) + ",&nbsp; " + d_ + " " + approx(Math.sqrt(d2), 2); }
  },
  sphs: {
    hint: "Радиусты өзгертіп көр: сфераның ауданы оған сырттай сызылған цилиндрдің бүйір бетіне тең: " + eq(TP + R_ + DOT + "2" + R_, "4" + PI + sup(R_, 2)) + " (Архимед).",
    p: {R: 3}, sl: [{k: "R", min: 2, max: 5, lab: "R"}],
    draw: p => { const r = p.R * 16, O = [150, 100], ry = r * .26, Q = polar(O, r, -25);
      let g = cylBody(150, O[1] - r, O[1] + r, r, ry, "sh2") + ell([150, O[1] - r], r, ry, "shl") + `<circle cx="150" cy="100" r="${r}" class="sh"/>`;
      g += halfE(O, r, ry, true, "ln") + halfE(O, r, ry, false, "dash") + seg(O, Q, "ln") + dotAt(O);
      const cx = {segs: [...ringSegs(O, r, 40), ...ellSegs(O, r, ry), ...ellSegs([150, O[1] - r], r, ry), [O, Q]], boxes: [dotBox(O)]};
      return g + placeLab(mid2(O, Q), p.R, cx, "s n se ne", {n: true}); },
    out: p => eq(S, "4" + PI + "·" + sup(p.R, 2), piFr(4 * p.R * p.R)) + " " + approx(4 * Math.PI * p.R * p.R, 1) + pn(`цилиндрдің бүйір беті 2π·${p.R}·${2 * p.R} = ${piFr(4 * p.R * p.R)}`)
  },
  frs: {
    hint: "Жоғарғы табанның радиусын (" + r_ + ") өзгертіп көр: " + r_ + " = 0 болса — конус (" + PI + R_ + l_ + "), " + r_ + " = " + R_ + " болса — цилиндр (" + TP + R_ + h_ + ") (" + R_ + " = 4, " + h_ + " = 3).",
    p: {r: 1}, sl: [{k: "r", min: 0, max: 4, step: .5, lab: "r"}],
    draw: p => { const u = 22, R = 4 * u, ry = R * .26, yb = 166, yt = yb - 3 * u, r = p.r * u, ryt = r * .26, l = Math.hypot(3, 4 - p.r);
      let g = frBody(150, yb, R, ry, yt, r, ryt, "sh2") + halfE([150, yb], R, ry, false, "dash") + (r ? ell([150, yt], r, ryt, "hl") : "");
      g += seg([150, yt], [150, yb], "dash") + dotAt([150, yb]) + dotAt([150, yt]) + seg([150 + r, yt], [150 + R, yb], "ln o w");
      return g + seg([150, yb], [150 + R, yb], "ln") + labAt([150 + R / 2, yb - 9], "4", {sm: true}) + (r ? labAt([150 + r / 2, yt - ryt - 8], fnum(p.r), {sm: true}) : "") + labAt(add(mid2([150 + r, yt], [150 + R, yb]), [12, -2]), "l", {sm: true, a: "start"}) + labAt([144, (yt + yb) / 2], "3", {sm: true, a: "end"}); },
    out: p => { const l = Math.hypot(3, 4 - p.r);
      return eq(l_, sq("9 + " + sup("(4 − " + fnum(p.r) + ")", 2))) + " " + approx(l, 2) + ",&nbsp; " + eq(SB, PI + "·(4 + " + fnum(p.r) + ")·" + l_) + " " + approx(Math.PI * (4 + p.r) * l, 1) + pn(p.r === 0 ? "конус: " + PI + "·4·5 = 20π" : p.r === 4 ? "цилиндр: 2π·4·3 = 24π" : ""); }
  }
};
for(const f of SURF_F) if(PLAY[f.id] && !f.play) f.play = PLAY[f.id];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 9h6v6H3zM9 9h6v6H9zM15 9h6v6h-6zM9 3h6v6M9 15v6h6v-6" fill="currentColor" fill-opacity=".15"/></svg>`;
TOPICS.push({id: "surf", name: "Бет ауданы", icon: ICON, eyebrow: "Стереометрия · Бет ауданы", sym: "", F: SURF_F,
   lead: n => `${n} формула екі түбірден — призма мен пирамиданың бүйір бетінен шығады. Әдіс біреу: бетті қиып, жазықтыққа жаямыз.`,
   ask: "Формуласы қандай?", qPick: "Бұл есепке қай формула керек?", qFind: "Табыңыз.",
   root: "lprism", rootBtn: "Призмадан бастау",
   ABL: {lprism: "Призмадан", lpyr: "Пирамидадан", boxs: "Параллелепипедтен", cyls: "Цилиндрден", frps: "Қиық пирамидадан"},
   LVL: ["Екі түбір", "Призма мен пирамидадан шығады", "Параллелепипед, цилиндр, қиық пирамидадан"]});
}
