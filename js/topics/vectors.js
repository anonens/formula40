"use strict";
/* =====================================================================
   ТАҚЫРЫП: ВЕКТОРЛАР ЖӘНЕ КООРДИНАТАЛАР — 9 формула, бір түбір: вектордың координаталары.
     координаталар → ұзындық → арақашықтық → шеңбердің теңдеуі
                   → кесіндінің ортасы
                   → скаляр көбейтінді → векторлардың арасындағы бұрыш
                                       → перпендикулярлық → түзулердің перпендикулярлығы
   ===================================================================== */
{
const x_ = v("x"), y_ = v("y"), z_ = v("z"), k_ = v("k"), R_ = v("R"), ph = v("φ"), ca = v("a"), cb = v("b");
const a_ = vv("a"), b_ = vv("b"), AB_ = vv("AB");
const X1 = sb("x", "1"), X2 = sb("x", "2"), Y1 = sb("y", "1"), Y2 = sb("y", "2"), Z1 = sb("z", "1"), Z2 = sb("z", "2"), K1 = sb("k", "1"), K2 = sb("k", "2");
const n2 = x => sup(x, 2), COS = fn("cos") + " ";
const pt = (...c) => "(" + c.map(nm).join("; ") + ")";             /* (2; −3) */
const mn = x => x < 0 ? "(" + nm(x) + ")" : String(x);            /* 3 − (−2) */
const fs = x => fnum(x).replace("-", "−");                        /* −2,5 */
const tsub = (x, s) => `${x}<tspan baseline-shift="sub" font-size="72%">${s}</tspan>`;
const ssum = a => a.reduce((t, x) => t + x, 0);
const signs = t => t.map(x => Math.random() < .5 ? -x : x);
const nz0 = (a, b) => { let t = 0; while(!t) t = rnd(a, b); return t; };
/* (x − a)²; a = 0 болса — жай x² */
const sqT = (s, c) => c ? n2("(" + s + sgn(-c) + ")") : n2(s);
const circ = (O, R, cls = "ring0", o) => `<circle cx="${+O[0].toFixed(2)}" cy="${+O[1].toFixed(2)}" r="${+R.toFixed(2)}" class="${cls}"${attrs(o)}/>`;
const dotC = (p, o) => `<circle cx="${+p[0].toFixed(2)}" cy="${+p[1].toFixed(2)}" r="3.4" class="dot o"${attrs(o)}/>`;
/* нүктенің белгісі: әріптер курсив, сандар тік — «A(2; −3)» */
const ch = s => esc(s).replace(/[−-]?\d+(?:[.,]\d+)?/g, d => UP(d.replace("-", "−")));
const cl = (x, y, s, o = {}) => !s ? "" : labH(+x.toFixed(1), +y.toFixed(1), ch(s), o);
/* белгіні бос орынға қою (core.js → placeLab); pref — қалаған жағы */
const clP = (p, s, cx, pref, o) => !s ? "" : placeLab(p, ch(s), cx, pref, o);
/* экрандағы бағыт: (1, 1) → "ne" — оңға және жоғары */
const dk = (hx, vy) => (vy > 0 ? "n" : "s") + (hx > 0 ? "e" : "w");
/* OA векторының белгісі B жатқан жаққа емес, қарсы жаққа қойылады */
const away = (O, A, B) => { const u = unit2(O, A); return u[1] * (B[0] - O[0]) - u[0] * (B[1] - O[1]) > 0 ? -1 : 1; };
function vPos(A, B, side, off = 13){ const M = mid2(A, B), u = unit2(A, B); return [M[0] + u[1] * side * off, M[1] - u[0] * side * off]; }

/* ---------- бүтін жауапқа арналған тізімдер ---------- */
const PY2 = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]];
const PYS = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]];        /* шағындары: сызбаға сыяды */
const T3 = [];                                                      /* a² + b² + c² — толық квадрат */
for(let a = 1; a <= 8; a++) for(let b = a; b <= 10; b++) for(let c = b; c <= 12; c++){ const d = Math.sqrt(a*a + b*b + c*c); if(Number.isInteger(d)) T3.push([a, b, c, d]); }

/* «байқап көр» торы: x −5…5, y −3…3, нүктелер тор түйіндеріне тартылады */
const PG = plane([[-5, -3], [5, 3]], 0);
const snap = (x, y) => [clamp(Math.round((x - PG.O[0]) / PG.u), PG.x0, PG.x1), clamp(Math.round((PG.O[1] - y) / PG.u), PG.y0, PG.y1)];
const nz = p => (p[0] || p[1]) ? p : [1, 0];
const dragPt = (kx, ky, noZero) => ({at: p => PG.G(p[kx], p[ky]), set: (p, x, y) => { let q = snap(x, y); if(noZero) q = nz(q); p[kx] = q[0]; p[ky] = q[1]; }});

/* кеңістік: нүктелер, бас нүкте және осьтер кенепке сыяды. Қайтарады {Q, ax, cx, oLab} — cx: белгілерді қоюға.
   rays: true — vs бас нүктеден шығатын векторлар (бұрыштың доғасы да O-ның жанында), не 3D кесінділер тізімі [[p, q], …];
   осьтердің x, y, z белгілері оларға тимейтін жерге қойылады */
function fit3(vs, axesOn = true, rays = false, box = [42, 22, 262, 178], maxU = 30){
  const ext = [0, 1, 2].map(i => Math.max(1, ...vs.map(w => w[i])) + .9);
  const all = vs.concat([[0, 0, 0]], axesOn ? [[ext[0], 0, 0], [0, ext[1], 0], [0, 0, ext[2]]] : []);
  const Q1 = OBQ([0, 0], 1), pts = all.map(w => Q1(...w));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = box[2] - box[0], H = box[3] - box[1], u = Math.min(W / (x1 - x0), H / (y1 - y0), maxU);
  const O = [box[0] + (W - (x1 - x0) * u) / 2 - x0 * u, box[1] + (H - (y1 - y0) * u) / 2 - y0 * u], Q = OBQ(O, u), o = Q(0, 0, 0);
  const cx = {segs: [], boxes: []};
  let ax = "";
  if(axesOn){
    const tips = [Q(ext[0], 0, 0), Q(0, ext[1], 0), Q(0, 0, ext[2])], defs = [Q(ext[0] + .55, 0, 0), Q(0, ext[1] + .5, 0), Q(0, 0, ext[2] + .45)];
    const avoid = tips.map(T => [o, T]).concat(rays === true ? vs.map(w => [o, Q(...w)]) : rays ? rays.map(([p, q]) => [Q(...p), Q(...q)]) : []);
    ax = axes3(O, u, ...ext, false, false);
    ["x", "y", "z"].forEach((s, k) => {
      const T = tips[k], d = unit2(o, T), n = [-d[1], d[0]], D = defs[k];
      let best = null;
      [D, add(D, n, 10), add(D, n, -10), add(T, d, 20), add(add(T, d, 12), n, 13), add(add(T, d, 12), n, -13), add(D, n, 18), add(D, n, -18)].forEach((p, i) => {
        const b = [p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 9], b2 = [b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4];
        let pen = i * .1 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
        for(const [P, R] of avoid) if(segHitsBox(P, R, b)) pen += 3; else if(rays && segHitsBox(P, R, b2)) pen += 1;
        if(rays === true && Math.hypot(Math.max(b[0] - o[0], 0, o[0] - b[2]), Math.max(b[1] - o[1], 0, o[1] - b[3])) < 26) pen += 3;
        if(!best || pen < best.pen) best = {pen, p, b};
      });
      cx.boxes.push(best.b);
      ax += labAt(best.p, s, {sm: true});
    });
    cx.segs.push(...tips.map(T => [o, T]));
    cx.boxes.push(dotBox(o, 3));
  }
  /* «O» белгісі ең соңында қойылады (oLab), басқа белгілер мен сызықтардан бос жерге */
  return {Q, ax, cx, oLab: c => axesOn ? placeLab(o, "O", c, "nw w n sw ne se s e") : ""};
}
/* қораптың 12 қыры (белгілер оларды қимасын деп) */
const EDGES = [[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]],[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,1,0],[1,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]]];
/* қырдың белгісі (edgeLab сияқты) + орнын cx-ке жазады */
function edgeLabC(P, R, G, s, cx, off = 11){
  const M = mid2(P, R), u = unit2(P, R); let n = [-u[1], u[0]];
  if((M[0] - G[0]) * n[0] + (M[1] - G[1]) * n[1] < 0) n = [-n[0], -n[1]];
  const p = [M[0] + n[0] * off, M[1] + n[1] * off], w = LBW(s);
  cx.boxes.push([p[0] - w / 2, p[1] - 6, p[0] + w / 2, p[1] + 9]);
  return labAt(p, s, {sm: true});
}
/* қораптың диагоналі: қырлары |x|, |y|, |z|. o: axes, nums (қырларының ұзындығы), legs (табанының диагоналі, data-v), A, B */
function diag3(w, o = {}){
  /* сызба масштабсыз: тым жалпақ қорап болмасын деп, ең қысқа қыры ең ұзынының кемі 0,35-іне тең */
  const mx = Math.max(...w.map(Math.abs)), [a, b, c] = w.map(t => Math.max(1, Math.abs(t), .35 * mx)), corners = [];
  for(const i of [0, a]) for(const j of [0, b]) for(const k of [0, c]) corners.push([i, j, k]);
  const F = fit3(corners, o.axes !== false), Q = F.Q, cx = F.cx, O = Q(0, 0, 0), T = Q(a, b, c), D = Q(a, b, 0), C = Q(a / 2, b / 2, c / 2);
  cx.segs.push(...EDGES.map(([p, q]) => [Q(p[0] * a, p[1] * b, p[2] * c), Q(q[0] * a, q[1] * b, q[2] * c)]), [O, T]);
  cx.boxes.push(dotBox(O), dotBox(T));
  let g = F.ax + box3(Q, a, b, c, "ln");
  if(o.legs){ const vo = {"data-v": o.legs}; g += seg(O, D, "ln o w", vo) + seg(D, T, "ln i w", vo) + ra(D, unit2(D, O), unit2(D, T), vo, 7); }
  g += arrow(O, T, "vec") + dotAt(O) + dotAt(T);
  if(o.nums) g += edgeLabC(Q(a, 0, 0), Q(a, b, 0), C, String(Math.abs(w[1])), cx) + edgeLabC(Q(a, 0, 0), Q(a, 0, c), C, String(Math.abs(w[2])), cx) + edgeLabC(Q(0, b, 0), Q(a, b, 0), C, String(Math.abs(w[0])), cx);
  if(o.A) g += clP(O, o.A, cx, "nw w n");
  if(o.B) g += clP(T, o.B, cx, "se e s");
  return g + (o.A ? "" : F.oLab(cx));
}
/* бір нүктеден салынған екі вектор: жазықтықта немесе кеңістікте. cx — белгілерді қоюға (осьтер мен векторлар), oLab — «O» белгісі */
function twoV(a, b){
  let r;
  if(a.length === 3){ const F = fit3([a, b], true, true); r = {g: F.ax, O: F.Q(0, 0, 0), A: F.Q(...a), B: F.Q(...b), cx: F.cx, oLab: F.oLab}; }
  else { const P0 = plane([a, b]); r = {g: P0.axes, O: P0.G(0, 0), A: P0.G(...a), B: P0.G(...b), cx: P0.ctx(), oLab: P0.oLab}; }
  r.cx.segs.push([r.O, r.A], [r.O, r.B]);
  return r;
}
/* вектордың белгісі бос орынға: ортасынан бастап, екі жағын да қарайды — осьтерді, векторларды, басқа белгілерді қимасын */
function vLabC(A, B, s, cx, side = 1, o = {}){
  const {p, b} = vSpot(A, B, s, cx, side);
  cx.boxes.push(b);
  return vlab(+p[0].toFixed(1), +(p[1] + 6).toFixed(1), s, o);
}
/* вектордың белгісінің орны (p — белгінің ортасы, b — қорабы); cx-ке ештеңе қоспайды */
function vSpot(A, B, s, cx, side = 1){
  const w = 6 + 6 * s.length, u = unit2(A, B);
  let best = null;
  for(const t of [.5, .62, .38, .74, .26, .86, .14]) for(const sd of [side, -side]){
    /* белгінің қорабы (−14…+9 тігінен, ±w/2 көлденеңінен) векторды қимайтын ең кіші шегініс */
    const ny = -u[0] * sd, off0 = 3 + Math.abs(u[1]) * w / 2 + (ny > 0 ? 14 * ny : -9 * ny);
    for(const k of [0, 4, 9, 15, 22, 30]){
    const off = off0 + k, M = lerp2(A, B, t), p = [M[0] + u[1] * sd * off, M[1] - u[0] * sd * off], b = [p[0] - w / 2, p[1] - 14, p[0] + w / 2, p[1] + 9];
    let pen = Math.abs(t - .5) * 1.2 + (sd !== side) * .8 + k * .05 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
    for(const [P, Q] of cx.segs) if(segHitsBox(P, Q, b)) pen += 3;
    for(const c of cx.boxes) if(b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) pen += 5;
    if(!best || pen < best.pen) best = {pen, p, b};
  } }
  return best;
}
/* бұрыштың белгісі бос орынға; доғасы мен белгісі cx-ке қосылады (кейінгі белгілер оларды қимасын) */
function angL(V, A, B, r, c, s, cx, lr, o){
  const p = s ? angSpot(V, A, B, s, cx, r, lr) : null, w = 8.6 * String(s).length + 4, [a0, d] = angSpan(V, A, B);
  for(let k = 0; k < 8; k++) cx.segs.push([polar(V, r, a0 + d * k / 8), polar(V, r, a0 + d * (k + 1) / 8)]);
  if(s) cx.boxes.push([p[0] - w / 2, p[1] - 8, p[0] + w / 2, p[1] + 9]);
  return angMark(V, A, B, r, c, s, o, p);
}
/* тік бұрыштың белгісі + оның екі қабырғасы cx-ке (белгілер оған тимесін) */
function raC(p, d1, d2, cx, s = 10, o){
  const a = add(p, d1, s), b = add(a, d2, s), c = add(p, d2, s);
  cx.segs.push([a, b], [b, c]);
  return ra(p, d1, d2, o, s);
}
/* катеттің белгісі (көлденең не тік PQ кесіндісі): ортасынан бастап бос орынға. side: +1 — астына/оңға, −1 — үстіне/солға */
function legLabC(P, Q, html, cx, side = 1, o = {}){
  const hz = Math.abs(P[1] - Q[1]) < Math.abs(P[0] - Q[0]), dd = /baseline-shift="sub"/.test(html) ? 5 : 0;
  let best = null;
  for(const t of [.5, .44, .56, .38, .62, .32, .68, .26, .74]) for(const sd of [side, -side]) for(const k of [0, 6, 12]){
    const M = lerp2(P, Q, t), x = hz ? M[0] : M[0] + (7 + k) * sd, y = hz ? M[1] + (sd > 0 ? 16 + k : -7 - k - dd) : M[1] + 5, a = hz ? "middle" : sd > 0 ? "start" : "end", b = lbBox(x, y, html, a);
    let pen = Math.abs(t - .5) * 2 + (sd !== side) * .8 + k * .08 + 10 * (Math.max(0, 2 - b[0]) + Math.max(0, b[2] - 298) + Math.max(0, 2 - b[1]) + Math.max(0, b[3] - 198));
    for(const [S0, S1] of cx.segs) if(segHitsBox(S0, S1, b)) pen += 3;
    for(const c of cx.boxes) if(b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) pen += 5;
    if(!best || pen < best.pen) best = {pen, x, y, a, b};
  }
  cx.boxes.push(best.b);
  return labH(+best.x.toFixed(1), +best.y.toFixed(1), html, Object.assign({}, o, {a: best.a}));
}
/* «x₂ − x₁» белгісі; орнын cx-ке жазады */
const D21 = (s) => `${tsub(s, 2)} − ${tsub(s, 1)}`;
function fixLab(x, y, html, cx, o = {}){ x = +x.toFixed(1); y = +y.toFixed(1); cx.boxes.push(lbBox(x, y, html, o.a)); return labH(x, y, html, o); }

/* ---------- суреттер ---------- */
Object.assign(FIG, {
  vcoord(Lb){
    if(Lb.sum){
      const [a, b] = Lb.sum, c = [a[0] + b[0], a[1] + b[1]], P0 = plane([a, c]), G = P0.G, O = G(0, 0), A = G(...a), C = G(...c), cx = P0.ctx();
      cx.segs.push([O, A], [A, C], [O, C]);
      return P0.axes + arrow(O, A, "vec2") + arrow(A, C, "vec3") + arrow(O, C, "vec") + vLabC(O, C, "a + b", cx, away(O, C, A)) + vLabC(O, A, "a", cx, away(O, A, C)) + vLabC(A, C, "b", cx, away(A, C, O)) + dotAt(O) + P0.oLab(cx);
    }
    const dflt = !Lb.pts, [p, q] = L(Lb, "pts", [[4, 1], [8, 4]]), d = [q[0] - p[0], q[1] - p[1]];
    /* шығарылуда векторды бас нүктеге көшіреміз, сондықтан тор оның ұшын да қамтиды; оң жақта белгіге орын қалдырамыз */
    const P0 = dflt ? plane([p, q, d], 1, [24, 26, 232, 182]) : plane([p, q]), G = P0.G, A = G(...p), B = G(...q), K = G(q[0], p[1]), u = P0.u, cx = P0.ctx();
    const sx = d[0] >= 0 ? 1 : -1, sy = d[1] >= 0 ? 1 : -1;
    cx.segs.push([A, B]); cx.boxes.push(dotBox(A), dotBox(B));
    if(dflt) cx.segs.push([A, K], [K, B], [G(0, 0), G(...d)]);
    const pl = clP(A, L(Lb, "A", "A"), cx, dk(-sx, -sy)) + clP(B, L(Lb, "B", "B"), cx, dk(sx, sy));
    let g = P0.axes;
    if(dflt){
      const D = G(...d);
      g += segD(A, K, "ln o w", {"data-v": "2"}) + segD(K, B, "ln i w", {"data-v": "2"});
      /* катеттердің белгілері 3–4-қадамда ғана: 5-те (және картада) олардың орнына (x₂ − x₁; y₂ − y₁) жазылады */
      g += legLabC(A, K, D21("x"), cx, sy > 0 ? 1 : -1, {v: "3-4"});
      g += legLabC(K, B, D21("y"), cx, sx, {v: "4-4"});
      /* 5: векторды бас нүктеге көшіреміз — ұшы (x₂ − x₁; y₂ − y₁) нүктесіне түседі */
      g += `<g data-v="5" data-tf="1:translate(0px,0px)|5:translate(${+(-p[0] * u).toFixed(2)}px,${+(p[1] * u).toFixed(2)}px)">${arrow(A, B, "vec")}${dotAt(B)}</g>`;
      g += fixLab(D[0] - 8, D[1] + (sy > 0 ? -16 : 24), `(${D21("x")}; ${D21("y")})`, cx, {v: "5"});
    }
    g += arrow(A, B, "vec") + dotAt(A) + dotAt(B);
    return g + pl + P0.oLab(cx);
  },
  vlen(Lb){
    if(Lb.w3) return diag3(Lb.w3, {nums: true});
    const w = L(Lb, "w", [4, 3]), P0 = plane([w]), G = P0.G, O = G(0, 0), T = G(...w), K = G(w[0], 0), cx = P0.ctx();
    const sx = Math.sign(w[0]) || 1, sy = Math.sign(w[1]) || 1, lx = L(Lb, "x", "|x|"), ly = L(Lb, "y", "|y|");
    cx.segs.push([O, T], [K, T]); cx.boxes.push(dotBox(T));
    const tl = clP(T, L(Lb, "t", "(x; y)"), cx, dk(sx, sy) + (sy > 0 ? " n" : " s"));
    let g = P0.axes + poly([O, K, T], "sh", {"data-v": "2"}) + raC(K, [-sx, 0], [0, -sy], cx, 7, {"data-v": "2"});
    g += segD(O, K, "ln o w", {"data-v": "2"}) + segD(K, T, "ln i w", {"data-v": "2"});
    g += legLabC(O, K, ch(lx), cx, sy > 0 ? 1 : -1, {v: "2"});
    g += legLabC(K, T, ch(ly), cx, sx, {v: "2"});
    g += arrow(O, T, "vec") + vLabC(O, T, "a", cx, away(O, T, K)) + dotAt(T) + tl + P0.oLab(cx);
    if(Lb.w) return g;
    /* 4: кеңістікте — Пифагорды екі рет: алдымен табанның диагоналі, сосын қораптың диагоналі */
    return `<g data-v="1-3">${g}</g><g data-v="4">${diag3([2, 4, 3], {legs: "4"})}</g>`;
  },
  midp(Lb){
    if(Lb.p3){
      const [p, q] = Lb.p3, F = fit3([p, q], true, [[p, q]]), cx = F.cx, A = F.Q(...p), B = F.Q(...q), M = mid2(A, B);
      /* тең кесінділердің белгілері (ticks) — белгілер оларға да тимесін */
      cx.segs.push([A, B]); cx.boxes.push(dotBox(A), dotBox(B), dotBox(M), dotBox(mid2(A, M), 6), dotBox(mid2(M, B), 6));
      return F.ax + seg(A, B, "ln w") + ticks(A, M, 1) + ticks(M, B, 1) + dotAt(A) + dotAt(B) + dotC(M)
        + clP(A, "A", cx, dk(A[0] - M[0], M[1] - A[1])) + clP(B, "B", cx, dk(B[0] - M[0], M[1] - B[1])) + clP(M, "M", cx, "n s") + F.oLab(cx);
    }
    const dflt = !Lb.pts, [p, q] = L(Lb, "pts", [[1, 1], [7, 5]]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], P0 = plane([p, q]), G = P0.G, A = G(...p), B = G(...q), M = G(...m), cx = P0.ctx();
    cx.segs.push([A, B]); cx.boxes.push(dotBox(A), dotBox(B), dotBox(M));
    let g = P0.axes + seg(A, B, "ln w");
    g += seg(A, M, "ln o w", {"data-v": "2"}) + seg(M, B, "ln o w", {"data-v": "2"}) + ticks(A, M, 1, {"data-v": "2"}) + ticks(M, B, 1, {"data-v": "2"});
    if(dflt){
      const o3 = {"data-v": "3"}, o4 = {"data-v": "4"}, X0 = P0.O[1], Y0 = P0.O[0];
      for(const [P, t] of [[A, p], [M, m], [B, q]]){ const Px = G(t[0], 0), Py = G(0, t[1]); g += seg(P, Px, "dash", o3) + seg(P, Py, "dash", o4); cx.segs.push([P, Px], [P, Py]); }
      g += fixLab(G(p[0], 0)[0], X0 + 17, tsub("x", 1), cx, {v: "3"}) + fixLab(G(m[0], 0)[0], X0 + 17, "x", cx, {v: "3"}) + fixLab(G(q[0], 0)[0], X0 + 17, tsub("x", 2), cx, {v: "3"});
      g += fixLab(Y0 - 6, G(0, p[1])[1] + 5, tsub("y", 1), cx, {a: "end", v: "4"}) + fixLab(Y0 - 6, G(0, m[1])[1] + 5, "y", cx, {a: "end", v: "4"}) + fixLab(Y0 - 6, G(0, q[1])[1] + 5, tsub("y", 2), cx, {a: "end", v: "4"});
    }
    g += dotAt(A) + dotAt(B) + dotC(M);
    const sx = Math.sign(q[0] - p[0]) || 1, sy = Math.sign(q[1] - p[1]) || 1;
    return g + clP(A, L(Lb, "A", "A"), cx, dk(-sx, -sy)) + clP(B, L(Lb, "B", "B"), cx, dk(sx, sy)) + clP(M, L(Lb, "M", "M"), cx, dk(sy, -sx) + " " + dk(-sy, sx)) + P0.oLab(cx);
  },
  dot(Lb){
    const [a, b] = L(Lb, "ab", [[5, 1], [2, 4]]), V = twoV(a, b), {O, A, B, cx} = V;
    cx.segs.push([A, B]);
    let g = V.g + poly([O, A, B], "sh", {"data-v": "3"}) + angL(O, A, B, 20, "o", "φ", cx, 33);
    g += arrow(O, A, "vec2") + arrow(O, B, "vec3") + vLabC(O, A, "a", cx, away(O, A, B)) + vLabC(O, B, "b", cx, away(O, B, A));
    g += `<g data-v="2">${arrow(A, B, "vec")}</g>` + vLabC(A, B, "b − a", cx, away(A, B, O), {v: "2"});
    return g + dotAt(O) + V.oLab(cx);
  },
  dist(Lb){
    if(Lb.p3) return diag3(Lb.p3, {axes: false, nums: true, A: "A", B: "B"});
    const [p, q] = L(Lb, "pts", [[1, 1], [5, 4]]), P0 = plane([p, q]), G = P0.G, A = G(...p), B = G(...q), K = G(q[0], p[1]), cx = P0.ctx();
    const sx = q[0] >= p[0] ? 1 : -1, sy = q[1] >= p[1] ? 1 : -1;
    cx.segs.push([A, B], [A, K], [K, B]); cx.boxes.push(dotBox(A), dotBox(B));
    const pl = clP(A, L(Lb, "A", "A"), cx, dk(-sx, -sy)) + clP(B, L(Lb, "B", "B"), cx, dk(sx, sy));
    let g = P0.axes + poly([A, K, B], "sh", {"data-v": "2"}) + raC(K, [-sx, 0], [0, -sy], cx, 7, {"data-v": "2"});
    g += segD(A, K, "ln o w", {"data-v": "2"}) + segD(K, B, "ln i w", {"data-v": "2"});
    g += legLabC(A, K, ch(L(Lb, "dx", "")) || D21("x"), cx, sy > 0 ? 1 : -1, {v: "2"});
    g += legLabC(K, B, ch(L(Lb, "dy", "")) || D21("y"), cx, sx, {v: "2"});
    g += seg(A, B, "ln w", {"data-v": "1-1"}) + `<g data-v="2">${arrow(A, B, "vec")}</g>` + seg(A, B, "ln o w", {"data-v": "3"});
    return g + dotAt(A) + dotAt(B) + pl + P0.oLab(cx);
  },
  vcos(Lb){
    const [a, b] = L(Lb, "ab", [[5, 1], [2, 4]]), V = twoV(a, b), {O, A, B, cx} = V;
    return V.g + angL(O, A, B, 22, "o", L(Lb, "ph", "φ"), cx, 36) + arrow(O, A, "vec2") + arrow(O, B, "vec3") + vLabC(O, A, "a", cx, away(O, A, B)) + vLabC(O, B, "b", cx, away(O, B, A)) + dotAt(O) + V.oLab(cx);
  },
  perp(Lb){
    const P0 = plane([[4, 1], [-1, 4]]), G = P0.G, O = G(0, 0), A = G(4, 1), B = G(-1, 4), th = 28 * D2R;
    const rot = p => [O[0] + (p[0] - O[0]) * Math.cos(th) - (p[1] - O[1]) * Math.sin(th), O[1] + (p[0] - O[0]) * Math.sin(th) + (p[1] - O[1]) * Math.cos(th)];
    const org = `${+O[0].toFixed(2)}px ${+O[1].toFixed(2)}px`, cx = P0.ctx();
    cx.segs.push([O, A], [O, B], [O, rot(B)]);
    /* b-ның белгісі соңғы (тік) күйіне қарай қойылады, 1-қадамда вектормен бірге бұрылған */
    const sb = vSpot(O, B, "b", cx, away(O, B, A)), sq1 = vSpot(O, rot(B), "b", cx, away(O, rot(B), A)), lp = sb.p, lq = sq1.p;
    cx.boxes.push(sb.b, sq1.b);
    let g = P0.axes + angMark(O, A, rot(B), 18, "k", "", {"data-v": "1-1"}) + raC(O, unit2(O, A), unit2(O, B), cx, 10, {"data-v": "2"});
    g += arrow(O, A, "vec2") + vLabC(O, A, "a", cx, away(O, A, B));
    /* 1-қадамда b сүйір бұрышта тұр, 2-қадамда 90°-қа дейін бұрылады */
    g += `<g data-tf="1:rotate(28deg)|2:rotate(0deg)" data-origin="${org}">${arrow(O, B, "vec3")}</g>`;
    g += `<g data-tf="1:translate(${+(lq[0] - lp[0]).toFixed(2)}px,${+(lq[1] - lp[1]).toFixed(2)}px)|2:translate(0px,0px)">${vlab(+lp[0].toFixed(1), +(lp[1] + 6).toFixed(1), "b")}</g>`;
    return g + dotAt(O) + P0.oLab(cx);
  },
  circeq(Lb){
    const dflt = !Lb.c, [a, b] = L(Lb, "c", [3, 2]), R = L(Lb, "r", 2), P0 = plane([[a - R, b - R], [a + R, b + R]], .4), G = P0.G, C = G(a, b), u = P0.u, cx = P0.ctx();
    /* радиустың бағыты: берілмесе — радиустың белгісі мен ұшы осьтерге тимейтін жақ (C белгісі сол жақ төменде) */
    let t = L(Lb, "ang", dflt ? .7 : null);
    if(t === null){
      let best = null;
      [.7, 2.44, -.7, -2.44, .35, 2.79, -.35, -2.79, 1.1, 2.04, -1.1, -2.04].forEach((tt, i) => {
        const M0 = G(a + R * Math.cos(tt), b + R * Math.sin(tt)), q = vPos(C, M0, away(C, M0, [M0[0], C[1]]), 10), bx = lbBox(q[0], q[1] + 5, ch(L(Lb, "R", "R")));
        let pen = i * .05 + (Math.cos(tt) < 0 && Math.sin(tt) < 0) * .5;
        for(const [P, Q] of cx.segs){ if(segHitsBox(P, Q, bx)) pen += 3; if(segHitsBox(P, Q, dotBox(M0, 8))) pen += 1; }
        if(!best || pen < best.pen) best = {pen, tt};
      });
      t = best.tt;
    }
    const M = G(a + R * Math.cos(t), b + R * Math.sin(t)), K = [M[0], C[1]], org = `${+C[0].toFixed(2)}px ${+C[1].toFixed(2)}px`;
    cx.segs.push(...ringSegs(C, R * u), [C, M]); cx.boxes.push(dotBox(C), dotBox(M));
    if(dflt) cx.segs.push([C, K], [K, M]);
    let g = P0.axes + circ(C, R * u, "ln o w");
    /* радиустың белгісі: радиустың бойынан бос орын (ортасына жақын, K-дан алыс жақ) */
    const rl = L(Lb, "R", "R"), rw = LBW(ch(rl)), ru = unit2(C, M), rs = away(C, M, K);
    let rb = null;
    for(const tt of [.5, .38, .62, .26, .74]) for(const sd of [rs, -rs]) for(const k of [0, 4]){
      const off = 3 + Math.abs(ru[1]) * rw / 2 + Math.abs(ru[0]) * 7 + k, Mm = lerp2(C, M, tt), q = [Mm[0] + ru[1] * sd * off, Mm[1] - ru[0] * sd * off], bx = [q[0] - rw / 2, q[1] - 7, q[0] + rw / 2, q[1] + 7];
      let pen = Math.abs(tt - .5) * 1.2 + (sd !== rs) * .8 + k * .05;
      for(const [P, Q] of cx.segs) if(segHitsBox(P, Q, bx)) pen += 3;
      for(const c of cx.boxes) if(bx[0] < c[2] && c[0] < bx[2] && bx[1] < c[3] && c[1] < bx[3]) pen += 5;
      if(!rb || pen < rb.pen) rb = {pen, q, bx};
    }
    cx.boxes.push([rb.bx[0] - 3, rb.bx[1] - 2, rb.bx[2] + 3, rb.bx[3] + 2]);
    if(dflt){
      g += poly([C, K, M], "sh", {"data-v": "3"}) + raC(K, [-1, 0], [0, -1], cx, 6, {"data-v": "3"}) + segD(C, K, "ln o w", {"data-v": "3"}) + segD(K, M, "ln i w", {"data-v": "3"});
      g += legLabC(C, K, ch("x − a"), cx, 1, {v: "3"}) + legLabC(K, M, ch("y − b"), cx, 1, {v: "3"});
    }
    const pl = clP(C, L(Lb, "C", "C(a; b)"), cx, "sw s w") + clP(M, L(Lb, "M", "M(x; y)"), cx, dk(Math.cos(t), Math.sin(t)) + (Math.sin(t) > 0 ? " n" : " s"));
    /* 2: M шеңберді бір айналып шығады — қай жерде тұрса да, центрден R қашықтықта */
    g += `<g data-tf="1:rotate(0deg)|2:rotate(-360deg)" data-origin="${org}">${seg(C, M, "ln w")}${dotC(M)}${cl(rb.q[0], rb.q[1] + 4, rl)}</g>`;
    return g + dotAt(C) + pl + P0.oLab(cx);
  },
  kperp(Lb){
    const P0 = plane([[-1, -1], [6, 5]], 0), G = P0.G, S0 = [2, 2.5], f1 = x => S0[1] + 2 * (x - S0[0]), f2 = x => S0[1] - .5 * (x - S0[0]);
    const S = G(...S0), E1 = G(3, f1(3)), E2 = G(3, f2(3));
    let g = P0.grid + seg(G(.75, f1(.75)), G(3.25, f1(3.25)), "ln o w") + labAt(G(3.6, 4.75), "k_1", {sm: true});
    g += segD(G(-.8, f2(-.8)), G(5.8, f2(5.8)), "ln i w", {"data-v": "2"}) + labAt(G(5.6, 1.25), "k_2", {sm: true, v: "2"});
    g += ra(S, unit2(S, E1), unit2(S, E2), {"data-v": "2"}, 9);
    /* 3: бағыттаушы векторлар (1; k) — «бірге оңға, k-ға жоғары» */
    const o3 = {"data-v": "3"}, H = G(3, S0[1]);
    g += seg(S, H, "dash", o3) + seg(H, E1, "dash", o3) + `<g data-v="3">${arrow(S, E1, "vec2", null, 8)}${arrow(S, E2, "vec3", null, 8)}</g>`;
    /* «1» — тік бұрыштың белгісінен оңырақ */
    g += lab(+(S[0] + .7 * (H[0] - S[0])).toFixed(1), S[1] - 6, "1", {sm: true, v: "3"});
    /* 4: параллель түзу — бұрыштық коэффициенті сол */
    g += seg(G(2.25, f1(2.25) - 3.5), G(4.75, f1(4.75) - 3.5), "ln o", {"data-v": "4", "stroke-dasharray": "6 4"}) + labAt(G(5.05, 4.15), "k_1", {sm: true, v: "4"});
    return g + dotAt(S);
  }
});

/* ---------- ВЕКТОРЛАР ---------- */
const VEC_F = [
  {
    id: "vcoord", lvl: 0, name: "Вектордың координаталары", kind: "vcoord", cardStep: 5,
    f: eq(AB_, "(" + X2 + " − " + X1 + "; " + Y2 + " − " + Y1 + ")"), f2: eq(a_ + " + " + b_, "(" + X1 + " + " + X2 + "; " + Y1 + " + " + Y2 + ")"),
    why: "Вектор — бір нүктеден екінші нүктеге жылжу. Оңға қанша жылжыдық — x₂ − x₁, жоғары қанша — y₂ − y₁. Сондықтан ұшының координаталарынан басының координаталарын аламыз.",
    steps: [
      {t: "A(" + X1 + "; " + Y1 + ") нүктесінен B(" + X2 + "; " + Y2 + ") нүктесіне " + AB_ + " векторы жүргізілген.", m: ""},
      {t: "Векторды осьтерге параллель екі жылжуға жіктейміз: көлденең және тік.", m: ""},
      {t: "Көлденең жылжу — абсциссалардың айырымы.", m: "бірінші координата: " + X2 + " − " + X1, th: "def"},
      {t: "Тік жылжу — ординаталардың айырымы.", m: "екінші координата: " + Y2 + " − " + Y1, th: "def"},
      {t: "Векторды бас нүктеге көшірсек, ұшы дәл осы нүктеге түседі.", m: eq(AB_, "(" + X2 + " − " + X1 + "; " + Y2 + " − " + Y1 + ")"), th: "vec"}
    ],
    ex: {q: "A(1; −2), B(4; 3). " + AB_ + " векторының координаталары қандай?", a: eq(AB_, "(4 − 1; 3 − (−2))", "(3; 5)")},
    wrongs: [eq(AB_, "(" + X1 + " − " + X2 + "; " + Y1 + " − " + Y2 + ")"), eq(AB_, "(" + X1 + " + " + X2 + "; " + Y1 + " + " + Y2 + ")"), eq(AB_, "(" + X2 + " − " + Y2 + "; " + X1 + " − " + Y1 + ")")],
    gen(){
      const r = Math.random(), i = Math.random() < .5 ? 0 : 1, w = i ? "екінші" : "бірінші";
      if(r < .5){
        let A, d;
        do { A = [rnd(-4, 4), rnd(-3, 3)]; d = [nz0(-5, 6), nz0(-4, 5)]; } while(d[i] < 1);
        const B = [A[0] + d[0], A[1] + d[1]], k = d[i], sA = "A" + pt(...A), sB = "B" + pt(...B);
        return {labels: {pts: [A, B], A: sA, B: sB}, step: 1, data: sA + ", " + sB, q: AB_ + " векторының " + w + " координатасын табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(A[i] + B[i]) || k + 2), ans(Math.abs(d[1 - i])), ans(k + 1)],
          work: eq(i ? Y2 + " − " + Y1 : X2 + " − " + X1, B[i] + " − " + mn(A[i]), k)};
      }
      if(r < .75){
        let A, d;
        do { A = [rnd(-4, 4), rnd(-3, 3)]; d = [nz0(-5, 6), nz0(-4, 5)]; } while(A[i] + d[i] < 1);
        const k = A[i] + d[i], sA = "A" + pt(...A);
        return {labels: {pts: [A, [A[0] + d[0], A[1] + d[1]]], A: sA, B: "B(?)"}, step: 1, data: sA + ", " + AB_ + pt(...d), q: "B нүктесінің " + (i ? "ординатасын" : "абсциссасын") + " табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(A[i] - d[i]) || k + 2), ans(Math.abs(d[i])), ans(k + 1)],
          work: eq(i ? Y2 : X2, A[i] + " + " + mn(d[i]), k)};
      }
      let a, b;
      do { a = [nz0(-5, 5), nz0(-5, 5)]; b = [nz0(-5, 5), nz0(-5, 5)]; } while(a[i] + b[i] < 1 || a[0] * b[1] === a[1] * b[0]);
      const k = a[i] + b[i];
      return {labels: {sum: [a, b]}, step: 1, data: a_ + pt(...a) + ", " + b_ + pt(...b), q: a_ + " + " + b_ + " қосындысының " + w + " координатасын табыңыз.",
        ans: ans(k), wrong: [ans(Math.abs(a[i] - b[i]) || k + 2), ans(Math.abs(a[i] * b[i]) || k + 3), ans(k + 1)],
        work: eq(a[i] + " + " + mn(b[i]), k)};
    },
    play: {
      hint: "A мен B нүктелерін тордың бойымен жылжытып көр: координаталары — ұшының координаталарынан басының координаталарын алғандағы айырым.",
      p: {ax: -3, ay: -1, bx: 2, by: 2},
      drag: [dragPt("ax", "ay"), dragPt("bx", "by")],
      draw: p => { const A = PG.G(p.ax, p.ay), B = PG.G(p.bx, p.by), K = PG.G(p.bx, p.ay), cx = PG.ctx(), sx = p.bx >= p.ax ? 1 : -1, sy = p.by >= p.ay ? 1 : -1;
        cx.segs.push([A, B], [A, K], [K, B]); cx.boxes.push(dotBox(A), dotBox(B));
        return PG.axes + seg(A, K, "ln o w") + seg(K, B, "ln i w") + arrow(A, B, "vec") + dotAt(A) + dotAt(B) + clP(A, "A", cx, dk(-sx, -sy)) + clP(B, "B", cx, dk(sx, sy)) + PG.oLab(cx); },
      out: p => eq(AB_, `(${p.bx} − ${mn(p.ax)}; ${p.by} − ${mn(p.ay)})`.replace(/-/g, "−"), pt(p.bx - p.ax, p.by - p.ay))
    }
  },
  {
    id: "vlen", lvl: 1, parent: "vcoord", name: "Вектордың ұзындығы", kind: "vlen", cardStep: 3,
    f: eq(abs(a_), sq(n2(x_) + " + " + n2(y_))), f2: eq(abs(a_), sq(n2(x_) + " + " + n2(y_) + " + " + n2(z_))),
    why: "Вектор мен оның екі координатасы тікбұрышты үшбұрыш құрайды: координаталары — катеттер, вектордың ұзындығы — гипотенуза.",
    steps: [
      {t: a_ + "(" + x_ + "; " + y_ + ") векторын бас нүктеден саламыз: ұшы (" + x_ + "; " + y_ + ") нүктесінде.", m: ""},
      {t: "Ұшынан " + x_ + " осіне перпендикуляр түсіреміз. Катеттері |" + x_ + "| және |" + y_ + "| тікбұрышты үшбұрыш шығады.", m: ""},
      {t: "Вектордың ұзындығы — гипотенуза.", m: eq(n2(abs(a_)), n2(x_) + " + " + n2(y_)) + " ⇒ " + eq(abs(a_), sq(n2(x_) + " + " + n2(y_))), th: "pyth"},
      {t: "Кеңістікте вектор — қораптың диагоналі. Алдымен табанның диагоналін, сосын қораптың диагоналін табамыз: Пифагор екі рет.", m: eq(abs(a_), sq(n2(x_) + " + " + n2(y_) + " + " + n2(z_))), th: "pyth"}
    ],
    ex: {q: a_ + "(−6; 8). Вектордың ұзындығы қанша?", a: eq(abs(a_), sq("36 + 64"), sq("100"), "10")},
    wrongs: [eq(abs(a_), x_ + " + " + y_), eq(abs(a_), n2(x_) + " + " + n2(y_)), eq(abs(a_), sq(n2(x_) + " − " + n2(y_)))],
    gen(){
      const r = Math.random();
      if(r < .45){
        const [p, q, c] = pick(PY2), [x, y] = signs([p, q]);
        return {labels: {w: [x, y], x: String(p), y: String(q), t: pt(x, y)}, step: 2, data: a_ + pt(x, y), q: "Вектордың ұзындығын табыңыз.",
          ans: ans(c), wrong: [ans(p + q), ans(c * c), ans(c + 1)], work: eq(abs(a_), sq(n2(mn(x)) + " + " + n2(mn(y))), sq(c * c), c)};
      }
      if(r < .75){
        const t = pick(T3), w3 = signs(shuffle(t.slice(0, 3))), c = t[3];
        return {labels: {w3}, step: 1, data: a_ + pt(...w3), q: "Вектордың ұзындығын табыңыз.",
          ans: ans(c), wrong: [ans(t[0] + t[1] + t[2]), ans(c * c), ans(c + 1)], work: eq(abs(a_), sq(w3.map(x => n2(mn(x))).join(" + ")), sq(c * c), c)};
      }
      const [p, q, c] = pick(PY2);
      return {labels: {w: [p, q], x: String(p), y: "?", t: ""}, step: 2, data: a_ + "(" + p + "; " + y_ + "), " + eq(abs(a_), c), q: y_ + "-ті табыңыз (" + y_ + " > 0).",
        ans: ans(q), wrong: [ans(c - p), ans(c + p), ans(q + 1)], work: eq(n2(y_), n2(c) + " − " + n2(p), q * q) + "; " + eq(y_, q)};
    },
    play: {
      hint: "Вектордың ұшын жылжытып көр: катеттер өзгереді, ал ұзындығы әрдайым гипотенуза.",
      p: {x: 4, y: 3},
      drag: [dragPt("x", "y", true)],
      draw: p => { const O = PG.G(0, 0), T = PG.G(p.x, p.y), K = PG.G(p.x, 0), cx = PG.ctx();
        cx.segs.push([O, T], [K, T]); cx.boxes.push(dotBox(T));
        return PG.axes + poly([O, K, T], "sh") + seg(O, K, "ln o w") + seg(K, T, "ln i w") + arrow(O, T, "vec") + dotAt(T) + PG.oLab(cx); },
      out: p => { const s = p.x * p.x + p.y * p.y, r = Math.sqrt(s); return eq(abs(a_), sq(n2(mn(p.x)) + " + " + n2(mn(p.y))), sq(s)).replace(/\(-/g, "(−") + (Number.isInteger(r) ? " = " + r : " ≈ " + fnum(r)); }
    }
  },
  {
    id: "midp", lvl: 1, parent: "vcoord", name: "Кесіндінің ортасы", kind: "midp", cardStep: 4,
    f: eq(x_, fr(X1 + " + " + X2, "2")) + ",&nbsp; " + eq(y_, fr(Y1 + " + " + Y2, "2")), f2: "кеңістікте тағы " + eq(z_, fr(Z1 + " + " + Z2, "2")),
    why: "Орта нүкте кесіндіні екі тең векторға бөледі: AM→ = MB→. Координаталарын теңестірсек, x − x₁ = x₂ − x, яғни x — x₁ мен x₂-нің арифметикалық ортасы.",
    steps: [
      {t: "A(" + X1 + "; " + Y1 + ") мен B(" + X2 + "; " + Y2 + ") — кесіндінің ұштары, M(" + x_ + "; " + y_ + ") — ортасы.", m: ""},
      {t: "M — ортасы, сондықтан " + vv("AM") + " мен " + vv("MB") + " векторлары тең.", m: eq(vv("AM"), vv("MB")), th: "def"},
      {t: "Бірінші координаталары тең:", m: eq(x_ + " − " + X1, X2 + " − " + x_) + " ⇒ " + eq(x_, fr(X1 + " + " + X2, "2")), th: "vec"},
      {t: "Екінші координаталары да тең:", m: eq(y_, fr(Y1 + " + " + Y2, "2")), th: "vec"}
    ],
    ex: {q: "A(−2; 5), B(6; 1). AB кесіндісінің ортасы қай нүкте?", a: eq(x_, fr("−2 + 6", "2"), "2") + ", " + eq(y_, fr("5 + 1", "2"), "3") + "; M(2; 3)"},
    wrongs: [eq(x_, fr(X2 + " − " + X1, "2")) + ",&nbsp; " + eq(y_, fr(Y2 + " − " + Y1, "2")), eq(x_, X1 + " + " + X2) + ",&nbsp; " + eq(y_, Y1 + " + " + Y2), eq(x_, fr(X1 + " + " + Y1, "2")) + ",&nbsp; " + eq(y_, fr(X2 + " + " + Y2, "2"))],
    gen(){
      const r = Math.random(), i = Math.random() < .5 ? 0 : 1, wI = i ? "ординатасын" : "абсциссасын";
      if(r < .45){
        let p, q;
        do { p = [rnd(-5, 7), rnd(-4, 6)]; q = [rnd(-5, 7), rnd(-4, 6)]; } while((p[i] + q[i]) % 2 || p[i] + q[i] < 2 || p[0] === q[0] || p[1] === q[1]);
        const k = (p[i] + q[i]) / 2;
        return {labels: {pts: [p, q], A: "A" + pt(...p), B: "B" + pt(...q), M: "M"}, step: 1, data: "A" + pt(...p) + ", B" + pt(...q), q: "AB кесіндісінің ортасының " + wI + " табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(q[i] - p[i]) / 2 || k + 2), ans(p[i] + q[i]), ans(k + 1)], work: eq(i ? y_ : x_, fr(p[i] + " + " + mn(q[i]), "2"), k)};
      }
      if(r < .75){
        let a, m;
        do { a = [rnd(-4, 5), rnd(-4, 4)]; m = [rnd(-3, 5), rnd(-3, 4)]; } while(2 * m[i] - a[i] < 1 || a[0] === m[0] || a[1] === m[1]);
        const b = [2 * m[0] - a[0], 2 * m[1] - a[1]], k = b[i];
        return {labels: {pts: [a, b], A: "A" + pt(...a), B: "B(?)", M: "M" + pt(...m)}, step: 1, data: "A" + pt(...a) + ", M" + pt(...m), q: "M — AB кесіндісінің ортасы. B нүктесінің " + wI + " табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(m[i] - a[i]) || k + 2), ans(Math.abs(a[i] + m[i]) || k + 3), ans(k + 1)], work: eq(i ? Y2 : X2, "2" + (i ? y_ : x_) + " − " + (i ? Y1 : X1), "2·" + mn(m[i]) + " − " + mn(a[i]), k)};
      }
      let p, q;
      do { p = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 6)]; q = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 6)]; } while((p[2] + q[2]) % 2 || p[2] + q[2] < 2);
      const k = (p[2] + q[2]) / 2;
      return {labels: {p3: [p, q]}, step: 1, data: "A" + pt(...p) + ", B" + pt(...q), q: "AB кесіндісінің ортасының аппликатасын (" + z_ + ") табыңыз.",
        ans: ans(k), wrong: [ans(Math.abs(q[2] - p[2]) / 2 || k + 2), ans(p[2] + q[2]), ans(k + 1)], work: eq(z_, fr(p[2] + " + " + mn(q[2]), "2"), k)};
    },
    play: {
      hint: "Ұштарын жылжытып көр: ортасының әр координатасы — ұштарының сол координаталарының арифметикалық ортасы.",
      p: {ax: -4, ay: -2, bx: 3, by: 2},
      drag: [dragPt("ax", "ay"), dragPt("bx", "by")],
      draw: p => { const A = PG.G(p.ax, p.ay), B = PG.G(p.bx, p.by), M = mid2(A, B), cx = PG.ctx(), sx = p.bx >= p.ax ? 1 : -1, sy = p.by >= p.ay ? 1 : -1;
        cx.segs.push([A, B]); cx.boxes.push(dotBox(A), dotBox(B), dotBox(M));
        return PG.axes + seg(A, B, "ln w") + ticks(A, M, 1) + ticks(M, B, 1) + dotAt(A) + dotAt(B) + dotC(M) + clP(A, "A", cx, dk(-sx, -sy)) + clP(B, "B", cx, dk(sx, sy)) + clP(M, "M", cx, dk(sy, -sx) + " " + dk(-sy, sx)) + PG.oLab(cx); },
      out: p => ("M(" + fs((p.ax + p.bx) / 2) + "; " + fs((p.ay + p.by) / 2) + `)<span class="pn">${eq(x_, fr(mn(p.ax) + " + " + mn(p.bx), "2"))},&nbsp; ${eq(y_, fr(mn(p.ay) + " + " + mn(p.by), "2"))}</span>`).replace(/\(-/g, "(−")
    }
  },
  {
    id: "dot", lvl: 1, parent: "vcoord", name: "Скаляр көбейтінді", kind: "dot", cardStep: 2,
    f: eq(a_ + DOT + b_, X1 + X2 + " + " + Y1 + Y2), f2: eq(a_ + DOT + b_, abs(a_) + DOT + abs(b_) + DOT + COS + ph),
    why: "Анықтамасы — |a|·|b|·cos φ. Косинустар теоремасын a, b және b − a векторлары құрайтын үшбұрышқа жазсақ, квадраттар қысқарып, x₁x₂ + y₁y₂ қалады.",
    steps: [
      {t: "Скаляр көбейтіндінің анықтамасы: ұзындықтарының көбейтіндісі арасындағы бұрыштың косинусына көбейтіледі.", m: eq(a_ + DOT + b_, abs(a_) + DOT + abs(b_) + DOT + COS + ph), th: "def"},
      {t: a_ + "(" + X1 + "; " + Y1 + ") мен " + b_ + "(" + X2 + "; " + Y2 + ") векторларын бір нүктеден саламыз. Ұштарын қосатын вектор — " + b_ + " − " + a_ + ".", m: eq(b_ + " − " + a_, "(" + X2 + " − " + X1 + "; " + Y2 + " − " + Y1 + ")"), th: "vec"},
      {t: "Осы үшбұрышқа косинустар теоремасын жазамыз.", m: eq(n2(abs(b_ + " − " + a_)), n2(abs(a_)) + " + " + n2(abs(b_)) + " − 2" + a_ + DOT + b_), th: "cosl"},
      {t: "Ұзындықтарды координаталармен жазып, жақшаларды ашамыз: квадраттар қысқарады.", m: eq("−2" + X1 + X2 + " − 2" + Y1 + Y2, "−2" + a_ + DOT + b_), th: "alg"},
      {t: "Екі жағын −2-ге бөлеміз.", m: eq(a_ + DOT + b_, X1 + X2 + " + " + Y1 + Y2), th: "alg"}
    ],
    ex: {q: a_ + "(3; −2), " + b_ + "(4; 5). " + a_ + DOT + b_ + " қанша?", a: eq(a_ + DOT + b_, "3·4 + (−2)·5", "12 − 10", "2")},
    wrongs: [eq(a_ + DOT + b_, X1 + Y1 + " + " + X2 + Y2), eq(a_ + DOT + b_, X1 + X2 + " − " + Y1 + Y2), eq(a_ + DOT + b_, "(" + X1 + " + " + X2 + ")(" + Y1 + " + " + Y2 + ")")],
    gen(){
      const r = Math.random();
      if(r < .65){
        const d3 = r > .4;
        let a, b, k;
        do { a = (d3 ? [0, 0, 0] : [0, 0]).map(() => nz0(-6, 6)); b = a.map(() => nz0(-6, 6)); k = ssum(a.map((x, i) => x * b[i])); } while(k < 1 || k > 60);
        return {labels: {ab: [a, b]}, step: 1, data: a_ + pt(...a) + ", " + b_ + pt(...b), q: a_ + DOT + b_ + " скаляр көбейтіндісін табыңыз.",
          ans: ans(k), wrong: [ans(Math.abs(ssum(a) * ssum(b)) || k + 2), ans(Math.abs(ssum(a.map((x, i) => x * b[i] * (i ? -1 : 1)))) || k + 3), ans(k + 1)],
          work: eq(a_ + DOT + b_, a.map((x, i) => mn(x) + "·" + mn(b[i])).join(" + "), k)};
      }
      let p, q;
      do { p = rnd(2, 10); q = rnd(2, 10); } while((p * q) % 2);
      return {labels: {}, step: 1, data: eq(abs(a_), p) + ", " + eq(abs(b_), q) + ", " + eq(ph, "60°"), q: a_ + DOT + b_ + " скаляр көбейтіндісін табыңыз (" + ph + " — арасындағы бұрыш).",
        ans: ans(p * q / 2), wrong: [ans(p * q), ans(p + q), ans(p * q / 2 + 1)], work: eq(a_ + DOT + b_, p + "·" + q + "·" + COS + "60°", p + "·" + q + "·" + HALF, p * q / 2)};
    },
    play: {
      hint: "Векторлардың ұштарын жылжытып көр: бұрыш сүйір болса — көбейтінді оң, доғал болса — теріс, тік болса — нөл.",
      p: {ax: 4, ay: 1, bx: 1, by: 3},
      drag: [dragPt("ax", "ay", true), dragPt("bx", "by", true)],
      draw: p => { const O = PG.G(0, 0), A = PG.G(p.ax, p.ay), B = PG.G(p.bx, p.by), cx = PG.ctx();
        cx.segs.push([O, A], [O, B]);
        return PG.axes + angL(O, A, B, 18, "o", "", cx, 30) + arrow(O, A, "vec2") + arrow(O, B, "vec3") + vLabC(O, A, "a", cx, away(O, A, B)) + vLabC(O, B, "b", cx, away(O, B, A)) + dotAt(O) + PG.oLab(cx); },
      out: p => { const k = p.ax * p.bx + p.ay * p.by, c = k / Math.hypot(p.ax, p.ay) / Math.hypot(p.bx, p.by);
        return eq(a_ + DOT + b_, mn(p.ax) + "·" + mn(p.bx) + " + " + mn(p.ay) + "·" + mn(p.by), nm(k)).replace(/\(-/g, "(−") + `<span class="pn">${ph} ≈ ${fdeg(Math.acos(clamp(c, -1, 1)) / D2R)} — ${k > 0 ? "сүйір бұрыш" : k < 0 ? "доғал бұрыш" : "тік бұрыш"}</span>`; }
    }
  },
  {
    id: "dist", lvl: 2, parent: "vlen", name: "Екі нүктенің арақашықтығы", kind: "dist", cardStep: 3,
    f: eq("AB", sq(n2("(" + X2 + " − " + X1 + ")") + " + " + n2("(" + Y2 + " − " + Y1 + ")"))), f2: "кеңістікте түбірдің астына " + n2("(" + Z2 + " − " + Z1 + ")") + " қосылады",
    why: "AB — " + AB_ + " векторының ұзындығы. Вектордың координаталары — x₂ − x₁ және y₂ − y₁, ал ұзындығы — олардың квадраттарының қосындысының түбірі.",
    steps: [
      {t: "A(" + X1 + "; " + Y1 + ") мен B(" + X2 + "; " + Y2 + ") нүктелерінің арақашықтығын табамыз.", m: ""},
      {t: AB_ + " векторын жүргіземіз. Оның координаталары — катеттер:", m: eq(AB_, "(" + X2 + " − " + X1 + "; " + Y2 + " − " + Y1 + ")"), th: "vec"},
      {t: "Арақашықтық — сол вектордың ұзындығы.", m: eq("AB", abs(AB_), sq(n2("(" + X2 + " − " + X1 + ")") + " + " + n2("(" + Y2 + " − " + Y1 + ")"))), th: "sub"}
    ],
    ex: {q: "A(1; 2), B(4; 6). AB қанша?", a: eq("AB", sq(n2("(4 − 1)") + " + " + n2("(6 − 2)")), sq("9 + 16"), "5")},
    wrongs: [eq("AB", sq(n2("(" + X2 + " + " + X1 + ")") + " + " + n2("(" + Y2 + " + " + Y1 + ")"))), eq("AB", "(" + X2 + " − " + X1 + ") + (" + Y2 + " − " + Y1 + ")"), eq("AB", sq(n2("(" + X2 + " − " + Y2 + ")") + " + " + n2("(" + X1 + " − " + Y1 + ")")))],
    gen(){
      const r = Math.random();
      if(r < .45){
        const [p, q, c] = pick(PY2.slice(0, 6)), d = signs([p, q]), A = [rnd(-4, 4), rnd(-4, 4)], B = [A[0] + d[0], A[1] + d[1]];
        return {labels: {pts: [A, B], A: "A" + pt(...A), B: "B" + pt(...B), dx: String(p), dy: String(q)}, step: 2, data: "A" + pt(...A) + ", B" + pt(...B), q: "AB арақашықтығын табыңыз.",
          ans: ans(c), wrong: [ans(p + q), ans(c * c), ans(c + 1)], work: eq("AB", sq(n2(mn(d[0])) + " + " + n2(mn(d[1]))), sq(c * c), c)};
      }
      if(r < .75){
        const t = pick(T3), d = signs(shuffle(t.slice(0, 3))), A = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)], B = A.map((x, i) => x + d[i]);
        return {labels: {p3: d}, step: 1, data: "A" + pt(...A) + ", B" + pt(...B), q: "AB арақашықтығын табыңыз.",
          ans: ans(t[3]), wrong: [ans(t[0] + t[1] + t[2]), ans(t[3] * t[3]), ans(t[3] + 1)], work: eq("AB", sq(d.map(x => n2(mn(x))).join(" + ")), sq(t[3] * t[3]), t[3])};
      }
      const [p, q, c] = pick(PY2.slice(0, 6)), A = [rnd(1 - p, 4), rnd(-4, 4)], dy = Math.random() < .5 ? -q : q, k = A[0] + p;
      return {labels: {pts: [A, [k, A[1] + dy]], A: "A" + pt(...A), B: "B(x; " + nm(A[1] + dy) + ")", dx: "?", dy: String(q)}, step: 2, data: "A" + pt(...A) + ", B(" + x_ + "; " + nm(A[1] + dy) + "), AB = " + c, q: x_ + "-ті табыңыз (" + x_ + " > " + nm(A[0]) + ").",
        ans: ans(k), wrong: [ans(Math.abs(A[0] - p) === k ? k + 2 : Math.abs(A[0] - p) || k + 3), ans(p === k ? k + 1 : p), ans(k + c)],
        work: eq(n2("(" + x_ + " − " + mn(A[0]) + ")"), n2(c) + " − " + n2(q), p * p) + "; " + eq(x_, nm(A[0]) + " + " + p, k)};
    },
    play: {
      hint: "A мен B-ны жылжытып көр: арақашықтық — катеттері координаталардың айырымы болатын тікбұрышты үшбұрыштың гипотенузасы.",
      p: {ax: -4, ay: -2, bx: 2, by: 2},
      drag: [dragPt("ax", "ay"), dragPt("bx", "by")],
      draw: p => { const A = PG.G(p.ax, p.ay), B = PG.G(p.bx, p.by), K = PG.G(p.bx, p.ay), cx = PG.ctx(), sx = p.bx >= p.ax ? 1 : -1, sy = p.by >= p.ay ? 1 : -1;
        cx.segs.push([A, B], [A, K], [K, B]); cx.boxes.push(dotBox(A), dotBox(B));
        return PG.axes + poly([A, K, B], "sh") + seg(A, K, "ln o w") + seg(K, B, "ln i w") + seg(A, B, "ln w") + dotAt(A) + dotAt(B) + clP(A, "A", cx, dk(-sx, -sy)) + clP(B, "B", cx, dk(sx, sy)) + PG.oLab(cx); },
      out: p => { const s = (p.bx - p.ax) ** 2 + (p.by - p.ay) ** 2, r = Math.sqrt(s); return eq("AB", sq(n2(mn(p.bx - p.ax)) + " + " + n2(mn(p.by - p.ay))), sq(s)).replace(/\(-/g, "(−") + (Number.isInteger(r) ? " = " + r : " ≈ " + fnum(r)); }
    }
  },
  {
    id: "vcos", lvl: 2, parent: "dot", name: "Векторлардың арасындағы бұрыш", kind: "vcos", cardStep: 1,
    f: eq(COS + ph, fr(X1 + X2 + " + " + Y1 + Y2, sq(n2(X1) + " + " + n2(Y1)) + DOT + sq(n2(X2) + " + " + n2(Y2)))),
    why: "Скаляр көбейтіндінің екі формуласын теңестіреміз де, cos φ-ді бөліп аламыз.",
    steps: [
      {t: "Скаляр көбейтіндіні екі тәсілмен жазуға болады — екеуі тең.", m: eq(abs(a_) + DOT + abs(b_) + DOT + COS + ph, X1 + X2 + " + " + Y1 + Y2), th: "dotc"},
      {t: COS + ph + "-ді бөліп аламыз.", m: eq(COS + ph, fr(a_ + DOT + b_, abs(a_) + DOT + abs(b_))), th: "alg"},
      {t: "Ұзындықтарды координаталармен жазамыз.", m: eq(COS + ph, fr(X1 + X2 + " + " + Y1 + Y2, sq(n2(X1) + " + " + n2(Y1)) + DOT + sq(n2(X2) + " + " + n2(Y2)))), th: "sub"}
    ],
    ex: {q: a_ + "(1; 0), " + b_ + "(1; 1). Векторлардың арасындағы бұрыш қанша?", a: eq(COS + ph, fr("1·1 + 0·1", "1·" + sq("2")), fr(sq("2"), "2")) + "; " + eq(ph, "45°")},
    wrongs: [eq(COS + ph, fr(X1 + X2 + " + " + Y1 + Y2, abs(a_) + " + " + abs(b_))), eq(COS + ph, X1 + X2 + " + " + Y1 + Y2), eq(fn("sin") + " " + ph, fr(a_ + DOT + b_, abs(a_) + DOT + abs(b_)))],
    gen(){
      const d3 = Math.random() < .35, ang = pick(d3 ? [60, 90, 120] : [45, 90, 135]);
      let a, b, g, n = 0;
      do {
        a = (d3 ? [0, 0, 0] : [0, 0]).map(() => rnd(-4, 4)); b = a.map(() => rnd(-4, 4));
        const la = Math.hypot(...a), lb = Math.hypot(...b);
        g = la && lb ? Math.acos(clamp(ssum(a.map((x, i) => x * b[i])) / la / lb, -1, 1)) / D2R : -1;
      } while(Math.abs(g - ang) > 1e-7 && ++n < 4000);
      if(Math.abs(g - ang) > 1e-7){ a = d3 ? [1, 1, 0] : [1, 0]; b = d3 ? [0, 1, 1] : [1, 1]; }
      const dt = ssum(a.map((x, i) => x * b[i])), k = Math.round(Math.acos(clamp(dt / Math.hypot(...a) / Math.hypot(...b), -1, 1)) / D2R);
      const wr = [180 - k, 90, 60, 45, 30, 120, 135, 150].filter((x, i, s) => x !== k && s.indexOf(x) === i).slice(0, 3);
      return {labels: {ab: [a, b], ph: "?"}, step: 1, data: a_ + pt(...a) + ", " + b_ + pt(...b), q: "Векторлардың арасындағы бұрышты табыңыз.",
        ans: ans(k, "°"), wrong: wr.map(x => ans(x, "°")),
        work: eq(COS + ph, fr(nm(dt), sq(ssum(a.map(x => x * x))) + DOT + sq(ssum(b.map(x => x * x))))) + " ⇒ " + eq(ph, k + "°")};
    },
    play: {
      hint: "Векторларды жылжытып көр: бұрыш скаляр көбейтінді мен ұзындықтардан табылады.",
      p: {ax: 4, ay: 0, bx: 2, by: 2},
      drag: [dragPt("ax", "ay", true), dragPt("bx", "by", true)],
      draw: p => { const O = PG.G(0, 0), A = PG.G(p.ax, p.ay), B = PG.G(p.bx, p.by), cx = PG.ctx();
        cx.segs.push([O, A], [O, B]);
        return PG.axes + angL(O, A, B, 20, "o", "φ", cx, 33) + arrow(O, A, "vec2") + arrow(O, B, "vec3") + dotAt(O) + PG.oLab(cx); },
      out: p => { const k = p.ax * p.bx + p.ay * p.by, la = p.ax ** 2 + p.ay ** 2, lb = p.bx ** 2 + p.by ** 2, c = k / Math.sqrt(la * lb);
        return eq(COS + ph, fr(nm(k), sq(la) + DOT + sq(lb))) + " " + approx(c) + `<span class="pn">${ph} ≈ ${fdeg(Math.acos(clamp(c, -1, 1)) / D2R)}</span>`; }
    }
  },
  {
    id: "perp", lvl: 2, parent: "dot", name: "Перпендикуляр векторлар", kind: "perp", cardStep: 2,
    f: a_ + " ⊥ " + b_ + " ⇔ " + eq(X1 + X2 + " + " + Y1 + Y2, "0"),
    why: "Перпендикуляр векторлардың арасындағы бұрыш 90°, ал cos 90° = 0. Сондықтан скаляр көбейтінді нөлге тең.",
    steps: [
      {t: a_ + " мен " + b_ + " арасындағы бұрышты 90°-қа дейін бұрамыз.", m: eq(ph, "90°")},
      {t: "cos 90° = 0, сондықтан скаляр көбейтінді нөлге тең.", m: eq(a_ + DOT + b_, abs(a_) + DOT + abs(b_) + DOT + COS + "90°", "0"), th: "dot"},
      {t: "Координаталармен жазамыз.", m: eq(X1 + X2 + " + " + Y1 + Y2, "0"), th: "dotc"}
    ],
    ex: {q: a_ + "(2; 3), " + b_ + "(" + x_ + "; −4) перпендикуляр. " + x_ + " қанша?", a: eq("2" + x_ + " − 12", "0") + "; " + eq(x_, "6")},
    wrongs: [a_ + " ⊥ " + b_ + " ⇔ " + eq(X1 + X2 + " + " + Y1 + Y2, "1"), a_ + " ⊥ " + b_ + " ⇔ " + eq(fr(X1, X2), fr(Y1, Y2)), a_ + " ⊥ " + b_ + " ⇔ " + eq(X1 + Y1 + " + " + X2 + Y2, "0")],
    gen(){
      const d3 = Math.random() < .35;
      let a, b, x, n = 0, ok;
      do {
        x = rnd(1, 9); a = (d3 ? [0, 0, 0] : [0, 0]).map(() => nz0(-6, 6)); b = a.slice(1).map(() => nz0(-8, 8));
        b[b.length - 1] = -(a[0] * x + (d3 ? a[1] * b[0] : 0)) / a[a.length - 1];
        ok = b.every(t => Number.isInteger(t) && t && Math.abs(t) <= 12);
      } while(!ok && ++n < 5000);
      if(!ok){ x = 6; a = [2, 3]; b = [-4]; }
      const dt = a.slice(1).map((t, i) => mn(t) + "·" + mn(b[i])).join(" + ");
      return {labels: {}, step: 2, data: a_ + pt(...a) + ", " + b_ + "(" + [x_].concat(b.map(nm)).join("; ") + ")", q: a_ + " ⊥ " + b_ + " болатын " + x_ + "-ті табыңыз.",
        ans: ans(x), wrong: [ans(x + 1), ans(x > 2 ? x - 1 : x + 3), ans(2 * x)], work: eq(mn(a[0]) + x_ + " + " + dt, "0") + " ⇒ " + eq(x_, x)};
    },
    play: {
      hint: "b векторының ұшын жылжытып көр: скаляр көбейтінді нөлге тең болғанда, векторлар перпендикуляр болады.",
      p: {bx: -2, by: 3},
      drag: [dragPt("bx", "by", true)],
      draw: p => { const O = PG.G(0, 0), A = PG.G(3, 1), B = PG.G(p.bx, p.by), k = 3 * p.bx + p.by, D0 = PG.G(-1, 3), D1 = PG.G(1, -3), cx = PG.ctx();
        cx.segs.push([O, A], [O, B], [D0, D1]);
        return PG.axes + seg(D0, D1, "dash") + (k === 0 ? raC(O, unit2(O, A), unit2(O, B), cx) : angL(O, A, B, 16, "k", "", cx, 24)) + arrow(O, A, "vec2") + arrow(O, B, "vec3") + vLabC(O, A, "a", cx, away(O, A, B)) + vLabC(O, B, "b", cx, away(O, B, A)) + dotAt(O) + PG.oLab(cx); },
      out: p => { const k = 3 * p.bx + p.by; return eq(a_ + DOT + b_, "3·" + mn(p.bx) + " + 1·" + mn(p.by), nm(k)).replace(/\(-/g, "(−") + `<span class="pn">${a_}(3; 1) — ${k === 0 ? "перпендикуляр!" : "перпендикуляр емес"}</span>`; }
    }
  },
  {
    id: "circeq", lvl: 3, parent: "dist", name: "Шеңбердің теңдеуі", kind: "circeq", cardStep: 4,
    f: eq(n2("(" + x_ + " − " + ca + ")") + " + " + n2("(" + y_ + " − " + cb + ")"), n2(R_)),
    why: "Шеңбердің әр нүктесі центрден R қашықтықта жатыр. Арақашықтықтың формуласын жазып, квадраттасақ — теңдеу шығады.",
    steps: [
      {t: "Центрі C(" + ca + "; " + cb + "), радиусы " + R_ + " шеңбер. M(" + x_ + "; " + y_ + ") — шеңбердің кез келген нүктесі.", m: ""},
      {t: "M шеңбердің қай жерінде тұрса да, центрден " + R_ + " қашықтықта.", m: eq("CM", R_), th: "def"},
      {t: "Арақашықтықты координаталармен жазамыз.", m: eq(sq(n2("(" + x_ + " − " + ca + ")") + " + " + n2("(" + y_ + " − " + cb + ")")), R_), th: "pyth"},
      {t: "Екі жағын квадраттаймыз.", m: eq(n2("(" + x_ + " − " + ca + ")") + " + " + n2("(" + y_ + " − " + cb + ")"), n2(R_)), th: "alg"}
    ],
    ex: {q: n2("(" + x_ + " − 2)") + " + " + n2("(" + y_ + " + 3)") + " = 16. Шеңбердің центрі мен радиусы?", a: "C(2; −3), " + eq(R_, sq("16"), "4")},
    wrongs: [eq(n2("(" + x_ + " + " + ca + ")") + " + " + n2("(" + y_ + " + " + cb + ")"), n2(R_)), eq(n2("(" + x_ + " − " + ca + ")") + " + " + n2("(" + y_ + " − " + cb + ")"), R_), eq("(" + x_ + " − " + ca + ") + (" + y_ + " − " + cb + ")", n2(R_))],
    gen(){
      const r = Math.random(), EQ = (a, b, R2) => sqT(x_, a) + " + " + sqT(y_, b) + " = " + R2;
      if(r < .5){
        const i = pick([0, 1, 2]), a = i === 1 ? rnd(1, 5) : nz0(-5, 5), b = i === 2 ? rnd(1, 5) : nz0(-5, 5), R = rnd(2, 6), k = [R, a, b][i];
        return {labels: {c: [a, b], r: R, R: i ? String(R) : "?", C: i ? "C" : "C" + pt(a, b), M: ""}, step: 1, data: EQ(a, b, R * R), q: ["Шеңбердің радиусын табыңыз.", "Шеңбер центрінің абсциссасын табыңыз.", "Шеңбер центрінің ординатасын табыңыз."][i],
          ans: ans(k), wrong: i ? [ans(k + 1), ans(R === k ? k + 2 : R), ans(2 * k)] : [ans(R * R), ans(2 * R), ans(R + 1)],
          work: i ? "C" + pt(a, b) + "; " + eq(i === 1 ? ca : cb, k) : eq(n2(R_), R * R) + " ⇒ " + eq(R_, R)};
      }
      if(r < .75){
        const [p, q, c] = pick(PYS), [dx, dy] = signs([p, q]), C = [rnd(-3, 3), rnd(-3, 3)], A = [C[0] + dx, C[1] + dy];
        return {labels: {c: C, r: c, R: "?", C: "C" + pt(...C), M: "A", ang: Math.atan2(dy, dx)}, step: 1, data: "C" + pt(...C) + ", A" + pt(...A), q: "Центрі C нүктесінде, A нүктесі арқылы өтетін шеңбердің радиусын табыңыз.",
          ans: ans(c), wrong: [ans(p + q), ans(c * c), ans(c + 1)], work: eq(R_, "CA", sq(n2(mn(dx)) + " + " + n2(mn(dy))), c)};
      }
      const a = nz0(-5, 5), b = nz0(-5, 5), R = rnd(2, 6), D = -2 * a, E = -2 * b, F = a * a + b * b - R * R;
      return {labels: {c: [a, b], r: R, R: "?", C: "C", M: ""}, step: 1, data: n2(x_) + " + " + n2(y_) + sgn(D) + x_ + sgn(E) + y_ + (F ? sgn(F) : "") + " = 0", q: "Шеңбердің радиусын табыңыз.",
        ans: ans(R), wrong: [ans(R * R), ans(Math.abs(F) || R + 2), ans(R + 1)], work: "толық квадратқа келтіреміз: " + EQ(a, b, R * R) + "; " + eq(R_, R)};
    },
    play: {
      hint: "Центрді жылжытып, радиусты өзгертіп көр: теңдеудегі сандар қалай өзгереді?",
      p: {cx: 1, cy: 0, r: 2}, sl: [{k: "r", min: 1, max: 3, lab: "R"}],
      drag: [dragPt("cx", "cy")],
      draw: p => { const C = PG.G(p.cx, p.cy), E = PG.G(p.cx + p.r, p.cy), cx = PG.ctx(); cx.segs.push([C, E], ...ringSegs(C, p.r * PG.u)); cx.boxes.push(dotBox(C));
        return PG.axes + circ(C, p.r * PG.u, "ln o w") + seg(C, E, "ln") + dotAt(C) + clP(C, "C", cx, "sw nw s n") + PG.oLab(cx); },
      out: p => eq(sqT(x_, p.cx) + " + " + sqT(y_, p.cy), p.r * p.r)
    }
  },
  {
    id: "kperp", lvl: 3, parent: "perp", name: "Түзулердің перпендикулярлығы", sub: y_ + " = " + k_ + x_ + " + " + cb, kind: "kperp", cardStep: 2,
    f: eq(K1 + DOT + K2, "−1"), f2: "параллель болса: " + eq(K1, K2),
    why: "y = kx + b түзуінің бағыттаушы векторы — (1; k). Перпендикуляр түзулердің бағыттаушы векторлары да перпендикуляр: 1·1 + k₁k₂ = 0.",
    steps: [
      {t: y_ + " = " + k_ + x_ + " + " + cb + " түзуінде " + x_ + " бірге өссе, " + y_ + " " + k_ + "-ға өседі. Бұл — бірінші түзу.", m: eq(y_, K1 + x_ + " + " + sb("b", "1"))},
      {t: "Екінші түзу біріншісіне перпендикуляр.", m: eq(y_, K2 + x_ + " + " + sb("b", "2"))},
      {t: "Түзулердің бағыттаушы векторлары — (1; " + K1 + ") және (1; " + K2 + "). Олар да перпендикуляр, сондықтан скаляр көбейтіндісі нөлге тең.", m: eq("1·1 + " + K1 + K2, "0") + " ⇒ " + eq(K1 + DOT + K2, "−1"), th: "perp"},
      {t: "Параллель түзулердің бағыттаушы векторлары бірдей, сондықтан бұрыштық коэффициенттері тең.", m: eq(K1, K2), th: "def"}
    ],
    ex: {q: y_ + " = −" + fr(x_, "3") + " + 1 түзуіне перпендикуляр түзудің бұрыштық коэффициенті қанша?", a: eq(K1, "−" + fr("1", "3")) + "; " + eq(K2, "−1 : " + K1, "3")},
    wrongs: [eq(K1 + DOT + K2, "1"), eq(K1 + " + " + K2, "0"), eq(K1 + DOT + K2, "0")],
    gen(){
      const r = Math.random(), c1 = nz0(-6, 6), c2 = nz0(-6, 6), LK = y_ + " = " + k_ + x_ + sgn(c2);
      if(r < .4){
        const m = rnd(2, 7);
        return {labels: {}, step: 3, data: y_ + " = −" + fr(x_, m) + sgn(c1) + ", " + LK, q: "Түзулер перпендикуляр. " + k_ + "-ны табыңыз.",
          ans: ans(m), wrong: [ans(m + 1), ans(2 * m), ans(m > 2 ? m - 1 : m + 2)], work: eq(K1, "−" + fr("1", m)) + "; " + eq(k_, "−1 : (−" + fr("1", m) + ")", m)};
      }
      if(r < .7){
        const m = rnd(2, 9);
        return {labels: {}, step: 4, data: y_ + " = " + m + x_ + sgn(c1) + ", " + LK, q: "Түзулер параллель. " + k_ + "-ны табыңыз.",
          ans: ans(m), wrong: [ans(m + 1), ans(Math.abs(c1) === m ? m + 2 : Math.abs(c1)), ans(2 * m)], work: "параллель ⇒ " + eq(k_, m)};
      }
      const p = rnd(1, 3), m = rnd(2, 5), q = m * p + rnd(1, 8), c = nz0(-5, 6);
      return {labels: {}, step: 3, data: "A(" + p + "; " + q + "), " + y_ + " = −" + fr(x_, m) + sgn(c), q: "A нүктесі арқылы өтетін, берілген түзуге перпендикуляр түзу " + y_ + " = " + k_ + x_ + " + " + cb + ". " + cb + "-ны табыңыз.",
        ans: ans(q - m * p), wrong: [ans(q), ans(q + m * p), ans(q - m * p + 1)], work: eq(k_, m) + "; " + eq(q, m + "·" + p + " + " + cb) + " ⇒ " + eq(cb, q - m * p)};
    },
    play: {
      hint: "Бірінші түзудің бұрыштық коэффициентін өзгертіп көр: перпендикуляр түзудің коэффициенті әрдайым −1 : k₁.",
      p: {k: 2}, sl: [{k: "k", min: -3, max: 3, step: .5, lab: "k₁"}],
      draw: p => { const G = PG.G, O = G(0, 0), cx = PG.ctx(), lin = (dx, dy, cls) => { const t = Math.min(dx ? 5 / Math.abs(dx) : 1e9, dy ? 3 / Math.abs(dy) : 1e9), P = G(-t * dx, -t * dy), Q = G(t * dx, t * dy); cx.segs.push([P, Q]); return seg(P, Q, cls); };
        return PG.axes + lin(1, p.k, "ln o w") + lin(-p.k, 1, "ln i w") + raC(O, unit2(O, G(1, p.k)), unit2(O, G(-p.k, 1)), cx) + dotAt(O) + PG.oLab(cx); },
      out: p => p.k === 0 ? eq(K1, "0") + `<span class="pn">перпендикуляр түзу — тік түзу (${x_} = 0), оның бұрыштық коэффициенті жоқ</span>` : eq(K1, fs(p.k)) + ",&nbsp; " + eq(K2, "−1 : " + K1) + " " + approx(-1 / p.k) + `<span class="pn">${eq(K1 + DOT + K2, "−1")}</span>`
    }
  }
];

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><path d="M7 17 17 7"/><path d="M11.5 7H17v5.5"/></svg>`;
TOPICS.push({id: "xy", name: "Векторлар", icon: ICON, eyebrow: "Аналитикалық геометрия · Векторлар мен координаталар", sym: "", F: VEC_F,
   lead: n => `${n} формула бір түбірден — вектордың координаталарынан шығады. Жаттамаймыз — шығарып аламыз, сосын аралықпен еске түсіреміз.`,
   ask: "Формуласы қандай?", qPick: "Бұл есепке қай формула керек?", qFind: "Табыңыз.",
   root: "vcoord", rootBtn: "Координаталардан бастау",
   ABL: {vcoord: "Координаталардан", vlen: "Вектордың ұзындығынан", dot: "Скаляр көбейтіндіден", dist: "Арақашықтықтан", perp: "Перпендикулярлықтан"},
   LVL: ["Түбір", "Координаталардан шығады", "Ұзындық пен скаляр көбейтіндіден", "Арақашықтық пен перпендикулярлықтан"]});
}
